import React from 'react';
import { motion } from 'framer-motion';

interface MetricsCardProps {
    title: string;
    value: string | number;
    subValue?: string;
    trend?: 'up' | 'down' | 'stable';
    icon: React.ReactNode;
    delay?: number;
}

const MetricsCard: React.FC<MetricsCardProps> = ({ title, value, subValue, trend, icon, delay = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, type: "spring", stiffness: 100 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="relative p-6 rounded-2xl bg-gradient-to-br from-slate-800/40 to-slate-900/40 backdrop-blur-xl border border-slate-700/50 hover:border-blue-500/50 transition-all duration-300 group overflow-hidden shadow-lg hover:shadow-blue-500/10 min-w-[280px]"
        >
            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500 pointer-events-none" />

            {/* Shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
            </div>

            <div className="relative z-10 flex items-center gap-4">
                {/* Icon */}
                <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="p-4 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 group-hover:from-blue-500/30 group-hover:to-purple-500/30 group-hover:text-blue-300 transition-all duration-300 shadow-lg shadow-blue-500/20"
                >
                    {icon}
                </motion.div>

                {/* Text & Metrics */}
                <div className="flex-1 min-w-0">
                    <h3 className="text-slate-400 text-xs font-semibold uppercase tracking-widest mb-2 group-hover:text-slate-300 transition-colors duration-300">
                        {title}
                    </h3>

                    <div className="flex items-baseline gap-4">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: delay + 0.1 }}
                            className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent drop-shadow-[0_0_20px_rgba(96,165,250,0.3)]"
                        >
                            {value}
                        </motion.div>

                        {trend && (
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: delay + 0.2, type: "spring", stiffness: 200 }}
                                className={`px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 backdrop-blur-sm
                                    ${trend === 'up' ? 'bg-gradient-to-r from-green-500/20 to-emerald-500/20 text-green-400 border border-green-500/30 shadow-lg shadow-green-500/10' :
                                        trend === 'down' ? 'bg-gradient-to-r from-red-500/20 to-rose-500/20 text-red-400 border border-red-500/30 shadow-lg shadow-red-500/10' :
                                            'bg-gradient-to-r from-gray-500/20 to-slate-500/20 text-gray-400 border border-gray-500/30'}`}
                            >
                                <span className="text-sm">{trend === 'up' ? '↑' : trend === 'down' ? '↓' : '•'}</span>
                                {subValue}
                            </motion.div>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default MetricsCard;
