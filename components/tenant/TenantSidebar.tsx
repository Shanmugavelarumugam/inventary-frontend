"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
    LayoutDashboard,
    Boxes,
    BarChart3,
    Truck,
    ShoppingCart,
    LogOut,
    Warehouse,
    Archive,
    ArrowUpDown
} from 'lucide-react';

export default function TenantSidebar() {
    const pathname = usePathname();
    const { logout, user } = useAuth();

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={18} />, path: '/tenant/dashboard' },
        { name: 'Analytics', icon: <BarChart3 size={18} />, path: '/tenant/reports' },
        { name: 'Products', icon: <Boxes size={18} />, path: '/tenant/products' },
        { name: 'Categories', icon: <Archive size={18} />, path: '/tenant/inventory' },
        { name: 'Suppliers', icon: <Truck size={18} />, path: '/tenant/suppliers' },
        { name: 'Transactions', icon: <ArrowUpDown size={18} />, path: '/tenant/stock' },
    ];

    return (
        <aside className="w-64 bg-[#011c19] flex flex-col h-full relative z-20 transition-all border-r border-[#0d2d2a]">
            {/* Branding */}
            <div className="p-6 mb-2">
                <div className="flex items-center gap-3">
                    <div className="size-8 bg-[#0d9488] rounded-lg flex items-center justify-center text-white shadow-lg shadow-teal-500/20">
                        <Warehouse size={18} />
                    </div>
                    <div className="flex flex-col">
                        <h1 className="text-white font-bold text-sm tracking-tight leading-tight">Inventory Management System</h1>
                        <p className="text-[#0d9488] text-[10px] font-medium leading-none mt-0.5">Enterprise Solution</p>
                    </div>
                </div>
            </div>

            {/* Navigation Menus */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                {menuItems.map((item) => {
                    const isActive = pathname === item.path;
                    return (
                        <Link
                            key={item.name}
                            href={item.path}
                            className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${isActive
                                ? 'bg-[#114b46] text-white'
                                : 'text-slate-400 hover:bg-[#114b46]/50 hover:text-white'
                                }`}
                        >
                            <span className={`${isActive ? 'text-white' : 'text-slate-500 group-hover:text-teal-400'} transition-colors`}>
                                {item.icon}
                            </span>
                            <span className="tracking-tight">{item.name}</span>
                        </Link>
                    );
                })}

                <div className="pt-4 mt-2 border-t border-[#0d2d2a]">
                    <Link
                        href="/tenant/orders"
                        className={`flex items-center justify-between px-4 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group ${pathname === '/tenant/orders'
                            ? 'bg-[#114b46] text-white'
                            : 'text-slate-400 hover:bg-[#114b46]/50 hover:text-white'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <span className="text-slate-500 group-hover:text-teal-400 transition-colors">
                                <ShoppingCart size={18} />
                            </span>
                            <span className="tracking-tight">Orders</span>
                        </div>
                        <span className="bg-[#0d2d2a] text-slate-400 text-[10px] px-2 py-0.5 rounded-full font-bold">12</span>
                    </Link>
                </div>
            </nav>

            {/* Bottom Section */}
            <div className="p-4 border-t border-[#0d2d2a]">
                <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all group"
                >
                    <LogOut size={18} className="text-slate-500 group-hover:text-red-400" />
                    <span>Log Out</span>
                </button>
            </div>
        </aside>
    );
}


