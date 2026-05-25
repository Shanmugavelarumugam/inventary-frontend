import api from './axios';

export enum POStatus {
    DRAFT = 'DRAFT',
    SENT = 'SENT',
    PARTIAL = 'PARTIAL',
    COMPLETED = 'COMPLETED',
    CANCELLED = 'CANCELLED',
}

export enum InvoiceStatus {
    UNPAID = 'UNPAID',
    PARTIAL = 'PARTIAL',
    PAID = 'PAID',
    OVERDUE = 'OVERDUE',
}

export enum PaymentMode {
    CASH = 'CASH',
    UPI = 'UPI',
    CARD = 'CARD',
    BANK_TRANSFER = 'BANK_TRANSFER',
    CREDIT = 'CREDIT',
}

export interface Supplier {
    id: string;
    name: string;
    email: string;
    phone: string;
    gstNumber: string;
    address: string;
    createdAt: string;
}

export interface POItem {
    id: string;
    productId: string;
    product?: { name: string; sku: string };
    quantity: number;
    unitPrice: number;
    taxAmount: number;
    totalLineAmount: number;
}

export interface PurchaseOrder {
    id: string;
    poNumber: string;
    supplierId: string;
    supplier?: Supplier;
    expectedDate: string;
    totalAmount: number;
    status: POStatus;
    notes: string;
    items: POItem[];
    createdAt: string;
}

export interface GRNItem {
    id: string;
    productId: string;
    product?: { name: string; sku: string };
    quantityReceived: number;
    batchNumber?: string;
    expiryDate?: string;
}

export interface GoodsReceipt {
    id: string;
    purchaseOrderId: string;
    purchaseOrder?: PurchaseOrder;
    receivedDate: string;
    notes: string;
    items: GRNItem[];
    createdAt: string;
}

export interface PurchaseInvoice {
    id: string;
    invoiceNumber: string;
    purchaseOrderId: string;
    purchaseOrder?: PurchaseOrder;
    totalAmount: number;
    paidAmount: number;
    dueAmount: number;
    status: InvoiceStatus;
    dueDate: string;
    payments?: SupplierPayment[];
    createdAt: string;
}

export interface SupplierPayment {
    id: string;
    invoiceId: string;
    amount: number;
    paymentDate: string;
    paymentMode: PaymentMode;
    referenceNumber: string;
    notes: string;
}

const ProcurementService = {
    // Suppliers
    getSuppliers: async (): Promise<Supplier[]> => {
        const response = await api.get('/procurement/suppliers');
        return response.data;
    },

    createSupplier: async (data: Partial<Supplier>): Promise<Supplier> => {
        const response = await api.post('/procurement/suppliers', data);
        return response.data;
    },

    // Purchase Orders (PO)
    getPOs: async (): Promise<PurchaseOrder[]> => {
        const response = await api.get('/procurement/po');
        return response.data;
    },

    createPO: async (data: Record<string, unknown>): Promise<PurchaseOrder> => {
        const response = await api.post('/procurement/po', data);
        return response.data;
    },

    updatePOStatus: async (id: string, status: POStatus): Promise<PurchaseOrder> => {
        const response = await api.patch(`/procurement/po/${id}/status`, { status });
        return response.data;
    },

    // Goods Receipt (GRN)
    getGRNs: async (): Promise<GoodsReceipt[]> => {
        const response = await api.get('/procurement/grn');
        return response.data;
    },

    createGRN: async (data: Record<string, unknown>): Promise<GoodsReceipt> => {
        const response = await api.post('/procurement/grn', data);
        return response.data;
    },

    // Invoices
    getInvoices: async (): Promise<PurchaseInvoice[]> => {
        const response = await api.get('/procurement/invoices');
        return response.data;
    },

    createInvoice: async (data: Record<string, unknown>): Promise<PurchaseInvoice> => {
        const response = await api.post('/procurement/invoices', data);
        return response.data;
    },

    // Payments
    recordPayment: async (data: Record<string, unknown>): Promise<SupplierPayment> => {
        const response = await api.post('/procurement/payments', data);
        return response.data;
    },

    getAnalytics: async (): Promise<{
        totalSpent: number,
        totalDue: number,
        poCount: number,
        completedPOs: number,
        supplierCount: number,
        monthlySpend: { month: string, amount: number }[]
    }> => {
        const response = await api.get('/procurement/analytics');
        return response.data;
    },

    // Legacy Purchases (Keep for fallback)
    getPurchases: async (): Promise<Record<string, unknown>[]> => {
        const response = await api.get('/procurement/purchases');
        return response.data;
    },
};

export default ProcurementService;
