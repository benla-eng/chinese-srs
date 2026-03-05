import React from 'react';
import { useSRS } from '../context/SRSContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Target, LogOut, PlusCircle, Sparkles, Lock, RotateCcw, Search, Layers } from 'lucide-react';

export const Dashboard: React.FC = () => {
    const { user, logout } = useAuth();
    const { getStats, expandVocabulary } = useSRS();
    const navigate = useNavigate();

    const stats = getStats();

    const startStudy = () => {
        navigate('/study');
    };

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const handleExpand = () => {
        const added = expandVocabulary(20);
        if (added > 0) {
            alert(`Successfully added ${added} new words to your study queue!`);
        } else if (added === -1) {
            alert('You still have 20+ unknown words to learn. Study some more before expanding!');
        } else {
            alert('You have already added all available words.');
        }
    };

    return (
        <div className="container" style={{ padding: '2rem' }}>
            <header style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                <div>
                    <h1 className="title-large" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>Dashboard</h1>
                    <p className="text-muted">Welcome back, {user?.name}</p>
                </div>
                <button onClick={handleLogout} className="btn" style={{ background: 'transparent', color: 'var(--text-secondary)' }}>
                    <LogOut size={20} />
                    Logout
                </button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', width: '100%', marginBottom: '3rem' }}>
                <div className="glass-panel stat-card clickable" onClick={() => navigate('/list/unknown')} style={{ padding: '1.5rem', borderTop: '4px solid var(--card-unknown)', cursor: 'pointer' }}>
                    <div className="stat-title">New / Unknown</div>
                    <div className="stat-value">{stats.unknown}</div>
                    <div className="stat-desc">Words waiting to be learned</div>
                </div>

                <div className="glass-panel stat-card clickable" onClick={() => navigate('/list/learning')} style={{ padding: '1.5rem', borderTop: '4px solid var(--card-learning)', cursor: 'pointer' }}>
                    <div className="stat-title">Learning</div>
                    <div className="stat-value" style={{ color: 'var(--card-learning)' }}>{stats.learning}</div>
                    <div className="stat-desc">Words currently in review</div>
                </div>

                <div className="glass-panel stat-card clickable" onClick={() => navigate('/list/familiar')} style={{ padding: '1.5rem', borderTop: '4px solid var(--card-familiar)', cursor: 'pointer' }}>
                    <div className="stat-title">Familiar</div>
                    <div className="stat-value" style={{ color: 'var(--card-familiar)' }}>{stats.familiar}</div>
                    <div className="stat-desc">Words mastered</div>
                </div>
            </div>

            <div className="glass-panel" style={{ width: '100%', padding: '3rem 2rem', textAlign: 'center' }}>
                <div style={{ display: 'inline-flex', padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '50%', marginBottom: '1.5rem', color: 'var(--primary-accent)' }}>
                    <BookOpen size={48} strokeWidth={1.5} />
                </div>
                <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem' }}>Ready to study?</h2>
                <p className="text-muted" style={{ maxWidth: '400px', margin: '0 auto 2rem auto' }}>
                    Your spaced repetition queue is ready. Spend a few minutes reviewing vocabulary to build long-term retention.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <button onClick={startStudy} className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
                        <Target size={20} />
                        Start Study Session
                    </button>
                    <button
                        onClick={() => navigate('/study?mode=review')}
                        className="btn"
                        disabled={stats.familiar === 0}
                        style={{
                            padding: '1rem 1.5rem',
                            fontSize: '1.1rem',
                            backgroundColor: 'rgba(255,255,255,0.05)',
                            color: stats.familiar > 0 ? 'var(--text-primary)' : 'var(--text-muted)',
                            border: '1px solid var(--surface-border)',
                            cursor: stats.familiar > 0 ? 'pointer' : 'not-allowed'
                        }}
                    >
                        <RotateCcw size={20} />
                        Review Familiar
                    </button>
                    <button onClick={handleExpand} className="btn" style={{ padding: '1rem 1.5rem', fontSize: '1.1rem', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--surface-border)' }}>
                        <PlusCircle size={20} />
                        Expand Vocabulary
                    </button>
                    <button onClick={() => navigate('/browse')} className="btn" style={{ padding: '1rem 1.5rem', fontSize: '1.1rem', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--surface-border)' }}>
                        <Search size={20} />
                        Browse Dictionary
                    </button>
                    <button onClick={() => navigate('/topics')} className="btn" style={{ padding: '1rem 1.5rem', fontSize: '1.1rem', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--surface-border)' }}>
                        <Layers size={20} />
                        Study by Topic
                    </button>
                </div>

                <div style={{ marginTop: '3rem', paddingTop: '3rem', borderTop: '1px solid var(--surface-border)' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <Sparkles size={24} style={{ color: 'var(--primary-accent)' }} /> AI Reading Practice
                    </h2>
                    <p className="text-muted" style={{ maxWidth: '500px', margin: '0 auto 1.5rem auto' }}>
                        Generate custom short stories using ONLY words you already know.
                        Requires a vocabulary of at least 50 familiar words to unlock.
                    </p>

                    <button
                        onClick={() => navigate('/reading')}
                        className="btn"
                        disabled={stats.familiar < 50}
                        style={{
                            padding: '1rem 2.5rem',
                            fontSize: '1.1rem',
                            backgroundColor: stats.familiar >= 50 ? 'rgba(84, 104, 255, 0.2)' : 'rgba(255,255,255,0.05)',
                            color: stats.familiar >= 50 ? 'var(--primary-accent)' : 'var(--text-muted)',
                            border: `1px solid ${stats.familiar >= 50 ? 'var(--primary-accent)' : 'var(--surface-border)'}`,
                            cursor: stats.familiar >= 50 ? 'pointer' : 'not-allowed',
                            display: 'flex',
                            gap: '0.5rem',
                            alignItems: 'center',
                            margin: '0 auto'
                        }}
                    >
                        {stats.familiar >= 50 ? <BookOpen size={20} /> : <Lock size={20} />}
                        {stats.familiar >= 50 ? 'Start Reading' : `Locked (${stats.familiar} / 50 words)`}
                    </button>
                </div>
            </div>

            <style>{`
    .stat - title {
    font - weight: 500;
    color: var(--text - secondary);
    margin - bottom: 0.5rem;
    font - size: 0.95rem;
    text - transform: uppercase;
    letter - spacing: 0.05em;
}
        .stat - value {
    font - size: 3rem;
    font - weight: 700;
    margin - bottom: 0.5rem;
    line - height: 1;
}
        .stat - desc {
    font - size: 0.9rem;
    color: var(--text - muted);
}
        .stat - card {
    transition: transform 0.2s;
}
        .stat - card:hover {
    transform: translateY(-5px);
}
`}</style>
        </div>
    );
};
