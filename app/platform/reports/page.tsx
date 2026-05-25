"use client";

import React, { useState, useEffect } from 'react';
import TenantService from '@/lib/api/tenants';

interface PlatformStats {
    totalTenants: number;
    tenantGrowth: string;
    monthlyRevenue: number;
    revenueGrowth: string;
    activeSessions: number;
    sessionGrowth: string;
    systemHealth: string;
}

interface ChartData {
    month?: string;
    name?: string;
    value: number;
    color?: string;
}

export default function ReportsPage() {
    const [stats, setStats] = useState<PlatformStats | null>(null);
    const [revenueData, setRevenueData] = useState<ChartData[]>([]);
    const [distribution, setDistribution] = useState<ChartData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                setLoading(true);
                const [statsRes, revenueRes, distRes] = await Promise.all([
                    TenantService.getPlatformStats(),
                    TenantService.getRevenueChart(),
                    TenantService.getDistribution()
                ]);
                setStats(statsRes);
                setRevenueData(revenueRes || []);
                setDistribution(distRes || []);
            } catch (err) {
                console.error("Failed to fetch reports:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchReports();
    }, []);

    const maxRevenue = Math.max(...revenueData.map((d: ChartData) => d.value || 1));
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

            {/* Analytics Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Revenue Chart */}
                <div className="lg:col-span-2 bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] p-12">
                    <div className="flex items-center justify-between mb-12">
                        <div>
                            <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter">Revenue Trajectory</h3>
                            <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">Platform-wide income growth (Last 6 Months)</p>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="w-2 h-2 bg-[#0F766E] rounded-full"></span>
                            <span className="text-[10px] font-black text-[#0F766E] uppercase tracking-widest">Live Feed</span>
                        </div>
                    </div>

                    <div className="h-80 flex items-end justify-between gap-4 px-4">
                        {loading ? (
                            [...Array(6)].map((_, i) => (
                                <div key={i} className="flex-1 bg-[#F1F5F9] rounded-2xl animate-pulse" style={{ height: `${20 + (i * 15)}%` }}></div>
                            ))
                        ) : (
                            revenueData.map((d: ChartData, i: number) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-4 group">
                                    <div className="relative w-full">
                                        <div 
                                            className="w-full bg-[#F1F5F9] rounded-2xl group-hover:bg-[#0F766E] transition-all duration-500 relative"
                                            style={{ height: `${(d.value / maxRevenue) * 100}%`, minHeight: '8px' }}
                                        >
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[#0F172A] text-white text-[10px] font-black px-3 py-1.5 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-xl whitespace-nowrap">
                                                ₹{d.value.toLocaleString()}
                                            </div>
                                        </div>
                                    </div>
                                    <span className="text-[10px] font-black text-[#475569] uppercase tracking-tighter opacity-40">{d.month}</span>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Sector Intelligence */}
                <div className="bg-[#0F172A] rounded-[56px] p-12 text-white shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                        <h3 className="text-2xl font-black tracking-tighter mb-2">Market Share</h3>
                        <p className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-10">Business Sector Distribution</p>

                        <div className="space-y-8">
                            {loading ? (
                                [...Array(4)].map((_, i) => (
                                    <div key={i} className="h-4 bg-white/5 rounded-full animate-pulse"></div>
                                ))
                            ) : (
                                distribution.map((s: ChartData, i: number) => (
                                    <div key={i} className="space-y-3">
                                        <div className="flex justify-between text-[10px] font-black uppercase tracking-[0.2em]">
                                            <span className="flex items-center gap-2">
                                                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }}></span>
                                                {s.name}
                                            </span>
                                            <span className="opacity-60">{s.value} Units</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                                            <div 
                                                className="h-full rounded-full transition-all duration-1000"
                                                style={{ 
                                                    width: `${(s.value / Math.max(...distribution.map((d: ChartData) => d.value || 1))) * 100}%`,
                                                    backgroundColor: s.color 
                                                }}
                                            ></div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                    {/* Decorative Blob */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
                </div>
            </div>

            {/* Growth Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {[
                    { label: 'Revenue Growth', value: stats?.revenueGrowth || '0%', color: '#22C55E' },
                    { label: 'Tenant Growth', value: stats?.tenantGrowth || '0%', color: '#0EA5E9' },
                    { label: 'Engagement', value: stats?.sessionGrowth || '0%', color: '#F59E0B' },
                    { label: 'System Health', value: stats?.systemHealth || '0%', color: '#0F766E' }
                ].map((kpi, i) => (
                    <div key={i} className="bg-white p-8 rounded-[40px] border border-white shadow-[0_20px_60px_-10px_rgba(15,118,110,0.05)]">
                        <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40 mb-2">{kpi.label}</p>
                        <p className="text-3xl font-black text-[#0F172A] tracking-tighter" style={{ color: kpi.color }}>{kpi.value}</p>
                    </div>
                ))}
            </div>

            {/* Predictive Intelligence Callout */}
            <div className="bg-gradient-to-br from-[#0F766E] to-[#115E59] rounded-[56px] p-16 text-white shadow-2xl relative overflow-hidden group">
                <div className="max-w-2xl relative z-10">
                    <div className="w-16 h-16 bg-white/10 rounded-[24px] flex items-center justify-center text-2xl mb-8 border border-white/20">✨</div>
                    <h2 className="text-4xl font-black tracking-tighter mb-6">Predictive Analysis</h2>
                    <p className="text-white/70 text-lg font-medium leading-relaxed mb-10">
                        Based on the current trajectory of <span className="text-white font-bold">{stats?.revenueGrowth || '0%'}</span> revenue growth, the platform is projected to onboard over <span className="text-white font-bold">{Math.round((stats?.totalTenants || 0) * 1.2)}</span> new tenants by the next quarter. We recommend scaling database clusters in the Mumbai-1 region.
                    </p>
                    <div className="flex gap-4">
                        <button 
                            onClick={async () => {
                                try {
                                    const data = await TenantService.exportTenants();
                                    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
                                    const url = URL.createObjectURL(blob);
                                    const a = document.createElement('a');
                                    a.href = url;
                                    a.download = `intelligence-export-${new Date().toISOString().split('T')[0]}.json`;
                                    a.click();
                                    URL.revokeObjectURL(url);
                                } catch (err: unknown) {
                                    const error = err as { response?: { data?: { message?: string } } };
                                    alert(error.response?.data?.message || "Failed to export intelligence data");
                                }
                            }}
                            className="px-8 py-4 bg-white text-[#0F766E] rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-teal-50 transition-all shadow-xl"
                        >
                            Export Intelligence
                        </button>
                    </div>
                </div>
                {/* Animated Shapes */}
                <div className="absolute top-1/2 right-20 -translate-y-1/2 w-80 h-80 bg-white/5 border border-white/10 rounded-full group-hover:scale-110 transition-transform duration-1000"></div>
                <div className="absolute top-1/2 right-40 -translate-y-1/2 w-60 h-60 bg-white/5 border border-white/10 rounded-full group-hover:scale-125 transition-transform duration-1000 delay-100"></div>
            </div>
            <div className="h-20"></div>
        </div>
    );
}
