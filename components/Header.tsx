"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Link from "next/link"; // Use next/link

interface HeaderProps {
    onPreOrder: () => void;
    onOpenSpecs: () => void;
}

import { useLenis } from "lenis/react";

export default function Header({ onPreOrder, onOpenSpecs }: HeaderProps) {
    const { scrollY } = useScroll();
    const [hidden, setHidden] = useState(true);
    const lenis = useLenis();

    useMotionValueEvent(scrollY, "change", (latest) => {
        if (latest > 100) {
            setHidden(false);
        } else {
            setHidden(true);
        }
    });

    const scrollTo = (id: string, offset: number = 0) => {
        // Lenis scrollTo Logic - mapping ID to scroll position based on viewports
        // Since we are using a sticky 400vh container, we need to map IDs to specific % of that height.
        // Hero: 0, Eng: 0.2, NC: 0.45, Sound: 0.7
        // Total height = 400vh (approx 4 * viewportHeight)
        // Actually, lenis might scroll to the element if valid. But our elements are fixed/sticky.
        // So we need to scroll the WINDOW to the correct progress point.
        // Let's rely on mapping:
        // 0-0.15 (0-15% of page) -> Hero
        // 0.15-0.40 -> Eng (Target ~ 25%)
        // 0.40-0.65 -> NC (Target ~ 50%)
        // 0.65-0.85 -> Sound (Target ~ 75%)
        // 0.85-1.0 -> Specs (Target ~ 90%)

        // We can use the window.innerHeight to calculate target scroll position directly
        if (!lenis) return;

        const h = window.innerHeight;
        const totalH = document.body.scrollHeight - h;

        let target = 0;

        switch (id) {
            case 'overview': target = 0; break;
            case 'technology': target = totalH * 0.25; break;
            case 'noise-cancelling': target = totalH * 0.52; break;
            case 'specs': target = totalH * 0.75; break;
        }

        lenis.scrollTo(target, { duration: 1.5 });
    };

    return (
        <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{
                opacity: hidden ? 0 : 1,
                y: hidden ? -20 : 0,
                pointerEvents: hidden ? "none" : "auto"
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed top-0 left-0 w-full h-14 bg-[#050505]/70 backdrop-blur-xl z-50 border-b border-white/5 flex items-center justify-between px-6 md:px-12"
        >
            <div
                className="text-white font-medium tracking-tight text-lg cursor-pointer"
                onClick={() => scrollTo('overview')}
            >
                WH-1000XM6
            </div>

            <nav className="hidden md:flex gap-8 text-sm font-medium text-white/60">
                <button onClick={() => scrollTo('overview')} className="hover:text-white transition-colors">Overview</button>
                <button onClick={() => scrollTo('technology')} className="hover:text-white transition-colors">Technology</button>
                <button onClick={() => scrollTo('noise-cancelling')} className="hover:text-white transition-colors">Noise Cancelling</button>
                <button onClick={() => onOpenSpecs()} className="hover:text-white transition-colors">Specs</button>
            </nav>

            <button
                onClick={onPreOrder}
                className="px-5 py-1.5 bg-gradient-to-r from-[#0050FF] to-[#00D6FF] text-white text-sm font-bold rounded-full hover:opacity-90 transition-opacity shadow-[0_0_15px_rgba(0,80,255,0.3)]"
            >
                Pre-order
            </button>
        </motion.header>
    );
}
