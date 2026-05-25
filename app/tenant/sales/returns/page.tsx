'use client';

import React, { useState, useEffect } from 'react';
import { 
    RotateCcw, 
    Search, 
    Calendar, 
    ArrowRight
} from 'lucide-react';
import SalesService, { Invoice, InvoiceStatus } from '@/lib/api/sales';
import { useAuth } from '@/hooks/useAuth';

export default function ReturnsPage() {
    useAuth();
    const [returns, setReturns] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchReturns = async () => {
        setLoading(true);
        // We'll reuse getInvoices but filter for VOID or specific return entities if we had an endpoint
        // For now, let's just list the Returns if we had a dedicated API, otherwise mock or list VOID invoices
        try {
            const data = await SalesService.getInvoices();
            setReturns(data.filter(inv => inv.status === InvoiceStatus.VOID));
        } catch (error) {
            console.error('Failed to fetch returns:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReturns();
    }, []);

    const filteredReturns = returns.filter(r => 
        r.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.customer?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Search */}
            <div className="bg-white p-6 border border-slate-200 rounded-[32px] flex items-center gap-4 shadow-sm">
                <div className="relative flex-1 group">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-rose-500 transition-colors" size={24} />
                    <input
                        type="text"
                        placeholder="Search Returns by Invoice # or Customer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[24px] text-lg font-black focus:ring-4 focus:ring-rose-500/5 focus:bg-white focus:border-rose-300 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                    />
                </div>
            </div>

            {/* Returns Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading ? (
                    Array(3).fill(0).map((_, i) => <div key={i} className="h-64 bg-slate-50 border border-slate-100 rounded-[40px] animate-pulse"></div>)
                ) : filteredReturns.map((r) => (
                    <div key={r.id} className="bg-white rounded-[40px] border border-slate-200 p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all group overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-8 text-rose-500/10 scale-[3] pointer-events-none group-hover:scale-[4] transition-transform duration-700">
                            <RotateCcw size={48} />
                        </div>

                        <div className="flex items-center justify-between mb-8 relative z-10">
                            <div className="size-14 bg-rose-50 rounded-2xl flex items-center justify-center text-rose-600 border border-rose-100">
                                <RotateCcw size={28} />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">#{r.invoiceNumber}</span>
                        </div>

                        <h4 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-2 relative z-10">{r.customer?.name || 'Walk-in'}</h4>
                        <div className="flex items-center gap-2 mb-6 relative z-10">
                            <Calendar size={14} className="text-slate-400" />
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{new Date(r.createdAt).toLocaleDateString()}</span>
                        </div>

                        <div className="space-y-3 relative z-10">
                            <div className="flex justify-between items-center bg-rose-50/50 p-4 rounded-2xl border border-rose-100/50">
                                <span className="text-[10px] font-black text-rose-400 uppercase tracking-widest">Refunded</span>
                                <span className="text-lg font-black text-rose-600">₹{r.totalAmount}</span>
                            </div>
                            <div className="flex justify-between items-center bg-slate-50 p-4 rounded-2xl border border-slate-100">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Items Count</span>
                                <span className="text-sm font-black text-slate-900">{r.items?.length || 0} Units</span>
                            </div>
                        </div>

                        <button className="w-full mt-6 py-4 bg-slate-900 text-white rounded-[24px] font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                            View Details <ArrowRight size={14} />
                        </button>
                    </div>
                ))}

                {filteredReturns.length === 0 && !loading && (
                    <div className="col-span-full py-40 flex flex-col items-center justify-center text-slate-300 gap-6">
                        <RotateCcw size={80} className="opacity-20" />
                        <p className="font-black uppercase tracking-[0.4em] text-sm">No Returns Found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
