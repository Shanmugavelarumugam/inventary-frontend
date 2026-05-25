"use client";

import React, { useState, useEffect } from 'react';
import TenantService from '@/lib/api/tenants';
import { 
    CreditCard, DollarSign, ArrowUpRight, TrendingUp, 
    Search, Download,
    CheckCircle2
} from 'lucide-react';

interface Payment {
    id: string;
    invoiceNumber?: string;
    tenantName: string;
    amount: number;
    status: string;
    date: string;
}

interface PaymentSummary {
    totalRevenue: number;
    monthlyRevenue: number;
    transactionCount: number;
    averageTransaction: number;
}

export default function PaymentsPage() {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [summary, setSummary] = useState<PaymentSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const [payRes, sumRes] = await Promise.all([
                    TenantService.getPayments(),
                    TenantService.getPaymentSummary()
                ]);
                setPayments(payRes);
                setSummary(sumRes);
            } catch (err) {
                console.error("Failed to fetch payments:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filteredPayments = payments.filter(p => 
        p.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.invoiceNumber?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Billing & Revenue</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Payments</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Track all financial transactions and incoming revenue flow.</p>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Total Revenue', value: `₹${summary?.totalRevenue.toLocaleString() || '0'}`, icon: DollarSign, color: '#0F766E' },
                    { label: 'Monthly Volume', value: `₹${summary?.monthlyRevenue.toLocaleString() || '0'}`, icon: TrendingUp, color: '#0EA5E9' },
                    { label: 'Transactions', value: summary?.transactionCount || '0', icon: CreditCard, color: '#6366F1' },
                    { label: 'Avg. Transaction', value: `₹${Math.round(summary?.averageTransaction || 0).toLocaleString()}`, icon: ArrowUpRight, color: '#F59E0B' }
                ].map((kpi, i) => (
                    <div key={i} className="bg-white p-8 rounded-[40px] border border-white shadow-[0_20px_60px_-10px_rgba(15,118,110,0.05)] group hover:shadow-xl transition-all">
                        <div className="flex items-center justify-between mb-6">
                            <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-slate-50 text-slate-400 group-hover:scale-110 transition-transform" style={{ color: kpi.color, backgroundColor: `${kpi.color}10` }}>
                                <kpi.icon className="w-6 h-6" />
                            </div>
                        </div>
                        <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40 mb-2">{kpi.label}</p>
                        <p className="text-3xl font-black text-[#0F172A] tracking-tighter">{kpi.value}</p>
                    </div>
                ))}
            </div>

            {/* Search & Actions */}
            <div className="bg-white/60 backdrop-blur-2xl border border-white rounded-[40px] p-4 shadow-sm flex items-center gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-[#475569] opacity-30" />
                    <input
                        type="text"
                        placeholder="Search by tenant or invoice..."
                        className="w-full bg-white border-none rounded-[24px] py-4 pl-16 pr-6 text-sm font-semibold text-[#1E293B] focus:ring-2 focus:ring-[#0F766E]/20 transition-all placeholder:text-[#475569]/30"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <button className="bg-[#0F172A] text-white px-8 py-4 rounded-[24px] text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#0F172A]/20 flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Export CSV
                </button>
            </div>

            {/* Transactions Table */}
            <div className="bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] overflow-hidden relative min-h-[400px]">
                {loading && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center">
                        <div className="w-12 h-12 border-4 border-[#0F766E]/10 border-t-[#0F766E] rounded-full animate-spin"></div>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-[#F8FAFC]/50 border-b border-[#F1F5F9]">
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Transaction</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Tenant</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Amount</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Status</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 text-right">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                            {filteredPayments.map((p: Payment, i: number) => (
                                <tr key={i} className="group hover:bg-[#F8FAFC]/50 transition-colors">
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-[#0F766E] group-hover:text-white transition-all">
                                                <CreditCard className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-[#0F172A] tracking-tighter">{p.invoiceNumber || 'INV-TEMP'}</p>
                                                <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest opacity-40">Direct Settlement</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <p className="text-sm font-black text-[#0F172A] tracking-tighter">{p.tenantName}</p>
                                    </td>
                                    <td className="px-10 py-8">
                                        <p className="text-sm font-black text-[#0F766E] tracking-tighter">₹{p.amount.toLocaleString()}</p>
                                    </td>
                                    <td className="px-10 py-8">
                                        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black uppercase tracking-widest border border-emerald-100 shadow-sm">
                                            <CheckCircle2 className="w-3 h-3" />
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="px-10 py-8 text-right">
                                        <div className="flex flex-col items-end">
                                            <p className="text-sm font-black text-[#0F172A] tracking-tighter">{new Date(p.date).toLocaleDateString()}</p>
                                            <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest opacity-40">{new Date(p.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {!loading && filteredPayments.length === 0 && (
                    <div className="py-20 text-center flex flex-col items-center">
                        <div className="w-20 h-20 bg-slate-50 rounded-[32px] flex items-center justify-center text-4xl mb-6 opacity-40">🔍</div>
                        <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">No transactions found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
