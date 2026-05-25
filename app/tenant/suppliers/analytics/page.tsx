'use client';

import React, { useState, useEffect } from 'react';
import { 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer,
    PieChart, 
    Pie, 
    Cell
} from 'recharts';
import { 
    TrendingDown, 
    TrendingUp, 
    Truck, 
    Loader2,
    ArrowRight,
    PieChart as PieIcon,
    BarChart3,
    Activity,
    CreditCard
} from 'lucide-react';
import SuppliersService, { SupplierAnalytics } from '@/lib/api/suppliers';

const COLORS = ['#e11d48', '#4f46e5', '#a855f7', '#06b6d4', '#f59e0b'];


export default function SupplierAnalyticsPage() {
    const [data, setData] = useState<SupplierAnalytics | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const result = await SuppliersService.getAnalytics();
                setData(result);
            } catch (error) {
                console.error('Failed to load procurement analytics:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-rose-600" size={48} />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em] italic">Synthesizing Procurement Intelligence...</p>
        </div>
    );

    const mixData = data ? [
        { name: 'Wholesale', value: data.supplierMix?.wholesale || 0 },
        { name: 'Distributor', value: data.supplierMix?.distributor || 0 },
        { name: 'Local', value: data.supplierMix?.local || 0 },
        { name: 'Manufacturer', value: data.supplierMix?.manufacturer || 0 },
    ].filter(d => d.value > 0) : [];

    const topSuppliersData = data?.topByBalance?.map((s: { name: string; currentBalance: string | number }) => ({
        name: s.name,
        due: Number(s.currentBalance)
    })) || [];

    return (
        <div className="space-y-10 pb-20 animate-in fade-in duration-1000">
            {/* High-Level Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-slate-900 rounded-[48px] p-10 shadow-2xl text-white relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-10 text-white/5 group-hover:scale-125 transition-transform duration-1000">
                        <CreditCard size={120} />
                    </div>
                    <div className="relative z-10 space-y-2">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] italic">Total Outstanding Payable</p>
                        <h2 className="text-6xl font-black text-rose-500 tracking-tighter italic">₹{data?.totalOutstanding || 0}</h2>
                        <div className="flex items-center gap-2 text-emerald-400 mt-4 font-black italic text-xs">
                            <TrendingDown size={16} /> 12% Reduction this month
                        </div>
                    </div>
                </div>

                <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-sm flex flex-col justify-between">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] italic">Active Procurement Sources</p>
                        <h3 className="text-5xl font-black text-slate-900 tracking-tighter italic">{data?.totalSuppliers || 0}</h3>
                    </div>
                    <div className="pt-6 border-t border-slate-50 flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                        <Truck size={14} className="text-rose-600" /> +2 Registered this week
                    </div>
                </div>

                <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-sm flex flex-col justify-between">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] italic">Procurement Frequency</p>
                        <h3 className="text-5xl font-black text-slate-900 tracking-tighter italic">8.4</h3>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">Purchase Orders / Month</p>
                    </div>
                    <div className="pt-6 border-t border-slate-50 flex items-center gap-2 text-[10px] font-black text-emerald-600 uppercase tracking-widest italic">
                        <Activity size={14} /> Peak Performance
                    </div>
                </div>
            </div>

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Top Payables - Priority Settlement */}
                <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-sm space-y-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                                <BarChart3 size={20} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Top Debtor Accounts</h3>
                        </div>
                        <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest italic">Settlement Priority</span>
                    </div>

                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topSuppliersData} layout="vertical" margin={{ left: 40, right: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                                <XAxis type="number" hide />
                                <YAxis 
                                    dataKey="name" 
                                    type="category" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fontSize: 10, fontWeight: 900, fill: '#64748b' }}
                                />
                                <Tooltip 
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '16px' }}
                                />
                                <Bar dataKey="due" fill="#e11d48" radius={[0, 12, 12, 0]} barSize={32} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Vendor Distribution Mix */}
                <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-sm space-y-8">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="size-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                <PieIcon size={20} />
                            </div>
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Vendor Classification Mix</h3>
                        </div>
                    </div>

                    <div className="flex items-center gap-10">
                        <div className="h-[300px] flex-1">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={mixData}
                                        innerRadius={80}
                                        outerRadius={120}
                                        paddingAngle={8}
                                        dataKey="value"
                                    >
                                        {mixData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} strokeWidth={0} />
                                        ))}
                                    </Pie>
                                    <Tooltip 
                                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="space-y-4 pr-10">
                            {mixData.map((d, i) => (
                                <div key={i} className="flex items-center gap-4 group">
                                    <div className="size-3 rounded-full group-hover:scale-150 transition-transform" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                    <div className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] group-hover:text-slate-900 transition-colors">
                                        {d.name} <span className="text-slate-900 ml-2 font-black italic">{Math.round((d.value/(data?.totalSuppliers || 1))*100)}%</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Strategic Insights */}
            <div className="bg-white border border-slate-100 rounded-[60px] p-12 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-20 text-rose-500/5 group-hover:rotate-12 transition-transform duration-1000">
                    <TrendingUp size={200} />
                </div>
                
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-10">
                    <div className="max-w-xl space-y-6">
                        <span className="px-5 py-2 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-[0.3em] inline-block italic">Strategic Recommendations</span>
                        <h2 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase leading-tight italic">Procurement efficiency has grown by 18.5%</h2>
                        <p className="text-slate-500 font-bold italic leading-relaxed text-lg">
                            We&apos;ve identified that local vendors are providing 12% faster delivery times compared to distributors. Consider shifting paracetamol procurement to Local Wholesalers to optimize stock turnaround.
                        </p>
                    </div>
                    <button className="px-10 py-6 bg-slate-900 text-white rounded-[32px] text-[11px] font-black uppercase tracking-[0.4em] flex items-center gap-4 hover:bg-slate-850 hover:shadow-2xl transition-all shadow-xl shadow-slate-200 group italic">
                        Detailed Procurement Report <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}
