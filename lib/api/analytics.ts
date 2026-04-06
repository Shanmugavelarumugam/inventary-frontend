import api from './axios';

export interface TenantStats {
  totalProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
  nearExpiryCount: number;
  todaySales: number;
  monthlySales: number;
  totalOrders: number;
  salesTrend: { date: string; amount: number }[];
  topProducts: { name: string; totalSold: number }[];
}

export interface AdvancedStats {
    totalRevenue: number;
    totalStockValue: number;
}

export interface SalesTrendItem {
    month: string;
    value: number;
}

export interface RecentActivity {
  id: string;
  productName: string;
  quantity: number;
  type: 'IN' | 'OUT';
  createdAt: string;
}

const AnalyticsService = {
  getTenantStats: async (): Promise<TenantStats> => {
    const response = await api.get('/tenant/dashboard/summary');
    return response.data;
  },

  getRecentActivity: async (): Promise<RecentActivity[]> => {
    const response = await api.get('/tenant/dashboard/recent-activities');
    return response.data;
  },

  getAdvancedStats: async (): Promise<AdvancedStats> => {
    const response = await api.get('/tenant/dashboard/insights');
    return response.data;
  },

  getSalesTrend: async (): Promise<SalesTrendItem[]> => {
    const response = await api.get('/tenant/dashboard/sales-overview');
    return response.data;
  }
};

export default AnalyticsService;
