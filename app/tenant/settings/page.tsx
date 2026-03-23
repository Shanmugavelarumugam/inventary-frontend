"use client";

import React from 'react';
import {
    Settings,
    User,
    Building2,
    Shield,
    Bell,
    CreditCard,
    ChevronRight,
    Save,
    Camera,
    ToggleRight
} from 'lucide-react';

export default function SettingsPage() {
    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col gap-1">
                <h2 className="text-3xl font-black text-slate-900 tracking-tighter">System Configuration</h2>
                <p className="text-slate-500 font-medium">Manage your tenant workspace, profile and security preferences.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Navigation Sidebar */}
                <aside className="w-full lg:w-72 space-y-2">
                    {[
                        { name: 'Organization', icon: <Building2 size={18} />, active: true },
                        { name: 'My Profile', icon: <User size={18} />, active: false },
                        { name: 'Security', icon: <Shield size={18} />, active: false },
                        { name: 'Notifications', icon: <Bell size={18} />, active: false },
                        { name: 'Billing', icon: <CreditCard size={18} />, active: false },
                    ].map((item, i) => (
                        <button
                            key={i}
                            className={`w-full flex items-center justify-between px-5 py-3.5 rounded-2xl font-bold text-sm transition-all ${item.active
                                    ? 'bg-[#136dec] text-white shadow-lg shadow-blue-500/20'
                                    : 'text-slate-500 hover:bg-white border border-transparent hover:border-slate-200'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                {item.icon}
                                <span>{item.name}</span>
                            </div>
                            <ChevronRight size={16} className={item.active ? 'text-white' : 'text-slate-300'} />
                        </button>
                    ))}
                </aside>

                {/* Settings Form Area */}
                <div className="flex-1 space-y-6">
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                            <div className="flex flex-col">
                                <h3 className="text-xl font-black text-slate-900 tracking-tight">Organization Details</h3>
                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Public identity and workspace settings</p>
                            </div>
                            <button className="flex items-center gap-2 px-6 py-2.5 bg-[#136dec] text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 shadow-lg shadow-blue-500/20 transition-all active:scale-95">
                                <Save size={16} />
                                Save Changes
                            </button>
                        </div>

                        <div className="space-y-8">
                            {/* Profile Image Upload */}
                            <div className="flex items-center gap-8">
                                <div className="relative group p-1 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
                                    <div className="size-24 bg-white rounded-[22px] flex items-center justify-center text-[#136dec] overflow-hidden">
                                        <Building2 size={42} strokeWidth={1} />
                                    </div>
                                    <button className="absolute -right-2 -bottom-2 size-10 bg-[#136dec] text-white rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center hover:scale-110 transition-transform">
                                        <Camera size={18} />
                                    </button>
                                </div>
                                <div className="flex flex-col gap-1">
                                    <h4 className="font-black text-slate-900 tracking-tight">Tenant Logo</h4>
                                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest leading-loose">PNG, JPG or SVG. Max 2MB.</p>
                                    <button className="text-xs font-black text-[#136dec] uppercase tracking-widest mt-1 hover:underline">Remove Logo</button>
                                </div>
                            </div>

                            {/* Input Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Organization Name</label>
                                    <input
                                        type="text"
                                        defaultValue="Stockflow Logistics LTD"
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Workspace Domain</label>
                                    <div className="flex items-center">
                                        <input
                                            type="text"
                                            defaultValue="stockflow-logistics"
                                            className="flex-1 px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-l-2xl text-sm font-bold text-slate-400 outline-none"
                                            disabled
                                        />
                                        <span className="px-5 py-3.5 bg-slate-100 border border-l-0 border-slate-200 rounded-r-2xl text-xs font-black text-slate-400 uppercase tracking-widest">
                                            .stockflow.pro
                                        </span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Contact Email</label>
                                    <input
                                        type="email"
                                        defaultValue="ops@stockflow.pro"
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Headquarters</label>
                                    <input
                                        type="text"
                                        defaultValue="London, United Kingdom"
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold text-slate-900 focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Preference Toggles */}
                    <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm">
                        <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Tenant Preferences</h4>
                        <div className="space-y-4">
                            {[
                                { title: 'Auto-Restock System', desc: 'Automatically generate purchase orders when stock is low.', active: true },
                                { title: 'Audit Trail Recording', desc: 'Keep a permanent log of all inventory movements.', active: true },
                                { title: 'External API Access', desc: 'Enable 3rd party integrations via secure API tokens.', active: false },
                            ].map((pref, i) => (
                                <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-black text-slate-900 tracking-tight">{pref.title}</span>
                                        <span className="text-xs font-medium text-slate-400">{pref.desc}</span>
                                    </div>
                                    <div className={`p-1 rounded-full transition-colors ${pref.active ? 'text-[#136dec]' : 'text-slate-200'}`}>
                                        <ToggleRight size={32} strokeWidth={1} fill={pref.active ? 'currentColor' : 'none'} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
