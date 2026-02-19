"use client";

import { motion, AnimatePresence } from "framer-motion";

interface ToastProps {
    message: string;
    isVisible: boolean;
    onClose: () => void;
}

export default function Toast({ message, isVisible, onClose }: ToastProps) {
    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] flex items-center gap-3 px-6 py-3 bg-[#111] border border-white/10 rounded-full shadow-2xl shadow-blue-500/10 backdrop-blur-md"
                >
                    <div className="w-2 h-2 rounded-full bg-[#00D6FF] shadow-[0_0_10px_#00D6FF]" />
                    <span className="text-sm font-medium text-white/90">{message}</span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
