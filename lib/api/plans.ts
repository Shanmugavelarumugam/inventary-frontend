import api from './axios';

export interface PlanFeatures {
    inventory_management?: boolean;
    advanced_reports?: boolean;
    multi_user?: boolean;
    stock_alerts?: boolean;
    export_excel?: boolean;
    [key: string]: boolean | undefined;
}

export interface PlanLimits {
    maxUsers?: number;
    maxProducts?: number;
    maxBranches?: number;
    maxInvoices?: number;
    [key: string]: number | undefined;
}

export interface CreatePlanData {
    name: string;
    price: number;
    billingCycle: 'MONTHLY' | 'YEARLY';
    features: PlanFeatures;
    limits: PlanLimits;
}

export interface UpdatePlanData {
    name?: string;
    price?: number;
    features?: PlanFeatures;
    limits?: PlanLimits;
}

export interface Plan {
    id: string;
    name: string;
    price: string;
    currency: string;
    billingCycle: string;
    status: 'ACTIVE' | 'INACTIVE';
    features: PlanFeatures;
    limits: PlanLimits;
    createdAt: string;
    updatedAt: string;
    version: number;
}

const PlanService = {
    // List all subscription plans
    getPlans: async () => {
        const response = await api.get('/platform/subscription-plans');
        return response.data;
    },

    // Get single plan details
    getPlan: async (planId: string) => {
        const response = await api.get(`/platform/subscription-plans/${planId}`);
        return response.data;
    },

    // Create a new subscription plan
    createPlan: async (data: CreatePlanData) => {
        const response = await api.post('/platform/subscription-plans', data);
        return response.data;
    },

    // Update subscription plan
    updatePlan: async (planId: string, data: UpdatePlanData) => {
        const response = await api.patch(`/platform/subscription-plans/${planId}`, data);
        return response.data;
    },

    // Activate a plan
    activatePlan: async (planId: string) => {
        const response = await api.patch(`/platform/subscription-plans/${planId}/activate`);
        return response.data;
    },

    // Deactivate a plan
    deactivatePlan: async (planId: string) => {
        const response = await api.patch(`/platform/subscription-plans/${planId}/deactivate`);
        return response.data;
    },

    // Delete a plan (only if not assigned)
    deletePlan: async (planId: string) => {
        const response = await api.delete(`/platform/subscription-plans/${planId}`);
        return response.data;
    },

    // Get plan usage summary
    getPlanUsage: async (planId: string) => {
        const response = await api.get(`/platform/subscription-plans/${planId}/usage`);
        return response.data;
    }
};

export default PlanService;
