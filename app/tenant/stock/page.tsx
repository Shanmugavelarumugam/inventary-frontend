"use client";

import React, { useState, useEffect, useCallback } from 'react';
import {
    BarChart3,
    ArrowUpRight,
    ArrowDownLeft,
    Boxes,
    Search,
    Download,
    History,
    RefreshCw,
    Loader2,
    X,
    CheckCircle2,
    ShieldAlert,
    Clock,
    User,
    MoreHorizontal
} from 'lucide-react';
import StockService, { StockAnalytics, StockMovement, MovementType } from '@/lib/api/stock';
import InventoryService, { Product } from '@/lib/api/inventory';
import { useAuth } from '@/hooks/useAuth';

export default function StockManagementPage() {
    useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [analytics, setAnalytics] = useState<StockAnalytics | null>(null);
    const [movements, setMovements] = useState<StockMovement[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    
    // Modals & Drawers
    const [isAdjustmentModalOpen, setIsAdjustmentModalOpen] = useState(false);
    const [isHistoryDrawerOpen, setIsHistoryDrawerOpen] = useState(false);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Adjustment Form
    const [adjustmentForm, setAdjustmentForm] = useState({
        productId: '',
        quantity: '0',
        type: MovementType.ADJUSTMENT,
        reason: '',
        reference: ''
    });

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [prodData, stats, moveData] = await Promise.all([
                InventoryService.getProducts(),
                StockService.getAnalytics(),
                StockService.getMovements()
            ]);
            setProducts(prodData.items);
            setAnalytics(stats);
            setMovements(moveData);
        } catch (error) {
            console.error('Failed to fetch stock data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleAdjustment = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await StockService.adjustStock({
                ...adjustmentForm,
                quantity: parseFloat(adjustmentForm.quantity)
            });
            setIsAdjustmentModalOpen(false);
            setAdjustmentForm({ productId: '', quantity: '0', type: MovementType.ADJUSTMENT, reason: '', reference: '' });
            fetchData();
        } catch (error) {
            console.error('Failed to update stock:', error);
            alert('Failed to update stock');
        } finally {
            setSubmitting(false);
        }
    };

    const getStockHealth = (p: Product) => {
        const qty = Number(p.stockQty);
        const min = Number(p.minStockLevel || 0);
        if (qty <= 0) return { label: 'Out of Stock', color: 'rose', percentage: 0 };
        if (qty <= min) return { label: 'Low Stock', color: 'orange', percentage: (qty / min) * 100 };
        return { label: 'Optimal', color: 'emerald', percentage: 100 };
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading && !analytics) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[600px] gap-6 animate-pulse">
                <Loader2 className="w-12 h-12 text-[#136dec] animate-spin" />
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.5em]">Synchronizing Stock Ledger...</p>
            </div>
        );
    }

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-[32px] font-black text-slate-900 tracking-tighter uppercase font-headline">Stock Intelligence</h2>
                    <p className="text-slate-500 font-medium text-sm flex items-center gap-2">
                        <RefreshCw size={14} className="text-emerald-500" />
                        Live Multi-Location Inventory Pulse
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <button 
                        onClick={() => setIsHistoryDrawerOpen(true)}
                        className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black uppercase tracking-widest text-slate-600 hover:shadow-xl hover:shadow-slate-200/50 transition-all active:scale-95 group"
                    >
                        <History size={18} className="text-slate-400 group-hover:text-[#136dec] transition-colors" />
                        Audit Trail
                    </button>
                    <button 
                        onClick={() => setIsAdjustmentModalOpen(true)}
                        className="flex items-center gap-2 px-8 py-3 bg-[#136dec] text-white rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-blue-600 shadow-xl shadow-blue-500/20 transition-all active:scale-95"
                    >
                        <RefreshCw size={18} />
                        Manual Correction
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Inventory Value', value: `₹${analytics?.totalValue.toLocaleString()}`, trend: 'Live Asset', icon: <BarChart3 size={24} />, color: 'blue' },
                    { label: 'Out of Stock', value: analytics?.outOfStock || 0, trend: 'Critical', icon: <Boxes size={24} />, color: 'rose' },
                    { label: 'Stock In (24h)', value: analytics?.stockIn24h || 0, trend: 'Throughput', icon: <ArrowUpRight size={24} />, color: 'emerald' },
                    { label: 'Stock Out (24h)', value: analytics?.stockOut24h || 0, trend: 'Drain', icon: <ArrowDownLeft size={24} />, color: 'orange' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm hover:shadow-2xl hover:shadow-slate-200/30 transition-all group overflow-hidden relative">
                        <div className="absolute -right-4 -top-4 size-32 bg-slate-50 rounded-full opacity-50 group-hover:scale-110 transition-transform" />
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-6">
                                <div className={`p-4 rounded-2xl ${
                                    stat.color === 'blue' ? 'bg-blue-50 text-blue-600' :
                                    stat.color === 'rose' ? 'bg-rose-50 text-rose-600' :
                                    stat.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                                } group-hover:scale-110 transition-transform`}>
                                    {stat.icon}
                                </div>
                                <span className="text-[10px] font-black px-3 py-1 rounded-full bg-slate-50 text-slate-400 uppercase tracking-widest">
                                    {stat.trend}
                                </span>
                            </div>
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            {/* Main Stock Table */}
            <div className="bg-white border border-slate-200 rounded-[40px] shadow-sm overflow-hidden flex flex-col min-h-[500px]">
                <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/20">
                    <div className="flex flex-col">
                        <h3 className="text-xl font-black text-slate-900 tracking-tight uppercase italic">Active Stock Ledger</h3>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time SKU Availability & Health</p>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors" size={20} />
                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder="Search inventory ledger..."
                                className="pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all w-80 shadow-inner"
                            />
                        </div>
                        <button className="p-4 bg-white border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all shadow-sm">
                            <Download size={20} />
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50 border-b border-slate-100">
                            <tr>
                                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Product Information</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-center">In Stock</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-center">Commitment</th>
                                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Health Pulse</th>
                                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Control</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredProducts.map((p) => {
                                const health = getStockHealth(p);
                                return (
                                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-10 py-7">
                                            <div className="flex items-center gap-5">
                                                <div className="size-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-300 font-black text-xl border border-slate-100 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                                                    {p.name.charAt(0)}
                                                </div>
                                                <div className="flex flex-col">
                                                    <span className="font-black text-slate-900 tracking-tight uppercase group-hover:text-blue-600 transition-colors">{p.name}</span>
                                                    <span className="text-[10px] font-black text-slate-400 font-mono tracking-widest uppercase">{p.sku}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-7 text-center">
                                            <span className={`text-xl font-black tracking-tighter ${health.color === 'rose' ? 'text-rose-600 italic' : 'text-slate-900'}`}>
                                                {p.stockQty}
                                            </span>
                                            <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">{p.unit?.shortName || 'Units'}</p>
                                        </td>
                                        <td className="px-8 py-7 text-center">
                                            <span className="text-sm font-black text-slate-400">0</span>
                                            <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest mt-1 italic">Reserved</p>
                                        </td>
                                        <td className="px-8 py-7">
                                            <div className="flex items-center gap-4">
                                                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden w-32 shadow-inner">
                                                    <div
                                                        className={`h-full bg-${health.color}-500 transition-all duration-1000`}
                                                        style={{ width: `${Math.min(100, health.percentage)}%` }}
                                                    ></div>
                                                </div>
                                                <span className={`text-[10px] font-black uppercase tracking-widest text-${health.color}-600 bg-${health.color}-50 px-2 py-1 rounded-lg border border-${health.color}-100`}>
                                                    {health.label}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-7 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                                                <button 
                                                    onClick={() => { setSelectedProduct(p); setAdjustmentForm({...adjustmentForm, productId: p.id}); setIsAdjustmentModalOpen(true); }}
                                                    className="p-3 text-slate-400 hover:text-[#136dec] hover:bg-blue-50 rounded-xl transition-all"
                                                    title="Manual Adjustment"
                                                >
                                                    <RefreshCw size={20} />
                                                </button>
                                                <button className="p-3 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all">
                                                    <MoreHorizontal size={20} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {filteredProducts.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-40 text-center">
                                        <div className="flex flex-col items-center gap-4 opacity-20">
                                            <ShieldAlert size={64} />
                                            <p className="text-[10px] font-black uppercase tracking-[0.5em]">No Assets Found in Query</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal: Manual Stock Adjustment */}
            {isAdjustmentModalOpen && (
                <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                    <div className="bg-white rounded-[48px] w-full max-w-2xl shadow-2xl p-12 animate-in zoom-in-95 duration-200 overflow-hidden relative">
                        <div className="absolute -right-20 -top-20 size-64 bg-blue-50 rounded-full opacity-50 blur-3xl" />
                        
                        <div className="flex justify-between items-start mb-10 relative z-10">
                            <div className="flex items-center gap-5">
                                <div className="size-16 bg-[#136dec] rounded-[24px] flex items-center justify-center text-white shadow-xl">
                                    <RefreshCw size={32} />
                                </div>
                                <div>
                                    <h3 className="text-3xl font-black text-slate-900 tracking-tighter uppercase font-headline">Correction Flow</h3>
                                    <p className="text-slate-500 font-bold text-[10px] uppercase tracking-widest flex items-center gap-2">
                                        <Clock size={12} /> Atomic Inventory Re-alignment
                                    </p>
                                </div>
                            </div>
                            <button onClick={() => setIsAdjustmentModalOpen(false)} className="p-3 hover:bg-slate-100 rounded-full text-slate-400 transition-all"><X size={32} /></button>
                        </div>

                        <form onSubmit={handleAdjustment} className="space-y-8 relative z-10">
                            <div className="space-y-6 bg-slate-50 p-8 rounded-[32px] border border-slate-100 shadow-inner">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Target SKU Identity</label>
                                    <select 
                                        required
                                        value={adjustmentForm.productId}
                                        onChange={e => setAdjustmentForm({...adjustmentForm, productId: e.target.value})}
                                        className="w-full px-6 py-5 bg-white border border-slate-200 rounded-2xl text-sm font-black focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all uppercase appearance-none"
                                    >
                                        <option value="">Select Product from Catalog...</option>
                                        {products.map(p => <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>)}
                                    </select>
                                </div>

                                <div className="grid grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Adjustment Logic</label>
                                        <select 
                                            value={adjustmentForm.type}
                                            onChange={e => setAdjustmentForm({...adjustmentForm, type: e.target.value as MovementType})}
                                            className="w-full px-6 py-5 bg-white border border-slate-200 rounded-2xl text-sm font-black focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all uppercase appearance-none"
                                        >
                                            <option value={MovementType.ADJUSTMENT}>General Adjustment</option>
                                            <option value={MovementType.DAMAGE}>Damaged Goods (-)</option>
                                            <option value={MovementType.RETURN}>Customer Return (+)</option>
                                            <option value={MovementType.SCRAP}>Scrapped / Expired (-)</option>
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Delta Quantity (+/-)</label>
                                        <input 
                                            type="number" 
                                            required
                                            value={adjustmentForm.quantity}
                                            onChange={e => setAdjustmentForm({...adjustmentForm, quantity: e.target.value})}
                                            className="w-full px-6 py-5 bg-white border border-slate-200 rounded-2xl text-2xl font-black text-[#136dec] focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all"
                                            placeholder="0"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Correction Rationale</label>
                                    <textarea 
                                        rows={3}
                                        value={adjustmentForm.reason}
                                        onChange={e => setAdjustmentForm({...adjustmentForm, reason: e.target.value})}
                                        className="w-full px-6 py-5 bg-white border border-slate-200 rounded-2xl text-sm font-medium focus:ring-8 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all resize-none"
                                        placeholder="Explain why this adjustment is necessary..."
                                    />
                                </div>
                            </div>

                            <div className="flex gap-4 pt-4">
                                <button type="button" onClick={() => setIsAdjustmentModalOpen(false)} className="flex-1 py-5 bg-slate-100 text-slate-500 rounded-[24px] font-black uppercase tracking-widest text-[10px] hover:bg-slate-200 transition-all">Abort Flow</button>
                                <button 
                                    type="submit" 
                                    disabled={submitting}
                                    className="flex-[2] py-5 bg-[#136dec] text-white rounded-[24px] font-black uppercase tracking-widest text-[11px] shadow-2xl shadow-blue-500/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
                                >
                                    {submitting ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
                                    Commit Stock Re-alignment
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Drawer: Audit History */}
            {isHistoryDrawerOpen && (
                <div className="fixed inset-0 z-[110] flex justify-end">
                    <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsHistoryDrawerOpen(false)} />
                    <div className="relative w-full max-w-xl bg-white h-full shadow-2xl animate-in slide-in-from-right duration-500 flex flex-col">
                        <div className="p-10 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                            <div>
                                <h3 className="text-2xl font-black text-slate-900 tracking-tighter uppercase font-headline">Audit Trail</h3>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Immutable Stock Movement Log</p>
                            </div>
                            <button onClick={() => setIsHistoryDrawerOpen(false)} className="p-3 hover:bg-white rounded-full text-slate-400 shadow-sm transition-all"><X size={24} /></button>
                        </div>
                        
                        <div className="flex-1 overflow-y-auto p-10 space-y-6 custom-scrollbar">
                            {movements.map((m) => (
                                <div key={m.id} className="relative pl-10 pb-8 last:pb-0 border-l-2 border-slate-100 group">
                                    <div className={`absolute -left-[11px] top-0 size-5 rounded-full border-4 border-white shadow-md transition-all group-hover:scale-125 ${
                                        Number(m.quantity) > 0 ? 'bg-emerald-500' : 'bg-rose-500'
                                    }`} />
                                    
                                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 group-hover:bg-white group-hover:shadow-xl group-hover:border-blue-100 transition-all">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-lg border ${
                                                Number(m.quantity) > 0 ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-rose-50 text-rose-600 border-rose-100'
                                            }`}>
                                                {m.type}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                                {new Date(m.createdAt).toLocaleString()}
                                            </span>
                                        </div>
                                        
                                        <h5 className="font-black text-slate-900 uppercase text-sm mb-1">{m.product?.name}</h5>
                                        <div className="flex items-center gap-3 mb-4">
                                            <span className={`text-lg font-black tracking-tighter ${Number(m.quantity) > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                {Number(m.quantity) > 0 ? '+' : ''}{m.quantity} Units
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-300 font-mono tracking-widest">#{m.id.split('-')[0].toUpperCase()}</span>
                                        </div>

                                        <div className="flex items-center gap-4 pt-4 border-t border-slate-100/50">
                                            <div className="flex items-center gap-2">
                                                <div className="size-6 bg-white rounded-full flex items-center justify-center border border-slate-200">
                                                    <User size={12} className="text-slate-400" />
                                                </div>
                                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{m.performedBy?.name || 'System'}</span>
                                            </div>
                                            {m.reason && (
                                                <div className="flex items-center gap-2 flex-1">
                                                    <div className="size-1.5 rounded-full bg-slate-300" />
                                                    <p className="text-[10px] font-medium text-slate-400 italic truncate" title={m.reason}>&quot;{m.reason}&quot;</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                            {movements.length === 0 && (
                                <div className="py-20 text-center space-y-4 opacity-30">
                                    <Clock size={48} className="mx-auto" />
                                    <p className="text-[10px] font-black uppercase tracking-[0.4em]">No Recorded History</p>
                                </div>
                            )}
                        </div>

                        <div className="p-10 bg-slate-50 border-t border-slate-100">
                            <button 
                                onClick={() => window.print()}
                                className="w-full py-5 bg-slate-900 text-white rounded-[24px] font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 shadow-2xl shadow-slate-200 hover:bg-slate-800 transition-all"
                            >
                                <Download size={20} />
                                Export Movement Log
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
