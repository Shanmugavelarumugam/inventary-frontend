import api from './axios';

export enum SupplierType {
  WHOLESALE = 'WHOLESALE',
  DISTRIBUTOR = 'DISTRIBUTOR',
  LOCAL_VENDOR = 'LOCAL_VENDOR',
  MANUFACTURER = 'MANUFACTURER',
}

export enum SupplierStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  BLOCKED = 'BLOCKED',
}

export interface Supplier {
  id: string;
  name: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  gstNumber: string;
  type: SupplierType;
  status: SupplierStatus;
  currentBalance: number;
  paymentTerms: string;
  notes: string;
  createdAt: string;
}

export interface SupplierLedger {
  id: string;
  supplierId: string;
  type: string;
  amount: number;
  balanceAfter: number;
  referenceId?: string;
  referenceNumber?: string;
  notes?: string;
  createdAt: string;
}

export interface SupplierAnalytics {
  totalOutstanding: number;
  totalSuppliers: number;
  supplierMix: {
      wholesale: number;
      distributor: number;
      local: number;
      manufacturer: number;
  };
  topByBalance: Array<{
      name: string;
      currentBalance: string | number;
  }>;
}

const SuppliersService = {
  getSuppliers: async (): Promise<Supplier[]> => {
    const response = await api.get('/tenant/suppliers');
    return response.data;
  },

  getSupplier: async (id: string): Promise<Supplier> => {
    const response = await api.get(`/tenant/suppliers/${id}`);
    return response.data;
  },

  createSupplier: async (data: Partial<Supplier>): Promise<Supplier> => {
    const response = await api.post('/tenant/suppliers', data);
    return response.data;
  },

  updateSupplier: async (id: string, data: Partial<Supplier>): Promise<Supplier> => {
    const response = await api.patch(`/tenant/suppliers/${id}`, data);
    return response.data;
  },

  getLedger: async (id: string): Promise<SupplierLedger[]> => {
    const response = await api.get(`/tenant/suppliers/${id}/ledger`);
    return response.data;
  },

  recordPayment: async (id: string, data: { amount: number; reference?: string; notes?: string }): Promise<Record<string, unknown>> => {
    const response = await api.post(`/tenant/suppliers/${id}/payment`, data);
    return response.data;
  },

  getAnalytics: async (): Promise<SupplierAnalytics> => {
    const response = await api.get('/tenant/suppliers/analytics');
    return response.data;
  },
};

export default SuppliersService;
