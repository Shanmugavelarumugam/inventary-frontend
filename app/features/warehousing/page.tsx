import Link from 'next/link';
import { Box, Layers, MapPin, Truck } from 'lucide-react';

export default function WarehousingFeaturePage() {
  return (
    <div className="min-h-screen pb-24">
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-600 font-semibold text-sm mb-6 border border-blue-100">
                <Box className="w-4 h-4" />
                Warehousing
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                Absolute <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-500">location control</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10">
                Map out your entire warehouse down to the aisle, rack, and bin. Transfer stock effortlessly and perform lightning-fast cycle counts with our mobile-friendly interface.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-600 shadow-xl shadow-blue-500/20 hover:scale-105">
                  Try Warehousing Free
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl bg-white border border-slate-200 px-8 font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300">
                  Talk to Sales
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative rounded-3xl bg-gradient-to-tr from-blue-500 to-cyan-400 p-8 shadow-2xl overflow-hidden flex flex-col justify-end transform -rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 mb-4 shadow-lg flex gap-4">
                  <div className="flex-1 bg-white/20 rounded-xl h-24 flex flex-col justify-end p-3">
                    <div className="font-bold text-white text-lg">Zone A</div>
                    <div className="text-blue-100 text-xs text-opacity-80">92% Capacity</div>
                  </div>
                  <div className="flex-1 bg-white/10 rounded-xl h-24 border border-white/20 flex flex-col justify-end p-3">
                    <div className="font-bold text-white text-lg">Zone B</div>
                    <div className="text-blue-100 text-xs text-opacity-80">45% Capacity</div>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 shadow-xl transform translate-y-4">
                  <div className="flex justify-between items-center mb-4">
                    <div className="font-bold text-slate-800">Transfer Request</div>
                    <div className="text-xs font-semibold px-2 py-1 bg-blue-100 text-blue-700 rounded-full">In Transit</div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center"><MapPin className="w-4 h-4 text-slate-500"/></div>
                      <div>
                        <div className="text-xs text-slate-500 font-semibold cursor-default">FROM</div>
                        <div className="text-sm font-bold text-slate-900">Main Warehouse • Aisle 4</div>
                      </div>
                    </div>
                    <div className="w-0.5 h-6 bg-slate-200 ml-4"></div>
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center"><MapPin className="w-4 h-4 text-blue-500"/></div>
                      <div>
                        <div className="text-xs text-slate-500 font-semibold cursor-default">TO</div>
                        <div className="text-sm font-bold text-slate-900">Retail Store #1 • Storage</div>
                      </div>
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
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Bin-Level Tracking</h3>
              <p className="text-slate-600 leading-relaxed">Know exactly where every SKU is stored, down to the exact shelf and bin coordinates.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-cyan-100 text-cyan-600 flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Multi-Warehouse</h3>
              <p className="text-slate-600 leading-relaxed">Manage infinite locations globally from a single dashboard, with distinct rules for each.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                <Truck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Stock Transfers</h3>
              <p className="text-slate-600 leading-relaxed">Easily coordinate internal shipments between your warehouses, with full transit tracking.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
