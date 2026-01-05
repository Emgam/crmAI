import { useState, useEffect } from 'react';
import AppLayout from '../components/AppLayout';
import { clientService } from '../services/api';
import type { Client } from '../types';
import { BrainCircuit, Search, Zap, RefreshCw, AlertCircle as AlertIcon } from 'lucide-react';

export const AiInsightsPage = () => {
    const [clients, setClients] = useState<Client[]>([]);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        loadClients();
    }, []);

    const loadClients = async () => {
        setIsLoading(true);
        try {
            const data = await clientService.getAll();
            // Sort by priority (High -> Medium -> Low)
            const sorted = data.sort((a, b) => {
                const priorityOrder: Record<string, number> = { High: 0, Medium: 1, Low: 2 };
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            });
            setClients(sorted);
            if (sorted.length > 0 && !selectedClient) {
                setSelectedClient(sorted[0]);
            }
        } catch (error) {
            console.error("Failed to load clients", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleAnalyze = async () => {
        if (!selectedClient) return;
        setIsAnalyzing(true);
        try {
            const updatedClient = await clientService.analyze(selectedClient.id);
            setClients(prev => prev.map(c => c.id === updatedClient.id ? updatedClient : c));
            setSelectedClient(updatedClient);
        } catch (error) {
            console.error("Analysis failed", error);
            alert("Failed to analyze client. Please try again.");
        } finally {
            setIsAnalyzing(false);
        }
    };

    const filteredClients = clients.filter(c =>
        c.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getPriorityStyles = (priority: string) => {
        switch (priority) {
            case 'High': return 'bg-red-500/20 text-red-600 font-bold';
            case 'Medium': return 'bg-amber-500/20 text-amber-600 font-bold';
            case 'Low': return 'bg-green-500/20 text-green-600 font-bold';
            default: return 'bg-gray-500/20 text-gray-500';
        }
    };


    return (
        <AppLayout>
            <div className="flex h-[calc(100vh-100px)] gap-6">
                {/* Left Sidebar: Client List */}
                <div className="w-1/3 flex flex-col glass-panel overflow-hidden">
                    <div className="p-4 border-b border-white/10">
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <BrainCircuit className="text-accent" />
                            Client Insights
                        </h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
                            <input
                                type="text"
                                placeholder="Search clients..."
                                className="form-input pl-10 pt-2 pb-2 text-sm"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {isLoading ? (
                            <div className="text-center p-4 text-muted">Loading...</div>
                        ) : filteredClients.map(client => (
                            <div
                                key={client.id}
                                onClick={() => setSelectedClient(client)}
                                className={`p-3 rounded-lg cursor-pointer transition-all border ${selectedClient?.id === client.id
                                    ? 'bg-primary/10 border-primary/30 text-white'
                                    : 'hover:bg-white/5 border-transparent text-muted hover:text-white'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <span className="font-semibold block">{client.firstName} {client.lastName}</span>
                                    <span className={`badge-priority text-[10px] ${getPriorityStyles(client.priority)}`}>
                                        {client.priority}
                                    </span>
                                </div>
                                <span className="text-xs opacity-70 block truncate">{client.company}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Content: Analysis View */}
                <div className="flex-1 glass-panel p-6 overflow-y-auto relative">
                    {selectedClient ? (
                        <>
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <h1 className="text-2xl font-bold mb-1">{selectedClient.firstName} {selectedClient.lastName}</h1>
                                    <p className="text-muted text-lg">{selectedClient.company}</p>
                                </div>
                                <button
                                    onClick={handleAnalyze}
                                    disabled={isAnalyzing}
                                    className="relative group px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden flex items-center gap-2"
                                >
                                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="flex items-center gap-2 relative z-10">
                                        {isAnalyzing ? (
                                            <RefreshCw className="animate-spin" size={18} />
                                        ) : (
                                            <Zap size={18} />
                                        )}
                                        {isAnalyzing ? 'Analyzing...' : 'Refresh AI Analysis'}
                                    </div>
                                </button>
                            </div>

                            <div className="grid gap-6">
                                {/* Summary Card */}
                                <div className="glass-card p-6 border-l-4 border-l-accent">
                                    <h3 className="text-lg font-bold mb-3 flex items-center gap-2 text-accent">
                                        <BrainCircuit size={20} />
                                        Executive Summary
                                    </h3>
                                    <p className="text-secondary leading-relaxed text-lg">
                                        {selectedClient.summary || "No analysis available yet."}
                                    </p>
                                </div>

                                {/* Priority & Keywords Row */}
                                <div className="grid grid-cols-2 gap-6">
                                    <div className="glass-card p-6">
                                        <h4 className="text-sm uppercase text-muted font-bold tracking-wider mb-4">Deal Priority</h4>
                                        <div className={` text-2xl  ${getPriorityStyles(selectedClient.priority)}`}>
                                            {selectedClient.priority}
                                        </div>
                                        <p className="text-sm text-muted mt-2">
                                            AI-determined based on budget, urgency, and keywords.
                                        </p>
                                    </div>

                                    <div className="glass-card p-6">
                                        <h4 className="text-sm uppercase text-muted font-bold tracking-wider mb-4">Key Signals</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {selectedClient.keywords.length > 0 ? selectedClient.keywords.map((kw, i) => (
                                                <span key={i} className="px-3 py-1 rounded-full bg-slate-700 text-sm text-blue-300 border border-slate-600">
                                                    #{kw}
                                                </span>
                                            )) : (
                                                <span className="text-muted italic">No keywords detected.</span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Raw Data / Context */}
                                <div className="glass-card p-6 opacity-80">
                                    <h4 className="text-sm uppercase text-muted font-bold tracking-wider mb-2">Original Inquiry</h4>
                                    <div className="bg-slate-950/50 p-4 rounded-md text-sm text-slate-400 font-mono">
                                        No raw data field exposed in frontend yet.
                                    </div>
                                    <div className="mt-2 flex items-center gap-2 text-xs text-amber-500">
                                        <AlertIcon size={14} />
                                        <span>Manual edits to analysis will be overwritten if you refresh AI analysis.</span>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="h-full flex flex-col items-center justify-center text-muted">
                            <BrainCircuit size={64} className="mb-4 opacity-20" />
                            <p className="text-xl">Select a client to view AI insights</p>
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
};
