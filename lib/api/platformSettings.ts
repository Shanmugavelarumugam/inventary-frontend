import api from './axios';

const PlatformSettingsService = {
    // Get global system configs
    getConfigs: async () => {
        const response = await api.get('/platform/config');
        return response.data;
    },

    // Update global system configs (ROOT only)
    updateConfigs: async (configs: Record<string, string>) => {
        const response = await api.patch('/platform/config', configs);
        return response.data;
    },

    // Update current user profile
    updateProfile: async (data: { name: string; settings?: Record<string, unknown> }) => {
        const response = await api.patch('/auth/me', data);
        return response.data;
    },

    // Change password
    changePassword: async (data: Record<string, string>) => {
        const response = await api.patch('/auth/change-password', data);
        return response.data;
    }
};

export default PlatformSettingsService;
