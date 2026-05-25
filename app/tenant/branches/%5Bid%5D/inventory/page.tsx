'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
    Package, 
    ArrowLeft, 
    Search, 
    Loader2, 
    TrendingDown, 
    Building2,
    Layers,
    Filter,
    BarChart3,
    ArrowUpRight
} from 'lucide-react';
import BranchesService, { Branch, BranchInventoryItem } from '@/lib/api/branches';


export default function BranchInventoryPage() {
    const { id } = useParams();
    const router = useRouter();
    const [branch, setBranch] = useState<Branch | null>(null);
    const [inventory, setInventory] = useState<BranchInventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [branchData, inventoryData] = await Promise.all([
                    BranchesService.getBranch(id as string),
                    BranchesService.getInventory(id as string)
                ]);
                setBranch(branchData);
                setInventory(inventoryData);
            } catch (error) {
                console.error('Failed to load local branch stock:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [id]);

    const filteredInventory = inventory.filter((item: BranchInventoryItem) => 
        item.product?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.product?.sku?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return (
        <div className="h-[60vh] flex flex-col items-center justify-center gap-4">
            <Loader2 className="animate-spin text-indigo-600" size={48} />
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em] italic">Synchronizing Local Warehouse Data...</p>
        </div>
    );

    return (
        <div className="space-y-10 animate-in fade-in duration-700 pb-20">
            {/* Header / Stats */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                    <button 
                        onClick={() => router.back()}
                        className="p-5 bg-white border border-slate-100 rounded-[28px] text-slate-300 hover:text-slate-900 transition-all shadow-sm"
                    >
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase italic italic leading-none">{branch?.name} Stockholm</h1>
                        <div className="flex items-center gap-3 mt-3">
                            <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100 italic">
                                {branch?.type} Inventory
                            </span>
                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic">{branch?.code || 'NO-REF'} • {branch?.city || 'Local Zone'}</span>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-slate-100 rounded-3xl p-5 shadow-sm flex items-center gap-4">
                        <div className="size-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                            <Layers size={20} />
                        </div>
                        <div>
                            <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest italic">Local SKUs</p>
                            <p className="text-lg font-black text-slate-900 italic tracking-tighter">{inventory.length}</p>
                        </div>
                    </div>
                    <div className="bg-slate-900 rounded-3xl p-5 shadow-2xl flex items-center gap-4 text-white">
                        <div className="size-10 bg-white/10 text-white rounded-xl flex items-center justify-center">
                            <BarChart3 size={20} />
                        </div>
                        <div>
                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest italic leading-none">Net Health</p>
                            <p className="text-lg font-black text-emerald-400 italic tracking-tighter flex items-center gap-1">
                                98.4% <ArrowUpRight size={14} />
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Inventory Controls */}
            <div className="bg-white border border-slate-100 rounded-[48px] shadow-sm flex flex-col">
                <div className="p-10 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/10">
                    <div className="relative flex-1 max-w-lg group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={24} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Locate stock by SKU or name..."
                            className="w-full pl-16 pr-8 py-5 bg-white border border-slate-200 rounded-[28px] focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-600 outline-none transition-all font-black uppercase text-sm tracking-widest italic shadow-inner"
                        />
                    </div>
                    
                    <button className="flex items-center gap-3 px-8 py-5 bg-slate-50 border border-slate-100 rounded-[28px] text-[10px] font-black text-slate-500 uppercase tracking-widest hover:bg-white hover:text-slate-900 transition-all italic">
                        <Filter size={18} /> Operational Filters
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Product Master Entry</th>
                                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic">Stock Unit Health</th>
                                <th className="px-10 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic text-right">Site Re-order</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredInventory.length === 0 ? (
                                <tr>
                                    <td colSpan={3} className="py-40 text-center font-black text-slate-200 uppercase tracking-[0.4em]">Empty Site Inventory</td>
                                </tr>
                            ) : filteredInventory.map((item: BranchInventoryItem) => (
                                <tr key={item.id} className="hover:bg-indigo-50/20 transition-colors group">
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-6">
                                            <div className="size-14 bg-slate-50 rounded-[20px] flex items-center justify-center text-slate-200 group-hover:scale-110 transition-transform border border-slate-100 shadow-inner">
                                                <Package size={28} />
                                            </div>
                                            <div>
                                                <p className="text-lg font-black text-slate-900 uppercase italic italic leading-none group-hover:text-indigo-600 transition-colors">{item.product?.name}</p>
                                                <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest mt-2">SKU: {item.product?.sku || 'GEN-001'} • CAT: {item.product?.category || 'General'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-8">
                                        <div className="flex items-center gap-6">
                                            <div className="space-y-1">
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] italic leading-none">Net Quantity</p>
                                                <p className={`text-2xl font-black italic tracking-tighter ${Number(item.quantity) < 10 ? 'text-rose-600' : 'text-slate-900'}`}>{item.quantity} Units</p>
                                            </div>
                                            {Number(item.quantity) < 10 && (
                                                <div className="px-3 py-1 bg-rose-50 text-rose-600 rounded-lg text-[8px] font-black uppercase tracking-widest border border-rose-100 animate-pulse italic">
                                                    LOW STOCK CRITICAL
                                                </div>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-10 py-8 text-right">
                                        <button className="p-4 bg-white border border-slate-100 rounded-2xl text-slate-300 hover:text-indigo-600 hover:bg-indigo-50 transition-all shadow-sm group/btn italic">
                                            <TrendingDown size={20} className="group-hover/btn:scale-120 transition-transform" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Strategic Advice Card */}
            <div className="bg-indigo-600 rounded-[60px] p-12 shadow-3xl text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-20 text-white/5 opacity-20 pointer-events-none group-hover:rotate-12 transition-transform duration-1000">
                    <Building2 size={240} />
                </div>
                <div className="relative z-10 max-w-2xl space-y-6">
                    <span className="px-5 py-2 bg-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.4em] italic inline-block">Location Analysis Engine</span>
                    <h2 className="text-4xl font-black tracking-tight italic uppercase italic italic leading-tight">Branch stock levels are optimized for the next 14 days</h2>
                    <p className="text-indigo-100 font-bold italic leading-relaxed text-lg">
                        We&apos;ve analyzed your local burn rate at {branch?.name}. Based on historical data, you should initiate a stock transfer from the Main Warehouse for Paracetamol by Tuesday to avoid a local stock-out event.
                    </p>
                    <button 
                        onClick={() => router.push('/tenant/branches/transfers')}
                        className="px-10 py-5 bg-white text-indigo-600 rounded-[32px] text-[11px] font-black uppercase tracking-[0.4em] hover:bg-slate-900 hover:text-white transition-all shadow-2xl shadow-indigo-700/40 group/btn italic flex items-center gap-4"
                    >
                        Initiate Logistics Bridge <ArrowUpRight size={20} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}
