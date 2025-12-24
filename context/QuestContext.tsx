'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface QuestState {
    readAbout: boolean;
    viewedPrizes: boolean;
    reachedBottom: boolean;
    minedBlock: boolean;
}

interface QuestContextType {
    quests: QuestState;
    unlockQuint: (key: keyof QuestState) => void;
    latestUnlock: string | null;
    clearLatestUnlock: () => void;
}

const QuestContext = createContext<QuestContextType | undefined>(undefined);

export function QuestProvider({ children }: { children: React.ReactNode }) {
    const [quests, setQuests] = useState<QuestState>({
        readAbout: false,
        viewedPrizes: false,
        reachedBottom: false,
        minedBlock: false,
    });

    // Track the most recently unlocked achievement for the Toast
    const [latestUnlock, setLatestUnlock] = useState<string | null>(null);

    // Load from local storage on mount
    useEffect(() => {
        const stored = localStorage.getItem('deep-dark-quest');
        if (stored) {
            try {
                setQuests(JSON.parse(stored));
            } catch (e) {
                console.error("Failed to parse quest state", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('deep-dark-quest', JSON.stringify(quests));
    }, [quests]);

    const unlockQuint = (key: keyof QuestState) => {
        if (!quests[key]) {
            setQuests(prev => ({ ...prev, [key]: true }));

            // Map keys to readable titles for the toast
            const titles: Record<keyof QuestState, string> = {
                readAbout: "Research Complete",
                viewedPrizes: "Loot Goblin",
                reachedBottom: "The End?",
                minedBlock: "Fortune III",
            };

            setLatestUnlock(titles[key]);
        }
    };

    const clearLatestUnlock = () => setLatestUnlock(null);

    return (
        <QuestContext.Provider value={{ quests, unlockQuint, latestUnlock, clearLatestUnlock }}>
            {children}
        </QuestContext.Provider>
    );
}

export function useQuest() {
    const context = useContext(QuestContext);
    if (!context) throw new Error('useQuest must be used within QuestProvider');
    return context;
}
