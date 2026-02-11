"use client";

import { motion } from "framer-motion";
import { User, Bot } from "lucide-react";
import { cn } from "@/lib/utils";

// Types (should be imported from convex/_generated/dataModel in real app or shared types)
type Message = {
  role: string;
  content: string;
};

export default function ChatList({ history }: { history: Message[] }) {
  if (history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-400">
        <p>No messages yet. Start by selecting an option.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 w-full max-w-2xl mx-auto p-4 pb-32">
      {history.map((msg, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className={cn(
            "flex gap-3",
            msg.role === "user" ? "flex-row-reverse" : "flex-row"
          )}
        >
          <div
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
              msg.role === "user" ? "bg-blue-600" : "bg-emerald-600"
            )}
          >
            {msg.role === "user" ? (
              <User className="w-5 h-5 text-white" />
            ) : (
              <Bot className="w-5 h-5 text-white" />
            )}
          </div>
          
          <div
            className={cn(
              "p-4 rounded-2xl max-w-[80%] whitespace-pre-wrap leading-relaxed shadow-sm",
              msg.role === "user"
                ? "bg-blue-600 text-white rounded-tr-sm"
                : "bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-100 rounded-tl-sm border border-gray-100 dark:border-zinc-700"
            )}
          >
            {msg.content}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
