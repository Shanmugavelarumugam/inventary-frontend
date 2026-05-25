import api from './axios';

export interface TenantStats {
  totalProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
  nearExpiryCount: number;
  todaySales: number;
  monthlySales: number;
  totalOrders: number;
  salesTrend: { date: string; amount: number; orders: number }[];
  topProducts: { name: string; totalSold: number }[];
  growth: {
    sales: number;
    monthly: number;
    orders: number;
  };
  insights: string[];
}

export interface AdvancedStats {
    totalRevenue: number;
    totalStockValue: number;
}

export interface SalesTrendItem {
    month: string;
    value: number;
}

export interface DomainWidget {
  id: string;
  title: string;
  message: string;
}

export interface InventorySummary {
  totalProducts: number;
  lowStockCount: number;
  outOfStockCount: number;
  inventoryGrowth: number;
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
  },

  getDomainWidgets: async (): Promise<DomainWidget[]> => {
    const response = await api.get('/tenant/dashboard/domain-widgets');
    return response.data;
  },

  getInventorySummary: async (): Promise<InventorySummary> => {
    const response = await api.get('/tenant/dashboard/inventory-summary');
    return response.data;
  },

  getSystemHealth: async (): Promise<{ status: string; timestamp: string }> => {
    const response = await api.get('/tenant/dashboard/health');
    return response.data;
  },

  getModuleStatus: async (): Promise<Record<string, string>> => {
    const response = await api.get('/tenant/dashboard/modules');
    return response.data;
  }
};

export default AnalyticsService;
