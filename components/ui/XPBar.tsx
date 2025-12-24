'use client';

import React from 'react';
import { useTheme } from '@/context/ThemeContext';
import { motion } from 'framer-motion';

export default function XPBar() {
    const { scrollProgress, currentLevel } = useTheme();

    return (
        <div className="fixed bottom-16 left-1/2 -translate-x-1/2 w-[600px] max-w-[90vw] z-50 pointer-events-none">
            {/* Experience Bar Background */}
            <div className="h-2 w-full bg-[#1da000]/20 border border-black relative">
                {/* Progress */}
                <motion.div
                    className="h-full bg-[#7CFC00] shadow-[0_0_10px_#7CFC00]"
                    style={{ width: `${(scrollProgress * 100) % 100}%` }}
                />
            </div>

            {/* Level Indicator */}
            <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[#7CFC00] font-vt323 text-xl drop-shadow-[0_2px_0_rgba(0,0,0,0.8)]">
                {currentLevel}
            </div>
        </div>
    );
}
