"use client";

import React, { useEffect, useState } from 'react';
import {
    ShoppingCart,
    Search,
    Filter,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    XCircle,
    Calendar,
    ChevronDown,
    Loader2
} from 'lucide-react';
import SalesService, { SalesOrder, SalesOrderStatus } from '@/lib/api/sales';

export default function OrdersPage() {
    const [orders, setOrders] = useState<SalesOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const data = await SalesService.getOrders();
                setOrders(data);
            } catch (err) {
                console.error("Failed to fetch orders:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status: SalesOrderStatus) => {
        switch (status) {
            case SalesOrderStatus.DELIVERED: return 'emerald';
            case SalesOrderStatus.CANCELLED: return 'red';
            case SalesOrderStatus.PENDING: return 'blue';
            default: return 'amber';
        }
    };

    const filteredOrders = orders.filter(o => 
        o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.customer?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === SalesOrderStatus.PENDING).length,
        completed: orders.filter(o => o.status === SalesOrderStatus.DELIVERED).length,
        cancelled: orders.filter(o => o.status === SalesOrderStatus.CANCELLED).length,
    };

    return (
        <div className="space-y-8 pb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex flex-col gap-1">
                    <h2 className="text-3xl font-black text-slate-900 tracking-tighter">Order Tracking</h2>
                    <p className="text-slate-500 font-medium">Manage incoming and outgoing stock fulfillment orders.</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-xl text-xs font-black text-slate-500 uppercase tracking-widest cursor-pointer hover:bg-slate-200 transition-colors">
                        <Calendar size={14} />
                        Last 30 Days
                        <ChevronDown size={14} />
                    </div>
                </div>
            </div>

            {/* Order Status Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Orders', value: stats.total, icon: <ShoppingCart size={20} />, color: 'blue' },
                    { label: 'Pending', value: stats.pending, icon: <Clock size={20} />, color: 'amber' },
                    { label: 'Completed', value: stats.completed, icon: <CheckCircle2 size={20} />, color: 'emerald' },
                    { label: 'Cancelled', value: stats.cancelled, icon: <XCircle size={20} />, color: 'red' },
                ].map((stat, i) => (
                    <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex items-center gap-4 group">
                        <div className={`size-12 rounded-xl flex items-center justify-center ${stat.color === 'blue' ? 'text-blue-600 bg-blue-500/10' : stat.color === 'amber' ? 'text-amber-600 bg-amber-500/10' : stat.color === 'emerald' ? 'text-emerald-600 bg-emerald-500/10' : 'text-red-600 bg-red-500/10'} group-hover:scale-110 transition-transform`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                            <h4 className="text-xl font-black text-slate-900 tracking-tight">{stat.value}</h4>
                        </div>
                    </div>
                ))}
            </div>

            {/* Orders Table */}
            <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden border-separate relative min-h-[400px]">
                {loading && (
                    <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex flex-col items-center justify-center gap-4">
                        <Loader2 className="w-10 h-10 text-blue-600 animate-spin" />
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Retrieving Ledger...</p>
                    </div>
                )}

                <div className="p-6 md:p-8 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-slate-50/20">
                    <div className="flex items-center gap-4">
                        <div className="bg-[#136dec] text-white p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
                            <ShoppingCart size={18} />
                        </div>
                        <div className="flex flex-col">
                            <h3 className="text-lg font-black text-slate-900 tracking-tight">Purchase Ledger</h3>
                            <p className="text-[10px] font-bold text-[#136dec] uppercase tracking-widest">Global Order History</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative group">
                            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#136dec] transition-colors" size={16} />
                            <input
                                type="text"
                                placeholder="Filter by Order ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold focus:ring-4 focus:ring-blue-500/5 focus:border-[#136dec] outline-none transition-all w-56"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-50 transition-all">
                            <Filter size={14} strokeWidth={2.5} />
                            Filter
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#136dec]/[0.02] border-b border-slate-100">
                            <tr>
                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Identifier</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Customer/Retailer</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Placement Date</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Value</th>
                                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Fulfillment</th>
                                <th className="px-8 py-5 text-right"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {filteredOrders.length === 0 && !loading ? (
                                <tr>
                                    <td colSpan={6} className="py-20 text-center flex flex-col items-center">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mb-4 text-2xl">📦</div>
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No order records found</p>
                                    </td>
                                </tr>
                            ) : (
                                filteredOrders.map((order, i) => (
                                    <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-5 font-mono text-xs font-bold text-[#136dec]">{order.orderNumber}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex flex-col">
                                                <span className="font-bold text-slate-900 tracking-tight">{order.customer?.name || 'Walk-in Customer'}</span>
                                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{order.customer?.id ? 'Registered Account' : 'Guest Sale'}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-xs text-slate-500 font-bold">{new Date(order.createdAt).toLocaleDateString()}</td>
                                        <td className="px-6 py-5 text-xs text-slate-900 font-black tracking-tighter">₹{order.totalAmount.toLocaleString()}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex justify-center">
                                                <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border border-${getStatusColor(order.status)}-200 bg-${getStatusColor(order.status)}-50 text-${getStatusColor(order.status)}-600`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <button className="p-2 text-slate-300 hover:text-[#136dec] transition-colors rounded-lg group-hover:bg-blue-50">
                                                <ArrowUpRight size={18} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
