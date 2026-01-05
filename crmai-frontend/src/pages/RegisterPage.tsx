import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { BrainCircuit } from 'lucide-react';

export const RegisterPage = () => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, email, password })
            });

            if (!response.ok) {
                const err = await response.json();
                throw new Error(err.message || 'Registration failed');
            }

            const data = await response.json();
            login(data.token, data.email, data.fullName);
        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-container">
            <div className="glass-panel" style={{ width: '100%', maxWidth: '400px', padding: '2rem' }}>
                <div className="flex items-center justify-center gap-2 mb-6">
                    <BrainCircuit size={40} className="text-primary" style={{ color: 'var(--primary)' }} />
                    <h1 className="text-gradient" style={{ fontSize: '2rem', margin: 0 }}>CrmAI</h1>
                </div>

                <form onSubmit={handleSubmit}>
                    {error && (
                        <div className="p-4 mb-4 text-sm text-center rounded bg-red-500/10 border border-red-500/20 text-red-400" style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                            {error}
                        </div>
                    )}

                    <div className="form-group">
                        <label className="form-label">Full Name</label>
                        <input
                            className="form-input"
                            required
                            placeholder="John Doe"
                            value={fullName}
                            onChange={e => setFullName(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            className="form-input"
                            type="email"
                            required
                            placeholder="name@company.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                        <label className="form-label">Password</label>
                        <input
                            className="form-input"
                            type="password"
                            required
                            placeholder="Create a strong password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary btn-block">
                        Sign Up
                    </button>
                </form>

                <div className="mt-4 text-center text-sm text-muted">
                    Already have an account? <a href="/login" style={{ color: 'var(--primary)', textDecoration: 'none' }} className="font-bold hover:text-blue-400">Sign In</a>
                </div>
            </div>
        </div>
    );
};
