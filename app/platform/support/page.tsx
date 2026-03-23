"use client";

import React, { useState, useEffect, useCallback, useRef } from 'react';
import SupportService, { SupportTicket, SupportMessage, TicketStatus } from '@/lib/api/support';
import {
    Search, Filter, Send, User, Shield, Clock,
    MoreHorizontal, CheckCircle2, AlertCircle,
    MessageCircle, Users, ExternalLink, ChevronRight, X
} from 'lucide-react';

export default function PlatformSupportPage() {
    const [tickets, setTickets] = useState<SupportTicket[]>([]);
    const [selectedTicket, setSelectedTicket] = useState<SupportTicket | null>(null);
    const [loading, setLoading] = useState(true);
    const [sending, setSending] = useState(false);
    const [reply, setReply] = useState('');
    const [stats, setStats] = useState<any>(null);
    const [filterStatus, setFilterStatus] = useState<string>('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const fetchTickets = useCallback(async () => {
        try {
            setLoading(true);
            const response = await SupportService.getAllTickets({
                status: filterStatus as any || undefined
            });
            setTickets(response.data);

            // If there's a selected ticket, refresh its details too
            if (selectedTicket) {
                const details = await SupportService.getPlatformTicketDetails(selectedTicket.id);
                setSelectedTicket(details);
            }
        } catch (err) {
            console.error('Failed to fetch tickets:', err);
        } finally {
            setLoading(false);
        }
    }, [filterStatus, selectedTicket?.id]);

    const fetchStats = async () => {
        try {
            const data = await SupportService.getStats();
            setStats(data);
        } catch (err) {
            console.error('Failed to fetch stats:', err);
        }
    };

    useEffect(() => {
        fetchTickets();
        fetchStats();
    }, [filterStatus]);

    useEffect(() => {
        scrollToBottom();
    }, [selectedTicket?.messages]);

    const handleSelectTicket = async (ticket: SupportTicket) => {
        try {
            const details = await SupportService.getPlatformTicketDetails(ticket.id);
            setSelectedTicket(details);
        } catch (err) {
            console.error('Failed to get ticket details:', err);
        }
    };

    const handleSendReply = async () => {
        if (!reply.trim() || !selectedTicket || sending) return;

        try {
            setSending(true);
            await SupportService.replyToTicketAsPlatform(selectedTicket.id, reply);
            setReply('');
            // Refresh details to show new message
            const details = await SupportService.getPlatformTicketDetails(selectedTicket.id);
            setSelectedTicket(details);
            fetchTickets(); // Refresh list to update status/last message
        } catch (err) {
            alert('Failed to send reply');
        } finally {
            setSending(false);
        }
    };

    const handleUpdateStatus = async (status: TicketStatus) => {
        if (!selectedTicket) return;
        try {
            await SupportService.updateTicketStatus(selectedTicket.id, status);
            const details = await SupportService.getPlatformTicketDetails(selectedTicket.id);
            setSelectedTicket(details);
            fetchTickets();
        } catch (err) {
            alert('Failed to update status');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'OPEN': return 'bg-rose-50 text-rose-600 border-rose-200';
            case 'IN_PROGRESS': return 'bg-amber-50 text-amber-600 border-amber-200';
            case 'WAITING_CUSTOMER': return 'bg-sky-50 text-sky-600 border-sky-200';
            case 'RESOLVED': return 'bg-emerald-50 text-emerald-600 border-emerald-200';
            case 'CLOSED': return 'bg-slate-50 text-slate-600 border-slate-200';
            default: return 'bg-gray-50 text-gray-600 border-gray-200';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'URGENT': return 'text-rose-600 bg-rose-50';
            case 'HIGH': return 'text-orange-600 bg-orange-50';
            case 'MEDIUM': return 'text-amber-600 bg-amber-50';
            case 'LOW': return 'text-emerald-600 bg-emerald-50';
            default: return 'text-gray-600 bg-gray-50';
        }
    };

    return (
        <div className="h-[calc(100vh-120px)] flex flex-col space-y-6 animate-in fade-in duration-700">

            {/* Header / Stats */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-black text-[#0F172A] tracking-tighter">Support Center</h1>
                    <p className="text-[#475569] font-medium opacity-60">Manage tenant requests and system health.</p>
                </div>

                <div className="flex items-center gap-4">
                    {stats && (
                        <>
                            <div className="px-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Open Tickets</p>
                                <p className="text-xl font-black text-rose-600">{stats.OPEN}</p>
                            </div>
                            <div className="px-6 py-3 bg-white rounded-2xl border border-slate-200 shadow-sm">
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">In Progress</p>
                                <p className="text-xl font-black text-amber-500">{stats.IN_PROGRESS}</p>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1 flex gap-6 overflow-hidden">

                {/* Left: Ticket List */}
                <div className="w-[400px] flex flex-col bg-white rounded-[32px] border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-slate-100 space-y-4">
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                            <input
                                type="text"
                                placeholder="Search tickets..."
                                className="w-full bg-slate-50 border-none rounded-xl py-3 pl-11 text-sm font-medium focus:ring-2 focus:ring-teal-500/20"
                            />
                        </div>
                        <div className="flex gap-2">
                            {['', 'OPEN', 'IN_PROGRESS', 'RESOLVED'].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setFilterStatus(s)}
                                    className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${filterStatus === s
                                            ? 'bg-[#0F172A] text-white'
                                            : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                                        }`}
                                >
                                    {s === '' ? 'All' : s.replace('_', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
                        {loading && !tickets.length ? (
                            <div className="p-10 text-center space-y-3">
                                <div className="w-8 h-8 border-2 border-teal-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400">Loading Queue...</p>
                            </div>
                        ) : tickets.map((ticket) => (
                            <button
                                key={ticket.id}
                                onClick={() => handleSelectTicket(ticket)}
                                className={`w-full p-6 text-left hover:bg-teal-50/30 transition-all border-l-4 ${selectedTicket?.id === ticket.id ? 'border-teal-500 bg-teal-50/50' : 'border-transparent'
                                    }`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`px-2.5 py-1 rounded-md text-[9px] font-black tracking-widest border ${getStatusColor(ticket.status)}`}>
                                        {ticket.status}
                                    </span>
                                    <span className="text-[10px] font-bold text-slate-400">
                                        {new Date(ticket.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <h3 className="font-black text-slate-800 text-sm mb-1 truncate">{ticket.title}</h3>
                                <p className="text-xs font-bold text-slate-400 mb-3">{ticket.tenant?.name || 'Unknown Tenant'}</p>
                                <div className="flex items-center gap-3">
                                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-tighter ${getPriorityColor(ticket.priority)}`}>
                                        {ticket.priority}
                                    </span>
                                    <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                        {ticket.category}
                                    </span>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Right: Conversation View */}
                <div className="flex-1 bg-white rounded-[40px] border border-slate-200 shadow-sm flex flex-col overflow-hidden relative">
                    {!selectedTicket ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-center p-20 space-y-6">
                            <div className="w-24 h-24 bg-slate-50 rounded-[40px] flex items-center justify-center text-4xl">
                                📬
                            </div>
                            <div>
                                <h3 className="text-2xl font-black text-slate-800 tracking-tighter mb-2">Select a ticket</h3>
                                <p className="text-slate-400 font-medium max-w-xs mx-auto">Click on a ticket from the left queue to view details and start replying.</p>
                            </div>
                        </div>
                    ) : (
                        <>
                            {/* Ticket Header */}
                            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/30">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 bg-white rounded-2xl border border-slate-200 flex items-center justify-center text-teal-600 shadow-sm">
                                        <Shield className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <h2 className="text-lg font-black text-slate-800 tracking-tight">{selectedTicket.title}</h2>
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-black ${getPriorityColor(selectedTicket.priority)}`}>
                                                {selectedTicket.priority}
                                            </span>
                                        </div>
                                        <p className="text-xs font-bold text-slate-400 flex items-center gap-2">
                                            {selectedTicket.tenant?.name} • Ticket ID: {selectedTicket.id.split('-')[0]}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <select
                                        className="bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-black uppercase tracking-widest focus:ring-2 focus:ring-teal-500/20"
                                        value={selectedTicket.status}
                                        onChange={(e) => handleUpdateStatus(e.target.value as any)}
                                    >
                                        <option value="OPEN">Open</option>
                                        <option value="IN_PROGRESS">In Progress</option>
                                        <option value="WAITING_CUSTOMER">Waiting</option>
                                        <option value="RESOLVED">Resolved</option>
                                        <option value="CLOSED">Closed</option>
                                    </select>
                                    <button className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-white transition-all shadow-sm">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>

                            {/* Messages List */}
                            <div className="flex-1 overflow-y-auto p-10 space-y-8 bg-[#FDFDFE]">
                                {selectedTicket.messages?.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={`flex ${msg.senderType === 'PLATFORM' ? 'justify-end' : 'justify-start'}`}
                                    >
                                        <div className={`max-w-[80%] space-y-2`}>
                                            <div className={`flex items-center gap-2 ${msg.senderType === 'PLATFORM' ? 'flex-row-reverse' : ''}`}>
                                                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-black text-slate-400 border border-slate-200">
                                                    {msg.senderType === 'PLATFORM' ? 'A' : 'T'}
                                                </div>
                                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">
                                                    {msg.senderType === 'PLATFORM' ? 'Platform Support' : 'Tenant User'} • {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                            <div className={`p-6 rounded-[28px] text-sm font-medium leading-relaxed shadow-sm ${msg.senderType === 'PLATFORM'
                                                    ? 'bg-[#0F172A] text-white rounded-tr-none'
                                                    : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                                                }`}>
                                                {msg.message}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                <div ref={messagesEndRef} />
                            </div>

                            {/* Reply Input */}
                            <div className="p-8 border-t border-slate-100 bg-white">
                                <div className="relative">
                                    <textarea
                                        rows={2}
                                        placeholder="Type your response..."
                                        className="w-full bg-slate-50 border-none rounded-[28px] p-6 pr-20 text-sm font-medium focus:ring-2 focus:ring-teal-500/20 transition-all resize-none shadow-inner"
                                        value={reply}
                                        onChange={(e) => setReply(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSendReply())}
                                    />
                                    <button
                                        onClick={handleSendReply}
                                        disabled={!reply.trim() || sending}
                                        className="absolute right-4 bottom-4 w-12 h-12 bg-teal-600 text-white rounded-2xl flex items-center justify-center hover:bg-teal-700 active:scale-90 transition-all shadow-lg shadow-teal-500/20 disabled:opacity-30 disabled:hover:bg-teal-600 disabled:scale-100"
                                    >
                                        <Send className="w-5 h-5" />
                                    </button>
                                </div>
                                <div className="flex items-center gap-4 mt-4 text-[10px] font-black text-slate-300 uppercase tracking-widest pl-2">
                                    <span className="flex items-center gap-1.5"><Clock className="w-3 h-3" /> Press Enter to send</span>
                                    <span className="flex items-center gap-1.5"><Shield className="w-3 h-3" /> System action will be logged</span>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
