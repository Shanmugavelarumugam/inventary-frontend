'use client';

import React, { useState, useEffect } from 'react';
import { 
    Plus, 
    MapPin, 
    Building2, 
    Warehouse, 
    Store,
    Settings,
    MoreVertical,
    Loader2,
    CheckCircle2,
    X,
    Filter,
    ChevronRight,
    ArrowUpRight,
    Globe
} from 'lucide-react';
import BranchesService, { Branch } from '@/lib/api/branches';
import { useAuth } from '@/hooks/useAuth';
import { TenantRole } from '@/common/enums/tenant-role.enum';

export default function BranchesPage() {
    const { user } = useAuth();
    const [branches, setBranches] = useState<Branch[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        location: ''
    });

    const canManageNode = user?.role && [TenantRole.TENANT_ADMIN, TenantRole.BUSINESS_MANAGER].includes(user.role as TenantRole);

    const fetchBranches = async () => {
        setLoading(true);
        try {
            const data = await BranchesService.getBranches();
            setBranches(data || []);
        } catch (error) {
            console.error('Failed to fetch branches:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchBranches();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await BranchesService.createBranch(formData);
            setIsModalOpen(false);
            setFormData({ name: '', location: '' });
            fetchBranches();
        } catch (error) {
            alert('Failed to save branch');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Branches & Warehouses</h1>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                        <Globe size={16} className="text-teal-600" />
                        Manage your physical locations and inventory distribution nodes.
                    </p>
                </div>
                {canManageNode && (
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[24px] font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 group"
                    >
                        <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                        Add New Location
                    </button>
                )}
            </div>

            {/* Grid of Locations */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {loading ? (
                    Array(3).fill(0).map((_, i) => (
                        <div key={i} className="bg-white border border-slate-100 rounded-[48px] p-8 h-[240px] animate-pulse"></div>
                    ))
                ) : (
                    <>
                        {branches.map((branch) => (
                            <div key={branch.id} className="bg-white border border-slate-200 rounded-[48px] p-8 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button className="p-3 hover:bg-slate-50 rounded-2xl text-slate-300">
                                        <Settings size={20} />
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    <div className="size-16 rounded-[24px] bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-all duration-500 border border-slate-100 shadow-sm">
                                        {branch.name.toLowerCase().includes('ware') || branch.name.toLowerCase().includes('stock') ? (
                                            <Warehouse size={32} />
                                        ) : (
                                            <Store size={32} />
                                        )}
                                    </div>

                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight truncate">{branch.name}</h3>
                                            <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded-md text-[8px] font-black uppercase border border-emerald-100">Active</span>
                                        </div>
                                        <p className="flex items-center gap-1.5 text-slate-500 font-bold text-sm">
                                            <MapPin size={14} className="text-rose-400" />
                                            {branch.location || 'No location set'}
                                        </p>
                                    </div>

                                    <div className="pt-6 border-t border-slate-50 flex items-center justify-between">
                                        <div>
                                            <p className="text-[9px] font-black uppercase text-slate-300 tracking-[0.2em] mb-1">Status</p>
                                            <div className="flex items-center gap-2 text-xs font-black text-slate-900 uppercase">
                                                <div className="size-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                                Synchronized
                                            </div>
                                        </div>
                                        <button className="p-4 bg-slate-50 text-slate-900 rounded-2xl hover:bg-slate-900 hover:text-white transition-all shadow-sm">
                                            <ArrowUpRight size={20} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}

                        {branches.length === 0 && (
                            <div className="col-span-full border-2 border-dashed border-slate-200 rounded-[48px] py-40 flex flex-col items-center justify-center gap-6 text-slate-300">
                                <Building2 size={64} />
                                <p className="font-black uppercase tracking-[0.4em] text-xs">No branches configured</p>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Modal - Add Branch */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[40px] w-full max-w-lg shadow-2xl p-10 space-y-8 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">New Location</h3>
                                <p className="text-slate-400 font-medium text-sm">Register a warehouse or retail node.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-full text-slate-400"><X size={24} /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Name (Branch/Warehouse)</label>
                                <input 
                                    type="text" 
                                    required 
                                    value={formData.name} 
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-5 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                    placeholder="e.g. Main Street Warehouse" 
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Address / Location</label>
                                <textarea 
                                    rows={3}
                                    required
                                    value={formData.location} 
                                    onChange={e => setFormData({...formData, location: e.target.value})}
                                    className="w-full px-5 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold resize-none" 
                                    placeholder="Enter physical location details..." 
                                />
                            </div>

                            <button type="submit" disabled={submitting} className="w-full px-6 py-6 bg-teal-600 text-white rounded-[32px] font-bold hover:bg-teal-700 shadow-2xl shadow-teal-500/25 transition-all text-xl flex items-center justify-center gap-3 active:scale-95">
                                {submitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={28} />}
                                {submitting ? 'Provisioning...' : 'Register Location'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
