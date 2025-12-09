"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ProductGalleryProps {
    image: string;
    name: string;
}

export default function ProductGallery({ image, name }: ProductGalleryProps) {
    return (
        <div className="w-full lg:w-3/5 space-y-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="aspect-square bg-neutral-900 relative overflow-hidden border border-white/5"
            >
                {image ? (
                    <Image src={image} alt={name} fill className="object-cover" />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-white/10 font-serif text-5xl">
                        {name.split(" ")[0]}
                    </div>
                )}
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="aspect-square bg-white/5 cursor-pointer hover:bg-white/10 transition-colors border border-white/5" />
                ))}
            </div>
        </div>
    );
}
