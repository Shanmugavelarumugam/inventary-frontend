"use client";

import React, { useState, useEffect } from 'react';
import TenantService from '@/lib/api/tenants';
import PlatformTenantUserService from '@/lib/api/platformTenantUsers';

interface Tenant {
    id: string;
    name: string;
    companyCode?: string;
}

interface Role {
    id: string;
    name: string;
}

interface TenantUser {
    id: string;
    name: string;
    email: string;
    isActive: boolean;
    business?: Tenant;
    role?: Role | string;
}

export default function TenantUsersSupportPage() {
    const [users, setUsers] = useState<TenantUser[]>([]);
    const [tenants, setTenants] = useState<Tenant[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [businessFilter, setBusinessFilter] = useState('');
    
    // Pagination state
    const [meta, setMeta] = useState({
        page: 1,
        limit: 20,
        total: 0
    });

    // Modal states
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);
    
    // Role state for create form
    const [roles, setRoles] = useState<Role[]>([]);
    
    const [selectedUser, setSelectedUser] = useState<TenantUser | null>(null);
    const [newPassword, setNewPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form data for Create/Edit
    const [formData, setFormData] = useState({
        businessId: '',
        name: '',
        email: '',
        password: '',
        roleId: ''
    });

    useEffect(() => {
        fetchTenants();
    }, []);

    // Fetch roles when businessId changes in any form (Create or Edit)
    const fetchRolesByBusiness = async (businessId: string) => {
        if (!businessId) {
            setRoles([]);
            return;
        }
        
        try {
            const response = await TenantService.getRoles(businessId);
            setRoles(response.data || []);
        } catch (err: unknown) {
            console.error('Failed to fetch roles:', err);
            setRoles([]);
        }
    };

    useEffect(() => {
        fetchRolesByBusiness(formData.businessId);
    }, [formData.businessId]);

    const fetchTenants = async () => {
        try {
            const response = await TenantService.getTenants(1, 100);
            setTenants(response?.data || []);
        } catch (err: unknown) {
            console.error("Failed to fetch tenants for selector", err);
        }
    };

    const fetchUsers = React.useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await PlatformTenantUserService.getUsers({
                page: meta.page,
                limit: meta.limit,
                search: searchQuery,
                status: statusFilter,
                businessId: businessFilter
            });
            setUsers(response?.data || []);
            setMeta(prev => ({ ...prev, total: response?.pagination?.total || 0 }));
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            setError(error.response?.data?.message || 'Failed to fetch users.');
            setUsers([]);
        } finally {
            setLoading(false);
        }
    }, [meta.page, meta.limit, searchQuery, statusFilter, businessFilter]);
    
    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);
    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setMeta(prev => ({ ...prev, page: 1 }));
        fetchUsers();
    };

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Validate password length before submitting
        if (!formData.password || formData.password.length < 8) {
            alert('Password must be at least 8 characters');
            return;
        }
        
        try {
            setIsSubmitting(true);
            await PlatformTenantUserService.createUser(formData);
            setIsCreateModalOpen(false);
            setFormData({ businessId: '', name: '', email: '', password: '', roleId: '' });
            fetchUsers();
            alert('User created successfully');
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } }; message?: string };
            alert(error.response?.data?.message || error.message || 'Failed to create user');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleUpdateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!selectedUser) return;
            setIsSubmitting(true);
            await PlatformTenantUserService.updateUser(selectedUser.id, {
                name: formData.name,
                roleId: formData.roleId
            });
            setIsEditModalOpen(false);
            fetchUsers();
            alert('User updated successfully');
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to update user');
        } finally {
            setIsSubmitting(false);
        }
    };

    const toggleStatus = async (user: TenantUser) => {
        try {
            if (user.isActive) {
                await PlatformTenantUserService.deactivateUser(user.id);
            } else {
                await PlatformTenantUserService.activateUser(user.id);
            }
            fetchUsers();
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to update user status');
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser || !newPassword) return;

        try {
            setIsSubmitting(true);
            await PlatformTenantUserService.resetPassword(selectedUser.id, newPassword);
            alert('Password reset successfully');
            setIsResetModalOpen(false);
            setNewPassword('');
        } catch (err: unknown) {
            const error = err as { response?: { data?: { message?: string } } };
            alert(error.response?.data?.message || 'Failed to reset password');
        } finally {
            setIsSubmitting(false);
        }
    };


    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Support Tools</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Tenant Users</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Global user directory and management console.</p>
                </div>

                <div className="flex items-center space-x-4">
                    <form onSubmit={handleSearch} className="flex items-center space-x-4">
                        <div className="relative group">
                            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                                <svg className="w-4 h-4 text-[#475569] group-focus-within:text-[#0F766E] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                            </div>
                            <input
                                type="text"
                                placeholder="SEARCH NAME/EMAIL..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-80 pl-14 pr-6 py-4 bg-white border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#0F766E]/5 focus:border-[#0F766E] transition-all font-black text-[10px] tracking-widest text-[#0F172A]"
                            />
                        </div>
                    </form>
                    <button
                        onClick={() => setIsCreateModalOpen(true)}
                        className="px-8 py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all font-sans"
                    >
                        Provision User
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Status:</span>
                    <div className="flex bg-white p-1 rounded-xl border border-[#E2E8F0] shadow-sm">
                        {['', 'ACTIVE', 'INACTIVE'].map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${statusFilter === status ? 'bg-[#0F766E] text-white shadow-lg shadow-teal-900/20' : 'text-[#475569] hover:bg-[#F1F5F9]'}`}
                            >
                                {status || 'ALL'}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Tenant:</span>
                    <select
                        value={businessFilter}
                        onChange={(e) => setBusinessFilter(e.target.value)}
                        className="bg-white border border-[#E2E8F0] rounded-xl text-[9px] font-black text-[#0F172A] px-4 py-2 focus:ring-4 focus:ring-[#0F766E]/5 transition-all outline-none uppercase tracking-widest"
                    >
                        <option key="all-tenants-opt" value="">ALL TENANTS</option>
                        {tenants.map((t, index) => (
                            <option key={`tenant-filter-${t.id || index}`} value={t.id}>{t.name}</option>
                        ))}
                    </select>
                </div>
            </div>


            {/* Main Content Area */}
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

                {users.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-[#F1F5F9]/50">
                                <tr>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">User Profile</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Tenant</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Role</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Status</th>
                                    <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9]">
                                {users.map((user, index) => (
                                    <tr key={`user-row-${user.id || index}`} className="hover:bg-[#F1F5F9]/40 transition-all group">
                                        <td className="py-8 px-10">
                                            <div className="flex items-center">
                                                <div className="w-12 h-12 bg-[#F1F5F9] border border-white rounded-[20px] flex items-center justify-center mr-5 text-lg font-black text-[#475569] group-hover:bg-[#0F766E] group-hover:text-white transition-all">
                                                    {(user.name || 'U').charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="font-black text-[#0F172A] tracking-tighter">{user.name || 'Unknown'}</p>
                                                    <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest opacity-40">{user.email || 'No Email'}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-8 px-10">
                                            <div>
                                                <p className="font-black text-[#0F172A] tracking-tighter">{user.business?.name || 'Self-Service'}</p>
                                                <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest opacity-40">{user.business?.companyCode || '-'}</p>
                                            </div>
                                        </td>
                                        <td className="py-8 px-10">
                                            <span className="text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] opacity-60">
                                                {typeof user.role === 'string' ? user.role : user.role?.name || 'MEMBER'}
                                            </span>
                                        </td>
                                        <td className="py-8 px-10">
                                            <button 
                                                onClick={() => toggleStatus(user)}
                                                className={`inline-flex items-center px-4 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border transition-all ${user.isActive ? 'bg-green-50 text-green-600 border-green-100 hover:bg-green-100' : 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100'}`}
                                            >
                                                <span className={`w-1.5 h-1.5 rounded-full mr-2 ${user.isActive ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                                {user.isActive ? 'ACTIVE' : 'INACTIVE'}
                                            </button>
                                        </td>
                                        <td className="py-8 px-10 text-right">
                                            <div className="flex items-center justify-end space-x-2">
                                                <button
                                                    onClick={() => {
                                                        setSelectedUser(user);
                                                        setFormData({
                                                            ...formData,
                                                            name: user.name,
                                                            businessId: user.business?.id || '',
                                                            roleId: (typeof user.role === 'object' && user.role !== null ? (user.role as { id: string }).id : user.role) || ''
                                                        });
                                                        setIsEditModalOpen(true);
                                                    }}
                                                    className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#0F766E] hover:text-white transition-all shadow-sm"
                                                    title="Edit User"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                                                </button>
                                                <button
                                                    onClick={() => { setSelectedUser(user); setIsResetModalOpen(true); }}
                                                    className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] text-[#475569] rounded-xl hover:bg-[#0F766E] hover:text-white transition-all shadow-sm"
                                                    title="Reset Password"
                                                >
                                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z"></path></svg>
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-32 text-center">
                        <div className="w-24 h-24 bg-[#F1F5F9] rounded-[32px] flex items-center justify-center text-4xl mb-8 mx-auto opacity-40grayscale group-hover:grayscale-0 transition-all duration-700">
                            👥
                        </div>
                        <h3 className="text-xl font-black text-[#0F172A] mb-2 tracking-tighter">No users found</h3>
                        <p className="text-[#475569] text-sm opacity-60">No tenant users match your current selection or search criteria.</p>
                        {error && <p className="mt-6 text-red-500 font-black text-[10px] uppercase tracking-widest animate-bounce">{error}</p>}
                    </div>
                )}
            </div>

            {/* Reset Password Modal */}
            {isResetModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-black text-[#0F172A] tracking-tighter">Reset Password</h2>
                                    <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mt-1">For: {selectedUser?.name}</p>
                                </div>
                                <button
                                    onClick={() => setIsResetModalOpen(false)}
                                    className="w-10 h-10 flex items-center justify-center bg-[#F1F5F9] rounded-xl text-[#475569] hover:bg-red-50 hover:text-red-500 transition-all"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleResetPassword} className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">New Password</label>
                                    <input
                                        required
                                        type="password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder="••••••••"
                                        className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] placeholder:opacity-30 transition-all"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50"
                                >
                                    {isSubmitting ? 'RESETTING...' : 'RESET PASSWORD'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Create User Modal */}
            {isCreateModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Provision User</h2>
                                    <p className="text-[10px] font-black text-[#0F766E] uppercase tracking-[0.2em] mt-1">Personnel Onboarding</p>
                                </div>
                                <button 
                                    onClick={() => setIsCreateModalOpen(false)} 
                                    className="w-12 h-12 flex items-center justify-center bg-[#F8FAFC] rounded-2xl text-[#64748B] hover:bg-red-50 hover:text-red-500 transition-all border border-[#F1F5F9]"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleCreateUser} className="space-y-6">
                                <div className="grid grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.2em] ml-1">Select Tenant</label>
                                        <select
                                            required
                                            value={formData.businessId}
                                            onChange={(e) => setFormData({ ...formData, businessId: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F8FAFC] border-2 border-transparent rounded-[24px] focus:outline-none focus:border-[#0F766E]/20 focus:bg-white font-black text-[11px] text-[#0F172A] transition-all tracking-wider uppercase"
                                        >
                                            <option key="select-org-opt" value="">SELECT ORGANIZATION</option>
                                            {tenants.map((t, index) => (
                                                <option key={`tenant-org-${t.id || index}`} value={t.id}>{t.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.2em] ml-1">Full Name</label>
                                        <input
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            placeholder="E.G. JOHN DOE"
                                            className="w-full px-6 py-4 bg-[#F8FAFC] border-2 border-transparent rounded-[24px] focus:outline-none focus:border-[#0F766E]/20 focus:bg-white font-black text-[11px] text-[#0F172A] transition-all tracking-wider placeholder:opacity-30"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-[#475569] uppercase tracking-widest ml-1">Role</label>
                                        <select
                                            required
                                            disabled={!formData.businessId || roles.length === 0}
                                            value={formData.roleId}
                                            onChange={(e) => setFormData({ ...formData, roleId: e.target.value })}
                                            className="w-full px-6 py-4 bg-[#F1F5F9] border-none rounded-2xl focus:ring-4 focus:ring-[#0F766E]/10 font-black text-xs text-[#0F172A] transition-all disabled:opacity-50"
                                        >
                                            <option key="select-role-opt" value="">
                                                {formData.businessId ? (roles.length === 0 ? 'Loading roles...' : 'Select Role') : 'Select a tenant first'}
                                            </option>
                                            {roles.map((role, index) => (
                                                <option key={`role-opt-${role.id || index}`} value={role.id}>{role.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.2em] ml-1">Temporary Password</label>
                                    <input
                                        required
                                        type="password"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="••••••••"
                                        className="w-full px-6 py-4 bg-[#F8FAFC] border-2 border-transparent rounded-[24px] focus:outline-none focus:border-[#0F766E]/20 focus:bg-white font-black text-[11px] text-[#0F172A] transition-all tracking-wider placeholder:opacity-30"
                                    />
                                </div>

                                <div className="pt-6">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="w-full py-6 bg-[#0F766E] text-white rounded-[24px] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50 flex items-center justify-center space-x-3"
                                    >
                                        {isSubmitting ? (
                                            <div className="flex items-center space-x-2">
                                                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                                                <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                                                <div className="w-2 h-2 bg-white rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                                            </div>
                                        ) : (
                                            <span>CREATE USER ACCOUNT</span>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Edit User Modal */}
            {isEditModalOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#0F172A]/40 backdrop-blur-sm animate-in fade-in duration-300">
                    <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
                        <div className="p-10">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Edit User</h2>
                                    <p className="text-[10px] font-black text-[#0F766E] uppercase tracking-[0.2em] mt-1">Profile: {selectedUser?.email}</p>
                                </div>
                                <button onClick={() => setIsEditModalOpen(false)} className="w-12 h-12 flex items-center justify-center bg-[#F8FAFC] rounded-2xl text-[#64748B] hover:bg-red-50 hover:text-red-500 transition-all border border-[#F1F5F9]">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                                </button>
                            </div>

                            <form onSubmit={handleUpdateUser} className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.2em] ml-1">Display Name</label>
                                    <input
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-6 py-4 bg-[#F8FAFC] border-2 border-transparent rounded-[24px] focus:outline-none focus:border-[#0F766E]/20 focus:bg-white font-black text-[11px] text-[#0F172A] transition-all tracking-wider"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-[#64748B] uppercase tracking-[0.2em] ml-1">Role Type</label>
                                    <select
                                        required
                                        value={formData.roleId}
                                        onChange={(e) => setFormData({ ...formData, roleId: e.target.value })}
                                        className="w-full px-6 py-4 bg-[#F8FAFC] border-2 border-transparent rounded-[24px] focus:outline-none focus:border-[#0F766E]/20 focus:bg-white font-black text-[11px] text-[#0F172A] transition-all tracking-wider uppercase"
                                    >
                                        <option key="edit-role-opt" value="">SELECT UPDATED ROLE</option>
                                        {roles.map((role, index) => (
                                            <option key={`edit-role-${role.id || index}`} value={role.id}>{role.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-6 bg-[#0F766E] text-white rounded-[24px] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all disabled:opacity-50"
                                >
                                    {isSubmitting ? 'SAVING CHANGES...' : 'CONFIRM UPDATES'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            <div className="h-20"></div>
        </div>
    );
}
