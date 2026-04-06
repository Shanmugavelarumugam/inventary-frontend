'use client';

import React, { useState, useEffect } from 'react';
import { 
    Search, 
    Plus, 
    User, 
    Mail, 
    Phone, 
    MapPin, 
    History,
    ChevronRight,
    Loader2,
    CheckCircle2,
    Star,
    X,
    Users,
    FileText,
    TrendingUp
} from 'lucide-react';
import SalesService, { Customer } from '@/lib/api/sales';
import { useAuth } from '@/hooks/useAuth';
import { TenantRole } from '@/common/enums/tenant-role.enum';

export default function CustomersPage() {
    const { user } = useAuth();
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: ''
    });

    const canManageNode = user?.role && [TenantRole.TENANT_ADMIN, TenantRole.BUSINESS_MANAGER, TenantRole.SALES_STAFF].includes(user.role as TenantRole);

    const fetchCustomers = async () => {
        setLoading(true);
        try {
            const data = await SalesService.getCustomers();
            setCustomers(data || []);
        } catch (error) {
            console.error('Failed to fetch customers:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await SalesService.createCustomer(formData);
            setIsModalOpen(false);
            setFormData({ name: '', email: '', phone: '', address: '' });
            fetchCustomers();
        } catch (error) {
            alert('Failed to save customer');
        } finally {
            setSubmitting(false);
        }
    };

    const filteredCustomers = customers.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone?.includes(searchTerm) ||
        c.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Customers</h1>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                        <Users size={16} className="text-teal-600" />
                        Manage your customer database and track loyalty and interaction history.
                    </p>
                </div>
                {canManageNode && (
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[24px] font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 group"
                    >
                        <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                        Add Customer
                    </button>
                )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Customers', value: customers.length, icon: <Users />, color: 'blue' },
                    { label: 'Active This Month', value: customers.filter(c => new Date(c.createdAt).getMonth() === new Date().getMonth()).length, icon: <TrendingUp />, color: 'emerald' },
                    { label: 'Loyalty Program', value: `${customers.reduce((acc, c) => acc + (c.loyaltyPoints || 0), 0)} pts`, icon: <Star />, color: 'amber' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm group hover:shadow-xl transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className={`p-4 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</p>
                                <h4 className="text-2xl font-black text-slate-900 tracking-tight">{loading ? '...' : stat.value}</h4>
                            </div>
                        </div>
                    </div>
                ))}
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
                                placeholder="Find a customer by name, phone or email..."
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
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Querying CRM Ledger...</p>
                    </div>
                ) : (
                    <div className="flex-1 overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">Customer Info</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">Contact</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b text-center">Loyalty Pts</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">Member Since</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredCustomers.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="py-20 text-center font-black text-slate-300 uppercase tracking-[0.4em]">No customers recorded</td>
                                    </tr>
                                ) : filteredCustomers.map((c) => (
                                    <tr key={c.id} className="hover:bg-slate-50/50 transition-colors group cursor-default">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="size-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-all shadow-sm">
                                                    <User size={24} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 group-hover:text-teal-600 transition-colors uppercase">{c.name}</p>
                                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">ID: {c.id.split('-')[0]}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="space-y-1">
                                                <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                                                    <Phone size={14} className="text-slate-300" />
                                                    {c.phone || '—'}
                                                </div>
                                                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                                                    <Mail size={14} className="text-slate-200" />
                                                    {c.email || '—'}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 font-mono font-bold text-center">
                                            <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-amber-100 flex items-center justify-center gap-2 shadow-sm shadow-amber-500/5">
                                                <Star size={12} className="fill-amber-500" />
                                                {c.loyaltyPoints || 0}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-bold text-slate-700">{new Date(c.createdAt).toLocaleDateString()}</p>
                                            <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Verified Customer</p>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <button className="p-3 hover:bg-slate-50 rounded-2xl text-slate-300 hover:text-teal-600 transition-all">
                                                <History size={20} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal - Add Customer */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[40px] w-full max-w-lg shadow-2xl p-8 space-y-8 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tight uppercase">Onboard Customer</h3>
                                <p className="text-slate-400 font-medium text-sm">Register a new client in your database.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-slate-50 rounded-full text-slate-400"><X size={24} /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Full Name</label>
                                <input 
                                    type="text" 
                                    required 
                                    value={formData.name} 
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                    placeholder="e.g. John Wick" 
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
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
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Email (Optional)</label>
                                    <input 
                                        type="email" 
                                        value={formData.email} 
                                        onChange={e => setFormData({...formData, email: e.target.value})}
                                        className="w-full px-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold" 
                                        placeholder="john@example.com" 
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Address</label>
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
