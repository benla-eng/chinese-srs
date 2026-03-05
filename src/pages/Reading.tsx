import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSRS } from '../context/SRSContext';
import { dictionary } from '../data/dictionary';
import { generateReadingPractice } from '../utils/ai';
import type { SentenceData } from '../utils/ai';
import { ArrowLeft, RefreshCw, Key, KeyRound } from 'lucide-react';

export const Reading: React.FC = () => {
    const { words } = useSRS();
    const navigate = useNavigate();

    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [showKeyModal, setShowKeyModal] = useState(false);
    const [loading, setLoading] = useState(false);
    const [sentences, setSentences] = useState<SentenceData[]>([]);
    const [error, setError] = useState('');

    const familiarWordIds = words.filter(w => w.status === 'familiar').map(w => w.id);
    const familiarWordsSet = dictionary
        .filter(d => familiarWordIds.includes(d.id))
        .map(w => ({ hanzi: w.hanzi, english: w.english }));

    // Ensure they have the 50 familiar words minimum
    useEffect(() => {
        if (familiarWordIds.length < 50) {
            navigate('/dashboard');
        } else if (!apiKey) {
            setShowKeyModal(true);
        } else if (sentences.length === 0) {
            generateContent();
        }
    }, [familiarWordIds.length, navigate, apiKey]);

    const saveApiKey = (e: React.FormEvent) => {
        e.preventDefault();
        const inputKey = (e.target as any).elements.key.value;
        if (inputKey.trim()) {
            localStorage.setItem('gemini_api_key', inputKey.trim());
            setApiKey(inputKey.trim());
            setShowKeyModal(false);
            generateContent();
        }
    };

    const generateContent = async () => {
        const storedKey = localStorage.getItem('gemini_api_key');
        if (!storedKey) {
            setShowKeyModal(true);
            return;
        }

        setLoading(true);
        setError('');

        try {
            const result = await generateReadingPractice(storedKey, familiarWordsSet);
            setSentences(result);
        } catch (err: any) {
            setError(err.message || "Failed to generate text. Please check your API key.");
            setShowKeyModal(true); // Pop menu back up so they can fix bad key
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ padding: '2rem', maxWidth: '800px' }}>
            <header style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => navigate('/dashboard')} className="btn" style={{ padding: '0.5rem', background: 'transparent', border: '1px solid var(--surface-border)' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h1 style={{ fontSize: '1.8rem', margin: 0 }}>AI Reading Practice</h1>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={() => setShowKeyModal(true)} className="btn" style={{ padding: '0.5rem 1rem', background: 'transparent', border: '1px solid var(--surface-border)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <KeyRound size={16} /> API Key
                    </button>
                    <button onClick={generateContent} disabled={loading} className="btn btn-primary" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RefreshCw size={16} className={loading ? 'spin' : ''} /> {loading ? 'Generating...' : 'New Story'}
                    </button>
                </div>
            </header>

            {showKeyModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div className="glass-panel" style={{ padding: '2rem', maxWidth: '500px', width: '90%' }}>
                        <h2> Gemini API Key Required </h2>
                        <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
                            To generate dynamic reading text using only your known vocabulary, we need to connect to an LLM.
                            Your API key is stored securely in your browser's local storage.
                        </p>
                        {error && <div style={{ color: 'var(--card-unknown)', marginBottom: '1rem' }}>{error}</div>}
                        <form onSubmit={saveApiKey} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div className="input-group">
                                <Key size={20} className="input-icon" />
                                <input
                                    name="key"
                                    type="password"
                                    placeholder="Enter your Gemini API Key..."
                                    defaultValue={apiKey}
                                    style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', background: 'var(--surface-color)', border: '1px solid var(--surface-border)', color: 'var(--text-primary)', borderRadius: '8px', fontSize: '1rem' }}
                                />
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                                {apiKey && (
                                    <button type="button" onClick={() => setShowKeyModal(false)} className="btn" style={{ backgroundColor: 'transparent', border: '1px solid var(--surface-border)' }}>Cancel</button>
                                )}
                                <button type="submit" className="btn btn-primary">Save & Continue</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {!loading && sentences.length > 0 && (
                <div className="glass-panel" style={{ padding: '3rem', minHeight: '400px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {sentences.map((s, idx) => (
                        <div key={idx} className="reading-sentence" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1.5rem' }}>
                            <div style={{ fontSize: '2rem', color: 'var(--text-primary)', fontWeight: 'bold', marginBottom: '0.5rem', letterSpacing: '2px' }}>
                                {s.hanzi}
                            </div>
                            <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '0.2rem' }}>
                                {s.pinyin}
                            </div>
                            <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
                                {s.english}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {loading && (
                <div className="glass-panel" style={{ padding: '5rem', minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
                    <RefreshCw size={32} className="spin" style={{ color: 'var(--primary-accent)' }} />
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem' }}>Crafting a story with your vocabulary...</p>
                </div>
            )}

            <style>{`
                .spin { animation: spin 2s linear infinite; }
                @keyframes spin { 100% { transform: rotate(360deg); } }
                .reading-sentence { transition: all 0.3s ease; }
                .reading-sentence:hover { background-color: rgba(255,255,255,0.02); border-radius: 8px; padding-left: 1rem; padding-right: 1rem; margin-left: -1rem; margin-right: -1rem; border-bottom-color: transparent; }
            `}</style>
        </div>
    );
};
