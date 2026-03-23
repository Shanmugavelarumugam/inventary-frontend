"use client";

import React from 'react';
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
    Users
} from 'lucide-react';

export default function ReportsPage() {
    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Business Intelligence</h2>
                    <p className="text-slate-500 font-medium">Advanced analytics and performance metrics for your inventory.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-600 uppercase tracking-widest cursor-pointer hover:shadow-lg hover:shadow-slate-200/50 transition-all">
                        <Calendar size={14} />
                        Quarterly Report
                        <ChevronDown size={14} />
                    </div>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-[#136dec] text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 shadow-lg shadow-blue-500/25 transition-all">
                        <Download size={14} />
                        Export PDF
                    </button>
                </div>
            </div>

            {/* Performance Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: 'Revenue Growth', value: '$248,500', pct: '+24.5%', icon: <TrendingUp size={24} />, color: 'emerald' },
                    { label: 'Operational Cost', value: '$82,100', pct: '-5.2%', icon: <TrendingDown size={24} />, color: 'blue' },
                    { label: 'Stock Turnover', value: '4.8x', pct: '+1.2%', icon: <Zap size={24} />, color: 'orange' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-2xl hover:shadow-slate-200/30 transition-all duration-500 group relative overflow-hidden">
                        <div className={`absolute top-0 right-0 size-32 bg-${stat.color === 'blue' ? '[#136dec]' : stat.color}-500/5 rounded-bl-[100px] -mr-8 -mt-8 group-hover:scale-125 transition-transform duration-700`}></div>
                        <div className={`size-14 bg-${stat.color === 'blue' ? '[#136dec]' : stat.color}-500/10 rounded-2xl flex items-center justify-center text-${stat.color === 'blue' ? '[#136dec]' : stat.color}-600 mb-6 group-hover:rotate-12 transition-transform`}>
                            {stat.icon}
                        </div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                        <div className="flex items-end gap-3">
                            <h3 className="text-3xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                            <span className={`text-sm font-black text-${stat.color === 'blue' ? 'blue' : stat.color}-600 mb-1`}>{stat.pct}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sales Analytics Chart Area */}
                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm relative overflow-hidden">
                    <div className="flex items-center justify-between mb-12">
                        <div className="flex flex-col">
                            <h3 className="text-lg font-black text-slate-900 tracking-tight">Sales Trends</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Monthly Performance Volume</p>
                        </div>
                        <div className="flex gap-2">
                            <div className="size-3 bg-[#136dec] rounded-full"></div>
                            <div className="size-3 bg-blue-100 rounded-full"></div>
                        </div>
                    </div>

                    <div className="h-64 flex items-end justify-between gap-4">
                        {[40, 65, 45, 90, 75, 55, 85, 100, 70, 60, 80, 95].map((val, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-3 group">
                                <div
                                    className="w-full bg-slate-50 rounded-lg relative overflow-hidden group-hover:bg-[#136dec]/5 transition-colors"
                                    style={{ height: '200px' }}
                                >
                                    <div
                                        className="absolute bottom-0 left-0 right-0 bg-[#136dec] rounded-lg transition-all duration-1000 group-hover:bg-blue-600"
                                        style={{ height: `${val}%` }}
                                    >
                                        <div className="absolute top-0 left-0 right-0 h-1/2 bg-white/10"></div>
                                    </div>
                                </div>
                                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'][i]}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Distribution Chart Area */}
                <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                    <div className="flex flex-col mb-10">
                        <h3 className="text-lg font-black text-slate-900 tracking-tight">Inventory Distribution</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stock Allocation By Category</p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { name: 'Consumer Electronics', val: 75, color: 'blue' },
                            { name: 'Office Equipment', val: 45, color: 'orange' },
                            { name: 'Industrial Tools', val: 32, color: 'emerald' },
                            { name: 'Personal Accessories', val: 18, color: 'red' },
                        ].map((cat, i) => (
                            <div key={i} className="space-y-2">
                                <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-wider">
                                    <span className="text-slate-600">{cat.name}</span>
                                    <span className="text-slate-900">{cat.val}%</span>
                                </div>
                                <div className="h-3 w-full bg-slate-50 rounded-full overflow-hidden border border-slate-100 p-0.5">
                                    <div
                                        className={`h-full bg-${cat.color === 'blue' ? '[#136dec]' : cat.color + '-500'} rounded-full transition-all duration-1000`}
                                        style={{ width: `${cat.val}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-12 flex justify-between items-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-4">
                            <div className="size-12 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#136dec]">
                                <Target size={24} />
                            </div>
                            <div className="flex flex-col">
                                <span className="text-xs font-black text-slate-900 tracking-tight">Annual Target</span>
                                <span className="text-[10px] font-bold text-slate-400">82% Achieved</span>
                            </div>
                        </div>
                        <ArrowUpRight size={20} className="text-slate-300" />
                    </div>
                </div>
            </div>
        </div>
    );
}
