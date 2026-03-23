"use client";

import React from 'react';

export default function PaymentsPage() {
    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Billing & Revenue</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Payments</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Track all financial transactions and incoming revenue flow.</p>
                </div>
            </div>

            <div className="flex flex-col items-center justify-center min-h-[500px] bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] p-20 text-center font-sans relative overflow-hidden">
                <div className="w-24 h-24 bg-[#F1F5F9] text-[#2DD4BF] rounded-[32px] flex items-center justify-center text-4xl mb-10 shadow-sm border border-white relative z-10 transition-transform hover:scale-110 duration-500">
                    💰
                </div>
                <h3 className="text-3xl font-black text-[#0F172A] mb-4 tracking-tighter relative z-10">Payments Overview</h3>
                <p className="text-[#475569] max-w-sm mb-12 font-medium opacity-60 relative z-10">Incoming payments and transaction histories will be listed here. Integration is currently in progress.</p>

                <div className="w-full max-w-md bg-[#F1F5F9]/50 rounded-[40px] p-8 space-y-6 relative z-10 border border-white">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">Setup Progress</span>
                        <span className="text-[10px] font-black text-[#0F766E] uppercase tracking-[0.3em]">Finalizing</span>
                    </div>
                    <div className="w-full h-3 bg-white rounded-full overflow-hidden shadow-inner border border-[#E2E8F0]">
                        <div className="w-3/5 h-full bg-gradient-to-r from-[#0F766E] to-[#2DD4BF] rounded-full relative">
                            <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[length:20px_20px] animate-[stripes_1s_linear_infinite]"></div>
                        </div>
                    </div>
                    <style jsx>{`
                        @keyframes stripes {
                            from { background-position: 0 0; }
                            to { background-position: 20px 0; }
                        }
                    `}</style>
                </div>

                {/* Ambient Decorative Elements */}
                <div className="absolute top-0 right-0 w-96 h-96 bg-teal-100/30 blur-[120px] -z-0 rounded-full translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-50/20 blur-[100px] -z-0 rounded-full -translate-x-1/2 translate-y-1/2"></div>
            </div>
        </div>
    );
}
