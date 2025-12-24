'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Float, OrbitControls } from '@react-three/drei';
import Lectern from '../3d/Lectern';

const faqs = [
    { q: "Is this event online?", a: "Yes. The server IP will be whitelisted." },
    { q: "Team size?", a: "1-4 players per party." },
    { q: "Allowed Mods?", a: "Only Fabric optimization mods. No cheats." },
    { q: "Prize Distribution?", a: "PayPal or Crypto. Paid within 7 days." },
];

export default function FAQ() {
    return (
        <section id="faq" className="py-20 bg-transparent min-h-screen flex flex-col md:flex-row items-center justify-center relative overflow-hidden">

            {/* Left Side (or Top on mobile): 3D Lectern */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-screen pointer-events-auto z-10">
                <Canvas camera={{ position: [3, 2, 4], fov: 40 }}>
                    <ambientLight intensity={0.5} />
                    <spotLight position={[5, 10, 5]} intensity={2} />
                    <Suspense fallback={null}>
                        <Float speed={2} rotationIntensity={0.1} floatIntensity={0.2}>
                            <Lectern scale={1.5} />
                        </Float>
                        <Environment preset="night" />
                    </Suspense>
                    <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.5} />
                </Canvas>
                <div className="text-center text-stone-dark text-sm -mt-10 mb-10">
                    (Click the Book to Flip Page)
                </div>
            </div>

            {/* Right Side: Questions List */}
            <div className="w-full md:w-1/2 px-4 md:pr-20 z-10 mb-20 md:mb-0">
                <h2 className="text-5xl text-stone-gray mb-10 font-vt323 border-b-4 border-stone-dark inline-block">The Rulebook</h2>

                <div className="space-y-6">
                    {faqs.map((f, i) => (
                        <div key={i} className="group">
                            <h3 className="text-2xl text-[#e0cbad] mb-1 cursor-pointer hover:text-xp transition-colors">
                                {i + 1}. {f.q}
                            </h3>
                            <p className="text-[#8b8b8b] text-xl pl-6 border-l-2 border-[#333]">
                                {f.a}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-crying-purple/10 rounded-full blur-[100px]" />
        </section>
    );
}
