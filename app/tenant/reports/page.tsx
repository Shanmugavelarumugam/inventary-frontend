'use client';

import React, { useState, useEffect } from 'react';
import {
    BarChart3,
    TrendingUp,
    TrendingDown,
    PieChart,
    Download,
    Calendar,
    ChevronDown,
    ArrowUpRight,
    Target,
    Zap,
    Users,
    Loader2,
    Package,
    Activity,
    Trophy
} from 'lucide-react';
import AnalyticsService, { AdvancedStats, SalesTrendItem, TenantStats } from '@/lib/api/analytics';

export default function ReportsPage() {
    const [stats, setStats] = useState<AdvancedStats | null>(null);
    const [trend, setTrend] = useState<SalesTrendItem[]>([]);
    const [tenantStats, setTenantStats] = useState<TenantStats | null>(null);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [advData, trendData, baseData] = await Promise.all([
                AnalyticsService.getAdvancedStats(),
                AnalyticsService.getSalesTrend(),
                AnalyticsService.getTenantStats()
            ]);
            setStats(advData);
            setTrend(trendData);
            setTenantStats(baseData);
        } catch (error) {
            console.error('Failed to fetch BI data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-40 gap-4">
                <Loader2 className="animate-spin text-blue-600" size={48} />
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Aggregating Business Intelligence...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Business Intelligence</h2>
                    <p className="text-slate-500 font-medium">Real-time performance metrics and predictive analytics.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-2xl text-[10px] font-black text-slate-600 uppercase tracking-widest cursor-pointer hover:shadow-lg transition-all shadow-sm">
                        <Calendar size={14} />
                        Past 6 Months
                        <ChevronDown size={14} />
                    </div>
                    <button className="flex items-center gap-2 px-6 py-3 bg-[#136dec] text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-blue-600 shadow-xl shadow-blue-500/20 transition-all active:scale-95">
                        <Download size={14} />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Performance Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Total Revenue', value: `₹${stats?.totalRevenue.toLocaleString()}`, pct: '+12.5%', icon: <TrendingUp size={24} />, color: 'emerald' },
                    { label: 'Stock Valuation', value: `₹${stats?.totalStockValue.toLocaleString()}`, pct: 'Live', icon: <Package size={24} />, color: 'blue' },
                    { label: 'Monthly Growth', value: `₹${tenantStats?.monthlySales.toLocaleString()}`, pct: '+8.2%', icon: <Zap size={24} />, color: 'orange' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm hover:shadow-2xl hover:shadow-slate-200/40 transition-all duration-500 group relative overflow-hidden">
                        <div className={`absolute top-0 right-0 size-32 bg-${stat.color === 'blue' ? '[#136dec]' : stat.color === 'emerald' ? 'emerald' : 'orange'}-500/5 rounded-bl-[100px] -mr-8 -mt-8 group-hover:scale-125 transition-transform duration-700`}></div>
                        <div className={`size-14 bg-${stat.color === 'blue' ? '[#136dec]' : stat.color === 'emerald' ? 'emerald' : 'orange'}-500/10 rounded-2xl flex items-center justify-center text-${stat.color === 'blue' ? '[#136dec]' : stat.color === 'emerald' ? 'emerald' : 'orange'}-600 mb-6 group-hover:rotate-12 transition-transform shadow-sm`}>
                            {stat.icon}
                        </div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                        <div className="flex items-baseline gap-3">
                            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                            <span className="text-[10px] font-black text-slate-400 opacity-60">{stat.pct}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sales Analytics Chart Area */}
                <div className="bg-white border border-slate-200 rounded-[40px] p-8 shadow-sm relative overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between mb-12">
                        <div className="flex flex-col">
                            <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Sales Trends</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Revenue Volume By Month</p>
                        </div>
                        <div className="flex gap-2 p-1 bg-slate-50 rounded-xl">
                            <BarChart3 size={18} className="text-[#136dec]" />
                        </div>
                    </div>

                    <div className="mt-auto h-64 flex items-end justify-between gap-6 px-4">
                        {trend.length === 0 ? (
                            <div className="flex-1 flex items-center justify-center text-slate-300 font-bold text-[10px] uppercase tracking-widest border-2 border-dashed border-slate-50 rounded-3xl h-full">Insufficient Data</div>
                        ) : trend.map((item, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                <div
                                    className="w-full bg-slate-50 rounded-2xl relative overflow-hidden group-hover:bg-[#136dec]/5 transition-colors shadow-inner"
                                    style={{ height: '180px' }}
                                >
                                    <div
                                        className="absolute bottom-0 left-0 right-0 bg-[#136dec] rounded-2xl transition-all duration-1000 group-hover:bg-blue-600 shadow-lg"
                                        style={{ height: `${Math.max(10, (item.value / Math.max(...trend.map(t => t.value || 1))) * 100)}%` }}
                                    >
                                        <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/10"></div>
                                    </div>
                                </div>
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.month}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Products Area */}
                <div className="bg-white border border-slate-200 rounded-[40px] p-8 shadow-sm flex flex-col">
                    <div className="flex flex-col mb-10">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase">Best Sellers</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Top performing items by volume</p>
                    </div>

                    <div className="space-y-6 flex-1">
                        {tenantStats?.topProducts.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center gap-4 text-slate-300">
                                <Trophy size={48} />
                                <p className="text-[10px] font-black uppercase tracking-widest">No sales data recorded</p>
                            </div>
                        ) : tenantStats?.topProducts.slice(0, 5).map((prod, i) => (
                            <div key={i} className="space-y-3 group">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                                    <span className="text-slate-600 group-hover:text-blue-600 transition-colors">{prod.name}</span>
                                    <span className="text-slate-900">{prod.totalSold} Units</span>
                                </div>
                                <div className="h-4 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-1">
                                    <div
                                        className="h-full bg-[#136dec] rounded-full transition-all duration-1000 group-hover:scale-x-105 origin-left"
                                        style={{ width: `${(prod.totalSold / (tenantStats?.topProducts[0]?.totalSold || 1)) * 100}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 flex justify-between items-center p-6 bg-slate-50 rounded-3xl border border-slate-100 group hover:bg-slate-900 hover:border-slate-800 transition-all duration-500">
                        <div className="flex items-center gap-4">
                            <div className="size-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#136dec] group-hover:bg-blue-600 group-hover:text-white transition-colors">
                                <Target size={24} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-slate-900 tracking-tight group-hover:text-white uppercase transition-colors">Inventory turnover</span>
                                <span className="text-[10px] font-bold text-slate-400 group-hover:text-slate-500 transition-colors">Goal: 12x Monthly</span>
                            </div>
                        </div>
                        <ArrowUpRight size={20} className="text-slate-300 group-hover:text-white transition-all transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </div>
                </div>
            </div>
        </div>
    );
}
