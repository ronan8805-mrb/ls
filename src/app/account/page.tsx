"use client";

import { useAuth } from "@/context/AuthContext";
import { useStore } from "@/context/StoreContext";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Button from "@/components/ui/Button";

export default function AccountPage() {
    const { user, logout, isLoading } = useAuth();
    const { orders } = useStore();
    const router = useRouter();

    // Route protection
    useEffect(() => {
        if (!isLoading && !user) {
            router.push("/login");
        }
    }, [user, isLoading, router]);

    if (!user) return null;

    // Filter orders for this user (in a real app, API would do this)
    // For admin, show all? No, admin has own dashboard. Customer sees own.
    // Since we don't strictly link userId in the simplified checkout yet, 
    // we will just show ALL orders for demo purposes if we are simulating single-user flow,
    // OR we can update checkout to save UserID.
    // Let's assume for this Demo that "limitless_orders" are "my orders".
    const myOrders = orders;

    return (
        <div className="container mx-auto px-6 py-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <h1 className="font-serif text-4xl mb-2">My Account</h1>
                    <p className="text-white/60">Welcome back, {user.name}</p>
                </div>
                <Button onClick={logout} variant="outline">Sign Out</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Profile Details */}
                <div className="space-y-8">
                    <section className="bg-white/5 border border-white/10 p-8 rounded-xl backdrop-blur-sm">
                        <h3 className="font-serif text-xl mb-6">Profile Details</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs uppercase tracking-widest text-white/50 block mb-1">Email</label>
                                <p>{user.email}</p>
                            </div>
                            <div>
                                <label className="text-xs uppercase tracking-widest text-white/50 block mb-1">Membership ID</label>
                                <p className="font-mono text-sm text-white/70">{user.id}</p>
                            </div>
                            <div>
                                <label className="text-xs uppercase tracking-widest text-white/50 block mb-1">Status</label>
                                <span className="inline-block px-2 py-1 bg-luxe-gold/20 text-luxe-gold text-xs rounded mt-1">
                                    {user.role === 'admin' ? 'Administrator' : 'Limitless Member'}
                                </span>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Order History */}
                <div className="lg:col-span-2">
                    <h3 className="font-serif text-2xl mb-6">Order History</h3>

                    <div className="space-y-4">
                        {myOrders.length === 0 ? (
                            <div className="bg-white/5 border border-white/10 p-12 rounded-xl text-center">
                                <p className="text-white/50 mb-4">You haven't placed any orders yet.</p>
                                <Button onClick={() => router.push("/shop")}>Start Sourcing</Button>
                            </div>
                        ) : (
                            myOrders.map((order) => (
                                <div key={order.id} className="bg-white/5 border border-white/10 p-6 rounded-xl hover:border-luxe-gold/50 transition-colors">
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <p className="font-bold text-lg">{order.id}</p>
                                            <p className="text-sm text-white/50">{new Date(order.date).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-luxe-gold">€{order.total.toLocaleString()}</p>
                                            <p className="text-xs mt-1 uppercase tracking-widest">{order.status}</p>
                                        </div>
                                    </div>
                                    <div className="border-t border-white/5 pt-4">
                                        <p className="text-sm text-white/70 mb-2">{order.items.length} Item(s)</p>
                                        <div className="flex gap-2 overflow-x-auto pb-2">
                                            {order.items.map((item, i) => (
                                                <div key={i} className="text-xs bg-white/10 px-2 py-1 rounded whitespace-nowrap">
                                                    {item.product.name}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
