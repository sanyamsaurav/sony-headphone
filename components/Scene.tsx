"use client";

import React, { useRef, useEffect, useState } from "react";
import { useScroll } from "framer-motion";

const FRAME_COUNT = 240;

export default function Scene() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const { scrollYProgress } = useScroll();
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [loaded, setLoaded] = useState(false);

    // Preload images
    useEffect(() => {
        const loadImages = async () => {
            const imgs: HTMLImageElement[] = [];
            const promises: Promise<void>[] = [];

            for (let i = 1; i <= FRAME_COUNT; i++) {
                const img = new Image();
                const promise = new Promise<void>((resolve) => {
                    img.onload = () => resolve();
                    img.onerror = () => resolve(); // Validate even on error to avoid hanging
                });
                img.src = `/sequence/ezgif-frame-${i.toString().padStart(3, "0")}.jpg`;
                imgs.push(img);
                promises.push(promise);
            }

            await Promise.all(promises);
            setImages(imgs);
            setLoaded(true);
        };

        loadImages();
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !loaded || images.length === 0) return;

        const ctx = canvas.getContext("2d", { alpha: false });
        if (!ctx) return;

        let animationFrameId: number;

        const render = () => {
            const progress = scrollYProgress.get();
            // Map progress 0-1 to frame index 0-239
            const frameIndex = Math.min(
                FRAME_COUNT - 1,
                Math.floor(progress * (FRAME_COUNT - 1))
            );

            const img = images[frameIndex];

            if (img) {
                // Handle High-DPI
                const dpr = window.devicePixelRatio || 1;
                const width = canvas.clientWidth * dpr;
                const height = canvas.clientHeight * dpr;

                if (canvas.width !== width || canvas.height !== height) {
                    canvas.width = width;
                    canvas.height = height;
                }

                ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

                // "Contain" logic
                const canvasAspect = canvas.clientWidth / canvas.clientHeight;
                const imgAspect = img.width / img.height;

                let drawWidth, drawHeight, offsetX, offsetY;

                if (canvasAspect > imgAspect) {
                    // Canvas is wider than image -> fit by height
                    drawHeight = canvas.clientHeight;
                    drawWidth = drawHeight * imgAspect;
                    offsetX = (canvas.clientWidth - drawWidth) / 2;
                    offsetY = 0;
                } else {
                    // Canvas is taller than image -> fit by width
                    drawWidth = canvas.clientWidth;
                    drawHeight = drawWidth / imgAspect;
                    offsetX = 0;
                    offsetY = (canvas.clientHeight - drawHeight) / 2;
                }

                ctx.fillStyle = "#050505";
                ctx.fillRect(0, 0, canvas.clientWidth, canvas.clientHeight);

                // Draw image
                ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
        };
    }, [loaded, images, scrollYProgress]);

    if (!loaded) {
        return (
            <div className="fixed inset-0 z-0 bg-[#050505] flex items-center justify-center text-white/50">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-8 h-8 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    <span className="text-sm font-light tracking-widest uppercase">Loading Experience</span>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-0 bg-[#050505]">
            <canvas ref={canvasRef} className="w-full h-full block" />
        </div>
    );
}
