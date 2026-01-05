import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { analyticsApi } from '../../services/analyticsApi';
import type { ActivityItemDto } from '../../types';
import { UserPlus, Activity, FileText } from 'lucide-react';

const ActivityFeed: React.FC = () => {
    const [activities, setActivities] = useState<ActivityItemDto[]>([]);

    useEffect(() => {
        const fetchActivity = async () => {
            try {
                const data = await analyticsApi.getRecentActivity(10);
                setActivities(data);
            } catch (error) {
                console.error("Failed to load activity feed", error);
            }
        };
        fetchActivity();
        // Poll every 30 seconds for live-like updates
        const interval = setInterval(fetchActivity, 30000);
        return () => clearInterval(interval);
    }, []);

    const getIcon = (type: string) => {
        switch (type) {
            case 'NewClient': return <UserPlus className="w-4 h-4 text-emerald-400" />;
            case 'AnalysisCompleted': return <Activity className="w-4 h-4 text-blue-400" />;
            default: return <FileText className="w-4 h-4 text-purple-400" />;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card h-full"
        >
            <h3 className="text-lg font-semibold text-white mb-6">Recent Activity</h3>
            <div className="space-y-6 relative before:absolute before:left-3 before:top-4 before:bottom-4 before:w-[1px] before:bg-white/10 before:content-['']">
                {activities.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative pl-10"
                    >
                        <div className="absolute left-0 top-1 w-7 h-7 rounded-full bg-surface border border-white/10 flex items-center justify-center z-10 shadow-glow">
                            {getIcon(item.type)}
                        </div>
                        <div className="flex flex-col group-hover:translate-x-1 transition-transform">
                            <span className="text-sm font-semibold text-white group-hover:text-primary-glow transition-colors">{item.clientName}</span>
                            <span className="text-xs text-gray-400 leading-relaxed mb-1">{item.description}</span>
                            <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">
                                {new Date(item.timestamp).toLocaleString(undefined, {
                                    hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short'
                                })}
                            </span>
                        </div>
                    </motion.div>
                ))}
                {activities.length === 0 && (
                    <div className="text-center text-gray-500 py-4">No recent activity</div>
                )}
            </div>
        </motion.div>
    );
};

export default ActivityFeed;
