'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Search, 
    Plus, 
    Mail, 
    Phone, 
    Loader2,
    Users,
    FileText,
    TrendingUp,
    CreditCard,
    MoreHorizontal,
    Eye,
    AlertCircle
} from 'lucide-react';
import CustomersService, { Customer, CustomerType, CustomerAnalytics } from '@/lib/api/customers';
import { useAuth } from '@/hooks/useAuth';
import { TenantRole } from '@/common/enums/tenant-role.enum';


export default function CustomersPage() {
    const { user } = useAuth();
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [stats, setStats] = useState<CustomerAnalytics | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const canManage = user?.role && [TenantRole.TENANT_ADMIN, TenantRole.BUSINESS_MANAGER, TenantRole.SALES_STAFF].includes(user.role as TenantRole);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [custList, statData] = await Promise.all([
                CustomersService.getCustomers(),
                CustomersService.getAnalytics()
            ]);
            setCustomers(custList || []);
            setStats(statData);
        } catch (error) {
            console.error('Failed to fetch CRM data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredCustomers = customers.filter(c => 
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.phone?.includes(searchTerm) ||
        c.email?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getTypeColor = (type: CustomerType) => {
        switch (type) {
            case CustomerType.WHOLESALE: return 'bg-indigo-50 text-indigo-600 border-indigo-100';
            case CustomerType.MEMBER: return 'bg-amber-50 text-amber-600 border-amber-100';
            case CustomerType.CORPORATE: return 'bg-purple-50 text-purple-600 border-purple-100';
            default: return 'bg-slate-50 text-slate-600 border-slate-100';
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Quick Stats Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total CRM Base', value: customers.length, icon: Users, color: 'text-teal-600', bg: 'bg-teal-50' },
                    { label: 'Outstanding Dues', value: `₹${stats?.totalOutstanding || 0}`, icon: CreditCard, color: 'text-rose-600', bg: 'bg-rose-50' },
                    { label: 'Retention Rate', value: '68%', icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Loyalty Pool', value: customers.reduce((sum, c) => sum + (c.loyaltyPoints || 0), 0), icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((s, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm hover:shadow-xl transition-all group">
                        <div className="flex items-center gap-4">
                            <div className={`size-12 rounded-2xl ${s.bg} ${s.color} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                                <s.icon size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">{s.label}</p>
                                <h4 className="text-xl font-black text-slate-900 tracking-tight">{loading ? '...' : s.value}</h4>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* CRM Main Table */}
            <div className="bg-white border border-slate-100 rounded-[48px] shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/10">
                    <div className="relative flex-1 max-w-lg group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={24} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Find relationships by name, phone or email..."
                            className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[24px] text-base font-bold focus:ring-8 focus:ring-teal-500/5 focus:border-teal-600 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                        />
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <button className="px-6 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-2">
                            <FileText size={16} /> Export CRM
                        </button>
                        {canManage && (
                            <Link 
                                href="/tenant/customers/create"
                                className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-[24px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 group"
                            >
                                <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                                Onboard New
                            </Link>
                        )}
                    </div>
                </div>

                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-40 gap-4">
                        <Loader2 className="animate-spin text-teal-600" size={48} />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Querying CRM Database...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Customer Identity</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Type</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Credit Balance</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Loyalty</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Engagement</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredCustomers.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="py-40 text-center font-black text-slate-200 uppercase tracking-[0.4em]">Empty CRM Ledger</td>
                                    </tr>
                                ) : filteredCustomers.map((c) => (
                                    <tr key={c.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className="size-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 group-hover:border-teal-100 transition-all shadow-sm font-black text-xl">
                                                    {c.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-900 group-hover:text-teal-600 transition-colors uppercase tracking-tight text-base leading-none">{c.name}</p>
                                                    <div className="flex items-center gap-3 mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                        <span className="flex items-center gap-1"><Phone size={12} className="opacity-50" /> {c.phone || '—'}</span>
                                                        <span className="flex items-center gap-1"><Mail size={12} className="opacity-50" /> {c.email || '—'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getTypeColor(c.type)}`}>
                                                {c.type}
                                            </span>
                                        </td>
                                        <td className="px-10 py-7">
                                            <p className={`text-lg font-black tracking-tighter ${Number(c.currentBalance) > 0 ? 'text-rose-600 italic' : 'text-slate-900'}`}>
                                                ₹{c.currentBalance}
                                            </p>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Limit: ₹{c.creditLimit}</p>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-2">
                                                <div className="px-3 py-1 bg-amber-50 text-amber-600 rounded-lg text-[10px] font-black uppercase tracking-widest border border-amber-100">
                                                    {c.loyaltyPoints} PTS
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center justify-end gap-3">
                                                <Link 
                                                    href={`/tenant/customers/${c.id}`}
                                                    className="p-3 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all"
                                                    title="View Relationship Ledger"
                                                >
                                                    <Eye size={20} />
                                                </Link>
                                                <button className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                                                    <MoreHorizontal size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
