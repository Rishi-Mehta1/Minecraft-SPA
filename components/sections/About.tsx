'use client';

import { motion } from 'framer-motion';
import PixelCard from '../ui/PixelCard';
import { useQuest } from '@/context/QuestContext';

export default function About() {
    const { unlockQuint } = useQuest();

    return (
        <section className="min-h-screen py-20 px-4 flex items-center justify-center relative bg-[#080808]">
            <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

                {/* Book/Image Side */}
                <motion.div
                    initial={{ rotateY: -90, opacity: 0 }}
                    whileInView={{ rotateY: 0, opacity: 1 }}
                    onViewportEnter={() => unlockQuint('readAbout')}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 1, type: "spring" }}
                    className="perspective-1000"
                >
                    <PixelCard className="h-[500px] flex items-center justify-center bg-gradient-to-br from-[#2a1711] to-[#1a0f0b] border-[#4a2c21]">
                        <div className="text-center p-8 border-4 border-dashed border-[#5e3a2e] h-[90%] w-[90%] flex flex-col justify-center items-center">
                            <span className="text-6xl mb-4">📖</span>
                            <h3 className="text-3xl text-[#d4b483]">The Chronicles</h3>
                            <p className="mt-4 text-[#a88b5e] font-serif italic">
                                "Long ago, the Ancient Builders ventured too deep..."
                            </p>
                        </div>
                    </PixelCard>
                </motion.div>

                {/* Text/Content Side */}
                <div className="space-y-8">
                    <motion.div
                        initial={{ x: 50, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <h2 className="text-5xl md:text-6xl text-sculk mb-6">Origins</h2>
                        <PixelCard>
                            <p className="text-xl leading-relaxed text-[#cccccc]">
                                The <span className="text-purple-400">Deep Dark</span> is not just a biome; it is a challenge.
                                We are bringing the most intense RPG mechanics to the web.
                                Inspired by the eerie silence of the Warden's domain, this event tests your
                                coding skills through a series of redstone-logic puzzles and creative building challenges.
                            </p>
                            <p className="text-xl leading-relaxed text-[#cccccc] mt-4">
                                Designed for the <span className="text-xp">bravest developers</span>,
                                pixel artists, and storytellers.
                            </p>
                        </PixelCard>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
