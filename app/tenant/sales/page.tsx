'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SalesRoot() {
    const router = useRouter();

    useEffect(() => {
        router.push('/tenant/sales/pos');
    }, [router]);

    return (
        <div className="flex items-center justify-center h-[60vh] text-slate-400 font-black uppercase tracking-[0.4em] animate-pulse">
            Loading Sales Module...
        </div>
    );
}
