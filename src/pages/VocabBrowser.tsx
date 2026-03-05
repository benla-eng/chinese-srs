import React, { useState } from 'react';
import { useSRS } from '../context/SRSContext';
import { dictionary } from '../data/dictionary';
import type { HSKLevel } from '../data/dictionary';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Search, Filter } from 'lucide-react';

export const VocabBrowser: React.FC = () => {
    const { words, markAsKnown } = useSRS();
    const navigate = useNavigate();

    const [selectedLevel, setSelectedLevel] = useState<HSKLevel | 'all'>('all');
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(100);

    React.useEffect(() => {
        setVisibleCount(100);
    }, [searchQuery, selectedLevel]);

    const handleMarkKnown = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        markAsKnown(id);
    };

    const getWordStatus = (id: string) => {
        return words.find(w => w.id === id)?.status || 'unseen';
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'familiar': return 'var(--card-familiar)';
            case 'learning': return 'var(--card-learning)';
            case 'unknown': return 'var(--card-unknown)';
            default: return 'var(--text-muted)';
        }
    };

    const filteredWords = dictionary.filter(word => {
        const matchesLevel = selectedLevel === 'all' || word.level === selectedLevel;
        const matchesSearch =
            word.hanzi.includes(searchQuery) ||
            word.pinyin.toLowerCase().includes(searchQuery.toLowerCase()) ||
            word.english.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesLevel && matchesSearch;
    });

    return (
        <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button onClick={() => navigate('/dashboard')} className="btn" style={{ background: 'transparent', padding: '0.5rem', color: 'var(--text-secondary)' }}>
                        <ArrowLeft size={24} />
                    </button>
                    <h1 className="title-large" style={{ fontSize: '1.75rem', margin: 0 }}>Vocabulary Browser</h1>
                </div>
                <div className="text-muted" style={{ fontSize: '0.9rem' }}>
                    {filteredWords.length} words
                </div>
            </header>

            <div className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
                <div style={{ flex: '1 1 300px', position: 'relative' }}>
                    <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search Hanzi, Pinyin, or English..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.5rem', borderRadius: '8px', border: '1px solid var(--surface-border)', background: 'rgba(0,0,0,0.2)', color: 'white', fontSize: '1rem' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <Filter size={18} style={{ color: 'var(--text-muted)', marginRight: '0.25rem' }} />
                    {(['all', 'beginner', 'intermediate', 'advanced'] as ('all' | HSKLevel)[]).map(level => (
                        <button
                            key={level}
                            onClick={() => setSelectedLevel(level)}
                            className="btn"
                            style={{
                                padding: '0.5rem 1rem',
                                borderRadius: '20px',
                                fontSize: '0.9rem',
                                textTransform: 'capitalize',
                                backgroundColor: selectedLevel === level ? 'var(--primary-accent)' : 'rgba(255,255,255,0.05)',
                                color: selectedLevel === level ? 'white' : 'var(--text-secondary)',
                                border: `1px solid ${selectedLevel === level ? 'transparent' : 'var(--surface-border)'}`
                            }}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>

            <div style={{ display: 'grid', gap: '1rem' }}>
                {filteredWords.slice(0, visibleCount).map(word => {
                    const status = getWordStatus(word.id);
                    const color = getStatusColor(status);

                    return (
                        <div key={word.id} className="glass-panel vocab-card" style={{ padding: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderLeft: `4px solid ${color}` }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', marginBottom: '0.5rem' }}>
                                    <span style={{ fontSize: '2rem', fontWeight: 500, color: 'var(--text-primary)' }}>{word.hanzi}</span>
                                    <span style={{ fontSize: '1.25rem', color: 'var(--primary-accent)' }}>{word.pinyin}</span>
                                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color, border: `1px solid ${color}`, borderRadius: '4px', padding: '0.1rem 0.4rem', marginLeft: 'auto' }}>
                                        {status}
                                    </span>
                                </div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '0.5rem' }}>
                                    {word.english.split(' / 中文：')[0]} {/* Safe split incase it's bilingual */}
                                </div>
                                {word.english.includes(' / 中文：') && (
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>
                                        中文：{word.english.split(' / 中文：')[1]}
                                    </div>
                                )}
                            </div>

                            {status !== 'familiar' && (
                                <button
                                    onClick={(e) => handleMarkKnown(word.id, e)}
                                    className="btn btn-outline"
                                    style={{ marginLeft: '1.5rem', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '0.5rem', borderColor: 'var(--surface-border)', color: 'var(--text-secondary)' }}
                                >
                                    <CheckCircle size={18} />
                                    Mark as Known
                                </button>
                            )}
                        </div>
                    );
                })}

                {visibleCount < filteredWords.length && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1rem' }}>
                        <button
                            className="btn btn-primary"
                            onClick={() => setVisibleCount(prev => prev + 100)}
                            style={{ padding: '0.75rem 2rem' }}
                        >
                            Load 100 More ({filteredWords.length - visibleCount} remaining)
                        </button>
                    </div>
                )}

                {filteredWords.length === 0 && (
                    <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                        No words found matching your search and filter criteria.
                    </div>
                )}
            </div>

            <style>{`
                .vocab-card {
                    transition: transform 0.15s ease, background 0.15s ease;
                }
                .vocab-card:hover {
                    transform: translateX(4px);
                    background: rgba(255, 255, 255, 0.05);
                }
                .btn-outline:hover {
                    background: rgba(255,255,255,0.1);
                    color: var(--text-primary) !important;
                }
            `}</style>
        </div>
    );
};
