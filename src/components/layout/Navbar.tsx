"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { items } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Shop", href: "/shop" },
        { name: "Personal Shopper", href: "/personal-shopper" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
                    scrolled ? "bg-luxe-black/80 backdrop-blur-md border-white/5 py-4" : "bg-transparent py-6"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="relative h-12 w-48 transition-opacity hover:opacity-80">
                        <Image
                            src="/logo.png"
                            alt="Limitless Sourcing"
                            fill
                            className="object-contain object-left"
                            priority
                        />
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm uppercase tracking-widest text-white/80 hover:text-luxe-gold transition-colors font-medium"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Actions */}
                    <div className="flex items-center space-x-6">
                        <button aria-label="Search" className="text-white hover:text-luxe-gold transition-colors">
                            <Search size={20} className="stroke-[1.5]" />
                        </button>

                        <Link href="/cart" className="relative text-white hover:text-luxe-gold transition-colors">
                            <ShoppingBag size={20} className="stroke-[1.5]" />
                            {items.length > 0 && (
                                <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-luxe-gold text-[8px] font-bold text-black">
                                    {items.length}
                                </span>
                            )}
                        </Link>

                        <Link href="/account" className="text-white hover:text-luxe-gold transition-colors">
                            <User size={20} className="stroke-[1.5]" />
                        </Link>

                        <button
                            className="md:hidden text-white hover:text-luxe-gold transition-colors"
                            onClick={() => setMobileMenuOpen(true)}
                        >
                            <Menu size={24} className="stroke-[1.5]" />
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: "100%" }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: "100%" }}
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="fixed inset-0 z-[60] bg-luxe-black flex flex-col items-center justify-center space-y-8"
                    >
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute top-6 right-6 text-white/50 hover:text-white"
                        >
                            Close
                        </button>
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="font-serif text-3xl text-white hover:text-luxe-gold transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
