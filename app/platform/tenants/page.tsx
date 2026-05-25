"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import TenantService from '@/lib/api/tenants';
import { useAuth } from '@/hooks/useAuth';

interface Tenant {
    businessId: string;
    name: string;
    companyCode: string;
    status: string;
    plan: string | null;
    createdAt: string;
    isSubscriptionActive: boolean;
    totalRevenue?: number;
    email?: string;
}

export default function TenantsPage() {
    const { user: currentUser } = useAuth();
    const [tenants, setTenants] = useState<Tenant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [meta, setMeta] = useState({ total: 0, page: 1, limit: 10, totalPages: 1 });
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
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
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const fetchTenants = useCallback(async () => {
        try {
            setLoading(true);
            const response = await TenantService.getTenants(meta.page, meta.limit, searchQuery, statusFilter);
            setTenants(response?.data || []);
            setMeta(response?.meta || { total: 0, page: 1, limit: 10, totalPages: 1 });
            setError(null);
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            const message = error.response?.data?.message || 'Failed to fetch tenants';
            setError(message);
        } finally {
            setLoading(false);
        }
    }, [meta.page, meta.limit, searchQuery, statusFilter]);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchTenants();
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [meta.page, statusFilter, searchQuery, fetchTenants]);



    const handleCreateTenant = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            await TenantService.createTenant(formData);
            setIsCreateModalOpen(false);
            setFormData({ 
                businessName: '', 
                domainType: 'pharmacy', 
                businessEmail: '',
                adminName: '', 
                adminEmail: '', 
                adminPassword: '',
                phone: '',
                address: ''
            });
            fetchTenants();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            console.error('Create tenant error:', error.response?.data || error);
            alert(error.response?.data?.message || 'Failed to create tenant');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSuspend = async (id: string) => {
        if (!confirm('Are you sure you want to suspend this tenant?')) return;
        try {
            await TenantService.suspendTenant(id);
            fetchTenants();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to suspend tenant');
        }
    };

    const handleActivate = async (id: string) => {
        try {
            await TenantService.activateTenant(id);
            fetchTenants();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to activate tenant');
        }
    };

    const getStatusColor = (status: string | { id?: string; name?: string } | null | undefined) => {
        const s = (typeof status === 'object' && status !== null) 
            ? (status.id || status.name || '') 
            : (status || '');
        switch (s.toUpperCase()) {
            case 'ACTIVE': return '#22C55E';
            case 'TRIAL': return '#F59E0B';
            case 'SUSPENDED': return '#EF4444';
            default: return '#475569';
        }
    };

    const renderValue = (val: unknown): string => {
        if (!val) return '-';
        if (typeof val === 'object' && val !== null) {
            const obj = val as Record<string, unknown>;
            return String(obj.name || obj.id || JSON.stringify(obj));
        }
        return String(val);
    };

    const formatPlanName = (plan: unknown) => {
        const val = renderValue(plan);
        if (val === 'STARTER') return 'FREE';
        if (val === 'GROWTH' || val === 'PRO') return 'BASIC';
        if (val === 'ELITE') return 'PROFESSIONAL';
        if (val === '-') return 'FREE';
        return val;
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Registered Tenants</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Tenants</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Monitor, activate, and manage all business accounts on the platform.</p>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-[#475569] group-focus-within:text-[#0F766E] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <input
                            type="text"
                            placeholder="SEARCH TENANTS..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-80 pl-14 pr-6 py-4 bg-white border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#0F766E]/5 focus:border-[#0F766E] transition-all font-black text-[10px] tracking-widest text-[#0F172A]"
                        />
                    </div>
                    <button
                        onClick={() => fetchTenants()}
                        disabled={loading}
                        className="px-6 py-4 bg-[#F1F5F9] text-[#475569] rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#E2E8F0] transition-all disabled:opacity-50"
                        title="Refresh List"
                    >
                        <svg className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                        </svg>
                    </button>
                    {currentUser?.platformRole !== 'SUPPORT_ADMIN' && (
                        <button
                            onClick={() => setIsCreateModalOpen(true)}
                            className="px-8 py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all"
                        >
                            Create Tenant
                        </button>
                    )}
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white p-5 rounded-[28px] border border-white shadow-[0_20px_50px_-15px_rgba(15,118,110,0.05)] flex items-center justify-between font-sans">
                <div className="flex items-center space-x-3">
                    {[
                        { label: 'All Tenants', value: 'ALL' },
                        { label: 'Active Status', value: 'ACTIVE' },
                        { label: 'Trial', value: 'TRIAL' },
                        { label: 'Suspended', value: 'SUSPENDED' }
                    ].map((filter) => (
                        <button
                            key={filter.value}
                            onClick={() => setStatusFilter(filter.value)}
                            className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${statusFilter === filter.value ? 'bg-[#0F766E] text-white shadow-xl shadow-teal-900/20' : 'text-[#475569] hover:bg-[#F1F5F9] hover:text-[#0F766E]'}`}
                        >
                            {filter.label}
                        </button>
                    ))}
                </div>
                <div className="px-5 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30">
                    Showing {tenants.length} of {meta.total} Tenants
                </div>
            </div>

            {/* Error State */}
            {error && (
                <div className="p-6 bg-red-50 border border-red-100 rounded-[32px] text-red-600 font-black text-xs uppercase tracking-widest flex items-center space-x-4">
                    <span className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></span>
                    <span>{error}</span>
                </div>
            )}

            {/* Table Container */}
            <div className="bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] overflow-hidden font-sans relative">
                {loading && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px] z-20 flex items-center justify-center">
                        <div className="flex items-center space-x-2">
                            <div className="w-2 h-2 bg-[#0F766E] rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-[#0F766E] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                            <div className="w-2 h-2 bg-[#0F766E] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                        </div>
                    </div>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-[#F1F5F9]/50">
                            <tr>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Tenant Profile</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Plan</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Created At</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Revenue</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Status</th>
                                <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                            {tenants.map((tenant, index) => (
                                <tr key={tenant.businessId || `tenant-${index}`} className="hover:bg-[#F1F5F9]/40 transition-all group">
                                    <td className="py-8 px-10">
                                        <div className="flex items-center">
                                            <div className="w-14 h-14 bg-[#F1F5F9] border border-white rounded-[24px] flex items-center justify-center mr-6 text-xl font-black text-[#475569] group-hover:bg-[#0F766E] group-hover:text-white transition-all shadow-sm">
                                                {(tenant?.name || 'T').charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-[#0F172A] tracking-tighter text-lg">{tenant?.name || 'Untitled Business'}</p>
                                                <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] opacity-40 mt-1">{tenant?.companyCode || 'N/A'} • {(tenant?.businessId || '').slice(0, 8)}...</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-black text-[#0F172A] tracking-tight">
                                                {formatPlanName(tenant?.plan)}
                                            </span>
                                            <span className={`text-[9px] font-bold uppercase tracking-widest mt-1 ${tenant?.isSubscriptionActive ? 'text-[#22C55E]' : 'text-red-500'}`}>
                                                {tenant?.isSubscriptionActive ? 'ACTIVE SUBSCRIPTION' : 'INACTIVE'}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <span className="text-sm font-black text-[#0F172A] tracking-tighter">
                                            {tenant?.createdAt ? new Date(tenant.createdAt).toLocaleDateString() : '-'}
                                        </span>
                                    </td>
                                    <td className="py-8 px-10">
                                        <span className="text-xs font-black text-[#0F172A] tracking-tighter leading-none">
                                            ₹{Number(tenant?.totalRevenue || 0).toLocaleString()}
                                        </span>
                                    </td>
                                    <td className="py-8 px-10">
                                        <span className="inline-flex items-center px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border border-[#E2E8F0] text-[#0F172A] bg-white group-hover:border-[#0F766E]/20 transition-all shadow-sm">
                                            <span className="w-2 h-2 rounded-full mr-2.5 animate-pulse" style={{ backgroundColor: getStatusColor(tenant?.status) }}></span>
                                            {renderValue(tenant?.status)}
                                        </span>
                                    </td>
                                    <td className="py-8 px-10 text-right">
                                        <div className="flex items-center justify-end space-x-3">
                                            <button
                                                onClick={() => window.location.href = `/platform/tenants/${tenant.businessId}`}
                                                className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#0F766E] hover:text-white hover:shadow-lg transition-all"
                                                title="Manage Tenant"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                            </button>
                                            {tenant.status === 'SUSPENDED' ? (
                                                <button
                                                    onClick={() => handleActivate(tenant.businessId)}
                                                    className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#22C55E] rounded-xl hover:bg-[#22C55E] hover:text-white hover:shadow-lg transition-all"
                                                    title="Activate Tenant"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleSuspend(tenant.businessId)}
                                                    className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#EF4444] rounded-xl hover:bg-[#EF4444] hover:text-white hover:shadow-lg transition-all"
                                                    title="Suspend Tenant"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Control */}
                <div className="p-10 bg-[#F1F5F9]/30 border-t border-[#F1F5F9] flex items-center justify-between">
                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40">
                        Showing {tenants.length} of {meta.total} Tenants
                    </p>
                    <div className="flex space-x-4">
                        <button
                            disabled={meta.page === 1}
                            onClick={() => setMeta(m => ({ ...m, page: m.page - 1 }))}
                            className="px-6 py-3 border border-[#E2E8F0] rounded-xl text-[10px] font-black text-[#475569] uppercase tracking-widest hover:bg-white hover:text-[#0F766E] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            Previous
                        </button>
                        <button
                            disabled={meta.page === meta.totalPages}
                            onClick={() => setMeta(m => ({ ...m, page: m.page + 1 }))}
                            className="px-6 py-3 bg-[#0F766E] rounded-xl text-[10px] font-black text-white uppercase tracking-widest shadow-xl shadow-teal-900/20 hover:bg-[#115E59] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>

            <div className="h-20"></div>

            {/* Create Tenant Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Create New Tenant</h2>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">Register a new business account</p>
                                </div>
                                <button
                                    onClick={() => setIsCreateModalOpen(false)}
                                    className="w-12 h-12 flex items-center justify-center bg-[#F1F5F9] rounded-2xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleCreateTenant} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Business Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.businessName}
                                            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                            placeholder="E.G. ABCD PHARMACY"
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Domain Type</label>
                                        <select
                                            value={formData.domainType}
                                            onChange={(e) => setFormData({ ...formData, domainType: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                        >
                                            <option value="pharmacy">PHARMACY</option>
                                            <option value="supermarket">SUPERMARKET</option>
                                            <option value="retail">RETAIL</option>
                                            <option value="warehouse">WAREHOUSE</option>
                                            <option value="restaurant">RESTAURANT</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Business Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.businessEmail}
                                            onChange={(e) => setFormData({ ...formData, businessEmail: e.target.value })}
                                            placeholder="INFO@ABCD.COM"
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Phone Number</label>
                                        <input
                                            type="tel"
                                            value={formData.phone}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            placeholder="919876543210"
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Business Address</label>
                                    <input
                                        type="text"
                                        value={formData.address}
                                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                        placeholder="123 STREET, CITY, COUNTRY"
                                        className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Platform Admin Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.adminName}
                                        onChange={(e) => setFormData({ ...formData, adminName: e.target.value })}
                                        placeholder="E.G. RAJ"
                                        className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Admin Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.adminEmail}
                                            onChange={(e) => setFormData({ ...formData, adminEmail: e.target.value })}
                                            placeholder="OWNER@ABCD.COM"
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Admin Password</label>
                                        <div className="relative group/pass">
                                            <input
                                                required
                                                type={showPassword ? "text" : "password"}
                                                value={formData.adminPassword}
                                                onChange={(e) => setFormData({ ...formData, adminPassword: e.target.value })}
                                                placeholder="••••••••"
                                                className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all pr-14"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setShowPassword(!showPassword)}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-[#475569] hover:text-[#0F766E] transition-colors"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="w-5 h-5" strokeWidth={2.5} />
                                                ) : (
                                                    <Eye className="w-5 h-5" strokeWidth={2.5} />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsCreateModalOpen(false)}
                                        className="flex-1 py-4 bg-[#F1F5F9] text-[#475569] rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#E2E8F0] transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-[2] py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50"
                                    >
                                        {isSubmitting ? 'CREATING...' : 'CREATE BUSINESS ACCOUNT'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
