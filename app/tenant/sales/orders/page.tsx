'use client';

import React, { useState, useEffect } from 'react';
import { 
    Clock, 
    CheckCircle2, 
    Timer, 
    Truck, 
    ChefHat,
    Loader2,
    MoreHorizontal,
    Search,
    ArrowRight
} from 'lucide-react';
import SalesService, { SalesOrder, SalesOrderStatus } from '@/lib/api/sales';

const columns = [
    { status: SalesOrderStatus.PENDING, label: 'Pending', icon: Clock, color: 'bg-amber-100 text-amber-600' },
    { status: SalesOrderStatus.PREPARING, label: 'Preparing', icon: ChefHat, color: 'bg-indigo-100 text-indigo-600' },
    { status: SalesOrderStatus.READY, label: 'Ready', icon: CheckCircle2, color: 'bg-teal-100 text-teal-600' },
    { status: SalesOrderStatus.DELIVERED, label: 'Delivered', icon: Truck, color: 'bg-slate-100 text-slate-500' },
];

export default function OrdersPage() {
    const [orders, setOrders] = useState<SalesOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const data = await SalesService.getOrders();
            setOrders(data);
        } catch (error) {
            console.error('Failed to fetch orders:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const updateStatus = async (orderId: string, newStatus: SalesOrderStatus) => {
        try {
            await SalesService.updateOrderStatus(orderId, newStatus);
            fetchOrders();
        } catch (error) {
            console.error('Failed to update status:', error);
        }
    };

    const nextStatus = (status: SalesOrderStatus) => {
        const flow = [SalesOrderStatus.PENDING, SalesOrderStatus.PREPARING, SalesOrderStatus.READY, SalesOrderStatus.DELIVERED];
        const nextIdx = flow.indexOf(status) + 1;
        return nextIdx < flow.length ? flow[nextIdx] : null;
    };

    const filteredOrders = orders.filter(o => 
        o.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.customer?.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header / Filter */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="relative group flex-1 max-w-md w-full">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600" size={20} />
                    <input 
                        type="text"
                        placeholder="Search Orders..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-6 py-4 bg-white border border-slate-200 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-teal-500/5 focus:border-teal-600 outline-none transition-all shadow-sm"
                    />
                </div>
                <div className="flex items-center gap-4">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Active: {orders.length}</p>
                </div>
            </div>

            {/* Kanban Board */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[600px]">
                {columns.map((column) => (
                    <div key={column.status} className="flex flex-col gap-6">
                        <div className="flex items-center justify-between px-4">
                            <div className="flex items-center gap-3">
                                <div className={`size-10 rounded-xl flex items-center justify-center ${column.color}`}>
                                    <column.icon size={20} />
                                </div>
                                <h3 className="text-sm font-black uppercase tracking-widest text-slate-900">{column.label}</h3>
                            </div>
                            <span className="bg-slate-100 px-3 py-1 rounded-lg text-[10px] font-black text-slate-500">
                                {filteredOrders.filter(o => o.status === column.status).length}
                            </span>
                        </div>

                        <div className="flex-1 bg-slate-50/50 rounded-[40px] p-4 border border-slate-100/50 space-y-4 border-dashed">
                            {loading ? (
                                <div className="h-40 flex items-center justify-center text-slate-300">
                                    <Loader2 className="animate-spin" />
                                </div>
                            ) : filteredOrders.filter(o => o.status === column.status).map((order) => (
                                <div key={order.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group relative">
                                    <div className="flex items-center justify-between mb-4">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">#{order.orderNumber}</span>
                                        <button className="p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                                            <MoreHorizontal size={14} />
                                        </button>
                                    </div>
                                    
                                    <h4 className="font-black text-slate-900 uppercase text-sm leading-tight mb-1">{order.customer?.name || 'Walk-in'}</h4>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">₹{order.totalAmount}</p>

                                    <div className="mt-6 flex items-center justify-between py-2 border-t border-slate-50 pt-4">
                                        <div className="flex items-center gap-2 text-slate-400">
                                            <Timer size={14} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">
                                                {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                        
                                        {nextStatus(order.status) && (
                                            <button 
                                                onClick={() => updateStatus(order.id, nextStatus(order.status)!)}
                                                className="p-2 bg-slate-900 text-white rounded-xl hover:bg-teal-600 transition-all shadow-lg active:scale-95"
                                            >
                                                <ArrowRight size={14} />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
