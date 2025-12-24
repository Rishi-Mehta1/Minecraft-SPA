'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import ItemFrame from '../ui/ItemFrame';

const sponsors = [
    { name: "TechCorp", color: "#ff5555" },
    { name: "CloudBase", color: "#5555ff" },
    { name: "PixelArt", color: "#55ff55" },
    { name: "BlockChain", color: "#ffff55" },
    { name: "RedStone", color: "#ff0000" },
    { name: "Lapis", color: "#0000ff" },
    { name: "GoldInc", color: "#ffd700" },
    { name: "IronWorks", color: "#c0c0c0" },
];

export default function Sponsors() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const yBg = useTransform(scrollYProgress, [0, 1], [0, -100]); // Parallax shift

    return (
        <section ref={ref} id="sponsors" className="py-20 relative overflow-hidden bg-transparent">
            {/* Parallax Wall Background */}
            <motion.div
                style={{ y: yBg }}
                className="absolute inset-0 z-0 bg-[#1a1a1a] opacity-30"
            />
            {/* Vignette Overlay */}
            <div className="absolute inset-0 bg-radial-gradient from-transparent to-black pointer-events-none" />

            <div className="relative z-10 max-w-6xl mx-auto px-4">
                <h2 className="text-5xl text-stone-gray text-center mb-16 drop-shadow-[4px_4px_0_black]">The Gallery</h2>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-y-16 gap-x-8">
                    {sponsors.map((sponsor, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <ItemFrame label={sponsor.name}>
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                                    className="w-16 h-16"
                                    style={{ backgroundColor: sponsor.color }}
                                >
                                    {/* Placeholder for Logo */}
                                    <div className="w-full h-full border-4 border-white/20 grid place-items-center text-black font-bold text-xs opacity-50">
                                        LOGO
                                    </div>
                                </motion.div>
                            </ItemFrame>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// Add bg-radial-gradient utility if needed or use straight CSS style
// tailwind.config needs to support it or use style prop.
// const gradientStyle = { background: 'radial-gradient(circle, transparent 0%, #050505 100%)' };
