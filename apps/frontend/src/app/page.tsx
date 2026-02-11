'use client';

import { useState } from 'react';
import { client } from '../lib/api/client';

export default function Home() {
  const [response, setResponse] = useState<unknown>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    try {
      // "healthCheck" comes from our generated client!
      const res = await client.healthCheck();
      setResponse(res);
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : String(err);
      setError(message || 'Failed to connect to n8n');
      // For demo purposes, if n8n is not running, we show a friendly message
      setResponse({ 
        note: "If this failed, make sure n8n is running on port 5678 and the webhook URL matches.",
        error: message
      });
    } finally {
      setLoading(false);
    }
  };

  const echoTest = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await client.echo({ message: "Hello from Frontend!" });
        setResponse(res);
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        setError(message);
      } finally {
        setLoading(false);
      }
  };

  return (
    <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
        <h1 className="text-4xl font-bold">Backend-First Starter Kit</h1>
        <p className="text-lg text-gray-600">
          Define API in <code>docs/contract</code> &rarr; Generate Client &rarr; Build UI.
        </p>

        <div className="flex gap-4">
          <button
            onClick={checkHealth}
            disabled={loading}
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          >
            {loading ? 'Checking...' : 'Check n8n Health (GET /health)'}
          </button>
          
          <button 
             onClick={echoTest}
             disabled={loading}
             className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
          >
             Test Echo (POST /echo)
          </button>
        </div>

        {error && (
            <div className="p-4 bg-red-100 text-red-800 rounded-md max-w-md">
                Error: {error}
            </div>
        )}

        {!!response && (
          <div className="flex flex-col gap-2 w-full max-w-md">
            <h3 className="font-semibold">Response:</h3>
            <pre className="bg-gray-100 dark:bg-gray-800 p-4 rounded text-xs overflow-auto">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
