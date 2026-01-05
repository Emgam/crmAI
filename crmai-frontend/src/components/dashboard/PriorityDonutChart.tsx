import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { motion } from 'framer-motion';
import type { PriorityDistributionDto } from '../../types';

interface Props {
    data: PriorityDistributionDto | null;
}

const COLORS = {
    High: '#EF4444',   // Red-500
    Medium: '#F59E0B', // Amber-500
    Low: '#10B981',    // Emerald-500
};

const PriorityDonutChart: React.FC<Props> = ({ data }) => {
    if (!data) return <div className="h-64 flex items-center justify-center text-gray-500">Loading...</div>;

    const chartData = [
        { name: 'High', value: data.high },
        { name: 'Medium', value: data.medium },
        { name: 'Low', value: data.low },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-card"
        >
            <h3 className="text-lg font-semibold text-white mb-6">Priority Distribution</h3>
            <div className="h-64 w-full relative">
                <ResponsiveContainer width="99%" height="100%">
                    <PieChart>
                        <Pie
                            data={chartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            itemStyle={{ color: '#fff' }}
                        />
                        <Legend verticalAlign="bottom" height={36} iconType="circle" />
                    </PieChart>
                </ResponsiveContainer>
                {/* Center Text */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none pb-8">
                    <div className="text-3xl font-bold text-white">{data.total}</div>
                    <div className="text-xs text-gray-400">Total Clients</div>
                </div>
            </div>
        </motion.div>
    );
};

export default PriorityDonutChart;
