"use client";

import React from 'react';
import {
    Search,
    Bell,
    Sun,
    HelpCircle,
    Settings,
    User as UserIcon,
    ChevronDown
} from 'lucide-react';

export default function TenantHeader({ user }: { user: any }) {
    return (
        <header className="h-28 px-12 bg-white border-b border-[#E2E8F0] flex items-center justify-between relative z-10">
            <div>
                <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-1">
                    <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                    <span>Tenant Workspace</span>
                </div>
                <h1 className="text-3xl font-black text-[#0F172A] tracking-tighter">Inventory Core</h1>
            </div>

            <div className="flex items-center space-x-10">
                {/* Search Architecture */}
                <div className="relative group">
                    <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                        <svg className="w-4 h-4 text-[#475569] group-focus-within:text-[#0F766E] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                    </div>
                    <input
                        type="text"
                        placeholder="SEARCH SYSTEM..."
                        className="w-[420px] pl-14 pr-6 py-4 bg-[#F1F5F9]/60 border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#0F766E]/5 focus:border-[#0F766E] focus:bg-white transition-all font-black text-[11px] tracking-widest text-[#0F172A] placeholder:opacity-30"
                    />
                </div>

                <div className="flex items-center space-x-8">
                    <button className="w-12 h-12 flex items-center justify-center bg-white border border-[#E2E8F0] rounded-2xl text-[#475569] hover:text-[#0F766E] hover:border-[#0F766E]/30 hover:shadow-xl hover:shadow-teal-900/5 transition-all shadow-inner">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path></svg>
                    </button>

                    <div className="flex items-center space-x-4 pl-4 border-l border-[#E2E8F0] group cursor-pointer">
                        <div className="flex flex-col items-end mr-1 text-right">
                            <span className="text-xs font-black text-[#0F172A] tracking-tight">{user?.name || 'Viewer User'}</span>
                            <span className="text-[9px] font-black text-[#0F766E] uppercase tracking-widest leading-none mt-1">Tenant Admin</span>
                        </div>
                        <div className="w-12 h-12 bg-[#F1F5F9] rounded-2xl border-2 border-white overflow-hidden shadow-2xl shadow-teal-900/10 transition-transform group-hover:scale-110">
                            <img src={`https://ui-avatars.com/api/?name=${user?.name || 'Viewer'}&background=0F766E&color=fff`} alt="User" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
