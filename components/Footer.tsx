"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();
  
  if (pathname !== '/') return null;

  return (
    <footer className="bg-white pt-20 pb-12 border-t border-slate-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Branding & Description */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <Image src="/logo.png" alt="Viyan Inventory" width={32} height={32} className="rounded-xl shadow-md" />
              <span className="font-extrabold text-2xl tracking-tight text-slate-900">Viyan Inventory</span>
            </Link>
            <p className="text-slate-500 leading-relaxed max-w-sm">
              The modern standard for high-performance stock control. Seamlessly manage sales, purchases, and multi-channel fulfillment from one incredibly beautiful dashboard.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-4 pt-2">
              <Link href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/></svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"/></svg>
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M19.812 5.418c.861.23 1.538.907 1.768 1.768C21.998 8.746 22 12 22 12s0 3.255-.418 4.814a2.504 2.504 0 0 1-1.768 1.768c-1.56.419-7.814.419-7.814.419s-6.255 0-7.814-.419a2.505 2.505 0 0 1-1.768-1.768C2 15.255 2 12 2 12s0-3.255.417-4.814a2.507 2.507 0 0 1 1.768-1.768C5.744 5 11.998 5 11.998 5s6.255 0 7.814.418ZM15.194 12 10 15V9l5.194 3Z" clipRule="evenodd"/></svg>
              </Link>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-1">
            <h4 className="font-semibold text-slate-900 tracking-wider mb-6">Product</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Features</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Pricing</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Integrations</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-2">Changelog <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-600 border border-blue-200">New</span></Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-semibold text-slate-900 tracking-wider mb-6">Resources</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Documentation</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">API Reference</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Community Blog</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Help Center</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-semibold text-slate-900 tracking-wider mb-6">Company</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">About Us</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Careers</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Partners</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Contact Sales</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-1">
            <h4 className="font-semibold text-slate-900 tracking-wider mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Security</Link></li>
              <li><Link href="#" className="text-slate-500 hover:text-blue-600 transition-colors">Cookies</Link></li>
            </ul>
          </div>
          
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Viyan Inventory Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              All systems active
            </span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span className="flex items-center gap-2">English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
