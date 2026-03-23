"use client";

import React from 'react';
import {
    Truck,
    Search,
    Plus,
    Filter,
    MoreHorizontal,
    Mail,
    Phone,
    MapPin,
    Star,
    ExternalLink
} from 'lucide-react';

export default function SuppliersPage() {
    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Supplier Directory</h2>
                    <p className="text-slate-500 font-medium">Manage your global vendor relationships and procurement chains.</p>
                </div>
                <button className="flex items-center gap-2 px-6 py-3 bg-[#136dec] text-white rounded-2xl text-sm font-bold hover:bg-blue-600 shadow-lg shadow-blue-500/25 transition-all active:scale-95">
                    <Plus size={20} strokeWidth={2.5} />
                    Onboard Supplier
                </button>
            </div>

            {/* Search & Filter Bar */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors" size={20} />
                    <input
                        type="text"
                        placeholder="Search by supplier name, category or region..."
                        className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all shadow-sm"
                    />
                </div>
                <button className="flex items-center gap-2 px-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold text-slate-600 hover:bg-slate-50 transition-all shadow-sm active:scale-95">
                    <Filter size={18} />
                    Advanced Filters
                </button>
            </div>

            {/* Suppliers Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {[
                    {
                        name: 'TechLogistics Global',
                        category: 'Electronics & Components',
                        location: 'Shenzhen, China',
                        rating: 4.8,
                        status: 'Active',
                        contact: 'contact@techlogistics.com',
                        img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=100&h=100&fit=crop'
                    },
                    {
                        name: 'Nordic Furniture Corp',
                        category: 'Office Equipment',
                        location: 'Oslo, Norway',
                        rating: 4.5,
                        status: 'Active',
                        contact: 'info@nordicfurn.se',
                        img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop'
                    },
                    {
                        name: 'AeroFreight Systems',
                        category: 'Shipping & Logistics',
                        location: 'Berlin, Germany',
                        rating: 4.9,
                        status: 'Preferred',
                        contact: 'ops@aerofreight.de',
                        img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop'
                    },
                    {
                        name: 'Smart Solutions Inc',
                        category: 'Software & IT',
                        location: 'Austin, USA',
                        rating: 4.2,
                        status: 'Reviewing',
                        contact: 'support@smartsol.io',
                        img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=100&h=100&fit=crop'
                    },
                ].map((supplier, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:shadow-[#136dec]/10 transition-all duration-500 group relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4">
                            <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                                <MoreHorizontal size={20} />
                            </button>
                        </div>

                        <div className="flex gap-6 items-start">
                            <div className="size-20 rounded-2xl overflow-hidden border-2 border-slate-50 shrink-0 group-hover:scale-105 transition-transform duration-500 shadow-md">
                                <img src={supplier.img} alt={supplier.name} className="size-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                    <h4 className="text-xl font-black text-slate-900 truncate tracking-tight">{supplier.name}</h4>
                                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-widest ${supplier.status === 'Preferred' ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                                            supplier.status === 'Active' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                                                'bg-slate-100 text-slate-500 border border-slate-200'
                                        }`}>
                                        {supplier.status}
                                    </span>
                                </div>
                                <p className="text-sm font-bold text-[#136dec] mb-4">{supplier.category}</p>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="flex items-center gap-2 text-slate-500">
                                        <MapPin size={14} className="text-slate-400" />
                                        <span className="text-xs font-semibold truncate">{supplier.location}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-slate-500">
                                        <Star size={14} className="text-amber-500 fill-amber-500" />
                                        <span className="text-xs font-bold text-slate-700">{supplier.rating} / 5.0</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-50 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:text-[#136dec] hover:bg-blue-50 transition-all">
                                    <Mail size={18} />
                                </button>
                                <button className="p-2.5 bg-slate-50 text-slate-400 rounded-xl hover:text-[#136dec] hover:bg-blue-50 transition-all">
                                    <Phone size={18} />
                                </button>
                            </div>
                            <button className="flex items-center gap-2 text-xs font-black text-slate-400 hover:text-[#136dec] tracking-widest uppercase transition-colors">
                                View Profile
                                <ExternalLink size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
