"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  
  if (pathname !== '/') return null;

  return (
    <header className="fixed top-4 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 flex justify-center">
      <div className="w-full max-w-5xl bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl transition-all duration-300">
        <div className="flex items-center justify-between h-16 px-6">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="w-8 h-8 rounded-xl flex flex-shrink-0 items-center justify-center overflow-hidden bg-white shadow-sm border border-slate-100">
                <Image src="/logo.png" alt="Viyan Inventory" width={32} height={32} className="object-cover" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-slate-800">
                Viyan Inventory
              </span>
            </Link>
          </div>
          
          <nav className="hidden md:flex items-center gap-2 bg-slate-50/50 px-3 py-1.5 rounded-full border border-slate-100">
            {/* Features with Dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-white rounded-full transition-all cursor-pointer">
                Features
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-transform group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-in-out transform origin-top group-hover:translate-y-0 translate-y-2">
                <div className="w-64 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-100 p-3 grid grid-cols-1 gap-1">
                  <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t border-l border-slate-100 rotate-45 transform"></div>
                  
                  <Link href="/features/purchasing" className="block relative px-4 py-3 rounded-xl hover:bg-slate-50 group/item transition-colors">
                    <span className="block text-sm font-semibold text-slate-800 mb-0.5 group-hover/item:text-blue-600 transition-colors">Purchasing</span>
                    <span className="block text-xs text-slate-500">Manage vendors and orders</span>
                  </Link>
                  <Link href="/features/warehousing" className="block relative px-4 py-3 rounded-xl hover:bg-slate-50 group/item transition-colors">
                    <span className="block text-sm font-semibold text-slate-800 mb-0.5 group-hover/item:text-blue-600 transition-colors">Warehousing</span>
                    <span className="block text-xs text-slate-500">Control stock locations</span>
                  </Link>
                  <Link href="/features/inventory" className="block relative px-4 py-3 rounded-xl hover:bg-slate-50 group/item transition-colors">
                    <span className="block text-sm font-semibold text-slate-800 mb-0.5 group-hover/item:text-blue-600 transition-colors">Inventory</span>
                    <span className="block text-xs text-slate-500">Track all your products</span>
                  </Link>
                  <Link href="/features/sales" className="block relative px-4 py-3 rounded-xl hover:bg-slate-50 group/item transition-colors">
                    <span className="block text-sm font-semibold text-slate-800 mb-0.5 group-hover/item:text-blue-600 transition-colors">Sales</span>
                    <span className="block text-xs text-slate-500">Streamline selling process</span>
                  </Link>
                  <Link href="/features/automation" className="block relative px-4 py-3 rounded-xl hover:bg-slate-50 group/item transition-colors">
                    <span className="block text-sm font-semibold text-slate-800 mb-0.5 group-hover/item:text-blue-600 transition-colors">Automation</span>
                    <span className="block text-xs text-slate-500">Save time on manual tasks</span>
                  </Link>
                  <Link href="/features/analytics" className="block relative px-4 py-3 rounded-xl hover:bg-slate-50 group/item transition-colors">
                    <span className="block text-sm font-semibold text-slate-800 mb-0.5 group-hover/item:text-blue-600 transition-colors">Analytics</span>
                    <span className="block text-xs text-slate-500">Insights to grow your business</span>
                  </Link>
                </div>
              </div>
            </div>

            <Link href="/#solutions" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-white rounded-full transition-all">Solutions</Link>
            <Link href="/#pricing" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-white rounded-full transition-all">Pricing</Link>
            <Link href="/#customer" className="px-4 py-2 text-sm font-semibold text-slate-600 hover:text-blue-600 hover:bg-white rounded-full transition-all">Customer</Link>
          </nav>
          
          <div className="flex items-center gap-3">
            <Link 
              href="/login" 
              className="hidden sm:inline-flex text-sm font-semibold text-slate-600 hover:text-blue-600 transition-colors px-3 py-2 rounded-lg hover:bg-slate-50"
            >
              Sign In
            </Link>
            <Link 
              href="/sign-up" 
              className="inline-flex h-9 items-center justify-center rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-blue-500 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
