import Link from 'next/link';
import { Activity, BarChart3, PieChart, TrendingUp } from 'lucide-react';

export default function AnalyticsFeaturePage() {
  return (
    <div className="min-h-screen pb-24">
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-100/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 text-purple-600 font-semibold text-sm mb-6 border border-purple-100">
                <Activity className="w-4 h-4" />
                Advanced Analytics
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                Data into <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-indigo-500">decisions.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10">
                Stop guessing. Identify your most profitable items, track inventory turnover, and predict future trends with gorgeous real-time dashboards and comprehensive custom reporting.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-600 shadow-xl shadow-blue-500/20 hover:scale-105">
                  View Analytics Free
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl bg-white border border-slate-200 px-8 font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300">
                  Talk to Sales
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative rounded-3xl bg-gradient-to-tr from-purple-600 to-indigo-500 p-8 shadow-2xl overflow-hidden flex flex-col justify-center transform hover:scale-105 transition-transform duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                {/* Chart Mockup */}
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden relative z-10 p-6 flex flex-col h-full justify-between">
                  <div className="flex justify-between items-start mb-8">
                    <div>
                      <div className="text-xs text-slate-400 font-bold mb-1 uppercase tracking-wider">Total Revenue</div>
                      <div className="text-2xl font-black text-slate-800">$184,200</div>
                    </div>
                    <div className="px-3 py-1 bg-emerald-100 text-emerald-700 font-bold rounded-full text-xs flex items-center gap-1">
                      <TrendingUp className="w-3 h-3" />
                      +24.5%
                    </div>
                  </div>
                  
                  {/* Bar Chart Representation */}
                  <div className="flex items-end justify-between gap-2 h-32 mt-auto">
                    {[40, 60, 45, 80, 50, 95, 70, 100].map((height, i) => (
                      <div key={i} className="w-full bg-slate-100 rounded-t-sm relative group">
                        <div 
                          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-purple-600 to-indigo-400 rounded-t-sm transition-all duration-1000" 
                          style={{height: `${height}%`}}>
                        </div>
                      </div>
                    ))}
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
              <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center mb-6">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Custom Dashboards</h3>
              <p className="text-slate-600 leading-relaxed">Drag and drop the exact widgets and key performance indicators your specific role needs to monitor.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center mb-6">
                <PieChart className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Deep Filtering</h3>
              <p className="text-slate-600 leading-relaxed">Slice your data by warehouse, salesperson, category, or vendor to find hidden profitability insights.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center mb-6">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Forecasting</h3>
              <p className="text-slate-600 leading-relaxed">Our ML engine uses historic velocity to accurately predict exactly when to purchase your highest risk items.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
