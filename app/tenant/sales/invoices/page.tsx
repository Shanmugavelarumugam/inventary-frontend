'use client';

import React, { useState, useEffect } from 'react';
import { 
    Search, 
    Filter, 
    Download, 
    Eye, 
    RotateCcw, 
    CheckCircle2, 
    XCircle, 
    FileText,
    Loader2
} from 'lucide-react';
import SalesService, { Invoice, InvoiceStatus } from '@/lib/api/sales';
export default function InvoicesPage() {
    const [invoices, setInvoices] = useState<Invoice[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
    const [showReturnModal, setShowReturnModal] = useState(false);
    const [returnReason, setReturnReason] = useState('');
    const [processingReturn, setProcessingReturn] = useState(false);

    const fetchInvoices = async () => {
        setLoading(true);
        try {
            const data = await SalesService.getInvoices();
            setInvoices(data);
        } catch (error) {
            console.error('Failed to fetch invoices:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInvoices();
    }, []);

    const handleReturn = async () => {
        if (!selectedInvoice || !returnReason) return;
        setProcessingReturn(true);
        try {
            await SalesService.processReturn({
                invoiceId: selectedInvoice.id,
                reason: returnReason,
                refundAmount: selectedInvoice.totalAmount,
                items: selectedInvoice.items.map(item => ({
                    productId: item.productId,
                    quantity: item.quantity
                }))
            });
            setShowReturnModal(false);
            setReturnReason('');
            fetchInvoices();
        } catch (error) {
            console.error(error);
            alert('Failed to process return');
        } finally {
            setProcessingReturn(false);
        }
    };

    const filteredInvoices = invoices.filter(inv => 
        inv.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        inv.customer?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getStatusStyle = (status: InvoiceStatus) => {
        switch (status) {
            case InvoiceStatus.PAID: return 'bg-teal-50 text-teal-600 border-teal-100';
            case InvoiceStatus.VOID: return 'bg-rose-50 text-rose-600 border-rose-100';
            case InvoiceStatus.CANCELLED: return 'bg-slate-50 text-slate-400 border-slate-100';
            default: return 'bg-amber-50 text-amber-600 border-amber-100';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-6 rounded-[32px] border border-slate-200">
                <div className="relative flex-1 w-full group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={20} />
                    <input 
                        type="text"
                        placeholder="Search Invoice #, Customer..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all"
                    />
                </div>
                <div className="flex items-center gap-2 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-white border border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-600 hover:bg-slate-50 transition-all">
                        <Filter size={14} /> Filter
                    </button>
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                        <Download size={14} /> Export
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-[40px] border border-slate-200 overflow-hidden shadow-sm">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-50/50 border-b border-slate-100">
                            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Invoice #</th>
                            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Customer</th>
                            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Amount</th>
                            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Date</th>
                            <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50/50">
                        {loading ? (
                            Array(5).fill(0).map((_, i) => (
                                <tr key={i} className="animate-pulse">
                                    <td colSpan={6} className="px-8 py-10"><div className="h-6 bg-slate-50 rounded-full w-full"></div></td>
                                </tr>
                            ))
                        ) : filteredInvoices.map((inv) => (
                            <tr key={inv.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-8 py-6">
                                    <div className="flex items-center gap-3">
                                        <div className="size-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 transition-colors">
                                            <FileText size={18} />
                                        </div>
                                        <span className="font-black text-slate-900 uppercase tracking-tight">{inv.invoiceNumber}</span>
                                    </div>
                                </td>
                                <td className="px-8 py-6">
                                    <p className="font-black text-slate-900 uppercase text-xs">{inv.customer?.name || 'Walk-in'}</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase mt-1">{inv.customer?.phone || 'No Phone'}</p>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="font-black text-slate-900">₹{inv.totalAmount}</span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${getStatusStyle(inv.status)}`}>
                                        {inv.status}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                        {new Date(inv.createdAt).toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' })}
                                    </span>
                                </td>
                                <td className="px-8 py-6">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-3 text-slate-400 hover:text-teal-600 hover:bg-teal-50 rounded-xl transition-all" title="View Details">
                                            <Eye size={18} />
                                        </button>
                                        <button 
                                            onClick={() => { setSelectedInvoice(inv); setShowReturnModal(true); }}
                                            disabled={inv.status === InvoiceStatus.VOID}
                                            className="p-3 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all disabled:opacity-30" 
                                            title="Initiate Return"
                                        >
                                            <RotateCcw size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Return Modal */}
            {showReturnModal && selectedInvoice && (
                <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-[48px] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="bg-rose-600 p-10 text-white relative">
                            <button onClick={() => setShowReturnModal(false)} className="absolute top-8 right-8 p-2 hover:bg-white/20 rounded-full transition-all">
                                <XCircle size={24} />
                            </button>
                            <div className="size-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                                <RotateCcw size={32} />
                            </div>
                            <h3 className="text-3xl font-black tracking-tight uppercase leading-none">Process Return</h3>
                            <p className="text-rose-100 font-bold uppercase tracking-widest text-[10px] mt-2 italic opacity-80">Invoice #{selectedInvoice.invoiceNumber}</p>
                        </div>
                        
                        <div className="p-10 space-y-8">
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Reason for Return</label>
                                    <textarea 
                                        value={returnReason}
                                        onChange={(e) => setReturnReason(e.target.value)}
                                        placeholder="Wrong product, damaged, etc..."
                                        className="w-full p-6 bg-slate-50 border border-slate-100 rounded-3xl text-sm font-bold focus:ring-4 focus:ring-rose-500/5 focus:bg-white focus:border-rose-300 outline-none transition-all placeholder:text-slate-300 min-h-[120px] resize-none"
                                    />
                                </div>

                                <div className="p-6 bg-rose-50 rounded-[32px] border border-rose-100 flex items-center justify-between">
                                    <div>
                                        <p className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em] mb-1">Total Refund</p>
                                        <p className="text-3xl font-black text-rose-600 tracking-tighter">₹{selectedInvoice.totalAmount}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[10px] font-black text-rose-400 uppercase tracking-[0.2em] mb-1">Items</p>
                                        <p className="text-sm font-black text-rose-600 tracking-tight">{selectedInvoice.items.length} units restored</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button 
                                    onClick={() => setShowReturnModal(false)} 
                                    className="flex-1 py-5 bg-slate-100 text-slate-400 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-all"
                                >
                                    Cancel
                                </button>
                                <button 
                                    onClick={handleReturn}
                                    disabled={processingReturn || !returnReason}
                                    className="flex-1 py-5 bg-rose-600 text-white rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-rose-700 transition-all shadow-xl shadow-rose-200 disabled:opacity-50"
                                >
                                    {processingReturn ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={16} />}
                                    {processingReturn ? 'Processing...' : 'Confirm Refund'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
