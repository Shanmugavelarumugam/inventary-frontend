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
        <header className="h-16 bg-[#011c19] flex items-center justify-between px-8 z-10 sticky top-0 border-b border-[#0d2d2a]">
            <div className="flex items-center justify-center flex-1">
                <div className="relative max-w-xl w-full group">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-teal-400 transition-colors">
                        <Search size={16} />
                    </div>
                    <input
                        className="w-full bg-[#022c28] border border-[#0d2d2a] rounded-xl pl-11 pr-4 py-2 text-sm focus:ring-4 focus:ring-teal-500/10 focus:border-teal-500/50 text-white placeholder:text-slate-500 font-medium transition-all outline-none"
                        placeholder="Search products, orders, suppliers..."
                        type="text"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                    <button className="size-8 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                        <Sun size={18} />
                    </button>
                    <button className="size-8 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                        <HelpCircle size={18} />
                    </button>
                    <button className="size-8 flex items-center justify-center text-slate-400 hover:text-white relative transition-all">
                        <Bell size={18} />
                        <span className="absolute top-1.5 right-1.5 size-1.5 bg-red-500 rounded-full"></span>
                    </button>
                    <button className="size-8 flex items-center justify-center text-slate-400 hover:text-white transition-all">
                        <Settings size={18} />
                    </button>
                </div>

                <div className="h-6 w-px bg-[#0d2d2a] mx-2"></div>

                <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-[#114b46] transition-all group">
                    <div className="size-8 bg-teal-600 rounded-lg flex items-center justify-center text-white shrink-0 overflow-hidden">
                        <UserIcon size={18} />
                    </div>
                    <div className="flex flex-col items-start pr-2">
                        <span className="text-white text-xs font-bold leading-none">Viewer User</span>
                    </div>
                    <ChevronDown size={14} className="text-slate-400 group-hover:text-white" />
                </button>
            </div>
        </header>
    );
}
