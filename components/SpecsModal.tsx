"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface SpecsModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const specs = [
    { label: "Driver Unit", value: "30mm, Dynamic dome type" },
    { label: "Frequency Response", value: "4 Hz - 40,000 Hz" },
    { label: "Inputs", value: "Stereo Mini Jack, USB-C" },
    { label: "Bluetooth", value: "Version 5.4, Class 1" },
    { label: "Battery Life", value: "Max. 30 hours (NC ON)" },
    { label: "Charging Time", value: "Approx. 3.5 hrs" },
    { label: "Profile", value: "A2DP, AVRCP, HFP, HSP" },
    { label: "Format(s)", value: "SBC, AAC, LDAC" },
];

export default function SpecsModal({ isOpen, onClose }: SpecsModalProps) {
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
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, y: 100 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 100 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-x-4 bottom-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-[#0A0A0C] border border-white/10 rounded-3xl z-[70] overflow-hidden shadow-2xl shadow-blue-900/10"
                    >
                        <div className="p-8">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-white tracking-tight">Technical Specifications</h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors text-white/60 hover:text-white"
                                >
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M18 6L6 18M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-12">
                                {specs.map((spec) => (
                                    <div key={spec.label} className="border-b border-white/5 pb-2">
                                        <dt className="text-xs uppercase tracking-wider text-white/40 mb-1">{spec.label}</dt>
                                        <dd className="text-base font-medium text-white/90">{spec.value}</dd>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 pt-6 border-t border-white/5 flex flex-col md:flex-row gap-4 items-center justify-between">
                                <p className="text-xs text-white/30 hidden md:block">
                                    *Specifications are subject to change without notice.
                                </p>
                                <button
                                    onClick={onClose}
                                    className="w-full md:w-auto px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
