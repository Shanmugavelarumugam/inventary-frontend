import api from './axios';

export enum BranchType {
  STORE = 'STORE',
  WAREHOUSE = 'WAREHOUSE',
  OUTLET = 'OUTLET',
  KITCHEN = 'KITCHEN',
  COUNTER = 'COUNTER',
}

export enum BranchStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export interface Branch {
  id: string;
  name: string;
  code: string;
  address: string;
  city: string;
  phone: string;
  type: BranchType;
  status: BranchStatus;
  openingDate: string;
  managerUserId?: string;
  manager?: {
      id: string;
      name: string;
  };
  createdAt: string;
}

export interface PerformanceStats {
    totalBranches: number;
    topBranch: string;
    branchSales?: { name: string; sales: number }[];
    globalRevenue?: number;
    stockValuation?: number;
}

export interface BranchInventoryItem {
    id: string;
    quantity: number;
    product?: {
        name: string;
        sku: string;
        category?: string;
    };
}

const BranchesService = {
  getBranches: async (): Promise<Branch[]> => {
    const response = await api.get('/tenant/branches');
    return response.data;
  },

  getBranch: async (id: string): Promise<Branch> => {
    const response = await api.get(`/tenant/branches/${id}`);
    return response.data;
  },

  createBranch: async (data: Partial<Branch>): Promise<Branch> => {
    const response = await api.post('/tenant/branches', data);
    return response.data;
  },

  updateBranch: async (id: string, data: Partial<Branch>): Promise<Branch> => {
    const response = await api.patch(`/tenant/branches/${id}`, data);
    return response.data;
  },

  getInventory: async (id: string): Promise<BranchInventoryItem[]> => {
    const response = await api.get(`/tenant/branches/${id}/inventory`);
    return response.data;
  },

  assignUser: async (id: string, userId: string): Promise<Record<string, unknown>> => {
    const response = await api.post(`/tenant/branches/${id}/assign`, { userId });
    return response.data;
  },

  getPerformance: async (): Promise<PerformanceStats> => {
    const response = await api.get('/tenant/branches/performance');
    return response.data;
  },
};

export default BranchesService;
