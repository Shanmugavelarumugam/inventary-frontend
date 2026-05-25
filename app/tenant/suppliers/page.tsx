'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Search, 
    Plus, 
    Loader2,
    Truck,
    FileText,
    TrendingUp,
    CreditCard,
    MoreHorizontal,
    Eye,
    AlertCircle
} from 'lucide-react';
import SuppliersService, { Supplier, SupplierType, SupplierAnalytics } from '@/lib/api/suppliers';
import { useAuth } from '@/hooks/useAuth';
import { TenantRole } from '@/common/enums/tenant-role.enum';

export default function SuppliersPage() {
    const { user } = useAuth();
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [stats, setStats] = useState<SupplierAnalytics | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const canManage = user?.role && [TenantRole.TENANT_ADMIN, TenantRole.BUSINESS_MANAGER, TenantRole.INVENTORY_MANAGER].includes(user.role as TenantRole);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [suppList, statData] = await Promise.all([
                SuppliersService.getSuppliers(),
                SuppliersService.getAnalytics()
            ]);
            setSuppliers(suppList || []);
            setStats(statData);
        } catch (error) {
            console.error('Failed to fetch Vendor CRM data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredSuppliers = suppliers.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.phone?.includes(searchTerm) ||
        s.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.gstNumber?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getTypeColor = (type: SupplierType) => {
        switch (type) {
            case SupplierType.DISTRIBUTOR: return 'bg-rose-50 text-rose-600 border-rose-100';
            case SupplierType.WHOLESALE: return 'bg-indigo-50 text-indigo-600 border-indigo-100';
            case SupplierType.MANUFACTURER: return 'bg-purple-50 text-purple-600 border-purple-100';
            default: return 'bg-slate-50 text-slate-600 border-slate-100';
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Quick Stats Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Vendor Network', value: suppliers.length, icon: Truck, color: 'text-rose-600', bg: 'bg-rose-50' },
                    { label: 'Total Payables', value: `₹${stats?.totalOutstanding || 0}`, icon: CreditCard, color: 'text-slate-900', bg: 'bg-slate-100' },
                    { label: 'Purchases (Mo)', value: '₹12.4L', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Overdue Bills', value: '3', icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' },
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

            {/* Vendor CRM Main Table */}
            <div className="bg-white border border-slate-100 rounded-[48px] shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/10">
                    <div className="relative flex-1 max-w-lg group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-600 transition-colors" size={24} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Find vendors by name, GST or email..."
                            className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[24px] text-base font-bold focus:ring-8 focus:ring-rose-500/5 focus:border-rose-600 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                        />
                    </div>
                    
                    <div className="flex items-center gap-3">
                        <button className="px-6 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-2">
                            <FileText size={16} /> Export Master
                        </button>
                        {canManage && (
                            <Link 
                                href="/tenant/suppliers/create"
                                className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-[24px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 group"
                            >
                                <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                                Onboard Vendor
                            </Link>
                        )}
                    </div>
                </div>

                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-40 gap-4">
                        <Loader2 className="animate-spin text-rose-600" size={48} />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Querying Vendor Master...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Supplier Identity</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Classification</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Outstanding Due</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Last Purchase</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredSuppliers.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="py-40 text-center font-black text-slate-200 uppercase tracking-[0.4em]">No Vendors Onboarded</td>
                                    </tr>
                                ) : filteredSuppliers.map((s) => (
                                    <tr key={s.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className="size-14 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 group-hover:bg-rose-50 group-hover:text-rose-600 group-hover:border-rose-100 transition-all shadow-sm font-black text-xl italic">
                                                    {s.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-slate-900 group-hover:text-rose-600 transition-colors uppercase tracking-tight text-base leading-none italic">{s.name}</p>
                                                    <div className="flex items-center gap-3 mt-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">
                                                        <span className="flex items-center gap-1"> {s.contactPerson || 'No Contact'}</span>
                                                        <span className="flex items-center gap-1">• {s.gstNumber || 'NO GST'}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getTypeColor(s.type)}`}>
                                                {s.type}
                                            </span>
                                        </td>
                                        <td className="px-10 py-7">
                                            <p className={`text-lg font-black tracking-tighter ${Number(s.currentBalance) > 0 ? 'text-rose-600 italic' : 'text-slate-900'}`}>
                                                ₹{s.currentBalance}
                                            </p>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">Authorized Credit</p>
                                        </td>
                                        <td className="px-10 py-7">
                                            <p className="text-sm font-black text-slate-700 italic">2 Days Ago</p>
                                            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-1 italic">Dolo 650 Bulk</p>
                                        </td>
                                        <td className="px-10 py-7">
                                            <div className="flex items-center justify-end gap-3">
                                                <Link 
                                                    href={`/tenant/suppliers/${s.id}`}
                                                    className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all"
                                                    title="View Transaction Ledger"
                                                >
                                                    <Eye size={20} />
                                                </Link>
                                                <button className="p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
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
