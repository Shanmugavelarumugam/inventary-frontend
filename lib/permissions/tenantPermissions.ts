export const tenantPermissions = {
    MANAGE_PRODUCTS: 'manage_products',
    MANAGE_INVENTORY: 'manage_inventory',
    CREATE_INVOICE: 'create_invoice',
    MANAGE_USERS: 'manage_users',
    VIEW_REPORTS: 'view_reports',
    MANAGE_SETTINGS: 'manage_settings',
};

export type TenantPermission = typeof tenantPermissions[keyof typeof tenantPermissions];
