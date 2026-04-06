"use client";

import { useState, useCallback } from 'react';
import api from '@/lib/api/axios';

export interface Admin {
    id: string;
    name: string;
    email: string;
    platformRole: 'ROOT' | 'PLATFORM_ADMIN' | 'SUPPORT_ADMIN';
    status: 'ACTIVE' | 'SUSPENDED';
    lastLoginAt: string | null;
    createdAt?: string;
    createdBy?: string;
}

interface AdminResponse {
    total: number;
    page: number;
    limit: number;
    data: Admin[];
}

export const useAdmins = () => {
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const fetchAdmins = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.get<AdminResponse>('/platform/admins');
            setAdmins(response?.data?.data || []);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch admins');
        } finally {
            setLoading(false);
        }
    }, []);

    const createAdmin = async (data: any) => {
        try {
            const response = await api.post('/platform/admins', data);
            await fetchAdmins();
            return response.data;
        } catch (err: any) {
            throw err.response?.data?.message || 'Failed to create admin';
        }
    };

    const updateAdmin = async (id: string, data: any) => {
        try {
            const response = await api.patch(`/platform/admins/${id}`, data);
            await fetchAdmins();
            return response.data;
        } catch (err: any) {
            throw err.response?.data?.message || 'Failed to update admin';
        }
    };

    const suspendAdmin = async (id: string) => {
        try {
            await api.post(`/platform/admins/${id}/suspend`);
            await fetchAdmins();
        } catch (err: any) {
            throw err.response?.data?.message || 'Failed to suspend admin';
        }
    };

    const activateAdmin = async (id: string) => {
        try {
            await api.post(`/platform/admins/${id}/activate`);
            await fetchAdmins();
        } catch (err: any) {
            throw err.response?.data?.message || 'Failed to activate admin';
        }
    };

    const resetPassword = async (id: string, newPassword: string) => {
        try {
            await api.post(`/platform/admins/${id}/reset-password`, { newPassword });
        } catch (err: any) {
            throw err.response?.data?.message || 'Failed to reset password';
        }
    };

    const deleteAdmin = async (id: string) => {
        try {
            await api.delete(`/platform/admins/${id}`);
            await fetchAdmins();
        } catch (err: any) {
            throw err.response?.data?.message || 'Failed to delete admin';
        }
    };

    return {
        admins,
        loading,
        error,
        fetchAdmins,
        createAdmin,
        updateAdmin,
        suspendAdmin,
        activateAdmin,
        resetPassword,
        deleteAdmin,
    };
};
