import api from './axios';

export enum CategoryStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
}

export interface Category {
    id: string;
    name: string;
    code: string | null;
    description: string | null;
    displayOrder: number;
    icon: string | null;
    color: string | null;
    status: CategoryStatus;
    parentCategoryId: string | null;
    parent?: Category;
    children?: Category[];
    productsCount?: number;
    createdAt: string;
}

export interface Unit {
    id: string;
    name: string;
    shortName?: string;
}

export interface Brand {
    id: string;
    name: string;
}

export enum ProductStatus {
    ACTIVE = 'ACTIVE',
    INACTIVE = 'INACTIVE',
    DRAFT = 'DRAFT',
}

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
    reason: string | null;
    reference: string | null;
    performedById: string | null;
    performedBy?: { name: string };
    createdAt: string;
}

export interface Product {
    id: string;
    name: string;
    sku: string;
    barcode: string;
    purchasePrice: number;
    price: number; // Selling Price
    mrp: number | null;
    discount: number;
    taxRate: number;
    stockQty: number;
    minStockLevel: number;
    manufactureDate: string | null;
    expiryDate: string | null;
    batchNumber: string | null;
    manufacturer: string | null;
    scheduleType: string | null;
    shelfLocation: string | null;
    isRecipeItem: boolean;
    status: ProductStatus;
    categoryId: string | null;
    category?: Category;
    unitId: string | null;
    unit?: Unit;
    brandId: string | null;
    brand?: Brand;
    createdAt: string;
    updatedAt: string;
}

export interface CreateProductData extends Partial<Omit<Product, 'id' | 'createdAt' | 'updatedAt' | 'category' | 'unit' | 'brand'>> {
    name: string;
    price: number;
    stockQty: number;
}

const InventoryService = {
    getProducts: async (params: {
        search?: string,
        categoryId?: string,
        brandId?: string,
        minStock?: boolean,
        outOfStock?: boolean,
        page?: number,
        limit?: number,
        sortBy?: string,
        sortOrder?: 'ASC' | 'DESC'
    } = {}): Promise<{ items: Product[], meta: { totalItems: number; itemCount: number; itemsPerPage: number; totalPages: number; currentPage: number; } }> => {
        const response = await api.get('/tenant/products', { params });
        return response.data;
    },

    getProduct: async (id: string): Promise<Product> => {
        const response = await api.get(`/tenant/products/${id}`);
        return response.data;
    },

    createProduct: async (data: CreateProductData): Promise<Product> => {
        const response = await api.post('/tenant/products', data);
        return response.data;
    },

    updateProduct: async (id: string, data: Partial<Product>): Promise<Product> => {
        const response = await api.patch(`/tenant/products/${id}`, data);
        return response.data;
    },

    duplicateProduct: async (id: string): Promise<Product> => {
        const response = await api.post(`/tenant/products/${id}/duplicate`);
        return response.data;
    },

    setProductStatus: async (id: string, status: ProductStatus): Promise<Product> => {
        const response = await api.patch(`/tenant/products/${id}/status`, { status });
        return response.data;
    },

    deleteProduct: async (id: string): Promise<void> => {
        await api.delete(`/tenant/products/${id}`);
    },

    bulkImport: async (products: Partial<Product>[]): Promise<void> => {
        await api.post('/tenant/products/bulk-import', products);
    },

    // Stock Movements
    getStockMovements: async (productId?: string): Promise<StockMovement[]> => {
        const response = await api.get('/tenant/inventory/movements', { params: { productId } });
        return response.data;
    },

    adjustStock: async (data: { 
        productId: string, 
        quantity: number, 
        type: MovementType, 
        reason?: string, 
        reference?: string 
    }): Promise<StockMovement> => {
        const response = await api.post('/tenant/inventory/movements/adjust', data);
        return response.data;
    },

    verifyIntegrity: async (): Promise<{ isValid: boolean, totalChecked: number, verifiedAt: string }> => {
        const response = await api.get('/tenant/inventory/movements/verify-integrity');
        return response.data;
    },

    // Master Data
    getCategories: async (): Promise<Category[]> => {
        const response = await api.get('/tenant/products/categories');
        return response.data;
    },

    createCategory: async (data: Partial<Category>): Promise<Category> => {
        const response = await api.post('/tenant/products/categories', data);
        return response.data;
    },

    updateCategory: async (id: string, data: Partial<Category>): Promise<Category> => {
        const response = await api.patch(`/tenant/products/categories/${id}`, data);
        return response.data;
    },

    deleteCategory: async (id: string): Promise<void> => {
        await api.delete(`/tenant/products/categories/${id}`);
    },

    getUnits: async (): Promise<Unit[]> => {
        const response = await api.get('/tenant/products/units');
        return response.data;
    },

    createUnit: async (name: string, shortName?: string): Promise<Unit> => {
        const response = await api.post('/tenant/products/units', { name, shortName });
        return response.data;
    },

    updateUnit: async (id: string, data: { name?: string; shortName?: string }): Promise<Unit> => {
        const response = await api.patch(`/tenant/products/units/${id}`, data);
        return response.data;
    },

    deleteUnit: async (id: string): Promise<void> => {
        await api.delete(`/tenant/products/units/${id}`);
    },

    getBrands: async (): Promise<Brand[]> => {
        const response = await api.get('/tenant/products/brands');
        return response.data;
    },

    createBrand: async (name: string): Promise<Brand> => {
        const response = await api.post('/tenant/products/brands', { name });
        return response.data;
    },

    updateBrand: async (id: string, data: { name: string }): Promise<Brand> => {
        const response = await api.patch(`/tenant/products/brands/${id}`, data);
        return response.data;
    },

    deleteBrand: async (id: string): Promise<void> => {
        await api.delete(`/tenant/products/brands/${id}`);
    }
};

export default InventoryService;

