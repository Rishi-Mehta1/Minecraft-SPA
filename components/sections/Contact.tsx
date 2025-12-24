'use client';

import { motion } from 'framer-motion';
import MinecraftButton from '../ui/MinecraftButton';

export default function Contact() {
    return (
        <section className="py-24 px-4 bg-[#1e1e1e] flex flex-col items-center">
            <div className="max-w-3xl w-full bg-[#c67c53] p-1 border-4 border-[#8f563b] shadow-2xl">
                {/* Command Block UI Header */}
                <div className="bg-[#c6c6c6] text-[#3f3f3f] px-4 py-2 font-bold flex justify-between items-center border-b-2 border-[#8f563b]">
                    <span>Command Block</span>
                    <span>X</span>
                </div>

                <div className="bg-[#c6c6c6] p-6 space-y-6">
                    <div>
                        <label className="block text-[#3f3f3f] mb-1">Console Command</label>
                        <input
                            type="text"
                            placeholder="/msg @admin [Your Email]"
                            className="w-full bg-black border-2 border-[#a0a0a0] p-3 text-white font-mono text-lg focus:outline-none focus:border-white"
                        />
                    </div>

                    <div>
                        <label className="block text-[#3f3f3f] mb-1">NBT Data (Message)</label>
                        <textarea
                            rows={4}
                            placeholder='{ "message": "I want to join..." }'
                            className="w-full bg-black border-2 border-[#a0a0a0] p-3 text-white font-mono text-lg resize-none focus:outline-none focus:border-white"
                        />
                    </div>

                    <div className="flex justify-between items-center pt-4">
                        <div className="flex gap-4">
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-8 bg-stone-dark border-2 border-black rounded-sm mb-1" />
                                <span className="text-xs text-[#3f3f3f]">Impulse</span>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-8 bg-stone-dark border-2 border-black rounded-sm mb-1" />
                                <span className="text-xs text-[#3f3f3f]">Unconditional</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <MinecraftButton className="text-base px-6 py-2">Cancel</MinecraftButton>
                            <MinecraftButton variant="primary" className="text-base px-6 py-2">Done</MinecraftButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
