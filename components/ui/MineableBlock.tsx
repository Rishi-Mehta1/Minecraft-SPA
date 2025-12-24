'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuest } from '@/context/QuestContext';

// Simple particle effect hook or just inline logic for now.
// We'll invoke the Quest unlock when fully mined.

export default function MineableBlock({ children, revealThreshold = 0.8 }: { children: React.ReactNode, revealThreshold?: number }) {
    const [blocks, setBlocks] = useState(Array.from({ length: 9 }).map((_, i) => ({ id: i, visible: true })));
    const { unlockQuint } = useQuest();

    const handleMine = (id: number) => {
        setBlocks(prev => {
            const newBlocks = prev.map(b => b.id === id ? { ...b, visible: false } : b);

            // Check progress
            const remaining = newBlocks.filter(b => b.visible).length;
            const total = newBlocks.length;
            if (1 - (remaining / total) >= revealThreshold) {
                // Determine if we should clear all remaining for UX
            }
            if (remaining === 0) {
                unlockQuint('minedBlock');
            }

            return newBlocks;
        });
    };

    const isFullyRevealed = blocks.every(b => !b.visible);

    return (
        <div className="relative group">
            {/* Content behind */}
            <div className={`transition-all duration-500 ${isFullyRevealed ? 'filter-none' : 'filter blur-sm grayscale opacity-50'}`}>
                {children}
            </div>

            {/* Mining Overlay */}
            {!isFullyRevealed && (
                <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0.5 z-10">
                    {blocks.map((block) => (
                        <AnimatePresence key={block.id}>
                            {block.visible && (
                                <motion.div
                                    initial={{ scale: 1, opacity: 1 }}
                                    exit={{ scale: 0, opacity: 0, rotate: Math.random() * 90 - 45 }}
                                    onClick={() => handleMine(block.id)}
                                    className="bg-stone-dark border-2 border-stone-gray cursor-crosshair hover:bg-[#666] transition-colors relative"
                                >
                                    {/* Ore Texture Simulation */}
                                    {block.id % 2 === 0 && <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-black/30" />}
                                    {block.id % 3 === 0 && <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-white/10" />}
                                </motion.div>
                            )}
                        </AnimatePresence>
                    ))}
                </div>
            )}
        </div>
    );
}
