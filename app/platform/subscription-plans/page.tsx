"use client";

import React, { useState, useEffect } from 'react';
import PlanService, { Plan, PlanFeatures, PlanLimits } from '@/lib/api/plans';

export default function SubscriptionPlansPage() {
    const [plans, setPlans] = useState<Plan[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [editingPlanId, setEditingPlanId] = useState<string | null>(null);
    const [usagePlan, setUsagePlan] = useState<{
        planName: string;
        subscriptions: { total: number; active: number; trial: number; suspended: number };
        revenue: { mrr: number; arr: number };
    } | null>(null);
    const [isUsageModalOpen, setIsUsageModalOpen] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        billingCycle: 'MONTHLY' as 'MONTHLY' | 'YEARLY',
        features: {
            inventory_management: true,
            advanced_reports: false,
            multi_user: false,
            stock_alerts: false,
            export_excel: false
        } as PlanFeatures,
        limits: {
            maxUsers: 1,
            maxProducts: 100,
            maxBranches: 1,
            maxInvoices: 100
        } as PlanLimits
    });

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            setLoading(true);
            const response = await PlanService.getPlans();
            setPlans(response?.data || []);
            setError(null);
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Failed to fetch plans');
        } finally {
            setLoading(false);
        }
    };

    const handleCreateOrUpdatePlan = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setIsSubmitting(true);
            if (editingPlanId) {
                await PlanService.updatePlan(editingPlanId, formData);
            } else {
                await PlanService.createPlan(formData);
            }
            setIsCreateModalOpen(false);
            setEditingPlanId(null);
            resetForm();
            fetchPlans();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to save plan');
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            price: 0,
            billingCycle: 'MONTHLY',
            features: {
                inventory_management: true,
                advanced_reports: false,
                multi_user: false,
                stock_alerts: false,
                export_excel: false
            },
            limits: {
                maxUsers: 1,
                maxProducts: 100,
                maxBranches: 1,
                maxInvoices: 100
            }
        });
    };

    const handleEditPlan = (plan: Plan) => {
        setEditingPlanId(plan.id);
        setFormData({
            name: plan.name,
            price: Number(plan.price),
            billingCycle: plan.billingCycle as 'MONTHLY' | 'YEARLY',
            features: { ...plan.features },
            limits: { ...plan.limits }
        });
        setIsCreateModalOpen(true);
    };

    const handleViewUsage = async (planId: string) => {
        try {
            const usage = await PlanService.getPlanUsage(planId);
            setUsagePlan(usage);
            setIsUsageModalOpen(true);
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to fetch usage data');
        }
    };

    const handleToggleStatus = async (plan: Plan) => {
        try {
            if (plan.status === 'ACTIVE') {
                await PlanService.deactivatePlan(plan.id);
            } else {
                await PlanService.activatePlan(plan.id);
            }
            fetchPlans();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to update status');
        }
    };

    const handleDeletePlan = async (id: string) => {
        if (!confirm('Are you sure you want to delete this plan?')) return;
        try {
            await PlanService.deletePlan(id);
            fetchPlans();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to delete plan');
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

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Plans & Pricing</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Plans</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Define and manage pricing tiers for the platform.</p>
                </div>
                <button
                    onClick={() => { resetForm(); setEditingPlanId(null); setIsCreateModalOpen(true); }}
                    className="px-8 py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all font-sans"
                >
                    Create New Plan
                </button>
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
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Plan Details</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Price</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Features</th>
                                <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Status</th>
                                <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]">
                            {plans.length > 0 ? plans.map((plan, index) => (
                                <tr key={plan.id || index} className="hover:bg-[#F1F5F9]/40 transition-all group">
                                    <td className="py-8 px-10">
                                        <div className="flex items-center">
                                            <div className="w-14 h-14 bg-[#F1F5F9] border border-white rounded-[24px] flex items-center justify-center mr-6 text-xl font-black text-[#475569] group-hover:bg-[#0F766E] group-hover:text-white transition-all shadow-sm">
                                                {renderValue(plan.name).charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-black text-[#0F172A] tracking-tighter text-lg">{renderValue(plan.name)}</p>
                                                <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] opacity-40 mt-1">{plan.billingCycle}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <div className="flex flex-col">
                                            <span className="text-lg font-black text-[#0F172A] tracking-tight">₹{plan.price}</span>
                                            <span className="text-[9px] font-bold uppercase tracking-widest mt-1 opacity-40">PER {plan.billingCycle === 'MONTHLY' ? 'MONTH' : 'YEAR'}</span>
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <div className="flex flex-wrap gap-2 max-w-[300px]">
                                            {Object.entries(plan.features || {})
                                                .filter(([enabled]) => !!enabled)
                                                .map(([key], i) => (
                                                    <span key={i} className="px-2 py-1 bg-teal-50 text-teal-700 rounded-lg text-[8px] font-black uppercase tracking-widest border border-teal-100">
                                                        {key.replace(/_/g, ' ')}
                                                    </span>
                                                ))
                                            }
                                        </div>
                                    </td>
                                    <td className="py-8 px-10">
                                        <span className={`inline-flex items-center px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border ${plan.status === 'ACTIVE' ? 'border-green-100 bg-green-50 text-green-700' : 'border-red-100 bg-red-50 text-red-700'} transition-all shadow-sm`}>
                                            <span className={`w-2 h-2 rounded-full mr-2.5 ${plan.status === 'ACTIVE' ? 'bg-green-600' : 'bg-red-600'} animate-pulse`}></span>
                                            {plan.status}
                                        </span>
                                    </td>
                                    <td className="py-8 px-10 text-right">
                                        <div className="flex items-center justify-end space-x-3">
                                            <button
                                                onClick={() => handleViewUsage(plan.id)}
                                                className="w-10 h-10 flex items-center justify-center bg-blue-50 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white hover:shadow-lg transition-all"
                                                title="View Usage"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => handleEditPlan(plan)}
                                                className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#0F766E] hover:text-white hover:shadow-lg transition-all"
                                                title="Edit Plan"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => handleToggleStatus(plan)}
                                                className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${plan.status === 'ACTIVE' ? 'bg-amber-50 text-amber-600 hover:bg-amber-600 hover:text-white' : 'bg-green-50 text-green-600 hover:bg-green-600 hover:text-white'}`}
                                                title={plan.status === 'ACTIVE' ? 'Deactivate Plan' : 'Activate Plan'}
                                            >
                                                {plan.status === 'ACTIVE' ? (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728L5.636 5.636"></path></svg>
                                                ) : (
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path></svg>
                                                )}
                                            </button>
                                            <button
                                                onClick={() => handleDeletePlan(plan.id)}
                                                className="w-10 h-10 flex items-center justify-center bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-all"
                                                title="Delete Plan"
                                            >
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="py-20 text-center">
                                        <div className="flex flex-col items-center">
                                            <div className="w-20 h-20 bg-[#F1F5F9] rounded-[32px] flex items-center justify-center text-3xl mb-6">💳</div>
                                            <p className="text-[#475569] font-black uppercase tracking-widest text-xs opacity-40">No subscription plans found</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Create/Edit Plan Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">{editingPlanId ? 'Update Plan' : 'Create New Plan'}</h2>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">Define pricing tier and features</p>
                                </div>
                                <button
                                    onClick={() => { setIsCreateModalOpen(false); setEditingPlanId(null); }}
                                    className="w-12 h-12 flex items-center justify-center bg-[#F1F5F9] rounded-2xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleCreateOrUpdatePlan} className="space-y-6">
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Plan Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="E.G. PRO PHARMACY"
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Price (INR)</label>
                                        <input
                                            required
                                            type="number"
                                            value={formData.price}
                                            onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Billing Cycle</label>
                                        <select
                                            disabled={!!editingPlanId}
                                            value={formData.billingCycle}
                                            onChange={(e) => setFormData({ ...formData, billingCycle: e.target.value as 'MONTHLY' | 'YEARLY' })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all disabled:opacity-50"
                                        >
                                            <option value="MONTHLY">MONTHLY</option>
                                            <option value="YEARLY">YEARLY</option>
                                        </select>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Max Users</label>
                                            <input
                                                type="number"
                                                value={formData.limits.maxUsers}
                                                onChange={(e) => setFormData({ ...formData, limits: { ...formData.limits, maxUsers: Number(e.target.value) } })}
                                                className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Max Products</label>
                                            <input
                                                type="number"
                                                value={formData.limits.maxProducts}
                                                onChange={(e) => setFormData({ ...formData, limits: { ...formData.limits, maxProducts: Number(e.target.value) } })}
                                                className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Max Branches</label>
                                            <input
                                                type="number"
                                                value={formData.limits.maxBranches}
                                                onChange={(e) => setFormData({ ...formData, limits: { ...formData.limits, maxBranches: Number(e.target.value) } })}
                                                className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Max Invoices</label>
                                            <input
                                                type="number"
                                                value={formData.limits.maxInvoices}
                                                onChange={(e) => setFormData({ ...formData, limits: { ...formData.limits, maxInvoices: Number(e.target.value) } })}
                                                className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Features Access</label>
                                    <div className="grid grid-cols-3 gap-4">
                                        {Object.keys(formData.features).map((feature) => (
                                            <label key={feature} className="flex items-center space-x-3 p-4 bg-[#F1F5F9] rounded-2xl cursor-pointer hover:bg-teal-50 transition-all group">
                                                <input
                                                    type="checkbox"
                                                    checked={(formData.features as Record<string, boolean>)[feature]}
                                                    onChange={(e) => setFormData({
                                                        ...formData,
                                                        features: { ...formData.features, [feature]: e.target.checked }
                                                    })}
                                                    className="w-5 h-5 rounded-lg border-none bg-white text-[#0F766E] focus:ring-[#0F766E]/20"
                                                />
                                                <span className="text-[9px] font-black uppercase tracking-widest text-[#475569] group-hover:text-[#0F766E]">
                                                    {feature.replace(/_/g, ' ')}
                                                </span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div className="pt-4 flex space-x-4">
                                    <button
                                        type="button"
                                        onClick={() => { setIsCreateModalOpen(false); setEditingPlanId(null); }}
                                        className="flex-1 py-4 bg-[#F1F5F9] text-[#475569] rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#E2E8F0] transition-all"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="flex-[2] py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50"
                                    >
                                        {isSubmitting ? 'SAVING...' : (editingPlanId ? 'UPDATE PLAN' : 'CREATE SUBSCRIPTION PLAN')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Plan Usage Modal */}
            {isUsageModalOpen && usagePlan && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-2xl rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Plan Usage Summary</h2>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">{usagePlan.planName}</p>
                                </div>
                                <button
                                    onClick={() => setIsUsageModalOpen(false)}
                                    className="w-12 h-12 flex items-center justify-center bg-[#F1F5F9] rounded-2xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-8 mb-10">
                                <div className="p-8 bg-[#F1F5F9] rounded-[32px] border border-white">
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mb-4">Total Subscriptions</p>
                                    <div className="flex items-end space-x-3">
                                        <span className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">{usagePlan.subscriptions.total}</span>
                                        <span className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-1">{usagePlan.subscriptions.active} ACTIVE</span>
                                    </div>
                                    <div className="mt-6 space-y-2">
                                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest opacity-40">
                                            <span>Trial Accounts</span>
                                            <span>{usagePlan.subscriptions.trial}</span>
                                        </div>
                                        <div className="flex justify-between text-[9px] font-black uppercase tracking-widest opacity-40">
                                            <span>Suspended</span>
                                            <span>{usagePlan.subscriptions.suspended}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-8 bg-[#0F766E] rounded-[32px] border border-teal-500 shadow-xl shadow-teal-900/20 group hover:scale-[1.02] transition-transform duration-500">
                                    <p className="text-[10px] font-black text-teal-100 uppercase tracking-widest opacity-60 mb-4">Revenue Impact</p>
                                    <div className="flex items-end space-x-2">
                                        <span className="text-4xl font-black text-white tracking-tighter leading-none">₹{usagePlan.revenue.mrr.toLocaleString()}</span>
                                        <span className="text-[10px] font-black text-teal-300 uppercase tracking-widest mb-1">MRR</span>
                                    </div>
                                    <div className="mt-8 pt-8 border-t border-teal-500/30">
                                        <p className="text-[9px] font-black text-teal-300 uppercase tracking-widest opacity-60">Estimated ARR</p>
                                        <p className="text-2xl font-black text-white tracking-tighter mt-1">₹{usagePlan.revenue.arr.toLocaleString()}</p>
                                    </div>
                                </div>
                            </div>

                            <button
                                onClick={() => setIsUsageModalOpen(false)}
                                className="w-full py-5 bg-[#0F172A] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#1E293B] transition-all"
                            >
                                Close Summary
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="h-20"></div>
        </div>
    );
}
