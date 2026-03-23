import React from 'react';

export default function Loading() {
    return (
        <div className="max-w-[1400px] mx-auto space-y-12 animate-pulse p-8">
            {/* Banner Skeleton */}
            <div className="h-[420px] bg-slate-200 rounded-[56px] w-full"></div>

            {/* Stats Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="h-44 bg-slate-200 rounded-[40px] w-full"></div>
                ))}
            </div>

            {/* Charts Section Skeleton */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2 h-[480px] bg-slate-200 rounded-[48px]"></div>
                <div className="h-[480px] bg-slate-200 rounded-[48px]"></div>
            </div>
        </div>
    );
}
