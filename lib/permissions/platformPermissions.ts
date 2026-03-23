export const platformPermissions = {
    MANAGE_TENANTS: 'manage_tenants',
    MANAGE_ADMINS: 'manage_admins',
    VIEW_REPORTS: 'view_reports',
    MANAGE_PLANS: 'manage_plans',
    VIEW_AUDIT_LOGS: 'view_audit_logs',
};

export type PlatformPermission = typeof platformPermissions[keyof typeof platformPermissions];
