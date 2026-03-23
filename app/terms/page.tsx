import React from 'react';
import Link from 'next/link';

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-gray-50 p-12">
            <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Terms of Service</h1>
                <div className="prose prose-indigo max-w-none text-gray-600 space-y-6">
                    <p>Welcome to InventoryPro. These terms govern your use of our SaaS platform...</p>
                    <h2 className="text-2xl font-bold text-gray-800">1. Acceptance of Terms</h2>
                    <p>By accessing or using the platform, you agree to be bound by these Terms of Service...</p>
                    {/* Simplified for placeholder */}
                    <p className="italic">Full terms and conditions placeholder text.</p>
                </div>
                <div className="mt-12 pt-8 border-t border-gray-100">
                    <Link href="/login" className="text-indigo-600 font-bold hover:underline leading-none transition-colors ">Return to Login</Link>
                </div>
            </div>
        </div>
    );
}
