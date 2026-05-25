import api from './axios';

export enum CustomerType {
  RETAIL = 'RETAIL',
  WHOLESALE = 'WHOLESALE',
  MEMBER = 'MEMBER',
  CORPORATE = 'CORPORATE',
}

export enum CustomerStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  BLOCKED = 'BLOCKED',
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  gstNumber: string;
  type: CustomerType;
  status: CustomerStatus;
  creditLimit: number;
  currentBalance: number;
  loyaltyPoints: number;
  notes: string;
  createdAt: string;
}

export interface CustomerLedger {
  id: string;
  customerId: string;
  type: string;
  amount: number;
  balanceAfter: number;
  referenceId?: string;
  referenceNumber?: string;
  notes?: string;
  createdAt: string;
}

export interface CustomerAnalytics {
    totalCustomers: number;
    totalOutstanding: number;
    customerMix: {
        retail: number;
        wholesale: number;
        member: number;
        corporate: number;
    };
    topByBalance: Array<{
        name: string;
        currentBalance: string | number;
    }>;
}

const CustomersService = {
  getCustomers: async (): Promise<Customer[]> => {
    const response = await api.get('/tenant/customers');
    return response.data;
  },

  getCustomer: async (id: string): Promise<Customer> => {
    const response = await api.get(`/tenant/customers/${id}`);
    return response.data;
  },

  createCustomer: async (data: Partial<Customer>): Promise<Customer> => {
    const response = await api.post('/tenant/customers', data);
    return response.data;
  },

  updateCustomer: async (id: string, data: Partial<Customer>): Promise<Customer> => {
    const response = await api.patch(`/tenant/customers/${id}`, data);
    return response.data;
  },

  getLedger: async (id: string): Promise<CustomerLedger[]> => {
    const response = await api.get(`/tenant/customers/${id}/ledger`);
    return response.data;
  },

  recordPayment: async (id: string, data: { amount: number; reference?: string; notes?: string }): Promise<Record<string, unknown>> => {
    const response = await api.post(`/tenant/customers/${id}/payment`, data);
    return response.data;
  },

  getAnalytics: async (): Promise<CustomerAnalytics> => {
    const response = await api.get('/tenant/customers/analytics');
    return response.data;
  },
};

export default CustomersService;
