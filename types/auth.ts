export interface User {
    id: string;
    email: string;
    name: string;
    role: 'SUPER_ADMIN' | 'SUPPORT_ADMIN' | 'TENANT_ADMIN' | 'TENANT_USER';
    tenantId?: string;
}

export interface Tenant {
    id: string;
    name: string;
    slug: string;
    status: 'ACTIVE' | 'INACTIVE' | 'SUSPENDED';
    subscriptionPlanId: string;
}
