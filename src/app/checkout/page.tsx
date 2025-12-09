"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import Button from "@/components/ui/Button";
import { motion } from "framer-motion";
import { Check, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function CheckoutPage() {
    const { cartTotal, clearCart } = useCart();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [country, setCountry] = useState("Ireland");

    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login?redirect=/checkout");
        }
    }, [user, isLoading, router]);

    const handlePayment = () => {
        setIsProcessing(true);
        // Simulate API call
        setTimeout(() => {
            setIsProcessing(false);
            setIsComplete(true);
            clearCart();
        }, 2000);
    };

    if (isLoading || !user) {
        return <div className="min-h-screen flex items-center justify-center text-white/50 animate-pulse">Verifying Membership...</div>;
    }

    if (isComplete) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-luxe-gold rounded-full flex items-center justify-center mx-auto mb-8 text-black"
                >
                    <Check size={48} />
                </motion.div>
                <h1 className="font-serif text-4xl mb-4">Order Confirmed</h1>
                <p className="text-white/60 mb-8 max-w-md mx-auto">
                    Thank you for your purchase. A confirmation email has been sent to you. Your dedicated sourcing agent will be in touch shortly.
                </p>
                <Button variant="outline" onClick={() => window.location.href = '/'}>Return Home</Button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="max-w-2xl mx-auto">
                <h1 className="font-serif text-3xl mb-8">Checkout</h1>

                {/* Shipping Section */}
                <section className="mb-12">
                    <h3 className="text-sm uppercase tracking-widest text-white/50 mb-4">Shipping Destination</h3>
                    <select
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        className="w-full bg-neutral-900 border border-white/20 p-4 text-white focus:border-luxe-gold outline-none"
                    >
                        <option value="Ireland">Ireland</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United States">United States</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Australia">Australia</option>
                        <option value="France">France</option>
                    </select>
                    <p className="text-xs text-white/40 mt-2">
                        We ship worldwide from Dublin, Ireland. Duties and taxes are calculated based on destination.
                    </p>
                </section>

                {/* Payment Section - Revolut Mock */}
                <section className="bg-white rounded-xl p-8 text-black mb-8 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-8">
                        <h3 className="font-bold text-xl">Pay with Revolut</h3>
                        <div className="text-sm font-bold bg-black text-white px-2 py-1 rounded">Revolut Pay</div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-4 border-b border-gray-200">
                            <span className="text-gray-600">Total to pay</span>
                            <span className="font-bold text-xl">€{cartTotal.toLocaleString()}</span>
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className="w-full bg-black text-white py-4 rounded-lg font-bold text-lg hover:bg-gray-800 transition-colors relative overflow-hidden"
                        >
                            {isProcessing ? "Processing..." : "Pay Now"}
                        </button>

                        <div className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center gap-2">
                            <ShieldCheck size={12} />
                            Secure payment processed by Revolut
                        </div>
                    </div>
                </section>

                <div className="flex justify-center gap-4 text-white/20">
                    {/* Mock Icons for cards/crypto */}
                    <div className="h-8 w-12 bg-white/10 rounded" />
                    <div className="h-8 w-12 bg-white/10 rounded" />
                    <div className="h-8 w-12 bg-white/10 rounded" />
                </div>
            </div>
        </div>
    );
}
