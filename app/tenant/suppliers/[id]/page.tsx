'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
    ArrowLeft, 
    History, 
    Plus,
    Loader2,
    TrendingUp,
    FileText,
    Calendar,
    Clock,
    DollarSign,
    MoreVertical,
    Building2,
    Package,
    ShieldCheck,
    X,
    Phone,
    Mail,
    MapPin
} from 'lucide-react';
import SuppliersService, { Supplier, SupplierLedger } from '@/lib/api/suppliers';

export default function SupplierDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [supplier, setSupplier] = useState<Supplier | null>(null);
    const [ledger, setLedger] = useState<SupplierLedger[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Payment Settlement Modal
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentRef, setPaymentRef] = useState('');
    const [submittingPayment, setSubmittingPayment] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [suppData, ledgerData] = await Promise.all([
                SuppliersService.getSupplier(id as string),
                SuppliersService.getLedger(id as string)
            ]);
            setSupplier(suppData);
            setLedger(ledgerData);
        } catch (err) {
            console.error(err);
            setError('Failed to load vendor relationship data.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleRecordPayment = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmittingPayment(true);
        try {
            await SuppliersService.recordPayment(id as string, {
                amount: Number(paymentAmount),
                reference: paymentRef,
                notes: 'Manual vendor settlement'
            });
            setIsPaymentModalOpen(false);
            setPaymentAmount('');
            setPaymentRef('');
            fetchData();
        } catch {
            alert('Failed to record settlement.');
        } finally {
            setSubmittingPayment(false);
        }
    };

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-rose-600" size={48} />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em] italic">Accessing Relationship Database...</p>
        </div>
    );

    if (error) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-rose-500">
            <p className="font-black uppercase tracking-widest italic">{error}</p>
            <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest border-b-2 border-rose-500 italic">Go Back</button>
        </div>
    );

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <button onClick={() => router.back()} className="p-4 bg-white border border-slate-100 rounded-3xl hover:bg-slate-50 transition-all shadow-sm">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase italic leading-none">{supplier?.name}</h1>
                        <div className="flex items-center gap-3 mt-3">
                            <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-rose-100 italic">
                                {supplier?.type} Partner
                            </span>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{supplier?.gstNumber || 'TAX UNREGISTERED'}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setIsPaymentModalOpen(true)}
                        className="px-8 py-5 bg-slate-900 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl flex items-center gap-3 group italic"
                    >
                        <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                        Record Settlement
                    </button>
                    <button className="p-5 bg-white border border-slate-100 text-slate-300 rounded-[28px] hover:text-slate-900 transition-all shadow-sm">
                        <MoreVertical size={20} />
                    </button>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left Side: Profile & Finance */}
                <div className="space-y-8">
                    {/* Identity Card */}
                    <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-2xl space-y-10">
                        <div className="size-24 bg-slate-50 rounded-[32px] flex items-center justify-center text-slate-200 mx-auto border border-slate-100">
                            <Building2 size={48} />
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Direct Contact</p>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-[24px] border border-slate-100/50">
                                        <Phone size={18} className="text-rose-600" />
                                        <span className="font-black text-slate-900 tracking-tight">{supplier?.phone || '—'}</span>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-[24px] border border-slate-100/50">
                                        <Mail size={18} className="text-indigo-600" />
                                        <span className="font-black text-slate-900 tracking-tight truncate">{supplier?.email || '—'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Logistics Address</p>
                                <div className="flex items-start gap-4 bg-slate-50 p-5 rounded-[24px] border border-slate-100/50 italic font-bold text-slate-500 text-sm">
                                    <MapPin size={18} className="text-rose-600 mt-0.5 shrink-0" />
                                    {supplier?.address || 'No office address registered'}
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-50 grid grid-cols-2 gap-4">
                            <div className="text-center">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Payments Terms</p>
                                <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{supplier?.paymentTerms || 'NET 0'}</p>
                            </div>
                            <div className="text-center border-l border-slate-50">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Relationship</p>
                                <div className="flex items-center justify-center gap-1 text-[9px] font-black text-emerald-500 uppercase tracking-widest animate-pulse">
                                    <ShieldCheck size={12} /> VERIFIED
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payable Widget */}
                    <div className="bg-rose-600 rounded-[48px] p-10 shadow-2xl text-white space-y-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-8 text-white/5 group-hover:scale-125 transition-transform duration-700">
                            <DollarSign size={100} />
                        </div>
                        <div className="space-y-1 relative z-10">
                            <p className="text-[10px] font-black text-rose-200 uppercase tracking-widest italic leading-none">Net Payable Balance</p>
                            <h2 className="text-5xl font-black tracking-tighter italic">₹{supplier?.currentBalance}</h2>
                        </div>
                        <div className="pt-8 border-t border-white/10 relative z-10">
                            <p className="text-[10px] font-black text-rose-200 uppercase tracking-widest italic mb-2">Internal Context</p>
                            <p className="text-sm font-bold opacity-80 italic italic leading-relaxed">
                                {supplier?.notes || 'Standard procurement relationship initiated.'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Side: Ledger Timeline */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white border border-slate-100 rounded-[48px] shadow-sm flex flex-col">
                        <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="size-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                                    <History size={20} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Financial Relationship Ledger</h3>
                            </div>
                            <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b-2 border-transparent hover:border-rose-500 hover:text-rose-600 transition-all italic">
                                <FileText size={16} /> DOWNLOAD STATEMENT
                            </button>
                        </div>

                        <div className="p-10 space-y-8">
                            {ledger.length === 0 ? (
                                <div className="py-20 text-center space-y-4">
                                    <Package size={60} className="text-slate-100 mx-auto" />
                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] italic">No transaction history found</p>
                                </div>
                            ) : ledger.map((entry, idx) => {
                                const isInvoice = entry.type === 'PURCHASE_INVOICE';
                                const isPayment = entry.type === 'PAYMENT';
                                const isReturn = entry.type === 'RETURN';
                                
                                return (
                                    <div key={entry.id} className="relative flex gap-8 group">
                                        {/* Timeline Connector */}
                                        {idx !== ledger.length - 1 && (
                                            <div className="absolute left-[31px] top-12 bottom-0 w-1 bg-slate-50 group-hover:bg-rose-50 transition-colors"></div>
                                        )}
                                        
                                        <div className={`size-16 shrink-0 rounded-[24px] flex items-center justify-center relative z-10 border transition-all ${
                                            isInvoice ? 'bg-rose-50 text-rose-600 border-rose-100 group-hover:scale-110 shadow-lg shadow-rose-500/10' :
                                            isPayment ? 'bg-slate-900 text-white border-slate-800 group-hover:scale-110 shadow-lg shadow-slate-900/10' :
                                            'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:scale-110'
                                        }`}>
                                            {isInvoice && <FileText size={24} />}
                                            {isPayment && <DollarSign size={24} />}
                                            {isReturn && <TrendingUp size={24} />}
                                        </div>

                                        <div className="flex-1 pb-10 border-b border-slate-50 group-last:border-none">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                                <div>
                                                    <h4 className="text-lg font-black text-slate-900 group-hover:text-rose-600 transition-colors tracking-tight italic uppercase leading-none mb-2 italic">
                                                        {entry.type.replace('_', ' ')} {entry.referenceNumber && `#${entry.referenceNumber}`}
                                                    </h4>
                                                    <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                                                        <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(entry.createdAt).toLocaleDateString()}</span>
                                                        <span className="flex items-center gap-1"><Clock size={12} /> {new Date(entry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className={`text-2xl font-black tracking-tighter italic ${isPayment || isReturn ? 'text-emerald-600' : 'text-slate-900'}`}>
                                                        {isPayment || isReturn ? '−' : '+'} ₹{Math.abs(entry.amount)}
                                                    </p>
                                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest italic mt-1">Running Balance: ₹{entry.balanceAfter}</p>
                                                </div>
                                            </div>
                                            <p className="text-slate-500 font-bold italic text-sm bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                                                {entry.notes || 'Automated vendor transaction processing finalized.'}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Record Settlement Modal */}
            {isPaymentModalOpen && (
                <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-3xl z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-[60px] w-full max-w-lg shadow-2xl p-12 space-y-10 animate-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-3xl font-black text-slate-900 tracking-tight italic uppercase italic leading-none">Vendor Clearance</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-3 italic">Settling accounts for {supplier?.name}</p>
                            </div>
                            <button onClick={() => setIsPaymentModalOpen(false)} className="p-4 bg-slate-50 rounded-full text-slate-400 hover:text-slate-900 transition-all font-bold">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleRecordPayment} className="space-y-10">
                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic leading-none">Settlement Amount</label>
                                <div className="relative group">
                                    <span className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-300 font-black text-4xl italic">₹</span>
                                    <input 
                                        type="number"
                                        required
                                        autoFocus
                                        value={paymentAmount}
                                        onChange={e => setPaymentAmount(e.target.value)}
                                        placeholder="0.00"
                                        className="w-full pl-16 pr-8 py-10 bg-slate-50 border border-slate-100 rounded-[40px] focus:ring-12 focus:ring-rose-500/5 focus:bg-white focus:border-rose-600 outline-none transition-all font-black text-6xl tracking-tighter italic"
                                    />
                                </div>
                            </div>

                            <div className="space-y-4">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic leading-none">Reference / Payment Mode</label>
                                <input 
                                    type="text"
                                    value={paymentRef}
                                    onChange={e => setPaymentRef(e.target.value)}
                                    placeholder="e.g. Bank Ref, Cash, Cheque #"
                                    className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-8 focus:ring-rose-500/5 focus:bg-white focus:border-rose-600 outline-none transition-all font-black uppercase text-sm tracking-widest placeholder:text-slate-200 shadow-inner italic"
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={submittingPayment || !paymentAmount}
                                className="w-full py-8 bg-rose-600 text-white rounded-[40px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-rose-500 transition-all shadow-2xl shadow-rose-500/20 active:scale-95 group italic"
                            >
                                {submittingPayment ? <Loader2 className="animate-spin" /> : <ShieldCheck size={28} className="group-hover:scale-120 transition-transform" />}
                                {submittingPayment ? 'Settling Master...' : 'Authorize Settlement'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
