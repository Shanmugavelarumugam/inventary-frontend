"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import TenantService from '@/lib/api/tenants';

export default function PlatformDashboard() {
    const [stats, setStats] = useState({
        totalTenants: 0,
        recentTenants: [] as any[]
    });
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch recent tenants and get total count
                const response = await TenantService.getTenants(1, 4);
                setStats({
                    totalTenants: response.meta?.total || 0,
                    recentTenants: response.data || []
                });
            } catch (err: any) {
                console.error("Failed to fetch dashboard data:", err);
                setError(err.toString());
            }
        };

        fetchDashboardData();
    }, []);

    const getStatusColor = (status: string | undefined | null) => {
        if (!status) return '#475569';
        switch (status.toUpperCase()) {
            case 'ACTIVE': return '#22C55E';
            case 'SUSPENDED': return '#EF4444';
            case 'TRIAL': return '#F59E0B';
            default: return '#475569';
        }
    };

    const renderPlanName = (plan: any) => {
        const val = plan?.name || plan?.id || plan || '-';
        if (val === 'STARTER') return 'FREE';
        if (val === 'GROWTH' || val === 'PRO') return 'BASIC';
        if (val === 'ELITE') return 'PROFESSIONAL';
        if (val === '-') return 'FREE';
        return val;
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {error && (
                <div className="bg-red-50 border border-red-200 p-6 rounded-[24px] flex items-center justify-between shadow-sm animate-in zoom-in-95">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-red-500 text-white rounded-xl">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
                        </div>
                        <div>
                            <p className="text-red-900 font-black text-sm uppercase tracking-wider">Access Restricted</p>
                            <p className="text-red-700 text-xs font-medium opacity-80">{error}</p>
                        </div>
                    </div>
                    <Link href="/platform-login" className="px-6 py-3 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all shadow-lg shadow-red-600/20">
                        Login as Admin
                    </Link>
                </div>
            )}

            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span>Overview</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Overview</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Global business health and system performance oversight.</p>
                </div>
                <div className="flex items-center space-x-4">
                    <button className="px-6 py-4 bg-white border border-[#E2E8F0] rounded-2xl text-[11px] font-black text-[#475569] hover:text-[#0F766E] hover:shadow-xl hover:shadow-teal-900/5 transition-all uppercase tracking-widest leading-none">Export PDF</button>
                    <button className="px-6 py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all uppercase tracking-widest leading-none">System Report</button>
                </div>
            </div>

            {/* Global Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Total Tenants', value: stats.totalTenants.toString(), growth: '+12%', icon: '🏢', color: '#0F766E' },
                    { label: 'Monthly Revenue', value: '₹4,25,800', growth: '+18.4%', icon: '💰', color: '#2DD4BF' },
                    { label: 'Active Sessions', value: '1,892', growth: '+5.2%', icon: '📈', color: '#2DD4BF' },
                    { label: 'System Health', value: '99.9%', growth: 'Stable', icon: '🛡️', color: '#0F766E' }
                ].map((stat, i) => (
                    <div key={i} className="p-8 bg-white rounded-[40px] shadow-[0_30px_60px_-15px_rgba(15,118,110,0.08)] border border-white hover:shadow-2xl hover:shadow-teal-900/10 hover:-translate-y-2 transition-all duration-500 group">
                        <div className="flex items-center justify-between mb-8">
                            <div className="w-14 h-14 bg-[#F1F5F9] rounded-[22px] flex items-center justify-center text-2xl group-hover:bg-[#0F766E] transition-all duration-500 border border-white">
                                <span className="group-hover:scale-110 transition-transform grayscale group-hover:grayscale-0">{stat.icon}</span>
                            </div>
                            <span className={`text-[10px] font-black px-3 py-1.5 rounded-full uppercase tracking-widest ${stat.growth.startsWith('+') ? 'bg-[#22C55E]/10 text-[#22C55E]' : 'bg-[#0F766E]/10 text-[#0F766E]'}`}>
                                {stat.growth}
                            </span>
                        </div>
                        <h3 className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40 mb-2">{stat.label}</h3>
                        <p className="text-3xl font-black text-[#0F172A] tracking-tighter">{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Charts Section Placeholder */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                <div className="bg-white p-10 rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)] min-h-[480px]">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter">Revenue Growth</h3>
                        <select className="bg-[#F1F5F9] border-none rounded-xl text-[10px] font-black text-[#475569] px-4 py-2 focus:ring-4 focus:ring-[#0F766E]/5 transition-all uppercase tracking-widest">
                            <option>Last 6 Months</option>
                            <option>Last Year</option>
                        </select>
                    </div>
                    <div className="w-full h-80 bg-[#F1F5F9]/30 rounded-[32px] border-2 border-dashed border-[#E2E8F0] flex flex-col items-center justify-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 text-[#0F766E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                        </div>
                        <p className="text-[11px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">Revenue Analysis</p>
                    </div>
                </div>

                <div className="bg-white p-10 rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)] min-h-[480px]">
                    <div className="flex items-center justify-between mb-10">
                        <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter">Business Distribution</h3>
                        <div className="flex space-x-3">
                            <span className="w-2.5 h-2.5 bg-[#0F766E] rounded-full"></span>
                            <span className="w-2.5 h-2.5 bg-[#2DD4BF] rounded-full"></span>
                            <span className="w-2.5 h-2.5 bg-[#5EEAD4] rounded-full"></span>
                        </div>
                    </div>
                    <div className="w-full h-80 bg-[#F1F5F9]/30 rounded-[32px] border-2 border-dashed border-[#E2E8F0] flex flex-col items-center justify-center space-y-4">
                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                            <svg className="w-6 h-6 text-[#2DD4BF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg>
                        </div>
                        <p className="text-[11px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">Sector Distribution</p>
                    </div>
                </div>
            </div>

            {/* Recent Table Preview */}
            <div className="bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] overflow-hidden">
                <div className="p-10 flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter">Recent Registrations</h3>
                        <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30 mt-1">System Activity</p>
                    </div>
                    <Link href="/platform/tenants" className="px-6 py-3 bg-[#F1F5F9] text-[#0F766E] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#0F766E] hover:text-white transition-all">View All</Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-[#F1F5F9]/50">
                            <tr>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Tenant Name</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Status</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Revenue</th>
                                <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Joined</th>
                                <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                            {stats.recentTenants.map((tenant, i) => (
                                <tr key={i} className="hover:bg-[#F1F5F9]/40 transition-all group">
                                    <td className="py-8 px-10">
                                        <div className="flex items-center">
                                            <div className="w-12 h-12 bg-[#F1F5F9] rounded-2xl flex items-center justify-center mr-5 text-lg font-black text-[#475569] group-hover:bg-[#0F766E] group-hover:text-white transition-all shadow-sm">
                                                {tenant.name ? tenant.name.charAt(0) : '?'}
                                            </div>
                                            <div>
                                                <p className="font-black text-[#0F172A] tracking-tight">{tenant.name}</p>
                                                <p className="text-[10px] font-bold text-[#475569] opacity-40">{renderPlanName(tenant?.plan)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <span className="inline-flex items-center px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border border-[#E2E8F0] text-[#0F172A] bg-white group-hover:border-[#0F766E]/20 transition-all shadow-sm">
                                            <span className="w-2 h-2 rounded-full mr-2.5 animate-pulse" style={{ backgroundColor: getStatusColor(tenant.status) }}></span>
                                            {tenant.status || 'UNKNOWN'}
                                        </span>
                                    </td>
                                    <td className="py-8 px-10">
                                        <span className="text-xs font-black text-[#0F172A] tracking-tighter leading-none">{tenant.revenue || '-'}</span>
                                    </td>
                                    <td className="py-8 px-10 text-right">
                                        <span className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">
                                            {tenant.createdAt ? new Date(tenant.createdAt).toLocaleDateString() : '-'}
                                        </span>
                                    </td>
                                    <td className="py-8 px-10 text-right">
                                        <Link href={`/platform/tenants/${tenant.businessId}`} className="px-5 py-2.5 bg-[#F1F5F9] text-[#0F766E] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#0F766E] hover:text-white transition-all shadow-sm group-hover:shadow-md inline-block">
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))}
                            {stats.recentTenants.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-12 text-center text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">
                                        No recent registrations found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="h-20"></div>
        </div>
    );
}
