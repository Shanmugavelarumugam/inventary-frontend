"use client";

import React, { useState, useEffect } from 'react';
import TenantService from '@/lib/api/tenants';

export default function TenantUsersSupportPage() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isResetModalOpen, setIsResetModalOpen] = useState(false);
    const [selectedUser, setSelectedUser] = useState<any>(null);
    const [newPassword, setNewPassword] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Mocking search for now as we don't have a cross-tenant user search API yet
    // In a real scenario, we would use a dedicated support API endpoint
    useEffect(() => {
        // Since we don't have a "get all users" endpoint, we'll suggest selecting a tenant first
        // or searched by tenant ID if available. 
        // For the sake of this UI, we'll assume the admin knows the tenant ID they are supporting.
        setLoading(false);
    }, []);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery) return;

        try {
            setLoading(true);
            setError(null);
            // Assuming the search query is a tenant ID for this support tool demonstration
            const response = await TenantService.getTenantUsers(searchQuery);
            setUsers(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch users. Please enter a valid Tenant ID.');
            setUsers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedUser || !newPassword) return;

        try {
            setIsSubmitting(true);
            await TenantService.resetUserPassword(selectedUser.userId, { newPassword });
            alert('Password reset successfully');
            setIsResetModalOpen(false);
            setNewPassword('');
        } catch (err: any) {
            alert(err.response?.data?.message || 'Failed to reset password');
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
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Search and manage end-user accounts across all tenants.</p>
                </div>

                <form onSubmit={handleSearch} className="flex items-center space-x-4">
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                            <svg className="w-4 h-4 text-[#475569] group-focus-within:text-[#0F766E] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <input
                            type="text"
                            placeholder="ENTER TENANT ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-80 pl-14 pr-6 py-4 bg-white border border-[#E2E8F0] rounded-2xl focus:outline-none focus:ring-4 focus:ring-[#0F766E]/5 focus:border-[#0F766E] transition-all font-black text-[10px] tracking-widest text-[#0F172A]"
                        />
                    </div>
                    <button
                        type="submit"
                        className="px-8 py-4 bg-[#0F766E] text-white rounded-2xl text-[11px] font-black uppercase tracking-widest hover:bg-[#115E59] shadow-2xl shadow-teal-900/20 transition-all font-sans"
                    >
                        Search Users
                    </button>
                </form>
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
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Role</th>
                                    <th className="text-left py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Tenant ID</th>
                                    <th className="text-right py-6 px-10 text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] opacity-60">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#F1F5F9]">
                                {users.map((user, index) => (
                                    <tr key={user.userId || index} className="hover:bg-[#F1F5F9]/40 transition-all group">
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
                                            <span className="text-[10px] font-black text-[#475569] uppercase tracking-[0.2em] opacity-60">{user.role || 'MEMBER'}</span>
                                        </td>
                                        <td className="py-8 px-10 text-[10px] font-black text-[#475569] tracking-widest opacity-40">
                                            {searchQuery.slice(0, 12)}...
                                        </td>
                                        <td className="py-8 px-10 text-right">
                                            <button
                                                onClick={() => { setSelectedUser(user); setIsResetModalOpen(true); }}
                                                className="px-5 py-2.5 bg-[#F1F5F9] text-[#475569] rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#0F766E] hover:text-white transition-all shadow-sm group-hover:shadow-md"
                                            >
                                                Reset Password
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="py-32 text-center">
                        <div className="w-24 h-24 bg-[#F1F5F9] rounded-[32px] flex items-center justify-center text-4xl mb-8 mx-auto opacity-40 grayscale group-hover:grayscale-0 transition-all duration-700">
                            👥
                        </div>
                        <h3 className="text-xl font-black text-[#0F172A] mb-2 tracking-tighter">Enter a Tenant ID to find users</h3>
                        <p className="text-[#475569] text-sm opacity-60">Use this tool to help tenants manage their personnel.</p>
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

            <div className="h-20"></div>
        </div>
    );
}
