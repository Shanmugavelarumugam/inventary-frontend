"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import SupportService, { SupportTicket, TicketStatus, TicketPriority } from '@/lib/api/support';
import {
    Plus, Send, MessageSquare, AlertCircle,
    Shield, Search, X, ChevronRight
} from 'lucide-react';

export default function TenantSupportPage() {
    const [tickets, setTickets] = useState<SupportTicket[]>([]);
    const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
    const [loading, setLoading] = useState(true);
    const [isCreateOpen, setIsCreateOpen] = useState(false);

    // New Ticket Form
    const [newTicket, setNewTicket] = useState({
        title: '',
        description: '',
        priority: 'MEDIUM' as TicketPriority,
        category: 'GENERAL'
    });

    const [reply, setReply] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const fetchMyTickets = useCallback(async () => {
        try {
            setLoading(true);
            const response = await SupportService.getMyTickets();
            setTickets(response.data);

            if (selectedTicket) {
                const details = await SupportService.getTenantTicketDetails(selectedTicket.id);
                setSelectedTicket(details);
            }
        } catch (err) {
            console.error('Failed to fetch tickets:', err);
        } finally {
            setLoading(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedTicket?.id]);

    useEffect(() => {
        fetchMyTickets();
    }, [fetchMyTickets]);

    useEffect(() => {
        scrollToBottom();
    }, [selectedTicket?.messages]);

    const handleSelectTicket = async (id: string) => {
        try {
            const details = await SupportService.getTenantTicketDetails(id);
            setSelectedTicket(details);
        } catch (err) {
            console.error('Failed to get ticket details:', err);
        }
    };

    const handleCreateTicket = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            setSubmitting(true);
            const created = await SupportService.createTicket(newTicket);
            setIsCreateOpen(false);
            setNewTicket({ title: '', description: '', priority: 'MEDIUM', category: 'GENERAL' });
            fetchMyTickets();
            handleSelectTicket(created.id);
        } catch (err) {
            console.error('Failed to create ticket:', err);
            alert('Failed to create ticket');
        } finally {
            setSubmitting(false);
        }
    };

    const handleSendReply = async () => {
        if (!reply.trim() || !selectedTicket || submitting) return;
        try {
            setSubmitting(true);
            await SupportService.replyToTicketAsTenant(selectedTicket.id, reply);
            setReply('');
            const details = await SupportService.getTenantTicketDetails(selectedTicket.id);
            setSelectedTicket(details);
        } catch (err) {
            console.error('Failed to send reply:', err);
            alert('Failed to send reply');
        } finally {
            setSubmitting(false);
        }
    };

    const getStatusBadge = (status: TicketStatus) => {
        switch (status) {
            case 'OPEN': return <span className="px-3 py-1 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black border border-rose-100">Open</span>;
            case 'IN_PROGRESS': return <span className="px-3 py-1 bg-amber-50 text-amber-600 rounded-full text-[10px] font-black border border-amber-100">In Progress</span>;
            case 'WAITING_CUSTOMER': return <span className="px-3 py-1 bg-sky-50 text-sky-600 rounded-full text-[10px] font-black border border-sky-100">Action Required</span>;
            case 'RESOLVED': return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-[10px] font-black border border-emerald-100">Resolved</span>;
            default: return <span className="px-3 py-1 bg-slate-50 text-slate-400 rounded-full text-[10px] font-black border border-slate-100">{status}</span>;
        }
    };

    return (
        <div className="max-w-[1400px] mx-auto h-[calc(100vh-140px)] flex flex-col space-y-8 animate-in fade-in duration-1000">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center space-x-3 text-[10px] font-black text-[#64748B] uppercase tracking-[0.4em] opacity-40 mb-2">
                        <span className="w-1.5 h-1.5 bg-teal-600 rounded-full"></span>
                        <span>Help & Support</span>
                    </div>
                    <h1 className="text-4xl font-black text-[#0F172A] tracking-tighter leading-none">Support Center</h1>
                    <p className="text-[#475569] mt-3 font-medium text-lg opacity-60">How can we help you today?</p>
                </div>

                <button
                    onClick={() => setIsCreateOpen(true)}
                    className="bg-[#0F172A] text-white px-8 py-5 rounded-[24px] text-xs font-black uppercase tracking-[0.2em] transform hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#0F172A]/20 flex items-center gap-3 group"
                >
                    <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform" />
                    New Support Request
                </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 flex gap-8 overflow-hidden">

                {/* Left: Ticket History */}
                <div className="w-[380px] flex flex-col bg-white/60 backdrop-blur-xl rounded-[40px] border border-white shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] overflow-hidden">
                    <div className="p-8 border-b border-slate-50">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                            <input
                                type="text"
                                placeholder="Search history..."
                                className="w-full bg-white border-none rounded-2xl py-3.5 pl-12 text-xs font-bold focus:ring-2 focus:ring-teal-500/10"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        {loading && !tickets.length ? (
                            <div className="p-12 text-center">
                                <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto mb-4 opacity-20"></div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-[#64748B] opacity-40">Loading history...</p>
                            </div>
                        ) : tickets.length === 0 ? (
                            <div className="p-12 text-center opacity-40">
                                <MessageSquare className="w-12 h-12 mx-auto mb-4 text-slate-300" />
                                <p className="text-sm font-bold text-slate-400">No support requests yet.</p>
                            </div>
                        ) : tickets.map((t) => (
                            <button
                                key={t.id}
                                onClick={() => handleSelectTicket(t.id)}
                                className={`w-full p-6 text-left rounded-[28px] transition-all group border ${selectedTicket?.id === t.id
                                        ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-2xl shadow-[#0F172A]/20'
                                        : 'bg-white/40 border-transparent hover:border-slate-100 hover:bg-white'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`p-2 rounded-xl border ${selectedTicket?.id === t.id ? 'bg-white/10 border-white/10' : 'bg-slate-50 border-slate-100'
                                        }`}>
                                        <Shield className={`w-4 h-4 ${selectedTicket?.id === t.id ? 'text-teal-400' : 'text-teal-600'}`} />
                                    </div>
                                    <span className={`text-[10px] font-black opacity-40 uppercase tracking-widest`}>
                                        {new Date(t.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h4 className="font-black text-sm mb-1 line-clamp-1 tracking-tight">{t.title}</h4>
                                <div className="flex items-center gap-3">
                                    {getStatusBadge(t.status)}
                                    <span className="text-[10px] font-black uppercase tracking-widest opacity-30">
                                        {t.category}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Conversation */}
                <div className="flex-1 bg-white rounded-[48px] border border-white shadow-[0_40px_100px_-20px_rgba(15,118,110,0.08)] flex flex-col overflow-hidden">
                    {!selectedTicket ? (
                        <div className="flex-1 flex flex-col items-center justify-center p-20 text-center space-y-8">
                            <div className="w-32 h-32 bg-slate-50 rounded-[48px] flex items-center justify-center relative">
                                <MessageSquare className="w-12 h-12 text-teal-600/30" />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-teal-500 rounded-2xl flex items-center justify-center text-white text-xs font-black shadow-lg">?</div>
                            </div>
                            <div>
                                <h3 className="text-3xl font-black text-[#0F172A] mb-4 tracking-tighter">Support Details</h3>
                                <p className="text-[#64748B] font-medium max-w-sm mx-auto leading-relaxed">
                                    Choose a ticket from your history to view updates or start a conversation with our support team.
                                </p>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Conv Header */}
                            <div className="p-10 border-b border-slate-50 flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className="w-14 h-14 bg-teal-50 rounded-[20px] flex items-center justify-center text-teal-600">
                                        <AlertCircle className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3 mb-1">
                                            <h2 className="text-2xl font-black text-[#0F172A] tracking-tighter">{selectedTicket.title}</h2>
                                            {getStatusBadge(selectedTicket.status)}
                                        </div>
                                        <p className="text-xs font-bold text-[#64748B] uppercase tracking-[0.2em] opacity-40">
                                            Category: {selectedTicket.category} • Priority: {selectedTicket.priority}
                                        </p>
                                    </div>
                                </div>
                                <button className="p-4 bg-slate-50 rounded-2xl text-slate-400 hover:text-slate-600 transition-colors">
                                    <X className="w-6 h-6" onClick={() => setSelectedTicket(null)} />
                                </button>
                            </div>

                            {/* Chat Area */}
                            <div className="flex-1 overflow-y-auto p-12 space-y-10 bg-[#F8FAFC]/30">
                                {selectedTicket.messages?.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.senderType === 'TENANT' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[70%] space-y-3`}>
                                            <div className={`flex items-center gap-3 ${msg.senderType === 'TENANT' ? 'flex-row-reverse' : ''}`}>
                                                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black ${msg.senderType === 'TENANT' ? 'bg-teal-50 text-teal-600' : 'bg-white border border-slate-200 text-slate-400'
                                                    }`}>
                                                    {msg.senderType === 'TENANT' ? 'You' : 'SA'}
                                                </div>
                                                <span className="text-[10px] font-black text-[#94A3B8] uppercase tracking-widest">
                                                    {msg.senderType === 'TENANT' ? 'You' : 'Support Assistant'} • {new Date(msg.createdAt).toLocaleTimeString()}
                                                </span>
                                            </div>
                                            <div className={`p-8 rounded-[36px] text-[15px] font-medium leading-relaxed shadow-sm ${msg.senderType === 'TENANT'
                                                    ? 'bg-[#0F172A] text-white rounded-tr-none'
                                                    : 'bg-white text-slate-700 border border-white rounded-tl-none ring-1 ring-slate-100'
                                                }`}>
                                                {msg.message}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Input */}
                            <div className="p-10 border-t border-slate-50 pt-0">
                                <div className="relative -mt-8">
                                    <div className="bg-white rounded-[40px] shadow-[0_-20px_60px_-10px_rgba(0,0,0,0.05)] p-4 border border-slate-100">
                                        <div className="relative">
                                            <textarea
                                                rows={2}
                                                placeholder="Type your message here..."
                                                className="w-full bg-slate-50 border-none rounded-[32px] p-6 pr-24 text-sm font-medium focus:ring-2 focus:ring-teal-500/10 transition-all resize-none"
                                                value={reply}
                                                onChange={(e) => setReply(e.target.value)}
                                            />
                                            <button
                                                onClick={handleSendReply}
                                                disabled={!reply.trim() || submitting}
                                                className="absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 bg-[#0F172A] text-white rounded-[24px] flex items-center justify-center transform hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#0F172A]/20 disabled:opacity-20"
                                            >
                                                <Send className="w-6 h-6" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-center mt-6 text-[10px] font-black text-slate-300 uppercase tracking-widest pl-2">
                                    Our support team usually responds within 2 hours.
                                </p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Create Modal */}
            {isCreateOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-[#0F172A]/20 backdrop-blur-md animate-in fade-in duration-300">
                    <div className="w-full max-w-xl bg-white rounded-[48px] shadow-[0_40px_100px_rgba(0,0,0,0.2)] border border-white overflow-hidden animate-in zoom-in-95 duration-500">
                        <div className="p-12 pb-0 flex justify-between items-start">
                            <div>
                                <h2 className="text-3xl font-black text-[#0F172A] tracking-tighter mb-2">New Support Request</h2>
                                <p className="text-sm font-medium text-slate-400">Describe the issue and our team will help you out.</p>
                            </div>
                            <button onClick={() => setIsCreateOpen(false)} className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:text-rose-500 transition-colors">
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleCreateTicket} className="p-12 space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#64748B] opacity-50 pl-2">Subject Title</label>
                                <input
                                    required
                                    type="text"
                                    className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-teal-500/20"
                                    placeholder="e.g. Trouble creating invoice"
                                    value={newTicket.title}
                                    onChange={e => setNewTicket({ ...newTicket, title: e.target.value })}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#64748B] opacity-50 pl-2">Category</label>
                                    <select
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-teal-500/20 appearance-none"
                                        value={newTicket.category}
                                        onChange={e => setNewTicket({ ...newTicket, category: e.target.value })}
                                    >
                                        <option value="GENERAL">General Help</option>
                                        <option value="TECHNICAL">Technical Issue</option>
                                        <option value="BILLING">Billing & Plans</option>
                                        <option value="INVENTORY">Inventory Help</option>
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-[#64748B] opacity-50 pl-2">Priority</label>
                                    <select
                                        className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold focus:ring-2 focus:ring-teal-500/20 appearance-none"
                                        value={newTicket.priority}
                                        onChange={e => setNewTicket({ ...newTicket, priority: e.target.value as TicketPriority })}
                                    >
                                        <option value="LOW">Low - No rush</option>
                                        <option value="MEDIUM">Medium - Normal</option>
                                        <option value="HIGH">High - Important</option>
                                        <option value="URGENT">Urgent - Blocked</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-black uppercase tracking-widest text-[#64748B] opacity-50 pl-2">Detailed Description</label>
                                <textarea
                                    required
                                    rows={4}
                                    className="w-full bg-slate-50 border-none rounded-3xl py-4 px-6 text-sm font-medium focus:ring-2 focus:ring-teal-500/20 resize-none"
                                    placeholder="Tell us more about the problem..."
                                    value={newTicket.description}
                                    onChange={e => setNewTicket({ ...newTicket, description: e.target.value })}
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full bg-[#0F172A] text-white py-6 rounded-[28px] text-xs font-black uppercase tracking-[0.3em] flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl shadow-[#0F172A]/20 disabled:opacity-30"
                            >
                                {submitting ? 'Creating...' : 'Submit Request'}
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
