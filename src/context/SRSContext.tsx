import React, { createContext, useContext, useState, useEffect } from 'react';
import { dictionary } from '../data/dictionary';
import type { FlashcardData } from '../data/dictionary';
import { useAuth } from './AuthContext';

export type WordStatus = 'unknown' | 'learning' | 'familiar';

export interface UserWordData {
    id: string;
    status: WordStatus;
    lastReviewed: number; // timestamp
    annotation?: string;
}

interface SRSContextType {
    words: UserWordData[];
    getStudyQueue: (limit?: number, mode?: 'all' | 'review') => FlashcardData[];
    evaluateWord: (id: string, rating: 'again' | 'good' | 'easy') => void;
    updateAnnotation: (id: string, annotation: string) => void;
    markAsKnown: (id: string) => void;
    getStats: () => { unknown: number; learning: number; familiar: number; total: number };
    expandVocabulary: (amount?: number) => number;
    ensureWordsExist: (ids: string[]) => void;
}

const SRSContext = createContext<SRSContextType | undefined>(undefined);

export const SRSProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user } = useAuth();

    const [words, setWords] = useState<UserWordData[]>(() => {
        const saved = localStorage.getItem('chinese_srs_state');
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                let loadedWords = [];
                if (Array.isArray(parsed)) loadedWords = parsed;
                else if (parsed.words) loadedWords = parsed.words;

                // Sanitize: ensure valid structure
                return loadedWords.filter((w: any) => w && w.id && w.status);
            } catch (e) {
                console.error("Error parsing SRS state", e);
                return [];
            }
        }
        return [];
    });

    // Initialize with first 20 beginner words if no words exist
    useEffect(() => {
        if (user && user.level && words.length === 0) {
            const initialWords: UserWordData[] = dictionary
                .slice(0, 20)
                .map(word => ({ id: word.id, status: 'unknown' as WordStatus, lastReviewed: 0 }));
            setWords(initialWords);
        }
    }, [user, user?.level, words.length]);

    useEffect(() => {
        if (user) {
            localStorage.setItem('chinese_srs_state', JSON.stringify({ words }));
        } else {
            setWords([]); // Clear memory state on logout
        }
    }, [words, user]);

    // Add the next N words from the dictionary in order (beginner → intermediate → advanced → chengyu)
    // Returns -1 if too many unknown words already exist, 0 if no more words available
    const expandVocabulary = (amount: number = 20): number => {
        if (!user) return 0;

        // Don't expand if there are already 20+ unknown words
        const unknownCount = words.filter(w => w.status === 'unknown').length;
        if (unknownCount >= 20) return -1;

        const currentWordIds = new Set(words.map(w => w.id));

        // Dictionary is already ordered beginner → intermediate → advanced → chengyu
        const nextWords = dictionary
            .filter(w => !currentWordIds.has(w.id))
            .slice(0, amount);

        if (nextWords.length === 0) return 0;

        const wordsToAdd: UserWordData[] = nextWords.map(word => ({
            id: word.id,
            status: 'unknown' as WordStatus,
            lastReviewed: 0
        }));

        setWords(prev => [...prev, ...wordsToAdd]);
        return wordsToAdd.length;
    };

    const evaluateWord = (id: string, rating: 'again' | 'good' | 'easy') => {
        let nextStatus: WordStatus = 'unknown';
        if (rating === 'again') nextStatus = 'unknown';
        if (rating === 'good') nextStatus = 'learning';
        if (rating === 'easy') nextStatus = 'familiar';

        setWords(prev => {
            const exists = prev.some(w => w.id === id);
            if (exists) {
                return prev.map(w =>
                    w.id === id ? { ...w, status: nextStatus, lastReviewed: Date.now() } : w
                );
            } else {
                // Word studied via topic session — create progress entry without adding to master queue ordering
                return [...prev, { id, status: nextStatus, lastReviewed: Date.now() }];
            }
        });
    };

    const updateAnnotation = (id: string, annotation: string) => {
        setWords(prev => prev.map(w =>
            w.id === id ? { ...w, annotation } : w
        ));
    };

    const markAsKnown = (id: string) => {
        setWords(prev => {
            const existing = prev.find(w => w.id === id);
            if (existing) {
                return prev.map(w => w.id === id ? { ...w, status: 'familiar', lastReviewed: Date.now() } : w);
            } else {
                return [...prev, { id, status: 'familiar', lastReviewed: Date.now() }];
            }
        });
    };

    const ensureWordsExist = (ids: string[]) => {
        setWords(prev => {
            const existingIds = new Set(prev.map(w => w.id));
            const newWords: UserWordData[] = ids
                .filter(id => !existingIds.has(id) && dictionary.some(d => d.id === id))
                .map(id => ({ id, status: 'unknown' as WordStatus, lastReviewed: 0 }));
            return newWords.length > 0 ? [...prev, ...newWords] : prev;
        });
    };

    const getStudyQueue = (limit: number = 20, mode: 'all' | 'review' = 'all'): FlashcardData[] => {
        if (words.length === 0) return [];

        let pool = words;
        if (mode === 'review') {
            pool = words.filter(w => w.status === 'familiar');
        }

        if (pool.length === 0) return [];

        // Prioritize 'unknown', then 'learning', then 'familiar', sorted by oldest review time
        const sortedWords = [...pool].sort((a, b) => {
            const weightA = a.status === 'unknown' ? 3 : a.status === 'learning' ? 2 : 1;
            const weightB = b.status === 'unknown' ? 3 : b.status === 'learning' ? 2 : 1;

            if (weightA !== weightB) {
                return weightB - weightA;
            }

            // If same status, prioritize oldest reviewed
            return a.lastReviewed - b.lastReviewed;
        });

        const queueIds = sortedWords.slice(0, limit).map(w => w.id);
        const queueData = queueIds.map(id => dictionary.find(d => d.id === id)).filter(Boolean) as FlashcardData[];
        return queueData;
    };

    const getStats = () => {
        const stats = { unknown: 0, learning: 0, familiar: 0, total: words.length };
        words.forEach(w => {
            stats[w.status]++;
        });
        return stats;
    };

    return (
        <SRSContext.Provider value={{ words, getStudyQueue, evaluateWord, updateAnnotation, markAsKnown, getStats, expandVocabulary, ensureWordsExist }}>
            {children}
        </SRSContext.Provider>
    );
};

export const useSRS = () => {
    const context = useContext(SRSContext);
    if (context === undefined) {
        throw new Error('useSRS must be used within an SRSProvider');
    }
    return context;
};
