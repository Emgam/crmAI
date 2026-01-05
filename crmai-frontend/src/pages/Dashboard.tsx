import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

import AppLayout from '../components/AppLayout';
import type { DashboardMetricsDto, PriorityDistributionDto, ClientAcquisitionTrendDto } from '../types';
import { analyticsApi } from '../services/analyticsApi';

import MetricsCard from '../components/dashboard/MetricsCard';
import PriorityDonutChart from '../components/dashboard/PriorityDonutChart';
import ClientTimelineChart from '../components/dashboard/ClientTimelineChart';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import { Users as UsersIcon, TrendingUp, AlertCircle as AlertIcon, Activity } from 'lucide-react';

export const Dashboard = () => {
    // Analytics Data
    const [metrics, setMetrics] = useState<DashboardMetricsDto | null>(null);
    const [priorityDist, setPriorityDist] = useState<PriorityDistributionDto | null>(null);
    const [acquisitionTrend, setAcquisitionTrend] = useState<ClientAcquisitionTrendDto[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load data on mount
    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [metricsData, distData, trendData] = await Promise.all([
                analyticsApi.getDashboardMetrics(),
                analyticsApi.getPriorityDistribution(),
                analyticsApi.getAcquisitionTrend(30)
            ]);
            setMetrics(metricsData);
            setPriorityDist(distData);
            setAcquisitionTrend(trendData);
        } catch (error) {
            console.error("Failed to load dashboard data", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AppLayout>
            <main className="main-content p-6 max-w-[1600px] mx-auto">
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-gradient text-glow font-bold mb-2">Dashboard</h1>
                        <p className="text-muted text-sm">Overview of your AI-driven insights and client portfolio.</p>
                    </div>
                </header>

                {/* Metrics Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <MetricsCard
                        title="Total Clients"
                        value={metrics?.totalClients || 0}
                        subValue={`${metrics?.clientGrowthPercentage}%`}
                        trend={metrics?.clientGrowthPercentage ? (metrics.clientGrowthPercentage > 0 ? 'up' : 'down') : 'stable'}
                        icon={<UsersIcon size={24} />}
                        delay={0.1}
                    />
                    <MetricsCard
                        title="High Priority"
                        value={metrics?.highPriorityClients || 0}
                        subValue={metrics?.highPriorityTrend}
                        trend={metrics?.highPriorityTrend === 'up' ? 'up' : metrics?.highPriorityTrend === 'down' ? 'down' : 'stable'}
                        icon={<AlertIcon size={24} />}
                        delay={0.2}
                    />
                    <MetricsCard
                        title="Analyses Today"
                        value={metrics?.analysesCompletedToday || 0}
                        icon={<Activity size={24} />}
                        delay={0.3}
                    />
                    <MetricsCard
                        title="Avg Value Score"
                        value={metrics?.averageClientValueScore || 0}
                        icon={<TrendingUp size={24} />}
                        delay={0.4}
                    />
                </div>

                {/* Analytics Row */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                    <div className="lg:col-span-2 space-y-6">
                        <ClientTimelineChart data={acquisitionTrend} />
                    </div>
                    <div>
                        <PriorityDonutChart data={priorityDist} />
                    </div>
                </div>

                {/* Activity Feed */}
                <section className="mt-12">
                    <ActivityFeed />
                </section>
            </main>
        </AppLayout>
    );
};
