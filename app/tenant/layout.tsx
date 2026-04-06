"use client";

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import TenantSidebar from '@/components/tenant/TenantSidebar';
import TenantHeader from '@/components/tenant/TenantHeader';

export default function TenantLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const { user, loading } = useAuth();
    const router = useRouter();

    React.useEffect(() => {
        if (!loading && !user) {
            router.push('/tenant-login');
            return;
        }

        if (!loading && user && user.type === 'PLATFORM') {
            router.push('/platform');
        }
    }, [user, loading, router]);

    if (loading || !user) {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#F8FAFC]">
                <div className="flex flex-col items-center space-y-6">
                    <div className="relative w-16 h-16">
                        <div className="absolute inset-0 border-4 border-[#0F766E]/20 rounded-full"></div>
                        <div className="absolute inset-0 border-4 border-[#0F766E] border-t-transparent rounded-full animate-spin"></div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden bg-[#F1F5F9] selection:bg-teal-100 selection:text-teal-900">
            <TenantSidebar />
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <TenantHeader user={user} />
                <div className="flex-1 overflow-y-auto p-10 scroll-smooth">
                    {children}
                </div>
            </main>
        </div>
    );
}
