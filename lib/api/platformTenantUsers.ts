import api from './axios';

export interface PlatformTenantUserData {
  id: string;
  name: string;
  email: string;
  role: string | { name: string };
  business: {
    id: string;
    name: string;
    companyCode: string;
  };
  isActive: boolean;
  lastLogin: string | null;
  createdAt: string;
}

export interface CreateTenantUserParams {
  businessId: string;
  name: string;
  email: string;
  password: string;
  roleId: string;
}

export interface UpdateTenantUserParams {
  name?: string;
  roleId?: string;
}

const PlatformTenantUserService = {
  // 1. List All Tenant Users
  getUsers: async (params: {
    page?: number;
    limit?: number;
    search?: string;
    businessId?: string;
    role?: string;
    status?: string;
  } = {}) => {
    // Filter out undefined/empty/'all' params to avoid sending invalid values
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([key, value]) => {
        if (value === undefined || value === '') return false;
        if (key === 'businessId' && value === 'all') return false;
        return true;
      })
    );
    const response = await api.get('/platform/tenant-users', { params: cleanParams });
    return response.data;
  },

  // 2. Get Single Tenant User
  getUser: async (id: string) => {
    const response = await api.get(`/platform/tenant-users/${id}`);
    return response.data;
  },

  // 3. Create Tenant User
  createUser: async (data: CreateTenantUserParams) => {
    const response = await api.post('/platform/tenant-users', data);
    return response.data;
  },

  // 4. Update Tenant User
  updateUser: async (id: string, data: UpdateTenantUserParams) => {
    const response = await api.patch(`/platform/tenant-users/${id}`, data);
    return response.data;
  },

  // 5. Reset Tenant User Password
  resetPassword: async (id: string, newPassword: string) => {
    const response = await api.post(`/platform/tenant-users/${id}/reset-password`, { newPassword });
    return response.data;
  },

  // 6. Deactivate User
  deactivateUser: async (id: string) => {
    const response = await api.patch(`/platform/tenant-users/${id}/deactivate`);
    return response.data;
  },

  // 7. Activate User
  activateUser: async (id: string) => {
    const response = await api.patch(`/platform/tenant-users/${id}/activate`);
    return response.data;
  },
};

export default PlatformTenantUserService;
