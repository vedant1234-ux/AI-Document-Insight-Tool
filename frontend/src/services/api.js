import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
    baseURL: '/api/v1',
    timeout: 30000, // 30 seconds
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request interceptor for logging
api.interceptors.request.use(
    (config) => {
        console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
        return config;
    },
    (error) => {
        console.error('API Request Error:', error);
        return Promise.reject(error);
    }
);

// Response interceptor for error handling
api.interceptors.response.use(
    (response) => {
        console.log(`API Response: ${response.status} ${response.config.url}`);
        return response;
    },
    (error) => {
        console.error('API Response Error:', error);
        if (error.response) {
            // Server responded with error status
            console.error('Error Data:', error.response.data);
            console.error('Error Status:', error.response.status);
        } else if (error.request) {
            // Request made but no response received
            console.error('No response received:', error.request);
        } else {
            // Something else happened
            console.error('Error setting up request:', error.message);
        }
        return Promise.reject(error);
    }
);

// API service methods
export const documentService = {
    // Upload a PDF document
    uploadResume: async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        const response = await api.post('/upload-resume', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    },

    // Get insights for a specific document
    getInsights: async (documentId) => {
        const response = await api.get(`/insights/${documentId}`);
        return response.data;
    },

    // Get document history
    getHistory: async () => {
        const response = await api.get('/history');
        return response.data;
    },
};

export const healthService = {
    // Check API health
    checkHealth: async () => {
        const response = await api.get('/health');
        return response.data;
    },
};

export default api;

