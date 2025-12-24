'use client';

import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useRef, useState } from 'react';
import MinecraftButton from '../ui/MinecraftButton';
import PixelCard from '../ui/PixelCard';
import RegistrationModal from '../ui/RegistrationModal';

export default function Hero() {
    const ref = useRef(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isPortalActive, setIsPortalActive] = useState(false);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    const handleRegisterClick = () => {
        setIsPortalActive(true);
        // Play sound here if implemented

        // Wait for portal animation to cover screen before showing modal
        setTimeout(() => {
            setIsModalOpen(true);
            // Optional: reset portal active after some time or keep it as background for modal
            setTimeout(() => {
                setIsPortalActive(false);
            }, 1000);
        }, 1500);
    };

    return (
        <section ref={ref} className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden w-full bg-transparent">
            {/* Portal Overlay Effect */}
            <AnimatePresence>
                {isPortalActive && (
                    <motion.div
                        initial={{ scale: 0, rotate: 0, opacity: 0 }}
                        animate={{ scale: [0, 20], rotate: 180, opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "circIn" }}
                        className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
                    >
                        <div className="w-[100vmax] h-[100vmax] bg-[conic-gradient(from_0deg,#2a004f,#5a00a3,#2a004f)] rounded-full blur-xl opacity-90 animate-spin" style={{ animationDuration: '3s' }} />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Background Elements - Parallax Layers */}
            <motion.div style={{ y: y1, opacity }} className="absolute inset-0 pointer-events-none z-0">
                <AnimatePresence>
                    {isPortalActive && (
                        <motion.div
                            initial={{ scale: 0, rotate: 0, opacity: 0 }}
                            animate={{ scale: [0, 20], rotate: 180, opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 1.5, ease: "circIn" }}
                            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
                        >
                            {/* Swirling Portal Texture */}
                            <div className="w-[100vmax] h-[100vmax] bg-[conic-gradient(from_0deg,#2a004f,#5a00a3,#2a004f)] rounded-full blur-xl opacity-90 animate-spin" style={{ animationDuration: '3s' }} />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Background Elements - Parallax Layers */}
                <motion.div style={{ y: y1, opacity }} className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute top-[15%] left-[10%] w-24 h-24 bg-obsidian border-4 border-[#303030] animate-float delay-0 opacity-70" />
                    <div className="absolute top-[60%] right-[15%] w-32 h-32 bg-[#0d0d0d] border-4 border-sculk-dim animate-float delay-1000 opacity-50" />
                    <div className="absolute top-[20%] right-[25%] w-16 h-16 bg-crying-purple/20 border-4 border-crying-purple animate-float delay-500" />
                    {/* Sculk Particles */}
                    <div className="absolute bottom-20 left-20 w-4 h-4 bg-sculk animate-bounce" style={{ animationDuration: '3s' }} />
                    <div className="absolute top-40 right-10 w-3 h-3 bg-xp animate-pulse" />
                </motion.div>
            </motion.div>

            <div className="relative z-10 text-center max-w-4xl px-4 pointer-events-none">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="pointer-events-auto"
                >
                    <h1 className="text-7xl md:text-9xl mb-6 tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-sculk to-sculk-dim drop-shadow-[0_4px_0_rgba(0,0,0,1)]">
                        DEEP DARK
                    </h1>
                    <p className="text-2xl md:text-3xl mb-8 text-[#a0a0a0]">
                        The Ultimate <span className="text-xp">Minecraft RPG</span> Event
                    </p>
                </motion.div>

                <motion.div
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="flex gap-6 justify-center pointer-events-auto"
                >
                    <MinecraftButton
                        variant="primary"
                        glint
                        className="text-2xl px-10 py-5"
                        onClick={handleRegisterClick}
                    >
                        Register Now
                    </MinecraftButton>
                    <MinecraftButton variant="stone" className="text-xl">
                        Watch Trailer
                    </MinecraftButton>
                </motion.div>
            </div>

            <motion.div
                style={{ opacity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-stone-dark animate-bounce z-10 pointer-events-none"
            >
                Scroll to Descend
                <div className="rotate-90 text-2xl mt-2">➜</div>
            </motion.div>

            {/* Modal Portal */}
            <RegistrationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </section>
    );
}
