'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    ShoppingCart, 
    History, 
    ClipboardList, 
    RotateCcw, 
    BarChart3 
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
    { name: 'POS Billing', href: '/tenant/sales/pos', icon: ShoppingCart },
    { name: 'Invoices', href: '/tenant/sales/invoices', icon: History },
    { name: 'Orders', href: '/tenant/sales/orders', icon: ClipboardList },
    { name: 'Returns', href: '/tenant/sales/returns', icon: RotateCcw },
    { name: 'Analytics', href: '/tenant/sales/analytics', icon: BarChart3 },
];

export default function SalesLayout({ children }: { children: React.ReactNode }) {
    const { user } = useAuth();
    const pathname = usePathname();

    const filteredNavItems = navItems.filter(item => {
        if (!user?.role) return true;
        const role = user.role.toUpperCase();
        
        // SALES_STAFF cannot see Analytics
        if (role === 'SALES_STAFF' && item.href.includes('analytics')) {
            return false;
        }
        
        // INVENTORY_MANAGER can only see limited items (Invoices, Returns)
        if (role === 'INVENTORY_MANAGER' && ['pos', 'orders', 'analytics'].some(p => item.href.includes(p))) {
            return false;
        }

        return true;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">Sales Module</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Revenue & Transaction Engine</p>
                </div>

                <nav className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-[24px] border border-slate-200/50">
                    {filteredNavItems.map((item) => {
                        const isActive = pathname === item.href;
                        const Icon = item.icon;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`flex items-center gap-2 px-6 py-3 rounded-[20px] text-[10px] font-black uppercase tracking-widest transition-all ${
                                    isActive 
                                        ? 'bg-white text-teal-600 shadow-sm' 
                                        : 'text-slate-500 hover:text-slate-900 hover:bg-white/50'
                                }`}
                            >
                                <Icon size={14} />
                                <span className="hidden lg:inline">{item.name}</span>
                            </Link>
                        );
                    })}
                </nav>
            </div>

            <div className="min-h-[calc(100vh-220px)]">
                {children}
            </div>
        </div>
    );
}
