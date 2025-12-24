'use client';

import React from 'react';
import { motion } from 'framer-motion';
import VoxelContainer from './VoxelContainer';

const MENU_ITEMS = [
    { id: 'about', label: 'About', icon: '🧭' },
    { id: 'rounds', label: 'Rounds', icon: '🗺️' },
    { id: 'prizes', label: 'Prizes', icon: '💎' },
    { id: 'sponsors', label: 'Sponsors', icon: '🖼️' },
    { id: 'crew', label: 'Crew', icon: '👥' },
    { id: 'faq', label: 'FAQ', icon: '📖' },
];

export default function Hotbar() {
    const scrollToSection = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="fixed bottom-2 left-1/2 -translate-x-1/2 z-50">
            <div className="flex bg-[#1a1a1a]/80 p-1 border-2 border-[#595959] rounded-sm backdrop-blur-sm">
                {MENU_ITEMS.map((item, index) => (
                    <motion.button
                        key={item.id}
                        whileHover={{ scale: 1.1, translateY: -5 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => scrollToSection(item.id)}
                        className="w-12 h-12 flex items-center justify-center mx-1 bg-[#8b8b8b] border-2 border-[#373737] hover:bg-[#a0a0a0] focus:outline-none focus:ring-2 focus:ring-white/50 relative group"
                    >
                        {/* Item Icon */}
                        <span className="text-2xl filter drop-shadow-md">{item.icon}</span>

                        {/* Tooltip */}
                        <div className="absolute -top-10 left-1/2 -translate-x-1/2 text-white bg-black/80 px-2 py-1 text-sm rounded pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/20">
                            {item.label}
                        </div>
                    </motion.button>
                ))}
            </div>
        </div>
    );
}
