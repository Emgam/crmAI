import axios from 'axios';
import type {
    DashboardMetricsDto,
    PriorityDistributionDto,
    ClientAcquisitionTrendDto,
    PriorityEvolutionDto,
    KeywordTrendDto,
    ClientHealthMetricDto,
    ActivityItemDto
} from '../types';

const API_URL = 'http://localhost:5000/api/Analytics';

// Helper to get token (adjust based on your auth implementation)
const getAuthHeader = () => {
    const token = localStorage.getItem('token');
    return token ? { Authorization: `Bearer ${token}` } : {};
};

export const analyticsApi = {
    getDashboardMetrics: async () => {
        const response = await axios.get<DashboardMetricsDto>(`${API_URL}/dashboard/metrics`, { headers: getAuthHeader() });
        return response.data;
    },

    getAcquisitionTrend: async (days: number = 30) => {
        const response = await axios.get<ClientAcquisitionTrendDto[]>(`${API_URL}/dashboard/acquisition-trend?days=${days}`, { headers: getAuthHeader() });
        return response.data;
    },

    getPriorityDistribution: async () => {
        const response = await axios.get<PriorityDistributionDto>(`${API_URL}/priority/distribution`, { headers: getAuthHeader() });
        return response.data;
    },

    getPriorityEvolution: async (days: number = 90) => {
        const response = await axios.get<PriorityEvolutionDto[]>(`${API_URL}/priority/evolution?days=${days}`, { headers: getAuthHeader() });
        return response.data;
    },

    getTrendingKeywords: async (limit: number = 50) => {
        const response = await axios.get<KeywordTrendDto[]>(`${API_URL}/keywords/trending?limit=${limit}`, { headers: getAuthHeader() });
        return response.data;
    },

    getClientHealthMatrix: async () => {
        const response = await axios.get<ClientHealthMetricDto[]>(`${API_URL}/clients/health-matrix`, { headers: getAuthHeader() });
        return response.data;
    },

    getRecentActivity: async (limit: number = 10) => {
        const response = await axios.get<ActivityItemDto[]>(`${API_URL}/activity-feed?limit=${limit}`, { headers: getAuthHeader() });
        return response.data;
    }
};
