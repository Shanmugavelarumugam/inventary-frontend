"use client";

import React from 'react';
import {
    BarChart3,
    ArrowUpRight,
    ArrowDownLeft,
    AlertCircle,
    Boxes,
    Search,
    Filter,
    Download,
    History,
    RefreshCw
} from 'lucide-react';

export default function StockManagementPage() {
    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Stock Management</h2>
                    <p className="text-slate-500 font-medium">Monitor real-time inventory levels and stock movements.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:shadow-lg hover:shadow-slate-200/50 transition-all active:scale-95 group">
                        <History size={18} className="text-slate-400 group-hover:text-[#136dec] transition-colors" />
                        Movement History
                    </button>
                    <button className="flex items-center gap-2 px-5 py-2.5 bg-[#136dec] text-white rounded-xl text-sm font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/20 transition-all active:scale-95">
                        <RefreshCw size={18} />
                        Update Stock
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Inventory Value', value: '$842,500', trend: '+12.5%', icon: <BarChart3 size={24} />, color: 'blue' },
                    { label: 'Out of Stock', value: '42', trend: '-2', icon: <Boxes size={24} />, color: 'red' },
                    { label: 'Stock In (24h)', value: '1,204', trend: '+85', icon: <ArrowUpRight size={24} />, color: 'emerald' },
                    { label: 'Stock Out (24h)', value: '845', trend: '+12', icon: <ArrowDownLeft size={24} />, color: 'orange' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:shadow-slate-200/30 transition-all group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 bg-${stat.color === 'blue' ? '[#136dec]' : stat.color}-500/10 rounded-xl text-${stat.color === 'blue' ? '[#136dec]' : stat.color}-600 group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${stat.trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>
                                {stat.trend}
                            </span>
                        </div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                        <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
                    </div>
                ))}
            </div>

            {/* Main Stock Table */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
                <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/30">
                    <div className="flex flex-col">
                        <h3 className="text-lg font-black text-slate-900 tracking-tight">Active Stock Ledger</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time SKU Availability</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors" size={18} />
                            <input
                                type="text"
                                placeholder="Search inventory..."
                                className="pl-11 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all w-64"
                            />
                        </div>
                        <button className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition-all">
                            <Filter size={20} />
                        </button>
                        <button className="p-3 bg-white border border-slate-200 rounded-xl text-[#136dec] hover:bg-blue-50 transition-all">
                            <Download size={20} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Information</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">In Stock</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Reserved</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Available</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Stock Health</th>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {[
                                { name: 'Titan Gaming Pro X', sku: 'HW-TG-2024', inStock: 450, reserved: 24, available: 426, status: 'Optimal', color: 'emerald' },
                                { name: 'Aero Stream Mic', sku: 'AU-AS-M2', inStock: 12, reserved: 8, available: 4, status: 'Low Stock', color: 'red' },
                                { name: 'Vision Desk 360', sku: 'FN-VD-360', inStock: 84, reserved: 15, available: 69, status: 'Healthy', color: 'blue' },
                                { name: 'Core Hub Elite', sku: 'HW-CH-E1', inStock: 0, reserved: 0, available: 0, status: 'Out of Stock', color: 'slate' },
                                { name: 'Lumina Keycap Set', sku: 'HW-LK-RGB', inStock: 1204, reserved: 450, available: 754, status: 'Optimal', color: 'emerald' },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-slate-900 tracking-tight">{item.name}</span>
                                            <span className="text-[11px] font-bold text-slate-400 font-mono tracking-wider">{item.sku}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-center font-bold text-slate-600">{item.inStock}</td>
                                    <td className="px-6 py-5 text-center font-bold text-slate-400">{item.reserved}</td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`px-3 py-1 bg-${item.color}-50 text-${item.color}-600 rounded-lg font-black text-sm`}>
                                            {item.available}
                                        </span>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden w-24">
                                                <div
                                                    className={`h-full bg-${item.color}-500 transition-all duration-1000`}
                                                    style={{ width: item.status === 'Optimal' ? '90%' : item.status === 'Healthy' ? '70%' : item.status === 'Low Stock' ? '15%' : '0%' }}
                                                ></div>
                                            </div>
                                            <span className={`text-[10px] font-black uppercase text-${item.color}-600`}>{item.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 text-slate-300 hover:text-[#136dec] hover:bg-blue-50 rounded-lg transition-all active:scale-90">
                                            <AlertCircle size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
