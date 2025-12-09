"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { PRODUCTS as INITIAL_PRODUCTS, Product } from "@/lib/data";

export interface Order {
    id: string;
    userId: string;
    items: { product: Product; quantity: number }[];
    total: number;
    status: "pending" | "shipped" | "delivered";
    date: string;
}

interface StoreContextType {
    products: Product[];
    orders: Order[];
    addProduct: (product: Omit<Product, "id">) => void;
    updateProduct: (id: string, updates: Partial<Product>) => void;
    deleteProduct: (id: string) => void;
    addOrder: (order: Omit<Order, "id" | "date">) => void;
    updateOrderStatus: (id: string, status: Order["status"]) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: ReactNode }) {
    const [products, setProducts] = useState<Product[]>([]);
    const [orders, setOrders] = useState<Order[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        // Load from local storage or use initial data
        const storedProducts = localStorage.getItem("limitless_products");
        const storedOrders = localStorage.getItem("limitless_orders");

        if (storedProducts) {
            setProducts(JSON.parse(storedProducts));
        } else {
            setProducts(INITIAL_PRODUCTS);
            localStorage.setItem("limitless_products", JSON.stringify(INITIAL_PRODUCTS));
        }

        if (storedOrders) {
            setOrders(JSON.parse(storedOrders));
        }
        setIsInitialized(true);
    }, []);

    // Save changes to local storage
    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("limitless_products", JSON.stringify(products));
        }
    }, [products, isInitialized]);

    useEffect(() => {
        if (isInitialized) {
            localStorage.setItem("limitless_orders", JSON.stringify(orders));
        }
    }, [orders, isInitialized]);

    const addProduct = (productData: Omit<Product, "id">) => {
        const newProduct = { ...productData, id: Date.now().toString() };
        setProducts(prev => [newProduct, ...prev]);
    };

    const updateProduct = (id: string, updates: Partial<Product>) => {
        setProducts(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
    };

    const deleteProduct = (id: string) => {
        setProducts(prev => prev.filter(p => p.id !== id));
    };

    const addOrder = (orderData: Omit<Order, "id" | "date">) => {
        const newOrder: Order = {
            ...orderData,
            id: "ORD-" + Date.now().toString().slice(-6),
            date: new Date().toISOString()
        };
        setOrders(prev => [newOrder, ...prev]);
    };

    const updateOrderStatus = (id: string, status: Order["status"]) => {
        setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    };

    return (
        <StoreContext.Provider value={{ products, orders, addProduct, updateProduct, deleteProduct, addOrder, updateOrderStatus }}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error("useStore must be used within a StoreProvider");
    }
    return context;
}
