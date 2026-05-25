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
    Building2,
    DollarSign,
    Target,
    ArrowRight,
    Loader2,
    Zap,
    Trophy,
    Package,
    Activity,
    CloudLightning
} from 'lucide-react';
import BranchesService, { PerformanceStats } from '@/lib/api/branches';

// const COLORS = ['#4f46e5', '#e11d48', '#06b6d4', '#f59e0b', '#a855f7'];


export default function BranchPerformancePage() {
    const [stats, setStats] = useState<PerformanceStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            setLoading(true);
            try {
                const data = await BranchesService.getPerformance();
                setStats(data);
            } catch (error) {
                console.error('Failed to load branch intelligence:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-indigo-600" size={48} />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em] italic">Synthesizing Global Performance Data...</p>
        </div>
    );

    const salesData = stats?.branchSales || [];

    return (
        <div className="space-y-10 animate-in fade-in duration-1000 pb-20">
            {/* Top Insight Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { label: 'Global Revenue', value: stats?.globalRevenue ? `₹${stats.globalRevenue.toLocaleString()}` : '₹0', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-50' },
                    { label: 'Network Reach', value: stats?.totalBranches || 0, icon: Building2, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Stock Valuation', value: stats?.stockValuation ? `₹${stats.stockValuation.toLocaleString()}` : '₹0', icon: Package, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Top Performer', value: stats?.topBranch || 'N/A', icon: Trophy, color: 'text-rose-600', bg: 'bg-rose-50' },
                ].map((s, i) => (
                    <div key={i} className="bg-white border border-slate-100 rounded-[40px] p-8 shadow-sm hover:shadow-2xl transition-all group">
                        <div className="flex items-center gap-6">
                            <div className={`size-14 rounded-2xl ${s.bg} ${s.color} flex items-center justify-center group-hover:scale-110 transition-transform shadow-inner`}>
                                <s.icon size={28} />
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] italic leading-none">{s.label}</p>
                                <h4 className="text-3xl font-black text-slate-900 tracking-tighter italic italic italic leading-none">{s.value}</h4>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Charts Architecture */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Revenue Breakdown by Location */}
                <div className="lg:col-span-2 bg-white border border-slate-100 rounded-[60px] p-12 shadow-sm space-y-10">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="size-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                <Activity size={20} />
                            </div>
                            <h3 className="text-2xl font-black text-slate-900 uppercase italic italic trailing-tight">Global Revenue Heatmap</h3>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest italic animate-pulse">
                            <Zap size={14} /> Real-time Sync
                        </div>
                    </div>

                    <div className="h-[400px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={salesData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="name" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fontSize: 11, fontWeight: 900, fill: '#64748b' }}
                                />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fontWeight: 900, fill: '#64748b' }} />
                                <Tooltip 
                                    cursor={{ fill: '#f8fafc' }}
                                    contentStyle={{ borderRadius: '32px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.1)', padding: '24px' }}
                                />
                                <Bar dataKey="sales" radius={[16, 16, 16, 16]} barSize={48}>
                                    {salesData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={index === 1 ? '#4f46e5' : '#e2e8f0'} className="hover:fill-indigo-600 transition-colors cursor-pointer" />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Network Distribution Pie */}
                <div className="bg-white border border-slate-100 rounded-[60px] p-12 shadow-sm space-y-10 flex flex-col justify-between">
                    <div className="flex items-center gap-4">
                        <div className="size-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                            <Target size={20} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900 uppercase italic italic trailing-tight">Network Mix</h3>
                    </div>

                    <div className="h-[250px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={[
                                        { name: 'Stores', value: 3 },
                                        { name: 'Warehouse', value: 1 }
                                    ]}
                                    innerRadius={70}
                                    outerRadius={100}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    <Cell fill="#4f46e5" strokeWidth={0} />
                                    <Cell fill="#e11d48" strokeWidth={0} />
                                </Pie>
                                <Tooltip contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <p className="text-4xl font-black text-slate-900 italic tracking-tighter">4</p>
                            <p className="text-[10px] font-black text-slate-400 uppercase italic">Hubs</p>
                        </div>
                    </div>

                    <div className="space-y-4 pt-10 border-t border-slate-50 mt-auto">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="size-3 rounded-full bg-indigo-600"></div>
                                <span className="text-[10px] font-black uppercase text-slate-400 italic">Retail Units</span>
                            </div>
                            <span className="text-sm font-black text-slate-900 italic">75%</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="size-3 rounded-full bg-rose-600"></div>
                                <span className="text-[10px] font-black uppercase text-slate-400 italic">Central Warehouse</span>
                            </div>
                            <span className="text-sm font-black text-slate-900 italic">25%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Global Intelligence Card */}
            <div className="bg-indigo-600 rounded-[80px] p-16 shadow-3xl text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-32 text-white/5 opacity-30 pointer-events-none group-hover:scale-125 transition-transform duration-1000">
                    <CloudLightning size={320} />
                </div>
                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-12">
                    <div className="max-w-3xl space-y-8">
                        <span className="px-6 py-2 bg-white/10 rounded-full text-[11px] font-black uppercase tracking-[0.4em] italic inline-block border border-white/5">Enterprise Strategic Synthesis</span>
                        <h2 className="text-5xl font-black tracking-tight italic uppercase italic italic leading-tight">Cross-branch stock balancing has reduced waste by 12%</h2>
                        <p className="text-indigo-100 font-bold italic leading-relaxed text-xl max-w-xl">
                            By leveraging the Inter-Branch Transfer engine, your Main Store has maintained zero-out-of-stock events this quarter. Data suggests expanding &quot;Hub X&quot; capacity to NYC for optimized regional delivery.
                        </p>
                    </div>
                    <button className="px-14 py-8 bg-white text-indigo-600 rounded-[48px] text-[12px] font-black uppercase tracking-[0.4em] hover:bg-slate-900 hover:text-white transition-all shadow-3xl shadow-indigo-900/40 group/btn italic flex items-center gap-6">
                        Full Multi-Location Audit <ArrowRight size={24} className="group-hover/btn:translate-x-2 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}
