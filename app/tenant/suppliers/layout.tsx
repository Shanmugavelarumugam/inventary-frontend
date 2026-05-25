'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    Truck, 
    PlusCircle, 
    CreditCard,
    Package
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
    { name: 'Vendor CRM', href: '/tenant/suppliers', icon: Truck },
    { name: 'Onboard Vendor', href: '/tenant/suppliers/create', icon: PlusCircle },
    { name: 'Payables & Dues', href: '/tenant/suppliers/analytics', icon: CreditCard }, // Re-routing dues to analytics sub-view or separate page
];

export default function SuppliersLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user } = useAuth();

    const filteredNavItems = navItems.filter(() => {
        if (!user?.role) return true;
        const role = user.role.toUpperCase();
        
        // SALES_STAFF cannot see suppliers
        if (role === 'SALES_STAFF') return false;
        
        return true;
    });

    if (user?.role?.toUpperCase() === 'SALES_STAFF') {
        return (
            <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
                <Package size={64} className="text-slate-200" />
                <h2 className="text-xl font-black text-slate-400 uppercase tracking-widest italic">Procurement Restricted</h2>
                <p className="text-sm font-bold text-slate-300 italic">Please contact your administrator for vendor access.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">Supplier CRM</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-1">Vendor Relationships & Payables</p>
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
                                        ? 'bg-white text-rose-600 shadow-sm' 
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
