'use client';

import React, { useState, useEffect } from 'react';
import { 
    Search, 
    ShoppingCart, 
    User, 
    Plus, 
    Trash2, 
    CreditCard, 
    Wallet, 
    Banknote as Cash,
    CheckCircle2,
    X,
    Loader2,
    ScanLine,
    Tag,
    History,
    Receipt,
    Minus,
    Package,
    ArrowRight,
    Printer
} from 'lucide-react';
import SalesService, { Customer, PaymentMethod, Invoice } from '@/lib/api/sales';
import InventoryService, { Product } from '@/lib/api/inventory';
import { useAuth } from '@/hooks/useAuth';

export default function SalesPage() {
    const { user } = useAuth();
    const [products, setProducts] = useState<Product[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const [showReceipt, setShowReceipt] = useState<Invoice | null>(null);

    // POS Cart State
    const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);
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
            setProducts(prodData);
            setCustomers(custData);
        } catch (error) {
            console.error('Failed to fetch POS data:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const addToCart = (product: Product) => {
        const existing = cart.find(item => item.product.id === product.id);
        if (existing) {
            setCart(cart.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
        } else {
            setCart([...cart, { product, quantity: 1 }]);
        }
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

    const subtotal = cart.reduce((acc, item) => acc + (item.product.sellingPrice * item.quantity), 0);
    const taxTotal = subtotal * 0.18; // 18% GST default
    const grandTotal = subtotal + taxTotal - discount;

    const handleCheckout = async () => {
        if (cart.length === 0) return;
        setSubmitting(true);
        try {
            const saleData = {
                customerId: selectedCustomerId || undefined,
                paymentMethod,
                discountAmount: discount,
                items: cart.map(item => ({
                    productId: item.product.id,
                    quantity: item.quantity,
                    unitPrice: item.product.sellingPrice,
                    taxRate: 18
                }))
            };
            const invoice = await SalesService.processSale(saleData);
            setShowReceipt(invoice);
            setCart([]);
            setDiscount(0);
            setSelectedCustomerId('');
            fetchData();
        } catch (error) {
            alert('Checkout failed. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const filteredProducts = products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.barcode?.toLowerCase().includes(searchTerm.toLowerCase())
    ).slice(0, 8); // Show only top 8 for UI performance

    return (
        <div className="flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-160px)] animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Left: Product Picker & Catalog */}
            <div className="flex-1 space-y-6">
                <div className="bg-white border border-slate-200 rounded-[32px] p-6 shadow-sm">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-teal-600 transition-colors" size={24} />
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Scan Barcode or Search Products (e.g. Dolo, Nike, Milk)..."
                            className="w-full pl-14 pr-6 py-5 bg-slate-50 border border-slate-100 rounded-[28px] text-lg font-black focus:ring-4 focus:ring-teal-500/5 focus:bg-white focus:border-teal-600 outline-none transition-all placeholder:text-slate-300"
                            autoFocus
                        />
                        <div className="absolute right-6 top-1/2 -translate-y-1/2 p-2 bg-teal-50 text-teal-600 rounded-xl">
                            <ScanLine size={20} />
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {loading ? (
                        Array(8).fill(0).map((_, i) => <div key={i} className="aspect-square bg-slate-100 rounded-[32px] animate-pulse"></div>)
                    ) : filteredProducts.map((p) => (
                        <button 
                            key={p.id}
                            onClick={() => addToCart(p)}
                            disabled={p.stockQty <= 0}
                            className="bg-white border border-slate-100 rounded-[32px] p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left flex flex-col justify-between group disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <div>
                                <div className="size-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-teal-50 group-hover:text-teal-600 mb-4 transition-colors">
                                    <Package size={20} />
                                </div>
                                <h4 className="font-black text-slate-900 group-hover:text-teal-600 transition-colors uppercase truncate text-sm">{p.name}</h4>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">Stock: {p.stockQty}</p>
                            </div>
                            <div className="mt-4 flex items-center justify-between">
                                <span className="font-black text-slate-900 tracking-tighter text-lg">₹{p.sellingPrice}</span>
                                <div className="p-2 bg-teal-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Plus size={14} />
                                </div>
                            </div>
                        </button>
                    ))}
                    {filteredProducts.length === 0 && !loading && (
                        <div className="col-span-full py-20 text-center font-black text-slate-300 uppercase tracking-[0.4em]">Product not found</div>
                    ) }
                </div>
            </div>

            {/* Right: Checkout Sidecar */}
            <div className="w-full lg:w-[450px] flex flex-col gap-6">
                <div className="bg-slate-900 rounded-[48px] p-8 shadow-2xl flex flex-col flex-1 text-white border border-slate-800">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <ShoppingCart className="text-teal-400" />
                            <h3 className="text-2xl font-black tracking-tight uppercase">Checkout</h3>
                        </div>
                        <span className="bg-slate-800 px-4 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em]">{cart.length} ITEMS</span>
                    </div>

                    {/* Cart Items */}
                    <div className="flex-1 overflow-y-auto space-y-4 mb-8 pr-2 custom-scrollbar">
                        {cart.length === 0 ? (
                            <div className="h-40 flex flex-col items-center justify-center text-slate-600 gap-4 border-2 border-dashed border-slate-800 rounded-[32px]">
                                <Package size={40} />
                                <p className="text-[10px] font-black uppercase tracking-widest">Cart is empty</p>
                            </div>
                        ) : cart.map((item) => (
                            <div key={item.product.id} className="bg-slate-800/50 p-4 rounded-[24px] flex items-center gap-4 relative group">
                                <div className="size-12 bg-slate-800 rounded-xl flex items-center justify-center font-black text-teal-400">{item.product.name.charAt(0).toUpperCase()}</div>
                                <div className="flex-1 min-w-0">
                                    <h5 className="font-black text-sm uppercase truncate">{item.product.name}</h5>
                                    <p className="text-[10px] font-black text-slate-500 tracking-widest">₹{item.product.sellingPrice} / unit</p>
                                </div>
                                <div className="flex items-center gap-3 bg-slate-950 p-1 rounded-xl">
                                    <button onClick={() => updateQuantity(item.product.id, -1)} className="p-1 hover:text-teal-400 transition-colors"><Minus size={14} /></button>
                                    <span className="font-black text-sm w-4 text-center">{item.quantity}</span>
                                    <button onClick={() => updateQuantity(item.product.id, 1)} className="p-1 hover:text-teal-400 transition-colors"><Plus size={14} /></button>
                                </div>
                                <button onClick={() => removeFromCart(item.product.id)} className="absolute -top-2 -right-2 p-1.5 bg-rose-500 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"><X size={12} /></button>
                            </div>
                        ))}
                    </div>

                    {/* Customer Selection */}
                    <div className="space-y-4 mb-8">
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                            <select 
                                value={selectedCustomerId}
                                onChange={(e) => setSelectedCustomerId(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-slate-800 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-teal-500 outline-none appearance-none cursor-pointer"
                            >
                                <option value="">Walk-in Customer</option>
                                {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone || 'No phone'})</option>)}
                            </select>
                        </div>

                        <div className="flex gap-2">
                            {[
                                { id: PaymentMethod.CASH, icon: <Cash size={16} />, label: 'Cash' },
                                { id: PaymentMethod.CARD, icon: <CreditCard size={16} />, label: 'Card' },
                                { id: PaymentMethod.UPI, icon: <Wallet size={16} />, label: 'UPI' }
                            ].map((m) => (
                                <button
                                    key={m.id}
                                    onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                                    className={`flex-1 py-4 rounded-2xl flex flex-col items-center gap-2 transition-all border ${paymentMethod === m.id ? 'bg-teal-500 border-teal-400 text-white shadow-lg shadow-teal-500/20 scale-105' : 'bg-slate-800 border-transparent text-slate-400 hover:bg-slate-750'}`}
                                >
                                    {m.icon}
                                    <span className="text-[10px] font-black uppercase tracking-widest">{m.label}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Summary */}
                    <div className="space-y-4 pt-6 border-t border-slate-800">
                        <div className="flex justify-between items-center text-slate-400 font-bold text-xs px-2">
                            <span className="uppercase tracking-widest">Subtotal</span>
                            <span>₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-slate-400 font-bold text-xs px-2">
                            <span className="uppercase tracking-widest">Tax (GST 18%)</span>
                            <span>+ ₹{taxTotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center px-2">
                            <span className="text-xl font-black uppercase tracking-tighter">Total</span>
                            <span className="text-3xl font-black text-teal-400 tracking-tighter">₹{grandTotal.toFixed(2)}</span>
                        </div>

                        <button 
                            onClick={handleCheckout}
                            disabled={submitting || cart.length === 0}
                            className="w-full mt-4 py-6 bg-teal-500 text-slate-900 rounded-[28px] font-black uppercase tracking-[0.2em] hover:bg-teal-400 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:grayscale"
                        >
                            {submitting ? <Loader2 className="animate-spin" /> : <ArrowRight size={24} />}
                            {submitting ? 'Finalizing Invoice...' : 'Finish & Pay'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Receipt Modal */}
            {showReceipt && (
                <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[48px] w-full max-w-lg overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
                        <div className="bg-teal-600 p-8 text-white text-center space-y-2">
                            <div className="size-20 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <CheckCircle2 size={40} className="text-white" />
                            </div>
                            <h3 className="text-3xl font-black tracking-tight uppercase">Sale Finalized</h3>
                            <p className="text-teal-100 font-bold uppercase tracking-widest text-[10px]">Invoice #{showReceipt.invoiceNumber}</p>
                        </div>
                        
                        <div className="p-10 space-y-8">
                            <div className="flex justify-center flex-col items-center gap-2">
                                <p className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">Amount Collected</p>
                                <h1 className="text-5xl font-black text-slate-900 tracking-tighter">₹{showReceipt.totalAmount}</h1>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-4 border-y border-slate-50">
                                    <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Payment Mode</span>
                                    <span className="text-sm font-black text-slate-900 uppercase">{showReceipt.paymentMethod}</span>
                                </div>
                                <div className="flex justify-between items-center py-4 border-b border-slate-50">
                                    <span className="text-sm font-black text-slate-400 uppercase tracking-widest">Items Count</span>
                                    <span className="text-sm font-black text-slate-900">{showReceipt.items.length} Units</span>
                                </div>
                            </div>

                            <div className="flex gap-4">
                                <button 
                                    onClick={() => setShowReceipt(null)} 
                                    className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-[24px] font-black uppercase tracking-widest text-xs hover:bg-slate-200 transition-all"
                                >
                                    Dismiss
                                </button>
                                <button className="flex-1 py-5 bg-slate-900 text-white rounded-[24px] font-black uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                                    <Printer size={16} />
                                    Print Receipt
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
