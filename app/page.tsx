import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowRight, 
  BarChart, 
  Box, 
  Package, 
  ScanLine, 
  Settings, 
  Truck 
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <div className="flex-1">
        <section className="relative overflow-hidden pt-36 pb-32 lg:pt-48 lg:pb-40">
          {/* Advanced Background Gradients */}
          <div className="absolute inset-x-0 top-0 h-[800px] overflow-hidden opacity-50 z-0">
            <div className="absolute -top-[200px] left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-300/40 via-indigo-100/10 to-transparent rounded-full blur-3xl pointer-events-none" />
            <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-300/30 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
          </div>
          
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col items-center text-center">
              
              {/* Animated Pill Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 border border-slate-200/50 shadow-sm backdrop-blur-md mb-8 animate-fade-in-up">
                <span className="flex h-2 w-2 rounded-full bg-blue-600 animate-pulse"></span>
                <span className="text-xs font-semibold text-slate-600 tracking-wide uppercase">Meet the new standard in stock control</span>
              </div>

              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5rem] font-extrabold tracking-tight text-slate-900 mb-8 leading-[1.1] max-w-5xl">
                Inventory management <br className="hidden md:block"/> 
                designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600">modern business</span>
              </h1>
              
              {/* Subheadline */}
              <p className="text-lg sm:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed mb-12 font-medium">
                Manage orders, track inventory, handle billing, and oversee warehouses. 
                One incredibly powerful software to run all your operations seamlessly.
              </p>

              {/* Call to Actions */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto">
                <Link 
                  href="/sign-up" 
                  className="group relative w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl bg-blue-600 px-8 text-base font-semibold text-white transition-all hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-xl blur opacity-30 group-hover:opacity-60 transition duration-500 group-hover:duration-200"></div>
                  <span className="relative flex items-center gap-2">
                    Get Started — It&apos;s Free
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                <Link 
                  href="/login" 
                  className="w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl bg-white px-8 text-base font-semibold text-slate-700 border border-slate-200/80 shadow-sm transition-all hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
                >
                  Explore Demo Account
                </Link>
              </div>
            </div>
            
            {/* Visual Glassmorphic Showcase */}
            <div className="mt-24 relative mx-auto max-w-6xl w-full">
              {/* Decorative background blur behind the mockup */}
              <div className="absolute inset-x-10 -bottom-10 h-1/2 bg-gradient-to-t from-blue-500/20 to-transparent blur-2xl rounded-full" />
              
              <div className="relative rounded-[2rem] border border-white/40 bg-white/40 shadow-2xl backdrop-blur-3xl overflow-hidden ring-1 ring-slate-900/5 aspect-[16/9] lg:aspect-[21/9] flex flex-col">
                
                {/* Mockup Top Bar */}
                <div className="h-14 border-b border-white/20 bg-white/30 backdrop-blur-md flex items-center px-6 gap-4">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-rose-400"></div>
                    <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <div className="flex-1 flex justify-center">
                    <div className="w-64 h-6 bg-white/40 rounded-md border border-white/20"></div>
                  </div>
                </div>

                {/* Mockup Content Grid */}
                <div className="flex-1 p-8 grid grid-cols-12 gap-8 items-start">
                  
                  {/* Sidebar Mockup */}
                  <div className="hidden md:flex col-span-3 flex-col gap-4">
                    <div className="h-8 w-3/4 bg-slate-200/50 rounded-lg"></div>
                    <div className="mt-4 flex flex-col gap-3">
                      <div className="h-6 w-full bg-slate-100/60 rounded-md"></div>
                      <div className="h-6 w-5/6 bg-slate-100/60 rounded-md"></div>
                      <div className="h-6 w-4/5 bg-slate-100/60 rounded-md"></div>
                      <div className="h-6 w-full bg-slate-100/60 rounded-md"></div>
                    </div>
                  </div>

                  {/* Main Content Mockup */}
                  <div className="col-span-12 md:col-span-9 flex flex-col gap-6">
                    <div className="flex justify-between items-center mb-2">
                      <div className="h-10 w-48 bg-slate-200/70 rounded-xl"></div>
                      <div className="h-10 w-24 bg-blue-500/20 rounded-xl border border-blue-500/20"></div>
                    </div>
                    
                    {/* Stats Cards Mockup */}
                    <div className="grid grid-cols-3 gap-6">
                      <div className="h-32 bg-white/60 rounded-2xl border border-white/50 shadow-sm shadow-blue-900/5"></div>
                      <div className="h-32 bg-white/60 rounded-2xl border border-white/50 shadow-sm shadow-blue-900/5"></div>
                      <div className="h-32 bg-white/60 rounded-2xl border border-white/50 shadow-sm shadow-blue-900/5"></div>
                    </div>

                    {/* Chart Mockup */}
                    <div className="h-48 bg-white/60 rounded-2xl border border-white/50 shadow-sm shadow-blue-900/5 mt-2 flex items-end p-6 gap-4">
                       <div className="w-full flex justify-between items-end h-full">
                         <div className="w-[8%] bg-blue-400/30 rounded-t-sm h-[40%]"></div>
                         <div className="w-[8%] bg-blue-400/40 rounded-t-sm h-[60%]"></div>
                         <div className="w-[8%] bg-indigo-500/50 rounded-t-sm h-[80%] shadow-[0_0_15px_rgba(99,102,241,0.3)] pointer-events-none"></div>
                         <div className="w-[8%] bg-blue-400/30 rounded-t-sm h-[50%]"></div>
                         <div className="w-[8%] bg-blue-400/20 rounded-t-sm h-[70%]"></div>
                         <div className="w-[8%] bg-blue-400/50 rounded-t-sm h-[90%] pointer-events-none"></div>
                         <div className="w-[8%] bg-blue-400/40 rounded-t-sm h-[65%]"></div>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Central Overlay Callout (The literal Box replacement) */}
                <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 backdrop-blur-[2px]">
                  <div className="flex flex-col items-center bg-white/90 p-6 rounded-3xl shadow-xl border border-white/60 transform rotate-1 transition-transform hover:rotate-0 hover:scale-105 duration-300">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white mb-4 shadow-lg shadow-indigo-500/30">
                      <BarChart size={32} className="stroke-[2]" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-800">Advanced Analytics Hub</h3>
                    <p className="text-sm font-medium text-slate-500 mt-1">Real-time inventory insights</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="relative py-32 bg-slate-50 overflow-hidden">
          {/* Decorative Section Background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent"></div>
          <div className="absolute -left-[30%] top-20 w-[60%] h-[600px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-200/40 via-transparent to-transparent opacity-60 blur-3xl rounded-full pointer-events-none"></div>
          <div className="absolute -right-[20%] bottom-0 w-[50%] h-[500px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-200/40 via-transparent to-transparent opacity-60 blur-3xl rounded-full pointer-events-none"></div>

          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="inline-block mb-4 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-bold tracking-wide uppercase">Core Capabilities</div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">scale operations</span>
              </h2>
              <p className="text-xl text-slate-600 font-medium">
                From startups to large-scale corporations, Viyan Inventory supports businesses 
                with tools built for speed, accuracy, and unprecedented growth.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-7xl mx-auto">
              
              {/* Feature 1: Order management */}
              <div className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden z-10">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-blue-50 rounded-full blur-2xl group-hover:bg-blue-100 transition-colors duration-500 -z-10"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-6 border border-blue-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Package className="text-blue-600 w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Order management</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Handle all your sales and purchases activities, manage invoices and bills, and track payments to keep deliveries strictly on time.
                </p>
                <Link href="#" className="inline-flex items-center text-sm font-bold text-blue-600 group/link">
                  Explore Orders 
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Feature 2: Warehouse management */}
              <div className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden z-10">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-indigo-400 to-indigo-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-indigo-50 rounded-full blur-2xl group-hover:bg-indigo-100 transition-colors duration-500 -z-10"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-100 to-indigo-50 flex items-center justify-center mb-6 border border-indigo-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Box className="text-indigo-600 w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Warehouse processing</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Control stock across different warehouses centrally. Track item movements, transfer stock seamlessly, and generate targeted reports.
                </p>
                <Link href="#" className="inline-flex items-center text-sm font-bold text-indigo-600 group/link">
                  View Warehouses 
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Feature 3: Barcode scanning */}
              <div className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden z-10">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-purple-400 to-purple-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-purple-50 rounded-full blur-2xl group-hover:bg-purple-100 transition-colors duration-500 -z-10"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center mb-6 border border-purple-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <ScanLine className="text-purple-600 w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Barcode scanning</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Compatible with modern barcode scanners. Effortlessly set up a barcode system and add SKUs, serials, and complex batch numbers.
                </p>
                <Link href="#" className="inline-flex items-center text-sm font-bold text-purple-600 group/link">
                  See Barcoding 
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Feature 4: Integrations */}
              <div className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:shadow-emerald-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden z-10">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 to-emerald-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-50 rounded-full blur-2xl group-hover:bg-emerald-100 transition-colors duration-500 -z-10"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center mb-6 border border-emerald-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Settings className="text-emerald-600 w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Deep Integrations</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Sell seamlessly on multiple digital platforms, integrate tightly with your CRM, and receive automated payments securely online.
                </p>
                <Link href="#" className="inline-flex items-center text-sm font-bold text-emerald-600 group/link">
                  View App Directory 
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Feature 5: Inventory tracking */}
              <div className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden z-10">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-amber-400 to-amber-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-amber-50 rounded-full blur-2xl group-hover:bg-amber-100 transition-colors duration-500 -z-10"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-100 to-amber-50 flex items-center justify-center mb-6 border border-amber-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Truck className="text-amber-600 w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Precision tracking</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Keep flawless track of spare parts, saleable items, and strict expiry dates with advanced serial and automated batch tracking.
                </p>
                <Link href="#" className="inline-flex items-center text-sm font-bold text-amber-600 group/link">
                  Explore Tracking 
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </div>

              {/* Feature 6: Custom Reports */}
              <div className="group relative bg-white rounded-3xl p-8 shadow-sm border border-slate-200/60 hover:shadow-2xl hover:shadow-rose-500/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden z-10">
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-400 to-rose-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-rose-50 rounded-full blur-2xl group-hover:bg-rose-100 transition-colors duration-500 -z-10"></div>
                
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-100 to-rose-50 flex items-center justify-center mb-6 border border-rose-200 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <BarChart className="text-rose-600 w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3 tracking-tight">Executive Reports</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  Instantly understand inventory aging, exact vendor payments, granular sales details, and overall inventory valuation at a glance.
                </p>
                <Link href="#" className="inline-flex items-center text-sm font-bold text-rose-600 group/link">
                  View Analytics 
                  <ArrowRight className="ml-1 w-4 h-4 group-hover/link:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>
            
            <div className="mt-20 text-center">
              <Link 
                href="/features" 
                className="group relative inline-flex h-14 items-center justify-center rounded-xl bg-white px-8 text-base font-bold text-slate-700 shadow-sm border border-slate-200 overflow-hidden transition-all hover:border-blue-500 hover:text-blue-600 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300"
              >
                <span className="relative flex items-center gap-2">
                  View all inventory management features
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
                <div className="absolute inset-0 h-full w-full bg-slate-50 opacity-0 transition-opacity group-hover:opacity-100 z-[-1]" />
              </Link>
            </div>
          </div>
        </section>
        {/* Social Proof Section */}
        <section className="py-12 border-y border-slate-200 bg-white overflow-hidden">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest mb-8">Trusted by fast-growing companies worldwide</p>
            <div className="flex flex-wrap justify-center items-center gap-12 sm:gap-20 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 rounded-full bg-slate-800"></div>Acme Corp</div>
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 rounded-sm bg-slate-800"></div>Globex</div>
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 rotate-45 bg-slate-800"></div>Soylent</div>
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 rounded-tl-xl rounded-br-xl bg-slate-800"></div>Initech</div>
              <div className="flex items-center gap-2 font-bold text-xl text-slate-800"><div className="w-8 h-8 rounded-full border-4 border-slate-800"></div>Stark Ind.</div>
            </div>
          </div>
        </section>

        {/* Solutions Section */}
        <section id="solutions" className="py-32 bg-slate-50 relative overflow-hidden border-t border-slate-200">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none"></div>
          <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm text-blue-600 text-sm font-bold tracking-wide uppercase">Tailored Solutions</div>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">
                Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">every industry</span>
              </h2>
              <p className="text-xl text-slate-600 font-medium">
                Whether you&apos;re selling online, managing a warehouse, or manufacturing goods, we have the specialized features you need to scale effortlessly.
              </p>
            </div>

            <div className="space-y-32">
              
              {/* Solution 1: Retail & Ecommerce */}
              <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
                <div className="flex-1 space-y-8">
                  <div>
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg shadow-indigo-500/10 border border-slate-100 mb-6">
                      <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Retail & Ecommerce</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Connect all your digital storefronts effortlessly. Sync inventory counts across Shopify, Amazon, and physical stores in real-time to avoid stockouts and overselling.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-slate-700 font-semibold">Real-time multi-channel sync</span>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-slate-700 font-semibold">Seamless Point of Sale integrations</span>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-slate-700 font-semibold">Intelligent automated order routing</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1 w-full relative group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-[2.5rem] rotate-2 opacity-30 blur-2xl group-hover:rotate-3 transition-transform duration-700"></div>
                  <div className="relative rounded-3xl border border-white/40 bg-white/40 shadow-2xl backdrop-blur-3xl overflow-hidden aspect-[4/3] flex items-center justify-center p-2 group-hover:-translate-y-2 transition-transform duration-500">
                     <Image 
                       src="/retail-solution.png" 
                       alt="Retail and Ecommerce Dashboard" 
                       width={800} 
                       height={600} 
                       className="rounded-2xl object-cover w-full h-full shadow-inner"
                     />
                  </div>
                </div>
              </div>

              {/* Solution 2: Manufacturing */}
              <div className="flex flex-col-reverse lg:flex-row items-center gap-16 lg:gap-24">
                <div className="flex-1 w-full relative group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-teal-500 rounded-[2.5rem] -rotate-2 opacity-30 blur-2xl group-hover:-rotate-3 transition-transform duration-700"></div>
                  <div className="relative rounded-3xl border border-white/40 bg-white/40 shadow-2xl backdrop-blur-3xl overflow-hidden aspect-[4/3] flex items-center justify-center p-2 group-hover:-translate-y-2 transition-transform duration-500">
                     <Image 
                       src="/mfg-solution.png" 
                       alt="Manufacturing Workflow Display" 
                       width={800} 
                       height={600} 
                       className="rounded-2xl object-cover w-full h-full shadow-inner"
                     />
                  </div>
                </div>
                
                <div className="flex-1 space-y-8">
                  <div>
                    <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-lg shadow-emerald-500/10 border border-slate-100 mb-6">
                      <svg className="w-8 h-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                    </div>
                    <h3 className="text-3xl font-extrabold text-slate-900 mb-4 tracking-tight">Manufacturing</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Track raw materials, monitor work in progress, and automatically calculate the cost of finished goods. Build complex Bills of Materials (BOM) accurately to ensure maximum profitability.
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-slate-700 font-semibold">Advanced Bill of Materials management</span>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-slate-700 font-semibold">Precise Work Order tracking</span>
                    </div>
                    <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:border-emerald-200 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-slate-700 font-semibold">Automated profitability & cost calculations</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Final CTA Panel */}
        <section className="relative px-4 sm:px-6 lg:px-8 pb-24 max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[3rem] bg-gradient-to-b from-blue-50 to-white px-6 py-20 sm:py-32 shadow-xl border border-blue-100">
            {/* Background design elements */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-200/40 via-transparent to-transparent"></div>
            <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-20"></div>
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-300 opacity-20 blur-[100px] rounded-full pointer-events-none"></div>

            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-8">
                Ready to take control of your inventory?
              </h2>
              <p className="text-xl text-slate-600 font-medium mb-10 leading-relaxed">
                Join thousands of fast-growing businesses that use Viyan Inventory to manage their stock, supercharge sales, and save massive amounts of time.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link 
                  href="/sign-up" 
                  className="group w-full sm:w-auto inline-flex h-14 items-center justify-center rounded-xl bg-blue-600 px-10 text-lg font-bold text-white shadow-xl shadow-blue-500/20 transition-all hover:bg-blue-500 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Get Started for Free
                </Link>
                <div className="text-sm text-slate-500 font-medium sm:ml-4">
                  No credit card required.<br/>14-day full access trial.
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
