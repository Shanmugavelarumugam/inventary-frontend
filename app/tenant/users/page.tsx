"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  ShieldCheck, 
  ShieldAlert, 
  ShieldQuestion,
  UserX,
  UserCheck,
  Key,
  Edit2,
  ChevronLeft,
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { tenantUsersApi, TenantUser } from '@/lib/api/tenantUsers';
import StaffModal from '@/components/tenant/StaffModal';
import AdminPasswordResetModal from '@/components/tenant/AdminPasswordResetModal';

export default function TenantUsersPage() {
  const [users, setUsers] = useState<TenantUser[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'active' | 'inactive' | 'all'>('all');
  
  const [roles, setRoles] = useState<{ id: string; name: string }[]>([]);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<TenantUser | null>(null);

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const response = await tenantUsersApi.getUsers({
        page,
        limit: 10,
        search: search || undefined,
        status: statusFilter === 'all' ? undefined : statusFilter
      });
      setUsers(response.data);
      setTotal(response.total);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  }, [page, search, statusFilter]);

  const fetchRoles = useCallback(async () => {
    try {
      const data = await tenantUsersApi.getRoles();
      // Handle array or data nested response
      const rolesData = Array.isArray(data) ? data : data.data || [];
      setRoles(rolesData.map((r: { id: string; name: string }) => ({
        id: r.id,
        name: r.name.replace(/_/g, ' ')
      })));
    } catch (error) {
      console.error('Failed to fetch roles:', error);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
    fetchRoles();
  }, [fetchUsers, fetchRoles]);

  const handleCreateOrUpdate = async (data: Record<string, unknown>) => {
    if (selectedUser) {
      await tenantUsersApi.updateUser(selectedUser.id, data as Parameters<typeof tenantUsersApi.updateUser>[1]);
    } else {
      await tenantUsersApi.createUser(data as Parameters<typeof tenantUsersApi.createUser>[0]);
    }
    fetchUsers();
  };

  const handleToggleStatus = async (user: TenantUser) => {
    await tenantUsersApi.setStatus(user.id, !user.isActive);
    fetchUsers();
  };

  const handlePasswordReset = async (password: string) => {
    if (selectedUser) {
      await tenantUsersApi.resetPassword(selectedUser.id, password);
    }
  };

  const getRoleIcon = (roleName: string | { name: string } | null) => {
    const name = typeof roleName === 'object' && roleName !== null ? roleName.name : roleName;
    if (name === 'TENANT_ADMIN') return <ShieldCheck className="text-teal-600" size={16} />;
    if (name === 'BUSINESS_MANAGER') return <ShieldAlert className="text-amber-600" size={16} />;
    return <ShieldQuestion className="text-slate-400" size={16} />;
  };

  return (
    <div className="p-8 space-y-10 animate-in fade-in duration-700">
      {/* Header & Stats Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-[#0F766E] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-teal-900/20">
              <Users size={24} strokeWidth={2.5} />
            </div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">Team Management</h1>
          </div>
          <p className="text-slate-500 font-bold tracking-wide pl-2 uppercase text-[10px]">
             Manage staff access and permissions across your business
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="bg-white p-5 rounded-[32px] border border-slate-100 shadow-sm flex items-center space-x-4 min-w-[200px]">
            <div className="w-10 h-10 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600">
              <UserCheck size={20} />
            </div>
            <div>
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Active Staff</p>
               <p className="text-2xl font-black text-slate-900 leading-none">{users.filter(u => u.isActive).length}/{total}</p>
            </div>
          </div>
          
          <button 
            onClick={() => { setSelectedUser(null); setIsStaffModalOpen(true); }}
            className="h-[72px] px-8 bg-[#0F766E] shadow-2xl shadow-teal-900/20 text-white rounded-[32px] flex items-center space-x-4 group hover:bg-[#0D9488] transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <UserPlus size={20} strokeWidth={3} className="group-hover:rotate-12 transition-transform" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Add New Staff</span>
          </button>
        </div>
      </div>

      {/* Subscription Alert (Static for now, should use real limits) */}
      <div className="bg-[#0F766E]/5 border border-[#0F766E]/10 rounded-[32px] p-6 flex items-center space-x-6">
        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#0F766E] shadow-sm">
          <AlertCircle size={24} />
        </div>
        <div className="flex-1">
           <h3 className="text-sm font-black text-slate-800 uppercase tracking-wider mb-1">Subscription Insight</h3>
           <p className="text-xs font-bold text-slate-500">Your current plan supports up to <span className="text-[#0F766E]">10 users</span>. You have <span className="text-[#0F766E]">3 slots</span> remaining.</p>
        </div>
        <button className="px-6 py-3 bg-white text-[#0F766E] text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-[#0F766E] hover:text-white transition-all shadow-sm border border-[#0F766E]/10">
          Upgrade Plan
        </button>
      </div>

      {/* Main Content Area */}
      <div className="bg-white rounded-[48px] border border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.02)] overflow-hidden">
        {/* Filters Bar */}
        <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row gap-6 justify-between items-center bg-slate-50/30">
          <div className="relative w-full md:w-[400px] group">
            <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-300 group-focus-within:text-teal-500 transition-colors">
              <Search size={18} />
            </div>
            <input 
              type="text"
              placeholder="Search by name or email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-14 pr-6 py-4 bg-white border-2 border-transparent rounded-2xl text-slate-900 font-bold placeholder:text-slate-300 focus:outline-none focus:border-teal-500/20 md:text-sm transition-all shadow-sm"
            />
          </div>

          <div className="flex items-center space-x-4 w-full md:w-auto">
            <div className="flex items-center space-x-2 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
              <button 
                onClick={() => setStatusFilter('all')}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${statusFilter === 'all' ? 'bg-[#0F766E] text-white' : 'text-slate-400 hover:text-slate-600'}`}
              >All</button>
              <button 
                onClick={() => setStatusFilter('active')}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${statusFilter === 'active' ? 'bg-[#0F766E] text-white' : 'text-slate-400 hover:text-slate-600'}`}
              >Active</button>
              <button 
                onClick={() => setStatusFilter('inactive')}
                className={`px-4 py-2 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all ${statusFilter === 'inactive' ? 'bg-[#0F766E] text-white' : 'text-slate-400 hover:text-slate-600'}`}
              >Inactive</button>
            </div>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="text-left px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Staff Profile</th>
                <th className="text-left px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Designation</th>
                <th className="text-left px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                <th className="text-left px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Access Health</th>
                <th className="text-right px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan={5} className="py-20 text-center text-slate-400 font-bold">Loading secure personnel data...</td></tr>
              ) : users.length === 0 ? (
                <tr><td colSpan={5} className="py-20 text-center text-slate-400 font-bold">No personnel found matching criteria.</td></tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="group hover:bg-teal-50/10 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-5">
                        <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-500 font-black text-lg shadow-inner group-hover:bg-[#0F766E] group-hover:text-white transition-all duration-300">
                          {(user.name || user.email || '?').charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-black text-slate-900 tracking-tight">{user.name || 'Anonymous User'}</p>
                          <p className="text-xs font-bold text-slate-400 tracking-wide">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-2">
                        <div className="p-1.5 bg-slate-50 rounded-lg">
                          {getRoleIcon(user.role)}
                        </div>
                        <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                          {(typeof user.role === 'object' ? user.role.name : user.role).replace(/_/g, ' ')}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.1em] ${user.isActive ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-slate-100 text-slate-400 border border-slate-200'}`}>
                        <div className={`w-1.5 h-1.5 rounded-full mr-2 ${user.isActive ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-slate-400'}`}></div>
                        {user.isActive ? 'Active' : 'Deactivated'}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Last System Pulse</p>
                        <p className="text-xs font-bold text-slate-600 tracking-wide">
                          {user.lastLoginAt ? new Date(user.lastLoginAt).toLocaleString() : 'Never accessed'}
                        </p>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-2 group-hover:translate-x-0">
                        <button 
                          onClick={() => { setSelectedUser(user); setIsStaffModalOpen(true); }}
                          className="p-3 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all"
                          title="Edit Profile"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => { setSelectedUser(user); setIsResetModalOpen(true); }}
                          className="p-3 text-slate-400 hover:text-amber-600 hover:bg-amber-50 rounded-xl transition-all"
                          title="Reset Password"
                        >
                          <Key size={16} />
                        </button>
                        <button 
                          onClick={() => handleToggleStatus(user)}
                          className={`p-3 rounded-xl transition-all ${user.isActive ? 'text-slate-400 hover:text-rose-600 hover:bg-rose-50' : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'}`}
                          title={user.isActive ? 'Deactivate User' : 'Activate User'}
                        >
                          {user.isActive ? <UserX size={16} /> : <UserCheck size={16} />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-8 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-slate-50">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Showing <span className="text-slate-900">{users.length}</span> of <span className="text-slate-900">{total}</span> personnel
          </p>
          <div className="flex items-center space-x-3">
             <button 
              disabled={page === 1}
              onClick={() => setPage(p => p - 1)}
              className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-[#0F766E] hover:border-[#0F766E]/30 disabled:opacity-30 disabled:pointer-events-none transition-all"
             >
                <ChevronLeft size={20} />
             </button>
             <div className="flex items-center space-x-1 px-4 py-2.5 bg-white border border-slate-200 rounded-xl">
               <span className="text-[10px] font-black text-[#0F766E] uppercase tracking-widest">{page}</span>
               <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">/</span>
               <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{Math.ceil(total / 10) || 1}</span>
             </div>
             <button 
              disabled={page >= Math.ceil(total / 10)}
              onClick={() => setPage(p => p + 1)}
              className="p-3 bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-[#0F766E] hover:border-[#0F766E]/30 disabled:opacity-30 disabled:pointer-events-none transition-all"
             >
                <ChevronRight size={20} />
             </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <StaffModal 
        isOpen={isStaffModalOpen}
        onClose={() => setIsStaffModalOpen(false)}
        onSubmit={handleCreateOrUpdate}
        userToEdit={selectedUser}
        roles={roles}
      />

      <AdminPasswordResetModal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onSubmit={handlePasswordReset}
        userName={selectedUser?.name || ''}
      />
    </div>
  );
}
