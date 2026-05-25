"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
    LayoutGrid,
    Mail,
    Lock,
    Eye,
    EyeOff,
    ArrowRight,
    Loader2,
    ArrowLeft,
    Fingerprint,
    ShieldAlert
} from 'lucide-react';

export default function PlatformLoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const router = useRouter();
    const { login } = useAuth();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsSubmitting(true);

        try {
            await login(email, password);
            router.push('/platform');
        } catch (err: unknown) {
            const errorMessage = typeof err === 'string' ? err : (err as Error)?.message || 'Authentication failed. Please check your credentials.';
            setError(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#f6f7f8] font-sans selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden">
            {/* Geometric Background */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40"
                style={{
                    backgroundImage: 'radial-gradient(#136dec15 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            {/* Header */}
            <header className="flex items-center justify-between border-b border-slate-200 bg-white/70 backdrop-blur-md px-6 md:px-20 py-4 sticky top-0 z-50">
                <div className="flex items-center gap-3">
                    <div className="bg-[#136dec] p-2 rounded-lg text-white">
                        <LayoutGrid size={24} />
                    </div>
                    <h2 className="text-slate-900 text-lg font-bold tracking-tight">StockFlow Pro</h2>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="#" className="text-sm font-medium text-slate-600 hover:text-[#136dec] transition-colors">Admin Console</Link>
                    <button className="flex items-center justify-center rounded-lg h-10 px-5 bg-[#136dec] text-white text-sm font-semibold hover:bg-blue-600 transition-all shadow-sm">
                        Support
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center px-4 py-12 relative z-10 transition-all duration-700">
                <div className="w-full max-w-[480px] animate-in fade-in slide-in-from-bottom-8 duration-700">

                    {/* Back Link */}
                    <div className="mb-6">
                        <Link href="/login" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#136dec] transition-colors group">
                            <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                            Return to selection
                        </Link>
                    </div>

                    {/* Platform Admin Login Card */}
                    <div className="bg-white border border-slate-200 p-8 md:p-10 rounded-2xl shadow-xl shadow-slate-200/50 relative overflow-hidden">
                        <div className="flex flex-col items-center text-center mb-10">
                            <div className="w-16 h-16 bg-[#136dec]/10 rounded-2xl flex items-center justify-center mb-6 text-[#136dec]">
                                <Fingerprint size={36} strokeWidth={1.5} />
                            </div>
                            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Platform Admin</h1>
                            <p className="text-slate-500 font-medium">
                                Global management authorization required
                            </p>
                        </div>

                        {error && (
                            <div className="w-full p-4 mb-6 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold flex items-center gap-3 animate-in zoom-in-95">
                                <ShieldAlert size={16} className="shrink-0" />
                                {error}
                            </div>
                        )}

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Administrator Email</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors">
                                        <Mail size={20} />
                                    </div>
                                    <input
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-medium"
                                        placeholder="root@platform.com"
                                        disabled={isSubmitting}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex justify-between items-center px-1">
                                    <label className="text-sm font-semibold text-slate-700">Access Password</label>
                                </div>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors">
                                        <Lock size={20} />
                                    </div>
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-12 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-medium"
                                        placeholder="••••••••"
                                        disabled={isSubmitting}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-[#136dec] transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center justify-between px-1">
                                <label className="flex items-center text-slate-500 font-medium text-xs cursor-pointer transition-colors hover:text-[#136dec]">
                                    <input type="checkbox" className="mr-2.5 w-4 h-4 rounded border-slate-200 text-[#136dec] focus:ring-blue-500/20" />
                                    Keep me signed in
                                </label>
                                <Link href="/forgot-password" className="text-xs font-semibold text-[#136dec] hover:underline">
                                    Forgot password?
                                </Link>
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full py-4 px-6 bg-[#136dec] text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 mt-2 group active:scale-[0.98] ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        <span>Authorizing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Confirm Access</span>
                                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 flex flex-col items-center gap-4">
                        <div className="flex gap-6 text-[10px] font-black uppercase tracking-widest text-slate-400">
                            <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></div> Kernel_v4.2</span>
                            <span className="opacity-40">|</span>
                            <span>Secure_Node Primary</span>
                        </div>
                        <p className="text-[10px] text-slate-300 font-bold tracking-tighter">
                            AUTHENTICATED SESSION ENCRYPTED VIA 256-BIT AES MAPPING
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
