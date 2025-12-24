'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useQuest } from '@/context/QuestContext';
import { useEffect } from 'react';

export default function AdvancementToast() {
    const { latestUnlock, clearLatestUnlock } = useQuest();

    useEffect(() => {
        if (latestUnlock) {
            const timer = setTimeout(() => {
                clearLatestUnlock();
            }, 5000); // Show for 5 seconds
            return () => clearTimeout(timer);
        }
    }, [latestUnlock, clearLatestUnlock]);

    return (
        <AnimatePresence>
            {latestUnlock && (
                <motion.div
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 100, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className="fixed top-20 right-4 z-50 flex items-center gap-4 bg-[#1a1a1a] border-l-4 border-xp p-4 pr-8 shadow-[4px_4px_0_0_#000] max-w-sm"
                >
                    <div className="w-10 h-10 bg-sculk flex items-center justify-center border-2 border-[#1a1a1a]">
                        <span className="text-2xl">★</span>
                    </div>
                    <div>
                        <div className="text-yellow-400 text-xs uppercase tracking-wider font-bold mb-1">Advancement Made!</div>
                        <div className="text-white text-lg font-vt323">{latestUnlock}</div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
