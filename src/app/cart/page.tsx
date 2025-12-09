"use client";

import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import Image from "next/image";

export default function CartPage() {
    const { items, removeFromCart, cartTotal } = useCart();

    if (items.length === 0) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="font-serif text-3xl mb-6">Your Cart is Empty</h1>
                <Link href="/shop">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <h1 className="font-serif text-4xl mb-12">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-12">
                <div className="flex-1 space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-6 border-b border-white/10 pb-6 items-center">
                            <div className="w-24 h-24 bg-neutral-900 relative">
                                {/* Placeholder */}
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-serif">
                                    {item.brand}
                                </div>
                            </div>
                            <div className="flex-1">
                                <h3 className="font-serif text-lg">{item.name}</h3>
                                <p className="text-sm text-white/50">{item.brand} - {item.category}</p>
                            </div>
                            <div className="text-right">
                                <div className="font-serif text-luxe-gold mb-2">€{item.price.toLocaleString()}</div>
                                <button onClick={() => removeFromCart(item.id)} className="text-white/30 hover:text-white transition-colors">
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="w-full lg:w-96 bg-luxe-black border border-white/10 p-8 h-fit sticky top-24">
                    <h3 className="font-serif text-xl mb-6">Summary</h3>
                    <div className="flex justify-between mb-4 text-sm">
                        <span className="text-white/60">Subtotal</span>
                        <span>€{cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between mb-8 text-sm">
                        <span className="text-white/60">Shipping</span>
                        <span>Calculated at checkout</span>
                    </div>
                    <div className="border-t border-white/10 pt-4 flex justify-between mb-8 font-serif text-lg text-luxe-gold">
                        <span>Total</span>
                        <span>€{cartTotal.toLocaleString()}</span>
                    </div>
                    <Link href="/checkout">
                        <Button className="w-full justify-center">Proceed to Checkout</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
