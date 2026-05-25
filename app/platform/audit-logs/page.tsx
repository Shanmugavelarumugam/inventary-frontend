"use client";

import React, { useState, useEffect, useCallback } from 'react';
import AuditLogService, { AuditLog } from '@/lib/api/audit-logs';
import { Search, Filter, Eye, ChevronLeft, ChevronRight, X, Clock, User, Shield, Terminal } from 'lucide-react';

export default function AuditLogsPage() {
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [limit] = useState(10);
    const [total, setTotal] = useState(0);

    // Filters
    const [userEmail, setUserEmail] = useState('');
    const [action, setAction] = useState('');
    const [debouncedEmail, setDebouncedEmail] = useState('');

    // Modal state
    const [selectedLog, setSelectedLog] = useState<AuditLog | null>(null);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedEmail(userEmail);
        }, 500);
        return () => clearTimeout(timer);
    }, [userEmail]);

    const fetchLogs = useCallback(async () => {
        try {
            setLoading(true);
            const response = await AuditLogService.getLogs({
                page,
                limit,
                userEmail: debouncedEmail || undefined,
                action: action || undefined,
            });
            setLogs(response?.data || []);
            setTotalPages(response?.totalPages || 1);
            setTotal(response?.total || 0);
            setError(null);
        } catch (err: unknown) {
            setError(String(err));
        } finally {
            setLoading(false);
        }
    }, [page, limit, debouncedEmail, action]);

    useEffect(() => {
        fetchLogs();
    }, [fetchLogs]);

    const getActionBadgeColor = (action: string) => {
        if (action.includes('CREATE')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
        if (action.includes('DELETE')) return 'bg-rose-50 text-rose-700 border-rose-200';
        if (action.includes('UPDATE')) return 'bg-amber-50 text-amber-700 border-amber-200';
        if (action.includes('SUSPEND')) return 'bg-slate-50 text-slate-700 border-slate-200';
        if (action.includes('RESET')) return 'bg-violet-50 text-violet-700 border-violet-200';
        if (action.includes('LOGIN')) return 'bg-sky-50 text-sky-700 border-sky-200';
        return 'bg-gray-50 text-gray-700 border-gray-200';
    };

    const formatJSON = (json: unknown) => {
        if (!json) return 'None';
        return JSON.stringify(json, null, 2);
    };

    return (
        <div className="max-w-[1400px] mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-1000 font-sans selection:bg-teal-100 selection:text-teal-900">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#475569] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-[#0F766E] rounded-full"></span>
                        <span>System Security</span>
                    </div>
                    <h1 className="text-5xl font-black text-[#0F172A] tracking-tighter leading-none">Platform Audit</h1>
                    <p className="text-[#475569] mt-4 font-medium text-lg opacity-60">Complete history of administrative actions and security events.</p>
                </div>

                {/* Quick Stats */}
                <div className="flex items-center gap-4">
                    <div className="bg-white/50 backdrop-blur-xl border border-white/50 px-6 py-4 rounded-[32px] shadow-sm">
                        <p className="text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 mb-1">Total Logs</p>
                        <p className="text-2xl font-black text-[#0F766E]">{total}</p>
                    </div>
                </div>
            </div>

            {/* Filters Bar */}
            <div className="bg-white/60 backdrop-blur-2xl border border-white rounded-[40px] p-4 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] flex flex-wrap items-center gap-4">
                <div className="relative flex-1 min-w-[300px]">
                    <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-[#475569] opacity-30" />
                    <input
                        type="text"
                        placeholder="Search by admin email..."
                        className="w-full bg-white/40 border-none rounded-[24px] py-4 pl-16 pr-6 text-sm font-semibold text-[#1E293B] focus:ring-2 focus:ring-[#0F766E]/20 transition-all placeholder:text-[#475569]/30"
                        value={userEmail}
                        onChange={(e) => setUserEmail(e.target.value)}
                    />
                </div>

                <div className="relative">
                    <Filter className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-[#475569] opacity-30" />
                    <select
                        className="appearance-none bg-white/40 border-none rounded-[24px] py-4 pl-14 pr-12 text-sm font-bold text-[#1E293B] focus:ring-2 focus:ring-[#0F766E]/20 transition-all cursor-pointer"
                        value={action}
                        onChange={(e) => {
                            setAction(e.target.value);
                            setPage(1);
                        }}
                    >
                        <option value="">All Actions</option>
                        <option value="CREATE_TENANT">Create Tenant</option>
                        <option value="UPDATE_TENANT_STATUS">Tenant Status</option>
                        <option value="ASSIGN_PLAN">Assign Plan</option>
                        <option value="CREATE_PLAN">Create Plan</option>
                        <option value="LOGIN">Admin Login</option>
                        <option value="CREATE_PLATFORM_ADMIN">Create Admin</option>
                        <option value="DELETE_PLATFORM_ADMIN">Delete Admin</option>
                        <option value="RESET_PLATFORM_ADMIN_PASSWORD">Reset Password</option>
                    </select>
                </div>

                <button
                    onClick={fetchLogs}
                    className="bg-[#0F172A] text-white px-8 py-4 rounded-[24px] text-xs font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#0F172A]/20"
                >
                    Refresh
                </button>
            </div>

            {/* Logs Table */}
            <div className="bg-white/80 backdrop-blur-3xl border border-white rounded-[48px] shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] overflow-hidden relative min-h-[600px]">
                {loading ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/40 backdrop-blur-sm z-10 space-y-4">
                        <div className="w-12 h-12 border-4 border-[#0F766E]/10 border-t-[#0F766E] rounded-full animate-spin"></div>
                        <p className="text-xs font-black text-[#0F766E] uppercase tracking-widest animate-pulse">Scanning Logs...</p>
                    </div>
                ) : null}

                {error && (
                    <div className="p-10 text-center">
                        <div className="bg-rose-50 text-rose-700 p-6 rounded-[32px] border border-rose-100 inline-block max-w-md">
                            <p className="font-black text-xs uppercase tracking-widest mb-2">Sync Error</p>
                            <p className="font-medium">{error}</p>
                        </div>
                    </div>
                )}

                {!loading && logs.length === 0 && !error && (
                    <div className="p-32 text-center flex flex-col items-center">
                        <div className="w-20 h-20 bg-[#F1F5F9] text-[#475569] rounded-[28px] flex items-center justify-center text-3xl mb-8 opacity-40">
                            🔍
                        </div>
                        <h3 className="text-2xl font-black text-[#0F172A] mb-2 tracking-tighter">No logs entries found</h3>
                        <p className="text-[#475569] opacity-60 font-medium">Try adjusting your search or filter settings.</p>
                    </div>
                )}

                {logs.length > 0 && (
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-[#F1F5F9]/80 bg-[#F8FAFC]/50">
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Time & Action</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Administrator</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Entity Affected</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40">Location</th>
                                <th className="px-10 py-8 text-[10px] font-black text-[#475569] uppercase tracking-widest opacity-40 text-right">Details</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F1F5F9]/80">
                            {logs.map((log) => (
                                <tr key={log.id} className="group hover:bg-[#F8FAFC]/50 transition-colors">
                                    <td className="px-10 py-7">
                                        <div className="flex items-start space-x-4">
                                            <div className="mt-1 flex-shrink-0 w-2 h-2 rounded-full bg-[#0F766E] opacity-20"></div>
                                            <div>
                                                <div className="flex items-center space-x-3 mb-2">
                                                    <span className={`text-[10px] font-black px-3 py-1.5 rounded-full border ${getActionBadgeColor(log.action)}`}>
                                                        {log.action}
                                                    </span>
                                                </div>
                                                <div className="flex items-center text-[#475569] opacity-40 text-[11px] font-bold">
                                                    <Clock className="w-3 h-3 mr-1.5" />
                                                    {new Date(log.createdAt).toLocaleString()}
                                                </div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7">
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#F1F5F9] to-white border border-[#E2E8F0] flex items-center justify-center text-xs font-black text-[#475569]">
                                                {log.userRole?.charAt(0) || 'A'}
                                            </div>
                                            <div>
                                                <p className="text-sm font-black text-[#1E293B] tracking-tight">{log.userEmail || 'System'}</p>
                                                <p className="text-[10px] font-bold text-[#0F766E] uppercase tracking-widest opacity-50">{log.userRole || 'Automated'}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7">
                                        <div>
                                            <p className="text-sm font-black text-[#1E293B] tracking-tight">{log.entityName || '-'}</p>
                                            <p className="text-[10px] font-bold text-[#475569] uppercase tracking-widest opacity-50">{log.entityType || '-'}</p>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7">
                                        <div className="space-y-1">
                                            <p className="text-[11px] font-bold text-[#1E293B] tracking-tight flex items-center opacity-60">
                                                <Shield className="w-3 h-3 mr-1.5 text-[#0F766E]" />
                                                {log.ipAddress || '127.0.0.1'}
                                            </p>
                                            <p className="text-[9px] font-medium text-[#475569] opacity-30 truncate max-w-[150px]">
                                                {log.userAgent || 'Internal System'}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-10 py-7 text-right">
                                        <button
                                            onClick={() => setSelectedLog(log)}
                                            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white border border-[#E2E8F0] text-[#475569] hover:bg-[#0F172A] hover:text-white hover:border-[#0F172A] transition-all shadow-sm hover:shadow-xl group"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {/* Pagination */}
                <div className="px-10 py-8 bg-[#F8FAFC]/50 border-t border-[#F1F5F9]/80 flex items-center justify-between">
                    <p className="text-xs font-bold text-[#475569] opacity-40 uppercase tracking-widest">
                        Page {page} of {totalPages}
                    </p>
                    <div className="flex items-center gap-4">
                        <button
                            disabled={page === 1}
                            onClick={() => setPage(p => p - 1)}
                            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-[#E2E8F0] text-[#475569] disabled:opacity-20 disabled:hover:scale-100 transition-all hover:scale-110 active:scale-95 shadow-sm"
                        >
                            <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                            disabled={page === totalPages}
                            onClick={() => setPage(p => p + 1)}
                            className="w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-[#E2E8F0] text-[#475569] disabled:opacity-20 disabled:hover:scale-100 transition-all hover:scale-110 active:scale-95 shadow-sm"
                        >
                            <ChevronRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Audit Details Modal */}
            {selectedLog && (
                <div className="fixed inset-0 z-50 flex items-center justify-end p-6 bg-[#0F172A]/20 backdrop-blur-md animate-in fade-in duration-300">
                    <div
                        className="w-full max-w-2xl h-full bg-white rounded-[40px] shadow-[0_40px_100px_rgba(0,0,0,0.25)] flex flex-col animate-in slide-in-from-right-10 duration-500 border border-white"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-10 border-b border-[#F1F5F9] flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-2xl bg-[#F8FAFC] flex items-center justify-center text-[#0F766E]">
                                    <Shield className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-black text-[#0F172A] tracking-tighter">Event Details</h2>
                                    <p className="text-xs font-bold text-[#0F766E] uppercase tracking-widest opacity-50">{selectedLog.id}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedLog(null)}
                                className="w-12 h-12 flex items-center justify-center rounded-2xl bg-[#F1F5F9] text-[#475569] hover:bg-rose-50 hover:text-rose-600 transition-all active:scale-90"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-10 space-y-10">
                            {/* Summary Grid */}
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 bg-[#F8FAFC] rounded-[32px] border border-[#F1F5F9]">
                                    <div className="flex items-center space-x-2 mb-3 opacity-30">
                                        <User className="w-3 h-3" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Administrator</span>
                                    </div>
                                    <p className="text-sm font-black text-[#0F172A] mb-1">{selectedLog.userEmail || 'System'}</p>
                                    <p className="text-[10px] font-bold text-[#0F766E] uppercase tracking-widest">{selectedLog.userRole || 'Auto'}</p>
                                </div>
                                <div className="p-6 bg-[#F8FAFC] rounded-[32px] border border-[#F1F5F9]">
                                    <div className="flex items-center space-x-2 mb-3 opacity-30">
                                        <Terminal className="w-3 h-3" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Operation</span>
                                    </div>
                                    <p className="text-sm font-black text-[#0F172A] mb-1">{selectedLog.action}</p>
                                    <p className={`text-[10px] font-bold uppercase tracking-widest ${getActionBadgeColor(selectedLog.action).split(' ')[1]}`}>
                                        {selectedLog.entityType || 'Action'}
                                    </p>
                                </div>
                            </div>

                            {/* Data Diffs */}
                            <div className="space-y-6">
                                <div>
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-8 h-8 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600 border border-orange-100">
                                            <ChevronLeft className="w-4 h-4" />
                                        </div>
                                        <h3 className="text-xs font-black text-[#0F172A] uppercase tracking-widest">Original State</h3>
                                    </div>
                                    <pre className="p-8 bg-[#0F172A] rounded-[32px] font-mono text-[11px] text-teal-400/80 overflow-x-auto border border-black shadow-inner leading-relaxed">
                                        {formatJSON(selectedLog.oldValue)}
                                    </pre>
                                </div>

                                <div className="flex justify-center -my-3 relative z-10">
                                    <div className="w-10 h-10 bg-white border border-[#E2E8F0] rotate-45 flex items-center justify-center shadow-lg">
                                        <ChevronDown className="w-5 h-5 -rotate-45 text-[#0F766E]" />
                                    </div>
                                </div>

                                <div>
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-8 h-8 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 border border-teal-100">
                                            <ChevronRight className="w-4 h-4" />
                                        </div>
                                        <h3 className="text-xs font-black text-[#0F172A] uppercase tracking-widest">Target State</h3>
                                    </div>
                                    <pre className="p-8 bg-[#0F172A] rounded-[32px] font-mono text-[11px] text-teal-200 overflow-x-auto border border-black shadow-inner leading-relaxed">
                                        {formatJSON(selectedLog.newValue)}
                                    </pre>
                                </div>
                            </div>
                        </div>

                        <div className="p-10 border-t border-[#F1F5F9] bg-[#F8FAFC]/50">
                            <button
                                onClick={() => setSelectedLog(null)}
                                className="w-full py-5 bg-[#0F172A] text-white rounded-[24px] font-black text-xs uppercase tracking-[0.3em] hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-[#0F172A]/20"
                            >
                                Close Details
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

function ChevronDown(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="m6 9 6 6 6-6" />
        </svg>
    )
}
