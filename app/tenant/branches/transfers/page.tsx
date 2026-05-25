'use client';

import React, { useState, useEffect } from 'react';
import { 
    RefreshCw, 
    Plus, 
    Truck, 
    CheckCircle2, 
    X, 
    Loader2,
    ArrowRight,
    MapPin,
    Package,
    History,
    MoreVertical,
    Search
} from 'lucide-react';
import TransfersService, { StockTransfer, StockTransferStatus } from '@/lib/api/transfers';
import BranchesService, { Branch } from '@/lib/api/branches';
import InventoryService, { Product } from '@/lib/api/inventory';
export default function StockTransfersPage() {
    const [transfers, setTransfers] = useState<StockTransfer[]>([]);
    const [branches, setBranches] = useState<Branch[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        fromBranchId: '',
        toBranchId: '',
        items: [{ productId: '', quantity: 1 }],
        notes: ''
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const [transferList, branchList, productResponse] = await Promise.all([
                TransfersService.getTransfers(),
                BranchesService.getBranches(),
                InventoryService.getProducts()
            ]);
            setTransfers(transferList);
            setBranches(branchList);
            setProducts(productResponse.items);
        } catch (error) {
            console.error('Failed to load logistics data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await TransfersService.initiateTransfer(formData);
            setIsModalOpen(false);
            setFormData({ fromBranchId: '', toBranchId: '', items: [{ productId: '', quantity: 1 }], notes: '' });
            fetchData();
        } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } };
            alert(err.response?.data?.message || 'Failed to initiate transfer. Check branch stock levels.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleAction = async (id: string, action: 'dispatch' | 'receive' | 'cancel') => {
        try {
            if (action === 'dispatch') await TransfersService.dispatchTransfer(id);
            if (action === 'receive') await TransfersService.receiveTransfer(id);
            if (action === 'cancel') await TransfersService.cancelTransfer(id);
            fetchData();
        } catch (error: unknown) {
            const err = error as { response?: { data?: { message?: string } } };
            alert(err.response?.data?.message || `Logistics error: ${action.toUpperCase()} failed.`);
        }
    };

    const getStatusColor = (status: StockTransferStatus) => {
        switch (status) {
            case StockTransferStatus.PENDING: return 'bg-amber-50 text-amber-600 border-amber-100';
            case StockTransferStatus.IN_TRANSIT: return 'bg-indigo-50 text-indigo-600 border-indigo-100';
            case StockTransferStatus.RECEIVED: return 'bg-emerald-50 text-emerald-600 border-emerald-100 italic';
            case StockTransferStatus.CANCELLED: return 'bg-slate-50 text-slate-400 border-slate-100';
            default: return 'bg-slate-50 text-slate-500';
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-20">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex-1 max-w-lg group relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={24} />
                    <input
                        type="text"
                        placeholder="Search logistics history by branch or ID..."
                        className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[24px] text-base font-bold focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300 shadow-inner italic"
                    />
                </div>
                
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 px-10 py-5 bg-indigo-600 text-white rounded-[28px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-3xl shadow-indigo-500/20 group italic"
                >
                    <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
                    Initiate Stock Movement
                </button>
            </div>

            {/* Transfers List */}
            <div className="bg-white border border-slate-100 rounded-[48px] shadow-sm overflow-hidden flex flex-col min-h-[600px]">
                <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="size-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                            <History size={20} />
                        </div>
                        <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight italic">Inter-Branch Movement History</h3>
                    </div>
                </div>

                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-40 gap-4">
                        <Loader2 className="animate-spin text-indigo-600" size={48} />
                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em] italic">Accessing Logistics Ledger...</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Logistics Route</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Load Content</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Status</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic text-right">Operational Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {transfers.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="py-40 text-center font-black text-slate-200 uppercase tracking-[0.4em]">No movements recorded</td>
                                    </tr>
                                ) : transfers.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50/80 transition-colors group">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-6">
                                                <div className="flex flex-col items-center gap-1">
                                                    <span className="text-[9px] font-black uppercase text-indigo-600 italic bg-indigo-50 px-2 py-0.5 rounded-md">FROM</span>
                                                    <div className="size-10 bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-black italic border border-slate-200">{t.fromBranch?.name.charAt(0)}</div>
                                                </div>
                                                <ArrowRight size={20} className="text-slate-300 animate-pulse" />
                                                <div className="flex flex-col items-center gap-1">
                                                    <span className="text-[9px] font-black uppercase text-rose-600 italic bg-rose-50 px-2 py-0.5 rounded-md">TO</span>
                                                    <div className="size-10 bg-slate-900 rounded-xl flex items-center justify-center text-white font-black italic">{t.toBranch?.name.charAt(0)}</div>
                                                </div>
                                                <div className="ml-2">
                                                    <p className="text-sm font-black text-slate-900 uppercase italic tracking-tight">{t.fromBranch?.name} → {t.toBranch?.name}</p>
                                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1 italic">{new Date(t.createdAt).toLocaleDateString()} • {new Date(t.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex flex-col gap-1">
                                                {t.items.map((item, idx) => (
                                                    <p key={idx} className="text-xs font-black text-slate-700 italic flex items-center gap-2">
                                                        <Package size={12} className="text-slate-300" />
                                                        {item.product?.name} <span className="text-indigo-600">×{item.quantity}</span>
                                                    </p>
                                                ))}
                                                {t.items.length > 2 && <p className="text-[8px] font-black text-slate-400 uppercase italic">+{t.items.length - 2} More Items</p>}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border inline-flex items-center gap-2 ${getStatusColor(t.status)}`}>
                                                <div className="size-1.5 rounded-full bg-current animate-pulse"></div>
                                                {t.status.replace('_', ' ')}
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                {t.status === StockTransferStatus.PENDING && (
                                                    <button 
                                                        onClick={() => handleAction(t.id, 'dispatch')}
                                                        className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center gap-2 italic"
                                                    >
                                                        <Truck size={14} /> Dispatch Load
                                                    </button>
                                                )}
                                                {t.status === StockTransferStatus.IN_TRANSIT && (
                                                    <button 
                                                        onClick={() => handleAction(t.id, 'receive')}
                                                        className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all flex items-center gap-2 italic"
                                                    >
                                                        <CheckCircle2 size={14} /> Confirm Receipt
                                                    </button>
                                                )}
                                                <button className="p-2.5 text-slate-300 hover:text-slate-900 transition-colors">
                                                    <MoreVertical size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal: New Transfer */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-3xl z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-[60px] w-full max-w-4xl shadow-2xl p-12 space-y-10 animate-in zoom-in-95 duration-500 overflow-y-auto max-h-[90vh]">
                        <div className="flex items-center justify-between pb-8 border-b border-slate-50">
                            <div>
                                <h3 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase italic italic leading-none">Inter-Branch Movement</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-4 italic leading-none">Balanced Stockholm distribution authorization</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-5 bg-slate-50 rounded-full text-slate-400 hover:text-slate-900 transition-all">
                                <X size={28} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-12">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Source Location (From)</label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-rose-500 group-focus-within:scale-110 transition-transform">
                                            <MapPin size={24} />
                                        </div>
                                        <select 
                                            required
                                            value={formData.fromBranchId}
                                            onChange={e => setFormData({...formData, fromBranchId: e.target.value})}
                                            className="w-full pl-16 pr-8 py-8 bg-slate-50 border border-slate-100 rounded-[40px] focus:ring-12 focus:ring-indigo-500/5 focus:bg-white focus:border-indigo-600 outline-none transition-all font-black uppercase text-sm tracking-widest text-slate-900 shadow-inner appearance-none italic"
                                        >
                                            <option value="">Select Origin Branch</option>
                                            {branches.map(b => <option key={b.id} value={b.id}>{b.name} ({b.code})</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Destination Location (To)</label>
                                    <div className="relative group">
                                        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-indigo-600 group-focus-within:scale-110 transition-transform">
                                            <MapPin size={24} />
                                        </div>
                                        <select 
                                            required
                                            value={formData.toBranchId}
                                            onChange={e => setFormData({...formData, toBranchId: e.target.value})}
                                            className="w-full pl-16 pr-8 py-8 bg-slate-50 border border-slate-100 rounded-[40px] focus:ring-12 focus:ring-indigo-500/5 focus:bg-white focus:border-indigo-600 outline-none transition-all font-black uppercase text-sm tracking-widest text-slate-900 shadow-inner appearance-none italic"
                                        >
                                            <option value="">Select Target Branch</option>
                                            {branches.map(b => <option key={b.id} value={b.id}>{b.name} ({b.code})</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1 italic">Movement Inventory Items</label>
                                <div className="space-y-4">
                                    {formData.items.map((item, idx) => (
                                        <div key={idx} className="grid grid-cols-1 md:grid-cols-7 gap-4 items-end bg-slate-50/50 p-6 rounded-[32px] border border-slate-100 border-dashed animate-in slide-in-from-right-4 duration-300">
                                            <div className="md:col-span-4 space-y-2">
                                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest pl-4 italic">Product to Transfer</p>
                                                <select 
                                                    required
                                                    value={item.productId}
                                                    onChange={e => {
                                                        const newItems = [...formData.items];
                                                        newItems[idx].productId = e.target.value;
                                                        setFormData({...formData, items: newItems});
                                                    }}
                                                    className="w-full px-8 py-5 bg-white border border-slate-100 rounded-2xl focus:border-indigo-500 outline-none font-black text-sm uppercase tracking-widest italic"
                                                >
                                                    <option value="">Select Item...</option>
                                                    {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                                </select>
                                            </div>
                                            <div className="md:col-span-2 space-y-2">
                                                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest pl-4 italic">Quantity</p>
                                                <input 
                                                    type="number"
                                                    required
                                                    min="1"
                                                    value={item.quantity}
                                                    onChange={e => {
                                                        const newItems = [...formData.items];
                                                        newItems[idx].quantity = Number(e.target.value);
                                                        setFormData({...formData, items: newItems});
                                                    }}
                                                    className="w-full px-8 py-5 bg-white border border-slate-100 rounded-2xl focus:border-indigo-500 outline-none font-black text-xl italic tracking-tighter"
                                                />
                                            </div>
                                            <button 
                                                type="button"
                                                onClick={() => {
                                                    const newItems = formData.items.filter((_, i) => i !== idx);
                                                    setFormData({...formData, items: newItems});
                                                }}
                                                className="p-5 text-rose-300 hover:text-rose-600 hover:bg-rose-50 rounded-2xl transition-all"
                                            >
                                                <X size={24} />
                                            </button>
                                        </div>
                                    ))}
                                    <button 
                                        type="button"
                                        onClick={() => setFormData({...formData, items: [...formData.items, { productId: '', quantity: 1 }]})}
                                        className="w-full py-6 border-4 border-slate-50 border-dashed rounded-[32px] text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] hover:bg-slate-50 hover:text-slate-400 transition-all italic"
                                    >
                                        + Add Additional SKU to Movement
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center gap-8 pt-8">
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="w-full md:w-auto px-16 py-8 bg-white border border-slate-100 rounded-[40px] text-[11px] font-black uppercase tracking-[0.4em] italic"
                                >
                                    Abort
                                </button>
                                <button 
                                    type="submit"
                                    disabled={submitting || !formData.fromBranchId || !formData.toBranchId}
                                    className="flex-1 w-full py-8 bg-slate-900 text-white rounded-[40px] font-black uppercase tracking-[0.4em] flex items-center justify-center gap-4 hover:bg-indigo-600 transition-all shadow-3xl shadow-slate-200 group active:scale-95 italic"
                                >
                                    {submitting ? <Loader2 className="animate-spin" /> : <RefreshCw size={28} className="group-hover:rotate-180 transition-transform duration-700" />}
                                    {submitting ? 'Registering Logistics...' : 'Authorize Global Movement'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
