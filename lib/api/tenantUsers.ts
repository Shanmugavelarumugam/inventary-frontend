import api from './axios';

export interface TenantUser {
  id: string;
  name: string;
  email: string;
  role: string | { id: string; name: string };
  isActive: boolean;
  lastLoginAt?: string;
  createdAt?: string;
}

export interface TenantUsersResponse {
  data: TenantUser[];
  total: number;
  page: number;
  limit: number;
}

export interface GetUsersParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: 'active' | 'inactive';
  role?: string;
}

export const tenantUsersApi = {
  getUsers: async (params: GetUsersParams): Promise<TenantUsersResponse> => {
    const response = await api.get('/users', { params });
    return response.data;
  },

  createUser: async (data: Omit<TenantUser, 'id' | 'isActive'> & { password?: string }) => {
    const response = await api.post('/users', data);
    return response.data;
  },

  updateUser: async (id: string, data: Partial<TenantUser>) => {
    const response = await api.patch(`/users/${id}`, data);
    return response.data;
  },

  resetPassword: async (id: string, newPassword: string) => {
    const response = await api.post(`/users/${id}/reset-password`, { newPassword });
    return response.data;
  },

  setStatus: async (id: string, isActive: boolean) => {
    const endpoint = isActive ? 'activate' : 'deactivate';
    const response = await api.patch(`/users/${id}/${endpoint}`);
    return response.data;
  },

  getRoles: async () => {
    const response = await api.get('/roles');
    return response.data;
  }
};
