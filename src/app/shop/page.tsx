"use client";

import { useState } from "react";
import FilterSidebar from "@/features/shop/FilterSidebar";
import ProductGrid from "@/features/shop/ProductGrid";
import { useStore } from "@/context/StoreContext";

export default function ShopPage() {
    const { products } = useStore();
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

    const toggleBrand = (brand: string) => {
        if (selectedBrands.includes(brand)) {
            setSelectedBrands(selectedBrands.filter(b => b !== brand));
        } else {
            setSelectedBrands([...selectedBrands, brand]);
        }
    };

    const toggleCategory = (category: string) => {
        if (selectedCategories.includes(category)) {
            setSelectedCategories(selectedCategories.filter(c => c !== category));
        } else {
            setSelectedCategories([...selectedCategories, category]);
        }
    };

    // Filter Logic
    const filteredProducts = products.filter(product => {
        const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        return matchesBrand && matchesCategory;
    });

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="mb-12 text-center md:text-left">
                <h1 className="font-serif text-4xl md:text-6xl mb-4">The Collection</h1>
                <p className="text-white/60 max-w-xl">
                    Explore our curated selection of verified authentic luxury goods. From vintage trunks to the latest runway pieces.
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-12">
                {/* Mobile Filters Toggle would go here - skipping for MVP, just list */}
                <FilterSidebar
                    selectedBrands={selectedBrands}
                    toggleBrand={toggleBrand}
                    selectedCategories={selectedCategories}
                    toggleCategory={toggleCategory}
                />

                <div className="flex-1">
                    <ProductGrid products={filteredProducts} />
                </div>
            </div>
        </div>
    );
}
