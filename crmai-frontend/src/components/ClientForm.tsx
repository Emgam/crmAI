import React, { useState } from 'react';
import type { CreateClientDto } from '../types';
import { X } from 'lucide-react'; // Updated to use specific icon

interface Props {
    onClose: () => void;
    onSubmit: (data: CreateClientDto) => Promise<void>;
}

export const ClientForm: React.FC<Props> = ({ onClose, onSubmit }) => {
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState<CreateClientDto>({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        company: '',
        rawData: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await onSubmit(formData);
            onClose();
        } catch (err) {
            console.error(err);
            alert('Failed to create client');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass-panel" style={{ maxWidth: '80vh', maxHeight: '120vh' }}>
                <div className="modal-header">
                    <h2 className="text-xl font-bold text-gradient">New Client</h2>
                    <button onClick={onClose} className="btn-icon hover:rotate-90 transition-transform">
                        <X size={24} />
                    </button>
                </div>

                <div className="modal-body" style={{ maxHeight: 'calc(85vh - 130px)', overflowY: 'auto' }}>
                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div className="form-group">
                                <label className="form-label">First Name</label>
                                <input
                                    className="form-input"
                                    required
                                    value={formData.firstName}
                                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                                />
                            </div>
                            <div className="form-group">
                                <label className="form-label">Last Name</label>
                                <input
                                    className="form-input"
                                    required
                                    value={formData.lastName}
                                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="form-group mb-4">
                            <label className="form-label">Email</label>
                            <input
                                className="form-input"
                                type="email"
                                required
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        <div className="form-group mb-4">
                            <label className="form-label">Company</label>
                            <input
                                className="form-input"
                                required
                                value={formData.company}
                                onChange={e => setFormData({ ...formData, company: e.target.value })}
                            />
                        </div>

                        <div className="form-group mb-6">
                            <label className="form-label">AI Analysis Input (Notes / CV Text)</label>
                            <textarea
                                className="form-input"
                                rows={3}  // Reduced from 4 to 3
                                placeholder="Paste notes, interview feedback, or resume text here for AI analysis..."
                                value={formData.rawData}
                                onChange={e => setFormData({ ...formData, rawData: e.target.value })}
                                style={{ resize: 'vertical', minHeight: '80px' }}  // Reduced min height
                            />
                        </div>

                        <div className="modal-footer" style={{ paddingTop: '1rem' }}>
                            <button type="button" onClick={onClose} className="btn-primary px-6 py-2.5 rounded-xl border border-slate-700/50 hover:bg-slate-700/30 transition-all">Cancel</button>
                            <button type="submit" className="btn-primary relative group px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden" disabled={loading}>
                                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                {loading ? 'Analyzing...' : 'Save & Analyze'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};