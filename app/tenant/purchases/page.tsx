"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { 
    Search, 
    Plus, 
    CheckCircle2, 
    Clock, 
    Trash2, 
    PlusCircle,
    Loader2,
    ShoppingCart,
    Package,
    Truck,
    BarChart3,
    Microscope,
    Utensils,
    ShieldCheck,
    Tag,
    User,
    Receipt,
    History,
    Wallet,
    ChevronRight,
    ArrowUpRight,
    X,
    Layers
} from 'lucide-react';
import ProcurementService, { 
    PurchaseOrder, 
    POStatus, 
    GoodsReceipt,
    PurchaseInvoice,
    Supplier, 
    InvoiceStatus,
    PaymentMode
} from '@/lib/api/procurement';
import InventoryService, { Product } from '@/lib/api/inventory';
import BusinessService, { Business } from '@/lib/api/business';
import { useAuth } from '@/hooks/useAuth';

type PurchaseTab = 'orders' | 'inbound' | 'financials' | 'suppliers' | 'analytics';

interface AnalyticsData {
    totalSpent: number;
    totalDue: number;
    poCount: number;
    completedPOs: number;
    supplierCount: number;
    monthlySpend: Array<{
        month: string;
        amount: number;
    }>;
}

interface GRNFormItem {
    productId: string;
    productName?: string;
    orderedQty: number;
    quantityReceived: string;
    batchNumber: string;
    expiryDate: string;
}

export default function PurchasesPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<PurchaseTab>('orders');
    const [pos, setPOs] = useState<PurchaseOrder[]>([]);
    const [grns, setGRNs] = useState<GoodsReceipt[]>([]);
    const [invoices, setInvoices] = useState<PurchaseInvoice[]>([]);
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [products, setProducts] = useState<Product[]>([]);
    const [business, setBusiness] = useState<Business | null>(null);
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    
    // Modals
    const [isPOModalOpen, setIsPOModalOpen] = useState(false);
    const [isGRNModalOpen, setIsGRNModalOpen] = useState(false);
    const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
    const [selectedInvoice, setSelectedInvoice] = useState<PurchaseInvoice | null>(null);
    const [submitting, setSubmitting] = useState(false);

    // Form States
    const [poForm, setPOForm] = useState({
        supplierId: '',
        expectedDate: new Date().toISOString().split('T')[0],
        notes: '',
        items: [{ productId: '', quantity: '1', unitPrice: '0', taxAmount: '0' }]
    });

    const [grnForm, setGRNForm] = useState({
        poId: '',
        receivedDate: new Date().toISOString().split('T')[0],
        notes: '',
        items: [] as GRNFormItem[]
    });

    const [paymentForm, setPaymentForm] = useState({
        amount: '0',
        paymentDate: new Date().toISOString().split('T')[0],
        paymentMode: PaymentMode.CASH,
        referenceNumber: '',
        notes: ''
    });

    // Role Matrix
    const role = user?.role || '';
    const isInventoryManager = role === 'INVENTORY_MANAGER';
    const isFinanceManager = role === 'FINANCE_MANAGER';
    const isAdmin = ['TENANT_ADMIN', 'BUSINESS_MANAGER'].includes(role);

    const canManagePO = isAdmin || isInventoryManager;
    const canManageGRN = isAdmin || isInventoryManager;
    const canManagePayments = isAdmin || isFinanceManager;
    const canViewFinancials = isAdmin || isFinanceManager || isInventoryManager; // Restricted for inventory

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [poData, grnData, invData, sData, prodData, biz, stats] = await Promise.all([
                ProcurementService.getPOs(),
                ProcurementService.getGRNs(),
                ProcurementService.getInvoices(),
                ProcurementService.getSuppliers(),
                InventoryService.getProducts(),
                BusinessService.getMe(),
                ProcurementService.getAnalytics()
            ]);
            setPOs(poData);
            setGRNs(grnData);
            setInvoices(invData);
            setSuppliers(sData);
            setProducts(prodData.items);
            setBusiness(biz);
            setAnalytics(stats);
        } catch (error) {
            console.error('Failed to fetch procurement data:', error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Terminology Mapping
    const getDomainContent = () => {
        const domain = business?.domainType || 'retail';
        switch(domain) {
            case 'pharmacy':
                return { 
                    title: 'Inbound Logistics', 
                    poLabel: 'Restock Order', 
                    grnLabel: 'MSR (Stock Receipt)',
                    icon: <Microscope className="text-emerald-600" /> 
                };
            case 'restaurant':
                return { 
                    title: 'Kitchen Procurement', 
                    poLabel: 'Vendor Order', 
                    grnLabel: 'Kitchen Receipt',
                    icon: <Utensils className="text-orange-600" /> 
                };
            default:
                return { 
                    title: 'Purchase & Procurement', 
                    poLabel: 'Purchase Order', 
                    grnLabel: 'Goods Receipt (GRN)',
                    icon: <ShoppingCart className="text-slate-600" /> 
                };
        }
    };

    const domainContent = getDomainContent();

    // --- Action Handlers ---
    const handleCreatePO = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await ProcurementService.createPO({
                ...poForm,
                items: poForm.items.map(i => ({
                    ...i,
                    quantity: parseFloat(i.quantity),
                    unitPrice: parseFloat(i.unitPrice),
                    taxAmount: parseFloat(i.taxAmount)
                }))
            });
            setIsPOModalOpen(false);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to create Purchase Order');
        } finally {
            setSubmitting(false);
        }
    };

    const handleCreateGRN = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await ProcurementService.createGRN({
                ...grnForm,
                items: grnForm.items.map(i => ({
                    ...i,
                    quantityReceived: parseFloat(i.quantityReceived)
                }))
            });
            setIsGRNModalOpen(false);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to process Goods Receipt');
        } finally {
            setSubmitting(false);
        }
    };

    const handleRecordPayment = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedInvoice) return;
        setSubmitting(true);
        try {
            await ProcurementService.recordPayment({
                invoiceId: selectedInvoice.id,
                ...paymentForm,
                amount: parseFloat(paymentForm.amount)
            });
            setIsPaymentModalOpen(false);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to record payment');
        } finally {
            setSubmitting(false);
        }
    };

    // --- Form Helpers ---
    const addPOItem = () => {
        setPOForm({...poForm, items: [...poForm.items, { productId: '', quantity: '1', unitPrice: '0', taxAmount: '0' }]});
    };

    const updatePOItem = (idx: number, field: string, value: string) => {
        const newItems = [...poForm.items];
        (newItems[idx] as Record<string, string>)[field] = value;
        if (field === 'productId') {
            const product = products.find(p => p.id === value);
            if (product) newItems[idx].unitPrice = (product.purchasePrice || 0).toString();
        }
        setPOForm({...poForm, items: newItems});
    };

    const initGRN = (po: PurchaseOrder) => {
        setGRNForm({
            poId: po.id,
            receivedDate: new Date().toISOString().split('T')[0],
            notes: '',
            items: po.items.map(items => ({
                productId: items.productId,
                productName: items.product?.name,
                orderedQty: items.quantity,
                quantityReceived: items.quantity.toString(),
                batchNumber: '',
                expiryDate: ''
            }))
        });
        setIsGRNModalOpen(true);
    };

    // --- Renderers ---
    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
                <Loader2 className="w-10 h-10 text-slate-800 animate-spin" />
                <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Accessing Procurement Ledger...</p>
            </div>
        );
    }

    return (
        <div className="max-w-[1600px] mx-auto px-4 py-8">
            {/* Header */}
            <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-3xl border border-slate-100">
                        {domainContent.icon}
                    </div>
                    <div>
                        <h1 className="text-[40px] font-bold text-[#191c1e] mb-2 font-headline tracking-tight leading-none uppercase">
                            {domainContent.title}
                        </h1>
                        <p className="text-[#3e494a] font-medium opacity-80 uppercase tracking-widest text-[10px] flex items-center gap-2 font-bold">
                            <ShieldCheck size={12} className="text-emerald-500" />
                            Multi-Vendor Supply Chain Management
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    {canManagePO && (
                        <button 
                            onClick={() => setIsPOModalOpen(true)}
                            className="px-8 py-4 rounded-3xl bg-[#191c1e] text-white font-bold shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-3"
                        >
                            <PlusCircle size={20} />
                            Create {domainContent.poLabel}
                        </button>
                    )}
                </div>
            </section>

            {/* Navigation Tabs */}
            <nav className="flex items-center gap-2 mb-8 bg-slate-100 p-1.5 rounded-[32px] w-fit">
                {[
                    { id: 'orders', label: 'Purchase Orders', icon: <ShoppingCart size={18} /> },
                    { id: 'inbound', label: 'Goods Receipt', icon: <Truck size={18} /> },
                    { id: 'financials', label: 'Invoices & Payments', icon: <Receipt size={18} />, hidden: !canViewFinancials },
                    { id: 'suppliers', label: 'Vendors', icon: <User size={18} /> },
                    { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} /> }
                ].filter(t => !t.hidden).map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as PurchaseTab)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-[24px] text-xs font-black uppercase tracking-widest transition-all ${
                            activeTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                        }`}
                    >
                        {tab.icon}
                        {tab.label}
                    </button>
                ))}
            </nav>

            {/* Main Content Area */}
            <div className="bg-white rounded-[40px] shadow-2xl border border-slate-50 overflow-hidden min-h-[600px]">
                {activeTab === 'orders' && (
                    <div className="animate-in fade-in slide-in-from-left-4 duration-500">
                        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                <input 
                                    type="text"
                                    placeholder="Search orders..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full pl-14 pr-6 py-4 bg-white border-transparent rounded-[24px] text-sm font-bold shadow-sm focus:ring-4 focus:ring-slate-500/5 transition-all outline-none"
                                />
                            </div>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr className="border-b border-slate-50">
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Order Details</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Supplier</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Expected</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Amount</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {pos.filter(p => p.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) || p.supplier?.name.toLowerCase().includes(searchTerm.toLowerCase())).map(po => (
                                    <tr key={po.id} className="hover:bg-slate-50/50 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div>
                                                <p className="font-headline font-bold text-slate-900 group-hover:text-indigo-600 transition-colors uppercase leading-none mb-1 tracking-tighter text-lg">#{po.poNumber}</p>
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                                    <History size={10} /> {new Date(po.createdAt).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-black text-slate-700 uppercase">{po.supplier?.name}</p>
                                            <p className="text-[10px] font-bold text-slate-400">{po.supplier?.phone}</p>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-bold text-slate-600">
                                            {po.expectedDate ? new Date(po.expectedDate).toLocaleDateString() : 'N/A'}
                                        </td>
                                        <td className="px-8 py-6 font-black text-slate-900 text-lg tracking-tighter">
                                            ₹{parseFloat(po.totalAmount.toString()).toLocaleString()}
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex justify-center">
                                                <span className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase flex items-center gap-2 ${
                                                    po.status === POStatus.COMPLETED ? 'bg-emerald-50 text-emerald-600' :
                                                    po.status === POStatus.SENT ? 'bg-blue-50 text-blue-600' :
                                                    po.status === POStatus.DRAFT ? 'bg-slate-100 text-slate-500' : 'bg-rose-50 text-rose-600'
                                                }`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${po.status === POStatus.SENT ? 'bg-blue-600 animate-pulse' : po.status === POStatus.COMPLETED ? 'bg-emerald-600' : 'bg-slate-400'}`} />
                                                    {po.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            {po.status !== POStatus.COMPLETED && canManageGRN && (
                                                <button 
                                                    onClick={() => initGRN(po)}
                                                    className="px-6 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-100"
                                                >
                                                    Receive Stock
                                                </button>
                                            )}
                                            {po.status === POStatus.COMPLETED && (
                                                <span className="text-emerald-500 font-black text-[9px] uppercase tracking-[0.2em] flex justify-end items-center gap-1">
                                                    <CheckCircle2 size={14} /> Fullfilled
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'inbound' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-500">
                        <div className="p-8 border-b border-slate-50 bg-slate-50/30">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1 pl-1">Recent Arrivals</h3>
                            <p className="text-xs text-slate-400 font-medium pl-1">Verification of physical stock entries from POs.</p>
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr className="border-b border-slate-50">
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">GRN ID</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Reference PO</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Received</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Items Received</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Stock Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {grns.map(grn => (
                                    <tr key={grn.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="px-8 py-6 font-bold text-slate-900 uppercase tracking-tighter">#{grn.id.split('-')[0]}</td>
                                        <td className="px-8 py-6">
                                            <p className="font-black text-indigo-500 text-xs">#{grn.purchaseOrder?.poNumber}</p>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase">{grn.purchaseOrder?.supplier?.name}</p>
                                        </td>
                                        <td className="px-8 py-6 text-sm font-bold text-slate-600">
                                            {new Date(grn.receivedDate).toLocaleDateString()}
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <span className="px-3 py-1 bg-slate-100 rounded-lg text-slate-700 font-black text-[10px]">{grn.items.length} Product Lines</span>
                                        </td>
                                        <td className="px-8 py-6 text-right flex flex-col items-end gap-1">
                                            <div className="flex items-center gap-2 text-emerald-600 font-black text-[10px] uppercase tracking-widest">
                                                <Package size={14} /> Synchronized
                                            </div>
                                            <p className="text-[9px] text-slate-400 font-bold uppercase tracking-tighter">Verified {new Date(grn.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                                        </td>
                                    </tr>
                                ))}
                                {grns.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className="py-20 text-center font-black text-slate-300 uppercase tracking-[0.4em]">No receipts recorded</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'financials' && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="p-8 border-b border-slate-50 bg-slate-50/30 flex justify-between items-center">
                            <div>
                                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1 pl-1">Supplier Invoices</h3>
                                <p className="text-xs text-slate-400 font-medium pl-1">Manage vendor liabilities and payments.</p>
                            </div>
                            {canManagePayments && (
                                <button className="px-6 py-3 bg-indigo-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center gap-2">
                                    <Wallet size={16} /> New Payment
                                </button>
                            )}
                        </div>
                        <table className="w-full text-left">
                            <thead className="bg-slate-50/50">
                                <tr className="border-b border-slate-50">
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Invoice</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Supplier</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Total</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Paid / Due</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {invoices.map(inv => (
                                    <tr key={inv.id} className="hover:bg-slate-50/50 border-b border-slate-50">
                                        <td className="px-8 py-6">
                                            <p className="font-headline font-bold text-slate-900 uppercase leading-none mb-1 tracking-tighter text-lg">#{inv.invoiceNumber}</p>
                                            <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Ref PO: {inv.purchaseOrder?.poNumber}</p>
                                        </td>
                                        <td className="px-8 py-6">
                                            <p className="text-sm font-black text-slate-700 uppercase">{inv.purchaseOrder?.supplier?.name}</p>
                                        </td>
                                        <td className="px-8 py-6 font-black text-slate-900 text-lg tracking-tighter">
                                            ₹{parseFloat(inv.totalAmount.toString()).toLocaleString()}
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="space-y-1">
                                                <p className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.1em]">Paid: ₹{parseFloat(inv.paidAmount.toString()).toLocaleString()}</p>
                                                <p className="text-[10px] font-black text-rose-600 uppercase tracking-[0.1em]">Due: ₹{parseFloat(inv.dueAmount.toString()).toLocaleString()}</p>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <div className="flex justify-center">
                                                <span className={`px-4 py-2 rounded-xl text-[10px] font-black tracking-widest uppercase ${
                                                    inv.status === InvoiceStatus.PAID ? 'bg-emerald-50 text-emerald-600' :
                                                    inv.status === InvoiceStatus.PARTIAL ? 'bg-orange-50 text-orange-600' :
                                                    inv.status === InvoiceStatus.OVERDUE ? 'bg-rose-50 text-rose-600' : 'bg-slate-100 text-slate-500'
                                                }`}>
                                                    {inv.status}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            {inv.status !== InvoiceStatus.PAID && canManagePayments && (
                                                <button 
                                                    onClick={() => { setSelectedInvoice(inv); setIsPaymentModalOpen(true); setPaymentForm({...paymentForm, amount: inv.dueAmount.toString()}); }}
                                                    className="p-3 hover:bg-indigo-50 text-indigo-600 rounded-xl transition-all shadow-sm"
                                                >
                                                    <Wallet size={18} />
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {activeTab === 'suppliers' && (
                    <div className="animate-in fade-in slide-in-from-right-4 duration-500 p-8">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                            {[
                                { label: 'Total Vendors', value: suppliers.length, icon: <User className="text-blue-600" />, bg: 'bg-blue-50' },
                                { label: 'Active POs', value: pos.filter(p => p.status !== POStatus.COMPLETED).length, icon: <Clock className="text-orange-600" />, bg: 'bg-orange-50' },
                                { label: 'Total Outstanding', value: `₹${invoices.reduce((sum, inv) => sum + Number(inv.dueAmount), 0).toLocaleString()}`, icon: <ShieldCheck className="text-emerald-600" />, bg: 'bg-emerald-50' },
                            ].map((stat, i) => (
                                <div key={i} className={`p-8 rounded-[32px] ${stat.bg} border border-slate-100`}>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="p-3 bg-white rounded-xl shadow-sm">{stat.icon}</div>
                                        <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{stat.label}</p>
                                    </div>
                                    <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h4>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-50/50 border border-slate-100 rounded-[32px] overflow-hidden">
                            <table className="w-full text-left">
                                <thead className="bg-white border-b border-slate-100">
                                    <tr>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Supplier Name</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Information</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">GST Number</th>
                                        <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {suppliers.map(s => (
                                        <tr key={s.id} className="hover:bg-white transition-all">
                                            <td className="px-8 py-6">
                                                <p className="font-black text-slate-900 uppercase tracking-tight">{s.name}</p>
                                                <p className="text-[10px] font-bold text-slate-400">ID: {s.id.split('-')[0].toUpperCase()}</p>
                                            </td>
                                            <td className="px-8 py-6">
                                                <div className="flex flex-col gap-1">
                                                    <p className="text-xs font-bold text-slate-600 flex items-center gap-2">
                                                        <User size={12} className="text-slate-400" /> {s.email || 'No email'}
                                                    </p>
                                                    <p className="text-xs font-bold text-slate-600 flex items-center gap-2">
                                                        <Tag size={12} className="text-slate-400" /> {s.phone || 'No phone'}
                                                    </p>
                                                </div>
                                            </td>
                                            <td className="px-8 py-6">
                                                <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-slate-500 font-mono">
                                                    {s.gstNumber || 'UNREGISTERED'}
                                                </span>
                                            </td>
                                            <td className="px-8 py-6 text-right">
                                                <button className="p-3 hover:bg-slate-100 rounded-xl transition-all">
                                                    <ChevronRight size={18} className="text-slate-400" />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {activeTab === 'analytics' && (
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 p-8">
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                            {[
                                { label: 'Total Procurement', value: `₹${analytics?.totalSpent?.toLocaleString() || 0}`, icon: <ShoppingCart />, color: 'slate' },
                                { label: 'Accounts Payable', value: `₹${analytics?.totalDue?.toLocaleString() || 0}`, icon: <Receipt />, color: 'rose' },
                                { label: 'Order Velocity', value: analytics?.poCount || 0, icon: <ArrowUpRight />, color: 'emerald' },
                                { label: 'Success Rate', value: `${(analytics?.poCount && analytics?.completedPOs) ? Math.round((analytics.completedPOs / analytics.poCount) * 100) : 0}%`, icon: <CheckCircle2 />, color: 'indigo' },
                            ].map((stat, i) => (
                                <div key={i} className="p-10 bg-white border border-slate-100 rounded-[40px] shadow-sm hover:shadow-xl transition-all group">
                                    <div className={`p-4 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600 w-fit mb-6 group-hover:scale-110 transition-transform`}>
                                        {stat.icon}
                                    </div>
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-1">{stat.label}</p>
                                    <h4 className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</h4>
                                </div>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-10 bg-slate-900 rounded-[48px] text-white">
                                <h5 className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-8 flex items-center gap-3">
                                    <BarChart3 size={18} className="text-indigo-400" />
                                    Monthly Spend Trend
                                </h5>
                                <div className="space-y-6">
                                    {analytics?.monthlySpend?.map((m: { month: string; amount: number }, i: number) => (
                                        <div key={i} className="space-y-2">
                                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                                                <span>{new Date(m.month).toLocaleString('default', { month: 'short', year: '2-digit' })}</span>
                                                <span className="text-indigo-400">₹{m.amount.toLocaleString()}</span>
                                            </div>
                                            <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                                <div 
                                                    className="h-full bg-indigo-500 rounded-full transition-all duration-1000" 
                                                    style={{ width: `${(m.amount / analytics.totalSpent) * 100}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                    {(!analytics?.monthlySpend || analytics.monthlySpend.length === 0) && (
                                        <p className="text-center py-10 text-slate-500 font-black uppercase tracking-widest text-[10px]">No historical data available</p>
                                    )}
                                </div>
                            </div>
                            <div className="p-10 bg-white border border-slate-100 rounded-[48px] flex flex-col items-center justify-center text-center">
                                <div className="p-6 bg-slate-50 rounded-full mb-6">
                                    <ShieldCheck size={48} className="text-emerald-500" />
                                </div>
                                <h5 className="text-xl font-black text-slate-900 tracking-tight uppercase italic mb-2">Supply Chain Health</h5>
                                <p className="text-xs text-slate-400 font-medium max-w-xs mx-auto mb-8">Your procurement logic is fully synchronized with real-time inventory adjustments.</p>
                                <div className="flex gap-4">
                                    <div className="px-6 py-2 bg-slate-50 rounded-2xl">
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Vendors</p>
                                        <p className="text-xl font-black text-slate-900">{analytics?.supplierCount || 0}</p>
                                    </div>
                                    <div className="px-6 py-2 bg-slate-50 rounded-2xl">
                                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Stock Impact</p>
                                        <p className="text-xl font-black text-emerald-600">+100%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal: New Purchase Order */}
            {isPOModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[40px] w-full max-w-4xl shadow-2xl p-10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-slate-900 text-white rounded-2xl shadow-xl">
                                    <ShoppingCart size={24} />
                                </div>
                                <h3 className="text-[32px] font-bold text-slate-900 tracking-tighter uppercase font-headline">New {domainContent.poLabel}</h3>
                            </div>
                            <button onClick={() => setIsPOModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-full text-slate-400"><X size={28} /></button>
                        </div>
                        <form onSubmit={handleCreatePO} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-slate-50 rounded-[32px] border border-slate-100">
                                <section className="space-y-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Supplier / Vendor</label>
                                        <select 
                                            required 
                                            value={poForm.supplierId} 
                                            onChange={e => setPOForm({...poForm, supplierId: e.target.value})}
                                            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-[20px] focus:ring-4 focus:ring-slate-500/5 outline-none font-bold text-slate-700 shadow-sm transition-all appearance-none"
                                        >
                                            <option value="">Select Vendor...</option>
                                            {suppliers.map(s => <option key={s.id} value={s.id}>{s.name.toUpperCase()}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Expected Arrival Date</label>
                                        <input 
                                            type="date" 
                                            required 
                                            value={poForm.expectedDate} 
                                            onChange={e => setPOForm({...poForm, expectedDate: e.target.value})}
                                            className="w-full px-6 py-4 bg-white border border-slate-200 rounded-[20px] focus:ring-4 focus:ring-slate-500/5 outline-none font-bold shadow-sm" 
                                        />
                                    </div>
                                </section>
                                <div className="space-y-2 h-full">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Internal Notes</label>
                                    <textarea 
                                        rows={5}
                                        value={poForm.notes}
                                        onChange={e => setPOForm({...poForm, notes: e.target.value})}
                                        placeholder="Special handling instructions..."
                                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-[20px] focus:ring-4 focus:ring-slate-500/5 outline-none font-medium text-slate-600 shadow-sm transition-all resize-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center justify-between">
                                    <h5 className="text-[10px] font-black uppercase text-slate-400 tracking-widest flex items-center gap-2">
                                        <Layers size={14} className="text-slate-800" /> Line Items
                                    </h5>
                                    <button 
                                        type="button" 
                                        onClick={addPOItem}
                                        className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-indigo-600 hover:bg-indigo-50 px-4 py-2 rounded-xl transition-all"
                                    >
                                        <Plus size={14} /> Add Product
                                    </button>
                                </div>
                                <div className="bg-white border border-slate-100 rounded-[32px] overflow-hidden shadow-sm">
                                    <table className="w-full text-left">
                                        <thead className="bg-slate-50/50 border-b">
                                            <tr>
                                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Product Specification</th>
                                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400 w-32">Qty</th>
                                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400 w-40">Estimate Price</th>
                                                <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400 text-right">Subtotal</th>
                                                <th className="px-6 py-4 w-12"></th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50">
                                            {poForm.items.map((item, idx) => (
                                                <tr key={idx} className="group hover:bg-slate-50/30 transition-colors">
                                                    <td className="p-4">
                                                        <select 
                                                            required
                                                            value={item.productId}
                                                            onChange={e => updatePOItem(idx, 'productId', e.target.value)}
                                                            className="w-full px-4 py-3 bg-slate-50/50 border-transparent rounded-xl text-sm font-bold outline-none transition-all appearance-none"
                                                        >
                                                            <option value="">Search Product...</option>
                                                            {products.map(p => <option key={p.id} value={p.id}>{p.name.toUpperCase()} (SKU: {p.sku})</option>)}
                                                        </select>
                                                    </td>
                                                    <td className="p-4">
                                                        <input 
                                                            type="number" 
                                                            required
                                                            value={item.quantity}
                                                            onChange={e => updatePOItem(idx, 'quantity', e.target.value)}
                                                            className="w-full px-4 py-3 bg-slate-50/50 border-transparent rounded-xl text-sm font-black outline-none text-center" 
                                                        />
                                                    </td>
                                                    <td className="p-4">
                                                        <div className="relative">
                                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs font-black">₹</span>
                                                            <input 
                                                                type="number" 
                                                                required
                                                                value={item.unitPrice}
                                                                onChange={e => updatePOItem(idx, 'unitPrice', e.target.value)}
                                                                className="w-full pl-8 pr-4 py-3 bg-slate-50/50 border-transparent rounded-xl text-sm font-black outline-none" 
                                                            />
                                                        </div>
                                                    </td>
                                                    <td className="p-4 text-right font-black text-slate-900 tracking-tighter">
                                                        ₹{(parseFloat(item.quantity) * parseFloat(item.unitPrice)).toLocaleString()}
                                                    </td>
                                                    <td className="p-4">
                                                        {poForm.items.length > 1 && (
                                                            <button 
                                                                type="button" 
                                                                onClick={() => { const itms = [...poForm.items]; itms.splice(idx, 1); setPOForm({...poForm, items: itms}); }}
                                                                className="p-2 text-slate-300 hover:text-rose-500 rounded-lg"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        )}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 pt-6 border-t border-slate-50">
                                <div>
                                    <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-1 pl-1">Estimated Commitment</p>
                                    <h4 className="text-4xl font-headline font-bold text-slate-900 tracking-tighter">
                                        ₹{poForm.items.reduce((acc, i) => acc + (parseFloat(i.quantity) * parseFloat(i.unitPrice)), 0).toLocaleString()}
                                    </h4>
                                </div>
                                <div className="flex items-center gap-4 w-full md:w-auto">
                                    <button 
                                        type="button" 
                                        onClick={() => setIsPOModalOpen(false)}
                                        className="px-8 py-4 text-slate-400 font-bold uppercase tracking-widest text-[10px] hover:text-slate-600 transition-all"
                                    >
                                        Discard Order
                                    </button>
                                    <button 
                                        type="submit" 
                                        disabled={submitting}
                                        className="px-10 py-5 bg-slate-900 text-white rounded-[24px] font-black shadow-2xl hover:scale-[1.02] shadow-slate-200 transition-all text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-3"
                                    >
                                        {submitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={20} />}
                                        Initialize Procurement
                                    </button>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Process GRN (Stock Receipt) */}
            {isGRNModalOpen && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[40px] w-full max-w-4xl shadow-2xl p-10 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-emerald-500 text-white rounded-2xl shadow-xl">
                                    <Truck size={24} />
                                </div>
                                <h3 className="text-[32px] font-bold text-slate-900 tracking-tighter uppercase font-headline">{domainContent.grnLabel} Processing</h3>
                            </div>
                            <button onClick={() => setIsGRNModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-full text-slate-400"><X size={28} /></button>
                        </div>
                        <form onSubmit={handleCreateGRN} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 bg-slate-50 rounded-[32px] border border-slate-100">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Physical Arrival Date</label>
                                    <input 
                                        type="date" 
                                        required 
                                        value={grnForm.receivedDate} 
                                        onChange={e => setGRNForm({...grnForm, receivedDate: e.target.value})}
                                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-[20px] focus:ring-4 focus:ring-emerald-500/5 outline-none font-bold shadow-sm" 
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Inspector Notes</label>
                                    <input 
                                        value={grnForm.notes}
                                        onChange={e => setGRNForm({...grnForm, notes: e.target.value})}
                                        placeholder="Box damage, partial delivery notes..."
                                        className="w-full px-6 py-4 bg-white border border-slate-200 rounded-[20px] shadow-sm font-medium outline-none"
                                    />
                                </div>
                            </div>
                            <div className="bg-white border border-slate-100 rounded-[32px] overflow-hidden">
                                <table className="w-full text-left">
                                    <thead className="bg-slate-50/50 border-b">
                                        <tr>
                                            <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Product</th>
                                            <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Ordered</th>
                                            <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400 w-32">Received</th>
                                            <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Batch / Lot #</th>
                                            <th className="px-6 py-4 text-[9px] font-black uppercase tracking-widest text-slate-400">Expiry</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-50">
                                        {grnForm.items.map((item, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50/30">
                                                <td className="p-4 font-bold text-slate-700 uppercase text-xs">{item.productName}</td>
                                                <td className="p-4 font-black text-slate-400 text-xs">{item.orderedQty}</td>
                                                <td className="p-4">
                                                    <input 
                                                        type="number" 
                                                        required
                                                        value={item.quantityReceived}
                                                        onChange={e => { const itms = [...grnForm.items]; itms[idx].quantityReceived = e.target.value; setGRNForm({...grnForm, items: itms}); }}
                                                        className="w-full px-4 py-2 bg-emerald-50 rounded-lg text-sm font-black text-center text-emerald-700 outline-none" 
                                                    />
                                                </td>
                                                <td className="p-4">
                                                    <input 
                                                        placeholder="LOT-123"
                                                        value={item.batchNumber}
                                                        onChange={e => { const itms = [...grnForm.items]; itms[idx].batchNumber = e.target.value; setGRNForm({...grnForm, items: itms}); }}
                                                        className="w-full px-4 py-2 bg-slate-50 rounded-lg text-[10px] font-black uppercase tracking-widest outline-none" 
                                                    />
                                                </td>
                                                <td className="p-4">
                                                    <input 
                                                        type="date"
                                                        value={item.expiryDate}
                                                        onChange={e => { const itms = [...grnForm.items]; itms[idx].expiryDate = e.target.value; setGRNForm({...grnForm, items: itms}); }}
                                                        className="w-full px-2 py-2 bg-slate-50 rounded-lg text-[10px] font-black outline-none" 
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            <div className="flex justify-end gap-4">
                                <button type="button" onClick={() => setIsGRNModalOpen(false)} className="px-8 py-4 text-slate-400 font-bold uppercase tracking-widest text-[10px]">Cancel Receipt</button>
                                <button type="submit" className="px-10 py-5 bg-emerald-600 text-white rounded-[24px] font-black shadow-xl shadow-emerald-100 hover:scale-[1.02] transition-all text-xs tracking-widest uppercase flex items-center gap-2">
                                    <Truck size={20} /> Finalize Stock Loading
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Record Payment */}
            {isPaymentModalOpen && selectedInvoice && (
                <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[40px] w-full max-w-lg shadow-2xl p-10 animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between mb-8">
                            <div className="flex items-center gap-4">
                                <div className="p-4 bg-indigo-600 text-white rounded-2xl shadow-xl">
                                    <Wallet size={24} />
                                </div>
                                <h3 className="text-[28px] font-bold text-slate-900 tracking-tighter uppercase font-headline">Disburse Payment</h3>
                            </div>
                            <button onClick={() => setIsPaymentModalOpen(false)} className="p-3 hover:bg-slate-50 rounded-full text-slate-400"><X size={28} /></button>
                        </div>
                        <form onSubmit={handleRecordPayment} className="space-y-6">
                            <div className="bg-slate-50 p-6 rounded-[32px] mb-6 space-y-2 border border-slate-100">
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Target Liability</p>
                                <h4 className="text-xl font-black text-slate-800 uppercase">Inv #{selectedInvoice.invoiceNumber}</h4>
                                <div className="flex justify-between items-end pt-2">
                                    <p className="text-xs font-bold text-slate-400 uppercase">Remaining Due</p>
                                    <p className="text-2xl font-black text-rose-600 tracking-tighter">₹{selectedInvoice.dueAmount.toLocaleString()}</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Payment Amount</label>
                                    <input 
                                        type="number" 
                                        required 
                                        value={paymentForm.amount} 
                                        onChange={e => setPaymentForm({...paymentForm, amount: e.target.value})}
                                        className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl font-black text-2xl tracking-tighter outline-none focus:bg-white focus:ring-4 focus:ring-indigo-500/5 transition-all" 
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Method</label>
                                        <select 
                                            value={paymentForm.paymentMode}
                                            onChange={e => setPaymentForm({...paymentForm, paymentMode: e.target.value as PaymentMode})}
                                            className="w-full px-4 py-4 bg-slate-50 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none"
                                        >
                                            <option value={PaymentMode.CASH}>Cash</option>
                                            <option value={PaymentMode.UPI}>UPI (Digital)</option>
                                            <option value={PaymentMode.BANK_TRANSFER}>Bank Transfer</option>
                                            <option value={PaymentMode.CARD}>Credit Card</option>
                                        </select>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-[10px] font-black uppercase text-slate-400 tracking-widest pl-1">Reference #</label>
                                        <input 
                                            value={paymentForm.referenceNumber}
                                            onChange={e => setPaymentForm({...paymentForm, referenceNumber: e.target.value})}
                                            placeholder="UTR-XXXX"
                                            className="w-full px-4 py-4 bg-slate-50 rounded-2xl font-black text-[10px] uppercase tracking-widest outline-none" 
                                        />
                                    </div>
                                </div>
                            </div>
                            <button 
                                type="submit" 
                                className="w-full py-5 bg-indigo-600 text-white rounded-[24px] font-black shadow-xl shadow-indigo-100 hover:scale-[1.02] active:scale-[0.98] transition-all text-xs tracking-widest uppercase flex items-center justify-center gap-3"
                            >
                                {submitting ? <Loader2 className="animate-spin" /> : <Wallet size={20} />}
                                Confirm Settlement
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
