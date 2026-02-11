---
name: ai-cost-architect
description: Ensures AI API costs are estimated during feature design and aligned with sustainable pricing models.
---

# AI Cost Architect Skill

## 1. Overview

This skill ensures that every AI-powered feature is designed with cost awareness from the start. It prevents the common failure mode of AI SaaS: API costs exceeding revenue.

## 2. Trigger Conditions

Activate this skill when:

- Designing a new feature that involves AI API calls.
- Choosing which AI model to use for a feature.
- Discussing pricing or monetization strategy.
- User asks about AI costs or token usage.

## 3. Core Principles

### Principle 1: Cost is a Design Variable

- API cost is not an afterthought; it is a **first-class constraint** like performance or UX.
- Every feature proposal must include an estimated cost per user per month.

### Principle 2: Order of Magnitude is Enough

- Do not waste time calculating exact yen amounts.
- Focus on whether a feature costs ¥0.1, ¥1, ¥10, or ¥100 per request.
- If you know the order of magnitude, you can make good decisions.

### Principle 3: Cheap Model First

- Always default to the cheapest model that can do the job (GPT-4o-mini, Gemini Flash).
- Escalate to expensive models (GPT-4o, Claude Sonnet, o1) only when quality demands it.

## 4. Workflow Steps

### Step 1: Identify AI Touchpoints

When designing a feature, list all points where an AI API will be called:

- User input → AI response (chat)
- Document upload → AI summarization
- Image generation
- Voice transcription

### Step 2: Estimate Request Volume

For each touchpoint, estimate:

- How many times will this be called per user per session?
- How many sessions per user per month?

### Step 3: Select Model & Calculate Cost

Refer to the [AI Cost Architecture Knowledge](../knowledge/ai/ai_cost_architecture.md) for per-request costs.

```
Feature Cost = (Requests/User/Month) × (Cost/Request)
```

### Step 4: Validate Against Pricing

- If the feature cost exceeds 30% of the planned subscription price, **raise a warning**.
- Propose alternatives: cheaper model, caching, rate limiting.

### Step 5: Document in Feature Spec

Every feature specification must include:

```
## AI Cost Estimate
- Model: GPT-4o-mini
- Estimated Requests: 20/user/month
- Cost per Request: ¥0.3
- Monthly Cost per User: ¥6
- Margin Check: ✅ (Subscription: ¥980/month)
```

## 5. Cost Optimization Tactics

When costs are too high, apply these in order:

1. **Switch to a cheaper model**: GPT-4o → GPT-4o-mini, Claude Sonnet → Haiku.
2. **Add caching**: If the same question is asked often, cache the response.
3. **Reduce prompt size**: Shorter system prompts = fewer tokens = lower cost.
4. **Batch requests**: Use OpenAI Batch API for non-real-time tasks (50% cheaper).
5. **Apply rate limits**: Limit free tier users to N requests/day.

## 6. Verification Checklist

- [ ] Have I identified all AI API calls in this feature?
- [ ] Have I estimated requests per user per month?
- [ ] Have I selected the cheapest viable model?
- [ ] Does the feature cost fit within the pricing model's margin?
- [ ] Is there a fallback if API costs spike (rate limit, degraded mode)?

## 7. Integration with Other Skills

- **`mobile-app-architect`**: Mobile apps may have different usage patterns; estimate separately.
- **`security-auditor`**: Ensure API keys are not exposed; billing alerts are configured.
- **`n8n-navigator`**: n8n workflows calling AI APIs must also be cost-estimated.

## 8. Warning Signs (Red Flags)

- **"Let's just use GPT-4o for everything"**: Almost never necessary. Challenge this.
- **"We'll figure out pricing later"**: No. Pricing must be designed alongside the feature.
- **"Users love it, so cost doesn't matter"**: It does. If costs exceed revenue, the product dies.

## 9. Reference

- [AI Cost Architecture Knowledge](../knowledge/ai/ai_cost_architecture.md)
- [OpenAI Pricing](https://openai.com/api/pricing/)
- [Anthropic Pricing](https://www.anthropic.com/pricing)
