"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { Send, User } from "lucide-react";

export default function PersonalShopperPage() {
    const [messages, setMessages] = useState([
        { id: 1, type: "agent", text: "Welcome to Limitless Sourcing. I am your personal sourcing agent. What particular item are you looking for today?" }
    ]);
    const [input, setInput] = useState("");

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), type: "user", text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput("");

        // Simulate response
        setTimeout(() => {
            const agentMsg = { id: Date.now() + 1, type: "agent", text: "Thank you. I will check our global inventory and reach out to our partners in Paris and Dubai. Please allow me a moment to curate some options for you." };
            setMessages(prev => [...prev, agentMsg]);
        }, 1500);
    };

    return (
        <div className="container mx-auto px-6 py-12 h-[80vh] flex flex-col">
            <div className="text-center mb-8">
                <h1 className="font-serif text-3xl md:text-4xl mb-2">Personal Shopper</h1>
                <p className="text-white/60 text-sm">Direct line to our expert sourcing team.</p>
            </div>

            <div className="flex-1 bg-neutral-900/50 border border-white/10 rounded-2xl overflow-hidden flex flex-col max-w-3xl mx-auto w-full backdrop-blur-sm">
                <div className="flex-1 p-6 overflow-y-auto space-y-6 custom-scrollbar">
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                        >
                            <div className={`max-w-[80%] rounded-2xl p-4 ${msg.type === "user" ? "bg-white text-black" : "bg-white/10 text-white"}`}>
                                {msg.type === "agent" && (
                                    <div className="flex items-center gap-2 mb-2 text-xs text-white/50">
                                        <div className="w-4 h-4 rounded-full bg-luxe-gold" /> Limitless Agent
                                    </div>
                                )}
                                <p className="text-sm leading-relaxed">{msg.text}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="p-4 border-t border-white/10 bg-black/40">
                    <div className="flex gap-4">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="I'm looking for..."
                            className="flex-1 bg-transparent border-b border-white/20 focus:border-luxe-gold outline-none px-2 py-3 text-white placeholder:text-white/20"
                            onKeyDown={(e) => e.key === "Enter" && handleSend()}
                        />
                        <button
                            onClick={handleSend}
                            className="bg-luxe-gold text-black w-12 h-12 rounded-full flex items-center justify-center hover:bg-white transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
