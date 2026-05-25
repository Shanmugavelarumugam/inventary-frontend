"use client";

import React, { useState, useEffect } from 'react';
import { X, User, Mail, Shield, Lock, Loader2 } from 'lucide-react';

interface StaffData {
  name: string;
  email: string;
  password?: string;
  roleId: string;
}

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: string | { id: string; name: string };
  roleId?: string;
}

interface StaffModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: Partial<StaffData>) => Promise<void>;
  userToEdit: StaffMember | null;
  roles: { id: string; name: string }[];
}

export default function StaffModal({ isOpen, onClose, onSubmit, userToEdit, roles }: StaffModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    roleId: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (userToEdit) {
      setFormData({
        name: userToEdit.name,
        email: userToEdit.email, // Email is normally not editable once created
        password: '',
        roleId: typeof userToEdit.role === 'object' ? userToEdit.role.id : userToEdit.roleId || userToEdit.role
      });
    } else {
      setFormData({
        name: '',
        email: '',
        password: '',
        roleId: roles[0]?.id || ''
      });
    }
    setError(null);
  }, [userToEdit, isOpen, roles]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      // For updates, we don't send email or password
      const payload = userToEdit 
        ? { name: formData.name, roleId: formData.roleId }
        : formData;

      await onSubmit(payload);
      onClose();
    } catch (err: unknown) {
      const errorStr = typeof err === 'string' ? err : (err as { message?: string })?.message || 'Failed to save staff member';
      setError(errorStr);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="px-10 pt-10 pb-6 flex items-center justify-between border-b border-slate-50">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter">
              {userToEdit ? 'Adjust Staff Profile' : 'Onboard New Staff'}
            </h2>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">
              Secure personnel access configuration
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-12 h-12 flex items-center justify-center bg-slate-50 rounded-2xl text-slate-400 hover:bg-rose-50 hover:text-rose-500 transition-all"
          >
            <X size={20} strokeWidth={2.5} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          {error && (
            <div className="p-4 bg-rose-50 border border-rose-100 rounded-2xl flex items-center space-x-3 text-rose-600">
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <p className="text-[10px] font-black uppercase tracking-wider">{error}</p>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
            <div className="relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-teal-600 transition-colors">
                <User size={18} />
              </div>
              <input 
                required
                type="text"
                placeholder="E.G. JOHN DOE"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold placeholder:text-slate-200 focus:outline-none focus:border-teal-500/20 focus:bg-white transition-all"
              />
            </div>
          </div>

          {!userToEdit && (
            <>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-teal-600 transition-colors">
                    <Mail size={18} />
                  </div>
                  <input 
                    required
                    type="email"
                    placeholder="STAFF@BUSINESS.COM"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold placeholder:text-slate-200 focus:outline-none focus:border-teal-500/20 focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Initial Password</label>
                <div className="relative group">
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-teal-600 transition-colors">
                    <Lock size={18} />
                  </div>
                  <input 
                    type="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold placeholder:text-slate-200 focus:outline-none focus:border-teal-500/20 focus:bg-white transition-all"
                  />
                </div>
                <p className="text-[8px] font-bold text-slate-400 uppercase tracking-wider pl-2 italic">
                  Leave blank to auto-generate a secure password
                </p>
              </div>
            </>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Assigned Role</label>
            <div className="relative group">
              <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-teal-600 transition-colors">
                <Shield size={18} />
              </div>
              <select 
                value={formData.roleId}
                onChange={(e) => setFormData({...formData, roleId: e.target.value})}
                className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold focus:outline-none focus:border-teal-500/20 focus:bg-white transition-all appearance-none cursor-pointer"
              >
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-6 flex space-x-4">
            <button 
              type="button"
              onClick={onClose}
              className="flex-1 h-[64px] bg-slate-50 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-100 transition-all"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-[2] h-[64px] bg-[#0F766E] shadow-2xl shadow-teal-900/20 text-white rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-[#0D9488] transition-all disabled:opacity-50 flex items-center justify-center space-x-3"
            >
              {isSubmitting ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <span>{userToEdit ? 'UPDATE PERSONNEL' : 'CONFIRM ACCESS'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
