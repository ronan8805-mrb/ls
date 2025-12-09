"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Product } from "@/lib/data";
import { ShieldCheck, Truck, Globe } from "lucide-react";

interface ProductInfoProps {
    product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
    return (
        <div className="w-full lg:w-2/5 space-y-8 sticky top-24 h-fit">
            <div>
                <motion.h2
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-white/50 text-sm uppercase tracking-widest mb-2"
                >
                    {product.brand}
                </motion.h2>
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="font-serif text-3xl md:text-5xl text-white mb-4"
                >
                    {product.name}
                </motion.h1>
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-2xl text-luxe-gold font-serif"
                >
                    €{product.price.toLocaleString()}
                </motion.div>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-8">
                <p className="text-white/70 leading-relaxed font-light">
                    An exceptional piece sourced directly from our exclusive network.
                    This {product.name} represents the pinnacle of {product.brand} craftsmanship.
                    Verified authentic and available for immediate worldwide delivery.
                </p>
                <div className="flex items-center gap-4 text-xs text-white/50 uppercase tracking-widest">
                    <span>Condition: New</span>
                    <span>•</span>
                    <span>Unworn</span>
                    <span>•</span>
                    <span>Original Box</span>
                </div>
            </div>

            <div className="space-y-3 pt-4">
                <Button className="w-full text-center justify-center">Add to Cart</Button>
                <Button variant="outline" className="w-full justify-center">Personal Sourcing Request</Button>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-8 border-t border-white/10">
                <div className="flex items-center gap-3 text-white/60 text-sm">
                    <ShieldCheck className="text-luxe-gold" size={18} />
                    <span>Dual-Authentication Guarantee</span>
                </div>
                <div className="flex items-center gap-3 text-white/60 text-sm">
                    <Globe className="text-luxe-gold" size={18} />
                    <span>Worldwide Express Shipping</span>
                </div>
                <div className="flex items-center gap-3 text-white/60 text-sm">
                    <Truck className="text-luxe-gold" size={18} />
                    <span>Duties & Taxes Included</span>
                </div>
            </div>
        </div>
    );
}
