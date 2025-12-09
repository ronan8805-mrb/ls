"use client";

import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
    variant?: "primary" | "secondary" | "outline";
    children: React.ReactNode;
}

export default function Button({ className, variant = "primary", children, ...props }: ButtonProps) {
    const baseStyles = "relative px-8 py-3 text-sm uppercase tracking-[0.2em] font-medium transition-all duration-300 overflow-hidden group";

    const variants = {
        primary: "bg-luxe-gold text-black hover:bg-white",
        secondary: "bg-white text-black hover:bg-luxe-gold",
        outline: "border border-white/20 text-white hover:border-luxe-gold hover:text-luxe-gold"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            <span className="relative z-10">{children}</span>
            {variant !== "outline" && (
                <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            )}
        </motion.button>
    );
}
