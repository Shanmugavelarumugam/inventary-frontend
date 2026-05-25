'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
    Building2, 
    ArrowLeft, 
    CheckCircle2, 
    Loader2,
    Calendar,
    Users,
    Shield,
    Store,
    Warehouse,
    Layout,
    Zap,
    Clock,
    Globe
} from 'lucide-react';
import BranchesService, { BranchType } from '@/lib/api/branches';

export default function CreateBranchPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        code: '',
        address: '',
        city: '',
        phone: '',
        type: BranchType.STORE,
        openingDate: new Date().toISOString().split('T')[0],
        managerUserId: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await BranchesService.createBranch(formData);
            router.push('/tenant/branches');
        } catch {
            alert('Failed to expand location. Please check the details.');
        } finally {
            setLoading(false);
        }
    };

    const typeIcons = {
        [BranchType.STORE]: Store,
        [BranchType.WAREHOUSE]: Warehouse,
        [BranchType.OUTLET]: Layout,
        [BranchType.KITCHEN]: Globe,
        [BranchType.COUNTER]: Zap,
    };

    return (
        <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 pb-20">
            {/* Header */}
            <div className="flex items-center gap-6">
                <button 
                    onClick={() => router.back()}
                    className="p-5 bg-white border border-slate-100 rounded-[28px] text-slate-300 hover:text-slate-900 transition-all shadow-sm"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase italic leading-none">Expand Network</h1>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-3 italic">Establish a new operational location</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-10">
                {/* Identity & Classification */}
                <div className="bg-white border border-slate-100 rounded-[56px] p-12 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-16 text-slate-50 opacity-20 pointer-events-none group-hover:scale-110 transition-transform duration-1000">
                        <Building2 size={160} />
                    </div>

                    <div className="flex items-center gap-4 pb-10 border-b border-slate-50 relative z-10 font-black text-slate-900 uppercase italic">
                        <div className="size-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                            <Shield size={20} />
                        </div>
                        <h3>Branch Identity & Type</h3>
                    </div>

                    <div className="space-y-10 relative z-10 pt-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Location Name</label>
                                <input 
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={e => setFormData({...formData, name: e.target.value})}
                                    placeholder="e.g. South Branch, Hub X..."
                                    className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-12 focus:ring-indigo-500/5 focus:bg-white focus:border-indigo-600 outline-none transition-all font-black uppercase text-sm tracking-widest placeholder:text-slate-300 shadow-inner"
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Branch Internal Code</label>
                                <input 
                                    type="text"
                                    value={formData.code}
                                    onChange={e => setFormData({...formData, code: e.target.value})}
                                    placeholder="SB-001, WH-X..."
                                    className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-12 focus:ring-indigo-500/5 focus:bg-white focus:border-indigo-600 outline-none transition-all font-black uppercase text-sm tracking-widest placeholder:text-slate-300 shadow-inner"
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Classification</label>
                            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                                {Object.values(BranchType).map((type) => {
                                    const Icon = typeIcons[type] || Store;
                                    const isActive = formData.type === type;
                                    return (
                                        <button
                                            key={type}
                                            type="button"
                                            onClick={() => setFormData({...formData, type})}
                                            className={`flex flex-col items-center justify-center p-6 gap-3 rounded-[32px] border transition-all ${isActive ? 'bg-indigo-600 text-white border-indigo-600 shadow-xl shadow-indigo-500/20' : 'bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100'}`}
                                        >
                                            <Icon size={24} />
                                            <span className="text-[9px] font-black uppercase tracking-widest">{type}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Logistics & Logistics */}
                <div className="bg-slate-900 border border-slate-800 rounded-[56px] p-12 shadow-2xl space-y-10 text-white relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent pointer-events-none"></div>
                    
                    <div className="flex items-center gap-4 pb-10 border-b border-white/5 relative z-10 font-black uppercase italic">
                        <div className="size-10 bg-white/5 text-white/50 rounded-xl flex items-center justify-center">
                            <Globe size={20} />
                        </div>
                        <h3>Logistics & Access</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 relative z-10 pt-4">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] pl-1 italic">Location City / Zone</label>
                            <input 
                                type="text"
                                value={formData.city}
                                onChange={e => setFormData({...formData, city: e.target.value})}
                                placeholder="e.g. Manhattan, NYC..."
                                className="w-full px-8 py-6 bg-slate-850 border border-slate-800 rounded-[32px] focus:ring-12 focus:ring-indigo-500/10 focus:bg-slate-800 focus:border-indigo-400 outline-none transition-all font-black uppercase text-sm tracking-widest text-white placeholder:text-slate-700 shadow-inner"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] pl-1 italic">Contact Phone</label>
                            <input 
                                type="tel"
                                value={formData.phone}
                                onChange={e => setFormData({...formData, phone: e.target.value})}
                                placeholder="+1 555-XXX-XXXX"
                                className="w-full px-8 py-6 bg-slate-850 border border-slate-800 rounded-[32px] focus:ring-12 focus:ring-indigo-500/10 focus:bg-slate-800 focus:border-indigo-400 outline-none transition-all font-black uppercase text-sm tracking-widest text-white placeholder:text-slate-700 shadow-inner"
                            />
                        </div>
                        <div className="md:col-span-2 space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] pl-1 italic">Physical Address / Shipping Destination</label>
                            <textarea 
                                rows={2}
                                value={formData.address}
                                onChange={e => setFormData({...formData, address: e.target.value})}
                                placeholder="Enter physical street address..."
                                className="w-full px-8 py-6 bg-slate-850 border border-slate-800 rounded-[32px] focus:ring-12 focus:ring-indigo-500/10 focus:bg-slate-800 focus:border-indigo-400 outline-none transition-all font-black uppercase text-sm tracking-widest text-white placeholder:text-slate-700 shadow-inner resize-none italic"
                            />
                        </div>
                    </div>
                </div>

                {/* Operational Details */}
                <div className="bg-white border border-slate-100 rounded-[56px] p-12 shadow-sm space-y-10">
                    <div className="flex items-center gap-4 pb-10 border-b border-slate-50 font-black text-slate-900 uppercase italic">
                        <div className="size-10 bg-rose-50 text-rose-600 rounded-xl flex items-center justify-center">
                            <Clock size={20} />
                        </div>
                        <h3>Operational Details</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Establishment Date</label>
                            <div className="relative">
                                <Calendar size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                                <input 
                                    type="date"
                                    value={formData.openingDate}
                                    onChange={e => setFormData({...formData, openingDate: e.target.value})}
                                    className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-12 focus:ring-rose-500/5 focus:bg-white focus:border-rose-600 outline-none transition-all font-black uppercase text-sm tracking-widest text-slate-900 shadow-inner"
                                />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Location Manager (Optional)</label>
                            <div className="relative">
                                <Users size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" />
                                <select 
                                    value={formData.managerUserId}
                                    onChange={e => setFormData({...formData, managerUserId: e.target.value})}
                                    className="w-full pl-16 pr-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-12 focus:ring-indigo-500/5 focus:bg-white focus:border-indigo-600 outline-none transition-all font-black uppercase text-sm tracking-widest text-slate-900 shadow-inner appearance-none italic"
                                >
                                    <option value="">Auto-Assign Later</option>
                                    <option value="1">John Manager</option>
                                    <option value="2">Sara Director</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col md:flex-row items-center gap-6 pt-4">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="w-full md:w-auto px-12 py-7 bg-white border border-slate-100 rounded-[40px] text-[11px] font-black uppercase tracking-[0.4em] transition-all hover:bg-slate-50 italic"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit"
                        disabled={loading}
                        className="flex-1 w-full py-7 bg-indigo-600 text-white rounded-[40px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-indigo-500 shadow-3xl shadow-indigo-500/20 active:scale-[0.98] transition-all text-xl italic group"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={28} className="group-hover:scale-125 transition-transform" />}
                        {loading ? 'Registering Network Hub...' : 'Authorize Expansion'}
                    </button>
                </div>
            </form>
        </div>
    );
}
