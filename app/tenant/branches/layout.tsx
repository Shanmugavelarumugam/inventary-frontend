'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
    LayoutGrid, 
    PlusCircle, 
    RefreshCw, 
    BarChart3
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const navItems = [
    { name: 'Multi-Location Grid', href: '/tenant/branches', icon: LayoutGrid },
    { name: 'Expand Network', href: '/tenant/branches/create', icon: PlusCircle },
    { name: 'Stock Logistics', href: '/tenant/branches/transfers', icon: RefreshCw },
    { name: 'Branch Intelligence', href: '/tenant/branches/performance', icon: BarChart3 },
];

export default function BranchesLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user } = useAuth();

    const filteredNavItems = navItems.filter(item => {
        if (!user?.role) return true;
        const role = user.role.toUpperCase();
        
        // SALES_STAFF see only their assigned branch (List is enough)
        if (role === 'SALES_STAFF') return item.href === '/tenant/branches';
        
        return true;
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight uppercase italic">Branches Control Center</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-1 italic">Multi-Location Inventory & Logistics</p>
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
                                        ? 'bg-white text-indigo-600 shadow-sm' 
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
