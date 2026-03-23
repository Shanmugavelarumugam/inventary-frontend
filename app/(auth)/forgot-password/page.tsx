"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LayoutGrid, Mail, ArrowRight, ChevronLeft, CheckCircle2, ShieldQuestion, Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsLoading(false);
        setIsSubmitted(true);
    };

    return (
        <div className="min-h-screen bg-[#f6f7f8] flex items-center justify-center p-4 md:p-12 font-sans selection:bg-blue-100 selection:text-blue-900 overflow-hidden relative">
            {/* Background Pattern */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: 'radial-gradient(#136dec25 1px, transparent 1px)',
                    backgroundSize: '30px 30px'
                }}>
            </div>

            {/* Main Container */}
            <div className="w-full max-w-[1100px] h-full md:h-[720px] bg-white rounded-[2.5rem] shadow-[0_45px_110px_-25px_rgba(19,109,236,0.15)] border border-white flex flex-col md:flex-row overflow-hidden relative z-10 transition-all duration-700">

                {/* Back Button */}
                <Link href="/login" className="absolute top-8 left-8 z-20 flex items-center gap-2 text-slate-400 hover:text-[#136dec] font-bold text-xs uppercase tracking-widest transition-all group">
                    <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                    Back
                </Link>

                {/* Left Side: Professional Form */}
                <div className="w-full md:w-[48%] bg-white p-10 md:p-16 flex flex-col justify-center items-center md:items-start order-2 md:order-1 relative">
                    <div className="w-full max-w-sm animate-in fade-in slide-in-from-left-8 duration-1000">
                        {/* Branding */}
                        <div className="flex items-center gap-3 mb-12 opacity-80">
                            <div className="bg-[#136dec]/10 p-1.5 rounded-lg text-[#136dec]">
                                <LayoutGrid size={18} strokeWidth={2.5} />
                            </div>
                            <span className="text-sm font-black text-slate-900 tracking-tighter uppercase italic">StockFlow Pro</span>
                        </div>

                        {!isSubmitted ? (
                            <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <div className="mb-10 text-center md:text-left">
                                    <h1 className="text-4xl font-black text-slate-950 mb-4 tracking-tight leading-tight">
                                        Account <span className="text-[#136dec]">Recovery</span>
                                    </h1>
                                    <p className="text-slate-500 font-semibold text-lg leading-relaxed opacity-80">
                                        Enter your work email address to receive a secure password reset link.
                                    </p>
                                </div>

                                <form className="w-full space-y-6" onSubmit={handleSubmit}>
                                    <div className="space-y-1.5">
                                        <label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-1">Account Email</label>
                                        <div className="relative group">
                                            <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors">
                                                <Mail size={18} />
                                            </div>
                                            <input
                                                type="email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full pl-14 pr-6 py-4.5 bg-slate-50 border border-slate-100 rounded-[1.25rem] focus:outline-none focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all font-bold text-slate-900 placeholder:text-slate-300"
                                                placeholder="name@company.com"
                                                disabled={isLoading}
                                            />
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isLoading}
                                        className={`w-full py-5 bg-[#136dec] hover:bg-blue-600 text-white rounded-[1.25rem] font-black text-[13px] uppercase tracking-[0.2em] transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center group active:scale-[0.98] mt-4 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                                    >
                                        {isLoading ? (
                                            <div className="flex items-center space-x-3">
                                                <Loader2 size={18} className="animate-spin" />
                                                <span>Verifying Account...</span>
                                            </div>
                                        ) : (
                                            <>
                                                <span>Request Reset Link</span>
                                                <ArrowRight size={18} className="ml-3 group-hover:translate-x-1.5 transition-transform" />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        ) : (
                            <div className="text-center md:text-left animate-in zoom-in-95 fade-in duration-700">
                                <div className="w-16 h-16 bg-blue-50 text-[#136dec] rounded-2xl flex items-center justify-center mb-8 mx-auto md:mx-0 shadow-inner">
                                    <CheckCircle2 size={32} />
                                </div>
                                <h2 className="text-3xl font-black text-slate-950 mb-3 tracking-tight">Check your email</h2>
                                <p className="text-slate-500 font-semibold text-lg leading-relaxed mb-10 opacity-80">
                                    We've sent a secure recovery link to <br /><span className="text-[#136dec] font-bold">{email}</span>. Please check your inbox.
                                </p>
                                <button
                                    onClick={() => setIsSubmitted(false)}
                                    className="text-[11px] font-black text-blue-500 uppercase tracking-[0.2em] hover:text-blue-600 transition-colors flex items-center gap-2 mx-auto md:mx-0"
                                >
                                    <ChevronLeft size={16} />
                                    Try a different email
                                </button>
                            </div>
                        )}
                    </div>

                    <div className="w-full text-center md:text-left text-[9px] font-black text-slate-300 uppercase tracking-[0.4em] pt-12">
                        Node_Recovery Secure_Link Stable_Build v4.2
                    </div>
                </div>

                {/* Right Side: Visual Panel */}
                <div className="w-full md:w-[52%] bg-slate-950 relative overflow-hidden order-1 md:order-2 h-[400px] md:h-full">
                    <div className="absolute inset-0 z-0">
                        {/* Dynamic Grid */}
                        <div className="absolute inset-0 opacity-10"
                            style={{
                                backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                                backgroundSize: '100px 100px'
                            }}>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-br from-[#136dec]/25 to-transparent"></div>
                    </div>

                    {/* Integrated Metric Pin */}
                    <div className="absolute inset-0 z-10 flex items-center justify-center p-12">
                        <div className="w-full max-w-sm text-center space-y-8 animate-in zoom-in-95 duration-1000">
                            <div className="w-20 h-20 bg-white/5 backdrop-blur-3xl rounded-[2rem] border border-white/10 flex items-center justify-center mx-auto text-blue-400 shadow-2xl">
                                <ShieldQuestion size={40} strokeWidth={1.5} />
                            </div>
                            <div className="space-y-4">
                                <h3 className="text-2xl font-black text-white tracking-tight">Security Gateway</h3>
                                <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] opacity-80">Automated Recovery System</p>
                            </div>

                            <div className="p-8 bg-white/5 backdrop-blur-2xl border border-white/5 rounded-[2rem] text-left">
                                <div className="flex flex-col gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">Global Auth Cluster Active</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                                        <span className="text-[10px] font-black text-white/60 uppercase tracking-widest">End-to-End Encryption Verified</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Ambient Glow */}
                    <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#136dec]/10 blur-[100px] rounded-full"></div>
                </div>

            </div>
        </div>
    );
}
