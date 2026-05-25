import api from './axios';

export interface AuditLog {
    id: string;
    userId: string;
    userEmail: string;
    userRole: string;
    action: string;
    entityType: string;
    entityId: string;
    entityName: string;
    oldValue: unknown;
    newValue: unknown;
    ipAddress: string;
    userAgent: string;
    businessId: string;
    createdAt: string;
}

export interface AuditLogQuery {
    page?: number;
    limit?: number;
    userId?: string;
    userEmail?: string;
    role?: string;
    action?: string;
}

export interface AuditLogResponse {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    data: AuditLog[];
}

const AuditLogService = {
    getLogs: async (query: AuditLogQuery = {}): Promise<AuditLogResponse> => {
        const response = await api.get('/platform/audit-logs', {
            params: query
        });
        return response.data;
    }
};

export default AuditLogService;
