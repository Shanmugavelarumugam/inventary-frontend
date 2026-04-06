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
    }): Promise<Invoice> => {
        const response = await api.post('/tenant/sales/invoices', data);
        return response.data;
    },
};

export default SalesService;
