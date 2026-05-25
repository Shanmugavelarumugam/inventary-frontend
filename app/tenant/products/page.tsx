"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
    Search, 
    Plus, 
    Layers, 
    Filter, 
    MoreHorizontal, 
    Download, 
    CheckCircle2,
    Loader2,
    X,
    ChevronLeft,
    ChevronRight,
    AlertCircle,
    Boxes,
    SortAsc,
    LayoutGrid,
    Copy,
    Power,
    Bookmark,
    Clock
} from 'lucide-react';
import InventoryService, { 
    Product, 
    Category, 
    Unit, 
    Brand, 
    ProductStatus 
} from '@/lib/api/inventory';
import BusinessService, { Business } from '@/lib/api/business';
import SuppliersService, { Supplier } from '@/lib/api/suppliers';
import AnalyticsService, { InventorySummary } from '@/lib/api/analytics';
import { useAuth } from '@/hooks/useAuth';

type TabType = 'list' | 'categories' | 'units' | 'brands' | 'suppliers';

export default function ProductsPage() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState<TabType>('list');
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [units, setUnits] = useState<Unit[]>([]);
    const [brands, setBrands] = useState<Brand[]>([]);
    const [suppliers, setSuppliers] = useState<Supplier[]>([]);
    const [business, setBusiness] = useState<Business | null>(null);
    const [inventorySummary, setInventorySummary] = useState<InventorySummary | null>(null);
    const [systemHealth, setSystemHealth] = useState<{ status: string; timestamp: string } | null>(null);
    const [moduleStatus, setModuleStatus] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const filterParam = searchParams.get('filter');
    
    const [searchTerm, setSearchTerm] = useState('');
    const [debouncedSearch, setDebouncedSearch] = useState('');

    useEffect(() => {
        const timer = setTimeout(() => setDebouncedSearch(searchTerm), 500);
        return () => clearTimeout(timer);
    }, [searchTerm]);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [submitting, setSubmitting] = useState(false);
    
    // Pagination & Filtering State
    const [page, setPage] = useState(1);
    const [pageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);
    const [sortBy] = useState('createdAt');
    const [sortOrder, setSortOrder] = useState<'ASC' | 'DESC'>('DESC');
    
    // Master Data Modals
    const [masterModal, setMasterModal] = useState<{
        isOpen: boolean;
        type: TabType | 'none';
        item: Record<string, unknown> | null;
    }>({ isOpen: false, type: 'none', item: null });

    const [masterFormData, setMasterFormData] = useState<Record<string, unknown>>({});
    const [importing, setImporting] = useState(false);
    
    // Filters Drawer
    const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
    const [filterData, setFilterData] = useState({
        categoryId: '',
        brandId: '',
        minStock: false,
        outOfStock: false
    });
    
    // Product form state
    const [formData, setFormData] = useState({
        name: '',
        sku: '',
        barcode: '',
        purchasePrice: '',
        price: '',
        mrp: '',
        discount: '0',
        taxRate: '0',
        stockQty: '0',
        minStockLevel: '10',
        manufactureDate: '',
        expiryDate: '',
        categoryId: '',
        unitId: '',
        brandId: '',
        batchNumber: '',
        manufacturer: '',
        scheduleType: '',
        shelfLocation: '',
        isRecipeItem: false
    });

    const fetchData = useCallback(async () => {
        setLoading(true);
        try {
            const [productRes, c, u, b, s, biz, summary, health, modules] = await Promise.all([
                InventoryService.getProducts({
                    search: debouncedSearch,
                    page,
                    limit: pageSize,
                    sortBy,
                    sortOrder,
                    categoryId: filterData.categoryId,
                    brandId: filterData.brandId,
                    minStock: filterData.minStock || filterParam === 'low-stock',
                    outOfStock: filterData.outOfStock || filterParam === 'out-of-stock'
                }),
                InventoryService.getCategories(),
                InventoryService.getUnits(),
                InventoryService.getBrands(),
                SuppliersService.getSuppliers(),
                BusinessService.getMe(),
                AnalyticsService.getInventorySummary(),
                AnalyticsService.getSystemHealth(),
                AnalyticsService.getModuleStatus()
            ]);
            
            setProducts(productRes.items);
            setTotalItems(productRes.meta.totalItems);
            setTotalPages(productRes.meta.totalPages);
            setInventorySummary(summary);
            setSystemHealth(health);
            setModuleStatus(modules);
            
            setCategories(c);
            setUnits(u);
            setBrands(b);
            setSuppliers(s);
            setBusiness(biz);
        } catch (error: unknown) {
            console.error('Failed to fetch catalog data:', error);
        } finally {
            setLoading(false);
        }
    }, [debouncedSearch, page, pageSize, sortBy, sortOrder, filterParam, filterData]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    // Role Matrix Helpers
    const role = user?.role || '';
    const canCreate = ['TENANT_ADMIN', 'BUSINESS_MANAGER', 'INVENTORY_MANAGER'].includes(role);
    const canDelete = ['TENANT_ADMIN'].includes(role);
    const canManageStatus = ['TENANT_ADMIN', 'BUSINESS_MANAGER'].includes(role);

    const handleFormSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const payload = {
                ...formData,
                price: parseFloat(formData.price),
                purchasePrice: parseFloat(formData.purchasePrice || '0'),
                mrp: formData.mrp ? parseFloat(formData.mrp) : undefined,
                discount: parseFloat(formData.discount || '0'),
                stockQty: parseInt(formData.stockQty),
                minStockLevel: parseInt(formData.minStockLevel),
                taxRate: parseFloat(formData.taxRate),
                manufactureDate: formData.manufactureDate || null,
                expiryDate: formData.expiryDate || null,
                categoryId: formData.categoryId || null,
                unitId: formData.unitId || null,
                brandId: formData.brandId || null
            };

            if (selectedProduct) {
                await InventoryService.updateProduct(selectedProduct.id, payload);
            } else {
                await InventoryService.createProduct(payload as unknown as Parameters<typeof InventoryService.createProduct>[0]);
            }
            
            setIsEditModalOpen(false);
            setActiveTab('list');
            resetForm();
            fetchData();
        } catch (error) {
            console.error('Error saving product:', error);
            alert('Failed to save product. Check required fields or unique SKU.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleMasterSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            const { type, item } = masterModal;
            const data = masterFormData;

            if (type === 'categories') {
                if (item) await InventoryService.updateCategory(item.id as string, data as Parameters<typeof InventoryService.updateCategory>[1]);
                else await InventoryService.createCategory(data as Parameters<typeof InventoryService.createCategory>[0]);
            } else if (type === 'units') {
                if (item) await InventoryService.updateUnit(item.id as string, data as Parameters<typeof InventoryService.updateUnit>[1]);
                else await InventoryService.createUnit(data.name as string, data.shortName as string);
            } else if (type === 'brands') {
                if (item) await InventoryService.updateBrand(item.id as string, { name: data.name as string });
                else await InventoryService.createBrand(data.name as string);
            } else if (type === 'suppliers') {
                if (item) await SuppliersService.updateSupplier(item.id as string, data as Parameters<typeof SuppliersService.updateSupplier>[1]);
                else await SuppliersService.createSupplier(data as Parameters<typeof SuppliersService.createSupplier>[0]);
            }

            setMasterModal({ isOpen: false, type: 'none', item: null });
            fetchData();
        } catch {
            alert('Failed to save master data');
        } finally {
            setSubmitting(false);
        }
    };

    const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setImporting(true);
        try {
            const reader = new FileReader();
            reader.onload = async (event) => {
                const text = event.target?.result as string;
                const rows = text.split('\n').slice(1); // Skip header
                const items = rows.map(row => {
                    const [name, sku, price, stockQty] = row.split(',');
                    if (!name) return null;
                    return { 
                        name: name.trim(), 
                        sku: sku?.trim() || `SKU-${Math.random().toString(36).substring(7)}`, 
                        price: parseFloat(price?.trim() || '0'), 
                        stockQty: parseInt(stockQty?.trim() || '0'),
                        status: ProductStatus.ACTIVE
                    };
                }).filter(i => i !== null);

                if (items.length > 0) {
                    await InventoryService.bulkImport(items as Parameters<typeof InventoryService.bulkImport>[0]);
                    fetchData();
                    alert(`Successfully imported ${items.length} products`);
                }
            };
            reader.readAsText(file);
        } catch {
            alert('Failed to import products. Ensure CSV format is: Name,SKU,Price,Stock');
        } finally {
            setImporting(false);
            if (e.target) e.target.value = '';
        }
    };

    const handleDuplicate = async (id: string) => {
        if (!canCreate) return;
        try {
            await InventoryService.duplicateProduct(id);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to update product');
        }
    };

    const handleToggleStatus = async (product: Product) => {
        if (!canManageStatus) return;
        try {
            const newStatus = product.status === ProductStatus.ACTIVE ? ProductStatus.INACTIVE : ProductStatus.ACTIVE;
            await InventoryService.setProductStatus(product.id, newStatus);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to delete category');
        }
    };

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const _handleDelete = async (id: string) => {
        if (!canDelete) return;
        if (!confirm('Are you sure you want to permanently delete this product?')) return;
        try {
            await InventoryService.deleteProduct(id);
            fetchData();
        } catch (error) {
            console.error(error);
            alert('Failed to delete product');
        }
    };

    const resetForm = (product?: Product) => {
        if (product) {
            setFormData({
                name: product.name,
                sku: product.sku || '',
                barcode: product.barcode || '',
                purchasePrice: product.purchasePrice?.toString() || '0',
                price: product.price?.toString() || '0',
                mrp: product.mrp?.toString() || '',
                discount: product.discount?.toString() || '0',
                taxRate: product.taxRate?.toString() || '0',
                stockQty: product.stockQty?.toString() || '0',
                minStockLevel: product.minStockLevel?.toString() || '10',
                manufactureDate: product.manufactureDate ? new Date(product.manufactureDate).toISOString().split('T')[0] : '',
                expiryDate: product.expiryDate ? new Date(product.expiryDate).toISOString().split('T')[0] : '',
                categoryId: product.categoryId || '',
                unitId: product.unitId || '',
                brandId: product.brandId || '',
                batchNumber: product.batchNumber || '',
                manufacturer: product.manufacturer || '',
                scheduleType: product.scheduleType || '',
                shelfLocation: product.shelfLocation || '',
                isRecipeItem: product.isRecipeItem || false
            });
            setSelectedProduct(product);
        } else {
            setFormData({
                name: '', sku: '', barcode: '', purchasePrice: '', price: '', mrp: '', discount: '0', 
                taxRate: '0', stockQty: '0', minStockLevel: '10', manufactureDate: '', expiryDate: '', 
                categoryId: '', unitId: '', brandId: '', batchNumber: '', manufacturer: '', 
                scheduleType: '', shelfLocation: '', isRecipeItem: false
            });
            setSelectedProduct(null);
        }
    };

    const filteredProducts = products;

    const categoriesCount = categories.length;
    const totalProducts = inventorySummary?.totalProducts ?? 0;
    const lowStockCount = inventorySummary?.lowStockCount ?? 0;
    const outOfStockCount = inventorySummary?.outOfStockCount ?? 0;
    const productGrowth = inventorySummary?.inventoryGrowth ?? 0;

    const renderPageHeader = () => (
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
                <h1 className="text-[40px] font-bold text-[#191c1e] mb-2 font-headline tracking-tight">Product Catalog</h1>
                <p className="text-[#3e494a] font-medium opacity-80">Manage and organize your inventory efficiently</p>
            </div>
            <div className="flex items-center gap-3">
                <div className="relative">
                    <input 
                        type="file" 
                        accept=".csv" 
                        className="hidden" 
                        id="bulk-import-input" 
                        onChange={handleImport}
                        disabled={importing}
                    />
                    <label 
                        htmlFor="bulk-import-input"
                        className="px-6 py-3 rounded-full border border-[#bdc9ca] text-[#00666e] font-semibold hover:bg-[#e6e8ea] transition-all flex items-center gap-2 cursor-pointer"
                    >
                        {importing ? <Loader2 size={20} className="animate-spin" /> : <Download size={20} />}
                        {importing ? 'Importing...' : 'Import'}
                    </label>
                </div>
                {canCreate && (
                    <button 
                        onClick={() => { resetForm(); setIsEditModalOpen(true); }}
                        className="px-6 py-3 rounded-full bg-gradient-to-br from-[#00666e] to-[#00818b] text-white font-semibold shadow-[0_4px_12px_rgba(0,102,110,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2"
                    >
                        <Plus size={20} />
                        Add Product
                    </button>
                )}
            </div>
        </section>
    );

    const renderStatsGrid = () => (
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Total Products */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#00666e]/10 rounded-2xl text-[#00666e]">
                        <Boxes size={24} />
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${productGrowth >= 0 ? 'text-[#00666e] bg-[#f5feff]' : 'text-rose-600 bg-rose-50'}`}>
                        {productGrowth >= 0 ? '+' : ''}{productGrowth.toFixed(1)}%
                    </span>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Total Products</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{totalProducts.toLocaleString()}</p>
            </div>
            {/* Low Stock */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#aa6332]/10 rounded-2xl text-[#8c4b1c]">
                        <AlertCircle size={24} />
                    </div>
                    <span className="text-xs font-semibold text-[#8c4b1c] bg-[#ffdbc8] px-2 py-1 rounded-full">Attention</span>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Low Stock</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{lowStockCount}</p>
            </div>
            {/* Categories */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#515f74]/20 rounded-2xl text-[#515f74]">
                        <Layers size={24} />
                    </div>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Categories</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{categoriesCount}</p>
            </div>
            {/* Out of Stock */}
            <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-[#bdc9ca]/10">
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-[#ffdad6] rounded-2xl text-[#ba1a1a]">
                        <AlertCircle size={24} />
                    </div>
                </div>
                <h3 className="text-[#3e494a] text-[12px] font-black uppercase tracking-wider mb-1">Out of Stock</h3>
                <p className="text-4xl font-bold text-[#191c1e] font-headline">{outOfStockCount}</p>
            </div>
        </section>
    );

    const renderTabs = () => (
        <nav className="flex gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none">
            {(['list', 'categories', 'units', 'brands', 'suppliers'] as TabType[]).map((tab) => (
                <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-8 py-2.5 rounded-full font-bold transition-all text-sm whitespace-nowrap ${activeTab === tab ? 'bg-[#00666e] text-white shadow-md' : 'text-[#3e494a] hover:bg-[#e6e8ea]'}`}
                >
                    {tab === 'list' ? 'Products' : tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
            ))}
        </nav>
    );

    const renderSearchBar = () => (
        <div className="bg-[#f2f4f6] p-4 rounded-2xl mb-6 flex flex-col md:flex-row gap-4 items-center border border-[#bdc9ca]/20">
            <div className="relative flex-grow">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3e494a] opacity-50" size={20} />
                <input 
                    type="text"
                    placeholder="Search by name, SKU or category..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-white border-none rounded-full focus:ring-2 focus:ring-[#00666e]/20 text-sm font-medium"
                />
            </div>
            {filterParam && (
                <button 
                    onClick={() => window.history.replaceState({}, '', '/tenant/products')}
                    className="px-6 py-3 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest border border-rose-100 flex items-center gap-2 hover:bg-rose-100 transition-all"
                >
                    <X size={14} /> Clear Filter: {filterParam.replace('-', ' ')}
                </button>
            )}
            <div className="flex gap-3 w-full md:w-auto">
                <button 
                    onClick={() => setIsFilterDrawerOpen(true)}
                    className={`flex-1 md:flex-none px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 border transition-all text-sm ${(filterData.categoryId || filterData.brandId || filterData.minStock || filterData.outOfStock) ? 'bg-[#00666e] text-white border-[#00666e]' : 'bg-white text-[#3e494a] border-[#bdc9ca]/10 hover:shadow-sm'}`}
                >
                    <Filter size={18} />
                    { (filterData.categoryId || filterData.brandId || filterData.minStock || filterData.outOfStock) ? 'Filters Active' : 'Filters' }
                </button>
                <button 
                    onClick={() => setSortOrder(sortOrder === 'ASC' ? 'DESC' : 'ASC')}
                    className="flex-1 md:flex-none px-6 py-3 bg-white rounded-full text-[#3e494a] font-bold flex items-center justify-center gap-2 border border-[#bdc9ca]/10 hover:shadow-sm transition-all text-sm"
                >
                    <SortAsc size={18} className={sortOrder === 'ASC' ? 'rotate-180 transition-transform' : 'transition-transform'} />
                    Sort
                </button>
            </div>
        </div>
    );

    const renderProductTable = () => (
        <div className="bg-white rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-[#bdc9ca]/10">
            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead className="bg-[#f2f4f6] border-b border-[#bdc9ca]/10">
                        <tr>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Product Details</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">SKU Identity</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Category</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Pricing</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Stock Health</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest">Status</th>
                            <th className="px-8 py-5 text-[11px] font-black text-[#3e494a] uppercase tracking-widest text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[#bdc9ca]/5">
                        {filteredProducts.map((p) => (
                            <tr key={p.id} className="hover:bg-[#f2f4f6]/50 transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-[#eceef0] flex items-center justify-center text-[#3e494a] font-black text-xl shadow-inner group-hover:bg-[#00666e] group-hover:text-white transition-all">
                                            {p.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-[#191c1e] text-sm">{p.name}</div>
                                            <div className="text-[10px] text-[#3e494a] font-black uppercase opacity-60">{p.isRecipeItem ? 'Recipe Material' : 'Inventory SKU'}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-5 text-[12px] font-mono font-bold text-[#3e494a]">{p.sku}</td>
                                <td className="px-8 py-5">
                                    <span className="bg-[#d5e3fc] text-[#3a485b] px-3 py-1 rounded-full text-[10px] font-black tracking-wider uppercase">
                                        {p.category?.name || 'Uncategorized'}
                                    </span>
                                </td>
                                <td className="px-8 py-5 font-headline font-bold text-[#191c1e] text-base">₹{p.price.toLocaleString()}</td>
                                <td className="px-8 py-5">
                                    <div className="space-y-1.5">
                                        <div className="flex items-center gap-2">
                                            <span className={`text-sm font-black ${p.stockQty <= p.minStockLevel ? 'text-[#ba1a1a]' : 'text-[#00666e]'}`}>
                                                {p.stockQty} {p.unit?.shortName || 'Units'}
                                            </span>
                                            {p.stockQty <= p.minStockLevel && <AlertCircle size={14} className="text-[#8c4b1c]" />}
                                        </div>
                                        <div className="w-24 h-1.5 bg-[#eceef0] rounded-full overflow-hidden">
                                            <div 
                                                className={`h-full rounded-full ${p.stockQty === 0 ? 'bg-[#ba1a1a]' : (p.stockQty <= p.minStockLevel ? 'bg-[#8c4b1c]' : 'bg-[#00666e]')}`} 
                                                style={{ width: `${Math.min(100, (p.stockQty / (p.minStockLevel * 5)) * 100)}%` }}
                                            />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-wider ${p.status === ProductStatus.ACTIVE ? 'text-[#00666e]' : 'text-[#3e494a] opacity-50'}`}>
                                        <span className={`h-2 w-2 rounded-full ${p.status === ProductStatus.ACTIVE ? 'bg-[#00818b]' : 'bg-[#6e797a]'}`}></span>
                                        {p.status}
                                    </span>
                                </td>
                                <td className="px-8 py-5 text-right">
                                    <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                                        <button onClick={() => { resetForm(p); setIsEditModalOpen(true); }} className="p-2 hover:bg-[#eceef0] rounded-full text-[#3e494a]"><LayoutGrid size={18} /></button>
                                        <button onClick={() => handleDuplicate(p.id)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#3e494a]"><Copy size={18} /></button>
                                        <button onClick={() => handleToggleStatus(p)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#3e494a]"><Power size={18} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="px-8 py-5 bg-[#f2f4f6]/30 border-t border-[#bdc9ca]/10 flex items-center justify-between">
                <p className="text-xs font-bold text-[#3e494a] opacity-60">Showing {totalItems} SKU entries • Page {page} of {totalPages}</p>
                <div className="flex items-center gap-1">
                    <button 
                        disabled={page === 1}
                        onClick={() => setPage(page - 1)}
                        className="p-2 hover:bg-[#eceef0] rounded-lg text-[#6e797a] disabled:opacity-30"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                        <button 
                            key={p}
                            onClick={() => setPage(p)}
                            className={`h-8 w-8 rounded-lg text-xs font-bold shadow-sm transition-all ${page === p ? 'bg-[#00666e] text-white' : 'bg-white text-[#3e494a] hover:bg-[#eceef0]'}`}
                        >
                            {p}
                        </button>
                    ))}
                    <button 
                        disabled={page === totalPages}
                        onClick={() => setPage(page + 1)}
                        className="p-2 hover:bg-[#eceef0] rounded-lg text-[#6e797a] disabled:opacity-30"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </div>
    );

    const renderCategories = () => (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {categories.map((c) => (
                <div key={c.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                    <div className="flex items-center justify-between mb-4">
                        <div className="h-12 w-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 font-black text-xl">
                            {c.name.charAt(0)}
                        </div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{c.status}</span>
                    </div>
                    <h4 className="text-lg font-bold text-slate-900 mb-1">{c.name}</h4>
                    <p className="text-xs text-slate-500 font-medium mb-4 line-clamp-2">{c.description || 'No description provided.'}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                        <span className="text-[10px] font-bold text-teal-600 uppercase tracking-widest bg-teal-50 px-2 py-1 rounded-lg">Master Data</span>
                        <button className="p-2 text-slate-400 hover:text-teal-600 transition-colors"><MoreHorizontal size={18} /></button>
                    </div>
                </div>
            ))}
            <button 
                onClick={() => {
                    setMasterFormData({ name: '', description: '' });
                    setMasterModal({ isOpen: true, type: 'categories', item: null });
                }}
                className="h-full min-h-[160px] border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-3 text-slate-400 hover:border-teal-500 hover:text-teal-600 transition-all group bg-slate-50/50"
            >
                <Plus size={24} className="group-hover:scale-110 transition-transform" />
                <span className="text-xs font-black uppercase tracking-widest">New Category</span>
            </button>
        </div>
    );

    const renderUnits = () => (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {units.map((u) => (
                <div key={u.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center">
                    <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 mb-4 font-black">
                        {u.shortName || '?'}
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{u.name}</h4>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{u.shortName}</p>
                </div>
            ))}
            <button 
                onClick={() => {
                    setMasterFormData({ name: '', shortName: '' });
                    setMasterModal({ isOpen: true, type: 'units', item: null });
                }}
                className="p-6 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-teal-500 hover:text-teal-600 transition-all bg-slate-50/50"
            >
                <Plus size={20} />
                <span className="text-[10px] font-black uppercase tracking-widest">Add Unit</span>
            </button>
        </div>
    );

    const renderBrands = () => (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {brands.map((b) => (
                <div key={b.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center group">
                    <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-300 mb-4 group-hover:bg-teal-50 group-hover:text-teal-600 transition-all">
                        <Bookmark size={32} />
                    </div>
                    <h4 className="text-sm font-black text-slate-900 uppercase tracking-tight">{b.name}</h4>
                </div>
            ))}
            <button 
                onClick={() => {
                    setMasterFormData({ name: '' });
                    setMasterModal({ isOpen: true, type: 'brands', item: null });
                }}
                className="p-6 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center gap-2 text-slate-400 hover:border-teal-500 hover:text-teal-600 transition-all bg-slate-50/50"
            >
                <Plus size={24} />
                <span className="text-[10px] font-black uppercase tracking-widest">New Brand</span>
            </button>
        </div>
    );

    const renderSuppliers = () => (
        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-slate-50/50 border-b border-slate-100">
                        <tr>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Supplier Name</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Contact Info</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                            <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Balance</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                        {suppliers.map((s) => (
                            <tr key={s.id} className="hover:bg-slate-50/50 transition-colors group">
                                <td className="px-8 py-5">
                                    <div className="font-bold text-slate-900">{s.name}</div>
                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{s.gstNumber || 'No GST Record'}</div>
                                </td>
                                <td className="px-8 py-5">
                                    <div className="text-xs font-medium text-slate-600">{s.phone}</div>
                                    <div className="text-xs text-slate-400">{s.email}</div>
                                </td>
                                <td className="px-8 py-5">
                                    <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase tracking-widest">{s.type}</span>
                                </td>
                                <td className="px-8 py-5 text-right font-black text-slate-900">₹{s.currentBalance.toLocaleString()}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            <div className="p-8 border-t border-slate-50 flex justify-center">
                <button 
                    onClick={() => {
                        setMasterFormData({ name: '', phone: '', email: '', type: 'WHOLESALE' });
                        setMasterModal({ isOpen: true, type: 'suppliers', item: null });
                    }}
                    className="px-8 py-3 border-2 border-dashed border-slate-200 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:border-teal-500 hover:text-teal-600 transition-all flex items-center gap-2"
                >
                    <Plus size={16} /> New Supplier Enrollment
                </button>
            </div>
        </div>
    );

    const renderEditModal = () => (
        <div className="fixed inset-0 bg-[#191c1e]/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <div className="bg-white rounded-[40px] w-full max-w-4xl shadow-2xl p-10 space-y-10 animate-in zoom-in-95 duration-200 overflow-y-auto max-h-[90vh]">
                <div className="flex justify-between items-start border-b border-[#bdc9ca]/10 pb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-[#00666e] rounded-2xl flex items-center justify-center text-white shadow-lg">
                            {selectedProduct ? <LayoutGrid size={24} /> : <Plus size={24} />}
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold font-headline text-[#191c1e]">{selectedProduct ? 'Update SKU Details' : 'New Product Enrollment'}</h3>
                            <p className="text-[#3e494a] font-bold text-[10px] uppercase tracking-widest">{business?.domainType} Context Master Data</p>
                        </div>
                    </div>
                    <button onClick={() => setIsEditModalOpen(false)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#6e797a] transition-all"><ChevronLeft className="rotate-180" size={24} /></button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Product Name *</label>
                            <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold focus:ring-4 focus:ring-[#00666e]/5 transition-all outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">SKU Unique ID</label>
                            <input type="text" value={formData.sku} onChange={e => setFormData({...formData, sku: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold uppercase outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Retail Price (₹) *</label>
                            <input required type="number" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} className="w-full px-5 py-4 bg-[#f5feff] border border-[#00818b]/30 rounded-2xl font-black text-[#00666e] text-lg outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Base Cost (₹)</label>
                            <input type="number" value={formData.purchasePrice} onChange={e => setFormData({...formData, purchasePrice: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold outline-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Category</label>
                            <select value={formData.categoryId} onChange={e => setFormData({...formData, categoryId: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold outline-none">
                                <option value="">Select Category</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-[11px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Unit of Measure</label>
                            <select value={formData.unitId} onChange={e => setFormData({...formData, unitId: e.target.value})} className="w-full px-5 py-4 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-2xl font-bold outline-none">
                                <option value="">Select Unit</option>
                                {units.map(u => <option key={u.id} value={u.id}>{u.name} ({u.shortName})</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="pt-6 flex gap-4">
                        <button type="button" onClick={() => setIsEditModalOpen(false)} className="flex-1 px-8 py-4 bg-[#eceef0] text-[#3e494a] rounded-full font-bold uppercase tracking-widest hover:bg-[#e0e3e5] transition-all">Cancel</button>
                        <button type="submit" disabled={submitting} className="flex-[2] px-8 py-4 bg-[#00666e] text-white rounded-full font-bold uppercase tracking-widest shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3">
                            {submitting ? <Loader2 className="animate-spin" size={20} /> : <CheckCircle2 size={20} />}
                            {submitting ? 'Processing...' : (selectedProduct ? 'Update Catalog' : 'Enroll Product')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );

    const renderFilterDrawer = () => {
        if (!isFilterDrawerOpen) return null;

        return (
            <div className="fixed inset-0 z-[120] flex justify-end">
                <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsFilterDrawerOpen(false)} />
                <div className="relative w-full max-w-sm bg-white h-full shadow-2xl p-8 flex flex-col animate-in slide-in-from-right duration-300">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold font-headline text-[#191c1e]">Advanced Filters</h3>
                        <button onClick={() => setIsFilterDrawerOpen(false)} className="p-2 hover:bg-[#eceef0] rounded-full text-[#6e797a]"><X size={20} /></button>
                    </div>

                    <div className="flex-grow space-y-8 overflow-y-auto">
                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-[#3e494a] tracking-widest">Filter by Category</label>
                            <select 
                                value={filterData.categoryId} 
                                onChange={e => setFilterData({...filterData, categoryId: e.target.value})}
                                className="w-full px-5 py-3 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-xl font-bold outline-none"
                            >
                                <option value="">All Categories</option>
                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                            </select>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase text-[#3e494a] tracking-widest">Filter by Brand</label>
                            <select 
                                value={filterData.brandId} 
                                onChange={e => setFilterData({...filterData, brandId: e.target.value})}
                                className="w-full px-5 py-3 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-xl font-bold outline-none"
                            >
                                <option value="">All Brands</option>
                                {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                            </select>
                        </div>

                        <div className="space-y-4 pt-4">
                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className={`w-10 h-6 rounded-full transition-all relative ${filterData.minStock ? 'bg-[#00666e]' : 'bg-[#bdc9ca]'}`}>
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${filterData.minStock ? 'left-5' : 'left-1'}`} />
                                </div>
                                <input 
                                    type="checkbox" 
                                    className="hidden" 
                                    checked={filterData.minStock} 
                                    onChange={e => setFilterData({...filterData, minStock: e.target.checked})} 
                                />
                                <span className="text-sm font-bold text-[#191c1e]">Show Low Stock Only</span>
                            </label>

                            <label className="flex items-center gap-3 cursor-pointer group">
                                <div className={`w-10 h-6 rounded-full transition-all relative ${filterData.outOfStock ? 'bg-rose-600' : 'bg-[#bdc9ca]'}`}>
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${filterData.outOfStock ? 'left-5' : 'left-1'}`} />
                                </div>
                                <input 
                                    type="checkbox" 
                                    className="hidden" 
                                    checked={filterData.outOfStock} 
                                    onChange={e => setFilterData({...filterData, outOfStock: e.target.checked})} 
                                />
                                <span className="text-sm font-bold text-[#191c1e]">Show Out of Stock Only</span>
                            </label>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-[#bdc9ca]/10 flex gap-3">
                        <button 
                            onClick={() => {
                                setFilterData({ categoryId: '', brandId: '', minStock: false, outOfStock: false });
                                setIsFilterDrawerOpen(false);
                            }}
                            className="flex-1 px-6 py-3 bg-[#eceef0] text-[#3e494a] rounded-full font-bold text-sm"
                        >
                            Reset
                        </button>
                        <button 
                            onClick={() => setIsFilterDrawerOpen(false)}
                            className="flex-1 px-6 py-3 bg-[#00666e] text-white rounded-full font-bold text-sm"
                        >
                            Apply
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const renderMasterModal = () => {
        if (!masterModal.isOpen) return null;
        const { type, item } = masterModal;
        const title = item ? `Edit ${type.slice(0, -1)}` : `Add New ${type.slice(0, -1)}`;

        return (
            <div className="fixed inset-0 bg-[#191c1e]/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
                <div className="bg-white rounded-[32px] w-full max-w-lg shadow-2xl p-8 animate-in zoom-in-95 duration-200">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="text-xl font-bold font-headline text-[#191c1e] capitalize">{title}</h3>
                        <button onClick={() => setMasterModal({ isOpen: false, type: 'none', item: null })} className="p-2 hover:bg-[#eceef0] rounded-full text-[#6e797a]"><X size={20} /></button>
                    </div>
                    <form onSubmit={handleMasterSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Name</label>
                            <input 
                                required 
                                type="text" 
                                value={(masterFormData.name as string) || ''} 
                                onChange={e => setMasterFormData({...masterFormData, name: e.target.value})} 
                                className="w-full px-5 py-3 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-xl font-bold outline-none" 
                            />
                        </div>
                        
                        {type === 'categories' && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Description</label>
                                <textarea 
                                    value={(masterFormData.description as string) || ''} 
                                    onChange={e => setMasterFormData({...masterFormData, description: e.target.value})} 
                                    className="w-full px-5 py-3 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-xl font-bold outline-none h-24" 
                                />
                            </div>
                        )}

                        {type === 'units' && (
                            <div className="space-y-2">
                                <label className="text-[10px] font-black uppercase text-[#3e494a] tracking-widest pl-1">Short Name (e.g. Kg, Pcs)</label>
                                <input 
                                    type="text" 
                                    value={(masterFormData.shortName as string) || ''} 
                                    onChange={e => setMasterFormData({...masterFormData, shortName: e.target.value})} 
                                    className="w-full px-5 py-3 bg-[#f2f4f6] border border-[#bdc9ca]/20 rounded-xl font-bold outline-none" 
                                />
                            </div>
                        )}

                        <div className="pt-4 flex gap-3">
                            <button type="button" onClick={() => setMasterModal({ isOpen: false, type: 'none', item: null })} className="flex-1 px-6 py-3 bg-[#eceef0] text-[#3e494a] rounded-full font-bold text-sm">Cancel</button>
                            <button type="submit" disabled={submitting} className="flex-[2] px-6 py-3 bg-[#00666e] text-white rounded-full font-bold text-sm flex items-center justify-center gap-2">
                                {submitting ? <Loader2 className="animate-spin" size={18} /> : <CheckCircle2 size={18} />}
                                {item ? 'Save Changes' : 'Create Record'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    };

    return (
        <div className="p-8 max-w-[1400px] mx-auto animate-in fade-in duration-700 font-body">
            {renderPageHeader()}
            {loading ? (
                <div className="py-60 flex flex-col items-center justify-center space-y-6">
                    <Loader2 className="animate-spin text-[#00666e]" size={48} />
                    <p className="text-[10px] font-black text-[#3e494a] uppercase tracking-[0.5em]">Syncing Master Catalog...</p>
                </div>
            ) : (
                <>
                    {renderStatsGrid()}
                    {renderTabs()}
                    {activeTab === 'list' && (
                        <>
                            {renderSearchBar()}
                            {renderProductTable()}
                        </>
                    )}
                    {activeTab === 'categories' && renderCategories()}
                    {activeTab === 'units' && renderUnits()}
                    {activeTab === 'brands' && renderBrands()}
                    {activeTab === 'suppliers' && renderSuppliers()}
                    {activeTab !== 'list' && !['categories', 'units', 'brands', 'suppliers'].includes(activeTab) && (
                        <div className="py-40 text-center space-y-4 bg-white rounded-3xl border border-[#bdc9ca]/10 shadow-sm animate-in fade-in zoom-in-95 duration-500">
                            <div className="size-20 bg-[#f2f4f6] rounded-full mx-auto flex items-center justify-center text-[#00666e]">
                                {moduleStatus[activeTab] === 'OPTIMIZING' ? (
                                    <Loader2 size={40} className="animate-spin" />
                                ) : (
                                    <Clock size={40} />
                                )}
                            </div>
                            <h3 className="text-2xl font-bold text-[#191c1e] font-headline">
                                {moduleStatus[activeTab] === 'OPTIMIZING' ? 'Module Optimization in Progress' : 
                                 moduleStatus[activeTab] === 'INACTIVE' ? 'Module Temporarily Restricted' :
                                 'Module Synchronization Underway'}
                            </h3>
                            <p className="text-[#3e494a] font-bold text-[10px] uppercase tracking-widest max-w-sm mx-auto opacity-60">
                                {moduleStatus[activeTab] === 'OPTIMIZING' ? 'Our AI is currently tuning this center for your domain peak performance.' :
                                 moduleStatus[activeTab] === 'INACTIVE' ? 'This feature is currently restricted by your tenant policy or maintenance.' :
                                 `The ${activeTab} center is being synchronized with your live domain data.`}
                            </p>
                            <button onClick={() => setActiveTab('list')} className="px-8 py-4 bg-[#00666e] text-white rounded-full font-bold text-sm shadow-xl shadow-[#00666e]/20 hover:scale-105 transition-all">Back to Global Catalog</button>
                        </div>
                    )}
                </>
            )}
            {isEditModalOpen && renderEditModal()}
            {renderMasterModal()}
            {renderFilterDrawer()}

            {/* Standard Footer */}
            <footer className="mt-20 pt-8 border-t border-[#bdc9ca]/10 flex items-center justify-between opacity-50">
                <div className="flex items-center gap-6">
                    <span className="text-sm font-black text-[#00666e]">Inventory Pro</span>
                    <div className="flex gap-4 text-[10px] font-bold text-[#3e494a] uppercase tracking-widest">
                        <a href="#">Support</a>
                        <a href="#">Terms</a>
                        <a href="#">Privacy</a>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-[#3e494a] font-bold uppercase tracking-widest">
                    <span className={`h-2 w-2 rounded-full ${systemHealth?.status === 'UP' ? 'bg-[#00818b] animate-pulse' : 'bg-rose-500'}`}></span>
                    {systemHealth?.status === 'UP' ? 'Systems Operational' : 'Systems Offline'}
                </div>
            </footer>
        </div>
    );
}
