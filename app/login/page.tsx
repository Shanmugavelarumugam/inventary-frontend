"use client";

import React from 'react';
import Link from 'next/link';
import { LayoutGrid, ShieldCheck, Building2, ArrowRight, LifeBuoy, FileText, Shield } from 'lucide-react';

export default function LoginPage() {
    return (
        <div className="font-sans antialiased bg-[#f6f7f8] text-slate-900 min-h-screen flex flex-col relative overflow-x-hidden selection:bg-blue-100 selection:text-blue-900">
            {/* Geometric Background Overlay */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: 'radial-gradient(#136dec30 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            {/* Top Navigation Bar */}
            <header className="flex items-center justify-between border-b border-slate-200 bg-white/70 backdrop-blur-md px-6 md:px-20 py-4 sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="bg-[#136dec] p-2 rounded-xl text-white shadow-lg shadow-blue-500/20">
                        <LayoutGrid size={24} strokeWidth={2.5} />
                    </div>
                    <h2 className="text-slate-950 text-xl font-bold tracking-tight">StockFlow Pro</h2>
                </div>
                <div className="flex items-center gap-6">
                    <a className="hidden md:block text-sm font-semibold text-slate-600 hover:text-[#136dec] transition-colors" href="#">Documentation</a>
                    <button className="flex items-center justify-center rounded-xl h-10 px-6 bg-white border border-slate-200 text-[#136dec] text-sm font-bold hover:bg-slate-50 transition-all shadow-sm">
                        Support
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
                <div className="max-w-[1000px] w-full">
                    {/* Hero Section */}
                    <div className="text-center mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <h1 className="text-slate-950 text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
                            Welcome to <span className="text-[#136dec]">StockFlow</span>
                        </h1>
                        <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                            Choose your login portal to manage your inventory <br className="hidden md:block" /> ecosystem with precision and peak efficiency.
                        </p>
                    </div>

                    {/* Login Cards */}
                    <div className="grid md:grid-cols-2 gap-8 px-4">
                        {/* Platform Admin Card */}
                        <div className="group bg-white border border-slate-200 p-10 rounded-[2rem] shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col hover:-translate-y-1 relative overflow-hidden">
                            <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 group-hover:bg-[#136dec]/10 transition-colors"></div>

                            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#136dec] group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-inner">
                                <ShieldCheck size={32} strokeWidth={2} />
                            </div>

                            <h3 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">Platform Admin</h3>
                            <p className="text-slate-500 mb-10 flex-1 leading-relaxed font-medium">
                                Access the master control panel to manage multiple tenants, configure global subscription plans, and monitor system-wide platform health and settings.
                            </p>

                            <Link href="/platform-login" className="w-full py-5 px-8 bg-slate-950 text-white rounded-2xl font-bold flex items-center justify-center gap-3 group/btn hover:bg-slate-800 transition-all active:scale-[0.98] shadow-xl shadow-slate-900/10">
                                Login as Admin
                                <ArrowRight size={20} className="group-hover/btn:translate-x-1.5 transition-transform" />
                            </Link>
                        </div>

                        {/* Tenant Login Card */}
                        <div className="group bg-white border border-slate-200 p-10 rounded-[2rem] shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 flex flex-col border-t-4 border-t-[#136dec] hover:-translate-y-1 relative overflow-hidden">
                            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-[#136dec] group-hover:text-white transition-all duration-500 group-hover:scale-110 shadow-inner">
                                <Building2 size={32} strokeWidth={2} className="text-[#136dec] group-hover:text-white transition-colors" />
                            </div>

                            <h3 className="text-2xl font-black text-slate-950 mb-4 tracking-tight">Tenant Portal</h3>
                            <p className="text-slate-500 mb-10 flex-1 leading-relaxed font-medium">
                                The core business interface. Manage your catalog of products, real-time stock levels, supplier relationships, warehouse logistics, and comprehensive sales reporting.
                            </p>

                            <Link href="/tenant-login" className="w-full py-5 px-8 bg-[#136dec] text-white rounded-2xl font-bold flex items-center justify-center gap-3 group/btn hover:bg-blue-600 transition-all active:scale-[0.98] shadow-xl shadow-blue-500/20">
                                Login as Tenant
                                <ArrowRight size={20} className="group-hover/btn:translate-x-1.5 transition-transform" />
                            </Link>
                        </div>
                    </div>

                    {/* Footer Links */}
                    <div className="mt-20 flex flex-col items-center gap-8 animate-in fade-in duration-1000 delay-500">
                        <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
                        <div className="flex flex-wrap justify-center gap-8 md:gap-12 text-sm font-bold text-slate-400">
                            <Link href="#" className="flex items-center gap-2 hover:text-[#136dec] transition-colors">
                                <FileText size={16} />
                                Terms of Service
                            </Link>
                            <Link href="#" className="flex items-center gap-2 hover:text-[#136dec] transition-colors">
                                <Shield size={16} />
                                Privacy Policy
                            </Link>
                            <Link href="#" className="flex items-center gap-2 hover:text-[#136dec] transition-colors">
                                <LifeBuoy size={16} />
                                Security Support
                            </Link>
                        </div>
                        <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">
                            © 2024 StockFlow Pro • Intelligent Enterprise Management
                        </p>
                    </div>
                </div>
            </main>

            {/* Subtle Gradient Accent */}
            <div className="absolute bottom-0 left-0 w-full h-64 bg-gradient-to-t from-blue-50/50 to-transparent -z-10 pointer-events-none"></div>
        </div>
    );
}
