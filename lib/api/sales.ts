import api from './axios';

export enum InvoiceStatus {
    DRAFT = 'DRAFT',
    PAID = 'PAID',
    VOID = 'VOID',
    CANCELLED = 'CANCELLED',
}

export enum PaymentMethod {
    CASH = 'CASH',
    CARD = 'CARD',
    UPI = 'UPI',
    CREDIT = 'CREDIT',
}

export enum SalesOrderStatus {
    PENDING = 'PENDING',
    CONFIRMED = 'CONFIRMED',
    PREPARING = 'PREPARING',
    READY = 'READY',
    DELIVERED = 'DELIVERED',
    CANCELLED = 'CANCELLED',
}

export interface Customer {
    id: string;
    name: string;
    phone: string;
    email: string;
    address: string;
    loyaltyPoints: number;
    createdAt: string;
}

export interface InvoiceItem {
    id: string;
    productId: string;
    product?: { name: string; sku: string };
    quantity: number;
    unitPrice: number;
    taxAmount: number;
    totalLineAmount: number;
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    customerId: string;
    customer?: Customer;
    subTotal: number;
    taxAmount: number;
    discountAmount: number;
    totalAmount: number;
    status: InvoiceStatus;
    paymentMethod: PaymentMethod;
    items: InvoiceItem[];
    createdAt: string;
}

export interface SalesOrder {
    id: string;
    orderNumber: string;
    customerId: string;
    customer?: Customer;
    status: SalesOrderStatus;
    totalAmount: number;
    createdAt: string;
}

export interface SalesAnalytics {
    totalRevenue?: number;
    orderCount: number;
    averageOrderValue?: number;
    revenueByDay?: { date: string; amount: number }[];
    dailySales: number;
    paymentModeSplit: Record<string, number>;
    salesTrend?: { name: string; value: number }[];
    categoryData?: { name: string; value: number }[];
}

const SalesService = {
    // Customers
    getCustomers: async (): Promise<Customer[]> => {
        const response = await api.get('/tenant/customers');
        return response.data;
    },

    createCustomer: async (data: Partial<Customer>): Promise<Customer> => {
        const response = await api.post('/tenant/customers', data);
        return response.data;
    },

    // Invoices / Billing
    getInvoices: async (): Promise<Invoice[]> => {
        const response = await api.get('/tenant/sales/invoices');
        return response.data;
    },

    processSale: async (data: {
        customerId?: string;
        paymentMethod: PaymentMethod;
        items: { productId: string; quantity: number; unitPrice: number; taxRate?: number }[];
        discountAmount?: number;
        source?: string;
        orderId?: string;
    }): Promise<Invoice> => {
        const response = await api.post('/tenant/sales/invoices', data);
        return response.data;
    },

    // Orders
    getOrders: async (): Promise<SalesOrder[]> => {
        const response = await api.get('/tenant/sales/orders');
        return response.data;
    },

    updateOrderStatus: async (id: string, status: SalesOrderStatus): Promise<SalesOrder> => {
        const response = await api.patch(`/tenant/sales/orders/${id}/status`, { status });
        return response.data;
    },

    // Returns
    processReturn: async (data: {
        invoiceId: string;
        reason: string;
        refundAmount: number;
        items: { productId: string; quantity: number }[];
    }): Promise<unknown> => {
        const response = await api.post('/tenant/sales/returns', data);
        return response.data;
    },

    // Analytics
    getAnalytics: async (): Promise<SalesAnalytics> => {
        const response = await api.get('/tenant/sales/analytics');
        return response.data;
    },
};

export default SalesService;
