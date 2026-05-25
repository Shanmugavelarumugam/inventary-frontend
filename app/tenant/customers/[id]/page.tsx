'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
    ArrowLeft, 
    User, 
    Mail, 
    Phone, 
    MapPin, 
    History, 
    Plus,
    Loader2,
    CheckCircle2,
    FileText,
    Calendar,
    Clock,
    DollarSign,
    TrendingUp,
    MoreVertical,
    X
} from 'lucide-react';
import CustomersService, { Customer, CustomerLedger } from '@/lib/api/customers';

export default function CustomerDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const [customer, setCustomer] = useState<Customer | null>(null);
    const [ledger, setLedger] = useState<CustomerLedger[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Payment Modal State
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [paymentAmount, setPaymentAmount] = useState('');
    const [paymentRef, setPaymentRef] = useState('');
    const [submittingPayment, setSubmittingPayment] = useState(false);

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [custData, ledgerData] = await Promise.all([
                CustomersService.getCustomer(id as string),
                CustomersService.getLedger(id as string)
            ]);
            setCustomer(custData);
            setLedger(ledgerData);
        } catch {
            setError('Failed to load customer relationship data.');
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
            await CustomersService.recordPayment(id as string, {
                amount: Number(paymentAmount),
                reference: paymentRef,
                notes: 'Manual payment collection'
            });
            setIsPaymentModalOpen(false);
            setPaymentAmount('');
            setPaymentRef('');
            fetchData();
        } catch (err) {
            console.error(err);
            alert('Failed to record payment.');
        } finally {
            setSubmittingPayment(false);
        }
    };

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-teal-600" size={48} />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em]">Decrypting Ledger...</p>
        </div>
    );

    if (error) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4 text-rose-500">
            <p className="font-black uppercase tracking-widest">{error}</p>
            <button onClick={() => router.back()} className="text-[10px] font-black uppercase tracking-widest border-b-2 border-rose-500">Go Back</button>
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
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase">{customer?.name}</h1>
                        <div className="flex items-center gap-3 mt-2">
                            <span className="px-3 py-1 bg-teal-50 text-teal-600 rounded-full text-[9px] font-black uppercase tracking-widest border border-teal-100 italic">
                                {customer?.type}
                            </span>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{customer?.id}</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setIsPaymentModalOpen(true)}
                        className="px-8 py-5 bg-teal-500 text-slate-900 rounded-[28px] text-[10px] font-black uppercase tracking-widest hover:bg-teal-400 transition-all shadow-2xl shadow-teal-500/20 flex items-center gap-3 group"
                    >
                        <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                        Collect Payment
                    </button>
                    <button className="p-5 bg-slate-900 text-white rounded-[28px] hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                        <MoreVertical size={20} />
                    </button>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Left: Identity & Contact Card */}
                <div className="space-y-8">
                    <div className="bg-white border border-slate-100 rounded-[48px] p-10 shadow-2xl space-y-10">
                        <div className="size-24 bg-slate-50 rounded-[32px] flex items-center justify-center text-slate-300 mx-auto border border-slate-100">
                            <User size={48} />
                        </div>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Communication</p>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-[24px] border border-slate-100/50">
                                        <Phone size={18} className="text-teal-600" />
                                        <span className="font-black text-slate-900 tracking-tight">{customer?.phone || '—'}</span>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50 p-5 rounded-[24px] border border-slate-100/50">
                                        <Mail size={18} className="text-indigo-600" />
                                        <span className="font-black text-slate-900 tracking-tight">{customer?.email || '—'}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Logistics Address</p>
                                <div className="flex items-start gap-4 bg-slate-50 p-5 rounded-[24px] border border-slate-100/50 italic font-bold text-slate-500 text-sm">
                                    <MapPin size={18} className="text-rose-600 mt-0.5 shrink-0" />
                                    {customer?.address || 'No physical address registered'}
                                </div>
                            </div>
                        </div>

                        <div className="pt-8 border-t border-slate-50 grid grid-cols-2 gap-4">
                            <div className="text-center">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Loyalty Balance</p>
                                <p className="text-2xl font-black text-amber-500 tracking-tighter">{customer?.loyaltyPoints} PTS</p>
                            </div>
                            <div className="text-center border-l border-slate-50">
                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">GST Record</p>
                                <p className="text-sm font-black text-slate-900 uppercase tracking-tight">{customer?.gstNumber || 'UNREGISTERED'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats Sidebar */}
                    <div className="bg-slate-900 rounded-[48px] p-10 shadow-2xl text-white space-y-8">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">Outstanding Receivable</p>
                            <h2 className="text-5xl font-black text-rose-400 tracking-tighter italic">₹{customer?.currentBalance}</h2>
                        </div>
                        <div className="pt-8 border-t border-white/5 space-y-4">
                            <div className="flex justify-between items-center text-[10px] font-black text-slate-500 uppercase tracking-widest italic">
                                <span>Credit Exposure Limit</span>
                                <span className="text-white">₹{customer?.creditLimit}</span>
                            </div>
                            <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                <div 
                                    className="h-full bg-rose-500 transition-all duration-1000" 
                                    style={{ width: `${Math.min(100, (Number(customer?.currentBalance) / Number(customer?.creditLimit)) * 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Relationship Ledger Timeline */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-white border border-slate-100 rounded-[48px] shadow-sm flex flex-col">
                        <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="size-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                    <History size={20} />
                                </div>
                                <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Relationship Ledger</h3>
                            </div>
                            <button className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b-2 border-transparent hover:border-teal-500 hover:text-teal-600 transition-all">
                                <FileText size={16} /> Export Ledger STATEMENT
                            </button>
                        </div>

                        <div className="p-10 space-y-8">
                            {ledger.length === 0 ? (
                                <div className="py-20 text-center space-y-4">
                                    <History size={60} className="text-slate-100 mx-auto" />
                                    <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em]">No transaction history recorded</p>
                                </div>
                            ) : ledger.map((entry, idx) => {
                                const isInvoice = entry.type === 'INVOICE';
                                const isPayment = entry.type === 'PAYMENT';
                                const isReturn = entry.type === 'RETURN';
                                
                                return (
                                    <div key={entry.id} className="relative flex gap-8 group">
                                        {/* Timeline Connector */}
                                        {idx !== ledger.length - 1 && (
                                            <div className="absolute left-[31px] top-12 bottom-0 w-1 bg-slate-50 group-hover:bg-indigo-50 transition-colors"></div>
                                        )}
                                        
                                        <div className={`size-16 shrink-0 rounded-[24px] flex items-center justify-center relative z-10 border transition-all ${
                                            isInvoice ? 'bg-indigo-50 text-indigo-600 border-indigo-100 group-hover:scale-110' :
                                            isPayment ? 'bg-teal-50 text-teal-600 border-teal-100 group-hover:scale-110' :
                                            'bg-rose-50 text-rose-600 border-rose-100 group-hover:scale-110'
                                        }`}>
                                            {isInvoice && <FileText size={24} />}
                                            {isPayment && <DollarSign size={24} />}
                                            {isReturn && <TrendingUp size={24} />}
                                        </div>

                                        <div className="flex-1 pb-10 border-b border-slate-50 group-last:border-none">
                                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                                <div>
                                                    <h4 className="text-lg font-black text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight italic uppercase leading-none mb-2">
                                                        {entry.type} {entry.referenceNumber && `#${entry.referenceNumber}`}
                                                    </h4>
                                                    <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                                                        <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(entry.createdAt).toLocaleDateString()}</span>
                                                        <span className="flex items-center gap-1"><Clock size={12} /> {new Date(entry.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className={`text-2xl font-black tracking-tighter ${isPayment || isReturn ? 'text-teal-600' : 'text-rose-600 italic'}`}>
                                                        {isPayment || isReturn ? '−' : '+'} ₹{Math.abs(entry.amount)}
                                                    </p>
                                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest italic mt-1">Running Bal: ₹{entry.balanceAfter}</p>
                                                </div>
                                            </div>
                                            <p className="text-slate-500 font-bold italic text-sm bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                                                {entry.notes || 'Automated ledger entry process finalized.'}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>

            {/* Record Payment Modal */}
            {isPaymentModalOpen && (
                <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xl z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-[60px] w-full max-w-lg shadow-2xl p-12 space-y-10 animate-in zoom-in-95 duration-300">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-3xl font-black text-slate-900 tracking-tight italic uppercase leading-none">Collect Credit Payment</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-2 italic">Settling receivable for {customer?.name}</p>
                            </div>
                            <button onClick={() => setIsPaymentModalOpen(false)} className="p-4 bg-slate-50 rounded-full text-slate-400 hover:text-slate-900 transition-all font-bold">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleRecordPayment} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Collection Amount</label>
                                <div className="relative group">
                                    <span className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 font-black text-3xl italic">₹</span>
                                    <input 
                                        type="number"
                                        required
                                        autoFocus
                                        value={paymentAmount}
                                        onChange={e => setPaymentAmount(e.target.value)}
                                        placeholder="0.00"
                                        className="w-full pl-16 pr-8 py-8 bg-slate-50 border border-slate-100 rounded-[40px] focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all font-black text-5xl tracking-tighter"
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] pl-1 italic">Payment Reference / Mode</label>
                                <input 
                                    type="text"
                                    value={paymentRef}
                                    onChange={e => setPaymentRef(e.target.value)}
                                    placeholder="e.g. Bank Transfer Ref, Cash, etc."
                                    className="w-full px-8 py-6 bg-slate-50 border border-slate-100 rounded-[32px] focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all font-black uppercase text-sm tracking-widest placeholder:text-slate-300 shadow-inner"
                                />
                            </div>

                            <button 
                                type="submit" 
                                disabled={submittingPayment || !paymentAmount}
                                className="w-full py-8 bg-slate-900 text-white rounded-[40px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 group active:scale-95"
                            >
                                {submittingPayment ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={28} className="group-hover:scale-120 transition-transform" />}
                                {submittingPayment ? 'Settling...' : 'Authorize Settle'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
