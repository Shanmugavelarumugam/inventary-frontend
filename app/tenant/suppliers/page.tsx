'use client';

import React, { useState, useEffect } from 'react';
import { 
    Search, 
    Plus, 
    User, 
    Mail, 
    Phone, 
    MapPin, 
    Hash,
    MoreVertical,
    ChevronRight,
    Loader2,
    Briefcase,
    Globe,
    CheckCircle2,
    X,
    Building2,
    FileText
} from 'lucide-react';
import ProcurementService, { Supplier } from '@/lib/api/procurement';
import { useAuth } from '@/hooks/useAuth';
import { TenantRole } from '@/common/enums/tenant-role.enum';

export default function SuppliersPage() {
    const { user } = useAuth();
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        gstNumber: '',
        address: ''
    });

    const canManageNode = user?.role && [TenantRole.TENANT_ADMIN, TenantRole.BUSINESS_MANAGER].includes(user.role as TenantRole);

    const fetchSuppliers = async () => {
        setLoading(true);
        try {
            const data = await ProcurementService.getSuppliers();
            setSuppliers(data);
        } catch (error) {
            console.error('Failed to fetch suppliers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await ProcurementService.createSupplier(formData);
            setIsModalOpen(false);
            setFormData({ name: '', email: '', phone: '', gstNumber: '', address: '' });
            fetchSuppliers();
        } catch (error) {
            alert('Failed to save supplier');
        } finally {
            setSubmitting(false);
        }
    };

    const filteredSuppliers = suppliers.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.phone?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.gstNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Suppliers</h1>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                        <Briefcase size={16} className="text-teal-600" />
                        Manage your global vendor network and supply chain partners.
                    </p>
                </div>
                {canManageNode && (
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[24px] font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 group"
                    >
                        <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                        New Supplier
                    </button>
                )}
            </div>

            {/* Main Content Area */}
            <div className="bg-white border border-slate-200 rounded-[48px] shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/20">
                    <div className="flex-1 relative group max-w-md flex items-center gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={20} />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Find a supplier by name, email or tax ID..."
                                className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-3xl text-sm font-bold focus:ring-4 focus:ring-teal-500/5 focus:border-teal-600 outline-none transition-all placeholder:text-slate-300"
                            />
                        </div>
                        <button className="px-6 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest hover:bg-slate-50 transition-all shadow-sm flex items-center gap-2">
                            <FileText size={16} />
                            Export
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-40 gap-4">
                        <Loader2 className="animate-spin text-teal-600" size={40} />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Querying Supplier Network...</p>
                    </div>
                ) : (
                    <div className="flex-1 p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {filteredSuppliers.length === 0 ? (
                                <div className="col-span-full py-40 text-center font-black text-slate-300 uppercase tracking-[0.4em]">
                                    No suppliers found
                                </div>
                            ) : filteredSuppliers.map((s) => (
                                <div key={s.id} className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-slate-50 rounded-full text-slate-400 hover:text-slate-600 transition-colors">
                                            <MoreVertical size={20} />
                                        </button>
                                    </div>
                                    
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="size-16 rounded-[22px] bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 transition-all duration-500">
                                            <Building2 size={32} />
                                        </div>
                                        <div>
                                            <h4 className="text-xl font-black text-slate-900 tracking-tight group-hover:text-teal-600 transition-colors uppercase truncate max-w-[180px]">{s.name}</h4>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.gstNumber || 'NO TAX ID'}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4 pt-4 border-t border-slate-50">
                                        <div className="flex items-center gap-3 text-slate-600">
                                            <Mail size={16} className="text-slate-300 group-hover:text-teal-500 transition-colors" />
                                            <span className="text-sm font-bold truncate">{s.email || '—'}</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-slate-600">
                                            <Phone size={16} className="text-slate-300 group-hover:text-teal-500 transition-colors" />
                                            <span className="text-sm font-bold">{s.phone || '—'}</span>
                                        </div>
                                        <div className="flex items-start gap-3 text-slate-600">
                                            <MapPin size={16} className="text-slate-300 mt-1 shrink-0 group-hover:text-teal-500 transition-colors" />
                                            <p className="text-sm font-bold line-clamp-2">{s.address || '—'}</p>
                                        </div>
                                    </div>

                                    <div className="mt-8 flex items-center justify-between">
                                        <div className="flex items-center gap-1 text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                            <div className="size-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                            Verified Partner
                                        </div>
                                        <ChevronRight size={20} className="text-slate-200 group-hover:text-teal-600 transition-colors translate-x-4 group-hover:translate-x-0 transition-transform" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {!loading && filteredSuppliers.length > 0 && (
                    <div className="p-10 border-t border-slate-100 bg-slate-50/30 flex items-center justify-center">
                        <div className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] flex items-center gap-3">
                            <CheckCircle2 size={16} className="text-teal-500" />
                            Procurement Network Verified • Synchronized
                        </div>
                    </div>
                )}
            </div>

            {/* Modal - Create Supplier */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[40px] w-full max-w-lg shadow-2xl p-8 space-y-8 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Onboard Supplier</h3>
                                <p className="text-slate-400 font-medium text-sm">Register a new vendor in your system.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-full text-slate-400"><X size={24} /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Supplier / Vendor Name</label>
                                <input 
                                    type="text" 
                                    required 
                                    value={formData.name} 
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                    placeholder="Enter business name..." 
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Email</label>
                                    <input 
                                        type="email" 
                                        value={formData.email} 
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                        placeholder="vendor@email.com" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Phone</label>
                                    <input 
                                        type="tel" 
                                        value={formData.phone} 
                                        onChange={e => setFormData({...formData, phone: e.target.value})}
                                        className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                        placeholder="+91..." 
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Tax / GST Number</label>
                                <input 
                                    type="text" 
                                    value={formData.gstNumber} 
                                    onChange={e => setFormData({...formData, gstNumber: e.target.value})}
                                    className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                    placeholder="GSTIN..." 
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Office Address</label>
                                <textarea 
                                    rows={3}
                                    value={formData.address} 
                                    onChange={e => setFormData({...formData, address: e.target.value})}
                                    className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold resize-none" 
                                    placeholder="Enter physical address..." 
                                />
                            </div>

                            <button type="submit" disabled={submitting} className="w-full px-6 py-5 bg-teal-600 text-white rounded-[24px] font-bold hover:bg-teal-700 shadow-xl shadow-teal-500/25 transition-all text-lg flex items-center justify-center gap-3">
                                {submitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={24} />}
                                {submitting ? 'Registering...' : 'Complete Onboarding'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
