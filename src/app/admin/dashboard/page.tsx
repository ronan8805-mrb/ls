"use client";

import { useState } from "react";
import { useStore } from "@/context/StoreContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import { Plus, Trash2, Edit, Package, ShoppingBag } from "lucide-react";
import Image from "next/image";
import ProductForm from "@/components/admin/ProductForm";
import { Product } from "@/lib/data";

export default function AdminDashboard() {
    const { user } = useAuth();
    const { products, orders, deleteProduct } = useStore();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"products" | "orders">("products");
    const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Simple Admin Protection (AuthContext handles generic login, this is extra)
    if (!user || user.role !== "admin") {
        return <div className="p-12 text-center">Restricted Access. <Button onClick={() => router.push("/login")}>Login</Button></div>;
    }

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setIsFormOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm("Are you sure you want to delete this product?")) {
            deleteProduct(id);
        }
    };

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex justify-between items-center mb-12">
                <h1 className="font-serif text-4xl">Admin Dashboard</h1>
                <div className="flex gap-4">
                    <button
                        onClick={() => setActiveTab("products")}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === "products" ? "bg-luxe-gold text-black" : "bg-white/10"}`}
                    >
                        Products ({products.length})
                    </button>
                    <button
                        onClick={() => setActiveTab("orders")}
                        className={`px-4 py-2 rounded-lg transition-colors ${activeTab === "orders" ? "bg-luxe-gold text-black" : "bg-white/10"}`}
                    >
                        Orders ({orders.length})
                    </button>
                </div>
            </div>

            {activeTab === "products" && (
                <div>
                    <div className="flex justify-end mb-6">
                        <Button onClick={() => { setEditingProduct(undefined); setIsFormOpen(true); }}>
                            <Plus size={18} className="mr-2" /> Add Product
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {products.map((product) => (
                            <div key={product.id} className="bg-white/5 border border-white/10 p-4 rounded-lg flex items-center gap-6">
                                <div className="relative w-16 h-16 bg-white/10 shrink-0">
                                    {/* Using placeholder logic for images to handle data URLs or paths */}
                                    {product.image.startsWith("/") ? (
                                        <Image src={product.image} alt={product.name} fill className="object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-xs text-white/50">Img</div>
                                    )}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-serif text-lg">{product.name}</h3>
                                    <p className="text-sm text-white/50">{product.brand} • {product.category}</p>
                                </div>
                                <div className="text-right mr-4">
                                    <p className="font-bold">€{product.price.toLocaleString()}</p>
                                    <p className="text-xs text-white/50">{product.currency}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button onClick={() => handleEdit(product)} className="p-2 hover:text-luxe-gold transition-colors"><Edit size={18} /></button>
                                    <button onClick={() => handleDelete(product.id)} className="p-2 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {activeTab === "orders" && (
                <div className="space-y-4">
                    {orders.length === 0 ? (
                        <div className="text-center text-white/50 py-12">No orders yet.</div>
                    ) : (
                        orders.map((order) => (
                            <div key={order.id} className="bg-white/5 border border-white/10 p-6 rounded-lg">
                                <div className="flex justify-between mb-4 border-b border-white/5 pb-4">
                                    <div>
                                        <h3 className="font-bold">{order.id}</h3>
                                        <p className="text-sm text-white/50">{new Date(order.date).toLocaleDateString()}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg text-luxe-gold">€{order.total.toLocaleString()}</p>
                                        <span className="text-xs uppercase px-2 py-1 bg-white/10 rounded">{order.status}</span>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="flex justify-between text-sm">
                                            <span>{item.quantity}x {item.product.name}</span>
                                            <span>€{item.product.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            )}

            {/* Product Form Modal */}
            {isFormOpen && (
                <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-6 backdrop-blur-sm">
                    <div className="w-full max-w-2xl bg-[#111] border border-white/10 p-8 rounded-xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="font-serif text-2xl">{editingProduct ? "Edit Product" : "New Product"}</h2>
                            <button onClick={() => setIsFormOpen(false)} className="text-white/50 hover:text-white">Close</button>
                        </div>
                        <ProductForm
                            initialData={editingProduct}
                            onClose={() => setIsFormOpen(false)}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
