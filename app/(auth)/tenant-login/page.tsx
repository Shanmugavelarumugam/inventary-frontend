"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import {
    Package,
    Warehouse,
    Building2,
    Mail,
    Lock,
    Eye,
    EyeOff,
    LogIn,
    Key,
    ArrowLeft,
    Loader2
} from 'lucide-react';

export default function TenantLoginPage() {
    const router = useRouter();
    const { login } = useAuth();

    const [companyCode, setCompanyCode] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setIsLoading(true);

        try {
            await login(email, password, companyCode);
            router.push('/tenant/dashboard');
        } catch (err: unknown) {
            const errorMessage = typeof err === 'string' ? err : (err as Error)?.message || 'Login failed. Please check your credentials and company ID.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#f6f7f8] selection:bg-blue-100 selection:text-blue-900 font-sans relative overflow-x-hidden">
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
                        <Package size={24} />
                    </div>
                    <h2 className="text-slate-900 text-lg font-bold tracking-tight">StockFlow Pro</h2>
                </div>
                <div className="flex items-center gap-4">
                    <Link href="#" className="text-sm font-medium text-slate-600 hover:text-[#136dec] transition-colors">Documentation</Link>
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
                            Back to selection
                        </Link>
                    </div>

                    {/* Login Card */}
                    <div className="bg-white border border-slate-200 p-8 md:p-10 rounded-2xl shadow-xl shadow-slate-200/50">
                        <div className="flex flex-col items-center text-center mb-8">
                            <div className="w-16 h-16 bg-[#136dec]/10 rounded-2xl flex items-center justify-center mb-6 text-[#136dec]">
                                <Warehouse size={36} strokeWidth={1.5} />
                            </div>
                            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Tenant Login</h1>
                            <p className="text-slate-500 font-medium">
                                Sign in to manage your inventory
                            </p>
                        </div>

                        {error && (
                            <div className="w-full p-4 mb-6 bg-red-50 border border-red-100 rounded-xl text-red-600 text-xs font-bold flex items-center gap-3 animate-in zoom-in-95">
                                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shrink-0"></div>
                                {error}
                            </div>
                        )}

                        <form className="space-y-5" onSubmit={handleSubmit}>
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Organization ID</label>
                                <div className="relative group">
                                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors">
                                        <Building2 size={20} />
                                    </div>
                                    <input
                                        type="text"
                                        required
                                        value={companyCode}
                                        onChange={(e) => setCompanyCode(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-medium"
                                        placeholder="my-company-workspace"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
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
                                        placeholder="name@company.com"
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center justify-between px-1">
                                    <label className="text-sm font-semibold text-slate-700">Password</label>
                                    <Link href="/forgot-password" className="text-xs font-semibold text-[#136dec] hover:underline">
                                        Forgot password?
                                    </Link>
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
                                        disabled={isLoading}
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

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full py-4 px-6 bg-[#136dec] text-white rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 mt-2 group active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" />
                                        <span>Signing In...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Sign In</span>
                                        <LogIn size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>

                        <div className="relative my-8">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-white px-3 text-slate-500 font-semibold tracking-wider">Or continue with</span>
                            </div>
                        </div>

                        <button className="w-full py-3.5 px-6 bg-white border border-slate-200 text-slate-700 rounded-xl font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-3 group">
                            <Key size={18} className="text-slate-400 group-hover:text-[#136dec] transition-colors" />
                            Single Sign-On (SSO)
                        </button>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 flex flex-col items-center gap-4">
                        <div className="flex gap-6 text-sm font-medium text-slate-500">
                            <Link href="#" className="hover:text-[#136dec] transition-colors">Terms</Link>
                            <Link href="#" className="hover:text-[#136dec] transition-colors">Privacy</Link>
                            <Link href="#" className="hover:text-[#136dec] transition-colors">Help</Link>
                        </div>
                        <p className="text-xs text-slate-400 font-medium">
                            © 2026 StockFlow Pro. Secured login system.
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
}
