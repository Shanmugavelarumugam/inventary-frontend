"use client";

import React, { useState } from 'react';
import { Lock, Key, Loader2, ShieldAlert } from 'lucide-react';

interface AdminPasswordResetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (password: string) => Promise<void>;
  userName: string;
}

export default function AdminPasswordResetModal({ isOpen, onClose, onSubmit, userName }: AdminPasswordResetModalProps) {
  const [newPassword, setNewPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPassword || newPassword.length < 8) {
      setError('Password must be at least 8 characters');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      await onSubmit(newPassword);
      setSuccess(true);
      setTimeout(() => {
        onClose();
        setSuccess(false);
        setNewPassword('');
      }, 2000);
    } catch (err: unknown) {
      const errorStr = typeof err === 'string' ? err : (err as { message?: string })?.message || 'Failed to reset password';
      setError(errorStr);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md rounded-[40px] shadow-2xl border border-white overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-10 text-center">
          <div className="w-20 h-20 bg-amber-50 rounded-[32px] flex items-center justify-center text-amber-500 shadow-sm mx-auto mb-8">
            <ShieldAlert size={32} strokeWidth={2.5} />
          </div>
          
          <h2 className="text-2xl font-black text-slate-900 tracking-tighter mb-2">Manual Credential Reset</h2>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">
            Resetting password for <span className="text-slate-900">{userName.toUpperCase()}</span>
          </p>

          <form onSubmit={handleSubmit} className="mt-10 space-y-6 text-left">
            {success ? (
              <div className="p-8 bg-emerald-50 border border-emerald-100 rounded-[32px] flex flex-col items-center text-center space-y-3">
                <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white">
                  <Key size={20} />
                </div>
                <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Password updated successfully</p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">New Secure Password</label>
                  <div className="relative group">
                    <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-amber-500 transition-colors">
                      <Lock size={18} />
                    </div>
                    <input 
                      required
                      autoFocus
                      type="password"
                      placeholder="NEW_PASSWORD_123"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border-2 border-transparent rounded-2xl text-slate-900 font-bold placeholder:text-slate-200 focus:outline-none focus:border-amber-500/20 focus:bg-white transition-all underline-offset-8 decoration-amber-500/20"
                    />
                  </div>
                </div>

                {error && (
                  <p className="text-[8px] font-black text-rose-500 uppercase tracking-widest pl-2 text-center">{error}</p>
                )}

                <div className="pt-4 flex space-x-4">
                  <button 
                    type="button"
                    onClick={onClose}
                    className="flex-1 h-[64px] bg-slate-50 text-slate-400 rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-slate-100 transition-all font-bold"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-[2] h-[64px] bg-amber-500 shadow-2xl shadow-amber-500/20 text-white rounded-3xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-amber-600 transition-all disabled:opacity-50 flex items-center justify-center space-x-3"
                  >
                    {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : <span>OVERRIDE PASSWORD</span>}
                  </button>
                </div>
              </>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
