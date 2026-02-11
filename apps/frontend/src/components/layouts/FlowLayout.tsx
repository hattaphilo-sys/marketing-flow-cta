"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FlowLayoutProps {
  children: ReactNode;
  headerContent?: ReactNode;
  footerContent?: ReactNode;
  backgroundContent?: ReactNode;
  className?: string;
}

export default function FlowLayout({ 
  children, 
  headerContent, 
  footerContent,
  backgroundContent,
  className 
}: FlowLayoutProps) {
  return (
    <main className={cn("flex min-h-screen flex-col bg-slate-50 dark:bg-zinc-950 font-sans relative", className)}>
      {/* Background Layer */}
      {backgroundContent}

      {/* Header */}
      <header className="fixed top-0 w-full z-20 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 px-6 py-4 flex justify-between items-center shadow-sm h-16 transition-all">
        {headerContent}
      </header>
      
      {/* Main Content Area */}
      <div className="flex-1 pt-24 pb-48 w-full max-w-2xl mx-auto px-4 z-10 relative">
        {children}
      </div>

      {/* Footer / Action Area */}
      <div className="fixed bottom-0 w-full z-20 bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black pb-8 pt-12 px-4 pointer-events-none">
        <div className="max-w-2xl mx-auto pointer-events-auto">
            {footerContent}
        </div>
      </div>
    </main>
  );
}
