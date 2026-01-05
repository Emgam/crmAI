export interface Client {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    priority: 'High' | 'Medium' | 'Low';
    summary: string;
    keywords: string[];
    isManuallyEdited?: boolean;
    lastAnalyzedAt?: string;
    clientValueScore?: number;
}

export interface CreateClientDto {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    company: string;
    rawData: string;
}

export interface UpdateClientDto {
    priority?: 'High' | 'Medium' | 'Low';
    summary?: string;
    keywords?: string[];
    isManuallyEdited?: boolean;
}

// ============================================
// DASHBOARD & ANALYTICS TYPES
// ============================================

export interface DashboardMetricsDto {
    totalClients: number;
    clientGrowthPercentage: number;
    highPriorityClients: number;
    highPriorityTrend: string;
    analysesCompletedToday: number;
    averageClientValueScore: number;
    activeOpportunities: number;
}

export interface PriorityDistributionDto {
    high: number;
    medium: number;
    low: number;
    total: number;
}

export interface ClientAcquisitionTrendDto {
    date: string;
    count: number;
}

export interface PriorityEvolutionDto {
    date: string;
    highCount: number;
    mediumCount: number;
    lowCount: number;
}

export interface KeywordTrendDto {
    keyword: string;
    frequency: number;
    sentiment: 'positive' | 'neutral' | 'negative';
    growth: number;
}

export interface ClientHealthMetricDto {
    clientId: string;
    clientName: string;
    engagementLevel: number;
    priorityScore: number;
    potentialValue: number;
    daysSinceLastContact: number;
    priority: 'High' | 'Medium' | 'Low';
}

export interface ActivityItemDto {
    id: string;
    clientId: string;
    clientName: string;
    type: 'NewClient' | 'AnalysisCompleted' | 'PriorityChanged' | 'NoteAdded' | 'DocumentUploaded';
    description: string;
    timestamp: string;
    newPriority?: 'High' | 'Medium' | 'Low';
    oldPriority?: 'High' | 'Medium' | 'Low';
}

// ============================================
// AI ANALYSIS TYPES
// ============================================

export interface AiAnalysisResult {
    priority: 'High' | 'Medium' | 'Low';
    confidence: number;
    summary: string;
    keywords: string[];
    sentiment?: 'positive' | 'neutral' | 'negative';
    reasoning?: string;
    analyzedAt: string;
    analyzedBy: string; // AI model used
}

export interface InsightDto {
    id: string;
    clientId: string;
    clientName: string;
    type: 'priority_alert' | 'opportunity' | 'engagement' | 'risk';
    title: string;
    description: string;
    confidence: number;
    urgency: 'high' | 'medium' | 'low';
    status: 'pending' | 'dismissed' | 'completed';
    generatedAt: string;
    aiModel: string;
}

export interface BatchAnalysisJobDto {
    id: string;
    status: 'pending' | 'processing' | 'completed' | 'failed';
    totalClients: number;
    processedClients: number;
    startedAt: string;
    completedAt?: string;
    aiProvider: 'openai' | 'gemini' | 'claude';
}

export interface ModelComparisonDto {
    clientId: string;
    clientName: string;
    results: {
        [modelName: string]: AiAnalysisResult;
    };
    consensus: {
        agreedPriority: boolean;
        priorityVotes: {
            High: number;
            Medium: number;
            Low: number;
        };
    };
}

// ============================================
// CHART DATA TYPES
// ============================================

export interface ChartDataPoint {
    date: string;
    value: number;
    label?: string;
}

export interface MultiSeriesChartData {
    date: string;
    [key: string]: string | number; // Allow dynamic keys for multiple series
}

export interface ScatterDataPoint {
    x: number;
    y: number;
    size?: number;
    label: string;
    color?: string;
    metadata?: Record<string, any>;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string;
    errors?: string[];
}

export interface PaginatedResponse<T> {
    items: T[];
    totalCount: number;
    pageNumber: number;
    pageSize: number;
    totalPages: number;
}

// ============================================
// FILTER & SEARCH TYPES
// ============================================

export interface ClientFilterOptions {
    priority?: 'High' | 'Medium' | 'Low' | 'All';
    search?: string;
    keywords?: string[];
    dateFrom?: string;
    dateTo?: string;
    sortBy?: 'name' | 'priority' | 'date' | 'company';
    sortOrder?: 'asc' | 'desc';
}

export interface TimeRangeOption {
    label: string;
    value: '7d' | '30d' | '90d' | '1y' | 'all';
    days: number;
}

// ============================================
// UTILITY TYPES
// ============================================

export type Priority = 'High' | 'Medium' | 'Low';
export type Sentiment = 'positive' | 'neutral' | 'negative';
export type TrendDirection = 'up' | 'down' | 'stable';
export type AiProvider = 'openai' | 'gemini' | 'claude';

// ============================================
// CONSTANTS
// ============================================

export const PRIORITIES: Priority[] = ['High', 'Medium', 'Low'];
export const SENTIMENTS: Sentiment[] = ['positive', 'neutral', 'negative'];

export const TIME_RANGES: TimeRangeOption[] = [
    { label: '7 Days', value: '7d', days: 7 },
    { label: '30 Days', value: '30d', days: 30 },
    { label: '90 Days', value: '90d', days: 90 },
    { label: '1 Year', value: '1y', days: 365 },
    { label: 'All Time', value: 'all', days: 0 }
];

export const PRIORITY_COLORS = {
    High: '#ef4444',
    Medium: '#f59e0b',
    Low: '#10b981'
} as const;

export const SENTIMENT_COLORS = {
    positive: '#10b981',
    neutral: '#6b7280',
    negative: '#ef4444'
} as const;