"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const { login } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        const success = await login(email, password);
        if (success) {
            // Check if admin to redirect appropriately
            if (email === "admin") {
                router.push("/admin/dashboard");
            } else {
                router.push("/");
            }
        } else {
            setError("Invalid credentials.");
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md bg-white/5 border border-white/10 p-8 md:p-12 backdrop-blur-sm"
            >
                <h1 className="font-serif text-3xl text-center mb-8">Access Account</h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Email</label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-black/50 border border-white/20 p-3 text-white focus:border-luxe-gold outline-none"
                            placeholder="Enter email or 'admin'"
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-white/50 mb-2">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-black/50 border border-white/20 p-3 text-white focus:border-luxe-gold outline-none"
                            placeholder="Enter password"
                        />
                    </div>

                    {error && <p className="text-red-500 text-sm">{error}</p>}

                    <Button className="w-full justify-center">Sign In</Button>
                </form>

                <div className="mt-8 text-center text-sm text-white/40">
                    <p>New to Limitless? <Link href="/register" className="text-luxe-gold hover:text-white transition-colors">Apply for Membership</Link></p>
                </div>
            </motion.div>
        </div>
    );
}
