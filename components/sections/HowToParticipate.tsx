'use client';

import { motion } from 'framer-motion';
import { Scroll, Sword, Map, Backpack } from 'lucide-react';
import PixelCard from '../ui/PixelCard';

const steps = [
    {
        id: 1,
        title: "Accept the Call",
        desc: "Register via the portal above.",
        icon: <Scroll className="w-8 h-8 text-xp" />
    },
    {
        id: 2,
        title: "Equip Your Gear",
        desc: "Join the Discord & form a party.",
        icon: <Backpack className="w-8 h-8 text-sculk" />
    },
    {
        id: 3,
        title: "Chart the Course",
        desc: "Receive the quest briefing.",
        icon: <Map className="w-8 h-8 text-yellow-400" />
    },
    {
        id: 4,
        title: "Slay the Code",
        desc: "Submit your project before dawn.",
        icon: <Sword className="w-8 h-8 text-red-500" />
    },
];

export default function HowToParticipate() {
    return (
        <section className="py-20 px-4 bg-[#0a0a0a] relative overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <motion.h2
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-4xl md:text-5xl text-center mb-16 text-xp font-vt323"
                >
                    Quest Log
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.id}
                            initial={{ x: 100, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, type: "spring" }}
                        >
                            <PixelCard className="flex items-center gap-4 bg-[#1a1a1a] border-stone py-4">
                                <div className="bg-[#111] p-2 border-2 border-stone-dark">
                                    {step.icon}
                                </div>
                                <div>
                                    <h4 className="text-[#ffff55] text-xl mb-1">{step.title}</h4>
                                    <p className="text-[#aaaaaa] text-lg">{step.desc}</p>
                                </div>
                            </PixelCard>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
