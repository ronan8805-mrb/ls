"use client";

import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { Product } from "@/lib/data";
import Button from "@/components/ui/Button";

interface ProductFormProps {
    initialData?: Product;
    onClose: () => void;
}

export default function ProductForm({ initialData, onClose }: ProductFormProps) {
    const { addProduct, updateProduct } = useStore();

    const [formData, setFormData] = useState({
        name: initialData?.name || "",
        brand: initialData?.brand || "",
        category: initialData?.category || "Bags",
        price: initialData?.price || 0,
        currency: initialData?.currency || "EUR",
        image: initialData?.image || "/placeholder-bag.jpg", // Default placeholder
        available: initialData?.available ?? true,
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value
        }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Simulate image upload by using generic placeholders for now to keep size low
        // In a real app, this would upload to S3. 
        // For this user requirement "upload images", we will pretend by creating a local object URL 
        // or just setting text if they provide a URL.
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            // Since we can't persist Blob URLs across reloads easily without real backend,
            // we'll use a FileReader to convert to Base64 (Data URL) for local storage persistence.
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData(prev => ({ ...prev, image: reader.result as string }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (initialData) {
            updateProduct(initialData.id, formData);
        } else {
            addProduct(formData);
        }
        onClose();
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Product Name</label>
                    <input required name="name" value={formData.name} onChange={handleChange} className="w-full bg-black/50 border border-white/20 p-3 text-white outline-none focus:border-luxe-gold" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Brand</label>
                    <input required name="brand" value={formData.brand} onChange={handleChange} className="w-full bg-black/50 border border-white/20 p-3 text-white outline-none focus:border-luxe-gold" />
                </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Price</label>
                    <input required type="number" name="price" value={formData.price} onChange={handleChange} className="w-full bg-black/50 border border-white/20 p-3 text-white outline-none focus:border-luxe-gold" />
                </div>
                <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50">Category</label>
                    <select name="category" value={formData.category} onChange={handleChange} className="w-full bg-black/50 border border-white/20 p-3 text-white outline-none focus:border-luxe-gold">
                        <option value="Bags">Bags</option>
                        <option value="Watches">Watches</option>
                        <option value="Apparel">Apparel</option>
                        <option value="Accessories">Accessories</option>
                    </select>
                </div>
            </div>

            <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-white/50">Product Image</label>
                <div className="flex gap-4 items-center">
                    <div className="relative w-20 h-20 bg-white/10 border border-white/20 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                    <input type="file" onChange={handleImageUpload} className="text-sm text-white/50 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-white/10 file:text-white hover:file:bg-white/20" />
                </div>
                <p className="text-xs text-white/30">Upload an image or it will use a default.</p>
            </div>

            <div className="pt-6 border-t border-white/10 flex justify-end gap-4">
                <button type="button" onClick={onClose} className="px-6 py-2 text-white/60 hover:text-white">Cancel</button>
                <Button>{initialData ? "Update Product" : "Create Product"}</Button>
            </div>
        </form>
    );
}
