"use client";

import React from 'react';

export default function ReportsPage() {
    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Analytics</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Reports</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Detailed business intelligence and growth metrics.</p>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center min-h-[500px] bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] p-20 text-center font-sans relative overflow-hidden">
                <div className="w-24 h-24 bg-[#F1F5F9] text-[#0F766E] rounded-[32px] flex items-center justify-center text-4xl mb-10 shadow-sm border border-white relative z-10 transition-transform hover:scale-110 duration-500">
                    📈
                </div>
                <h3 className="text-3xl font-black text-[#0F172A] mb-4 tracking-tighter relative z-10">System Reports</h3>
                <p className="text-[#475569] max-w-sm mb-12 font-medium opacity-60 relative z-10">Comprehensive PDF and Excel reports are being generated. Monthly growth charts and predictive analysis will be visualized here.</p>

                <div className="flex items-end space-x-4 mb-10 relative z-10">
                    <div className="w-4 h-16 bg-[#0F766E]/20 rounded-full animate-[grow-y_1.5s_ease-in-out_infinite] origin-bottom"></div>
                    <div className="w-4 h-24 bg-[#0F766E]/40 rounded-full animate-[grow-y_1.5s_ease-in-out_infinite_0.2s] origin-bottom"></div>
                    <div className="w-4 h-32 bg-[#0F766E]/60 rounded-full animate-[grow-y_1.5s_ease-in-out_infinite_0.4s] origin-bottom"></div>
                    <div className="w-4 h-24 bg-[#2DD4BF]/40 rounded-full animate-[grow-y_1.5s_ease-in-out_infinite_0.6s] origin-bottom"></div>
                    <div className="w-4 h-16 bg-[#2DD4BF]/20 rounded-full animate-[grow-y_1.5s_ease-in-out_infinite_0.8s] origin-bottom"></div>
                </div>

                <div className="p-6 bg-[#F1F5F9] rounded-[32px] border border-white shadow-inner relative z-10">
                    <span className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">Fetching data...</span>
                </div>

                <style jsx>{`
                    @keyframes grow-y {
                        0%, 100% { transform: scaleY(1); }
                        50% { transform: scaleY(1.3); }
                    }
                `}</style>

                {/* Ambient Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#0F766E]/5 blur-[120px] rounded-full -z-0"></div>
            </div>
        </div>
    );
}
