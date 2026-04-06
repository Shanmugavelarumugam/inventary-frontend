"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
    Search,
    Plus,
    Filter,
    MoreHorizontal,
    Package,
    Tag,
    Layers,
    AlertCircle,
    Loader2,
    Clock,
    Copy,
    Trash2,
    Power,
    CheckCircle2,
    LayoutGrid,
    Scale,
    Bookmark,
    ChevronLeft,
    ChevronRight,
    ScanBarcode,
    FileUp,
    Boxes,
    History,
    ShieldCheck,
    ArrowUpRight,
    Download,
    SortAsc
} from 'lucide-react';

import InventoryService, { 
    Product, 
    Category, 
    Unit, 
    Brand, 
    ProductStatus 
} from '@/lib/api/inventory';
import BusinessService, { Business } from '@/lib/api/business';
import { useAuth } from '@/hooks/useAuth';

type TabType = 'list' | 'categories' | 'units' | 'brands' | 'suppliers';

export default function ProductsPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<TabType>('list');
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [units, setUnits] = useState<Unit[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);
    const [business, setBusiness] = useState<Business | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [submitting, setSubmitting] = useState(false);
    
    // Product form state
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        barcode: '',
        purchasePrice: '',
        price: '',
        mrp: '',
        discount: '0',
        taxRate: '0',
        stockQty: '0',
        minStockLevel: '10',
        manufactureDate: '',
        expiryDate: '',
        categoryId: '',
        unitId: '',
        brandId: '',
        batchNumber: '',
        manufacturer: '',
        scheduleType: '',
        shelfLocation: '',
        isRecipeItem: false
    });

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [p, c, u, b, biz] = await Promise.all([
                InventoryService.getProducts(),
                InventoryService.getCategories(),
                InventoryService.getUnits(),
                InventoryService.getBrands(),
                BusinessService.getMe()
            ]);
            setProducts(p);
            setCategories(c);
            setUnits(u);
            setBrands(b);
            setBusiness(biz);
        } catch (error) {
            console.error('Failed to fetch catalog data:', error);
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
    const canDelete = ['TENANT_ADMIN'].includes(role);
    const canManageStatus = ['TENANT_ADMIN', 'BUSINESS_MANAGER'].includes(role);

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                purchasePrice: parseFloat(formData.purchasePrice || '0'),
                mrp: formData.mrp ? parseFloat(formData.mrp) : undefined,
                discount: parseFloat(formData.discount || '0'),
                stockQty: parseInt(formData.stockQty),
                minStockLevel: parseInt(formData.minStockLevel),
                taxRate: parseFloat(formData.taxRate),
                manufactureDate: formData.manufactureDate || null,
                expiryDate: formData.expiryDate || null,
                categoryId: formData.categoryId || null,
                unitId: formData.unitId || null,
                brandId: formData.brandId || null
            };

            if (selectedProduct) {
                await InventoryService.updateProduct(selectedProduct.id, payload);
            } else {
                await InventoryService.createProduct(payload as any);
            }
            
            setIsEditModalOpen(false);
            setActiveTab('list');
            resetForm();
            fetchData();
        } catch (error) {
            console.error('Error saving product:', error);
            alert('Failed to save product. Check required fields or unique SKU.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDuplicate = async (id: string) => {
        if (!canCreate) return;
        try {
            await InventoryService.duplicateProduct(id);
            fetchData();
        } catch (error) {
            alert('Failed to duplicate product');
        }
    };

    const handleToggleStatus = async (product: Product) => {
        if (!canManageStatus) return;
        try {
            const newStatus = product.status === ProductStatus.ACTIVE ? ProductStatus.INACTIVE : ProductStatus.ACTIVE;
            await InventoryService.setProductStatus(product.id, newStatus);
            fetchData();
        } catch (error) {
            alert('Failed to update status');
        }
    };

    const handleDelete = async (id: string) => {
        if (!canDelete) return;
        if (!confirm('Are you sure you want to permanently delete this product?')) return;
        try {
            await InventoryService.deleteProduct(id);
            fetchData();
        } catch (error) {
            alert('Failed to delete product');
        }
    };

    const resetForm = (product?: Product) => {
        if (product) {
            setFormData({
                name: product.name,
                sku: product.sku || '',
                barcode: product.barcode || '',
                purchasePrice: product.purchasePrice?.toString() || '0',
                price: product.price?.toString() || '0',
                mrp: product.mrp?.toString() || '',
                discount: product.discount?.toString() || '0',
                taxRate: product.taxRate?.toString() || '0',
                stockQty: product.stockQty?.toString() || '0',
                minStockLevel: product.minStockLevel?.toString() || '10',
                manufactureDate: product.manufactureDate ? new Date(product.manufactureDate).toISOString().split('T')[0] : '',
                expiryDate: product.expiryDate ? new Date(product.expiryDate).toISOString().split('T')[0] : '',
                categoryId: product.categoryId || '',
                unitId: product.unitId || '',
                brandId: product.brandId || '',
                batchNumber: product.batchNumber || '',
                manufacturer: product.manufacturer || '',
                scheduleType: product.scheduleType || '',
                shelfLocation: product.shelfLocation || '',
                isRecipeItem: product.isRecipeItem || false
            });
            setSelectedProduct(product);
        } else {
            setFormData({
                name: '', sku: '', barcode: '', purchasePrice: '', price: '', mrp: '', discount: '0', 
                taxRate: '0', stockQty: '0', minStockLevel: '10', manufactureDate: '', expiryDate: '', 
                categoryId: '', unitId: '', brandId: '', batchNumber: '', manufacturer: '', 
                scheduleType: '', shelfLocation: '', isRecipeItem: false
            });
            setSelectedProduct(null);
        }
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode?.includes(searchTerm)
    );

    // Stats Calculation
    const totalProducts = products.length;
    const lowStockCount = products.filter(p => p.stockQty > 0 && p.stockQty <= p.minStockLevel).length;
    const outOfStockCount = products.filter(p => p.stockQty === 0).length;
    const categoriesCount = categories.length;

    const renderPageHeader = () => (
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
                <h1 className="text-[40px] font-bold text-[#191c1e] mb-2 font-headline tracking-tight">Product Catalog</h1>
                <p className="text-[#3e494a] font-medium opacity-80">Manage and organize your inventory efficiently</p>
            </div>
            <div className="flex items-center gap-3">
                <button className="px-6 py-3 rounded-full border border-[#bdc9ca] text-[#00666e] font-semibold hover:bg-[#e6e8ea] transition-all flex items-center gap-2">
                    <Download size={20} />
                    Import
                </button>
                {canCreate && (
                    <button 
                        onClick={() => { resetForm(); setIsEditModalOpen(true); }}
                        className="px-6 py-3 rounded-full bg-gradient-to-br from-[#00666e] to-[#00818b] text-white font-semibold shadow-[0_4px_12px_rgba(0,102,110,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Add Product
                    </button>
                )}
            </div>
        </section>
    );

    const renderStatsGrid = () => (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Total Products */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#00666e]/10 rounded-2xl text-[#00666e]">
                        <Boxes size={24} />
                    </div>
                    <span className="text-xs font-semibold text-[#00666e] bg-[#f5feff] px-2 py-1 rounded-full">+2.5%</span>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Total Products</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{totalProducts.toLocaleString()}</p>
            </div>
            {/* Low Stock */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#aa6332]/10 rounded-2xl text-[#8c4b1c]">
                        <AlertCircle size={24} />
                    </div>
                    <span className="text-xs font-semibold text-[#8c4b1c] bg-[#ffdbc8] px-2 py-1 rounded-full">Attention</span>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Low Stock</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{lowStockCount}</p>
            </div>
            {/* Categories */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#515f74]/20 rounded-2xl text-[#515f74]">
                        <Layers size={24} />
                    </div>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Categories</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{categoriesCount}</p>
            </div>
            {/* Out of Stock */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#ffdad6] rounded-2xl text-[#ba1a1a]">
                        <AlertCircle size={24} />
                    </div>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Out of Stock</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{outOfStockCount}</p>
            </div>
        </section>
    );

    const renderTabs = () => (
        <nav className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
            {(['list', 'categories', 'units', 'brands', 'suppliers'] as TabType[]).map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-2.5 rounded-full font-bold transition-all text-sm whitespace-nowrap ${activeTab === tab ? 'bg-[#00666e] text-white shadow-md' : 'text-[#3e494a] hover:bg-[#e6e8ea]'}`}
                >
                    {tab === 'list' ? 'Products' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
        </nav>
    );

    const renderSearchBar = () => (
        <div className="bg-[#f2f4f6] p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 items-center border border-[#bdc9ca]/20">
            <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3e494a] opacity-50" size={20} />
                <input 
                    type="text"
                    placeholder="Search by name, SKU or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border-none rounded-full focus:ring-2 focus:ring-[#00666e]/20 text-sm font-medium"
                />
            </div>
            <div className="flex gap-3 w-full md:w-auto">
                <button className="flex-1 md:flex-none px-6 py-3 bg-white rounded-full text-[#3e494a] font-bold flex items-center justify-center gap-2 border border-[#bdc9ca]/10 hover:shadow-sm transition-all text-sm">
                    <Filter size={18} />
                    Filters
                </button>
                <button className="flex-1 md:flex-none px-6 py-3 bg-white rounded-full text-[#3e494a] font-bold flex items-center justify-center gap-2 border border-[#bdc9ca]/10 hover:shadow-sm transition-all text-sm">
                    <SortAsc size={18} />
                    Sort
                </button>
            </div>
        </div>
    );

    const renderProductTable = () => (
        <div className="bg-white rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-[#bdc9ca]/10">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[#f2f4f6] border-b border-[#bdc9ca]/10">
                        <tr>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Product Details</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">SKU Identity</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Category</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Pricing</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Stock Health</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Status</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#bdc9ca]/5">
                        {filteredProducts.map((p) => (
                            <tr key={p.id} className="hover:bg-[#f2f4f6]/50 transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-[#eceef0] flex items-center justify-center text-[#3e494a] font-black text-xl shadow-inner group-hover:bg-[#00666e] group-hover:text-white transition-all">
                                            {p.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-[#191c1e] text-sm">{p.name}</div>
                                            <div className="text-[10px] text-[#3e494a] font-black uppercase opacity-60">{p.isRecipeItem ? 'Recipe Material' : 'Inventory SKU'}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-[12px] font-mono font-bold text-[#3e494a]">{p.sku}</td>
                                <td className="px-8 py-5">
                                    <span className="bg-[#d5e3fc] text-[#3a485b] px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase">
                                        {p.category?.name || 'Uncategorized'}
                                    </span>
                                </td>
                                <td className="px-8 py-5 font-headline font-bold text-[#191c1e] text-base">₹{p.price.toLocaleString()}</td>
                                <td className="px-8 py-5">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-2">
                                            <span className={`text-sm font-black ${p.stockQty <= p.minStockLevel ? 'text-[#ba1a1a]' : 'text-[#00666e]'}`}>
                                                {p.stockQty} {p.unit?.shortName || 'Units'}
                                            </span>
                                            {p.stockQty <= p.minStockLevel && <AlertCircle size={14} className="text-[#8c4b1c]" />}
                                        </div>
                                        <div className="w-24 h-1.5 bg-[#eceef0] rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full ${p.stockQty === 0 ? 'bg-[#ba1a1a]' : (p.stockQty <= p.minStockLevel ? 'bg-[#8c4b1c]' : 'bg-[#00666e]')}`} 
                                                style={{ width: `${Math.min(100, (p.stockQty / (p.minStockLevel * 5)) * 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-wider ${p.status === ProductStatus.ACTIVE ? 'text-[#00666e]' : 'text-[#3e494a] opacity-50'}`}>
                                        <span className={`h-2 w-2 rounded-full ${p.status === ProductStatus.ACTIVE ? 'bg-[#00818b]' : 'bg-[#6e797a]'}`}></span>
                                        {p.status}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                        {canEdit && (
                                            <button onClick={() => { resetForm(p); setIsEditModalOpen(true); }} className="p-2 hover:bg-[#eceef0] rounded-full text-[#3e494a]"><LayoutGrid size={18} /></button>
                                        )}
                                        {canCreate && (
                                            <button onClick={() => handleDuplicate(p.id)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#3e494a]"><Copy size={18} /></button>
                                        )}
                                        {canManageStatus && (
                                            <button onClick={() => handleToggleStatus(p)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#3e494a]"><Power size={18} /></button>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Pagination Placeholder */}
            <div className="px-8 py-5 bg-[#f2f4f6]/30 border-t border-[#bdc9ca]/10 flex items-center justify-between">
                <p className="text-xs font-bold text-[#3e494a] opacity-60">Showing {filteredProducts.length} entries</p>
                <div className="flex items-center gap-1">
                    <button className="p-2 hover:bg-[#eceef0] rounded-lg text-[#6e797a]"><ChevronLeft size={20} /></button>
                    <button className="h-8 w-8 rounded-lg bg-[#00666e] text-white text-xs font-bold shadow-sm">1</button>
                    <button className="p-2 hover:bg-[#eceef0] rounded-lg text-[#6e797a]"><ChevronRight size={20} /></button>
                </div>
            </div>
        </div>
    );

    const renderEditModal = () => (
        <div className="fixed inset-0 bg-[#191c1e]/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-[40px] w-full max-w-4xl shadow-2xl p-10 space-y-10 animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh]">
                <div className="flex justify-between items-start border-b border-[#bdc9ca]/10 pb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#00666e] rounded-2xl flex items-center justify-center text-white shadow-lg">
                            {selectedProduct ? <LayoutGrid size={24} /> : <Plus size={24} />}
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold font-headline text-[#191c1e]">{selectedProduct ? 'Update SKU Details' : 'New Product Enrollment'}</h3>
                            <p className="text-[#3e494a] font-bold text-[10px] uppercase tracking-widest">{business?.domainType} Context Master Data</p>
                        </div>
                    </div>
                    <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#6e797a] transition-all"><ChevronLeft className="rotate-180" size={24} /></button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Product Name *</label>
                            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold focus:ring-4 focus:ring-[#00666e]/5 transition-all outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">SKU Unique ID</label>
                            <input type="text" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold uppercase outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Retail Price (₹) *</label>
                            <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-5 py-4 bg-[#f5feff] border border-[#00818b]/30 rounded-2xl font-black text-[#00666e] text-lg outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Base Cost (₹)</label>
                            <input type="number" value={formData.purchasePrice} onChange={e => setFormData({...formData, purchasePrice: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Category</label>
                            <select value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold outline-none">
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Unit of Measure</label>
                            <select value={formData.unitId} onChange={e => setFormData({...formData, unitId: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold outline-none">
                                <option value="">Select Unit</option>
                                {units.map(u => <option key={u.id} value={u.id}>{u.name} ({u.shortName})</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="pt-6 flex gap-4">
                        <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 px-8 py-4 bg-[#eceef0] text-[#3e494a] rounded-full font-bold uppercase tracking-widest hover:bg-[#e0e3e5] transition-all">Cancel</button>
                        <button type="submit" disabled={submitting} className="flex-[2] px-8 py-4 bg-[#00666e] text-white rounded-full font-bold uppercase tracking-widest shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3">
                            {submitting ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
                            {submitting ? 'Processing...' : (selectedProduct ? 'Update Catalog' : 'Enroll Product')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-700 font-body">
            {renderPageHeader()}
            {loading ? (
                <div className="py-60 flex flex-col items-center justify-center space-y-6">
                    <Loader2 className="animate-spin text-[#00666e]" size={48} />
                    <p className="text-[10px] font-black text-[#3e494a] uppercase tracking-[0.5em]">Syncing Master Catalog...</p>
                </div>
            ) : (
                <>
                    {renderStatsGrid()}
                    {renderTabs()}
                    {activeTab === 'list' && (
                        <>
                            {renderSearchBar()}
                            {renderProductTable()}
                        </>
                    )}
                    {activeTab !== 'list' && (
                        <div className="py-40 text-center space-y-4 bg-white rounded-3xl border border-[#bdc9ca]/10 shadow-sm">
                            <div className="size-20 bg-[#f2f4f6] rounded-full mx-auto flex items-center justify-center text-[#bdc9ca]">
                                <Clock size={40} />
                            </div>
                            <h3 className="text-2xl font-bold text-[#191c1e] font-headline">Module Synchronization Underway</h3>
                            <p className="text-[#3e494a] font-bold text-[10px] uppercase tracking-widest max-w-sm mx-auto opacity-60">The {activeTab} center is being optimized for your domain. Please access the main list for catalog actions.</p>
                            <button onClick={() => setActiveTab('list')} className="px-8 py-3 bg-[#00666e] text-white rounded-full font-bold text-sm">Back to Products</button>
                        </div>
                    )}
                </>
            )}
            {isEditModalOpen && renderEditModal()}

            {/* Standard Footer */}
            <footer className="mt-20 pt-8 border-t border-[#bdc9ca]/10 flex items-center justify-between opacity-50">
                <div className="flex items-center gap-6">
                    <span className="text-sm font-black text-[#00666e]">Inventory Pro</span>
                    <div className="flex gap-4 text-[10px] font-bold text-[#3e494a] uppercase tracking-widest">
                        <a href="#">Support</a>
                        <a href="#">Terms</a>
                        <a href="#">Privacy</a>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#3e494a] font-bold uppercase tracking-widest">
                    <span className="h-2 w-2 rounded-full bg-[#00818b]"></span>
                    Systems Operational
                </div>
            </footer>
        </div>
    );
}
