import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const Login: React.FC = () => {
    const [name, setName] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        login(name);
        navigate('/onboarding');
    };

    return (
        <div className="center-screen">
            <div className="glass-panel animate-fade-in" style={{ padding: '3rem', width: '100%', maxWidth: '420px', textAlign: 'center' }}>
                <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary-accent)' }}>
                    <Sparkles size={48} strokeWidth={1.5} />
                </div>
                <h1 className="title-large" style={{ fontSize: '2rem' }}>Hanzi Master</h1>
                <p className="text-muted" style={{ marginBottom: '2rem' }}>Master Chinese vocabulary through spaced repetition.</p>

                <form onSubmit={handleNext} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <input
                        type="text"
                        className="input-field"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        autoFocus
                    />
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                        Start Learning
                    </button>
                </form>
            </div>
        </div>
    );
};
