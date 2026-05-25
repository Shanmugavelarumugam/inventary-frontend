'use client';

import React, { useState, useEffect, useRef } from 'react';
import { 
    Search, 
    ShoppingCart, 
    User, 
    Trash2, 
    CreditCard, 
    Banknote as Cash,
    CheckCircle2,
    X,
    Loader2,
    ScanLine,
    Tag,
    Minus,
    Package,
    Plus,
    Wallet,
    Printer
} from 'lucide-react';
import SalesService, { Customer, PaymentMethod, Invoice } from '@/lib/api/sales';
import InventoryService, { Product } from '@/lib/api/inventory';

export default function POSPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [showReceipt, setShowReceipt] = useState<Invoice | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    // POS Cart State
    const [cart, setCart] = useState<{ product: Product; quantity: number; batch?: string }[]>([]);
    const [selectedCustomerId, setSelectedCustomerId] = useState('');
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.CASH);
    const [discount, setDiscount] = useState(0);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [prodData, custData] = await Promise.all([
                InventoryService.getProducts(),
                SalesService.getCustomers()
            ]);
            setProducts(prodData.items || []);
            setCustomers(custData);
        } catch (error) {
            console.error('Failed to fetch POS data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
        // Global barcode listener could be added here
    }, []);

    const addToCart = (product: Product) => {
        const existing = cart.find(item => item.product.id === product.id);
        if (existing) {
            setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setCart([...cart, { product, quantity: 1 }]);
        }
        setSearchTerm('');
        searchInputRef.current?.focus();
    };

    const updateQuantity = (productId: string, delta: number) => {
        setCart(cart.map(item => {
            if (item.product.id === productId) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const removeFromCart = (productId: string) => {
        setCart(cart.filter(item => item.product.id !== productId));
    };

    const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
    const taxTotal = subtotal * 0.18; // 18% GST default
    const grandTotal = subtotal + taxTotal - Number(discount);

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        setSubmitting(true);
        try {
            const saleData = {
                customerId: selectedCustomerId || undefined,
                paymentMethod,
                discountAmount: Number(discount),
                items: cart.map(item => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    unitPrice: item.product.price,
                    taxRate: 18
                })),
                source: 'POS'
            };
            const invoice = await SalesService.processSale(saleData);
            setShowReceipt(invoice);
            setCart([]);
            setDiscount(0);
            setSelectedCustomerId('');
            fetchData();
        } catch {
            alert('Checkout failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode?.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 12);

    return (
        <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Left: Product Picker & Catalog */}
            <div className="flex-1 space-y-6">
                <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
                    <div className="relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={24} />
                        <input
                            ref={searchInputRef}
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Scan Barcode or Search Products..."
                            className="w-full pl-16 pr-6 py-6 bg-slate-50 border border-slate-100 rounded-[28px] text-xl font-black focus:ring-8 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all placeholder:text-slate-300 shadow-inner"
                            autoFocus
                        />
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-teal-50 text-teal-600 rounded-2xl animate-pulse">
                            <ScanLine size={24} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {loading ? (
                        Array(12).fill(0).map((_, i) => <div key={i} className="aspect-square bg-slate-50 rounded-[32px] animate-pulse border border-slate-100"></div>)
                    ) : filteredProducts.map((p) => (
                        <button 
                            key={p.id}
                            onClick={() => addToCart(p)}
                            disabled={p.stockQty <= 0}
                            className="bg-white border border-slate-100 rounded-[32px] p-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all text-left flex flex-col justify-between group disabled:opacity-50 disabled:grayscale relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-all pointer-events-none">
                                <Plus className="text-teal-500" size={32} />
                            </div>
                            
                            <div>
                                <div className="size-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 mb-6 transition-colors">
                                    <Package size={24} />
                                </div>
                                <h4 className="font-black text-slate-900 group-hover:text-teal-600 transition-colors uppercase truncate text-base leading-tight">{p.name}</h4>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${p.stockQty < 10 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-500'}`}>
                                        Stock: {p.stockQty}
                                    </span>
                                    {p.sku && <span className="text-[10px] font-black text-slate-300 uppercase truncate">SKU: {p.sku}</span>}
                                </div>
                            </div>
                            
                            <div className="mt-6 flex items-center justify-between">
                                <span className="font-black text-slate-900 tracking-tighter text-2xl">₹{p.price}</span>
                                <div className="size-10 bg-teal-600 text-white rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all shadow-lg shadow-teal-600/20">
                                    <Plus size={20} />
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Right: Checkout Sidecar */}
            <div className="w-full lg:w-[480px] flex flex-col gap-6">
                <div className="bg-slate-900 rounded-[48px] p-8 shadow-2xl flex flex-col flex-1 text-white border border-slate-800 sticky top-8 max-h-[calc(100vh-120px)] overflow-hidden">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <div className="size-12 bg-teal-500/10 rounded-2xl flex items-center justify-center">
                                <ShoppingCart className="text-teal-400" size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-black tracking-tight uppercase leading-none">Cart</h3>
                                <p className="text-[10px] font-black text-teal-500/50 uppercase tracking-[0.2em] mt-1">{cart.length} ITEMS ADDED</p>
                            </div>
                        </div>
                        <button 
                            onClick={() => setCart([])}
                            className="p-3 text-slate-500 hover:text-rose-400 hover:bg-rose-400/10 rounded-2xl transition-all"
                        >
                            <Trash2 size={24} />
                        </button>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto space-y-3 mb-8 pr-2 custom-scrollbar">
                        {cart.length === 0 ? (
                            <div className="h-48 flex flex-col items-center justify-center text-slate-700 gap-4 border-4 border-dashed border-slate-800/50 rounded-[40px]">
                                <Package size={48} className="opacity-20" />
                                <p className="text-[10px] font-black uppercase tracking-[0.3em]">Empty</p>
                            </div>
                        ) : cart.map((item) => (
                            <div key={item.product.id} className="bg-slate-800/40 border border-slate-800/50 p-4 rounded-[28px] flex items-center gap-4 relative group">
                                <div className="size-14 bg-slate-800 rounded-2xl flex items-center justify-center font-black text-teal-400 text-xl border border-slate-700">{item.product.name.charAt(0).toUpperCase()}</div>
                                <div className="flex-1 min-w-0">
                                    <h5 className="font-black text-sm uppercase truncate leading-tight">{item.product.name}</h5>
                                    <p className="text-[10px] font-black text-slate-500 tracking-widest mt-1">₹{item.product.price} / unit</p>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-950 p-1.5 rounded-2xl border border-slate-800">
                                    <button onClick={() => updateQuantity(item.product.id, -1)} className="p-2 hover:text-teal-400 transition-colors bg-slate-900 rounded-xl"><Minus size={14} /></button>
                                    <span className="font-black text-base w-6 text-center">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.product.id, 1)} className="p-2 hover:text-teal-400 transition-colors bg-slate-900 rounded-xl"><Plus size={14} /></button>
                                </div>
                                <button onClick={() => removeFromCart(item.product.id)} className="absolute -top-3 -right-3 size-8 bg-rose-500 text-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center"><X size={14} /></button>
                            </div>
                        ))}
                    </div>

                    {/* Customer Selection & Discount */}
                    <div className="space-y-4 mb-8">
                        <div className="flex gap-4">
                            <div className="relative flex-1 group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-teal-400 transition-colors" size={20} />
                                <select 
                                    value={selectedCustomerId}
                                    onChange={(e) => setSelectedCustomerId(e.target.value)}
                                    className="w-full pl-12 pr-6 py-5 bg-slate-800 border border-slate-700/50 rounded-2xl text-sm font-black focus:ring-4 focus:ring-teal-500/10 focus:border-teal-400 outline-none appearance-none cursor-pointer uppercase transition-all"
                                >
                                    <option value="">Walk-in Customer</option>
                                    {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                </select>
                            </div>
                            <div className="relative w-32">
                                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                                <input 
                                    type="number"
                                    placeholder="Disc"
                                    value={discount || ''}
                                    onChange={(e) => setDiscount(Number(e.target.value))}
                                    className="w-full pl-11 pr-4 py-5 bg-slate-800 border border-slate-700/50 rounded-2xl text-sm font-black focus:ring-4 focus:ring-teal-500/10 focus:border-teal-400 outline-none transition-all placeholder:text-slate-600"
                                />
                            </div>
                        </div>

                        <div className="flex gap-2">
                            {[
                                { id: PaymentMethod.CASH, icon: <Cash size={18} />, label: 'Cash' },
                                { id: PaymentMethod.CARD, icon: <CreditCard size={18} />, label: 'Card' },
                                { id: PaymentMethod.UPI, icon: <Wallet size={18} />, label: 'UPI' }
                            ].map((m) => (
                                <button
                                    key={m.id}
                                    onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                                    className={`flex-1 py-5 rounded-[24px] flex flex-col items-center gap-2 transition-all border-2 ${paymentMethod === m.id ? 'bg-teal-500 border-teal-400 text-slate-900 shadow-xl shadow-teal-500/20 scale-105 sticky top-0' : 'bg-slate-800 border-transparent text-slate-500 hover:bg-slate-750'}`}
                                >
                                    {m.icon}
                                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">{m.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-4 pt-8 border-t border-slate-800 bg-slate-900">
                        <div className="flex justify-between items-center text-slate-500 font-black text-[10px] px-2 uppercase tracking-[0.2em]">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-500 font-black text-[10px] px-2 uppercase tracking-[0.2em]">
                            <span>Tax (GST 18%)</span>
                            <span className="text-teal-500">+ ₹{taxTotal.toFixed(2)}</span>
                        </div>
                        {discount > 0 && (
                            <div className="flex justify-between items-center text-rose-400 font-black text-[10px] px-2 uppercase tracking-[0.2em]">
                                <span>Discount</span>
                                <span>- ₹{discount.toFixed(2)}</span>
                            </div>
                        )}
                        <div className="flex justify-between items-center pt-2 px-2">
                            <span className="text-2xl font-black uppercase tracking-tighter italic">Total</span>
                            <span className="text-5xl font-black text-teal-400 tracking-tighter">₹{grandTotal.toFixed(2)}</span>
                        </div>

                        <button 
                            onClick={handleCheckout}
                            disabled={submitting || cart.length === 0}
                            className="w-full mt-6 py-6 bg-teal-500 text-slate-950 rounded-[28px] font-black uppercase tracking-[0.3em] hover:bg-teal-400 active:scale-[0.98] transition-all flex items-center justify-center gap-4 disabled:opacity-30 disabled:grayscale text-base shadow-2xl shadow-teal-500/20"
                        >
                            {submitting ? <Loader2 className="animate-spin" /> : <CheckCircle2 size={24} />}
                            {submitting ? 'Processing...' : 'Complete Transaction'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Receipt Modal */}
            {showReceipt && (
                <div className="fixed inset-0 bg-slate-950/95 backdrop-blur-xl z-[100] flex items-center justify-center p-4 overflow-y-auto">
                    <div className="bg-white rounded-[60px] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500 flex flex-col my-auto">
                        <div className="bg-teal-600 p-12 text-white text-center space-y-4 relative">
                            <button 
                                onClick={() => setShowReceipt(null)}
                                className="absolute top-8 right-8 size-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all"
                            >
                                <X size={20} />
                            </button>
                            <div className="size-24 bg-white/20 rounded-[32px] flex items-center justify-center mx-auto mb-6 backdrop-blur-md">
                                <CheckCircle2 size={48} className="text-white" />
                            </div>
                            <h3 className="text-4xl font-black tracking-tight uppercase leading-none">Success</h3>
                            <p className="text-teal-100 font-black uppercase tracking-[0.3em] text-xs opacity-70">Invoice #{showReceipt.invoiceNumber}</p>
                        </div>
                        
                        <div className="p-12 space-y-10">
                            <div className="text-center space-y-2">
                                <p className="text-slate-400 font-black uppercase text-[10px] tracking-[0.4em]">Payment Received</p>
                                <h1 className="text-7xl font-black text-slate-900 tracking-tighter">₹{showReceipt.totalAmount}</h1>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-slate-50 p-6 rounded-[32px] text-center">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mode</p>
                                    <p className="text-lg font-black text-slate-900 uppercase">{showReceipt.paymentMethod}</p>
                                </div>
                                <div className="bg-slate-50 p-6 rounded-[32px] text-center">
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Items</p>
                                    <p className="text-lg font-black text-slate-900 uppercase">{showReceipt.items.length}</p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <button className="w-full py-6 bg-slate-900 text-white rounded-[32px] font-black uppercase tracking-[0.3em] text-sm flex items-center justify-center gap-3 hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200">
                                    <Printer size={20} />
                                    Print Receipt
                                </button>
                                <button 
                                    onClick={() => setShowReceipt(null)} 
                                    className="w-full py-6 bg-white text-slate-400 rounded-[32px] font-black uppercase tracking-[0.3em] text-[10px] hover:bg-slate-50 transition-all"
                                >
                                    New Transaction
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
