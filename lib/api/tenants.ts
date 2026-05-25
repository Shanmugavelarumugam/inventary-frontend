import api from './axios';

export interface CreateTenantData {
    businessName: string;
    domainType: string;
    adminName: string;
    adminEmail: string;
    adminPassword?: string;
    businessEmail: string;
    phone?: string;
    address?: string;
}

export interface CreateTenantResponse {
    message: string;
    business: {
        id: string;
        name: string;
        companyCode: string;
        status: string;
    };
}

export interface UpdateTenantData {
    name?: string;
    status?: 'ACTIVE' | 'SUSPENDED' | 'TRIAL';
    domainType?: string;
    phone?: string;
    email?: string;
    address?: string;
}

export interface AssignPlanData {
    planId: string;
}

const TenantService = {
    // List all tenants
    getTenants: async (page = 1, limit = 10, search?: string, status?: string) => {
        const response = await api.get('/platform/tenants', {
            params: { 
                page, 
                limit,
                search: search || undefined,
                status: status !== 'ALL' ? status : undefined
            }
        });
        return response.data;
    },

    // Get single tenant details
    getTenant: async (tenantId: string) => {
        const response = await api.get(`/platform/tenants/${tenantId}`);
        return response.data;
    },

    // Create a new tenant
    createTenant: async (data: CreateTenantData) => {
        const response = await api.post('/platform/tenants', data);
        return response.data;
    },

    // Update tenant profile (e.g., name, status)
    updateTenant: async (tenantId: string, data: UpdateTenantData) => {
        const response = await api.patch(`/platform/tenants/${tenantId}`, data);
        return response.data;
    },

    // Suspend a tenant
    suspendTenant: async (tenantId: string) => {
        const response = await api.patch(`/platform/tenants/${tenantId}/suspend`);
        return response.data;
    },

    // Activate a tenant
    activateTenant: async (tenantId: string) => {
        const response = await api.patch(`/platform/tenants/${tenantId}/activate`);
        return response.data;
    },

    // Delete a tenant
    deleteTenant: async (tenantId: string) => {
        const response = await api.delete(`/platform/tenants/${tenantId}`);
        return response.data;
    },

    // Assign a subscription plan
    assignPlan: async (tenantId: string, data: AssignPlanData) => {
        const response = await api.post(`/platform/tenants/${tenantId}/assign-plan`, data);
        return response.data;
    },

    // Get tenant users
    getTenantUsers: async (tenantId: string, page = 1, limit = 10) => {
        const response = await api.get(`/platform/tenants/${tenantId}/users`, {
            params: { page, limit }
        });
        return response.data;
    },

    // Get tenant subscription details
    getSubscription: async (tenantId: string) => {
        const response = await api.get(`/platform/tenants/${tenantId}/subscription`);
        return response.data;
    },

    // Get tenant payment history
    getPaymentHistory: async (tenantId: string) => {
        const response = await api.get(`/platform/tenants/${tenantId}/payments`);
        return response.data;
    },

    // Get roles for a tenant/business
    getRoles: async (businessId: string) => {
        const response = await api.get(`/platform/tenants/${businessId}/roles`);
        return response.data;
    },

    // Reset tenant user password
    resetUserPassword: async (userId: string, data: { newPassword: string }) => {
        const response = await api.patch(`/platform/tenants/users/${userId}/reset-password`, data);
        return response.data;
    },

    // Get platform global stats
    getPlatformStats: async () => {
        const response = await api.get('/platform/analytics/stats');
        return response.data;
    },

    // Get revenue growth chart data
    getRevenueChart: async () => {
        const response = await api.get('/platform/analytics/revenue-chart');
        return response.data;
    },

    // Get business distribution data
    getDistribution: async () => {
        const response = await api.get('/platform/analytics/distribution');
        return response.data;
    },

    // Get recent registrations with revenue
    getRecentRegistrations: async () => {
        const response = await api.get('/platform/analytics/recent-registrations');
        return response.data;
    },

    // Get system report
    getSystemReport: async () => {
        const response = await api.get('/platform/analytics/report/system');
        return response.data;
    },

    // Export tenant data
    exportTenants: async () => {
        const response = await api.get('/platform/analytics/export/tenants');
        return response.data;
    },

    // Get platform global payments
    getPayments: async () => {
        const response = await api.get('/platform/analytics/payments');
        return response.data;
    },

    // Get payment summary stats
    getPaymentSummary: async () => {
        const response = await api.get('/platform/analytics/payments/summary');
        return response.data;
    }
};

export default TenantService;
