"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export default function FeaturedGrid() {
    const { products } = useStore();
    // Use first 4 products or less
    const featuredList = products.slice(0, 4);

    return (
        <section className="py-24 bg-luxe-black px-6">
            <div className="container mx-auto">
                <div className="flex items-end justify-between mb-16">
                    <div>
                        <h2 className="font-serif text-3xl md:text-5xl text-white mb-2">Curated Selection</h2>
                        <div className="h-1 w-24 bg-luxe-gold" />
                    </div>
                    <Link href="/shop" className="text-luxe-gold hover:text-white transition-colors text-sm uppercase tracking-widest hidden md:block">
                        View All &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {featuredList.map((product, index) => (
                        <motion.div
                            key={product.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative"
                        >
                            <Link href={`/product/${product.id}`} className="block aspect-[3/4] overflow-hidden bg-white/5 relative mb-4">
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-end justify-between p-6">
                                    <button className="bg-white text-black p-3 rounded-full hover:bg-luxe-gold transition-colors translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 duration-300">
                                        <Plus size={20} />
                                    </button>
                                </div>
                                <div className="w-full h-full relative group-hover:scale-105 transition-transform duration-700">
                                    <Image
                                        src={product.image.startsWith('data:') || product.image.startsWith('/') ? product.image : '/placeholder.jpg'}
                                        alt={product.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </Link>

                            <h3 className="font-serif text-lg text-white group-hover:text-luxe-gold transition-colors">{product.name}</h3>
                            <p className="text-white/60 text-sm mt-1">€{product.price.toLocaleString()}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center md:hidden">
                    <Link href="/shop" className="text-luxe-gold hover:text-white transition-colors text-sm uppercase tracking-widest">
                        View All &rarr;
                    </Link>
                </div>
            </div>
        </section>
    );
}
