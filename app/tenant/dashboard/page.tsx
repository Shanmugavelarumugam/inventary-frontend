"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import { 
    TrendingUp, Package, AlertTriangle, Clock, 
    ShoppingCart, ArrowUpRight, ArrowDownRight, 
    Layers, Activity, Info
} from 'lucide-react';
import AnalyticsService, { TenantStats, RecentActivity, DomainWidget } from '@/lib/api/analytics';
import BusinessService, { Business } from '@/lib/api/business';
import { useAuth } from '@/hooks/useAuth';

export default function TenantDashboard() {
    const { user } = useAuth();
    const [stats, setStats] = useState<TenantStats | null>(null);
    const [activities, setActivities] = useState<RecentActivity[]>([]);
    const [business, setBusiness] = useState<Business | null>(null);
    const [domainWidgets, setDomainWidgets] = useState<DomainWidget[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [chartType, setChartType] = useState<'revenue' | 'orders'>('revenue');

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsData, activitiesData, businessData, widgetsData] = await Promise.all([
                    AnalyticsService.getTenantStats(),
                    AnalyticsService.getRecentActivity(),
                    BusinessService.getMe(),
                    AnalyticsService.getDomainWidgets()
                ]);
                setStats(statsData);
                setActivities(activitiesData);
                setBusiness(businessData);
                setDomainWidgets(widgetsData);
            } catch (error: unknown) {
                console.error('Failed to fetch dashboard data:', error);
                setError(String(error));
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    // Role-Based Access Control: Hide revenue from inventory managers
    const isInventoryManager = user?.role === 'INVENTORY_MANAGER';
    const showFinancials = !isInventoryManager;

    // Domain-Aware Labels
    const getDomainPrimaryLabel = () => {
        switch (business?.domainType) {
            case 'pharmacy': return 'Medicines';
            case 'restaurant': return 'Menu Items';
            case 'supermarket': return 'Groceries';
            default: return 'Products';
        }
    };

    const kpiCards = [
        { 
            label: 'Today Sales', 
            value: stats?.todaySales ? `₹${stats.todaySales.toLocaleString()}` : '₹0', 
            growth: stats?.growth?.sales ?? 0,
            icon: <TrendingUp className="text-emerald-600" />, 
            color: 'emerald', 
            hidden: !showFinancials 
        },
        { 
            label: 'Monthly Sales', 
            value: stats?.monthlySales ? `₹${stats.monthlySales.toLocaleString()}` : '₹0', 
            growth: stats?.growth?.monthly ?? 0,
            icon: <ShoppingCart className="text-blue-600" />, 
            color: 'blue', 
            hidden: !showFinancials 
        },
        { 
            label: 'Total Orders', 
            value: stats?.totalOrders ?? '0', 
            growth: stats?.growth?.orders ?? 0,
            icon: <Layers className="text-purple-600" />, 
            color: 'purple' 
        },
        { 
            label: 'Low Stock', 
            value: stats?.lowStockCount ?? '0', 
            icon: <AlertTriangle className="text-orange-600" />, 
            color: 'orange',
            alert: (stats?.lowStockCount ?? 0) > 0,
            link: '/tenant/products?filter=low-stock'
        },
    ].filter(card => !card.hidden);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <div className="w-12 h-12 border-4 border-teal-500/20 border-t-teal-600 rounded-full animate-spin"></div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Syncing Command Center...</p>
            </div>
        );
    }

    return (
        <div className="max-w-[1600px] mx-auto space-y-8 pb-20 animate-in fade-in slide-in-from-bottom-4 duration-1000">

            {error && (
                <div className="bg-red-50 border border-red-100 p-6 rounded-[32px] flex items-center justify-between shadow-sm animate-in zoom-in-95">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-500 text-white rounded-2xl">
                            <AlertTriangle size={24} />
                        </div>
                        <div>
                            <p className="text-red-900 font-black text-sm uppercase tracking-widest leading-none mb-1">System connectivity error</p>
                            <p className="text-red-700 text-xs font-medium opacity-60">{error}</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => window.location.reload()}
                        className="px-6 py-3 bg-white border border-red-200 text-red-600 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-50 transition-all"
                    >
                        Retry Sync
                    </button>
                </div>
            )}
            
            {/* 0. Header & Intelligence Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tighter flex items-center gap-3">
                        {business?.name} Dashboard
                        <span className="text-xs bg-teal-100 text-teal-700 font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-teal-200">
                            {business?.domainType}
                        </span>
                    </h1>
                    <p className="text-slate-500 font-medium mt-1">Status: <span className="text-emerald-600 font-bold uppercase tracking-wider">{business?.status}</span> • Manage your {getDomainPrimaryLabel().toLowerCase()} and revenue flow.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="p-3 bg-white border border-slate-200 rounded-2xl text-slate-400 hover:text-teal-600 transition-colors shadow-sm">
                        <Clock size={20} />
                    </button>
                    <Link href="/tenant/products" className="bg-slate-900 text-white px-6 py-3 rounded-2xl text-sm font-bold flex items-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-900/10">
                        <Package size={18} />
                        Catalog
                    </Link>
                </div>
            </div>

            {/* 1. KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {kpiCards.map((card, i) => (
                    <div key={i} className={`bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl transition-all group ${card.alert ? 'ring-2 ring-orange-500/10' : ''}`}>
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 bg-slate-50 rounded-2xl group-hover:bg-slate-100 transition-colors`}>
                                {card.icon}
                            </div>
                            {card.growth !== undefined && (
                                <div className={`flex items-center gap-1 text-[10px] font-black uppercase tracking-widest ${card.growth >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
                                    {card.growth >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                    {Math.abs(card.growth)}%
                                </div>
                            )}
                        </div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1">{card.label}</p>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tighter">{card.value}</h3>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* 2. Sales Trend (Main Chart) */}
                <div className="lg:col-span-2 bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Sales Overview</h3>
                            <p className="text-xs text-slate-400 font-medium tracking-wide">Last 7 days {chartType} trend</p>
                        </div>
                        <div className="flex bg-slate-50 p-1 rounded-xl">
                            <button 
                                onClick={() => setChartType('revenue')}
                                className={`px-4 py-1.5 text-[10px] font-black rounded-lg shadow-sm uppercase tracking-widest transition-all ${chartType === 'revenue' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Revenue
                            </button>
                            <button 
                                onClick={() => setChartType('orders')}
                                className={`px-4 py-1.5 text-[10px] font-black rounded-lg shadow-sm uppercase tracking-widest transition-all ${chartType === 'orders' ? 'bg-white text-slate-900' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                Orders
                            </button>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={stats?.salesTrend ?? []}>
                                <defs>
                                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0F766E" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#0F766E" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis 
                                    dataKey="date" 
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                                />
                                <YAxis 
                                    hide={!showFinancials && chartType === 'revenue'}
                                    axisLine={false} 
                                    tickLine={false} 
                                    tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }}
                                    tickFormatter={(val) => chartType === 'revenue' ? `₹${val}` : val}
                                />
                                <Tooltip 
                                    contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: string | number | readonly (string | number)[] | undefined | null) => [chartType === 'revenue' ? `₹${value}` : value, chartType === 'revenue' ? 'Revenue' : 'Orders']}
                                />
                                <Area 
                                    type="monotone" 
                                    dataKey={chartType === 'revenue' ? 'amount' : 'orders'} 
                                    stroke={chartType === 'revenue' ? '#0F766E' : '#6366f1'} 
                                    strokeWidth={3} 
                                    fillOpacity={1} 
                                    fill={chartType === 'revenue' ? 'url(#colorSales)' : 'url(#colorOrders)'} 
                                />
                                <defs>
                                    <linearGradient id="colorOrders" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                                    </linearGradient>
                                </defs>
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* 3. Inventory Alerts & Health */}
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight mb-2">Inventory Health</h3>
                    <p className="text-xs text-slate-400 font-medium tracking-wide mb-8">Action items for today</p>
                    
                    <div className="space-y-4">
                        <Link href="/tenant/products?filter=low-stock" className="flex items-center justify-between p-4 bg-orange-50 rounded-3xl border border-orange-100 group hover:bg-orange-100 transition-colors cursor-pointer block">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-orange-500 text-white rounded-2xl shadow-lg shadow-orange-500/20">
                                    <AlertTriangle size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-orange-900 uppercase tracking-widest">Low Stock</p>
                                    <p className="text-[10px] font-bold text-orange-700 opacity-60 underline decoration-orange-300">Requires attention</p>
                                </div>
                            </div>
                            <span className="text-xl font-black text-orange-900">{stats?.lowStockCount ?? 0}</span>
                        </Link>

                        <Link href="/tenant/products?filter=out-of-stock" className="flex items-center justify-between p-4 bg-rose-50 rounded-3xl border border-rose-100 group hover:bg-rose-100 transition-colors cursor-pointer block">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-rose-500 text-white rounded-2xl shadow-lg shadow-rose-500/20">
                                    <Package size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-rose-900 uppercase tracking-widest">Out of Stock</p>
                                    <p className="text-[10px] font-bold text-rose-700 opacity-60 underline decoration-rose-300">Replenish now</p>
                                </div>
                            </div>
                            <span className="text-xl font-black text-rose-900">{stats?.outOfStockCount ?? 0}</span>
                        </Link>

                        <Link href="/tenant/products?filter=near-expiry" className="flex items-center justify-between p-4 bg-blue-50 rounded-3xl border border-blue-100 group hover:bg-blue-100 transition-colors cursor-pointer block">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-500 text-white rounded-2xl shadow-lg shadow-blue-500/20">
                                    <Clock size={18} />
                                </div>
                                <div>
                                    <p className="text-xs font-black text-blue-900 uppercase tracking-widest">Near Expiry</p>
                                    <p className="text-[10px] font-bold text-blue-700 opacity-60 underline decoration-blue-300">Action needed</p>
                                </div>
                            </div>
                            <span className="text-xl font-black text-blue-900">{stats?.nearExpiryCount ?? 0}</span>
                        </Link>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* 4. Top Performing Items */}
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black text-slate-900 tracking-tight">Top {getDomainPrimaryLabel()}</h3>
                            <p className="text-xs text-slate-400 font-medium tracking-wide">Most moving by volume</p>
                        </div>
                        <TrendingUp size={20} className="text-slate-300" />
                    </div>
                    
                    <div className="space-y-6 flex-1 flex flex-col justify-center">
                        {stats?.topProducts.length === 0 ? (
                            <div className="text-center py-10 opacity-30 font-black uppercase text-xs tracking-widest">No movement recorded yet</div>
                        ) : stats?.topProducts.map((p, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between text-xs font-bold text-slate-700">
                                    <span>{p.name}</span>
                                    <span>{p.totalSold} sold</span>
                                </div>
                                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100">
                                    <div 
                                        className="h-full bg-teal-600 rounded-full transition-all duration-1000" 
                                        style={{ width: `${Math.min(100, (p.totalSold / (stats?.topProducts[0].totalSold || 1)) * 100)}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* 5. Business Insights (AI-like) */}
                <div className="bg-slate-900 p-8 rounded-[40px] shadow-2xl shadow-slate-900/20 text-white">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2 bg-teal-500 rounded-lg">
                            <Info size={16} className="text-white" />
                        </div>
                        <h3 className="text-xl font-black tracking-tight">Business Insights</h3>
                    </div>
                    
                    <div className="space-y-6">
                        {stats?.insights && stats.insights.length > 0 ? (
                            stats.insights.map((insight, i) => (
                                <div key={i} className="flex gap-4 items-start bg-white/5 p-4 rounded-3xl border border-white/5 animate-in slide-in-from-right-4 duration-500" style={{ animationDelay: `${i * 150}ms` }}>
                                    <div className={`p-2 rounded-xl ${
                                        insight.includes('Sales are up') ? 'bg-emerald-500/20 text-emerald-400' :
                                        insight.includes('dipped') ? 'bg-rose-500/20 text-rose-400' :
                                        insight.includes('expiring') ? 'bg-blue-500/20 text-blue-400' :
                                        'bg-orange-500/20 text-orange-400'
                                    }`}>
                                        {insight.includes('Sales') ? <TrendingUp size={16} /> : 
                                         insight.includes('expiring') ? <Clock size={16} /> :
                                         <AlertTriangle size={16} />}
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-100 mb-1">
                                            {insight.includes('Sales') ? 'Performance Insight' : 
                                             insight.includes('expiring') ? 'Expiry Alert' : 'Stock Intelligence'}
                                        </p>
                                        <p className="text-[11px] text-slate-400 leading-relaxed font-medium">{insight}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex flex-col items-center justify-center py-10 opacity-20">
                                <Activity size={32} className="mb-4" />
                                <p className="text-[10px] font-black uppercase tracking-widest">Gathering intelligence...</p>
                            </div>
                        )}
                        {domainWidgets.map((widget) => (
                            <div key={widget.id} className="flex gap-4 items-start bg-white/5 p-4 rounded-3xl border border-white/5 opacity-80 mt-4">
                                <div className="p-2 bg-blue-500/20 text-blue-400 rounded-xl">
                                    <Activity size={16} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-100 mb-1">{widget.title}</p>
                                    <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                                        {widget.message}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 6. Recent Activity Feed */}
            <div className="bg-white rounded-[48px] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/20">
                    <div>
                        <h3 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                            <Activity size={20} className="text-slate-400" />
                            Command Feed
                        </h3>
                    </div>
                    <Link href="/tenant/inventory" className="text-[10px] font-black uppercase text-slate-400 tracking-widest hover:text-teal-600 transition-colors">Audit Full Logs</Link>
                </div>
                <div className="divide-y divide-slate-50">
                    {activities.length === 0 ? (
                        <div className="p-12 text-center text-slate-300 font-black uppercase text-xs tracking-widest">No recent command logs</div>
                    ) : activities.map((activity, i) => (
                        <div key={i} className="px-8 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors group">
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-black ${activity.type === 'IN' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                    {activity.type}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{activity.productName}</p>
                                    <p className="text-[10px] font-medium text-slate-400">Stock {activity.type === 'IN' ? 'Incoming' : 'Withdrawal'} order processed</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-black text-slate-900">{activity.quantity} qty</p>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{new Date(activity.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
}


