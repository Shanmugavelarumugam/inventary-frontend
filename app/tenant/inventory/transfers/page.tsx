'use client';

import React, { useState, useEffect } from 'react';
import { 
    Search, 
    Truck, 
    ArrowRight, 
    Package, 
    CheckCircle2,
    X,
    Plus,
    Loader2,
    FileText,
    Boxes,
    Building2,
    AlertCircle
} from 'lucide-react';
import BranchesService, { Branch } from '@/lib/api/branches';
import TransfersService, { StockTransfer, StockTransferStatus } from '@/lib/api/transfers';
import InventoryService, { Product } from '@/lib/api/inventory';
export default function StockTransfersPage() {
    const [transfers, setTransfers] = useState<StockTransfer[]>([]);
    const [branches, setBranches] = useState<Branch[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        fromBranchId: '',
        toBranchId: '',
        notes: '',
        items: [{ productId: '', quantity: '1' }]
    });

    const fetchData = async () => {
        setLoading(true);
        try {
            const [transData, branchData, prodData] = await Promise.all([
                TransfersService.getTransfers(),
                BranchesService.getBranches(),
                InventoryService.getProducts()
            ]);
            setTransfers(transData);
            setBranches(branchData);
            setProducts(prodData.items);
        } catch (error) {
            console.error('Failed to fetch logistics data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const addItem = () => {
        setFormData({ ...formData, items: [...formData.items, { productId: '', quantity: '1' }] });
    };

    const removeItem = (index: number) => {
        const newItems = [...formData.items];
        newItems.splice(index, 1);
        setFormData({ ...formData, items: newItems });
    };

    const updateItem = (index: number, field: string, value: string) => {
        const newItems = [...formData.items] as Array<Record<string, string>>;
        newItems[index][field] = value;
        setFormData({ ...formData, items: newItems as Array<{ productId: string; quantity: string }> });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.fromBranchId === formData.toBranchId) {
            alert('Source and destination cannot be the same');
            return;
        }
        setSubmitting(true);
        try {
            await TransfersService.initiateTransfer({
                ...formData,
                items: formData.items.map(item => ({
                    ...item,
                    quantity: parseFloat(item.quantity) || 0
                }))
            });
            setIsModalOpen(false);
            setFormData({ fromBranchId: '', toBranchId: '', notes: '', items: [{ productId: '', quantity: '1' }] });
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to process transfer');
        } finally {
            setSubmitting(false);
        }
    };

    const handleReceive = async (id: string) => {
        if (!confirm('Confirm receiving these items to your branch inventory?')) return;
        try {
            await TransfersService.receiveTransfer(id);
            fetchData();
        } catch {
            alert('Failed to update inventory status');
        }
    };

    const filteredTransfers = transfers.filter(t => 
        t.fromBranch?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.toBranch?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.id.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight mb-2 uppercase">Stock Transfers</h1>
                    <p className="text-slate-500 font-medium flex items-center gap-2">
                        <Truck size={16} className="text-teal-600" />
                        Manage inter-branch inventory logistics and stock movements.
                    </p>
                </div>
                <button 
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-[24px] font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 group"
                >
                    <Boxes size={20} className="group-hover:scale-110 transition-transform" />
                    New Shipment
                </button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'In Transit', value: transfers.filter(t => t.status === StockTransferStatus.IN_TRANSIT).length, icon: <Truck />, color: 'blue' },
                    { label: 'Received', value: transfers.filter(t => t.status === StockTransferStatus.RECEIVED).length, icon: <CheckCircle2 />, color: 'emerald' },
                    { label: 'Active Branches', value: branches.length, icon: <Building2 />, color: 'teal' },
                    { label: 'Total Volume', value: transfers.reduce((acc: number, t) => acc + t.items.reduce((sum: number, i) => sum + Number(i.quantity), 0), 0), icon: <Package />, color: 'slate' }
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm group hover:scale-[1.02] transition-all duration-300">
                        <div className="flex items-center gap-4">
                            <div className={`p-4 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl`}>
                                {stat.icon}
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</p>
                                <h4 className="text-xl font-black text-slate-900">{loading ? '...' : stat.value}</h4>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* List Area */}
            <div className="bg-white border border-slate-200 rounded-[48px] shadow-sm overflow-hidden min-h-[600px] flex flex-col">
                <div className="p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/20">
                    <div className="flex-1 relative group max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={20} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Search transfers by ID or branch..."
                            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-3xl text-sm font-bold focus:ring-4 focus:ring-teal-500/5 focus:border-teal-600 outline-none transition-all placeholder:text-slate-300 shadow-sm"
                        />
                    </div>
                </div>

                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center py-40 gap-4">
                        <Loader2 className="animate-spin text-teal-600" size={40} />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.4em]">Tracking Cargo Fleet...</p>
                    </div>
                ) : (
                    <div className="flex-1">
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">Transfer Details</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b text-center">Route</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b">Volume</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b text-center">Status</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {filteredTransfers.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="py-20 text-center font-black text-slate-300 uppercase tracking-[0.4em]">No active transfers</td>
                                    </tr>
                                ) : filteredTransfers.map((t) => (
                                    <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="size-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 border border-slate-100 group-hover:bg-teal-50 group-hover:text-teal-600 transition-all">
                                                    <FileText size={24} />
                                                </div>
                                                <div>
                                                    <p className="font-bold text-slate-900 group-hover:text-teal-600 transition-colors uppercase">#{t.id.split('-')[0]}</p>
                                                    <p className="text-[10px] font-black text-slate-400 uppercase">{new Date(t.createdAt).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center justify-center gap-4 text-sm font-black text-slate-900 bg-slate-50 py-3 px-6 rounded-3xl border border-slate-100 shadow-sm">
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[9px] text-slate-400 uppercase">{t.fromBranch?.name || 'MAIN'}</span>
                                                </div>
                                                <ArrowRight size={20} className="text-teal-500 animate-pulse" />
                                                <div className="flex flex-col items-center">
                                                    <span className="text-[9px] text-slate-400 uppercase">{t.toBranch?.name}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-2">
                                                <Package size={16} className="text-slate-300" />
                                                <span className="font-bold text-slate-900">{t.items.length} Items</span>
                                            </div>
                                            <span className="text-[10px] font-black text-slate-400 uppercase">{t.items.reduce((s: number, i) => s + Number(i.quantity), 0)} Units</span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                                                t.status === StockTransferStatus.RECEIVED ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 
                                                t.status === StockTransferStatus.IN_TRANSIT ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-100 text-slate-500'
                                            }`}>
                                                {t.status}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            {t.status === StockTransferStatus.IN_TRANSIT && (
                                                <button 
                                                    onClick={() => handleReceive(t.id)}
                                                    className="px-6 py-3 bg-teal-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-teal-700 shadow-xl shadow-teal-500/20 transition-all flex items-center gap-2 ml-auto"
                                                >
                                                    <CheckCircle2 size={16} /> Mark Received
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Modal - New Transfer */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[48px] w-full max-w-4xl shadow-2xl p-10 space-y-8 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-3xl font-black text-slate-900 tracking-tight uppercase">Manual Stock Transfer</h3>
                                <p className="text-slate-400 font-medium">Coordinate logistics between your active business nodes.</p>
                            </div>
                            <button onClick={() => setIsModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-full text-slate-400"><X size={28} /></button>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-slate-50 rounded-[40px] border border-slate-100 relative">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Source Branch (FROM)</label>
                                    <select 
                                        required 
                                        value={formData.fromBranchId} 
                                        onChange={e => setFormData({...formData, fromBranchId: e.target.value})}
                                        className="w-full px-5 py-5 bg-white border border-slate-200 rounded-3xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold appearance-none"
                                    >
                                        <option value="">Select Origin...</option>
                                        {branches.map(b => <option key={b.id} value={b.id}>{b.name.toUpperCase()}</option>)}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Destination Branch (TO)</label>
                                    <select 
                                        required 
                                        value={formData.toBranchId} 
                                        onChange={e => setFormData({...formData, toBranchId: e.target.value})}
                                        className="w-full px-5 py-5 bg-white border border-slate-200 rounded-3xl focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold appearance-none"
                                    >
                                        <option value="">Select Destination...</option>
                                        {branches.map(b => <option key={b.id} value={b.id}>{b.name.toUpperCase()}</option>)}
                                    </select>
                                </div>
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-3 rounded-full border border-slate-100 shadow-xl md:block hidden">
                                    <ArrowRight className="text-teal-500" />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h5 className="text-sm font-black uppercase text-slate-400 tracking-widest flex items-center gap-3">
                                        <Package size={20} className="text-teal-600" />
                                        Cargo Declaration
                                    </h5>
                                    <button 
                                        type="button" 
                                        onClick={addItem}
                                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-teal-600 bg-teal-50 px-5 py-3 rounded-2xl border border-teal-100 hover:bg-teal-100 transition-all"
                                    >
                                        <Plus size={16} /> Add Product
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    {formData.items.map((item, idx) => (
                                        <div key={idx} className="flex gap-4 group">
                                            <div className="flex-1">
                                                <select 
                                                    required
                                                    value={item.productId}
                                                    onChange={e => updateItem(idx, 'productId', e.target.value)}
                                                    className="w-full px-5 py-5 bg-slate-50 border border-slate-100 rounded-3xl focus:bg-white focus:border-teal-500/20 text-sm font-bold outline-none transition-all appearance-none"
                                                >
                                                    <option value="">Select Product...</option>
                                                    {products.map(p => <option key={p.id} value={p.id}>{p.name.toUpperCase()} (Qty: {p.stockQty})</option>)}
                                                </select>
                                            </div>
                                            <div className="w-40 relative">
                                                <input 
                                                    type="number" 
                                                    required
                                                    value={item.quantity}
                                                    onChange={e => updateItem(idx, 'quantity', e.target.value)}
                                                    className="w-full pl-5 pr-12 py-5 bg-slate-50 border border-slate-100 rounded-3xl shadow-inner text-sm font-black outline-none focus:bg-white transition-all text-center" 
                                                    placeholder="Qty"
                                                />
                                                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-[9px] font-black text-slate-300 uppercase">QTY</span>
                                            </div>
                                            {formData.items.length > 1 && (
                                                <button type="button" onClick={() => removeItem(idx)} className="p-4 text-slate-300 hover:bg-rose-50 hover:text-rose-500 rounded-3xl transition-all">
                                                    <X size={20} />
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Transfer Notes / Reason</label>
                                <textarea 
                                    rows={3}
                                    value={formData.notes} 
                                    onChange={e => setFormData({...formData, notes: e.target.value})}
                                    className="w-full px-5 py-5 bg-slate-50 border border-slate-100 rounded-[28px] focus:ring-4 focus:ring-teal-500/5 outline-none transition-all font-bold resize-none" 
                                    placeholder="Enter physical location details..." 
                                />
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-10 border-t border-slate-100">
                                <div className="flex items-center gap-4 p-5 bg-amber-50 rounded-[32px] border border-amber-100 max-w-md">
                                    <div className="p-3 bg-white rounded-2xl text-amber-500 shadow-sm"><AlertCircle size={20} /></div>
                                    <p className="text-[10px] font-bold text-amber-700 leading-relaxed uppercase tracking-tighter">Stock will be deducted from source and added to destination only after confirmation.</p>
                                </div>
                                <div className="flex items-center gap-5 w-full md:w-auto">
                                    <button 
                                        type="button" 
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 md:flex-none px-10 py-6 bg-slate-100 text-slate-600 rounded-[32px] font-bold hover:bg-slate-200 transition-all text-lg"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        disabled={submitting}
                                        className="flex-1 md:flex-none px-14 py-6 bg-teal-600 text-white rounded-[32px] font-bold hover:bg-teal-700 shadow-2xl shadow-teal-500/30 transition-all text-lg flex items-center justify-center gap-3 active:scale-95"
                                    >
                                        {submitting ? <Loader2 className="animate-spin" /> : <Truck size={24} />}
                                        {submitting ? 'Dispatching...' : 'Dispatch Shipment'}
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
