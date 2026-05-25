import Link from 'next/link';
import { Package, Smartphone, AlertTriangle, History } from 'lucide-react';

export default function InventoryFeaturePage() {
  return (
    <div className="min-h-screen pb-24">
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-600 font-semibold text-sm mb-6 border border-indigo-100">
                <Package className="w-4 h-4" />
                Inventory Management
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                Know what&apos;s in stock, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">always.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10">
                Track products with extreme precision using batch, serial, and expiration date tracking. Automate low stock alerts and always guarantee product availability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-600 shadow-xl shadow-blue-500/20 hover:scale-105">
                  Try Inventory Free
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl bg-white border border-slate-200 px-8 font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300">
                  Talk to Sales
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative rounded-3xl bg-gradient-to-tr from-indigo-500 to-purple-600 p-8 shadow-2xl overflow-hidden flex flex-col justify-center transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                {/* Simulated Data Grid */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative z-10">
                  <div className="bg-slate-50 px-5 py-3 border-b border-slate-100 flex justify-between font-semibold text-xs text-slate-400">
                    <div>PRODUCT</div>
                    <div>STOCK</div>
                  </div>
                  <div className="px-5 py-4 border-b border-slate-50 flex justify-between items-center group cursor-pointer hover:bg-indigo-50/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center"><Package className="w-5 h-5 text-indigo-500"/></div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm">Wireless Earbuds</div>
                        <div className="text-xs text-slate-400">SKU: WE-092</div>
                      </div>
                    </div>
                    <div className="font-bold text-slate-800 text-right">
                      1,204
                      <div className="text-xs text-emerald-500">In Stock</div>
                    </div>
                  </div>

                  <div className="px-5 py-4 flex justify-between items-center group cursor-pointer hover:bg-red-50/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center"><AlertTriangle className="w-5 h-5 text-orange-500"/></div>
                      <div>
                        <div className="font-bold text-slate-800 text-sm">Smart Watch X</div>
                        <div className="text-xs text-slate-400">SKU: SWX-001</div>
                      </div>
                    </div>
                    <div className="font-bold text-slate-800 text-right">
                      12
                      <div className="text-xs text-orange-500">Reorder</div>
                    </div>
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
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                <Smartphone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Barcode Scanning</h3>
              <p className="text-slate-600 leading-relaxed">Instantly update stock counts and verify shipments using built-in mobile barcode scanning capability.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-6">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Low Stock Alerts</h3>
              <p className="text-slate-600 leading-relaxed">Get instantly notified when items dip below crucial thresholds, preventing stockouts and lost revenue.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                <History className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Batch & Expirations</h3>
              <p className="text-slate-600 leading-relaxed">Perfect for food, medical, and cosmetics fields. Track item histories and ensure older stock goes out first.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
