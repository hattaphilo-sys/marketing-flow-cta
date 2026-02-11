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
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "w-full text-left py-4 px-6 rounded-xl transition-all shadow-sm border-2",
        "bg-white dark:bg-zinc-800 border-gray-100 dark:border-zinc-700",
        "hover:border-blue-500/50 hover:shadow-md dark:hover:border-blue-400/50",
        "active:bg-gray-50 dark:active:bg-zinc-700",
        disabled && "opacity-50 cursor-not-allowed grayscale"
      )}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="font-semibold text-lg text-gray-800 dark:text-gray-100">
        {label}
      </span>
    </motion.button>
  );
}
