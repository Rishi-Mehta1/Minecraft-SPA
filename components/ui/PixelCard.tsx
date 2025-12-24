'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface PixelCardProps {
    children: ReactNode;
    className?: string;
    variant?: 'default' | 'solid';
}

export default function PixelCard({ children, className, variant = 'default' }: PixelCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className={cn(
                'pixel-borders p-6 relative z-10',
                variant === 'solid' ? 'bg-obsidian' : 'bg-obsidian/90 backdrop-blur-sm',
                className
            )}
        >
            {children}
        </motion.div>
    );
}
