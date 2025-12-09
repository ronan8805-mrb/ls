"use client";

import { motion } from "framer-motion";
import { Product } from "@/lib/data";
import { ShoppingBag } from "lucide-react";
import Button from "@/components/ui/Button";
import Image from "next/image";

interface ProductGridProps {
    products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
    if (products.length === 0) {
        return (
            <div className="w-full h-96 flex items-center justify-center text-white/40">
                No products found matching your criteria.
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
                <motion.div
                    key={product.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="group"
                >
                    <div className="relative aspect-[4/5] bg-neutral-900 border border-white/5 overflow-hidden mb-4">
                        {/* Product Image */}
                        {product.image && (
                            <Image
                                src={product.image}
                                alt={product.name}
                                fill
                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        )}

                        {/* Fallback Label if no image (or underneath transparency) */}
                        {!product.image && (
                            <div className="absolute inset-0 flex items-center justify-center text-white/10 font-serif text-3xl group-hover:scale-105 transition-transform duration-700">
                                {product.brand}
                            </div>
                        )}

                        {/* Quick Add Overlay */}
                        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <Button variant="primary" className="w-full text-xs py-3 flex items-center justify-center gap-2">
                                <ShoppingBag size={14} /> Add to Cart
                            </Button>
                        </div>
                    </div>

                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="text-white font-medium group-hover:text-luxe-gold transition-colors">{product.name}</h3>
                            <p className="text-white/50 text-xs uppercase tracking-wider mt-1">{product.category}</p>
                        </div>
                        <span className="text-luxe-gold font-serif">€{product.price.toLocaleString()}</span>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
