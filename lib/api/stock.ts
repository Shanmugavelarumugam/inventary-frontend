import api from './axios';
import { Product } from './inventory';

export enum MovementType {
    IN = 'IN',
    OUT = 'OUT',
    ADJUSTMENT = 'ADJUSTMENT',
    DAMAGE = 'DAMAGE',
    SCRAP = 'SCRAP',
    PURCHASE = 'PURCHASE',
    SALE = 'SALE',
    TRANSFER = 'TRANSFER',
    RETURN = 'RETURN',
}

export interface StockMovement {
    id: string;
    productId: string;
    product?: Product;
    quantity: number;
    type: MovementType;
    reason?: string;
    reference?: string;
    branchId?: string;
    performedById?: string;
    performedBy?: {
        name: string;
        email: string;
    };
    createdAt: string;
}

export interface StockAnalytics {
    totalValue: number;
    outOfStock: number;
    lowStock: number;
    stockIn24h: number;
    stockOut24h: number;
    totalSKUs: number;
}

class StockService {
    async getAnalytics(): Promise<StockAnalytics> {
        const response = await api.get('/inventory/movements/analytics');
        return response.data;
    }

    async getMovements(productId?: string): Promise<StockMovement[]> {
        const response = await api.get('/inventory/movements', {
            params: { productId }
        });
        return response.data;
    }

    async adjustStock(data: {
        productId: string;
        quantity: number;
        type: MovementType;
        reason?: string;
        reference?: string;
        branchId?: string;
    }): Promise<StockMovement> {
        const response = await api.post('/inventory/movements/adjust', data);
        return response.data;
    }
}

const stockService = new StockService();
export default stockService;
