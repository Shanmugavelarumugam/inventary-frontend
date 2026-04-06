import api from './axios';

export enum TransferStatus {
    DRAFT = 'DRAFT',
    PENDING = 'PENDING',
    SHIPPED = 'SHIPPED',
    RECEIVED = 'RECEIVED',
    CANCELLED = 'CANCELLED',
}

export interface Branch {
    id: string;
    name: string;
    location: string;
}

export interface StockTransferItem {
    id: string;
    productId: string;
    product?: { name: string; sku: string };
    quantity: number;
}

export interface StockTransfer {
    id: string;
    fromBranchId: string;
    fromBranch?: Branch;
    toBranchId: string;
    toBranch?: Branch;
    transferDate: string;
    status: TransferStatus;
    notes: string;
    items: StockTransferItem[];
    createdAt: string;
}

const BranchesService = {
    // Branches
    getBranches: async (): Promise<Branch[]> => {
        const response = await api.get('/branches');
        return response.data;
    },

    createBranch: async (data: Partial<Branch>): Promise<Branch> => {
        const response = await api.post('/branches', data);
        return response.data;
    },

    // Transfers
    getTransfers: async (): Promise<StockTransfer[]> => {
        const response = await api.get('/branches/transfers');
        return response.data;
    },

    initiateTransfer: async (data: {
        fromBranchId: string;
        toBranchId: string;
        items: { productId: string; quantity: number }[];
        notes?: string;
    }): Promise<StockTransfer> => {
        const response = await api.post('/branches/transfers/initiate', data);
        return response.data;
    },

    receiveTransfer: async (id: string): Promise<StockTransfer> => {
        const response = await api.patch(`/branches/transfers/${id}/receive`);
        return response.data;
    },
};

export default BranchesService;
