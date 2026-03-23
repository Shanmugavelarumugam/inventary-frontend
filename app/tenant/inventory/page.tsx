"use client";

import React from 'react';
import {
    Warehouse,
    ArrowUpDown,
    ArrowUpRight,
    ArrowDownLeft,
    Box,
    MapPin,
    AlertCircle,
    Boxes,
    BarChart3,
    History
} from 'lucide-react';

export default function InventoryPage() {
    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Warehouse Inventory</h2>
                    <p className="text-slate-500 font-medium">Global stock positioning and warehouse management system.</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all shadow-sm active:scale-95">
                        <ArrowUpDown size={16} />
                        Stock Transfer
                    </button>
                </div>
            </div>

            {/* Warehouse Locations */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {[
                    { name: 'London Central (L1)', location: 'East Croydon, UK', capacity: 85, items: '12,400', status: 'Optimal' },
                    { name: 'New York Hub (NY4)', location: 'Manhattan, US', capacity: 92, items: '82,100', status: 'Full' },
                    { name: 'Singapore Delta (SG1)', location: 'Jurong, SG', capacity: 42, items: '5,200', status: 'Available' },
                ].map((wh, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:shadow-[#136dec]/5 transition-all group overflow-hidden relative">
                        <div className="absolute -top-10 -right-10 size-32 bg-slate-50 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

                        <div className="relative">
                            <div className="flex items-center justify-between mb-6">
                                <div className="size-12 bg-[#136dec]/10 rounded-2xl flex items-center justify-center text-[#136dec]">
                                    <Warehouse size={24} />
                                </div>
                                <span className={`px-2 py-1 rounded-md text-[9px] font-black uppercase tracking-widest ${wh.status === 'Full' ? 'bg-red-50 text-red-600 border border-red-100' :
                                        wh.status === 'Optimal' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                                            'bg-blue-50 text-[#136dec] border border-blue-100'
                                    }`}>
                                    {wh.status}
                                </span>
                            </div>

                            <h4 className="text-xl font-black text-slate-900 tracking-tight mb-1">{wh.name}</h4>
                            <div className="flex items-center gap-2 text-slate-400 mb-6">
                                <MapPin size={12} />
                                <span className="text-[10px] font-bold uppercase tracking-widest">{wh.location}</span>
                            </div>

                            <div className="space-y-4">
                                <div className="space-y-1.5">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-wider">
                                        <span className="text-slate-400">Capacity Usage</span>
                                        <span className="text-slate-900">{wh.capacity}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden p-0.5 border border-slate-100">
                                        <div
                                            className={`h-full rounded-full transition-all duration-1000 ${wh.capacity > 90 ? 'bg-red-500' : 'bg-[#136dec]'}`}
                                            style={{ width: `${wh.capacity}%` }}
                                        ></div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 pt-2">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Units</span>
                                        <span className="text-lg font-black text-slate-900 tracking-tighter">{wh.items}</span>
                                    </div>
                                    <ArrowUpRight size={20} className="text-slate-200 ml-auto group-hover:text-[#136dec] transition-colors" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Inventory Ledger Table */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-100 bg-slate-50/20 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-white border border-slate-200 rounded-2xl shadow-sm text-[#136dec]">
                            <BarChart3 size={20} />
                        </div>
                        <div className="flex flex-col">
                            <h3 className="text-lg font-black text-slate-900 tracking-tight">Real-time Stock Ledger</h3>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Inventory Health</p>
                        </div>
                    </div>
                    <button className="flex items-center gap-2 text-xs font-black text-[#136dec] uppercase tracking-widest hover:bg-blue-50 px-4 py-2 rounded-xl transition-all">
                        <History size={16} />
                        View Full Logs
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#136dec]/[0.02] border-b border-slate-100">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Reference</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Warehouse Location</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">In Transit</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">On Shelf</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Modified</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {[
                                { name: 'Titan Gaming Pro X', wh: 'London Central (L1)', transit: 0, shelf: 450, date: '12 mins ago' },
                                { name: 'Aero Stream Mic', wh: 'Singapore Delta (SG1)', transit: 50, shelf: 12, date: '2 hours ago' },
                                { name: 'Vision Desk 360', wh: 'New York Hub (NY4)', transit: 0, shelf: 84, date: '1 day ago' },
                                { name: 'Core Hub Elite', wh: 'London Central (L1)', transit: 120, shelf: 0, date: 'Just now' },
                            ].map((item, i) => (
                                <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-4">
                                            <div className="size-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 border border-slate-100 shadow-sm group-hover:text-[#136dec] transition-colors">
                                                <Box size={20} />
                                            </div>
                                            <span className="font-bold text-slate-900 tracking-tight">{item.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-xs text-slate-500 font-bold">{item.wh}</td>
                                    <td className="px-6 py-5 text-center">
                                        <span className={`text-xs font-black ${item.transit > 0 ? 'text-blue-600' : 'text-slate-300'}`}>{item.transit}</span>
                                    </td>
                                    <td className="px-6 py-5 text-center text-xs font-black text-slate-900">{item.shelf}</td>
                                    <td className="px-6 py-5">
                                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.date}</span>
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
