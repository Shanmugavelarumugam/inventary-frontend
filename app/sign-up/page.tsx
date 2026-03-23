import React from 'react';
import Link from 'next/link';

export default function SignUpPage() {
    return (
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6">
            <div className="max-w-md w-full bg-white p-12 rounded-[24px] shadow-xl text-center">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-8">
                    <span className="text-4xl text-indigo-600 font-bold leading-none tracking-widest ">+</span>
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Create an Account</h1>
                <p className="text-gray-500 mb-8 leading-relaxed">
                    Registration is currently restricted. Please contact your system administrator to get started with InventoryPro.
                </p>
                <Link href="/login" className="inline-block py-4 px-8 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg active:scale-[0.98]">
                    Back to Login
                </Link>
            </div>
        </div>
    );
}
