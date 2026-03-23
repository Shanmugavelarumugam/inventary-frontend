"use client";

import { useState, useEffect } from 'react';
import api from '@/lib/api/axios';
import { useRouter } from 'next/navigation';

interface User {
    id: string;
    name: string;
    email: string;
    type: 'PLATFORM' | 'TENANT';
    businessId: string | null;
    platformRole: 'ROOT' | 'PLATFORM_ADMIN' | 'SUPPORT_ADMIN' | null;
    role: string | null;
}

interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    user: User;
}

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email: string, password: string, companyCode?: string) => {
        try {
            const response = await api.post<LoginResponse>('/auth/login', {
                email,
                password,
                ...(companyCode && { companyCode })
            });

            const { accessToken, refreshToken, user: userData } = response.data;

            localStorage.setItem('token', accessToken);
            localStorage.setItem('refreshToken', refreshToken);
            localStorage.setItem('user', JSON.stringify(userData));

            // Set cookie for Middleware access
            document.cookie = `token=${accessToken}; path=/; max-age=${3600 * 24 * 7}; SameSite=Lax`;

            setUser(userData);
            return userData;
        } catch (error: any) {
            console.error('Login error:', error);
            throw error.response?.data?.message || 'Login failed. Please check your credentials.';
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');

        // Clear cookie for Middleware
        document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';

        setUser(null);
        router.push('/login');
    };

    return {
        user,
        loading,
        login,
        logout,
        isAuthenticated: !!user,
    };
};
