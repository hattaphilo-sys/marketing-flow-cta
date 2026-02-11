"use client";

import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useEffect, useState } from "react";
import ChatList from "@/components/flow/ChatList";
import { Id } from "../../convex/_generated/dataModel";

export default function Home() {
  const [sessionId, setSessionId] = useState<Id<"user_sessions"> | null>(null);
  
  // 1. Get Project Config (Slug is hardcoded to "demo" for now)
  const projectData = useQuery(api.public.getProjectConfig, { slug: "demo" });

  // 2. Start Session (should ideally happen on load or first interaction)
  const startSession = useMutation(api.session.start);

  useEffect(() => {
    if (projectData?.projectId && !sessionId) {
      startSession({
        projectId: projectData.projectId,
        fingerprint: "mock-visitor-id-" + Math.random(), // TODO: use real fingerprint
      }).then((res) => setSessionId(res.sessionId));
    }
  }, [projectData, sessionId, startSession]);

  // 3. Get History
  const history = useQuery(api.chat.getHistory, { sessionId: sessionId ?? undefined }) || [];

  return (
    <main className="flex min-h-screen flex-col bg-slate-50 dark:bg-zinc-950">
      <header className="fixed top-0 w-full z-10 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-gray-200 dark:border-zinc-800 px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-lg">Interactive Marketing Flow (Mock)</h1>
        <div className="text-xs text-gray-500">
          Project: {projectData?.config?.themeColor ?? "Loading..."}
        </div>
      </header>
      
      <div className="flex-1 pt-20">
        <ChatList history={history.map(h => ({ role: h.role as string, content: h.content }))} />
        
        {/* Mock Initial Options */}
        {!history.length && projectData?.initialOptions && (
          <div className="fixed bottom-0 w-full p-6 bg-gradient-to-t from-white via-white to-transparent dark:from-black dark:via-black">
            <div className="max-w-xl mx-auto grid gap-3">
               {projectData.initialOptions.map((opt) => (
                 <button
                   key={opt._id}
                   className="w-full py-4 px-6 bg-white dark:bg-zinc-800 border-2 border-primary/10 rounded-xl shadow-sm hover:shadow-md hover:border-blue-500 transition-all text-left font-semibold text-lg"
                   onClick={() => alert(`Selected: ${opt.label} (Action not linked yet)`)}
                 >
                   {opt.label}
                 </button>
               ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
