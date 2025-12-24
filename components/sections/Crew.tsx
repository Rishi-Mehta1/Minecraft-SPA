'use client';

import { motion } from 'framer-motion';
import MineableBlock from '../ui/MineableBlock';

const crew = [
    { name: "NotchClone", role: "Architect", color: "#eebb88", glow: false },
    { name: "Jeb_", role: "Redstone Eng", color: "#cc8855", glow: false },
    { name: "Herobrine", role: "Chaos Manager", color: "#ffffff", glow: true },
];

export default function Crew() {
    return (
        <section id="crew" className="py-24 px-4 bg-[#0d0d0d]">
            <h2 className="text-5xl text-center text-sculk mb-16">The Builders</h2>

            <div className="flex flex-wrap justify-center gap-12">
                {crew.map((member, idx) => (
                    <motion.div
                        key={idx}
                        className="group relative w-48 h-64 cursor-pointer"
                        whileHover={{ y: -10 }}
                    >
                        <MineableBlock>
                            {/* Silhouette / Body */}
                            <div className="w-full h-full bg-black/50 border-4 border-stone-dark flex items-end justify-center overflow-hidden relative">
                                <div
                                    className="w-32 h-40 transition-colors duration-300"
                                    style={{ backgroundColor: '#2a2a2a' }} // Default
                                >
                                    {/* Head */}
                                    <div
                                        className="absolute top-8 left-1/2 -translate-x-1/2 w-20 h-20 bg-black transition-colors duration-300"
                                        style={{
                                            boxShadow: member.glow ? '0 0 10px white' : 'none',
                                            backgroundColor: '#1a1a1a'
                                        }}
                                    >
                                        {/* Face details appearing on hover (if revealed) */}
                                        <div className="w-full h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="absolute top-1/2 left-2 w-4 h-4 bg-white" />
                                            <div className="absolute top-1/2 right-2 w-4 h-4 bg-white" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Name Tag */}
                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-black/80 px-4 py-1 border border-white/20 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                                <span className="text-white">{member.name}</span>
                                <span className="block text-xs text-stone-gray">{member.role}</span>
                            </div>
                        </MineableBlock>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
