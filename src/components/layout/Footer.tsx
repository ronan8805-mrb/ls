import Link from "next/link";
import Image from "next/image";
import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-luxe-black border-t border-white/5 pt-20 pb-10 relative overflow-hidden">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[1px] bg-gradient-to-r from-transparent via-luxe-gold/30 to-transparent" />

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <div className="relative h-16 w-64">
                            <Image
                                src="/logo.png"
                                alt="Limitless Sourcing"
                                fill
                                className="object-contain object-left"
                            />
                        </div>
                        <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                            Your personal gateway to authentic luxury worldwide. We source the impossible from Dublin to Dubai.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg text-white mb-6">Shop</h4>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li><Link href="/shop" className="hover:text-luxe-gold transition-colors">New Arrivals</Link></li>
                            <li><Link href="/shop?category=bags" className="hover:text-luxe-gold transition-colors">Bags</Link></li>
                            <li><Link href="/shop?category=watches" className="hover:text-luxe-gold transition-colors">Watches</Link></li>
                            <li><Link href="/shop?category=apparel" className="hover:text-luxe-gold transition-colors">Apparel</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg text-white mb-6">Support</h4>
                        <ul className="space-y-4 text-sm text-white/60">
                            <li><Link href="/personal-shopper" className="hover:text-luxe-gold transition-colors">Personal Shopping</Link></li>
                            <li><Link href="/shipping" className="hover:text-luxe-gold transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="/about" className="hover:text-luxe-gold transition-colors">Authenticity Guarantee</Link></li>
                            <li><Link href="/contact" className="hover:text-luxe-gold transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif text-lg text-white mb-6">Connect</h4>
                        <div className="flex space-x-4 mb-6">
                            <a href="https://instagram.com/limitless.sourcing" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-luxe-gold hover:border-luxe-gold hover:text-black transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="mailto:info@limitlesssourcing.com" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-luxe-gold hover:border-luxe-gold hover:text-black transition-all">
                                <Mail size={18} />
                            </a>
                        </div>
                        <p className="text-xs text-white/40">Powered by GOOD FRIDAY</p>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
                    <p>&copy; {new Date().getFullYear()} Limitless Sourcing. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                        <Link href="/login" className="text-white/30 hover:text-luxe-gold transition-colors">Admin Access</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
