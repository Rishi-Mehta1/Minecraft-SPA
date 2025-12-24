'use client';

import { motion } from 'framer-motion';
import { useState, Suspense } from 'react';
import PixelCard from '../ui/PixelCard';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Float } from '@react-three/drei';
import LootChest from '../3d/LootChest';

const prizes = [
    { id: 1, tier: "Diamond", reward: "$5,000", color: "#b9f2ff" },
    { id: 2, tier: "Gold", reward: "$2,500", color: "#fdf55f" },
    { id: 3, tier: "Emerald", reward: "$1,000", color: "#17dd62" },
];

export default function Prizes() {
    return (
        <section id="prizes" className="py-32 px-4 bg-transparent overflow-hidden">
            <h2 className="text-5xl text-center mb-10 text-white font-vt323">Loot Tables</h2>
            <p className="text-center text-stone-gray mb-16 max-w-2xl mx-auto">
                Crack open the chests to reveal the spoils of the Deep Dark.
            </p>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                {prizes.map((prize) => (
                    <PrizeSlot key={prize.id} prize={prize} />
                ))}
            </div>
        </section>
    );
}

function PrizeSlot({ prize }: { prize: any }) {
    const [revealed, setRevealed] = useState(false);

    return (
        <div className="flex flex-col items-center group">
            {/* 3D Chest Container */}
            <div className="h-[250px] w-full relative">
                <Canvas camera={{ position: [0, 2, 5], fov: 45 }}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
                    <Suspense fallback={null}>
                        <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                            <LootChest onClick={() => setRevealed(true)} color={prize.color} />
                        </Float>
                        <Environment preset="city" />
                        <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
                    </Suspense>
                </Canvas>

                {/* Instruction Overlay */}
                {!revealed && (
                    <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-stone-gray pointer-events-none animate-pulse">
                        Click to Open
                    </div>
                )}
            </div>

            {/* Prize Reveal */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: revealed ? 1 : 0, y: revealed ? 0 : 20 }}
                transition={{ duration: 0.5 }}
                className="mt-4 text-center"
            >
                <div
                    className="inline-block px-4 py-1 text-black font-bold text-xl mb-2 rounded border-2 border-black"
                    style={{ backgroundColor: prize.color, boxShadow: `0 0 10px ${prize.color}` }}
                >
                    {prize.tier}
                </div>
                <div className="text-4xl text-white font-bold tracking-widest text-[#7CFC00] drop-shadow-md">
                    {prize.reward}
                </div>
            </motion.div>
        </div>
    );
}
