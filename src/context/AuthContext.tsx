"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useRouter } from "next/navigation";

export type UserRole = "admin" | "customer";

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<boolean>;
    register: (name: string, email: string, password: string) => Promise<boolean>;
    logout: () => void;
    isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem("limitless_user");
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const login = async (email: string, pass: string): Promise<boolean> => {
        // Mock Admin Login
        if (email === "admin" && pass === "admin") {
            const adminUser: User = { id: "admin-1", name: "Limitless Admin", email: "admin@limitless.com", role: "admin" };
            setUser(adminUser);
            localStorage.setItem("limitless_user", JSON.stringify(adminUser));
            return true;
        }

        // Mock Customer Login (In reality, would check against stored users)
        // For this demo, we'll allow any email/password length > 3
        if (email.length > 3 && pass.length > 3) {
            const customerUser: User = { id: Date.now().toString(), name: email.split("@")[0], email, role: "customer" };
            setUser(customerUser);
            localStorage.setItem("limitless_user", JSON.stringify(customerUser));
            return true;
        }

        return false;
    };

    const register = async (name: string, email: string, pass: string): Promise<boolean> => {
        // Allow registration simulation
        const newUser: User = { id: Date.now().toString(), name, email, role: "customer" };
        setUser(newUser);
        localStorage.setItem("limitless_user", JSON.stringify(newUser));
        return true;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("limitless_user");
        router.push("/login");
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
