import api from './axios';

export type TicketStatus = 'OPEN' | 'IN_PROGRESS' | 'WAITING_CUSTOMER' | 'RESOLVED' | 'CLOSED';
export type TicketPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
export type SenderType = 'TENANT' | 'PLATFORM';

export interface SupportMessage {
    id: string;
    ticketId: string;
    senderId: string;
    senderType: SenderType;
    message: string;
    createdAt: string;
    sender?: {
        name: string;
        email: string;
    };
}

export interface SupportAttachment {
    id: string;
    ticketId: string;
    fileUrl: string;
    uploadedBy: string;
    createdAt: string;
}

export interface SupportTicket {
    id: string;
    tenantId: string;
    createdBy: string;
    title: string;
    description: string;
    priority: TicketPriority;
    status: TicketStatus;
    category: string;
    assignedTo?: string;
    createdAt: string;
    updatedAt: string;
    tenant?: {
        name: string;
    };
    creator?: {
        name: string;
        email: string;
    };
    assignee?: {
        name: string;
        email: string;
    };
    messages?: SupportMessage[];
    attachments?: SupportAttachment[];
}

export interface TicketQuery {
    page?: number;
    limit?: number;
    status?: TicketStatus;
    priority?: TicketPriority;
    category?: string;
    tenantId?: string;
    assignedTo?: string;
    search?: string;
}

export interface TicketResponse {
    data: SupportTicket[];
    total: number;
    page: number;
    limit: number;
}

const SupportService = {
    // ─── Tenant Side ───────────────────────────────────────
    createTicket: async (data: { title: string; description: string; priority: string; category: string }): Promise<SupportTicket> => {
        const response = await api.post('/tenant/support/tickets', data);
        return response.data;
    },

    getMyTickets: async (query: TicketQuery = {}): Promise<TicketResponse> => {
        const response = await api.get('/tenant/support/tickets', { params: query });
        return response.data;
    },

    getTenantTicketDetails: async (id: string): Promise<SupportTicket> => {
        const response = await api.get(`/tenant/support/tickets/${id}`);
        return response.data;
    },

    replyToTicketAsTenant: async (id: string, message: string): Promise<SupportMessage> => {
        const response = await api.post(`/tenant/support/tickets/${id}/messages`, { message });
        return response.data;
    },

    closeTicketAsTenant: async (id: string): Promise<SupportTicket> => {
        const response = await api.patch(`/tenant/support/tickets/${id}/close`);
        return response.data;
    },

    // ─── Platform Side ─────────────────────────────────────
    getAllTickets: async (query: TicketQuery = {}): Promise<TicketResponse> => {
        const response = await api.get('/platform/support/tickets', { params: query });
        return response.data;
    },

    getMyAssignedTickets: async (query: TicketQuery = {}): Promise<TicketResponse> => {
        const response = await api.get('/platform/support/tickets/my-tickets', { params: query });
        return response.data;
    },

    getPlatformTicketDetails: async (id: string): Promise<SupportTicket> => {
        const response = await api.get(`/platform/support/tickets/${id}`);
        return response.data;
    },

    replyToTicketAsPlatform: async (id: string, message: string): Promise<SupportMessage> => {
        const response = await api.post(`/platform/support/tickets/${id}/reply`, { message });
        return response.data;
    },

    assignTicket: async (id: string, supportAdminId: string): Promise<SupportTicket> => {
        const response = await api.patch(`/platform/support/tickets/${id}/assign`, { supportAdminId });
        return response.data;
    },

    updateTicketStatus: async (id: string, status: TicketStatus): Promise<SupportTicket> => {
        const response = await api.patch(`/platform/support/tickets/${id}/status`, { status });
        return response.data;
    },

    getStats: async (): Promise<Record<TicketStatus, number>> => {
        const response = await api.get('/platform/support/stats');
        return response.data;
    },

    deleteTicket: async (id: string): Promise<void> => {
        await api.delete(`/platform/support/tickets/${id}`);
    },

    addAttachment: async (id: string, fileUrl: string): Promise<SupportAttachment> => {
        const response = await api.post(`/platform/support/tickets/${id}/attachments`, { fileUrl });
        return response.data;
    }
};

export default SupportService;
