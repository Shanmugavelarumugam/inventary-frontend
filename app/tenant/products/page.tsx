"use client";

import React from 'react';
import {
    Boxes,
    Search,
    Plus,
    Filter,
    MoreHorizontal,
    Package,
    ArrowUpRight,
    Tag,
    Layers,
    AlertCircle
} from 'lucide-react';

export default function ProductsPage() {
    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Product Catalog</h2>
                    <p className="text-slate-500 font-medium">Manage your product master data, variants and categorizations.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#136dec] text-white rounded-2xl text-sm font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/25 transition-all active:scale-95 group">
                    <Plus size={20} strokeWidth={2.5} className="group-hover:rotate-90 transition-transform" />
                    Create Product
                </button>
            </div>

            {/* Product Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total SKUs', value: '4,120', delta: '+12', icon: <Package size={20} />, color: 'blue' },
                    { label: 'Categories', value: '24', delta: '0', icon: <Tag size={20} />, color: 'emerald' },
                    { label: 'Active Variants', value: '1,204', delta: '+84', icon: <Layers size={20} />, color: 'orange' },
                    { label: 'Discontinued', value: '12', delta: '+2', icon: <AlertCircle size={20} />, color: 'red' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm group">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2.5 bg-${stat.color === 'blue' ? '[#136dec]' : stat.color}-500/10 rounded-xl text-${stat.color === 'blue' ? '[#136dec]' : stat.color}-600`}>
                                {stat.icon}
                            </div>
                            <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">{stat.delta}</span>
                        </div>
                        <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                        <h4 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h4>
                    </div>
                ))}
            </div>

            {/* List & Search Container */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
                <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/20">
                    <div className="flex-1 relative group">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors" size={18} />
                        <input
                            type="text"
                            placeholder="Filter by product name, SKU or manufacturer..."
                            className="w-full pl-11 pr-4 py-3 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all"
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center gap-2 px-4 py-3 bg-white border border-slate-200 rounded-xl text-xs font-black text-slate-600 uppercase tracking-widest hover:bg-slate-50 transition-all">
                            <Filter size={16} />
                            Categories
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0 divide-x divide-y divide-slate-100">
                    {[
                        { name: 'Quantum Mousepad XL', sku: 'ACC-QM-XL', price: '$45.00', cat: 'Accessories', img: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=100&h=100&fit=crop' },
                        { name: 'Nebula Gaming Desk', sku: 'FUR-NEB-24', price: '$820.00', cat: 'Furniture', img: 'https://images.unsplash.com/photo-1593642532400-2682810df593?w=100&h=100&fit=crop' },
                        { name: 'Apex Audio Pods', sku: 'AUD-APX-P1', price: '$120.00', cat: 'Electronics', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
                        { name: 'Onyx Mechanical V2', sku: 'KB-ONYX-02', price: '$185.00', cat: 'Electronics', img: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=100&h=100&fit=crop' },
                        { name: 'Prism RGB Stripe', sku: 'LGT-PRM-1M', price: '$22.00', cat: 'Lighting', img: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=100&h=100&fit=crop' },
                        { name: 'Vortex Cooling Kit', sku: 'CLR-VTX-09', price: '$85.00', cat: 'Hardware', img: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=100&h=100&fit=crop' },
                    ].map((product, i) => (
                        <div key={i} className="p-6 hover:bg-slate-50/80 transition-all duration-300 group cursor-pointer relative overflow-hidden">
                            <div className="flex gap-4">
                                <div className="size-16 rounded-2xl overflow-hidden border border-slate-100 shrink-0 group-hover:scale-105 transition-transform duration-500">
                                    <img src={product.img} alt={product.name} className="size-full object-cover" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between">
                                        <span className="text-[10px] font-black text-[#136dec] uppercase tracking-widest">{product.cat}</span>
                                        <button className="text-slate-300 hover:text-slate-600 transition-colors">
                                            <MoreHorizontal size={14} />
                                        </button>
                                    </div>
                                    <h5 className="font-bold text-slate-900 truncate mb-1">{product.name}</h5>
                                    <div className="flex items-center justify-between">
                                        <span className="text-[11px] font-bold text-slate-400 font-mono tracking-wider">{product.sku}</span>
                                        <span className="text-sm font-black text-slate-900">{product.price}</span>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="size-8 bg-[#136dec] text-white rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
                                    <ArrowUpRight size={14} />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="p-8 border-t border-slate-100 bg-slate-50/30 flex items-center justify-center">
                    <button className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] hover:text-[#136dec] transition-colors">Load More Catalog Entries</button>
                </div>
            </div>
        </div>
    );
}
