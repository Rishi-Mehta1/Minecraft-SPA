'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useRef, useEffect } from 'react';
import VoxelContainer from '../ui/VoxelContainer';
import { useQuest } from '@/context/QuestContext';

const rounds = [
    { title: "Round 1: The Descent", desc: "Speedrun Parkour - Fall without dying.", color: "#8b8b8b" },
    { title: "Round 2: The Mines", desc: "Puzzle Solving - Redstone logic gates.", color: "#6d6d6d" },
    { title: "Round 3: The Deep Dark", desc: "Survival Games - Don't wake the Warden.", color: "#3a3a3a" },
    { title: "Round 4: The Warden", desc: "Boss Rush - Sonic Boom Dodge.", color: "#000000" },
];

export default function Rounds() {
    const containerRef = useRef(null);
    const { unlockQuint } = useQuest();

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

    // Quest Check: If we reach near end of descent
    useEffect(() => {
        const unsubscribe = smoothProgress.on("change", (latest) => {
            if (latest > 0.9) {
                // unlockQuint('reachedBottom'); // Moving this to FAQ/Footer area might be better for "The End?", 
                // but for "Descent" specific achievement we could add one, or use generic logic.
                // Let's stick to user request: "reaches the bottom of 'The Descent'" -> unlock achievement.
                unlockQuint('reachedBottom');
            }
        });
        return () => unsubscribe();
    }, [smoothProgress, unlockQuint]);

    return (
        <section ref={containerRef} id="rounds" className="h-[400vh] relative bg-transparent">
            {/* Sticky Viewport */}
            <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-1000">

                {/* Tunnel / Mineshaft Background Ambience */}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent pointer-events-none z-0" />
                <div className="absolute inset-x-0 top-0 h-1/4 bg-gradient-to-b from-black to-transparent pointer-events-none z-0" />

                <div className="relative z-10 w-full max-w-2xl px-4">
                    {/* Title that fades out */}
                    <motion.h2
                        style={{ opacity: useTransform(smoothProgress, [0, 0.1], [1, 0]) }}
                        className="text-6xl text-center mb-10 text-stone-gray drop-shadow-md absolute top-20 left-0 right-0"
                    >
                        Into the Abyss
                    </motion.h2>

                    {/* Cards Container */}
                    <div className="relative h-[400px] w-full mt-20">
                        {rounds.map((round, index) => {
                            // Calculate timeline for this specific round
                            // We have 4 rounds. 
                            // 0.0 - 0.25 : Round 1 active
                            // 0.25 - 0.50 : Round 2 active
                            // 0.50 - 0.75 : Round 3 active
                            // 0.75 - 1.00 : Round 4 active

                            const step = 0.25;
                            const start = index * step;
                            const end = start + step;

                            // Interaction:
                            // Enters from bottom (Y: 50 -> 0), Fades In
                            // Exits to top/depth (Z: 0 -> -500, Y: 0 -> -200), Fades Out

                            const inputRange = [start - 0.1, start, end - 0.1, end];

                            // Y Position: Starts low, centers, then moves up slightly as it retreats
                            const y = useTransform(smoothProgress, inputRange, [300, 0, 0, -300]);

                            // Z Scale/Depth: Starts normal, stays, then shrinks as it goes "up" the shaft
                            const scale = useTransform(smoothProgress, inputRange, [0.8, 1, 1, 0.5]);

                            // Opacity: Fades in, stays, fades out
                            const opacity = useTransform(smoothProgress, inputRange, [0, 1, 1, 0]);

                            // Blur: Blurry when not active
                            const blurVal = useTransform(smoothProgress, inputRange, [10, 0, 0, 10]);
                            const filter = useTransform(blurVal, (v) => `blur(${v}px)`);

                            // Conditional visibility to remove non-active elements from pointer events if needed
                            // But usually pointer-events-none on parent is handled by CSS if necessary.

                            return (
                                <motion.div
                                    key={index}
                                    style={{ y, scale, opacity, filter, zIndex: 10 - index }}
                                    className="absolute top-0 left-0 right-0 mx-auto transform-style-3d"
                                >
                                    <VoxelContainer variant="dark" className="h-[300px] flex flex-col items-center justify-center p-8 bg-[#151515] border-2 border-stone-dark shadow-2xl">
                                        <div className="absolute -left-10 top-0 bottom-0 w-2 bg-stone-dark/50" /> {/* Decorative rail */}
                                        <div className="absolute -right-10 top-0 bottom-0 w-2 bg-stone-dark/50" /> {/* Decorative rail */}

                                        <h3
                                            className="text-4xl mb-4"
                                            style={{ color: round.color }}
                                        >
                                            {round.title}
                                        </h3>
                                        <p className="text-xl text-stone-gray text-center">{round.desc}</p>
                                    </VoxelContainer>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* The "Ladder" Depth Indicator */}
                <div className="absolute left-10 top-1/2 -translate-y-1/2 w-4 h-[60vh] bg-[#222] border-l-2 border-r-2 border-[#111] opacity-50 flex flex-col items-center gap-4 overflow-hidden">
                    <motion.div
                        className="w-full bg-sculk h-full opacity-20 absolute top-0"
                        style={{ height: useTransform(smoothProgress, [0, 1], ["0%", "100%"]) }}
                    />
                    {Array.from({ length: 20 }).map((_, i) => (
                        <div key={i} className="w-full h-1 bg-[#444]" />
                    ))}
                </div>
            </div>
        </section>
    );
}
