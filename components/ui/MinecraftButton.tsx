'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface MinecraftButtonProps extends HTMLMotionProps<"button"> {
    children: ReactNode;
    variant?: 'primary' | 'wood' | 'stone';
    glint?: boolean;
}

export default function MinecraftButton({
    children,
    className,
    variant = 'stone',
    glint = false,
    ...props
}: MinecraftButtonProps) {
    const baseStyles = "relative px-6 py-3 font-vt323 text-xl uppercase tracking-widest transition-none active:translate-y-[4px] border-b-4 active:border-b-0 border-r-2 active:border-r-0 border-l-2 active:border-l-[4px] border-t-2 active:border-t-[4px] outline-none cursor-pointer";

    const variants = {
        primary: "bg-sculk text-deep-black border-sculk-dim border-b-[#003839] active:bg-[#007a7c]",
        wood: "bg-[#7c5c35] text-[#e0cbad] border-[#5e4425] border-b-[#3d2c18] active:bg-[#6b4f2d]",
        stone: "bg-stone text-deep-black border-stone-dark border-b-[#3d3d3d] active:bg-[#6e6e6e]",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                baseStyles,
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
            {glint && <div className="glint-effect mix-blend-overlay opacity-50 absolute inset-0 pointer-events-none" />}
        </motion.button>
    );
}
