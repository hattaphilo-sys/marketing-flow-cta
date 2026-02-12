import { action, query } from "./_generated/server";
import { internal } from "./_generated/api";
import { v } from "convex/values";
import OpenAI from "openai";

// Mock Query (そのまま残す)
export const getHistory = query({
  args: { sessionId: v.optional(v.id("user_sessions")) },
  handler: async (ctx, args) => {
    if (!args.sessionId) return [];
    
    // In a real app, we fetch from DB. 
    const session = await ctx.db.get(args.sessionId);
    return session?.history || [];
  },
});

export const submitAction = action({
  // ... (keep existing code)
  args: {
    sessionId: v.id("user_sessions"),
    selectedOption: v.object({
      label: v.string(),
      intendedTags: v.optional(v.array(v.string())),
      score: v.optional(v.number()), // Add score to args
    }),
  },
  handler: async (ctx, args) => {
    console.log("Chat Action Triggered:", args.selectedOption.label);

    // 1. Record User Action (Internal Mutation)
    await ctx.runMutation(internal.internal.session.addUserMessage, {
      sessionId: args.sessionId,
      content: args.selectedOption.label,
      impact: {
        score: args.selectedOption.score || 0,
        tags: args.selectedOption.intendedTags || [],
      }
    });

    // 2. Fetch History (Internal Query)
    const history = await ctx.runQuery(internal.internal.session.getHistory, {
        sessionId: args.sessionId,
        limit: 5 // Cost saving: limited context
    });

    // 3. OpenAI Setup
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
        throw new Error("OPENAI_API_KEY is not set.");
    }
    const openai = new OpenAI({ apiKey });

    const systemPrompt = `
You are an advanced Marketing Flow AI Consultant.
Your goal is to guide the user to the optimal marketing solution through a conversation.
Based on the user's input and context, determine the next best question or suggestion.

## Data Extraction (Crucial)
While conversing, quietly analyze the user's input for the following data points. 
If found, extract them into the "extractedData" field:
- **Budget**: Any mention of budget/price range (e.g. "10万円くらい", "low budget"). Normalize to approx number if possible.
- **Needs**: Specific problems or goals (e.g. "want to automate", "design is ugly").
- **Company Size**: e.g. "startup", "large enterprise", "freelancer".

## Constraints
- Keep responses concise, professional, and engaging (Japanese).
- Always provide exactly 3 distinct follow-up options.
- Maintain a "flow" that feels like a natural consultation.

## Output Format
You MUST return a valid JSON object strictly following this schema:
{
  "content": "Your response text here (string)",
  "options": [
    { 
      "id": "unique_id_1", 
      "label": "Button Label (short)", 
      "predictedIntent": "intent_tag_for_analytics" 
    },
    ... (total 3 items)
  ],
  "extractedData": {
      "budget": { "amount": 100000, "currency": "JPY", "raw": "10万円以下" }, // Optional
      "needs": ["automation", "writing"], // Optional
      "companySize": "startup" // Optional
  }
}
`;

    // 4. Call OpenAI (gpt-4o-mini for cost efficiency)
    try {
        const messages: Array<{ role: "system" | "user" | "assistant"; content: string }> = [
            { role: "system", content: systemPrompt },
            ...history.map((msg: { role: string; content: string }) => ({
                role: (msg.role === "ai" ? "assistant" : "user") as "user" | "assistant",
                content: msg.content
            })),
        ];

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: messages,
            response_format: { type: "json_object" },
            temperature: 0.7,
            max_tokens: 450, 
        });

        const responseContent = completion.choices[0].message.content;
        if (!responseContent) throw new Error("No response from AI");

        // CLEANUP: Sometimes AI returns markdown like ```json ... ```
        const jsonStr = responseContent.replace(/```json|```/g, "").trim();
        
        let parsed;
        try {
            parsed = JSON.parse(jsonStr);
        } catch (e) {
            console.error("JSON Parse Error:", e, "Raw Content:", responseContent);
            throw new Error(`AI response was not valid JSON: ${responseContent.substring(0, 100)}...`);
        }

        // 5. Record AI Response
        await ctx.runMutation(internal.internal.session.addAiMessage, {
            sessionId: args.sessionId,
            content: parsed.content,
            options: parsed.options,
        });

        // 6. Save Extracted Data (if any)
        if (parsed.extractedData) {
             const data = parsed.extractedData;
             // Validate and Clean data structure before saving
             // eslint-disable-next-line @typescript-eslint/no-explicit-any
             const cleanData: any = {};
             if (data.budget) cleanData.budget = data.budget;
             if (data.needs && Array.isArray(data.needs)) cleanData.needs = data.needs;
             if (data.companySize) cleanData.companySize = data.companySize;

             if (Object.keys(cleanData).length > 0) {
                 await ctx.runMutation(internal.internal.session.updateCollectedData, {
                     sessionId: args.sessionId,
                     data: cleanData
                 });
             }
        }

        return {
            content: parsed.content,
            options: parsed.options,
            updatedScore: 50, 
        };

    } catch (error) {
        console.error("OpenAI Error:", error);
        // Fallback
        return {
            content: "申し訳ありません。AIの応答に問題が発生しました。最初のステップに戻りますか？",
            options: [
                { id: "fallback-retry", label: "もう一度試す", predictedIntent: "retry" },
                { id: "fallback-restart", label: "最初から", predictedIntent: "restart" },
            ],
            updatedScore: 0
        };
    }
  },
});
