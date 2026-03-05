import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSRS } from '../context/SRSContext';
import { ArrowLeft, Clock, CheckCircle } from 'lucide-react';
import { dictionary } from '../data/dictionary';

export const WordList: React.FC = () => {
    const { status } = useParams<{ status: string }>();
    const navigate = useNavigate();
    const { words } = useSRS();

    // Validate the status param
    if (status !== 'unknown' && status !== 'learning' && status !== 'familiar') {
        return <div className="container" style={{ padding: '2rem' }}>Invalid category. <button onClick={() => navigate('/dashboard')}>Go Back</button></div>;
    }

    const filteredWords = words.filter(w => w.status === status);

    // Map full dictionary details for display
    const detailedWords = filteredWords.map(uw => {
        const dictWord = dictionary.find(dw => dw.id === uw.id);
        return {
            ...uw,
            ...dictWord
        };
    });

    const getStatusTitle = () => {
        switch (status) {
            case 'unknown': return 'New / Unknown Words';
            case 'learning': return 'Words in Learning';
            case 'familiar': return 'Familiar / Mastered Words';
        }
    };

    const getStatusColor = () => {
        switch (status) {
            case 'unknown': return 'var(--card-unknown)';
            case 'learning': return 'var(--card-learning)';
            case 'familiar': return 'var(--card-familiar)';
        }
    };

    return (
        <div className="container" style={{ padding: '2rem', maxWidth: '800px' }}>
            <header style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                <button onClick={() => navigate('/dashboard')} className="btn" style={{ padding: '0.5rem', background: 'transparent', border: '1px solid var(--surface-border)' }}>
                    <ArrowLeft size={24} />
                </button>
                <h1 style={{ fontSize: '1.8rem', color: getStatusColor(), margin: 0 }}>{getStatusTitle()}</h1>
                <span className="badge" style={{ marginLeft: 'auto', background: 'rgba(255,255,255,0.1)', padding: '0.5rem 1rem', borderRadius: '1rem' }}>
                    Total: {filteredWords.length}
                </span>
            </header>

            {detailedWords.length === 0 ? (
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    <p>No words currently in this category.</p>
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {detailedWords.map(word => (
                        <div key={word.id} className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem' }}>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', width: '80px', textAlign: 'center' }}>
                                {word.hanzi}
                            </div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '1.2rem', color: 'var(--text-primary)', marginBottom: '0.2rem' }}>{word.pinyin}</div>
                                <div style={{ color: 'var(--text-secondary)' }}>{word.english}</div>
                            </div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                {word.lastReviewed === 0 ? (
                                    <>
                                        <Clock size={16} /> Never reviewed
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={16} /> Last review: {new Date(word.lastReviewed).toLocaleDateString()}
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
