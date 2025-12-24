'use client';

import React from 'react';

interface VoxelContainerProps {
    children: React.ReactNode;
    className?: string;
    variant?: 'default' | 'dark' | 'glass';
}

export default function VoxelContainer({ children, className = '', variant = 'default' }: VoxelContainerProps) {
    const bgClass = variant === 'dark' ? 'bg-[#0a0a0a]' : variant === 'glass' ? 'bg-black/50 backdrop-blur-sm' : 'bg-[#1a1a1a]';

    return (
        <div className={`relative p-1 ${className}`}>
            {/* Top Border */}
            <div className="absolute top-0 left-1 right-1 h-1 bg-[#595959]" />
            <div className="absolute top-1 left-1 right-1 h-1 bg-[#b3b3b3]" />

            {/* Bottom Border */}
            <div className="absolute bottom-0 left-1 right-1 h-1 bg-[#262626]" />
            <div className="absolute bottom-1 left-1 right-1 h-1 bg-[#595959]" />

            {/* Left Border */}
            <div className="absolute top-1 bottom-1 left-0 w-1 bg-[#595959]" />
            <div className="absolute top-1 bottom-1 left-1 w-1 bg-[#b3b3b3]" />

            {/* Right Border */}
            <div className="absolute top-1 bottom-1 right-0 w-1 bg-[#262626]" />
            <div className="absolute top-1 bottom-1 right-1 w-1 bg-[#595959]" />

            {/* Corner Fixes (Optional for perfect pixel look) */}

            <div className={`relative z-10 p-4 ${bgClass}`}>
                {children}
            </div>
        </div>
    );
}
