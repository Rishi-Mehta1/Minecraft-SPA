'use client';

import { motion } from 'framer-motion';
import { useQuest } from '@/context/QuestContext';
import { useState } from 'react';

export default function QuestBook() {
    const { quests } = useQuest();
    const [isOpen, setIsOpen] = useState(false);

    // Calculate progress
    const completedCount = Object.values(quests).filter(Boolean).length;
    const total = Object.keys(quests).length;

    return (
        <div className="fixed top-4 right-4 z-50 pointer-events-auto">
            {/* Book Icon */}
            <motion.button
                whileHover={{ scale: 1.1, rotate: -5 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-12 h-12 bg-[#3a2015] border-2 border-[#5e3a2e] flex items-center justify-center shadow-lg relative"
            >
                <span className="text-2xl">📒</span>
                {completedCount > 0 && (
                    <div className="absolute -top-2 -right-2 bg-xp text-black text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center border border-black">
                        {completedCount}
                    </div>
                )}
            </motion.button>

            {/* Dropdown / Tooltip */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    className="absolute top-14 right-0 w-64 bg-[#c6c6c6] border-4 border-[#8b8b8b] p-2 text-black font-vt323 shadow-2xl"
                >
                    <h4 className="text-xl border-b-2 border-[#8b8b8b] mb-2 pb-1">Assignments</h4>
                    <ul className="space-y-2 text-lg">
                        <li className="flex items-center gap-2">
                            <span>{quests.readAbout ? '☑' : '☐'}</span> Research (Read)
                        </li>
                        <li className="flex items-center gap-2">
                            <span>{quests.viewedPrizes ? '☑' : '☐'}</span> Loot Goblin (Prizes)
                        </li>
                        <li className="flex items-center gap-2">
                            <span>{quests.reachedBottom ? '☑' : '☐'}</span> Deep Dive (Descent)
                        </li>
                        <li className="flex items-center gap-2">
                            <span>{quests.minedBlock ? '☑' : '☐'}</span> Miner (Crew)
                        </li>
                    </ul>
                    <div className="mt-4 text-right text-sm text-[#555]">
                        {completedCount}/{total} Completed
                    </div>
                </motion.div>
            )}
        </div>
    );
}
