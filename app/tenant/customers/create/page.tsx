'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
    UserPlus, 
    ArrowLeft, 
    CheckCircle2, 
    Loader2,
    Shield,
    CreditCard,
    MapPin
} from 'lucide-react';
import CustomersService, { CustomerType } from '@/lib/api/customers';
export default function CreateCustomerPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        gstNumber: '',
        creditLimit: 0,
        type: CustomerType.RETAIL,
        notes: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await CustomersService.createCustomer(formData);
            router.push('/tenant/customers');
        } catch (error) {
            console.error(error);
            alert('Failed to onboard customer. Please check the details.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button 
                    onClick={() => router.back()}
                    className="p-4 hover:bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-600 transition-all border border-transparent hover:border-slate-100 shadow-sm"
                >
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight uppercase italic">Onboard Customer</h1>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mt-1 italic">Register a new relationship base</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
                {/* Section: Basic Identity */}
                <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-2xl space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-10 text-slate-50 opacity-10 pointer-events-none">
                        <UserPlus size={120} />
                    </div>

                    <div className="flex items-center gap-3 pb-6 border-b border-slate-50 relative z-10">
                        <div className="size-10 bg-teal-50 text-teal-600 rounded-xl flex items-center justify-center">
                            <Shield size={20} />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight italic">Basic Identity</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] pl-1">Full Name / Entity Name</label>
                            <input 
                                type="text"
                                required
                                value={formData.name}
                                onChange={e => setFormData({...formData, name: e.target.value})}
                                placeholder="Enter customer name..."
                                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all font-bold placeholder:text-slate-300"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] pl-1">Primary Phone</label>
                            <div className="relative">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">+91</span>
                                <input 
                                    type="tel"
                                    value={formData.phone}
                                    onChange={e => setFormData({...formData, phone: e.target.value})}
                                    placeholder="Enter mobile number..."
                                    className="w-full pl-16 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all font-bold placeholder:text-slate-300"
                                />
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] pl-1">Email Address (Invoicing)</label>
                            <input 
                                type="email"
                                value={formData.email}
                                onChange={e => setFormData({...formData, email: e.target.value})}
                                placeholder="customer@domain.com"
                                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all font-bold placeholder:text-slate-300"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] pl-1">GST Identification (If B2B)</label>
                            <input 
                                type="text"
                                value={formData.gstNumber}
                                onChange={e => setFormData({...formData, gstNumber: e.target.value})}
                                placeholder="27XXXXX1234F1Z1"
                                className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all font-bold placeholder:text-slate-300 uppercase"
                            />
                        </div>
                    </div>
                </div>

                {/* Section: Segment & Credit */}
                <div className="bg-slate-900 border border-slate-800 rounded-[48px] p-10 shadow-2xl space-y-8 text-white">
                    <div className="flex items-center gap-3 pb-6 border-b border-slate-800">
                        <div className="size-10 bg-indigo-500/10 text-indigo-400 rounded-xl flex items-center justify-center">
                            <CreditCard size={20} />
                        </div>
                        <h3 className="text-lg font-black uppercase tracking-tight italic">Segment & Credit</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] pl-1">Customer Classification</label>
                            <div className="grid grid-cols-2 gap-3">
                                {Object.values(CustomerType).map((type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setFormData({...formData, type})}
                                        className={`px-4 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${formData.type === type ? 'bg-indigo-500 text-white shadow-xl shadow-indigo-500/20' : 'bg-slate-850 text-slate-400 border border-slate-800 hover:bg-slate-800'}`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-500 tracking-[0.2em] pl-1">Authorized Credit Limit</label>
                            <div className="relative group">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-xl italic">₹</span>
                                <input 
                                    type="number"
                                    value={formData.creditLimit}
                                    onChange={e => setFormData({...formData, creditLimit: Number(e.target.value)})}
                                    className="w-full pl-12 pr-6 py-5 bg-slate-850 border border-slate-800 rounded-[28px] focus:ring-8 focus:ring-indigo-500/5 focus:bg-slate-800 focus:border-indigo-400 outline-none transition-all font-black text-xl placeholder:text-slate-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Section: Logistics & Notes */}
                <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-sm space-y-8">
                    <div className="flex items-center gap-3 pb-6 border-b border-slate-50">
                        <div className="size-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                            <MapPin size={20} />
                        </div>
                        <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight italic">Logistics & Logistics</h3>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] pl-1">Physical Address</label>
                            <textarea 
                                rows={3}
                                value={formData.address}
                                onChange={e => setFormData({...formData, address: e.target.value})}
                                placeholder="Enter full postal address for deliveries..."
                                className="w-full px-6 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-8 focus:ring-amber-500/5 focus:bg-white focus:border-amber-400 outline-none transition-all font-bold placeholder:text-slate-300 resize-none"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] pl-1">Internal Relationship Notes</label>
                            <textarea 
                                rows={2}
                                value={formData.notes}
                                onChange={e => setFormData({...formData, notes: e.target.value})}
                                placeholder="VIP preferences, referral history, etc..."
                                className="w-full px-6 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-8 focus:ring-slate-500/5 focus:bg-white focus:border-slate-400 outline-none transition-all font-bold placeholder:text-slate-300 resize-none italic"
                            />
                        </div>
                    </div>
                </div>

                {/* Submit Action */}
                <div className="flex flex-col md:flex-row items-center gap-4">
                    <button
                        type="button"
                        onClick={() => router.back()}
                        className="w-full md:w-auto px-12 py-6 bg-white border border-slate-100 rounded-[32px] text-[10px] font-black uppercase tracking-[0.2em] transition-all hover:bg-slate-50"
                    >
                        Cancel
                    </button>
                    <button 
                        type="submit"
                        disabled={loading}
                        className="flex-1 w-full py-6 bg-teal-500 text-slate-900 rounded-[32px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-teal-400 active:scale-[0.98] transition-all shadow-2xl shadow-teal-500/20 text-lg group"
                    >
                        {loading ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={24} className="group-hover:scale-125 transition-transform" />}
                        {loading ? 'Finalizing CRM Entry...' : 'Authorize Onboarding'}
                    </button>
                </div>
            </form>
        </div>
    );
}
