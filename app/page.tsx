"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import Scene from "@/components/Scene";
import Overlay from "@/components/Overlay";
import Header from "@/components/Header";
import SpecsModal from "@/components/SpecsModal";
import Toast from "@/components/Toast";

export default function Home() {
    const [isSpecsOpen, setIsSpecsOpen] = useState(false);
    const [showToast, setShowToast] = useState(false);

    const handlePreOrder = () => {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    return (
        <SmoothScroll>
            <main className="relative min-h-screen bg-[#050505]">
                <Header
                    onOpenSpecs={() => setIsSpecsOpen(true)}
                    onPreOrder={handlePreOrder}
                />
                <Scene />
                <Overlay
                    onOpenSpecs={() => setIsSpecsOpen(true)}
                    onPreOrder={handlePreOrder}
                />

                {/* Spacer to allow scrolling */}
                <div className="h-[400vh]"></div>

                <SpecsModal
                    isOpen={isSpecsOpen}
                    onClose={() => setIsSpecsOpen(false)}
                />

                <Toast
                    message="Added 'Sony WH-1000XM6' to Cart"
                    isVisible={showToast}
                    onClose={() => setShowToast(false)}
                />
            </main>
        </SmoothScroll>
    );
}
