"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
    Search,
    Plus,
    Filter,
    Layers,
    Loader2,
    Trash2,
    Edit3,
    CheckCircle2,
    XCircle,
    ChevronRight,
    Tag,
    Hash,
    AlignLeft,
    Type,
    Palette,
    Smile,
    ArrowUpDown,
    BarChart3,
    Microscope,
    Utensils,
    Store,
    Database
} from 'lucide-react';

import InventoryService, { 
    Category, 
    CategoryStatus 
} from '@/lib/api/inventory';
import BusinessService, { Business } from '@/lib/api/business';
import { useAuth } from '@/hooks/useAuth';

export default function CategoriesPage() {
    const { user } = useAuth();
    const [categories, setCategories] = useState<Category[]>([]);
    const [business, setBusiness] = useState<Business | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [sortDirection, setSortDirection] = useState<'ASC' | 'DESC'>('ASC');
    
    // Category form state
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        description: '',
        parentCategoryId: '',
        displayOrder: '0',
        icon: '',
        color: '#6366f1',
        status: CategoryStatus.ACTIVE
    });

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [c, biz] = await Promise.all([
                InventoryService.getCategories(),
                BusinessService.getMe()
            ]);
            setCategories(c);
            setBusiness(biz);
        } catch (error) {
            console.error('Failed to fetch categories data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Role Matrix Helpers
    const role = user?.role || '';
    const canCreate = ['TENANT_ADMIN', 'BUSINESS_MANAGER', 'INVENTORY_MANAGER'].includes(role);
    const canEdit = ['TENANT_ADMIN', 'BUSINESS_MANAGER', 'INVENTORY_MANAGER'].includes(role);
    const canDelete = ['TENANT_ADMIN', 'BUSINESS_MANAGER'].includes(role);

    // Domain Labels Mapping
    const getDomainContent = () => {
        const domain = business?.domainType || 'retail';
        switch(domain) {
            case 'pharmacy':
                return { title: 'Medicine Types', icon: <Microscope className="text-emerald-600" />, label: 'Type' };
            case 'restaurant':
                return { title: 'Menu Categories', icon: <Utensils className="text-orange-600" />, label: 'Category' };
            case 'warehouse':
                return { title: 'Storage Categories', icon: <Database className="text-blue-600" />, label: 'Category' };
            case 'supermarket':
            case 'retail':
                return { title: 'Product Departments', icon: <Store className="text-indigo-600" />, label: 'Department' };
            default:
                return { title: 'Product Categories', icon: <Layers className="text-slate-600" />, label: 'Category' };
        }
    };

    const domainContent = getDomainContent();

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const payload: Partial<Category> = {
                ...formData,
                displayOrder: parseInt(formData.displayOrder),
                parentCategoryId: formData.parentCategoryId || null
            };

            if (selectedCategory) {
                await InventoryService.updateCategory(selectedCategory.id, payload);
            } else {
                await InventoryService.createCategory(payload);
            }
            
            setIsEditModalOpen(false);
            resetForm();
            fetchData();
        } catch (error: unknown) {
            console.error('Error saving category:', error);
            const err = error as { response?: { data?: { message?: string } } };
            alert(err.response?.data?.message || 'Failed to save category.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!canDelete) return;
        if (!confirm('Are you sure you want to delete this category? Sub-categories and products must be cleared first.')) return;
        try {
            await InventoryService.deleteCategory(id);
            fetchData();
        } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } };
            alert(err.response?.data?.message || 'Failed to delete category');
        }
    };

    const resetForm = (category?: Category) => {
        if (category) {
            setFormData({
                name: category.name,
                code: category.code || '',
                description: category.description || '',
                parentCategoryId: category.parentCategoryId || '',
                displayOrder: category.displayOrder?.toString() || '0',
                icon: category.icon || '',
                color: category.color || '#6366f1',
                status: category.status
            });
            setSelectedCategory(category);
        } else {
            setFormData({
                name: '', code: '', description: '', parentCategoryId: '', 
                displayOrder: '0', icon: '', color: '#6366f1', 
                status: CategoryStatus.ACTIVE
            });
            setSelectedCategory(null);
        }
    };

    const filteredCategories = categories
        .filter(c => 
            c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
            c.code?.toLowerCase().includes(searchTerm.toLowerCase())
        )
        .sort((a, b) => {
            const factor = sortDirection === 'ASC' ? 1 : -1;
            return a.name.localeCompare(b.name) * factor;
        });

    // Stats Calculation
    const totalCategories = categories.length;
    const parentCategoriesCount = categories.filter(c => !c.parentCategoryId).length;
    const subCategoriesCount = categories.filter(c => c.parentCategoryId).length;
    const inactiveCount = categories.filter(c => c.status === CategoryStatus.INACTIVE).length;

    // Hierarchy Depth Calculation
    const calculateMaxDepth = (items: Category[]): number => {
        if (items.length === 0) return 0;
        const categoryMap = new Map<string, Category>();
        items.forEach(c => categoryMap.set(c.id, c));
        
        const getDepth = (id: string, currentDepth: number): number => {
            const cat = categoryMap.get(id);
            if (!cat || !cat.parentCategoryId) return currentDepth;
            return getDepth(cat.parentCategoryId, currentDepth + 1);
        };
        
        let maxDepth = 0;
        items.forEach(c => {
            const depth = getDepth(c.id, 1);
            if (depth > maxDepth) maxDepth = depth;
        });
        return maxDepth;
    };

    const hierarchyDepth = calculateMaxDepth(categories);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                <Loader2 className="w-10 h-10 text-emerald-500 animate-spin" />
                <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Loading Catalog Organization...</p>
            </div>
        );
    }

    return (
        <div className="max-w-[1600px] mx-auto px-4 py-8">
            {/* Header Section */}
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-3xl border border-slate-100">
                        {domainContent.icon}
                    </div>
                    <div>
                        <h1 className="text-[40px] font-bold text-[#191c1e] mb-2 font-headline tracking-tight leading-none">
                            {domainContent.title}
                        </h1>
                        <p className="text-[#3e494a] font-medium opacity-80 uppercase tracking-widest text-[10px] flex items-center gap-2">
                            <ShieldCheck size={12} className="text-emerald-500" />
                            Organization Brain & Taxonomy
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {canCreate && (
                        <button 
                            onClick={() => { resetForm(); setIsEditModalOpen(true); }}
                            className="px-8 py-4 rounded-3xl bg-[#191c1e] text-white font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 group"
                        >
                            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
                            Add {domainContent.label}
                        </button>
                    )}
                </div>
            </section>

            {/* Stats Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-slate-100 rounded-2xl text-slate-600">
                            <Layers size={24} />
                        </div>
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Universal</span>
                    </div>
                    <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-wider mb-1">Total {domainContent.title}</h3>
                    <p className="text-4xl font-bold text-[#191c1e] font-headline">{totalCategories}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600">
                            <CheckCircle2 size={24} />
                        </div>
                        <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full">{parentCategoriesCount} Root</span>
                    </div>
                    <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-wider mb-1">Sub {domainContent.title}</h3>
                    <p className="text-4xl font-bold text-[#191c1e] font-headline">{subCategoriesCount}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                            <BarChart3 size={24} />
                        </div>
                    </div>
                    <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-wider mb-1">Hierarchy Depth</h3>
                    <p className="text-4xl font-bold text-[#191c1e] font-headline">{hierarchyDepth} {hierarchyDepth === 1 ? 'Level' : 'Levels'}</p>
                </div>
                <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-rose-50 rounded-2xl text-rose-600">
                            <XCircle size={24} />
                        </div>
                    </div>
                    <h3 className="text-slate-400 text-[10px] font-black uppercase tracking-wider mb-1">Inactive Items</h3>
                    <p className="text-4xl font-bold text-[#191c1e] font-headline">{inactiveCount}</p>
                </div>
            </section>

            {/* List and Filters Section */}
            <section className="bg-white rounded-[40px] shadow-2xl border border-slate-50 overflow-hidden">
                <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="relative flex-1 max-w-md">
                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input 
                            type="text"
                            placeholder={`Search ${domainContent.title.toLowerCase()}...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-14 pr-6 py-4 bg-white border-transparent rounded-[24px] text-sm font-bold shadow-sm focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none"
                        />
                    </div>
                    <div className="flex items-center gap-3">
                        <button className="p-4 bg-white rounded-2xl text-slate-400 hover:text-emerald-500 transition-colors shadow-sm">
                            <Filter size={20} />
                        </button>
                        <button 
                            onClick={() => setSortDirection(prev => prev === 'ASC' ? 'DESC' : 'ASC')}
                            className={`p-4 bg-white rounded-2xl transition-colors shadow-sm ${sortDirection === 'DESC' ? 'text-emerald-500' : 'text-slate-400 hover:text-emerald-500'}`}
                        >
                            <ArrowUpDown size={20} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white p-4">
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">Name & Details</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">Code</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">Hierarchy</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">Sort</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">Status</th>
                                <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredCategories.map((category) => (
                                <tr key={category.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div 
                                                className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-sm"
                                                style={{ 
                                                    backgroundColor: (category.color || '#64748b') + '10', 
                                                    color: category.color || '#64748b' 
                                                }}
                                            >
                                                {category.icon || <Tag size={20} />}
                                            </div>
                                            <div>
                                                <p className="font-headline font-bold text-[#191c1e] text-lg tracking-tight leading-none mb-1">{category.name}</p>
                                                <p className="text-slate-400 font-bold text-[10px] uppercase tracking-wider">{category.description || 'No description provided'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-6">
                                        <span className="px-3 py-1.5 bg-slate-100 rounded-lg text-slate-500 font-black text-[10px] tracking-widest">{category.code || 'N/A'}</span>
                                    </td>
                                    <td className="p-6">
                                        {category.parent ? (
                                            <div className="flex items-center gap-2">
                                                <span className="text-slate-400 font-bold text-xs">{category.parent.name}</span>
                                                <ChevronRight size={14} className="text-slate-300" />
                                                <span className="text-emerald-500 font-black text-[10px] uppercase tracking-widest">Child</span>
                                            </div>
                                        ) : (
                                            <span className="text-indigo-500 font-black text-[10px] uppercase tracking-widest bg-indigo-50 px-3 py-1.5 rounded-lg">Root Level</span>
                                        )}
                                    </td>
                                    <td className="p-6 font-black text-slate-700 text-sm">
                                        #{category.displayOrder}
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase flex items-center gap-2 w-fit ${
                                            category.status === CategoryStatus.ACTIVE 
                                            ? 'bg-emerald-50 text-emerald-600' 
                                            : 'bg-rose-50 text-rose-600'
                                        }`}>
                                            <div className={`w-1.5 h-1.5 rounded-full ${category.status === CategoryStatus.ACTIVE ? 'bg-emerald-600 animate-pulse' : 'bg-rose-600'}`} />
                                            {category.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2">
                                            {canEdit && (
                                                <button 
                                                    onClick={() => { resetForm(category); setIsEditModalOpen(true); }}
                                                    className="p-3 hover:bg-emerald-50 text-slate-400 hover:text-emerald-600 rounded-xl transition-all"
                                                >
                                                    <Edit3 size={18} />
                                                </button>
                                            )}
                                            {canDelete && (
                                                <button 
                                                    onClick={() => handleDelete(category.id)}
                                                    className="p-3 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                            {filteredCategories.length === 0 && (
                                <tr>
                                    <td colSpan={6} className="p-20 text-center">
                                        <div className="flex flex-col items-center gap-4">
                                            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300">
                                                <Layers size={40} />
                                            </div>
                                            <div>
                                                <p className="text-slate-500 font-bold text-lg tracking-tight">No {domainContent.title.toLowerCase()} found</p>
                                                <p className="text-slate-400 text-sm">Organize your products by adding your first category</p>
                                            </div>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {/* Create/Edit Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
                        <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-emerald-500 text-white rounded-2xl shadow-lg shadow-emerald-500/20">
                                    {selectedCategory ? <Edit3 size={24} /> : <Plus size={24} />}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-[#191c1e] font-headline tracking-tighter">
                                        {selectedCategory ? `Edit ${domainContent.label}` : `Create New ${domainContent.label}`}
                                    </h2>
                                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest">
                                        Setup your product organization structure
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsEditModalOpen(false)}
                                className="p-3 hover:bg-slate-100 rounded-full transition-all"
                            >
                                <XCircle size={24} className="text-slate-400" />
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="p-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                                <section className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                            <Type size={12} /> {domainContent.label} Name
                                        </label>
                                        <input 
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[20px] focus:bg-white focus:border-emerald-500/20 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-bold text-slate-700" 
                                            placeholder="e.g. Fast Moving Control"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                            <Hash size={12} /> {domainContent.label} Code
                                        </label>
                                        <input 
                                            value={formData.code}
                                            onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})}
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[20px] focus:bg-white focus:border-emerald-500/20 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-black text-slate-700 tracking-widest" 
                                            placeholder="e.g. FMA-01"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                            <AlignLeft size={12} /> Description
                                        </label>
                                        <textarea 
                                            rows={3}
                                            value={formData.description}
                                            onChange={(e) => setFormData({...formData, description: e.target.value})}
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[20px] focus:bg-white focus:border-emerald-500/20 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-medium text-slate-600 resize-none" 
                                            placeholder="Notes about this category..."
                                        />
                                    </div>
                                </section>

                                <section className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                            <Layers size={12} /> Parent Industry
                                        </label>
                                        <select 
                                            value={formData.parentCategoryId}
                                            onChange={(e) => setFormData({...formData, parentCategoryId: e.target.value})}
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[20px] focus:bg-white focus:border-emerald-500/20 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-bold text-slate-700 appearance-none"
                                        >
                                            <option value="">Root Level (No Parent)</option>
                                            {categories
                                                .filter(c => c.id !== selectedCategory?.id && !c.parentCategoryId)
                                                .map(c => (
                                                    <option key={c.id} value={c.id}>{c.name}</option>
                                                ))
                                            }
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                                <ArrowUpDown size={12} /> Sort Order
                                            </label>
                                            <input 
                                                type="number"
                                                value={formData.displayOrder}
                                                onChange={(e) => setFormData({...formData, displayOrder: e.target.value})}
                                                className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[20px] focus:bg-white focus:border-emerald-500/20 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-black text-slate-700" 
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                                <Palette size={12} /> Brand Color
                                            </label>
                                            <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-[20px]">
                                                <input 
                                                    type="color"
                                                    value={formData.color}
                                                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                                                    className="w-10 h-10 border-none rounded-xl cursor-pointer bg-transparent" 
                                                />
                                                <span className="font-black text-[10px] tracking-widest text-slate-500 uppercase">{formData.color}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1 flex items-center gap-2">
                                            <Smile size={12} /> Visual Emoji / Icon
                                        </label>
                                        <input 
                                            value={formData.icon}
                                            onChange={(e) => setFormData({...formData, icon: e.target.value})}
                                            className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-[20px] focus:bg-white focus:border-emerald-500/20 focus:ring-4 focus:ring-emerald-500/5 transition-all outline-none font-bold text-center text-2xl" 
                                            placeholder="⚡, 💊, 🍔, 📦..."
                                        />
                                    </div>
                                </section>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-slate-50/50 rounded-[32px] border border-slate-100">
                                <div className="flex items-center gap-3 pl-4">
                                    <label className="flex items-center gap-3 cursor-pointer">
                                        <input 
                                            type="checkbox"
                                            checked={formData.status === CategoryStatus.ACTIVE}
                                            onChange={(e) => setFormData({...formData, status: e.target.checked ? CategoryStatus.ACTIVE : CategoryStatus.INACTIVE})}
                                            className="w-5 h-5 rounded-lg accent-emerald-500"
                                        />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Active Industry Status</span>
                                    </label>
                                </div>
                                <div className="flex items-center gap-3">
                                    <button 
                                        type="button"
                                        onClick={() => setIsEditModalOpen(false)}
                                        className="px-8 py-4 rounded-[20px] font-bold text-slate-400 hover:text-slate-600 transition-all uppercase tracking-widest text-[10px]"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit"
                                        disabled={submitting}
                                        className="px-10 py-5 rounded-[24px] bg-emerald-500 text-white font-black shadow-xl shadow-emerald-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3 disabled:opacity-50 uppercase tracking-[0.2em] text-xs"
                                    >
                                        {submitting ? <Loader2 className="animate-spin" size={18} /> : (selectedCategory ? 'Update Organization' : 'Provision Growth')}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

function ShieldCheck({ size, className }: { size: number, className?: string }) {
    return (
        <svg 
            width={size} 
            height={size} 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className={className}
        >
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    );
}
