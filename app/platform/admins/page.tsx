"use client";

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAdmins, Admin } from '@/hooks/useAdmins';
import { useAuth } from '@/hooks/useAuth';
import ConfirmationModal from '@/components/ConfirmationModal';

export default function PlatformStaffPage() {
    const router = useRouter();
    const { user: currentUser, loading: authLoading } = useAuth();

    useEffect(() => {
        if (!authLoading && currentUser && !['ROOT', 'PLATFORM_ADMIN'].includes(currentUser.platformRole || '')) {
            router.push('/platform');
        }
    }, [currentUser, authLoading, router]);

    const {
        admins,
        loading,
        error,
        fetchAdmins,
        createAdmin,
        updateAdmin,
        suspendAdmin,
        activateAdmin,
        resetPassword,
        deleteAdmin
    } = useAdmins();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState<'create' | 'edit' | 'reset'>('create');
    const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    // Custom Confirmation State
    const [confirmModal, setConfirmModal] = useState<{
        isOpen: boolean;
        title: string;
        description: string;
        onConfirm: () => void;
        variant: 'danger' | 'warning' | 'info';
    }>({
        isOpen: false,
        title: '',
        description: '',
        onConfirm: () => { },
        variant: 'danger'
    });

    // Form States
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        platformRole: 'PLATFORM_ADMIN' as 'ROOT' | 'PLATFORM_ADMIN' | 'SUPPORT_ADMIN'
    });
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            fetchAdmins(searchQuery);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [fetchAdmins, searchQuery]);

    const openCreateModal = () => {
        setModalMode('create');
        const defaultRole = currentUser?.platformRole === 'PLATFORM_ADMIN' ? 'SUPPORT_ADMIN' : 'PLATFORM_ADMIN';
        setFormData({ name: '', email: '', password: '', platformRole: defaultRole as 'ROOT' | 'PLATFORM_ADMIN' | 'SUPPORT_ADMIN' });
        setFormError(null);
        setIsModalOpen(true);
    };

    const openEditModal = (admin: Admin) => {
        setModalMode('edit');
        setSelectedAdmin(admin);
        setFormData({ name: admin.name, email: admin.email, password: '', platformRole: admin.platformRole });
        setFormError(null);
        setIsModalOpen(true);
    };

    const openResetModal = (admin: Admin) => {
        setModalMode('reset');
        setSelectedAdmin(admin);
        setFormData({ ...formData, password: '' });
        setFormError(null);
        setIsModalOpen(true);
    };

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        setFormError(null);
        try {
            if (modalMode === 'create') {
                await createAdmin(formData);
            } else if (modalMode === 'edit' && selectedAdmin) {
                await updateAdmin(selectedAdmin.id, { name: formData.name });
            } else if (modalMode === 'reset' && selectedAdmin) {
                await resetPassword(selectedAdmin.id, formData.password);
            }
            setIsModalOpen(false);
        } catch (err: unknown) {
            const error = err as string | { message?: string };
            setFormError(typeof error === 'string' ? error : error.message || 'An error occurred');
        } finally {
            setSubmitting(false);
        }
    };

    const handleToggleStatus = (admin: Admin) => {
        if (admin.platformRole === 'ROOT') return;
        if (admin.id === currentUser?.id) return;

        const isSuspending = admin.status === 'ACTIVE';

        setConfirmModal({
            isOpen: true,
            title: isSuspending ? 'Suspend Administrator?' : 'Activate Administrator?',
            description: isSuspending
                ? `Are you sure you want to suspend ${admin.name}? They will lose all access to the platform immediately.`
                : `Are you sure you want to activate ${admin.name}? They will regain their previous access levels.`,
            variant: isSuspending ? 'warning' : 'info',
            onConfirm: async () => {
                try {
                    if (isSuspending) {
                        await suspendAdmin(admin.id);
                    } else {
                        await activateAdmin(admin.id);
                    }
                    setConfirmModal(prev => ({ ...prev, isOpen: false }));
                } catch (err: unknown) {
                    alert(String(err));
                }
            }
        });
    };

    const handleDelete = (admin: Admin) => {
        if (admin.platformRole === 'ROOT') return;
        if (admin.id === currentUser?.id) return;

        setConfirmModal({
            isOpen: true,
            title: 'Delete Administrator?',
            description: `This action will permanently delete ${admin.name}. This action cannot be undone.`,
            variant: 'danger',
            onConfirm: async () => {
                try {
                    await deleteAdmin(admin.id);
                    setConfirmModal(prev => ({ ...prev, isOpen: false }));
                } catch (err: unknown) {
                    alert(String(err));
                }
            }
        });
    };

    const filteredAdmins = admins || [];

    return (
        <div className="max-w-[1400px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="relative">
                    <div className="flex items-center space-x-3 text-[9px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-30 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full shadow-[0_0_10px_rgba(15,118,110,0.4)]"></span>
                        <span>Management Control</span>
                    </div>
                    <h1 className="text-4xl font-black text-[#0F172A] tracking-tighter leading-tight">
                        Platform <span className="text-[#0F766E]">Staff</span>
                    </h1>
                    <p className="text-[#475569] mt-2 font-medium text-base opacity-50 max-w-md leading-relaxed">
                        Control administrative access protocols and system-wide personnel roles.
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    {/* View Toggle */}
                    <div className="flex bg-[#F1F5F9] p-1.5 rounded-[20px] border border-[#E2E8F0]">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${viewMode === 'list' ? 'bg-white text-[#0F766E] shadow-xl shadow-teal-900/5' : 'text-[#475569]/40 hover:text-[#475569]'}`}
                            title="List View"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16"></path></svg>
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`w-10 h-10 flex items-center justify-center rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white text-[#0F766E] shadow-xl shadow-teal-900/5' : 'text-[#475569]/40 hover:text-[#475569]'}`}
                            title="Grid View"
                        >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path></svg>
                        </button>
                    </div>

                    <div className="relative group w-full sm:w-64">
                        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-[#475569] opacity-40 group-focus-within:opacity-100 group-focus-within:text-[#0F766E] transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <input
                            type="text"
                            placeholder="Search names..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-14 pr-6 py-5 bg-white border border-[#E2E8F0] rounded-[24px] text-[11px] font-black uppercase tracking-widest text-[#0F172A] placeholder:opacity-30 focus:outline-none focus:ring-8 focus:ring-[#0F766E]/5 focus:border-[#0F766E] transition-all"
                        />
                    </div>
                    <button
                        onClick={openCreateModal}
                        className="flex items-center px-10 py-5 bg-[#0F766E] text-white rounded-[24px] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-[#115E59] shadow-2xl shadow-teal-900/40 transition-all hover:-translate-y-1 active:scale-95"
                    >
                        <svg className="w-4 h-4 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
                        Add Admin
                    </button>
                </div>
            </div>

            {error && (
                <div className="p-8 bg-white/50 backdrop-blur-xl border border-red-100 rounded-[32px] text-[#EF4444] font-black text-[10px] uppercase tracking-widest flex items-center shadow-2xl shadow-red-900/5">
                    <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mr-6 text-xl">⚠️</div>
                    <div>
                        <p className="opacity-40 mb-1">System Error</p>
                        <p className="text-sm font-black">{error}</p>
                    </div>
                </div>
            )}

            {/* Admins View */}
            {viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {loading && !admins.length ? (
                        [...Array(4)].map((_, i) => (
                            <div key={i} className="bg-white/40 backdrop-blur-md p-10 rounded-[40px] border border-white shadow-xl animate-pulse h-96"></div>
                        ))
                    ) : (
                        filteredAdmins.map((admin) => (
                            <div key={admin.id} className="group relative">
                                {/* Card Background with Glass Effect */}
                                <div className="absolute inset-0 bg-white rounded-[40px] shadow-[0_40px_100px_-30px_rgba(15,118,110,0.08)] transition-all duration-500 group-hover:shadow-[0_50px_120px_-20px_rgba(15,118,110,0.15)] group-hover:-translate-y-3"></div>

                                <div className="relative p-7 flex flex-col h-full transition-all duration-500 group-hover:-translate-y-2">
                                    {/* Header: Avatar & Status */}
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="relative">
                                            <div className="w-14 h-14 bg-gradient-to-br from-[#F1F5F9] to-white rounded-[24px] flex items-center justify-center text-xl font-black text-[#0F766E] shadow-sm border border-white group-hover:bg-[#0F766E] group-hover:text-white group-hover:rotate-3 transition-all duration-700 overflow-hidden">
                                                {admin.name.split(' ').map((n: string) => n[0]).join('')}
                                            </div>
                                            {/* Status Pulsator */}
                                            <div className={`absolute -bottom-1 -right-1 w-6 h-6 border-4 border-white rounded-full ${admin.status === 'ACTIVE' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
                                                }`}>
                                                <div className={`absolute inset-0 rounded-full animate-ping opacity-75 ${admin.status === 'ACTIVE' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'
                                                    }`}></div>
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => handleToggleStatus(admin)}
                                            disabled={admin.platformRole === 'ROOT' || admin.id === currentUser?.id}
                                            className="p-1 px-4 bg-[#F1F5F9] border border-white rounded-full hover:bg-white transition-all disabled:opacity-20"
                                        >
                                            <span className={`text-[8px] font-black uppercase tracking-[0.3em] ${admin.status === 'ACTIVE' ? 'text-[#22C55E]' : 'text-[#EF4444]'
                                                }`}>
                                                {admin.status}
                                            </span>
                                        </button>
                                    </div>

                                    {/* Body: Identify */}
                                    <div className="mb-auto">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <span className="text-[10px] font-black text-[#0F766E] uppercase tracking-widest px-3 py-1 bg-[#0F766E]/5 rounded-lg border border-[#0F766E]/10">
                                                {admin.platformRole.replace('_', ' ')}
                                            </span>
                                        </div>
                                        <h3 className="font-black text-[#0F172A] text-2xl tracking-tighter leading-tight group-hover:text-[#0F766E] transition-colors truncate">
                                            {admin.name}
                                        </h3>
                                        <p className="text-[11px] font-black text-[#475569] opacity-40 uppercase tracking-[0.2em] mt-2 group-hover:opacity-60 transition-opacity truncate">
                                            {admin.email}
                                        </p>
                                    </div>

                                    {/* Footer: Meta & Actions */}
                                    <div className="mt-8 pt-6 border-t border-[#F1F5F9] flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-[8px] font-black text-[#475569]/30 uppercase tracking-[0.2em]">Presence</span>
                                            <span className="text-[10px] font-black text-[#475569] uppercase tracking-widest mt-0.5">
                                                {admin.lastLoginAt ? new Date(admin.lastLoginAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'OFFLINE'}
                                            </span>
                                        </div>

                                        <div className="flex items-center space-x-2 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                            <button
                                                onClick={() => openEditModal(admin)}
                                                className="w-10 h-10 flex items-center justify-center bg-white text-[#475569] rounded-xl hover:bg-[#0F766E] hover:text-white transition-all shadow-lg hover:shadow-teal-900/20 border border-[#F1F5F9]"
                                                title="Edit Staff"
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                            </button>
                                            <button
                                                onClick={() => openResetModal(admin)}
                                                className="w-10 h-10 flex items-center justify-center bg-white text-[#475569] rounded-xl hover:bg-[#2DD4BF] hover:text-[#0F172A] transition-all shadow-lg hover:shadow-teal-900/10 border border-[#F1F5F9]"
                                                title="Reset Password"
                                            >
                                            </button>
                                            <button
                                                onClick={() => handleDelete(admin)}
                                                disabled={admin.platformRole === 'ROOT' || admin.id === currentUser?.id || currentUser?.platformRole === 'PLATFORM_ADMIN'}
                                                className={`w-10 h-10 flex items-center justify-center bg-white text-[#475569] rounded-xl hover:bg-[#EF4444] hover:text-white transition-all shadow-lg hover:shadow-red-900/20 border border-[#F1F5F9] ${admin.platformRole === 'ROOT' || admin.id === currentUser?.id || currentUser?.platformRole === 'PLATFORM_ADMIN' ? 'opacity-10 cursor-not-allowed' : ''}`}
                                                title={currentUser?.platformRole === 'PLATFORM_ADMIN' ? "Only ROOT can delete" : "Remove Staff"}
                                            >
                                                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            ) : (
                <div className="bg-white rounded-[40px] shadow-[0_40px_100px_-30px_rgba(15,118,110,0.08)] border border-white overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-[#F1F5F9]/50">
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30">Personnel</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30">Status</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30">Role</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30">Presence</th>
                                    <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-30">Management</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9]">
                                {filteredAdmins.map((admin) => (
                                    <tr key={admin.id} className="hover:bg-[#F1F5F9]/30 transition-all group">
                                        <td className="py-6 px-10">
                                            <div className="flex items-center">
                                                <div className="w-12 h-12 bg-[#F1F5F9] rounded-2xl flex items-center justify-center text-sm font-black text-[#0F766E] shadow-sm border border-white group-hover:bg-[#0F766E] group-hover:text-white transition-all">
                                                    {admin.name.split(' ').map((n: string) => n[0]).join('')}
                                                </div>
                                                <div className="ml-5">
                                                    <p className="font-black text-[#0F172A] tracking-tight group-hover:text-[#0F766E] transition-colors">{admin.name}</p>
                                                    <p className="text-[10px] font-black text-[#475569] opacity-40 uppercase tracking-widest">{admin.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-6 px-10">
                                            <button
                                                onClick={() => handleToggleStatus(admin)}
                                                disabled={admin.platformRole === 'ROOT' || admin.id === currentUser?.id}
                                                className="flex items-center space-x-2.5 px-3 py-1.5 rounded-full border border-transparent hover:border-[#F1F5F9] transition-all disabled:opacity-20"
                                            >
                                                <div className="relative">
                                                    <div className={`w-2.5 h-2.5 rounded-full ${admin.status === 'ACTIVE' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'}`}></div>
                                                    <div className={`absolute inset-0 rounded-full animate-ping opacity-40 ${admin.status === 'ACTIVE' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'}`}></div>
                                                </div>
                                                <span className={`text-[9px] font-black uppercase tracking-widest ${admin.status === 'ACTIVE' ? 'text-[#22C55E]' : 'text-[#EF4444]'}`}>
                                                    {admin.status}
                                                </span>
                                            </button>
                                        </td>
                                        <td className="py-6 px-10">
                                            <span className="text-[9px] font-black text-[#0F766E] uppercase tracking-widest px-2.5 py-1 bg-[#0F766E]/5 rounded-lg border border-[#0F766E]/10">
                                                {admin.platformRole.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-60">
                                            {admin.lastLoginAt ? new Date(admin.lastLoginAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'OFFLINE'}
                                        </td>
                                        <td className="py-6 px-10 text-right">
                                            <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-all">
                                                <button onClick={() => openEditModal(admin)} className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#0F766E] hover:text-white transition-all">
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                                                </button>
                                                <button onClick={() => openResetModal(admin)} className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#2DD4BF] hover:text-[#0F172A] transition-all">
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path></svg>
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(admin)}
                                                    disabled={admin.platformRole === 'ROOT' || admin.id === currentUser?.id || currentUser?.platformRole === 'PLATFORM_ADMIN'}
                                                    className={`w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#EF4444] hover:text-white transition-all ${admin.platformRole === 'ROOT' || admin.id === currentUser?.id || currentUser?.platformRole === 'PLATFORM_ADMIN' ? 'opacity-20 cursor-not-allowed' : ''}`}
                                                    title={currentUser?.platformRole === 'PLATFORM_ADMIN' ? "Only ROOT can delete" : "Remove Staff"}
                                                >
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Modal system */}
            {isModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/80 backdrop-blur-xl animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-[56px] shadow-[0_50px_100px_-20px_rgba(15,118,110,0.3)] overflow-hidden animate-in zoom-in-95 duration-500 border border-white">
                        <div className="p-10 border-b border-[#F1F5F9] flex justify-between items-center bg-[#F1F5F9]/30">
                            <div>
                                <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter">
                                    {modalMode === 'create' ? 'Add New Administrator' : modalMode === 'edit' ? 'Update Staff Member' : 'Reset Password'}
                                </h3>
                                <p className="text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-40 mt-1">Management Console</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="w-10 h-10 flex items-center justify-center text-[#475569] hover:bg-[#EF4444] hover:text-white rounded-2xl transition-all">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12"></path></svg>
                            </button>
                        </div>

                        <form onSubmit={handleFormSubmit} className="p-10 space-y-8">
                            {formError && (
                                <div className="p-5 bg-[#EF4444]/5 border border-[#EF4444]/10 rounded-3xl text-[#EF4444] text-[10px] font-black uppercase tracking-widest leading-relaxed">
                                    Error: {formError}
                                </div>
                            )}

                            {modalMode !== 'reset' && (
                                <>
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full px-6 py-5 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg"
                                            placeholder="Enter name"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            disabled={modalMode === 'edit'}
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-6 py-5 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg disabled:opacity-40"
                                            placeholder="staff@example.com"
                                        />
                                    </div>

                                    {modalMode === 'create' && (
                                        <div className="space-y-3">
                                            <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Role</label>
                                            {currentUser?.platformRole === 'PLATFORM_ADMIN' ? (
                                                <div className="w-full px-6 py-5 bg-[#F1F5F9]/50 border border-transparent rounded-[24px] font-black text-[#0F766E] tracking-widest text-[11px] uppercase flex items-center">
                                                    <span className="w-2 h-2 bg-[#0F766E] rounded-full mr-3 animate-pulse"></span>
                                                    SUPPORT ADMIN
                                                </div>
                                            ) : (
                                                <select
                                                    value={formData.platformRole}
                                                    onChange={e => setFormData({ ...formData, platformRole: e.target.value as 'ROOT' | 'PLATFORM_ADMIN' | 'SUPPORT_ADMIN' })}
                                                    className="w-full px-6 py-5 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none appearance-none tracking-widest text-[11px] uppercase"
                                                >
                                                    <option value="PLATFORM_ADMIN">PLATFORM ADMIN</option>
                                                    <option value="SUPPORT_ADMIN">SUPPORT ADMIN</option>
                                                </select>
                                            )}
                                        </div>
                                    )}
                                </>
                            )}

                            {(modalMode === 'create' || modalMode === 'reset') && (
                                <div className="space-y-3">
                                    <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">
                                        {modalMode === 'reset' ? 'New Password' : 'Initial Password'}
                                    </label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            required
                                            value={formData.password}
                                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                                            className="w-full px-6 py-5 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg"
                                            placeholder="••••••••"
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#475569] hover:text-[#0F766E] transition-colors"
                                        >
                                            {showPassword ? (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18"></path></svg>
                                            ) : (
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            )}

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="w-full py-6 bg-[#0F766E] text-white rounded-[32px] text-xs font-black uppercase tracking-[0.3em] hover:bg-[#115E59] shadow-2xl shadow-teal-900/40 transition-all disabled:opacity-40"
                                >
                                    {submitting ? 'Processing...' : modalMode === 'create' ? 'Add Administrator' : 'Save Changes'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Premium Confirmation System */}
            <ConfirmationModal
                isOpen={confirmModal.isOpen}
                onClose={() => setConfirmModal(prev => ({ ...prev, isOpen: false }))}
                onConfirm={confirmModal.onConfirm}
                title={confirmModal.title}
                description={confirmModal.description}
                variant={confirmModal.variant}
            />

            <div className="h-20"></div>
        </div>
    );
}
