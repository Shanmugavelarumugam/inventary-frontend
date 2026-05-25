"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import TenantService from '@/lib/api/tenants';
import PlanService from '@/lib/api/plans';
import { useAuth } from '@/hooks/useAuth';
import { LifeBuoy, Activity, ShieldAlert, KeyRound } from 'lucide-react';

interface TenantDetails {
    businessId: string;
    name: string;
    companyCode: string;
    status: string;
    domainType: string;
    createdAt: string;
    adminUserId: string;
    subscriptionStatus: string;
    phone?: string;
    email?: string;
    address?: string;
    plan?: string;
    isSubscriptionActive?: boolean;
    subscription?: {
        plan?: string;
        status?: string;
    };
}

interface TenantUser {
    userId: string;
    name: string;
    email: string;
    role: string;
}

interface Plan {
    id: string;
    name: string;
    price: number;
    billingCycle: string;
}

export default function TenantDetailsPage() {
    const { user: currentUser } = useAuth();
    const params = useParams();
    const router = useRouter();
    const tenantId = params.id as string;

    const [tenant, setTenant] = useState<TenantDetails | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isActionLoading, setIsActionLoading] = useState(false);
    const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
    const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
    const [users, setUsers] = useState<TenantUser[]>([]);
    const [plans, setPlans] = useState<Plan[]>([]);

    const [editFormData, setEditFormData] = useState({
        name: '',
        status: 'ACTIVE' as 'ACTIVE' | 'SUSPENDED' | 'TRIAL',
        domainType: 'pharmacy',
        phone: '',
        email: '',
        address: ''
    });
    const [planFormData, setPlanFormData] = useState({
        planId: 'FREE'
    });

    useEffect(() => {
        if (tenantId) {
            fetchTenantDetails();
            fetchUsers();
            fetchPlans();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tenantId]);

    const fetchPlans = async () => {
        try {
            const response = await PlanService.getPlans();
            setPlans(response.data);
            if (response.data.length > 0) {
                setPlanFormData(prev => ({ ...prev, planId: response.data[0].id }));
            }
        } catch (err) {
            console.error('Failed to fetch plans', err);
        }
    };

    const fetchTenantDetails = async () => {
        try {
            setLoading(true);
            const data = await TenantService.getTenant(tenantId);
            setTenant(data);
            setEditFormData({
                name: data?.name || '',
                status: (data?.status || 'ACTIVE') as 'ACTIVE' | 'SUSPENDED' | 'TRIAL',
                domainType: data?.domainType || 'pharmacy',
                phone: data?.phone || '',
                email: data?.email || '',
                address: data?.address || ''
            });
            setError(null);
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Failed to fetch tenant details');
        } finally {
            setLoading(false);
        }
    };

    const fetchUsers = async () => {
        try {
            const response = await TenantService.getTenantUsers(tenantId);
            setUsers(response.data);
        } catch (err: unknown) {
            console.error('Failed to fetch users', err);
        }
    };

    const handleAssignPlan = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsActionLoading(true);
            await TenantService.assignPlan(tenantId, { planId: planFormData.planId });
            setIsPlanModalOpen(false);
            fetchTenantDetails(); // Refresh to show new plan
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to assign plan');
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleUpdateProfile = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsActionLoading(true);
            await TenantService.updateTenant(tenantId, editFormData);
            setIsUpdateModalOpen(false);
            fetchTenantDetails();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to update profile');
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleResetPassword = async () => {
        const newPassword = prompt('Enter new password for admin:');
        if (!newPassword) return;

        try {
            setIsActionLoading(true);
            // In a real scenario, we might need the admin user ID from the tenant details
            await TenantService.resetUserPassword(tenant?.adminUserId || '', { newPassword });
            alert('Password reset successfully');
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to reset password');
        } finally {
            setIsActionLoading(false);
        }
    };

    const renderValue = (val: unknown) => {
        if (!val) return '-';
        if (typeof val === 'object' && val !== null) {
            const obj = val as { name?: string; id?: string };
            return obj.name || obj.id || JSON.stringify(val);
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

    const handleSuspend = async () => {
        if (!confirm('Are you sure you want to suspend this tenant?')) return;
        try {
            setIsActionLoading(true);
            await TenantService.suspendTenant(tenantId);
            fetchTenantDetails();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to suspend tenant');
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleActivate = async () => {
        try {
            setIsActionLoading(true);
            await TenantService.activateTenant(tenantId);
            fetchTenantDetails();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to activate tenant');
        } finally {
            setIsActionLoading(false);
        }
    };

    const handleDelete = async () => {
        const confirmName = prompt('Type "DELETE" and the tenant name to confirm deletion:');
        if (confirmName !== `DELETE ${tenant?.name}`) {
            alert('Confirmation failed. Tenant was not deleted.');
            return;
        }

        try {
            setIsActionLoading(true);
            await TenantService.deleteTenant(tenantId);
            alert('Tenant deleted successfully');
            router.push('/platform/tenants');
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to delete tenant');
        } finally {
            setIsActionLoading(false);
        }
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-[#0F766E] rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-[#0F766E] rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                <div className="w-2 h-2 bg-[#0F766E] rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
        </div>
    );

    if (error || !tenant) return (
        <div className="p-10 text-center">
            <p className="text-red-500 font-black uppercase tracking-widest">{error || 'Tenant not found'}</p>
            <button onClick={() => router.back()} className="mt-4 px-6 py-3 bg-[#F1F5F9] text-[#0F766E] rounded-xl text-[10px] font-black uppercase tracking-widest">Back</button>
        </div>
    );

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <button
                        onClick={() => router.back()}
                        className="w-12 h-12 flex items-center justify-center bg-white border border-[#E2E8F0] rounded-2xl text-[#475569] hover:bg-[#F1F5F9] transition-all"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"></path></svg>
                    </button>
                    <div>
                        <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-1">
                            <span>Manage Tenant</span>
                        </div>
                        <h1 className="text-4xl font-black text-[#0F172A] tracking-tighter">{tenant.name}</h1>
                    </div>
                </div>
                <div className="flex space-x-4">
                    {currentUser?.platformRole !== 'SUPPORT_ADMIN' && (
                        <button
                            onClick={handleDelete}
                            disabled={isActionLoading}
                            className="w-12 h-12 flex items-center justify-center bg-white border border-[#E2E8F0] rounded-2xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all shadow-sm"
                            title="Delete Tenant"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                        </button>
                    )}
                    {tenant.status === 'SUSPENDED' ? (
                        <button
                            onClick={handleActivate}
                            disabled={isActionLoading}
                            className="px-6 py-4 bg-[#22C55E] text-white rounded-2xl text-[10px] font-black hover:bg-[#16A34A] transition-all uppercase tracking-widest"
                        >
                            Activate Access
                        </button>
                    ) : (
                        <button
                            onClick={handleSuspend}
                            disabled={isActionLoading}
                            className="px-6 py-4 bg-white border border-[#E2E8F0] rounded-2xl text-[10px] font-black text-[#EF4444] hover:bg-red-50 transition-all uppercase tracking-widest"
                        >
                            Suspend Access
                        </button>
                    )}
                    {currentUser?.platformRole !== 'SUPPORT_ADMIN' && (
                        <button
                            onClick={() => setIsUpdateModalOpen(true)}
                            className="px-8 py-4 bg-[#0F766E] text-white rounded-2xl text-[10px] font-black hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all uppercase tracking-widest"
                        >
                            Update Profile
                        </button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* Info Cards */}
                <div className="lg:col-span-2 space-y-10">
                    <div className="bg-white p-10 rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)]">
                        <h3 className="text-xl font-black text-[#0F172A] tracking-tighter mb-8">Business Overview</h3>
                        <div className="grid grid-cols-2 gap-8">
                            {[
                                { label: 'Business ID', value: tenant?.businessId || '-' },
                                { label: 'Company Code', value: tenant?.companyCode || '-' },
                                { label: 'Domain Type', value: tenant?.domainType || '-' },
                                { label: 'Registered On', value: tenant?.createdAt ? new Date(tenant.createdAt).toLocaleDateString() : '-' },
                                { label: 'Business Email', value: tenant?.email || '-' },
                                { label: 'Phone Number', value: tenant?.phone || '-' },
                                { label: 'Address', value: tenant?.address || '-' },
                                { label: 'Status', value: renderValue(tenant?.status), badge: true },
                                { label: 'Subscription', value: renderValue(tenant?.subscriptionStatus), badge: true }
                            ].map((info, i) => (
                                <div key={i} className="space-y-1">
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">{info.label}</p>
                                    {info.badge ? (
                                        <span className="inline-flex px-3 py-1 bg-[#F1F5F9] rounded-full text-[9px] font-black text-[#0F766E] uppercase tracking-widest border border-[#E2E8F0]">
                                            {info.value}
                                        </span>
                                    ) : (
                                        <p className="font-black text-[#0F172A] tracking-tight">{info.value}</p>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-white p-10 rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)]">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-black text-[#0F172A] tracking-tighter">Plan & Subscription</h3>
                            {currentUser?.platformRole !== 'SUPPORT_ADMIN' && (
                                <button
                                    onClick={() => setIsPlanModalOpen(true)}
                                    className="text-[10px] font-black text-[#0F766E] uppercase tracking-widest hover:underline"
                                >
                                    Change Plan
                                </button>
                            )}
                        </div>
                        <div className="p-8 bg-[#F1F5F9]/30 border border-dashed border-[#E2E8F0] rounded-[32px] flex items-center justify-between">
                            <div className="flex items-center space-x-6">
                                <div className="w-16 h-16 bg-[#0F766E] rounded-[24px] flex items-center justify-center text-2xl">
                                    🚀
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-[#0F172A] tracking-tighter uppercase">{formatPlanName(tenant?.subscription?.plan || tenant?.plan)} TIER</h4>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">
                                        {tenant?.subscription?.status === 'ACTIVE' || tenant?.subscriptionStatus === 'ACTIVE' ? 'ACTIVE SUBSCRIPTION' : 'INACTIVE'}
                                    </p>
                                </div>
                            </div>
                            <div className="text-right">
                                <span className={`inline-flex px-3 py-1 ${renderValue(tenant?.subscriptionStatus) === 'ACTIVE' ? 'bg-green-50 text-green-600' : 'bg-amber-50 text-amber-600'} rounded-lg text-[9px] font-black uppercase tracking-widest mt-2`}>
                                    {renderValue(tenant?.subscriptionStatus)}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Users Section */}
                    <div className="bg-white rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)] overflow-hidden">
                        <div className="p-10 flex items-center justify-between">
                            <h3 className="text-xl font-black text-[#0F172A] tracking-tighter">Authorized Users</h3>
                            <span className="px-4 py-2 bg-[#F1F5F9] rounded-xl text-[10px] font-black text-[#475569] uppercase tracking-widest">
                                {users.length} Active
                            </span>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-[#F1F5F9]/50">
                                    <tr>
                                        <th className="text-left py-5 px-10 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Name</th>
                                        <th className="text-left py-5 px-10 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Role</th>
                                        <th className="text-right py-5 px-10 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#F1F5F9]">
                                    {users.length > 0 ? users.map((user, index) => (
                                        <tr key={user.userId || `user-${index}`}>
                                            <td className="py-6 px-10">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-8 h-8 rounded-lg bg-[#F1F5F9] flex items-center justify-center text-[10px] font-black text-[#0F766E]">
                                                        {(user.name || 'U').charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-black text-[#0F172A] tracking-tight">{user?.name || 'Anonymous User'}</p>
                                                        <p className="text-[10px] opacity-40 uppercase tracking-widest font-bold">{user?.email || 'no-email@provided.com'}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="py-6 px-10">
                                                <span className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-60">{renderValue(user?.role) || 'MEMBER'}</span>
                                            </td>
                                            <td className="py-6 px-10 text-right">
                                                <button
                                                    onClick={handleResetPassword}
                                                    className="px-4 py-2 bg-[#F1F5F9] text-[#0F766E] rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-[#0F766E] hover:text-white transition-all"
                                                >
                                                    Reset PWD
                                                </button>
                                            </td>
                                        </tr>
                                    )) : (
                                        <tr>
                                            <td colSpan={3} className="py-10 text-center text-[#475569] text-xs font-black uppercase tracking-widest opacity-40 italic">
                                                No users found for this tenant
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-10">
                    <div className="bg-white p-10 rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)]">
                        <h3 className="text-xl font-black text-[#0F172A] tracking-tighter mb-8">Admin Access</h3>
                        <div className="flex items-center space-x-5 mb-8">
                            <div className="w-14 h-14 bg-[#0F766E]/10 rounded-2xl flex items-center justify-center text-[#0F766E] font-black text-xl">
                                R
                            </div>
                            <div>
                                <p className="font-black text-[#0F172A] tracking-tighter leading-none">Business Owner</p>
                                <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-2">admin@abcd.com</p>
                            </div>
                        </div>
                        <button
                            onClick={handleResetPassword}
                            disabled={isActionLoading}
                            className="w-full py-4 bg-[#F1F5F9] text-[#0F766E] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#0F766E] hover:text-white transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                        >
                            <KeyRound size={14} />
                            <span>{isActionLoading ? 'PROCESSING...' : 'Reset Admin Password'}</span>
                        </button>
                    </div>

                    <div className="bg-white p-10 rounded-[48px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)] bg-gradient-to-br from-white to-[#F1F5F9]/50">
                        <div className="flex items-center space-x-3 mb-8">
                            <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                                <LifeBuoy size={20} />
                            </div>
                            <h3 className="text-lg font-black text-[#0F172A] tracking-tighter uppercase tracking-[0.2em]">Support Toolkit</h3>
                        </div>
                        
                        <div className="space-y-4">
                            <button className="w-full py-5 bg-white border border-[#E2E8F0] text-[#0F172A] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#F1F5F9] transition-all flex items-center px-6 group">
                                <ShieldAlert size={16} className="mr-4 text-orange-500 group-hover:scale-110 transition-transform" />
                                <span>Ticket Help</span>
                            </button>
                            
                            <button className="w-full py-5 bg-white border border-[#E2E8F0] text-[#0F172A] rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-[#F1F5F9] transition-all flex items-center px-6 group">
                                <Activity size={16} className="mr-4 text-teal-500 group-hover:scale-110 transition-transform" />
                                <span>Issue Diagnostics</span>
                            </button>
                        </div>

                        <div className="mt-8 p-6 bg-white/40 rounded-3xl border border-white/60">
                            <p className="text-[9px] font-bold text-[#475569] leading-relaxed opacity-60">
                                Support admins have restricted access to tenant structural data. Use these tools for troubleshooting only.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-[40px] border border-white shadow-[0_30px_60px_-15px_rgba(15,118,110,0.05)] overflow-hidden">
                        <h3 className="text-sm font-black text-[#0F172A] tracking-tighter uppercase tracking-[0.2em] mb-6 px-2">Usage Metrics</h3>
                        <div className="space-y-6">
                            {[
                                { label: 'Storage', used: '4.2GB', total: '10GB', color: '#0F766E' },
                                { label: 'Users', used: '12', total: '25', color: '#2DD4BF' },
                                { label: 'Inventory', used: '840', total: '2500', color: '#5EEAD4' }
                            ].map((metric, i) => (
                                <div key={i} className="px-2">
                                    <div className="flex justify-between text-[10px] font-black uppercase tracking-widest mb-2">
                                        <span className="text-[#475569] opacity-40">{metric.label}</span>
                                        <span className="text-[#0F172A]">{metric.used} / {metric.total}</span>
                                    </div>
                                    <div className="h-2 w-full bg-[#F1F5F9] rounded-full overflow-hidden">
                                        <div
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: metric.color, width: `${(parseFloat(metric.used) / parseFloat(metric.total)) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="h-20"></div>

            {/* Update Profile Modal */}
            {isUpdateModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-black text-[#0F172A] tracking-tighter">Update Profile</h2>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">Modify business information</p>
                                </div>
                                <button
                                    onClick={() => setIsUpdateModalOpen(false)}
                                    className="w-12 h-12 flex items-center justify-center bg-[#F1F5F9] rounded-2xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleUpdateProfile} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Business Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={editFormData.name}
                                            onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Domain Type</label>
                                        <select
                                            value={editFormData.domainType}
                                            onChange={(e) => setEditFormData({ ...editFormData, domainType: e.target.value })}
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
                                            value={editFormData.email}
                                            onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Phone Number</label>
                                        <input
                                            type="tel"
                                            value={editFormData.phone}
                                            onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Business Address</label>
                                    <input
                                        type="text"
                                        value={editFormData.address}
                                        onChange={(e) => setEditFormData({ ...editFormData, address: e.target.value })}
                                        className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Account Status</label>
                                    <select
                                        value={editFormData.status}
                                        onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value as 'ACTIVE' | 'SUSPENDED' | 'TRIAL' })}
                                        className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                    >
                                        <option value="ACTIVE">ACTIVE</option>
                                        <option value="TRIAL">TRIAL</option>
                                        <option value="SUSPENDED">SUSPENDED</option>
                                    </select>
                                </div>

                                <div className="pt-4 flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsUpdateModalOpen(false)}
                                        className="flex-1 py-4 bg-[#F1F5F9] text-[#475569] rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#E2E8F0] transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isActionLoading}
                                        className="flex-[2] py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50"
                                    >
                                        {isActionLoading ? 'UPDATING...' : 'SAVE CHANGES'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Assign Plan Modal */}
            {isPlanModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-black text-[#0F172A] tracking-tighter">Assign Subscription</h2>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">Configure business plan</p>
                                </div>
                                <button
                                    onClick={() => setIsPlanModalOpen(false)}
                                    className="w-12 h-12 flex items-center justify-center bg-[#F1F5F9] rounded-2xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleAssignPlan} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Select Plan</label>
                                    <select
                                        value={planFormData.planId}
                                        onChange={(e) => setPlanFormData({ ...planFormData, planId: e.target.value })}
                                        className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                    >
                                        {plans.map(plan => (
                                            <option key={plan.id} value={plan.id}>
                                                {plan.name} (₹{plan.price}/{plan.billingCycle === 'MONTHLY' ? 'mo' : 'yr'})
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="pt-4 flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => setIsPlanModalOpen(false)}
                                        className="flex-1 py-4 bg-[#F1F5F9] text-[#475569] rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#E2E8F0] transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isActionLoading}
                                        className="flex-[2] py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50"
                                    >
                                        {isActionLoading ? 'ASSIGNING...' : 'ASSIGN PLAN'}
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
