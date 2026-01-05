import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AppLayout from '../components/AppLayout';
import { clientService } from '../services/api';
import type { Client } from '../types';
import {
    BrainCircuit,
    Search,
    Zap,
    RefreshCw,
    AlertCircle,
    Clock,
    Plus
} from 'lucide-react';
import { ClientForm } from '../components/ClientForm';
import { EditAnalysisModal } from '../components/EditAnalysisModal';
import type { UpdateClientDto } from '../types';

export const AiInsightsPage = () => {
    const [clients, setClients] = useState<Client[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [analyzingId, setAnalyzingId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingClient, setEditingClient] = useState<Client | null>(null);

    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        setIsLoading(true);
        try {
            const data = await clientService.getAll();
            setClients(data);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnalyze = async (clientId: string) => {
        setAnalyzingId(clientId);
        await clientService.analyze(clientId);
        loadClients();
        setAnalyzingId(null);
    };

    const handleCreate = async (data: any) => {
        await clientService.create(data);
        setShowCreateModal(false);
        loadClients();
    };

    const handleUpdate = async (id: string, data: UpdateClientDto) => {
        await clientService.update(id, data);
        loadClients();
        setEditingClient(null);
    };

    const getPriorityClass = (priority: string) => {
        switch (priority) {
            case 'High': return 'badge-priority-high';
            case 'Medium': return 'badge-priority-medium';
            case 'Low': return 'badge-priority-low';
            default: return '';
        }
    };


    const handleDelete = async (id: string) => {
        if (confirm('Delete this client profile?')) {
            await clientService.delete(id);
            loadClients();
        }
    };

    const filteredClients = clients.filter(c => {
        const matchSearch = `${c.firstName} ${c.lastName} ${c.company}`
            .toLowerCase()
            .includes(searchQuery.toLowerCase());
        const matchPriority = !priorityFilter || c.priority === priorityFilter;
        return matchSearch && matchPriority;
    });

    const getKeywordColor = (tag: string) => {
        const t = tag.toLowerCase();
        if (t.includes('risk') || t.includes('urgent'))
            return 'bg-red-500/15 text-red-400 border-red-500/30';
        if (t.includes('growth') || t.includes('potential'))
            return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
        if (t.includes('retention') || t.includes('stable'))
            return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
        return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    };

    return (
        <AppLayout>
            <main className="main-content p-6 max-w-[1600px] mx-auto">
                {/* Header */}
                <header className="flex justify-between items-center mb-10">
                    <div>
                        <h1 className="text-gradient font-bold text-4xl mb-2">
                            Intelligence Hub
                        </h1>
                        <p className="text-slate-400 text-sm max-w-xl">
                            AI-powered client analysis and strategic insight generation.
                        </p>
                    </div>

                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="btn btn-primary px-5 py-2 text-sm flex gap-2"
                    >
                        <Plus size={16} />
                        New Client
                    </button>
                </header>

                {/* Search & Filter */}
                <div className="flex gap-4 mb-8">
                    <div className="relative flex-1">
                        <Search
                            size={16}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500"
                        />
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search client or company..."
                            className="glass-input pl-10 py-2.5"
                        />
                    </div>

                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value)}
                        className="glass-select py-2.5 w-56"
                    >
                        <option value="">All Priorities</option>
                        <option value="High">High Priority</option>
                        <option value="Medium">Medium Priority</option>
                        <option value="Low">Low Priority</option>
                    </select>
                </div>

                {/* Client Cards */}
                <div className="flex flex-col gap-5">
                    {filteredClients.map((client, index) => (

                        <motion.div
                            key={client.id}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.04 }}
                            className="rounded-xl bg-slate-900/55 border border-slate-700/50 shadow-sm hover:border-blue-500/40 transition"
                        >
                            <div className="p-6 flex flex-col lg:flex-row gap-6">

                                {/* LEFT — CLIENT & COMPANY */}
                                <div className="lg:w-1/3 border-r border-slate-700/40 pr-6 space-y-2">
                                    <h3 className="text-lg font-semibold text-white">
                                        {client.firstName} {client.lastName}
                                    </h3>

                                    {/* Company VERY noticeable */}
                                    <div className="text-sm font-black uppercase tracking-widest text-cyan-400">
                                        {client.company}
                                    </div>

                                    {/* Priority */}
                                    {/* Priority Box */}

                                    <div
                                        className={`badge-priority w-full mt-3 flex items-center justify-center ${getPriorityClass(client.priority)}`}
                                    >
                                        {client.priority} Priority
                                    </div>
                                </div>

                                {/* MIDDLE — AI SUMMARY */}
                                <div className="flex-1 space-y-3">
                                    <div className="flex items-center gap-2 text-xs text-slate-400 uppercase tracking-widest">
                                        <BrainCircuit size={14} />
                                        AI Analysis
                                    </div>

                                    <p className="text-sm text-slate-300 leading-relaxed">
                                        {client.summary || 'No AI analysis generated yet.'}
                                    </p>

                                    {/* Keywords */}
                                    <div className="flex flex-wrap gap-2 pt-2">
                                        {client.keywords.map((tag, i) => (
                                            <span
                                                key={i}
                                                className="px-2.5 py-1 rounded-md text-xs bg-slate-800/70 text-slate-300 border border-slate-700/50"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* RIGHT — SCORE & ACTIONS */}
                                <div className="lg:w-1/5 border-l border-slate-700/40 pl-6 flex flex-col items-center justify-between">
                                    <div className="text-center">

                                        <div className="text-3xl font-bold text-white">
                                            {client.clientValueScore || '—'}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex items-center gap-2 mt-4">
                                        <button
                                            onClick={() => handleAnalyze(client.id)}
                                            disabled={analyzingId === client.id}
                                            className="btn btn-primary px-4 py-2 text-sm flex items-center gap-2"
                                        >
                                            {analyzingId === client.id ? (
                                                <RefreshCw size={14} className="animate-spin" />
                                            ) : (
                                                <Zap size={14} />
                                            )}
                                            Analyze
                                        </button>

                                        {/* Edit */}
                                        <button
                                            onClick={() => setEditingClient(client)}
                                            className="btn btn-secondary px-4 py-2 text-sm flex items-center gap-2 hover:border-blue-500/50"
                                        >
                                            Edit
                                        </button>

                                        {/* Delete — SAME SIZE/SHAPE */}
                                        <button
                                            onClick={() => handleDelete(client.id)}
                                            className="btn btn-secondary px-4 py-2 text-sm flex items-center gap-2 border-red-500/20 hover:border-red-500/40 text-red-400"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                    ))}
                </div>

                {showCreateModal && (
                    <ClientForm
                        onSubmit={handleCreate}
                        onClose={() => setShowCreateModal(false)}
                    />
                )}

                {editingClient && (
                    <EditAnalysisModal
                        client={editingClient}
                        onClose={() => setEditingClient(null)}
                        onSave={handleUpdate}
                    />
                )}
            </main>
        </AppLayout>
    );
};
