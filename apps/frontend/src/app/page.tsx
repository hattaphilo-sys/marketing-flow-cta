"use client";

import { useQuery, useAction, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useEffect, useState, useRef, useMemo } from "react";
import ChatList from "@/components/flow/ChatList";
import OptionButton from "@/components/flow/OptionButton";
import TypingIndicator from "@/components/flow/TypingIndicator";
import { Id } from "../../convex/_generated/dataModel";

type Option = {
  id: string;
  label: string;
  predictedIntent: string; // "score" etc can be handled here if needed
};

export default function Home() {
  const [sessionId, setSessionId] = useState<Id<"user_sessions"> | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  // 1. Get Project Config
  const projectData = useQuery(api.public.getProjectConfig, { slug: "demo" });

  // 2. Start Session
  const startSession = useMutation(api.session.start);
  const submitAction = useAction(api.chat.submitAction);

  useEffect(() => {
    if (projectData?.projectId && !sessionId) {
      // Check localStorage or cookies for existing session? 
      // For now, simple mock fingerprint.
      const fp = "mock-visitor-" + Math.floor(Math.random() * 10000);
      startSession({
        projectId: projectData.projectId,
        fingerprint: fp,
      }).then((res) => setSessionId(res.sessionId));
    }
  }, [projectData, sessionId, startSession]);

  // 3. Get History
  const historyData = useQuery(api.chat.getHistory, { sessionId: sessionId ?? undefined });
  const history = useMemo(() => historyData || [], [historyData]);
  
  // 4. Determine Current Options
  // If history exists, use the options from the *last* AI message.
  // If no history, use initialOptions from projectData.
  const lastMsg = history.length > 0 ? history[history.length - 1] : null;
  
  let currentOptions: Option[] = [];
  if (!lastMsg) {
    // Initial State
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    currentOptions = projectData?.initialOptions?.map((opt: any) => ({
      id: opt._id,
      label: opt.label,
      predictedIntent: "initial",
    })) || [];
  } else if (lastMsg.role === "ai" && lastMsg.options) {
    // Next Step
    currentOptions = lastMsg.options;
  }

  // Auto-scroll to bottom
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history, isProcessing]);


  const handleOptionClick = async (option: Option) => {
    if (!sessionId || isProcessing) return;

    setIsProcessing(true);
    try {
      await submitAction({
        sessionId,
        selectedOption: {
           label: option.label,
           intendedTags: [], // TODO: map from option data if available
           score: 0, // TODO: map from option data
        }
      });
    } catch (e) {
      console.error("Action failed", e);
      alert("エラーが発生しました。もう一度お試しください。");
    } finally {
      setIsProcessing(false);
    }
  };

import FlowLayout from "@/components/layouts/FlowLayout";

// ... (imports remain)

export default function Home() {
  // ... (hooks remain)

  return (
    <FlowLayout
      headerContent={
        <>
          <h1 className="font-bold text-lg text-gray-800 dark:text-white">Interactive Marketing Flow</h1>
          <div className="text-xs font-mono text-gray-500">
             {sessionId ? "Live" : "Connecting..."}
          </div>
        </>
      }
      footerContent={
        <div className="grid gap-3">
            {currentOptions.map((opt) => (
              <OptionButton
                key={opt.id}
                label={opt.label}
                onClick={() => handleOptionClick(opt)}
                disabled={isProcessing}
              />
            ))}
            
            {!isProcessing && currentOptions.length === 0 && history.length > 0 && (
               <div className="text-center text-gray-400 text-sm py-4">
                 (No further options. End of flow.)
               </div>
            )}
        </div>
      }
    >
        <ChatList history={history.map(h => ({ role: h.role as string, content: h.content }))} />
        
        {isProcessing && (
           <div className="mt-4">
             <TypingIndicator />
           </div>
        )}
        
        <div ref={bottomRef} />
    </FlowLayout>
  );
}
