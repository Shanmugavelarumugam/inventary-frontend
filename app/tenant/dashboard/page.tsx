"use client";

import React from 'react';
import {
    TrendingUp,
    TrendingDown,
    Boxes,
    AlertTriangle,
    ShoppingCart,
    DollarSign,
    MoreHorizontal
} from 'lucide-react';

export default function TenantDashboard() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Page Title */}
            <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard</h1>
                <p className="text-teal-500/80 text-sm mt-1">Overview of your inventory system</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Products', value: '10', trend: 'Active products', icon: <Boxes size={20} />, color: 'teal', sub: 'Active products' },
                    { label: 'Low Stock Alerts', value: '3', trend: 'Need attention', icon: <AlertTriangle size={20} />, color: 'orange', sub: 'Need attention' },
                    { label: 'Recent Orders', value: '4', trend: '8.3%', icon: <ShoppingCart size={20} />, color: 'teal', sub: 'This month', trendDown: true },
                    { label: 'Total Revenue', value: '$6,932.53', trend: '12.5%', icon: <DollarSign size={20} />, color: 'teal', sub: 'This month', trendUp: true },
                ].map((stat, i) => (
                    <div key={i} className="bg-[#022c28]/50 border border-[#0d2d2a] rounded-2xl p-6 relative overflow-hidden group hover:border-teal-500/30 transition-all">
                        <div className="flex justify-between items-start mb-6">
                            <div className={`p-2 rounded-xl bg-[#022c28] border border-[#0d2d2a] text-${stat.color === 'teal' ? 'teal-400' : 'orange-400'}`}>
                                {stat.icon}
                            </div>
                            {stat.trendUp && (
                                <div className="flex items-center gap-1 text-teal-400 text-xs font-bold">
                                    <TrendingUp size={14} />
                                    <span>{stat.trend}</span>
                                </div>
                            )}
                            {stat.trendDown && (
                                <div className="flex items-center gap-1 text-orange-400 text-xs font-bold">
                                    <TrendingDown size={14} />
                                    <span>{stat.trend}</span>
                                </div>
                            )}
                        </div>
                        <div className="space-y-1">
                            <p className="text-slate-400 text-xs font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold text-white tracking-tight">{stat.value}</h3>
                            <p className="text-slate-500 text-[10px] uppercase tracking-wider font-bold">{stat.sub}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Trend Chart Area */}
                <div className="lg:col-span-2 bg-[#022c28]/30 border border-[#0d2d2a] rounded-2xl p-8 relative">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-white font-bold tracking-tight">Revenue Trend</h3>
                    </div>

                    <div className="h-64 relative">
                        {/* Grid Lines */}
                        <div className="absolute inset-0 flex flex-col justify-between py-2">
                            {[8000, 6000, 4000, 2000, 0].map((val) => (
                                <div key={val} className="flex items-center gap-4 w-full text-[10px] font-bold text-slate-600">
                                    <span className="w-8 text-right">{val}</span>
                                    <div className="flex-1 h-px border-t border-dashed border-[#0d2d2a]"></div>
                                </div>
                            ))}
                        </div>

                        {/* Chart Path (SVG) */}
                        <svg className="absolute inset-0 w-full h-full pt-2 pl-12" viewBox="0 0 1000 200" preserveAspectRatio="none">
                            <defs>
                                <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="#0d9488" stopOpacity="0.2" />
                                    <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M0,100 C100,105 150,90 200,95 S300,110 400,100 S500,60 600,70 S700,55 800,60 S900,75 1000,70"
                                fill="none"
                                stroke="#0d9488"
                                strokeWidth="3"
                                className="chart-path"
                            />
                            <path
                                d="M0,100 C100,105 150,90 200,95 S300,110 400,100 S500,60 600,70 S700,55 800,60 S900,75 1000,70 V200 H0 Z"
                                fill="url(#gradient)"
                            />
                        </svg>

                        {/* X-Axis Labels */}
                        <div className="absolute bottom-[-24px] left-12 right-0 flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                            {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m) => <span key={m}>{m}</span>)}
                        </div>
                    </div>
                </div>

                {/* Stock Distribution Area */}
                <div className="bg-[#022c28]/30 border border-[#0d2d2a] rounded-2xl p-8">
                    <h3 className="text-white font-bold tracking-tight mb-8">Stock Status Distribution</h3>

                    <div className="relative size-64 mx-auto flex items-center justify-center">
                        <svg className="size-full -rotate-90" viewBox="0 0 100 100">
                            {/* In Stock - Large Slice */}
                            <circle
                                cx="50" cy="50" r="40"
                                fill="transparent"
                                stroke="#0d9488"
                                strokeWidth="20"
                                strokeDasharray="188 251"
                                strokeDashoffset="0"
                            />
                            {/* Low Stock - Smaller Slice */}
                            <circle
                                cx="50" cy="50" r="40"
                                fill="transparent"
                                stroke="#f59e0b"
                                strokeWidth="20"
                                strokeDasharray="63 251"
                                strokeDashoffset="-188"
                            />
                        </svg>

                        {/* Info Tooltips (Simplified) */}
                        <div className="absolute inset-x-0 bottom-0 py-8 flex flex-col gap-2 pointer-events-none items-center">
                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                <span className="text-teal-500">In Stock: 7</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                <span className="text-orange-400">Low Stock: 3</span>
                            </div>
                            <div className="flex items-center gap-2 text-[10px] font-bold">
                                <span className="text-red-400">Out of Stock: 0</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Transaction Table Placeholder */}
            <div className="bg-[#022c28]/30 border border-[#0d2d2a] rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-[#0d2d2a] flex items-center justify-between">
                    <h3 className="text-white font-bold tracking-tight">Recent Transactions</h3>
                    <button className="text-teal-400 text-xs font-bold hover:underline">View All</button>
                </div>
                <div className="p-8 text-center py-20">
                    <div className="size-16 bg-[#022c28] border border-[#0d2d2a] rounded-2xl flex items-center justify-center mx-auto text-slate-700 mb-4">
                        <MoreHorizontal size={32} />
                    </div>
                    <p className="text-slate-500 text-sm font-medium">Transaction logs will appear here as orders are fulfilled.</p>
                </div>
            </div>
        </div>
    );
}
