'use client';

import React from 'react';

interface ItemFrameProps {
    children: React.ReactNode;
    className?: string;
    label?: string;
}

export default function ItemFrame({ children, className = '', label }: ItemFrameProps) {
    return (
        <div className={`relative flex flex-col items-center ${className}`}>
            {/* Frame CSS Construction */}
            <div className="w-32 h-32 relative bg-[#5e381b] shadow-2xl">
                {/* Outer Border (Wood) */}
                <div className="absolute inset-0 border-4 border-[#3d2411]" />

                {/* Inner Background (Leather/Backing) */}
                <div className="absolute inset-2 bg-[#422410] flex items-center justify-center shadow-[inset_0_0_15px_rgba(0,0,0,0.8)]">
                    {/* Item Slot */}
                    {children}
                </div>
            </div>

            {/* Label Tag (Name Tag style) */}
            {label && (
                <div className="mt-3 bg-black/70 text-[#e6c99c] px-2 py-1 text-sm border border-white/20 font-vt323 backdrop-blur-sm">
                    {label}
                </div>
            )}
        </div>
    );
}
