"use client";

import { useEffect, useState } from "react";

export default function RootPage() {
  // This page functions as a fallback or a brief loading state 
  // while middleware handles the redirection.
  const [dots, setDots] = useState(".");

  useEffect(() => {
    const interval = setInterval(() => {
        setDots(prev => prev.length < 3 ? prev + "." : ".");
    }, 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex h-screen items-center justify-center bg-slate-50 dark:bg-zinc-950 text-gray-400 font-mono text-sm">
      Redirectiong{dots}
    </div>
  );
}
