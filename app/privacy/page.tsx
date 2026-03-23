import React from 'react';
import Link from 'next/link';

export default function PrivacyPage() {
    return (
        <div className="min-h-screen bg-gray-50 p-12">
            <div className="max-w-4xl mx-auto bg-white p-12 rounded-3xl shadow-sm border border-gray-100">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
                <div className="prose prose-indigo max-w-none text-gray-600 space-y-6">
                    <p>Your privacy is important to us. This policy explains how we collect, use, and protect your data...</p>
                    <h2 className="text-2xl font-bold text-gray-800">1. Data Collection</h2>
                    <p>We collect only the necessary information to provide our inventory management services...</p>
                    <p className="italic">Full privacy policy placeholder text.</p>
                </div>
                <div className="mt-12 pt-8 border-t border-gray-100">
                    <Link href="/login" className="text-indigo-600 font-bold hover:underline leading-none transition-colors ">Return to Login</Link>
                </div>
            </div>
        </div>
    );
}
