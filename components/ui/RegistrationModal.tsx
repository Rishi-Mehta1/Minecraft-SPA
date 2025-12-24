'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, UserPlus, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import MinecraftButton from './MinecraftButton';

interface RegistrationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
    const [members, setMembers] = useState(['']);

    const addMember = () => {
        if (members.length < 4) {
            setMembers([...members, '']);
        }
    };

    const updateMember = (index: number, value: string) => {
        const newMembers = [...members];
        newMembers[index] = value;
        setMembers(newMembers);
    };

    const removeMember = (index: number) => {
        if (members.length > 1) {
            const newMembers = members.filter((_, i) => i !== index);
            setMembers(newMembers);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Modal Content - Minecraft GUI Style */}
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                        className="relative w-full max-w-lg bg-[#c6c6c6] border-4 border-black shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-[#8b8b8b] border-b-4 border-[#373737] p-4 flex justify-between items-center">
                            <h2 className="text-[#373737] text-2xl font-bold font-vt323">Team Registration</h2>
                            <button onClick={onClose} className="hover:bg-[#a0a0a0] p-1 rounded">
                                <X className="w-6 h-6 text-[#373737]" />
                            </button>
                        </div>

                        {/* Body */}
                        <div className="p-8 bg-[#c6c6c6] space-y-6">
                            <div>
                                <label className="block text-[#373737] font-vt323 text-xl mb-2">Team Name</label>
                                <div className="bg-black p-1 border-2 border-[#a0a0a0] border-b-white border-r-white">
                                    <input
                                        type="text"
                                        placeholder="e.g. The Creepers"
                                        className="w-full bg-black text-white font-mono p-2 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-2">
                                    <label className="text-[#373737] font-vt323 text-xl">Party Members ({members.length}/4)</label>
                                    {members.length < 4 && (
                                        <button onClick={addMember} className="flex items-center gap-1 text-[#006600] font-bold text-sm hover:underline">
                                            <UserPlus className="w-4 h-4" /> Add Slot
                                        </button>
                                    )}
                                </div>

                                <div className="space-y-3">
                                    {members.map((member, idx) => (
                                        <div key={idx} className="flex gap-2">
                                            <div className="bg-black p-1 border-2 border-[#a0a0a0] border-b-white border-r-white flex-1">
                                                <input
                                                    type="text"
                                                    value={member}
                                                    onChange={(e) => updateMember(idx, e.target.value)}
                                                    placeholder={`Member ${idx + 1} IGN`}
                                                    className="w-full bg-black text-white font-mono p-2 outline-none"
                                                />
                                            </div>
                                            {members.length > 1 && (
                                                <button
                                                    onClick={() => removeMember(idx)}
                                                    className="bg-[#d04040] border-2 border-[#800] text-white px-3 font-bold hover:bg-[#ff5555]"
                                                >
                                                    X
                                                </button>
                                            )}
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[#555] text-xs mt-2 font-mono">* Max 4 players per party.</p>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="bg-[#c6c6c6] p-4 flex justify-end gap-4 border-t-4 border-[#373737]">
                            <MinecraftButton onClick={onClose} className="px-6 py-2 text-sm">
                                Cancel
                            </MinecraftButton>
                            <MinecraftButton variant="primary" className="px-6 py-2 text-sm flex items-center gap-2">
                                <CheckCircle className="w-4 h-4" /> Confirm
                            </MinecraftButton>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
