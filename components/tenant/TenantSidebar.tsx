"use client";

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
    LayoutDashboard,
    Package,
    Tags,
    Warehouse,
    ShoppingCart,
    Receipt,
    Users,
    Truck,
    UserCog,
    MapPin,
    BarChart3,
    CreditCard,
    Settings,
    LogOut
} from 'lucide-react';

export default function TenantSidebar() {
    const pathname = usePathname();
    const { logout, user } = useAuth();

    const menuItems = [
        { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/tenant/dashboard' },
        { name: 'Products', icon: <Package size={20} />, path: '/tenant/products' },
        { name: 'Categories', icon: <Tags size={20} />, path: '/tenant/categories' },
        { name: 'Inventory', icon: <Warehouse size={20} />, path: '/tenant/inventory' },
        { name: 'Purchases', icon: <ShoppingCart size={20} />, path: '/tenant/purchases' },
        { name: 'Sales', icon: <Receipt size={20} />, path: '/tenant/sales' },
        { name: 'Customers', icon: <Users size={20} />, path: '/tenant/customers' },
        { name: 'Suppliers', icon: <Truck size={20} />, path: '/tenant/suppliers' },
        { name: 'Users', icon: <UserCog size={20} />, path: '/tenant/users', roles: ['TENANT_ADMIN', 'BUSINESS_MANAGER'] },
        { name: 'Branches', icon: <MapPin size={20} />, path: '/tenant/branches', roles: ['TENANT_ADMIN'] },
        { name: 'Reports', icon: <BarChart3 size={20} />, path: '/tenant/reports' },
        { name: 'Subscription', icon: <CreditCard size={20} />, path: '/tenant/subscription', roles: ['TENANT_ADMIN'] },
        { name: 'Settings', icon: <Settings size={20} />, path: '/tenant/settings', roles: ['TENANT_ADMIN'] },
    ];

    // Filter menu items based on user role if roles are defined
    const filteredItems = menuItems.filter(item => {
        if (!item.roles) return true;
        return item.roles.includes(user?.role || '');
    });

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
                {filteredItems.map((item) => {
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


