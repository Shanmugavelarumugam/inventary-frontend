"use client";

import React, { useEffect, useState } from 'react';

interface ConfirmationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    description: string;
    confirmText?: string;
    cancelText?: string;
    variant?: 'danger' | 'warning' | 'info';
    loading?: boolean;
}

export default function ConfirmationModal({
    isOpen,
    onClose,
    onConfirm,
    title,
    description,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    variant = 'danger',
    loading = false
}: ConfirmationModalProps) {
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        let frameId: number;
        if (isOpen) {
            frameId = requestAnimationFrame(() => {
                setIsAnimating(true);
            });
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            const timer = setTimeout(() => setIsAnimating(false), 300);
            return () => {
                clearTimeout(timer);
                if (frameId) cancelAnimationFrame(frameId);
            };
        }
        return () => {
            if (frameId) cancelAnimationFrame(frameId);
        };
    }, [isOpen]);

    if (!isOpen && !isAnimating) return null;

    const variantStyles = {
        danger: {
            icon: '⚠️',
            button: 'bg-[#EF4444] hover:bg-[#DC2626] shadow-red-900/20',
            bg: 'bg-red-50',
            text: 'text-red-600'
        },
        warning: {
            icon: '🔔',
            button: 'bg-[#F59E0B] hover:bg-[#D97706] shadow-amber-900/20',
            bg: 'bg-amber-50',
            text: 'text-amber-600'
        },
        info: {
            icon: 'ℹ️',
            button: 'bg-[#0F766E] hover:bg-[#115E59] shadow-teal-900/20',
            bg: 'bg-teal-50',
            text: 'text-teal-600'
        }
    };

    const style = variantStyles[variant];

    return (
        <div className={`fixed inset-0 z-[200] flex items-center justify-center p-6 transition-all duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-[#0F172A]/80 backdrop-blur-md"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className={`relative bg-white w-full max-w-sm rounded-[48px] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] overflow-hidden transition-all duration-500 transform ${isOpen ? 'scale-100 translate-y-0' : 'scale-95 translate-y-10'} border border-white`}>
                <div className="p-10 text-center">
                    <div className={`w-20 h-20 ${style.bg} rounded-[28px] flex items-center justify-center text-3xl mx-auto mb-8 shadow-inner`}>
                        {style.icon}
                    </div>

                    <h3 className="text-2xl font-black text-[#0F172A] tracking-tighter mb-4">
                        {title}
                    </h3>

                    <p className="text-[#475569] text-sm font-medium leading-relaxed opacity-60 mb-10 px-4">
                        {description}
                    </p>

                    <div className="flex flex-col space-y-4">
                        <button
                            onClick={onConfirm}
                            disabled={loading}
                            className={`w-full py-5 ${style.button} text-white rounded-[24px] text-[11px] font-black uppercase tracking-[0.2em] transition-all shadow-2xl hover:-translate-y-1 active:scale-95 disabled:opacity-50`}
                        >
                            {loading ? 'Processing...' : confirmText}
                        </button>

                        <button
                            onClick={onClose}
                            disabled={loading}
                            className="w-full py-5 bg-[#F1F5F9] text-[#475569] rounded-[24px] text-[11px] font-black uppercase tracking-[0.2em] hover:bg-[#E2E8F0] transition-all active:scale-95 disabled:opacity-50"
                        >
                            {cancelText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
