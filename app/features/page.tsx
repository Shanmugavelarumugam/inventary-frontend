import Link from 'next/link';
import { ArrowRight, Box, Package, ScanLine, ShoppingCart, Activity, RefreshCw } from 'lucide-react';

const features = [
  {
    title: "Purchasing",
    path: "/features/purchasing",
    icon: ShoppingCart,
    color: "bg-emerald-500",
    description: "Manage vendor relations, generate purchase orders, and track incoming stock."
  },
  {
    title: "Warehousing",
    path: "/features/warehousing",
    icon: Box,
    color: "bg-blue-500",
    description: "Organize stock across multiple locations, manage bins, and streamline transfers."
  },
  {
    title: "Inventory",
    path: "/features/inventory",
    icon: Package,
    color: "bg-indigo-500",
    description: "Real-time stock tracking, categorization, and threshold alerts."
  },
  {
    title: "Sales",
    path: "/features/sales",
    icon: ScanLine,
    color: "bg-rose-500",
    description: "Process orders, generate invoices, and handle multi-channel sales."
  },
  {
    title: "Automation",
    path: "/features/automation",
    icon: RefreshCw,
    color: "bg-amber-500",
    description: "Set up powerful rules to automate ordering, tagging, and routing."
  },
  {
    title: "Analytics",
    path: "/features/analytics",
    icon: Activity,
    color: "bg-purple-500",
    description: "Deep insights into stock aging, profitability, and vendor performance."
  }
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
            Everything you need to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">scale</span>
          </h1>
          <p className="text-xl text-slate-500 leading-relaxed">
            Viyan Inventory is packed with powerful features designed to give you absolute control over your stock, sales, and operations.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <Link 
              key={idx} 
              href={feature.path}
              className="group relative overflow-hidden rounded-[2rem] bg-slate-50 border border-slate-200/50 p-8 transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200 hover:-translate-y-1 block"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed mb-6">{feature.description}</p>
              
              <div className="flex items-center text-blue-600 font-semibold gap-2 group-hover:gap-3 transition-all">
                Explore {feature.title.toLowerCase()}
                <ArrowRight className="w-4 h-4" />
              </div>
              
              {/* Decorative gradient blur */}
              <div className={`absolute -bottom-10 -right-10 w-40 h-40 ${feature.color} opacity-5 blur-3xl rounded-full group-hover:opacity-10 transition-opacity`}></div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
