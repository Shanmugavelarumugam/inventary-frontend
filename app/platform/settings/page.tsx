"use client";

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';
import { 
    User, 
    Shield, 
    Settings, 
    Bell, 
    Save, 
    Key, 
    Monitor, 
    Database, 
    Globe,
    CheckCircle2
} from 'lucide-react';

export default function SystemSettingsPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<'profile' | 'security' | 'system' | 'notifications'>('profile');
    const [loading, setLoading] = useState(false);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const isRoot = user?.platformRole === 'ROOT';

    const handleSave = () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSuccessMessage('Settings updated successfully!');
            setTimeout(() => setSuccessMessage(null), 3000);
        }, 1500);
    };

    const tabs = [
        { id: 'profile', label: 'Profile', icon: <User size={20} />, roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN'] },
        { id: 'security', label: 'Security', icon: <Shield size={20} />, roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN'] },
        { id: 'notifications', label: 'Notifications', icon: <Bell size={20} />, roles: ['ROOT', 'PLATFORM_ADMIN', 'SUPPORT_ADMIN'] },
        { id: 'system', label: 'System Admin', icon: <Settings size={20} />, roles: ['ROOT'] },
    ];

    const filteredTabs = tabs.filter(tab => tab.roles.includes(user?.platformRole || ''));

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">
            
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>Management Control</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Settings</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Manage your account and platform configuration.</p>
                </div>

                {successMessage && (
                    <div className="flex items-center space-x-3 px-6 py-3 bg-emerald-50 text-emerald-600 rounded-2xl border border-emerald-100 animate-in slide-in-from-top-4 duration-500">
                        <CheckCircle2 size={18} />
                        <span className="text-sm font-bold text-center uppercase tracking-widest">{successMessage}</span>
                    </div>
                )}
            </div>

            <div className="flex flex-col lg:flex-row gap-10 min-h-[600px]">
                
                {/* Navigation Sidebar */}
                <aside className="w-full lg:w-80 shrink-0">
                    <div className="bg-white/60 backdrop-blur-xl border border-white rounded-[40px] p-4 shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)]">
                        <nav className="space-y-2">
                            {filteredTabs.map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as any)}
                                    className={`w-full flex items-center space-x-4 px-6 py-5 rounded-3xl transition-all duration-300 group ${
                                        activeTab === tab.id 
                                        ? 'bg-[#0F766E] text-white shadow-xl shadow-teal-900/20 translate-x-2' 
                                        : 'text-[#475569] hover:bg-[#F1F5F9]'
                                    }`}
                                >
                                    <span className={`${activeTab === tab.id ? 'text-white' : 'text-[#0F766E]'}`}>{tab.icon}</span>
                                    <span className="text-xs font-black uppercase tracking-[0.2em]">{tab.label}</span>
                                </button>
                            ))}
                        </nav>
                    </div>
                </aside>

                {/* Content Area */}
                <main className="flex-1">
                    <div className="bg-white rounded-[56px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] p-12 lg:p-16 relative overflow-hidden h-full min-h-[650px]">
                        
                        {/* Tab Contents */}
                        {activeTab === 'profile' && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div className="flex items-center space-x-10">
                                    <div className="relative group">
                                        <div className="w-32 h-32 bg-gradient-to-br from-[#F1F5F9] to-white rounded-[40px] flex items-center justify-center text-4xl font-black text-[#0F766E] border border-[#F1F5F9] shadow-inner group-hover:scale-105 transition-transform duration-500">
                                            {user?.name?.split(' ').map(n => n[0]).join('') || 'U'}
                                        </div>
                                        <button className="absolute -bottom-2 -right-2 w-10 h-10 bg-[#0F766E] text-white rounded-2xl flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                                            <Monitor size={18} />
                                        </button>
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Public Profile</h2>
                                        <p className="text-[#475569] opacity-50 font-medium">Manage your display information across the platform.</p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Display Name</label>
                                        <input 
                                            type="text" 
                                            defaultValue={user?.name || ''}
                                            className="w-full px-8 py-6 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Email Address</label>
                                        <input 
                                            type="email" 
                                            defaultValue={user?.email || ''}
                                            className="w-full px-8 py-6 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A]/40 outline-none tracking-tight text-lg disabled:opacity-40"
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'security' && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div className="flex items-center space-x-6">
                                    <div className="w-16 h-16 bg-[#EF4444]/10 text-[#EF4444] rounded-[24px] flex items-center justify-center shadow-inner">
                                        <Key size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Access Security</h2>
                                        <p className="text-[#475569] opacity-50 font-medium">Maintain control of your authentication protocols.</p>
                                    </div>
                                </div>

                                <div className="space-y-8 max-w-lg">
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Current Password</label>
                                        <input 
                                            type="password" 
                                            className="w-full px-8 py-6 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">New Password</label>
                                        <input 
                                            type="password" 
                                            className="w-full px-8 py-6 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="block text-[10px] font-black text-[#475569] uppercase tracking-[0.3em] ml-1">Confirm New Password</label>
                                        <input 
                                            type="password" 
                                            className="w-full px-8 py-6 bg-[#F1F5F9] border border-transparent rounded-[24px] focus:bg-white focus:border-[#0F766E] transition-all font-black text-[#0F172A] outline-none tracking-tight text-lg"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'system' && isRoot && (
                            <div className="space-y-12 animate-in fade-in slide-in-from-right-8 duration-700">
                                <div className="flex items-center space-x-6">
                                    <div className="w-16 h-16 bg-[#0F766E]/10 text-[#0F766E] rounded-[24px] flex items-center justify-center shadow-inner">
                                        <Globe size={32} />
                                    </div>
                                    <div>
                                        <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter">Global Parameters</h2>
                                        <p className="text-[#475569] opacity-50 font-medium">Control primary infrastructure configurations.</p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-10">
                                    <div className="p-10 bg-[#F1F5F9]/50 rounded-[40px] border border-white space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#0F766E] shadow-sm"><Settings size={18} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">Maintenance Mode</p>
                                                    <p className="text-[8px] font-bold text-[#475569] opacity-40 uppercase tracking-widest">Restrict platform access</p>
                                                </div>
                                            </div>
                                            <div className="w-14 h-7 bg-[#E2E8F0] rounded-full relative p-1 cursor-pointer transition-colors hover:bg-[#CBD5E1]">
                                                <div className="w-5 h-5 bg-white rounded-full shadow-sm"></div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-10 bg-[#F1F5F9]/50 rounded-[40px] border border-white space-y-6">
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center space-x-4">
                                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#0F766E] shadow-sm"><Database size={18} /></div>
                                                <div>
                                                    <p className="text-[10px] font-black text-[#0F172A] uppercase tracking-widest">Audit Retention</p>
                                                    <p className="text-[8px] font-bold text-[#475569] opacity-40 uppercase tracking-widest">Data logging policy</p>
                                                </div>
                                            </div>
                                            <select className="bg-white border-none text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-xl focus:ring-0 outline-none">
                                                <option>30 DAYS</option>
                                                <option selected>90 DAYS</option>
                                                <option>180 DAYS</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'notifications' && (
                            <div className="flex flex-col items-center justify-center h-[400px] text-center space-y-6 animate-in zoom-in-95 duration-700">
                                <div className="w-20 h-20 bg-orange-50 text-orange-500 rounded-[32px] flex items-center justify-center">
                                    <Bell size={40} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter">Communication Hub</h3>
                                    <p className="text-[#475569] opacity-50 font-medium max-w-xs mt-2">Notification preferences and alerting channels will be configurable here.</p>
                                </div>
                            </div>
                        )}

                        {/* Footer Actions */}
                        <div className="absolute bottom-12 right-12 flex items-center space-x-6">
                            <button 
                                onClick={handleSave}
                                disabled={loading}
                                className={`flex items-center space-x-3 px-10 py-5 bg-[#0F766E] text-white rounded-[24px] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-[#115E59] shadow-2xl shadow-teal-900/40 transition-all hover:-translate-y-1 active:scale-95 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                            >
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                        <span>Syncing...</span>
                                    </>
                                ) : (
                                    <>
                                        <Save size={18} />
                                        <span>Apply Changes</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
