import { useState, useEffect } from 'react';
import type { Client, UpdateClientDto } from '../types';
import { X, Save, Trash2, AlertTriangle } from 'lucide-react';

interface EditAnalysisModalProps {
    client: Client;
    onClose: () => void;
    onSave: (id: string, data: UpdateClientDto) => Promise<void>;
}

export const EditAnalysisModal = ({ client, onClose, onSave }: EditAnalysisModalProps) => {
    const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>(client.priority);
    const [summary, setSummary] = useState(client.summary);
    const [keywords, setKeywords] = useState(client.keywords.join(', '));
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        setPriority(client.priority);
        setSummary(client.summary || '');
        setKeywords(client.keywords.join(', '));
    }, [client]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const updatedData: UpdateClientDto = {
                priority,
                summary,
                keywords: keywords.split(',').map(k => k.trim()).filter(Boolean),
                isManuallyEdited: true
            };
            await onSave(client.id, updatedData);
            onClose();
        } catch (error) {
            console.error("Failed to update analysis", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleClearAnalysis = async () => {
        if (!confirm("Are you sure you want to clear the AI analysis for this client?")) return;
        setIsSubmitting(true);
        try {
            const clearedData: UpdateClientDto = {
                summary: "Analysis cleared by admin.",
                keywords: [],
                isManuallyEdited: true
            };
            await onSave(client.id, clearedData);
            onClose();
        } catch (error) {
            console.error("Failed to clear analysis", error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Priority Box Styles
    const getPriorityClass = (p: 'High' | 'Medium' | 'Low') => {
        if (p === 'High') return 'bg-red-500 text-white';
        if (p === 'Medium') return 'bg-orange-500 text-white';
        if (p === 'Low') return 'bg-green-500 text-white';
        return '';
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content glass-panel max-w-[600px]" onClick={e => e.stopPropagation()}>
                <div className="modal-header flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gradient">Edit AI Analysis</h2>
                    <button onClick={onClose} className="btn-icon hover:rotate-90 transition-transform">
                        <X size={24} />
                    </button>
                </div>

                <div className="modal-body mt-4">
                    <div className="p-4 mb-6 rounded-lg bg-red-500/10 border border-red-500/20 flex gap-3 items-start">
                        <AlertTriangle size={20} className="text-red-400 shrink-0" />
                        <div className="text-sm text-secondary">
                            <strong className="text-red-400 block mb-1">Manual Override</strong>
                            Editing this analysis will stop AI from automatically updating it in the future.
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* Priority */}
                        <div className="form-group">
                            <label className="form-label mb-2  text-slate-400 text-xs font-black uppercase tracking-widest">
                                Client Priority
                            </label>

                            {/* Live colored box */}
                            <div className={`inline-block px-4 py-2 rounded-lg text-center font-semibold text-sm uppercase cursor-default ${getPriorityClass(priority)}`}>
                                {priority} Priority
                            </div>


                            {/* Select */}
                            <select
                                value={priority}
                                onChange={(e) => setPriority(e.target.value as 'High' | 'Medium' | 'Low')}
                                className="w-full mt-2 px-4 py-2 rounded-xl border backdrop-blur-md appearance-none cursor-pointer outline-none text-sm"
                            >
                                <option value="High">High</option>
                                <option value="Medium">Medium</option>
                                <option value="Low">Low</option>
                            </select>
                        </div>

                        {/* Executive Summary */}
                        <div className="form-group">
                            <label className="form-label mb-2 block text-slate-400 text-xs font-black uppercase tracking-widest">
                                Executive Summary
                            </label>
                            <textarea
                                className="form-input bg-slate-900/50 border-white/5 focus:border-blue-500/50 min-h-[120px]"
                                value={summary}
                                onChange={e => setSummary(e.target.value)}
                                rows={4}
                                placeholder="Describe the current state and strategic potential of this client..."
                                style={{ resize: 'vertical' }}
                            />
                        </div>

                        {/* Keywords */}
                        <div className="form-group">
                            <label className="form-label mb-2 block text-slate-400 text-xs font-black uppercase tracking-widest">
                                Intelligence Keywords
                            </label>
                            <input
                                type="text"
                                className="form-input bg-slate-900/50 border-white/5 focus:border-blue-500/50"
                                value={keywords}
                                onChange={e => setKeywords(e.target.value)}
                                placeholder="saas, scaling, risk-averse (comma separated)..."
                            />

                            {/* Live Keyword Box Preview */}
                            <div className="mt-3 flex flex-wrap gap-2 p-3 bg-slate-950/40 rounded-xl border border-white/5 min-h-[50px] shadow-inner">
                                {keywords.split(',').map(tag => tag.trim()).filter(Boolean).map((tag, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-tighter bg-slate-800 text-blue-400 border border-blue-500/20 shadow-lg shadow-blue-500/5"
                                    >
                                        #{tag}
                                    </span>
                                ))}
                                {keywords.trim() === '' && (
                                    <span className="text-[10px] text-slate-600 uppercase tracking-widest flex items-center italic px-1">
                                        Define intelligence vectors...
                                    </span>
                                )}
                            </div>
                        </div>

                        {/* Footer Buttons */}
                        <div className="modal-footer flex justify-between mt-6">
                            <button
                                type="button"
                                onClick={handleClearAnalysis}
                                className="btn btn-danger flex items-center gap-2 px-3 py-2 rounded hover:bg-red-500/10 transition-colors btn btn-primary btn-block"
                                disabled={isSubmitting}
                            >
                                <Trash2 size={18} />
                                Clear Analysis
                            </button>

                            <div className="flex gap-4">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className=" btn btn-primary btn-block px-6 py-2.5 rounded-xl border border-slate-700/50 text-slate-300 hover:bg-slate-700/30 transition-all"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className=" btn btn-primary btn-block relative group px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
                                    disabled={isSubmitting}
                                >
                                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="flex items-center gap-2 relative z-10">
                                        <Save size={18} />
                                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                                    </div>
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

