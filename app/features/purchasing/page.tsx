import Link from 'next/link';
import { ShoppingCart, CheckCircle, ArrowRight, ShieldCheck, TrendingDown } from 'lucide-react';

export default function PurchasingFeaturePage() {
  return (
    <div className="min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-100/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-600 font-semibold text-sm mb-6 border border-emerald-100">
                <ShoppingCart className="w-4 h-4" />
                Purchasing Management
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                Master your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-500">supply chain</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10">
                Optimizing your purchasing means never running out of stock while keeping holding costs at a minimum. Viyan Inventory completely automates your reordering workflow.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-600 shadow-xl shadow-blue-500/20 hover:scale-105">
                  Try Purchasing Free
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl bg-white border border-slate-200 px-8 font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300">
                  Talk to Sales
                </Link>
              </div>
            </div>
            
            {/* Abstract visual representation */}
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative rounded-3xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-8 shadow-2xl overflow-hidden flex flex-col justify-end transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 mb-4 shadow-lg">
                  <div className="w-8 h-8 rounded-full bg-emerald-300 mb-4 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-emerald-700" />
                  </div>
                  <div className="w-3/4 h-3 bg-white/40 rounded-full mb-3"></div>
                  <div className="w-1/2 h-3 bg-white/20 rounded-full"></div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-xl transform translate-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-slate-800">Purchase Order #4092</div>
                    <div className="text-xs font-semibold px-2 py-1 bg-amber-100 text-amber-700 rounded-full">Pending</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">Vendor</span>
                      <span className="text-sm font-semibold text-slate-700">TechSupplies Inc</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                      <span className="text-sm text-slate-500">Total</span>
                      <span className="text-sm font-bold text-slate-900">$12,450.00</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Reduce Holding Costs</h3>
              <p className="text-slate-600 leading-relaxed">Forecast exactly what you need with auto-calculated reorder points to avoid dead stock.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-600 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Vendor Management</h3>
              <p className="text-slate-600 leading-relaxed">Centralize all your vendor details, price lists, and past performance metrics in a single hub.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <ArrowRight className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Automated Routing</h3>
              <p className="text-slate-600 leading-relaxed">Purchase orders are automatically generated and routed for approval to the right team members.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
