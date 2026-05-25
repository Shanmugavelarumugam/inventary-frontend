"use client";

import { useState, useEffect } from 'react';
import api from '@/lib/api/axios';
import { useRouter } from 'next/navigation';

export interface User {
    id: string;
    name: string;
    email: string;
    type: 'PLATFORM' | 'TENANT';
    businessId: string | null;
    platformRole: 'ROOT' | 'PLATFORM_ADMIN' | 'SUPPORT_ADMIN' | null;
    role: string | null;
    settings?: Record<string, unknown>;
}

interface LoginResponse {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    user: User;
}

interface RegisterResponse {
    message: string;
    business: {
        id: string;
        name: string;
        companyCode: string;
        status: string;
    };
    adminUser: {
        id: string;
        name: string;
        email: string;
    };
    subscription: {
        plan: string;
        status: string;
        trialDays: number;
    };
}

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const initializeAuth = async () => {
            const storedUser = localStorage.getItem('user');
            if (storedUser) {
                try {
                    setUser(JSON.parse(storedUser));
                } catch (e) {
                    console.error('Failed to parse stored user', e);
                }
            }
            setLoading(false);
        };
        initializeAuth();
    }, []);

    const login = async (email: string, password: string, companyCode?: string) => {
        try {
            console.log("DEBUG: LOGIN INITIATED", { email, password: '***', companyCode });
            const loginUrl = '/auth/login';
            console.log("DEBUG: TARGET URL =", loginUrl);
            const response = await api.post<LoginResponse>(loginUrl, {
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
        } catch (error: unknown) {
            console.error('Login error:', error);
            const err = error as { response?: { data?: { message?: string } } };
            const message = err.response?.data?.message || 'Login failed. Please check your credentials.';
            throw message;
        }
    };

    const register = async (data: Record<string, unknown>) => {
        try {
            const response = await api.post<RegisterResponse>('/auth/register', data);
            return response.data;
        } catch (error: unknown) {
            console.error('Registration error:', error);
            const err = error as { response?: { data?: { message?: string } } };
            const message = err.response?.data?.message || 'Registration failed. Please try again.';
            throw message;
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
        register,
        logout,
        isAuthenticated: !!user,
    };
};
