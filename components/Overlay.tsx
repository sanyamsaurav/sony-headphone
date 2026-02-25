"use client";

import { motion, useScroll, useTransform } from "framer-motion";

interface OverlayProps {
    onOpenSpecs: () => void;
    onPreOrder: () => void;
}

export default function Overlay({ onOpenSpecs, onPreOrder }: OverlayProps) {
    const { scrollYProgress } = useScroll();

    // Opacity transforms for different sections
    // 0-0.15: Hero
    // 0.15-0.40: Engineering
    // 0.40-0.65: Noise Cancelling
    // 0.65-0.85: Sound
    // 0.85-1.0: CTA

    const opacityHero = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
    const yHero = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

    const opacityEng = useTransform(scrollYProgress, [0.15, 0.20, 0.35, 0.40], [0, 1, 1, 0]);
    const xEng = useTransform(scrollYProgress, [0.15, 0.20], [-50, 0]);

    const opacityNC = useTransform(scrollYProgress, [0.40, 0.45, 0.60, 0.65], [0, 1, 1, 0]);
    const xNC = useTransform(scrollYProgress, [0.40, 0.45], [50, 0]);

    const opacitySound = useTransform(scrollYProgress, [0.65, 0.70, 0.80, 0.85], [0, 1, 1, 0]);
    const ySound = useTransform(scrollYProgress, [0.65, 0.70], [50, 0]);

    const opacityCTA = useTransform(scrollYProgress, [0.85, 0.90], [0, 1]);
    const scaleCTA = useTransform(scrollYProgress, [0.85, 0.90], [0.95, 1]);

    return (
        <div className="relative z-10 w-full h-[400vh] pointer-events-none font-sans">
            {/* Hero Section */}
            <motion.div
                id="overview"
                style={{ opacity: opacityHero, y: yHero }}
                className="fixed top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center p-8 active:pointer-events-auto"
            >
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white/90 drop-shadow-2xl mb-4">
                    Sony WH-1000XM6
                </h1>
                <p className="text-2xl md:text-3xl text-white/60 font-medium tracking-tight mb-2">
                    Silence, perfected.
                </p>
                <p className="text-base text-white/40 max-w-lg mt-4">
                    Flagship wireless noise cancelling, re‑engineered for a world that never stops.
                </p>
            </motion.div>

            {/* Engineering Section (Left aligned) */}
            <motion.div
                id="technology"
                style={{ opacity: opacityEng, x: xEng }}
                className="fixed top-0 left-0 w-full h-full flex items-center p-8 md:pl-32"
            >
                <div className="max-w-md text-left bg-black/20 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white/90 tracking-tight">
                        Precision-engineered for silence.
                    </h2>
                    <div className="space-y-4 text-lg text-white/60 leading-relaxed">
                        <p>Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.</p>
                        <p>Every component is tuned for balance, power, and comfort—hour after hour.</p>
                    </div>
                </div>
            </motion.div>

            {/* Noise Cancelling Section (Right aligned) */}
            <motion.div
                id="noise-cancelling"
                style={{ opacity: opacityNC, x: xNC }}
                className="fixed top-0 left-0 w-full h-full flex items-center justify-end p-8 md:pr-32"
            >
                <div className="max-w-md text-right bg-black/20 backdrop-blur-sm p-6 rounded-2xl border border-white/5">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white/90 tracking-tight">
                        Adaptive noise cancelling, redefined.
                    </h2>
                    <ul className="text-lg text-white/60 leading-relaxed space-y-2">
                        <li>Multi-microphone array listens in every direction.</li>
                        <li>Real-time noise analysis adjusts to your environment.</li>
                        <li>Your music stays pure—planes, trains, and crowds fade away.</li>
                    </ul>
                </div>
            </motion.div>

            {/* Sound Section (Center Bottom) */}
            <motion.div
                id="specs"
                style={{ opacity: opacitySound, y: ySound }}
                className="fixed top-0 left-0 w-full h-full flex flex-col items-center justify-end pb-32 p-8"
            >
                <div className="max-w-3xl text-center bg-black/40 backdrop-blur-md p-8 rounded-3xl border border-white/5">
                    <h2 className="text-4xl md:text-6xl font-bold mb-6 text-white/90 tracking-tight">
                        Immersive, lifelike sound.
                    </h2>
                    <p className="text-xl text-white/60 leading-relaxed mb-4">
                        High-performance drivers unlock detail, depth, and texture in every track.
                    </p>
                    <p className="text-base text-white/40">
                        AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
                    </p>
                </div>
            </motion.div>

            {/* CTA Section (Center) */}
            <motion.div
                style={{ opacity: opacityCTA, scale: scaleCTA }}
                className="fixed top-0 left-0 w-full h-full flex flex-col items-center justify-center text-center p-8 pointer-events-auto bg-gradient-to-t from-black/80 via-transparent to-transparent"
            >
                <h2 className="text-5xl md:text-8xl font-bold mb-6 text-white/90 tracking-tighter">
                    Hear everything.<br />
                    <span className="text-white/40">Feel nothing else.</span>
                </h2>
                <p className="text-xl text-white/70 mb-10">
                    WH‑1000XM6. Designed for focus, crafted for comfort.
                </p>
                <div className="flex flex-col md:flex-row gap-6">
                    <button
                        onClick={onPreOrder}
                        className="px-10 py-5 bg-white text-black text-lg font-bold rounded-full hover:scale-105 transition-transform duration-300 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                    >
                        Experience WH‑1000XM6
                    </button>
                    <button
                        onClick={onOpenSpecs}
                        className="px-10 py-5 border border-white/20 text-white text-lg font-semibold rounded-full hover:bg-white/10 transition-colors duration-300 backdrop-blur-sm group"
                    >
                        See full specs <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </button>
                </div>
            </motion.div>
        </div>
    );
}
