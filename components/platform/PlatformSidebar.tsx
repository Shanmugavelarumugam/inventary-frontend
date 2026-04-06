"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';

export default function PlatformSidebar() {
    const pathname = usePathname();
    const { logout, user } = useAuth();

    const menuItems = [
        {
            name: 'Dashboard', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z"></path></svg>
            ), path: '/platform', roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN']
        },
        {
            name: 'Tenants', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-10V4m-5 10h.01M15 7h.01M15 11h.01M15 15h.01M11 15h.01M11 19h.01M15 19h.01M7 7h.01M7 11h.01M7 15h.01M7 19h.01"></path></svg>
            ), path: '/platform/tenants', roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN']
        },
        {
            name: 'Tenant Users', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
            ), path: '/platform/tenant-users', roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN']
        },
        {
            name: 'Platform Admins', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>
            ), path: '/platform/admins', roles: ['ROOT', 'PLATFORM_ADMIN']
        },
        {
            name: 'Subscriptions', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
            ), path: '/platform/subscription-plans', roles: ['ROOT', 'PLATFORM_ADMIN']
        },
        {
            name: 'Payments', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            ), path: '/platform/payments', roles: ['ROOT', 'PLATFORM_ADMIN']
        },
        {
            name: 'Audit Logs', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            ), path: '/platform/audit-logs', roles: ['ROOT']
        },
        {
            name: 'Reports', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
            ), path: '/platform/reports', roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN']
        },
        {
            name: 'Support', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            ), path: '/platform/support', roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN']
        },
        {
            name: 'Settings', icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            ), path: '/platform/settings', roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN']
        },
    ];

    const filteredMenuItems = menuItems.filter(item =>
        item.roles.includes(user?.platformRole || '')
    );

    return (
        <aside className="w-72 bg-gradient-to-b from-[#0F766E] to-[#115E59] p-8 flex flex-col h-screen transition-all shadow-2xl relative z-20">
            {/* Branding */}
            <div className="flex items-center justify-between mb-20">
                <div className="flex items-center space-x-3 group cursor-pointer">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 shadow-inner group-hover:scale-110 transition-transform">
                        <div className="w-3.5 h-3.5 border-2 border-[#5EEAD4] rounded-[3px]"></div>
                    </div>
                    <span className="text-xl font-black text-white tracking-tighter">InventoryPro</span>
                </div>
            </div>

            <nav className="flex-1 space-y-2.5 overflow-y-auto min-h-0 pr-2 custom-scrollbar">
                {filteredMenuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center space-x-4 px-6 py-4 rounded-2xl transition-all duration-300 group relative ${isActive
                                ? 'bg-white text-[#0F766E] shadow-2xl shadow-black/20 scale-[1.05]'
                                : 'text-white/60 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <span className={`${isActive ? 'text-[#0F766E]' : 'text-white/40 group-hover:text-[#5EEAD4]'} transition-colors`}>
                                {item.icon}
                            </span>
                            <span className="text-xs font-black uppercase tracking-[0.2em]">{item.name}</span>
                            {isActive && (
                                <div className="absolute left-0 w-1.5 h-6 bg-[#0F766E] rounded-r-full"></div>
                            )}
                        </Link>
                    );
                })}
            </nav>

            <div className="pt-4 space-y-4">

                <button
                    onClick={logout}
                    className="flex items-center justify-center space-x-4 w-full py-5 bg-[#EF4444]/10 border border-[#EF4444]/20 rounded-[24px] text-[#EF4444] font-black text-[10px] uppercase tracking-[0.3em] hover:bg-[#EF4444] hover:text-white transition-all shadow-xl shadow-red-900/10"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>
                    <span>Logout</span>
                </button>
            </div>

            {/* Ambient Sidebar Polish */}
            <div className="absolute top-1/4 right-0 w-32 h-64 bg-teal-400/10 blur-[80px] -z-10"></div>
        </aside>
    );
}
