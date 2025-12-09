"use client";

export default function AntigravityWrapper({ children }: { children: React.ReactNode }) {
    return (
        <div className="relative min-h-screen w-full bg-black">
            {/* 
          Antigravity effects removed per user request. 
          Keeping file as a wrapper for global potential background needs.
      */}
            {children}
        </div>
    );
}
