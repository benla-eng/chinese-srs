import React, { useState, useEffect, useMemo } from 'react';
import { useSRS } from '../context/SRSContext';
import { Flashcard } from '../components/Flashcard';
import { dictionary } from '../data/dictionary';
import { topics } from '../data/topics';
import type { FlashcardData } from '../data/dictionary';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { topicThemes } from './TopicSelect';

const topicBgGradients: Record<string, string> = {
    'Food & Drink': 'radial-gradient(circle at 20% 50%, rgba(234,88,12,0.2), transparent 40%), radial-gradient(circle at 80% 30%, rgba(220,38,38,0.12), transparent 35%)',
    'Family & People': 'radial-gradient(circle at 15% 50%, rgba(168,85,247,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(236,72,153,0.12), transparent 35%)',
    'Daily Life & Home': 'radial-gradient(circle at 15% 50%, rgba(245,158,11,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(217,119,6,0.12), transparent 35%)',
    'Time & Date': 'radial-gradient(circle at 15% 50%, rgba(99,102,241,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(79,70,229,0.12), transparent 35%)',
    'Travel & Transport': 'radial-gradient(circle at 15% 50%, rgba(14,165,233,0.2), transparent 40%), radial-gradient(circle at 85% 40%, rgba(6,182,212,0.12), transparent 35%)',
    'Work & Study': 'radial-gradient(circle at 15% 50%, rgba(107,114,128,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(75,85,99,0.12), transparent 35%)',
    'Health & Body': 'radial-gradient(circle at 15% 50%, rgba(239,68,68,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(244,63,94,0.12), transparent 35%)',
    'Nature & Weather': 'radial-gradient(circle at 15% 50%, rgba(16,185,129,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(5,150,105,0.12), transparent 35%)',
    'Hobbies & Entertainment': 'radial-gradient(circle at 15% 50%, rgba(236,72,153,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(219,39,119,0.12), transparent 35%)',
    'Emotions & Feelings': 'radial-gradient(circle at 15% 50%, rgba(168,85,247,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(139,92,246,0.12), transparent 35%)',
    'Colors & Shapes': 'radial-gradient(circle at 15% 50%, rgba(244,63,94,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(251,146,60,0.12), transparent 35%)',
    'Numbers & Quantities': 'radial-gradient(circle at 15% 50%, rgba(20,184,166,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(6,182,212,0.12), transparent 35%)',
    'Directions & Locations': 'radial-gradient(circle at 15% 50%, rgba(34,197,94,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(22,163,74,0.12), transparent 35%)',
    'Actions & Verbs': 'radial-gradient(circle at 15% 50%, rgba(251,146,60,0.2), transparent 40%), radial-gradient(circle at 85% 30%, rgba(245,158,11,0.12), transparent 35%)',
};

export const StudySession: React.FC = () => {
    const { words, getStudyQueue, evaluateWord, updateAnnotation } = useSRS();
    const navigate = useNavigate();
    const location = useLocation();

    const params = new URLSearchParams(location.search);
    const isReviewMode = params.get('mode') === 'review';
    const topicName = params.get('topic') || '';

    const [queue, setQueue] = useState<FlashcardData[]>([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    // Build a hanzi→id lookup for topic filtering
    const hanziToId = useMemo(() => {
        const map = new Map<string, string>();
        dictionary.forEach(d => map.set(d.hanzi, d.id));
        return map;
    }, []);

    // Get the set of word IDs that belong to the selected topic
    const topicWordIds = useMemo(() => {
        if (!topicName || !topics[topicName]) return null;
        const hanziList = topics[topicName];
        return new Set(hanziList.map(h => hanziToId.get(h)).filter(Boolean) as string[]);
    }, [topicName, hanziToId]);

    useEffect(() => {
        if (topicWordIds) {
            // Topic mode: build queue from dictionary entries in this topic
            // Use existing user progress for sorting, but don't require words to be in master queue
            const userWordMap = new Map(words.map(w => [w.id, w]));

            const topicDictEntries = dictionary.filter(d => topicWordIds.has(d.id));

            // Sort: unknown/unseen first, then learning, then familiar; oldest reviewed first within each group
            const sorted = [...topicDictEntries].sort((a, b) => {
                const userA = userWordMap.get(a.id);
                const userB = userWordMap.get(b.id);
                const weightA = !userA ? 3 : userA.status === 'unknown' ? 3 : userA.status === 'learning' ? 2 : 1;
                const weightB = !userB ? 3 : userB.status === 'unknown' ? 3 : userB.status === 'learning' ? 2 : 1;
                if (weightA !== weightB) return weightB - weightA;
                return (userA?.lastReviewed ?? 0) - (userB?.lastReviewed ?? 0);
            });

            setQueue(sorted.slice(0, 10));
        } else {
            setQueue(getStudyQueue(10, isReviewMode ? 'review' : 'all'));
        }
    }, [topicWordIds, getStudyQueue, isReviewMode, words]);

    const handleEvaluate = (rating: 'again' | 'good' | 'easy') => {
        const currentCard = queue[currentIndex];

        if (currentCard) {
            evaluateWord(currentCard.id, rating);
        }

        // Proceed to next card or finish
        if (currentIndex < queue.length - 1) {
            setCurrentIndex(prev => prev + 1);
        } else {
            setIsFinished(true);
        }
    };

    const isQueueEmpty = queue.length === 0;
    const isFinishedDisplay = isFinished || (currentIndex >= queue.length && !isQueueEmpty);

    const topicTheme = topicName ? topicThemes[topicName] : null;
    const pageBg = topicName ? topicBgGradients[topicName] : undefined;

    const backPath = topicName ? '/topics' : '/dashboard';
    const backLabel = topicName ? 'Back to Topics' : 'Back to Dashboard';

    if (isQueueEmpty) {
        return (
            <div className="center-screen" style={pageBg ? { backgroundImage: pageBg, backgroundAttachment: 'fixed' } : undefined}>
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
                    {topicTheme && (
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{topicTheme.emoji}</div>
                    )}
                    <p className="text-muted" style={{ marginBottom: '1.5rem' }}>
                        {topicName
                            ? `All words in "${topicName}" have been recently reviewed!`
                            : isReviewMode
                                ? "No familiar words ready for review."
                                : "No words scheduled for review."}
                    </p>
                    <button className="btn btn-primary" onClick={() => navigate(backPath)}>{backLabel}</button>
                </div>
            </div>
        );
    }

    if (isFinishedDisplay) {
        return (
            <div className="center-screen" style={pageBg ? { backgroundImage: pageBg, backgroundAttachment: 'fixed' } : undefined}>
                <div className="glass-panel animate-fade-in" style={{ padding: '4rem 3rem', textAlign: 'center', maxWidth: '500px' }}>
                    <div style={{ color: 'var(--success-color)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                        <CheckCircle size={64} strokeWidth={1.5} />
                    </div>
                    {topicTheme && (
                        <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>{topicTheme.emoji}</div>
                    )}
                    <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                        {topicName ? `${topicName} Complete!` : 'Session Complete!'}
                    </h2>
                    <p className="text-muted" style={{ marginBottom: '2.5rem' }}>
                        Great job! You reviewed {queue.length} words.
                        {topicName ? ' Keep exploring topics to build conversational skills.' : ' Consistency is key to mastering Chinese.'}
                    </p>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <button className="btn btn-primary" onClick={() => navigate(backPath)} style={{ width: '100%', padding: '1rem' }}>
                            {backLabel}
                        </button>
                        {topicName && (
                            <button className="btn" onClick={() => navigate('/dashboard')} style={{ width: '100%', padding: '1rem', backgroundColor: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)', border: '1px solid var(--surface-border)' }}>
                                Back to Dashboard
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    const progress = ((currentIndex) / queue.length) * 100;

    return (
        <div
            className="container"
            style={{
                padding: '2rem 1rem',
                height: '100vh',
                display: 'flex',
                flexDirection: 'column',
                ...(pageBg ? { backgroundImage: pageBg, backgroundAttachment: 'fixed' } : {}),
            }}
        >
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', width: '100%', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                <button onClick={() => navigate(backPath)} className="btn" style={{ background: 'transparent', padding: '0.5rem', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {topicTheme && <span style={{ fontSize: '1.25rem' }}>{topicTheme.emoji}</span>}
                    <span style={{ fontWeight: 500, color: topicTheme ? topicTheme.color : 'var(--text-secondary)' }}>
                        {topicName || `${currentIndex + 1} / ${queue.length}`}
                    </span>
                </div>
                <span style={{ fontWeight: 500, color: 'var(--text-secondary)', minWidth: '60px', textAlign: 'right' }}>
                    {currentIndex + 1} / {queue.length}
                </span>
            </header>

            {/* Progress Bar */}
            <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto 3rem auto', height: '4px', background: 'var(--surface-color)', borderRadius: '2px', overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${progress}%`, background: topicTheme ? topicTheme.color : 'var(--primary-accent)', transition: 'width 0.3s ease' }}></div>
            </div>

            {currentIndex < queue.length && queue[currentIndex] && (
                <div style={{ width: '100%', flex: 1, display: 'flex', alignItems: 'flex-start', justifyContent: 'center' }}>
                    <Flashcard
                        key={queue[currentIndex].id} // Force remount on new card to reset flip state via react key
                        card={queue[currentIndex]}
                        annotation={words.find(w => w.id === queue[currentIndex].id)?.annotation}
                        onEvaluate={handleEvaluate}
                        onSaveAnnotation={(text) => updateAnnotation(queue[currentIndex].id, text)}
                    />
                </div>
            )}
        </div>
    );
};
