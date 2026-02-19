"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

interface PreOrderModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: () => void;
}

export default function PreOrderModal({ isOpen, onClose, onSubmit }: PreOrderModalProps) {
    const [color, setColor] = useState<"black" | "silver">("black");
    const [formData, setFormData] = useState({ name: "", email: "" });

    // Lock body scroll when open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, we would send data to backend here
        onSubmit();
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-x-4 top-[10%] md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md bg-[#0A0A0C] border border-white/10 rounded-3xl z-[70] overflow-hidden shadow-2xl shadow-blue-900/20"
                    >
                        <div className="p-8">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-white tracking-tight">Pre-order WH-1000XM6</h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M18 6L6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Product Selection */}
                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-white/40 mb-3">Select Color</label>
                                    <div className="grid grid-cols-2 gap-4">
                                        <button
                                            type="button"
                                            onClick={() => setColor("black")}
                                            className={`relative h-16 rounded-xl bg-[#111] border transition-all ${color === "black" ? "border-[#00D6FF] ring-1 ring-[#00D6FF]" : "border-white/10 hover:border-white/30"
                                                }`}
                                        >
                                            <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-white">
                                                Matte Black
                                            </span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setColor("silver")}
                                            className={`relative h-16 rounded-xl bg-[#e0e0e0] border transition-all ${color === "silver" ? "border-[#00D6FF] ring-1 ring-[#00D6FF]" : "border-white/10 hover:border-white/30"
                                                }`}
                                        >
                                            <span className="absolute inset-0 flex items-center justify-center text-sm font-medium text-black">
                                                Platinum Silver
                                            </span>
                                        </button>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs uppercase tracking-wider text-white/40 mb-1">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#00D6FF] transition-colors"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs uppercase tracking-wider text-white/40 mb-1">Email Address</label>
                                        <input
                                            required
                                            type="email"
                                            className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#00D6FF] transition-colors"
                                            placeholder="john@example.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <div className="pt-2">
                                    <button
                                        type="submit"
                                        className="w-full py-4 bg-gradient-to-r from-[#0050FF] to-[#00D6FF] text-white font-bold rounded-xl hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(0,80,255,0.4)]"
                                    >
                                        Secure Pre-order
                                    </button>
                                    <p className="text-center text-xs text-white/30 mt-3">
                                        Ships Spring 2026. You won&apos;t be charged yet.
                                    </p>
                                </div>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
