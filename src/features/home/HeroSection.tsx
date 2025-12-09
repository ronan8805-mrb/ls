"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";

const HERO_IMAGES = [
    "/artifacts/hero_collage.png",
    "/artifacts/hero_collage.png",
    "/artifacts/hero_collage.png"
];

export default function HeroSection() {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
            {/* Background Carousel */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={currentImage}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    className="absolute inset-0 z-0"
                >
                    <div className="absolute inset-0 bg-black/60 z-10" /> {/* Overlay */}
                    {/* Using Next.js Image with unoptimized for simple internal serving if needed, 
                or standard optimization. Priority is true. */}
                    <Image
                        src={HERO_IMAGES[currentImage]}
                        alt="Luxury Sourcing"
                        fill
                        className="object-cover"
                        priority
                    />
                </motion.div>
            </AnimatePresence>

            <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
                <motion.h1
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
                    className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-8"
                >
                    The Art of <span className="text-luxe-gold italic">Limitless</span> Sourcing.
                </motion.h1>

                <motion.p
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="text-lg md:text-xl text-white/80 mb-12 max-w-2xl mx-auto font-light tracking-wide"
                >
                    Your personal gateway to authentic luxury, worldwide. From Dublin to Dubai, we source the impossible.
                </motion.p>

                <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="flex flex-col md:flex-row items-center justify-center gap-6"
                >
                    <Button className="bg-luxe-gold text-black w-full md:w-auto">Start Sourcing Request</Button>
                    <Button variant="outline" className="w-full md:w-auto">View Collection</Button>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-xs tracking-widest uppercase z-20"
            >
                Scroll to Explore
            </motion.div>
        </section>
    );
}
