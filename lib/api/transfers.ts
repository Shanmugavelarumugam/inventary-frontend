import api from './axios';

export enum StockTransferStatus {
  PENDING = 'PENDING',
  IN_TRANSIT = 'IN_TRANSIT',
  RECEIVED = 'RECEIVED',
  CANCELLED = 'CANCELLED',
}

export interface StockTransferItem {
  id: string;
  productId: string;
  quantity: number;
  product?: {
      id: string;
      name: string;
  };
}

export interface StockTransfer {
  id: string;
  fromBranchId: string;
  toBranchId: string;
  fromBranch?: {
      id: string;
      name: string;
  };
  toBranch?: {
      id: string;
      name: string;
  };
  status: StockTransferStatus;
  notes: string;
  transferredById: string;
  transferredBy?: {
      id: string;
      name: string;
  };
  receivedById: string;
  receivedBy?: {
      id: string;
      name: string;
  };
  items: StockTransferItem[];
  createdAt: string;
}

const TransfersService = {
  getTransfers: async (): Promise<StockTransfer[]> => {
    const response = await api.get('/tenant/transfers');
    return response.data;
  },

  getTransfer: async (id: string): Promise<StockTransfer> => {
    const response = await api.get(`/tenant/transfers/${id}`);
    return response.data;
  },

  initiateTransfer: async (data: { fromBranchId: string; toBranchId: string; items: { productId: string; quantity: number }[]; notes?: string }): Promise<StockTransfer> => {
    const response = await api.post('/tenant/transfers', data);
    return response.data;
  },

  dispatchTransfer: async (id: string): Promise<StockTransfer> => {
    const response = await api.post(`/tenant/transfers/${id}/dispatch`);
    return response.data;
  },

  receiveTransfer: async (id: string): Promise<StockTransfer> => {
    const response = await api.post(`/tenant/transfers/${id}/receive`);
    return response.data;
  },

  cancelTransfer: async (id: string): Promise<StockTransfer> => {
    const response = await api.post(`/tenant/transfers/${id}/cancel`);
    return response.data;
  },
};

export default TransfersService;
