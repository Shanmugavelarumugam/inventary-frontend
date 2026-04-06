import api from './axios';

export interface Business {
  id: string;
  name: string;
  companyCode: string;
  domainType: 'pharmacy' | 'supermarket' | 'retail' | 'warehouse' | 'restaurant';
  status: string;
  subscriptionPlan: string;
  maxUsers: number;
  maxProducts: number;
  phone: string;
  email: string;
  address: string;
  currency: string;
}

const BusinessService = {
  getMe: async (): Promise<Business> => {
    const response = await api.get('/business/me');
    return response.data;
  },
};

export default BusinessService;
