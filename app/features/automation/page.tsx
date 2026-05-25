import Link from 'next/link';
import { RefreshCw, Zap, Sliders, PlayCircle } from 'lucide-react';

export default function AutomationFeaturePage() {
  return (
    <div className="min-h-screen pb-24">
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-x-0 top-0 h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-100/40 via-transparent to-transparent -z-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 text-amber-600 font-semibold text-sm mb-6 border border-amber-100">
                <RefreshCw className="w-4 h-4" />
                Workflow Automation
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight mb-8">
                Run your business on <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-500">autopilot.</span>
              </h1>
              <p className="text-xl text-slate-600 leading-relaxed mb-10">
                Stop doing manual data entry. Use our powerful if-this-then-that engine to automate reordering, routing, tagging, and emails seamlessly.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-xl bg-blue-600 px-8 font-semibold text-white transition-all hover:bg-blue-500 focus:ring-2 focus:ring-blue-600 shadow-xl shadow-blue-500/20 hover:scale-105">
                  Automate For Free
                </Link>
                <Link href="/contact" className="inline-flex h-12 items-center justify-center rounded-xl bg-white border border-slate-200 px-8 font-semibold text-slate-700 transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300">
                  Talk to Sales
                </Link>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square max-w-md mx-auto relative rounded-3xl bg-gradient-to-tr from-amber-400 to-orange-500 p-8 shadow-2xl overflow-hidden flex flex-col justify-center transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                
                {/* Node Graph Mockup */}
                <div className="relative z-10 flex flex-col items-center gap-4">
                  
                  {/* Trigger Node */}
                  <div className="w-full bg-white rounded-xl p-4 shadow-lg flex items-center justify-between border-l-4 border-l-rose-500">
                    <div className="flex items-center gap-3">
                      <div className="bg-rose-100 p-2 rounded-lg text-rose-500"><Zap className="w-4 h-4"/></div>
                      <span className="font-bold text-slate-800 text-sm">When stock drops below 10</span>
                    </div>
                  </div>

                  {/* Connect Line */}
                  <div className="w-0.5 h-6 bg-white/50"></div>

                  {/* Action Node */}
                  <div className="w-11/12 bg-white rounded-xl p-4 shadow-lg flex items-center justify-between border-l-4 border-l-amber-500">
                    <div className="flex items-center gap-3">
                      <div className="bg-amber-100 p-2 rounded-lg text-amber-500"><RefreshCw className="w-4 h-4"/></div>
                      <span className="font-bold text-slate-800 text-sm">Create Purchase Order</span>
                    </div>
                  </div>

                  {/* Connect Line */}
                  <div className="w-0.5 h-6 bg-white/50"></div>

                  {/* Action Node 2 */}
                  <div className="w-10/12 bg-white rounded-xl p-4 shadow-lg flex items-center justify-between border-l-4 border-l-blue-500">
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-100 p-2 rounded-lg text-blue-500"><PlayCircle className="w-4 h-4"/></div>
                      <span className="font-bold text-slate-800 text-sm">Notify Manager via Slack</span>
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
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center mb-6">
                <Sliders className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Custom Rules Engine</h3>
              <p className="text-slate-600 leading-relaxed">Build exactly what you need without coding. Create complex conditional operators directly from the dashboard.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Instant Execution</h3>
              <p className="text-slate-600 leading-relaxed">Rules run in real-time as orders process. Never miss a low stock window or delay a VIP customer&apos;s shipment.</p>
            </div>
            <div className="space-y-4 p-6 rounded-3xl hover:bg-slate-50 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                <PlayCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">3rd Party Webhooks</h3>
              <p className="text-slate-600 leading-relaxed">Send payloads to virtually any software when a rule triggers. Integrate easily with Zapier or custom platforms.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
