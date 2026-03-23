import Link from 'next/link';
import { ScanLine, PieChart, Users, Receipt } from 'lucide-react';

export default function SalesFeaturePage() {
  return (
    <div className="min-h-screen pb-24">
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-rose-100/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-rose-50 text-rose-600 font-semibold text-sm mb-6 border border-rose-100">
                <ScanLine className="w-4 h-4" />
                Sales & Orders
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                Sell everywhere, <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500">sync instantly.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10">
                Process B2B and B2C sales orders perfectly. Generate professional invoices, handle returns, and sync across all your e-commerce channels without manual entry.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-600 shadow-xl shadow-blue-500/20 hover:scale-105">
                  Start Selling Better
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl bg-white border border-slate-200 px-8 font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300">
                  Talk to Sales
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative rounded-3xl bg-gradient-to-tr from-rose-500 to-pink-500 p-8 shadow-2xl overflow-hidden flex flex-col justify-center transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                {/* Invoice Mockup */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative z-10 p-6">
                  <div className="flex justify-between border-b border-slate-100 pb-4 mb-4">
                    <div>
                      <div className="text-xs text-slate-400 font-bold mb-1">INVOICE</div>
                      <div className="text-lg font-extrabold text-slate-800">#INV-9820</div>
                    </div>
                    <div className="text-right">
                      <div className="inline-block px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold mb-1">PAID</div>
                      <div className="text-2xl font-black text-rose-500">$4,250.00</div>
                    </div>
                  </div>
                  
                  <div className="flex gap-4 mb-6">
                    <div className="w-12 h-12 rounded-full bg-slate-100"></div>
                    <div>
                      <div className="font-bold text-slate-800 text-sm">Acme Corporation</div>
                      <div className="text-xs text-slate-500">acme.corp@example.com</div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="h-2 bg-slate-100 rounded-full w-full"></div>
                    <div className="h-2 bg-slate-100 rounded-full w-3/4"></div>
                    <div className="h-2 bg-slate-100 rounded-full w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-pink-100 text-pink-600 flex items-center justify-center mb-6">
                <Receipt className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Custom Invoices</h3>
              <p className="text-slate-600 leading-relaxed">Generate beautiful, fully professional invoices and quotes instantly styled with your unique brand logo.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-6">
                <PieChart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Multi-Channel Sync</h3>
              <p className="text-slate-600 leading-relaxed">Shopify, Amazon, Etsy. Sell on multiple stores and sync your stock inventory everywhere instantly to prevent overselling.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Customer CRM</h3>
              <p className="text-slate-600 leading-relaxed">Keep contact details, prior orders, and custom pricing models attached to every one of your clients.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
