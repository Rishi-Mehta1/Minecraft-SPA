'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useScroll } from 'framer-motion';

interface ThemeContextType {
    scrollProgress: number;
    currentLevel: number;
    isDark: boolean;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isDark, setIsDark] = useState(true);
    const { scrollYProgress } = useScroll();

    useEffect(() => {
        const unsubscribe = scrollYProgress.on('change', (latest) => {
            setScrollProgress(latest);
        });
        return () => unsubscribe();
    }, [scrollYProgress]);

    const currentLevel = Math.floor(scrollProgress * 100) + 1; // Level 1 to 101 effectively

    const toggleTheme = () => setIsDark(!isDark);

    return (
        <ThemeContext.Provider value={{ scrollProgress, currentLevel, isDark, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
}
