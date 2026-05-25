"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import TenantService from '@/lib/api/tenants';

interface TenantRegistration {
    id: string;
    businessId: string;
    name: string;
    status: string;
    plan?: string | { name: string; id: string };
    revenue?: number;
    createdAt: string;
}

interface ChartData {
    month?: string;
    name?: string;
    value: number;
    color?: string;
}

interface SystemReport {
    generatedAt: string;
    recommendation: string;
    summary: {
        revenueGrowth: string;
        systemStatus: string;
    };
    sectors: ChartData[];
}

export default function PlatformDashboard() {
    const [stats, setStats] = useState({
        totalTenants: 0,
        tenantGrowth: '0%',
        monthlyRevenue: 0,
        revenueGrowth: '0%',
        activeSessions: 0,
        sessionGrowth: '0%',
        systemHealth: '0%',
        systemStatus: 'Stable',
        recentTenants: [] as TenantRegistration[]
    });
    const [charts, setCharts] = useState({
        revenue: [] as ChartData[],
        distribution: [] as ChartData[]
    });
    const [isProcessing, setIsProcessing] = useState<string | null>(null);
    const [reportModal, setReportModal] = useState<SystemReport | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [statsRes, revenueRes, distRes, recentRes] = await Promise.all([
                    TenantService.getPlatformStats(),
                    TenantService.getRevenueChart(),
                    TenantService.getDistribution(),
                    TenantService.getRecentRegistrations()
                ]);

                setStats({
                    ...statsRes,
                    recentTenants: recentRes || []
                });
                setCharts({
                    revenue: revenueRes || [],
                    distribution: distRes || []
                });
            } catch (err: unknown) {
                console.error("Failed to fetch dashboard data:", err);
                setError(String(err));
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

    const renderPlanName = (plan: string | { name: string; id: string } | undefined | null) => {
        const val = typeof plan === 'object' && plan !== null ? (plan.name || plan.id) : (plan || '-');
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
                    <button 
                        disabled={!!isProcessing}
                        onClick={async () => {
                            setIsProcessing('export');
                            try {
                                const data = await TenantService.exportTenants();
                                const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = `tenants-export-${new Date().toISOString().split('T')[0]}.json`;
                                a.click();
                            } finally {
                                setIsProcessing(null);
                            }
                        }}
                        className={`px-6 py-4 bg-white border border-[#E2E8F0] rounded-2xl text-[11px] font-black text-[#475569] hover:text-[#0F766E] hover:shadow-xl hover:shadow-teal-900/5 transition-all uppercase tracking-widest leading-none flex items-center gap-3 ${isProcessing === 'export' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isProcessing === 'export' ? (
                            <div className="w-3 h-3 border-2 border-teal-600 border-t-transparent rounded-full animate-spin"></div>
                        ) : null}
                        {isProcessing === 'export' ? 'Exporting...' : 'Export Data'}
                    </button>
                    <button 
                        disabled={!!isProcessing}
                        onClick={async () => {
                            setIsProcessing('report');
                            try {
                                const report = await TenantService.getSystemReport();
                                setReportModal(report);
                            } finally {
                                setIsProcessing(null);
                            }
                        }}
                        className={`px-6 py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all uppercase tracking-widest leading-none flex items-center gap-3 ${isProcessing === 'report' ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isProcessing === 'report' ? (
                            <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : null}
                        {isProcessing === 'report' ? 'Generating...' : 'System Report'}
                    </button>
                </div>
            </div>

            {/* Global Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Total Tenants', value: stats.totalTenants.toString(), growth: stats.tenantGrowth, icon: '🏢', color: '#0F766E' },
                    { label: 'Monthly Revenue', value: `₹${stats.monthlyRevenue.toLocaleString()}`, growth: stats.revenueGrowth, icon: '💰', color: '#2DD4BF' },
                    { label: 'Active Sessions', value: stats.activeSessions.toString(), growth: stats.sessionGrowth, icon: '📈', color: '#2DD4BF' },
                    { label: 'System Health', value: stats.systemHealth, growth: stats.systemStatus, icon: '🛡️', color: '#0F766E' }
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
                    <div className="w-full h-80 bg-[#F1F5F9]/30 rounded-[32px] border-2 border-dashed border-[#E2E8F0] flex flex-col items-center justify-center p-6">
                        {charts.revenue.length > 0 ? (
                            <div className="w-full h-full flex items-end justify-between gap-2 pt-10">
                                {charts.revenue.map((d: ChartData, idx: number) => (
                                    <div key={idx} className="flex-1 flex flex-col items-center gap-2 group/bar">
                                        <div 
                                            className="w-full bg-[#0F766E]/20 rounded-t-lg group-hover/bar:bg-[#0F766E] transition-all relative"
                                            style={{ height: `${(d.value / Math.max(...charts.revenue.map((r: ChartData) => r.value || 1))) * 100}%`, minHeight: '4px' }}
                                        >
                                            <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">
                                                ₹{d.value.toLocaleString()}
                                            </div>
                                        </div>
                                        <span className="text-[9px] font-black text-[#475569] uppercase tracking-tighter opacity-40">{d.month}</span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center space-y-4">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                                    <svg className="w-6 h-6 text-[#0F766E]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                </div>
                                <p className="text-[11px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">No Revenue Data</p>
                            </div>
                        )}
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
                    <div className="w-full h-80 bg-[#F1F5F9]/30 rounded-[32px] border-2 border-dashed border-[#E2E8F0] flex flex-col items-center justify-center p-8">
                        {charts.distribution.length > 0 ? (
                            <div className="w-full space-y-4">
                                {charts.distribution.map((d: ChartData, idx: number) => (
                                    <div key={idx} className="space-y-1">
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-[#475569]">
                                            <span>{d.name}</span>
                                            <span>{d.value} Units</span>
                                        </div>
                                        <div className="h-2 w-full bg-[#F1F5F9] rounded-full overflow-hidden">
                                            <div 
                                                className="h-full transition-all duration-1000" 
                                                style={{ 
                                                    width: `${(d.value / Math.max(...charts.distribution.map((r: ChartData) => r.value || 1))) * 100}%`,
                                                    backgroundColor: d.color
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center space-y-4">
                                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg">
                                    <svg className="w-6 h-6 text-[#2DD4BF]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z"></path></svg>
                                </div>
                                <p className="text-[11px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">No Sector Data</p>
                            </div>
                        )}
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
                                        <span className="text-xs font-black text-[#0F172A] tracking-tighter leading-none">
                                            {tenant.revenue ? `₹${tenant.revenue.toLocaleString()}` : '₹0'}
                                        </span>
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

            {/* Premium Report Modal */}
            {reportModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-12 animate-in fade-in duration-300">
                    <div className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-xl" onClick={() => setReportModal(null)}></div>
                    <div className="relative w-full max-w-2xl bg-white rounded-[48px] shadow-2xl overflow-hidden animate-in zoom-in-95 slide-in-from-bottom-10 duration-500">
                        <div className="p-10 border-b border-[#F1F5F9]">
                            <div className="flex items-center justify-between mb-6">
                                <div className="px-4 py-1.5 bg-[#0F766E]/10 text-[#0F766E] text-[10px] font-black uppercase tracking-widest rounded-full">System Intelligence Report</div>
                                <button onClick={() => setReportModal(null)} className="p-2 hover:bg-[#F1F5F9] rounded-xl transition-colors">
                                    <svg className="w-5 h-5 text-[#475569]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>
                            <h2 className="text-4xl font-black text-[#0F172A] tracking-tighter">Report Overview</h2>
                            <p className="text-[#475569] text-sm font-medium mt-2 opacity-60 italic">Generated at {new Date(reportModal.generatedAt).toLocaleString()}</p>
                        </div>
                        
                        <div className="p-10 space-y-8 overflow-y-auto max-h-[60vh]">
                            <div className="bg-[#F8FAFC] p-8 rounded-[32px] border border-[#F1F5F9]">
                                <h3 className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] mb-4 opacity-40">AI Recommendation</h3>
                                <p className="text-[#0F172A] font-bold text-lg leading-relaxed tracking-tight">{reportModal.recommendation}</p>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 bg-[#F1F5F9]/50 rounded-3xl border border-[#F1F5F9]">
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mb-1">Growth Index</p>
                                    <p className="text-2xl font-black text-[#0F766E]">{reportModal.summary.revenueGrowth}</p>
                                </div>
                                <div className="p-6 bg-[#F1F5F9]/50 rounded-3xl border border-[#F1F5F9]">
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mb-1">Health Status</p>
                                    <p className="text-2xl font-black text-[#0F766E]">{reportModal.summary.systemStatus}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">Sector Breakdown</h3>
                                <div className="space-y-3">
                                    {reportModal.sectors.map((s: ChartData, idx: number) => (
                                        <div key={idx} className="flex items-center justify-between text-xs font-bold">
                                            <span className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }}></span>
                                                <span className="text-[#475569]">{s.name}</span>
                                            </span>
                                            <span className="text-[#0F172A]">{s.value} Businesses</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-10 bg-[#F8FAFC] flex gap-4">
                            <button onClick={() => setReportModal(null)} className="flex-1 py-4 bg-[#0F172A] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#1E293B] transition-all shadow-xl shadow-[#0F172A]/10">Acknowledge</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
