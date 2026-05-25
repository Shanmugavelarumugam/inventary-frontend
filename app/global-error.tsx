'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 flex items-center justify-center p-6 flex-col">
        <div className="w-full max-w-lg bg-white p-8 rounded-3xl shadow-xl border border-slate-200 backdrop-blur-md flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mb-6 border border-red-100 animate-pulse">
            <svg className="w-8 h-8 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-3xl font-extrabold text-slate-900 mb-3 tracking-tight">An Unexpected System Issue Occurred</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            The data core had a communication error. This error has been logged for our engineers.
          </p>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/60 mb-6 w-full text-left">
            <code className="text-xs text-red-600 font-mono break-all">{error?.message || 'A catastrophic data service interruption was encountered.'}</code>
          </div>
          <button
            onClick={() => reset()}
            className="w-full h-12 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Refresh and Try Again
          </button>
        </div>
      </body>
    </html>
  );
}
