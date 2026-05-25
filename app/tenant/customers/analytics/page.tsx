'use client';

import React, { useState, useEffect } from 'react';
import { 
    Users, 
    TrendingUp, 
    ArrowUpRight, 
    ArrowDownRight,
    CreditCard,
    DollarSign,
    Target,
    Loader2,
    Calendar
} from 'lucide-react';
import { 
    PieChart, 
    Pie, 
    Cell, 
    ResponsiveContainer, 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip
} from 'recharts';
import CustomersService, { CustomerAnalytics } from '@/lib/api/customers';

const COLORS = ['#0d9488', '#f43f5e', '#f59e0b', '#6366f1'];


export default function CustomerAnalyticsPage() {
    const [stats, setStats] = useState<CustomerAnalytics | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchAnalytics = async () => {
        setLoading(true);
        try {
            const data = await CustomersService.getAnalytics();
            setStats(data);
        } catch (error) {
            console.error('Failed to fetch CRM analytics:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAnalytics();
    }, []);

    const mixData = stats ? [
        { name: 'RETAIL', value: stats.customerMix.retail },
        { name: 'WHOLESALE', value: stats.customerMix.wholesale },
        { name: 'MEMBER', value: stats.customerMix.member },
        { name: 'CORPORATE', value: stats.customerMix.corporate },
    ].filter(d => d.value > 0) : [];

    const topCustomersData = stats?.topByBalance ? stats.topByBalance.map((c: { name: string; currentBalance: string | number }) => ({
        name: c.name.split(' ')[0],
        balance: Number(c.currentBalance)
    })) : [];

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-teal-600" size={48} />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em]">Running CRM Intelligence...</p>
        </div>
    );

    return (
        <div className="space-y-10 animate-in fade-in duration-1000 pb-20">
            {/* High-Level Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                    { label: 'CRM Relationship Total', value: stats?.totalCustomers || 0, trend: '+4.2%', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Active Receivable (Dues)', value: `₹${stats?.totalOutstanding || 0}`, trend: '+12.5%', icon: CreditCard, color: 'text-rose-600', bg: 'bg-rose-50' },
                    { label: 'Customer Retention', value: '72%', trend: '+8.1%', icon: Target, color: 'text-teal-600', bg: 'bg-teal-50' },
                    { label: 'Avg Customer Value', value: '₹4,250', trend: '-2.4%', icon: DollarSign, color: 'text-amber-600', bg: 'bg-amber-50' },
                ].map((s, i) => (
                    <div key={i} className="bg-white border border-slate-100 p-8 rounded-[40px] shadow-sm hover:shadow-2xl transition-all group overflow-hidden relative">
                        <div className="flex items-center justify-between mb-4 relative z-10">
                            <div className={`p-4 rounded-2xl ${s.bg} ${s.color}`}>
                                <s.icon size={28} />
                            </div>
                            <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${s.trend.startsWith('+') ? 'text-teal-500' : 'text-rose-500'}`}>
                                {s.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                                {s.trend}
                            </div>
                        </div>
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic mb-1 relative z-10">{s.label}</h4>
                        <p className="text-3xl font-black text-slate-900 tracking-tighter relative z-10 italic uppercase">{s.value}</p>
                        
                        {/* Interactive BG element */}
                        <div className="absolute -bottom-8 -right-8 size-40 bg-slate-50 rounded-full opacity-0 group-hover:opacity-100 transition-all group-hover:scale-150 duration-700"></div>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Outstanding Allocation - Bar Chart */}
                <div className="lg:col-span-2 bg-white border border-slate-100 p-12 rounded-[60px] shadow-sm flex flex-col h-[550px]">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tight italic">Outstanding Exposure</h3>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">Top receivable clients analysis</p>
                        </div>
                        <button className="p-4 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-900 transition-all border border-slate-100">
                            <Calendar size={20} />
                        </button>
                    </div>

                    <div className="flex-1 w-full -ml-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={topCustomersData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fontWeight: 'bold', fill: '#94a3b8' }} />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '20px' }}
                                    itemStyle={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase' }}
                                />
                                <Bar dataKey="balance" fill="#f43f5e" radius={[12, 12, 0, 0]} barSize={50} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Relationship Mix - Pie Chart */}
                <div className="bg-slate-900 border border-slate-800 p-12 rounded-[60px] shadow-2xl flex flex-col h-[550px] text-white">
                    <div className="text-center mb-10">
                        <h3 className="text-2xl font-black uppercase tracking-tight italic mb-1 leading-none">Customer Segment</h3>
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic leading-none">Market mix analysis</p>
                    </div>

                    <div className="flex-1 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={mixData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={120}
                                    paddingAngle={10}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {mixData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-8">
                        {mixData.map((seg, i) => (
                            <div key={seg.name} className="flex items-center gap-3 bg-slate-850 p-4 rounded-3xl border border-slate-800">
                                <div className="size-3 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{seg.name} ({seg.value})</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Insight Feed */}
            <div className="bg-white border border-slate-100 rounded-[60px] p-12 shadow-sm">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                        <div className="size-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                            <TrendingUp size={20} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic leading-none">Growth Observations</h3>
                    </div>
                    <button className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b-2 border-slate-100 hover:text-indigo-600 hover:border-indigo-600 transition-all">View CRM Activity Logs</button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        { title: 'B2B Wholesale Spike', desc: 'Corporate orders have increased by 14% over the last 30 days. Consider credit limit adjustments for high-volume entities.', color: 'text-indigo-600', bg: 'bg-indigo-50' },
                        { title: 'Retention Alert', desc: '7 Member-tier customers have been inactive for > 15 days. Automation triggered for loyalty point reminders.', color: 'text-rose-600', bg: 'bg-rose-50' },
                        { title: 'Credit Risk Analysis', desc: 'Outstanding receivable aging shows 12% increase in > 30 day dues. Finance follow-ups categorized as HIGH priority.', color: 'text-amber-600', bg: 'bg-amber-50' },
                    ].map((insight, i) => (
                        <div key={i} className="p-8 rounded-[40px] bg-slate-50/50 border border-slate-50 flex flex-col gap-4">
                            <div className="flex items-center gap-2">
                                <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${insight.bg} ${insight.color} border border-white`}>{insight.title}</span>
                            </div>
                            <p className="text-sm font-bold text-slate-500 italic leading-relaxed">{insight.desc}</p>
                            <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mt-auto hover:text-slate-900 transition-colors">
                                TAKE ACTION <ArrowUpRight size={14} />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
