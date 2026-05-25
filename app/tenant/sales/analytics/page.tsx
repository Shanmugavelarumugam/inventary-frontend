'use client';

import React, { useState, useEffect } from 'react';
import { 
    TrendingUp, 
    DollarSign, 
    ShoppingCart, 
    Users, 
    ArrowUpRight, 
    ArrowDownRight,
    Loader2
} from 'lucide-react';
import { 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip, 
    ResponsiveContainer, 
    PieChart, 
    Pie, 
    Cell,
    AreaChart,
    Area
} from 'recharts';
import SalesService, { SalesAnalytics } from '@/lib/api/sales';

const COLORS = ['#0d9488', '#f43f5e', '#f59e0b', '#6366f1'];


export default function AnalyticsPage() {
    const [stats, setStats] = useState<SalesAnalytics | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            const data = await SalesService.getAnalytics();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const salesData = stats?.salesTrend || [];
    const categoryData = stats?.categoryData || [];

    if (loading) return (
        <div className="h-[60vh] flex items-center justify-center">
            <Loader2 className="animate-spin text-teal-600" size={48} />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-1000">
            {/* Top Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Today\'s Sales', value: `₹${stats?.dailySales || 0}`, trend: '+12.5%', icon: DollarSign, color: 'text-teal-600', bg: 'bg-teal-50' },
                    { label: 'Total Orders', value: stats?.orderCount || 0, trend: '+5.2%', icon: ShoppingCart, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Active Customers', value: '128', trend: '+18.1%', icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' },
                    { label: 'Profit Margin', value: '24%', trend: '-2.4%', icon: TrendingUp, color: 'text-rose-600', bg: 'bg-rose-50' },
                ].map((w, i) => (
                    <div key={i} className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <div className={`size-14 rounded-2xl ${w.bg} ${w.color} flex items-center justify-center`}>
                                <w.icon size={28} />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${w.trend.startsWith('+') ? 'text-teal-500' : 'text-rose-500'}`}>
                                {w.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {w.trend}
                            </div>
                        </div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 relative z-10">{w.label}</h4>
                        <p className="text-4xl font-black text-slate-900 tracking-tighter relative z-10">{w.value}</p>
                        
                        <div className="absolute -bottom-4 -right-4 size-32 bg-slate-50 rounded-full opacity-0 group-hover:opacity-100 transition-all group-hover:scale-150 duration-700 pointer-events-none"></div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Weekly Sales Area Chart */}
                <div className="lg:col-span-2 bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm h-[500px] flex flex-col">
                    <div className="flex items-center justify-between mb-10">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Sales Forecast</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Weekly performance analytic</p>
                        </div>
                        <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl">
                            <button className="px-5 py-2.5 bg-white text-teal-600 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-sm">Sales</button>
                            <button className="px-5 py-2.5 text-slate-400 rounded-xl text-[10px] font-black uppercase tracking-widest hover:text-slate-600 transition-colors">Orders</button>
                        </div>
                    </div>
                    <div className="flex-1 w-full -ml-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0d9488" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '20px' }}
                                    itemStyle={{ fontSize: '12px', fontWeight: '900', textTransform: 'uppercase' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#0d9488" strokeWidth={4} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Category Split Pie Chart */}
                <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm h-[500px] flex flex-col">
                    <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic mb-10 text-center">Category Mix</h3>
                    <div className="flex-1 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={categoryData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={8}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {categoryData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-8">
                        {categoryData.map((c, i) => (
                            <div key={i} className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl">
                                <div className="size-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">{c.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Payment Section */}
            <div className="bg-slate-900 p-12 rounded-[60px] text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800 shadow-2xl">
                <div className="space-y-4 text-center md:text-left">
                    <h3 className="text-3xl font-black tracking-tight uppercase leading-none italic">Payment Mode Breakdown</h3>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px]">Real-time collection analytics</p>
                </div>
                <div className="flex flex-wrap justify-center gap-6">
                    {stats?.paymentModeSplit ? Object.entries(stats.paymentModeSplit).map(([mode, amt]) => (
                        <div key={mode} className="bg-slate-800 border border-slate-700 p-6 rounded-[32px] min-w-[160px] text-center hover:scale-110 transition-transform duration-500">
                            <p className="text-teal-400 font-black uppercase tracking-[0.2em] text-[10px] mb-2">{mode}</p>
                            <p className="text-2xl font-black tracking-tight">₹{amt}</p>
                        </div>
                    )) : (
                        Array(3).fill(0).map((_, i) => <div key={i} className="animate-pulse bg-slate-800 p-8 rounded-[32px] w-40"></div>)
                    )}
                </div>
            </div>
        </div>
    );
}
