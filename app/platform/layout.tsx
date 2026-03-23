"use client";

import React, { useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import PlatformSidebar from '@/components/platform/PlatformSidebar';
import PlatformHeader from '@/components/platform/PlatformHeader';

export default function PlatformLayout({ children }: { children: React.ReactNode }) {
    const { user, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !user) {
            router.push('/platform-login');
            return;
        }

        if (!loading && user && user.type === 'TENANT') {
            router.push('/tenant/dashboard');
        }
    }, [user, loading, router]);

    if (loading || !user || user.type !== 'PLATFORM') {
        return (
            <div className="h-screen w-full flex items-center justify-center bg-[#F1F5F9]">
                <div className="relative w-16 h-16">
                    <div className="absolute inset-0 border-4 border-slate-200 rounded-full"></div>
                    <div className="absolute inset-0 border-4 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen overflow-hidden bg-[#F1F5F9]">
            <PlatformSidebar />
            <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <PlatformHeader />
                <div className="flex-1 overflow-y-auto p-10">
                    {children}
                </div>
            </main>
        </div>
    );
}
