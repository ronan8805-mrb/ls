"use client";

import { useStore } from "@/context/StoreContext";
import ProductGallery from "@/features/product/ProductGallery";
import ProductInfo from "@/features/product/ProductInfo";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { Product } from "@/lib/data";

export default function ProductPage({ params }: { params: { id: string } }) {
    const { products } = useStore();
    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (products.length > 0) {
            const found = products.find((p) => p.id === params.id);
            setProduct(found || null);
            setIsLoading(false);
        }
    }, [products, params.id]);

    if (isLoading) return <div className="min-h-screen pt-24 text-center">Loading...</div>;

    if (!product) {
        return <div className="min-h-screen pt-24 text-center">Product not found. <Link href="/shop" className="underline">Back to Shop</Link></div>;
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <Link href="/shop" className="inline-flex items-center text-white/50 hover:text-luxe-gold transition-colors mb-8 text-sm uppercase tracking-widest">
                <ChevronLeft size={16} className="mr-1" /> Back to Shop
            </Link>

            <div className="flex flex-col lg:flex-row gap-16">
                <ProductGallery image={product.image} name={product.name} />
                <ProductInfo product={product} />
            </div>
        </div>
    );
}
