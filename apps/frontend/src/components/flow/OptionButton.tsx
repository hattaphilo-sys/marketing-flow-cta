"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OptionButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

export default function OptionButton({ label, onClick, disabled }: OptionButtonProps) {
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ 
        opacity: 1, 
        y: 0,
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
      }}
      transition={{ duration: 0.3 }}
      className={cn(
        "w-full text-left py-4 px-6 rounded-xl transition-all border-2 relative overflow-hidden",
        "bg-white dark:bg-zinc-800 border-gray-100 dark:border-zinc-700",
        "active:bg-gray-50 dark:active:bg-zinc-700 active:border-blue-400 dark:active:border-blue-500",
        "focus:outline-none focus:ring-2 focus:ring-blue-500/20",
        disabled && "opacity-50 cursor-not-allowed grayscale"
      )}
      onClick={onClick}
      disabled={disabled}
    >
      {/* Pulse Effect Layer */}
      <motion.div 
        className="absolute inset-0 bg-blue-500/5 dark:bg-blue-400/10 pointer-events-none"
        animate={{ opacity: [0, 0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <span className="font-semibold text-lg text-gray-800 dark:text-gray-100 relative z-10">
        {label}
      </span>
    </motion.button>
  );
}
