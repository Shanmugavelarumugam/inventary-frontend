"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/useAuth';
import { 
    LayoutGrid, 
    Building2, 
    Mail, 
    User, 
    Lock, 
    Eye, 
    EyeOff, 
    ArrowRight, 
    CheckCircle2, 
    Copy, 
    ArrowLeft,
    Loader2,
    Briefcase
} from 'lucide-react';

export default function SignUpPage() {
    const { register } = useAuth();
    
    // Form State
    const [formData, setFormData] = useState({
        businessName: '',
        domainType: 'pharmacy',
        businessEmail: '',
        adminName: '',
        adminEmail: '',
        adminPassword: '',
        phone: '',
        address: ''
    });
    
    const [showPassword, setShowPassword] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [successData, setSuccessData] = useState<{ business: { companyCode: string } } | null>(null);
    const [copied, setCopied] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        
        try {
            const result = await register(formData);
            setSuccessData(result);
        } catch (err: unknown) {
            const errorMessage = typeof err === 'string' ? err : (err as Error)?.message || 'Registration failed. Please try again.';
            setError(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const copyToClipboard = () => {
        if (successData?.business.companyCode) {
            navigator.clipboard.writeText(successData.business.companyCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (successData) {
        return (
            <div className="min-h-screen flex flex-col bg-[#f6f7f8] font-sans selection:bg-blue-100 selection:text-blue-900 relative overflow-x-hidden items-center justify-center p-6">
                <div className="max-w-[540px] w-full animate-in zoom-in-95 duration-500">
                    <div className="bg-white border border-slate-200 p-10 rounded-3xl shadow-2xl shadow-blue-500/5 text-center">
                        <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center mb-8 mx-auto text-emerald-500">
                            <CheckCircle2 size={48} strokeWidth={1.5} className="animate-in zoom-in spin-in-12 duration-700" />
                        </div>
                        
                        <h1 className="text-3xl font-black text-slate-950 mb-3 tracking-tighter">Registration Successful!</h1>
                        <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                            Your business has been registered. Please save your unique **Organization ID** below. You will need this to log in.
                        </p>

                        <div className="bg-slate-50 rounded-2xl p-6 border-2 border-dashed border-slate-200 mb-10 relative group">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Your Organization ID</p>
                            <div className="flex items-center justify-center gap-4">
                                <span className="text-4xl font-black text-[#136dec] tracking-tighter letter-spacing-widest">
                                    {successData.business.companyCode}
                                </span>
                                <button 
                                    onClick={copyToClipboard}
                                    className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-[#136dec] hover:border-[#136dec] transition-all shadow-sm active:scale-95"
                                    title="Copy to clipboard"
                                >
                                    {copied ? <CheckCircle2 size={20} className="text-emerald-500" /> : <Copy size={20} />}
                                </button>
                            </div>
                            {copied && (
                                <p className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">
                                    COPIED!
                                </p>
                            )}
                        </div>

                        <Link href="/tenant-login" className="w-full py-5 px-8 bg-[#136dec] text-white rounded-2xl font-bold flex items-center justify-center gap-3 group/btn hover:bg-blue-600 transition-all active:scale-[0.98] shadow-xl shadow-blue-500/20">
                            Continue to Login
                            <ArrowRight size={20} className="group-hover/btn:translate-x-1.5 transition-transform" />
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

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
                    <Link href="/login" className="text-sm font-semibold text-[#136dec] hover:underline">
                        Sign In Instead
                    </Link>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center px-4 py-16 relative z-10">
                <div className="w-full max-w-[800px] animate-in fade-in slide-in-from-bottom-8 duration-700">
                    
                    {/* Hero Text */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-black text-slate-950 tracking-tighter mb-4">Start your business journey</h1>
                        <p className="text-slate-500 text-lg font-medium">Create a high-performance inventory ecosystem in minutes.</p>
                    </div>

                    {error && (
                        <div className="w-full p-5 mb-8 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold flex items-center gap-4 animate-in zoom-in-95">
                            <div className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse shrink-0"></div>
                            {error}
                        </div>
                    )}

                    <form className="bg-white border border-slate-200 p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/50" onSubmit={handleSubmit}>
                        <div className="grid md:grid-cols-2 gap-x-10 gap-y-8">
                            
                            {/* Business Information Section */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-[#136dec]">
                                        <Briefcase size={18} />
                                    </div>
                                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Business Details</h3>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Business Name</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors font-bold text-xl uppercase tracking-tighter">B</div>
                                        <input 
                                            type="text" 
                                            required 
                                            value={formData.businessName}
                                            onChange={(e) => setFormData({...formData, businessName: e.target.value})}
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="E.G. NEXUS PHARMACEUTICALS"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Domain Type</label>
                                    <select 
                                        required 
                                        value={formData.domainType}
                                        onChange={(e) => setFormData({...formData, domainType: e.target.value})}
                                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold cursor-pointer appearance-none"
                                    >
                                        <option value="pharmacy">PHARMACY</option>
                                        <option value="supermarket">SUPERMARKET</option>
                                        <option value="retail">RETAIL</option>
                                        <option value="warehouse">WAREHOUSE</option>
                                        <option value="restaurant">RESTAURANT</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Business Email</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors"><Mail size={20} /></div>
                                        <input 
                                            type="email" 
                                            required 
                                            value={formData.businessEmail}
                                            onChange={(e) => setFormData({...formData, businessEmail: e.target.value})}
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="INFO@NEXUSPHARMA.COM"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors font-bold text-lg">+</div>
                                        <input 
                                            type="tel" 
                                            value={formData.phone}
                                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="919876543210"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Business Address</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors"><Building2 size={20} /></div>
                                        <input 
                                            type="text" 
                                            value={formData.address}
                                            onChange={(e) => setFormData({...formData, address: e.target.value})}
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="123 STREET, CITY"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Admin Information Section */}
                            <div className="space-y-8">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center text-orange-600">
                                        <CheckCircle2 size={18} />
                                    </div>
                                    <h3 className="text-lg font-black text-slate-900 tracking-tight">Admin Account</h3>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors"><User size={20} /></div>
                                        <input 
                                            type="text" 
                                            required 
                                            value={formData.adminName}
                                            onChange={(e) => setFormData({...formData, adminName: e.target.value})}
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="AMIT SHARMA"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Admin Email</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors"><Mail size={20} /></div>
                                        <input 
                                            type="email" 
                                            required 
                                            value={formData.adminEmail}
                                            onChange={(e) => setFormData({...formData, adminEmail: e.target.value})}
                                            className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="AMIT@NEXUSPHARMA.COM"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Admin Password</label>
                                    <div className="relative group">
                                        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#136dec] transition-colors"><Lock size={20} /></div>
                                        <input 
                                            type={showPassword ? "text" : "password"} 
                                            required 
                                            value={formData.adminPassword}
                                            onChange={(e) => setFormData({...formData, adminPassword: e.target.value})}
                                            className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-300 focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] focus:bg-white transition-all outline-none font-bold"
                                            placeholder="••••••••"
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
                            </div>
                        </div>

                        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
                            <Link href="/login" className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-[#136dec] transition-colors">
                                <ArrowLeft size={18} />
                                Back to selection
                            </Link>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full md:w-auto min-w-[240px] py-5 px-10 bg-[#136dec] text-white rounded-2xl font-black text-base uppercase tracking-widest shadow-2xl shadow-blue-500/30 flex items-center justify-center gap-3 transition-all hover:bg-blue-600 hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? (
                                    <>
                                        <Loader2 size={24} className="animate-spin" />
                                        <span>Registering...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Create Account</span>
                                        <ArrowRight size={22} className="group-hover:translate-x-1.5 transition-transform" />
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <p className="mt-10 text-center text-slate-400 text-sm font-medium">
                        By registering, you agree to our <Link href="#" className="text-[#136dec] font-bold hover:underline">Terms of Service</Link> and <Link href="#" className="text-[#136dec] font-bold hover:underline">Privacy Policy</Link>.
                    </p>
                </div>
            </main>
        </div>
    );
}
