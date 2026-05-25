'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
    Search, 
    Plus, 
    MapPin, 
    Building2,
    ArrowRight,
    Loader2,
    MoreHorizontal,
    TrendingUp,
    Users
} from 'lucide-react';
import BranchesService, { Branch, BranchType } from '@/lib/api/branches';
import { useAuth } from '@/hooks/useAuth';
import { TenantRole } from '@/common/enums/tenant-role.enum';

export default function BranchesPage() {
    const { user } = useAuth();
    const [branches, setBranches] = useState<Branch[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchData = async () => {
        setLoading(true);
        try {
            const data = await BranchesService.getBranches();
            setBranches(data);
        } catch (error) {
            console.error('Failed to fetch Branch CRM data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const filteredBranches = branches.filter(b => 
        b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        b.code?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getTypeColor = (type: BranchType) => {
        switch (type) {
            case BranchType.WAREHOUSE: return 'bg-indigo-50 text-indigo-600 border-indigo-100';
            case BranchType.OUTLET: return 'bg-rose-50 text-rose-600 border-rose-100';
            case BranchType.STORE: return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            default: return 'bg-slate-50 text-slate-600 border-slate-100';
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700 pb-20">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="relative flex-1 max-w-lg group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-600 transition-colors" size={24} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Find branch by name, code or city..."
                        className="w-full pl-14 pr-6 py-5 bg-white border border-slate-200 rounded-[24px] text-base font-bold focus:ring-8 focus:ring-indigo-500/5 focus:border-indigo-600 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                    />
                </div>
                
                {user?.role !== TenantRole.SALES_STAFF && (
                    <Link 
                        href="/tenant/branches/create"
                        className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-[24px] text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 group"
                    >
                        <Plus size={18} className="group-hover:rotate-90 transition-transform duration-300" />
                        Expand Location
                    </Link>
                )}
            </div>

            {loading ? (
                <div className="h-[40vh] flex flex-col items-center justify-center gap-4">
                    <Loader2 className="animate-spin text-indigo-600" size={48} />
                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.4em] italic">Accessing Branch Network...</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredBranches.length === 0 ? (
                        <div className="col-span-full py-40 text-center font-black text-slate-200 uppercase tracking-[0.4em]">No Locations Found</div>
                    ) : filteredBranches.map((b) => (
                        <div key={b.id} className="bg-white border border-slate-100 rounded-[48px] p-8 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer relative overflow-hidden flex flex-col border border-slate-100">
                            <div className="flex items-center justify-between mb-8">
                                <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border italic ${getTypeColor(b.type)}`}>
                                    {b.type}
                                </div>
                                <button className="p-2 text-slate-300 hover:text-slate-900 transition-all">
                                    <MoreHorizontal size={20} />
                                </button>
                            </div>

                            <div className="size-20 bg-slate-50 rounded-[28px] flex items-center justify-center text-slate-300 mb-6 group-hover:bg-indigo-50 group-hover:text-indigo-600 group-hover:border-indigo-100 transition-all border border-slate-50 shadow-inner">
                                <Building2 size={40} />
                            </div>

                            <div className="mb-6">
                                <h3 className="text-2xl font-black text-slate-900 group-hover:text-indigo-600 transition-colors tracking-tight italic uppercase italic leading-none">{b.name}</h3>
                                <div className="flex items-center gap-2 mt-2 text-[10px] font-black text-slate-400 uppercase tracking-widest italic">
                                    <MapPin size={12} className="text-rose-500" /> {b.city || 'Location Pending'} • {b.code || 'NO-REF'}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 py-6 border-t border-slate-50 mb-6">
                                <div className="space-y-1">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic leading-none">Branch Manager</p>
                                    <p className="text-sm font-black text-slate-900 truncate italic italic">{b.manager?.name || 'Unassigned'}</p>
                                </div>
                                <div className="space-y-1 border-l border-slate-50 pl-4">
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic leading-none">Performance</p>
                                    <div className="flex items-center gap-1 text-emerald-600 font-black text-xs italic">
                                        <TrendingUp size={12} /> +12.5%
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className="flex -space-x-2">
                                        {[1, 2, 3].map(i => (
                                            <div key={i} className="size-7 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-slate-400 text-[8px] font-black">
                                                <Users size={10} />
                                            </div>
                                        ))}
                                    </div>
                                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic">8 Users</span>
                                </div>
                                <Link 
                                    href={`/tenant/branches/${b.id}/inventory`}
                                    className="px-6 py-3 bg-indigo-600 text-white rounded-[20px] text-[9px] font-black uppercase tracking-widest hover:bg-slate-900 transition-all shadow-xl shadow-indigo-500/20 group/btn flex items-center gap-2"
                                >
                                    Stock <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
