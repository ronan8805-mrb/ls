import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AntigravityWrapper from "@/components/layout/AntigravityWrapper";
import { CartProvider } from "@/context/CartContext";
import { AuthProvider } from "@/context/AuthContext";
import { StoreProvider } from "@/context/StoreContext";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
    display: "swap",
});

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Limitless Sourcing | Exclusive Personal Shopping",
    description: "Your personalized gateway to authentic luxury worldwide. Sourcing Hermès, Rolex, and more.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="dark scroll-smooth">
            <body className={cn(
                inter.className,
                playfair.variable,
                "bg-luxe-black text-white min-h-screen relative overflow-x-hidden antialiased"
            )}>
                <AuthProvider>
                    <StoreProvider>
                        <CartProvider>
                            <AntigravityWrapper>
                                <Navbar />
                                <main className="relative z-10 flex flex-col min-h-screen pt-24">
                                    {children}
                                </main>
                                <Footer />
                            </AntigravityWrapper>
                        </CartProvider>
                    </StoreProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
