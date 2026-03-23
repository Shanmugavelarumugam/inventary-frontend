"use client";

import React from 'react';

export default function SystemSettingsPage() {
    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>System Configuration</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Settings</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Configure global platform parameters and rules.</p>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center min-h-[500px] bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] p-20 text-center font-sans relative overflow-hidden">
                <div className="w-24 h-24 bg-[#F1F5F9] text-[#0F766E] rounded-[32px] flex items-center justify-center text-4xl mb-10 shadow-sm border border-white relative z-10 transition-transform hover:rotate-90 duration-1000">
                    ⚙️
                </div>
                <h3 className="text-3xl font-black text-[#0F172A] mb-4 tracking-tighter relative z-10">Settings</h3>
                <p className="text-[#475569] max-w-sm mb-12 font-medium opacity-60 relative z-10">Global parameters, maintenance modes, and system-wide rules will be configurable here.</p>

                <div className="flex space-x-6 relative z-10">
                    <div className="w-16 h-8 bg-[#F1F5F9] rounded-full relative p-1 border border-[#E2E8F0] shadow-inner cursor-not-allowed group">
                        <div className="w-6 h-6 bg-[#475569]/30 rounded-full transition-all"></div>
                    </div>
                    <div className="w-16 h-8 bg-[#0F766E] rounded-full relative p-1 shadow-lg shadow-teal-900/20 cursor-not-allowed group">
                        <div className="w-6 h-6 bg-white rounded-full absolute right-1 shadow-sm transition-all"></div>
                    </div>
                </div>

                <div className="mt-12 p-6 bg-[#F1F5F9]/50 rounded-[32px] border border-white relative z-10">
                    <span className="text-[9px] font-black text-[#475569] opacity-30 uppercase tracking-[0.4em]">Admin permission required</span>
                </div>

                {/* Ambient Decorative Elements */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(circle,#0F766E10_0%,transparent_70%)] -z-0"></div>
            </div>
        </div>
    );
}
