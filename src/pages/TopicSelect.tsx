import React from 'react';
import { useSRS } from '../context/SRSContext';
import { useNavigate } from 'react-router-dom';
import { topics } from '../data/topics';
import { dictionary } from '../data/dictionary';
import { ArrowLeft } from 'lucide-react';

const topicThemes: Record<string, { emoji: string; gradient: string; color: string }> = {
    'Food & Drink': { emoji: '🍜', gradient: 'linear-gradient(135deg, rgba(234,88,12,0.25), rgba(220,38,38,0.15))', color: '#f97316' },
    'Family & People': { emoji: '👨‍👩‍👧‍👦', gradient: 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(236,72,153,0.15))', color: '#a855f7' },
    'Daily Life & Home': { emoji: '🏠', gradient: 'linear-gradient(135deg, rgba(245,158,11,0.25), rgba(217,119,6,0.15))', color: '#f59e0b' },
    'Time & Date': { emoji: '⏰', gradient: 'linear-gradient(135deg, rgba(99,102,241,0.25), rgba(79,70,229,0.15))', color: '#6366f1' },
    'Travel & Transport': { emoji: '✈️', gradient: 'linear-gradient(135deg, rgba(14,165,233,0.25), rgba(6,182,212,0.15))', color: '#0ea5e9' },
    'Work & Study': { emoji: '💼', gradient: 'linear-gradient(135deg, rgba(107,114,128,0.25), rgba(75,85,99,0.15))', color: '#6b7280' },
    'Health & Body': { emoji: '🩺', gradient: 'linear-gradient(135deg, rgba(239,68,68,0.25), rgba(244,63,94,0.15))', color: '#ef4444' },
    'Nature & Weather': { emoji: '🌿', gradient: 'linear-gradient(135deg, rgba(16,185,129,0.25), rgba(5,150,105,0.15))', color: '#10b981' },
    'Hobbies & Entertainment': { emoji: '🎮', gradient: 'linear-gradient(135deg, rgba(236,72,153,0.25), rgba(219,39,119,0.15))', color: '#ec4899' },
    'Emotions & Feelings': { emoji: '💭', gradient: 'linear-gradient(135deg, rgba(168,85,247,0.25), rgba(139,92,246,0.15))', color: '#a855f7' },
    'Colors & Shapes': { emoji: '🎨', gradient: 'linear-gradient(135deg, rgba(244,63,94,0.25), rgba(251,146,60,0.15))', color: '#f43f5e' },
    'Numbers & Quantities': { emoji: '🔢', gradient: 'linear-gradient(135deg, rgba(20,184,166,0.25), rgba(6,182,212,0.15))', color: '#14b8a6' },
    'Directions & Locations': { emoji: '🧭', gradient: 'linear-gradient(135deg, rgba(34,197,94,0.25), rgba(22,163,74,0.15))', color: '#22c55e' },
    'Actions & Verbs': { emoji: '⚡', gradient: 'linear-gradient(135deg, rgba(251,146,60,0.25), rgba(245,158,11,0.15))', color: '#fb923c' },
};

export { topicThemes };

export const TopicSelect: React.FC = () => {
    const { words } = useSRS();
    const navigate = useNavigate();

    const topicNames = Object.keys(topics);

    // Build a map of hanzi → dictionary id for quick lookup
    const hanziToId = new Map<string, string>();
    dictionary.forEach(d => hanziToId.set(d.hanzi, d.id));

    const getTopicStats = (topicName: string) => {
        const topicHanzi = topics[topicName] || [];
        const topicWordIds = topicHanzi.map(h => hanziToId.get(h)).filter(Boolean) as string[];
        const userWordMap = new Map(words.map(w => [w.id, w]));

        let familiar = 0;
        let learning = 0;
        let unknown = 0;
        let notStarted = 0;

        topicWordIds.forEach(id => {
            const userWord = userWordMap.get(id);
            if (!userWord) {
                notStarted++;
            } else if (userWord.status === 'familiar') {
                familiar++;
            } else if (userWord.status === 'learning') {
                learning++;
            } else {
                unknown++;
            }
        });

        return { total: topicWordIds.length, familiar, learning, unknown, notStarted };
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header style={{ width: '100%', display: 'flex', alignItems: 'center', marginBottom: '2.5rem', gap: '1rem' }}>
                <button onClick={() => navigate('/dashboard')} className="btn" style={{ background: 'transparent', padding: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div>
                    <h1 className="title-large" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Study by Topic</h1>
                    <p className="text-muted">Choose a topic to focus your study session</p>
                </div>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '1.25rem',
                width: '100%',
            }}>
                {topicNames.map(name => {
                    const theme = topicThemes[name] || { emoji: '📚', gradient: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(79,70,229,0.1))', color: '#6366f1' };
                    const stats = getTopicStats(name);
                    const progressPercent = stats.total > 0 ? ((stats.familiar + stats.learning) / stats.total) * 100 : 0;

                    return (
                        <div
                            key={name}
                            className="glass-panel topic-card"
                            onClick={() => navigate(`/study?topic=${encodeURIComponent(name)}`)}
                            style={{
                                padding: '1.5rem',
                                cursor: 'pointer',
                                position: 'relative',
                                overflow: 'hidden',
                            }}
                        >
                            {/* Background gradient accent */}
                            <div style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: theme.gradient,
                                opacity: 0.5,
                                pointerEvents: 'none',
                            }} />

                            <div style={{ position: 'relative', zIndex: 1 }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                                    <span style={{ fontSize: '2rem' }}>{theme.emoji}</span>
                                    <h3 style={{ fontSize: '1.15rem', fontWeight: 600 }}>{name}</h3>
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.85rem' }}>
                                    <span style={{ color: 'var(--text-muted)' }}>{stats.total} words</span>
                                    {stats.familiar > 0 && <span style={{ color: 'var(--success-color)' }}>✓ {stats.familiar} known</span>}
                                    {stats.learning > 0 && <span style={{ color: 'var(--warning-color)' }}>{stats.learning} learning</span>}
                                </div>

                                {/* Progress bar */}
                                <div style={{
                                    height: '4px',
                                    background: 'rgba(255,255,255,0.08)',
                                    borderRadius: '2px',
                                    overflow: 'hidden',
                                }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${progressPercent}%`,
                                        background: theme.color,
                                        borderRadius: '2px',
                                        transition: 'width 0.3s ease',
                                    }} />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            <style>{`
                .topic-card {
                    transition: transform 0.2s, box-shadow 0.2s;
                }
                .topic-card:hover {
                    transform: translateY(-4px);
                    box-shadow: 0 12px 40px rgba(0, 0, 0, 0.3);
                }
            `}</style>
        </div>
    );
};
