"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";
import { BRANDS, CATEGORIES } from "@/lib/data";

interface FilterSidebarProps {
    selectedBrands: string[];
    toggleBrand: (brand: string) => void;
    selectedCategories: string[];
    toggleCategory: (category: string) => void;
}

export default function FilterSidebar({
    selectedBrands,
    toggleBrand,
    selectedCategories,
    toggleCategory
}: FilterSidebarProps) {

    const FilterSection = ({ title, items, selected, toggle }: { title: string, items: string[], selected: string[], toggle: (val: string) => void }) => {
        const [isOpen, setIsOpen] = useState(true);

        return (
            <div className="mb-8 border-b border-white/10 pb-6">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex items-center justify-between w-full mb-4 group"
                >
                    <h3 className="font-serif text-lg text-white group-hover:text-luxe-gold transition-colors">{title}</h3>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>

                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden space-y-3"
                        >
                            {items.map((item: string) => (
                                <label key={item} className="flex items-center space-x-3 cursor-pointer group">
                                    <div className={`w-4 h-4 border transition-colors flex items-center justify-center ${selected.includes(item) ? "bg-luxe-gold border-luxe-gold" : "border-white/30 group-hover:border-white"}`}>
                                        {selected.includes(item) && <div className="w-2 h-2 bg-black" />}
                                    </div>
                                    <span className={`text-sm transition-colors ${selected.includes(item) ? "text-white" : "text-white/60 group-hover:text-white"}`}>
                                        {item}
                                    </span>
                                    <input
                                        type="checkbox"
                                        checked={selected.includes(item)}
                                        onChange={() => toggle(item)}
                                        className="hidden"
                                    />
                                </label>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        );
    };

    return (
        <aside className="w-full md:w-64 shrink-0 pr-0 md:pr-8">
            <div className="sticky top-24">
                <h2 className="text-xs uppercase tracking-widest text-white/50 mb-6">Filters</h2>
                <FilterSection title="Brands" items={BRANDS} selected={selectedBrands} toggle={toggleBrand} />
                <FilterSection title="Categories" items={CATEGORIES} selected={selectedCategories} toggle={toggleCategory} />
            </div>
        </aside>
    );
}
