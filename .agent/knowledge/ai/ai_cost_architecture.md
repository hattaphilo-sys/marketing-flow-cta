# AI Cost Architecture

This document provides guidelines for estimating AI API costs during development and designing sustainable pricing models for AI-powered SaaS products.

> **Note**: AI model prices change frequently. Always verify the latest pricing via the official links provided below before making final decisions.

## 1. Cost Estimation Quick Reference

Approximate costs per API call, assuming average token usage. **Exchange rate: 1 USD = 150 JPY** (2026年2月時点).

> **⚠️ 重要**: AI model prices change frequently. Always verify the latest pricing via the official links in Section 5.

### Text Generation Models (Latest 2026)

| Provider      | Model                      | Input (per 1M tokens) | Output (per 1M tokens) | Approx. Cost/Request |
| ------------- | -------------------------- | --------------------- | ---------------------- | -------------------- |
| **OpenAI**    | **GPT-5** 🆕               | $1.25 (¥187)          | $10.00 (¥1,500)        | ¥1-5                 |
| OpenAI        | GPT-5 Mini 🆕              | $0.25 (¥37)           | $2.00 (¥300)           | ¥0.2-1               |
| OpenAI        | GPT-5 Nano 🆕              | $0.05 (¥7.5)          | $0.40 (¥60)            | ¥0.05-0.3            |
| OpenAI        | GPT-5 Pro 🆕               | $15.00 (¥2,250)       | $120.00 (¥18,000)      | ¥15-60               |
| **Anthropic** | **Claude 4.5 Sonnet** 🆕   | $3.00 (¥450)          | $15.00 (¥2,250)        | ¥2-8                 |
| Anthropic     | Claude 4.5 Haiku 🆕        | $1.00 (¥150)          | $5.00 (¥750)           | ¥0.5-2.5             |
| Anthropic     | Claude 4.5 Opus 🆕         | $5.00 (¥750)          | $25.00 (¥3,750)        | ¥3-12                |
| **Google**    | **Gemini 3.0 Flash** 🆕    | $0.50 (¥75)           | $3.00 (¥450)           | ¥0.3-1.5             |
| Google        | Gemini 3.0 Pro (≤200K) 🆕  | $2.00 (¥300)          | $12.00 (¥1,800)        | ¥1.5-6               |
| Google        | Gemini 3.0 Pro (>200K) 🆕  | $4.00 (¥600)          | $18.00 (¥2,700)        | ¥3-10                |
| **DeepSeek**  | **DeepSeek V3** 💰         | $0.14 (¥21)           | $0.28 (¥42)            | ¥0.03-0.15           |
| DeepSeek      | DeepSeek R1 (Reasoning) 💰 | $0.55 (¥82)           | $2.19 (¥328)           | ¥0.3-1.2             |

**Legend**: 🆕 = Latest 2026 models | 💰 = Budget-friendly option

### Image Generation Models

| Provider | Model                | Cost per Image | JPY Equivalent |
| -------- | -------------------- | -------------- | -------------- |
| OpenAI   | DALL-E 3 (1024x1024) | $0.04          | ¥6.0           |
| OpenAI   | DALL-E 3 (HD)        | $0.08          | ¥12.0          |

### Speech Models

| Provider | Model         | Cost per Minute | JPY Equivalent |
| -------- | ------------- | --------------- | -------------- |
| OpenAI   | Whisper (STT) | $0.006          | ¥0.9           |
| OpenAI   | TTS           | $0.015          | ¥2.25          |
| OpenAI   | TTS-HD        | $0.030          | ¥4.50          |

### Embedding Models

| Provider | Model                  | Cost per 1M tokens | JPY Equivalent |
| -------- | ---------------------- | ------------------ | -------------- |
| OpenAI   | text-embedding-3-small | $0.020             | ¥3.0           |
| OpenAI   | text-embedding-3-large | $0.130             | ¥19.5          |

## 2. Use Case Recommendations

| Use Case            | Recommended Model                                     | Reason                          |
| ------------------- | ----------------------------------------------------- | ------------------------------- |
| Conversational Chat | **GPT-5 Mini**, **Gemini 3.0 Flash**, **DeepSeek V3** | Low cost, fast response         |
| Complex Reasoning   | **GPT-5**, **Claude 4.5 Sonnet**, **DeepSeek R1**     | Higher accuracy, worth the cost |
| Summarization       | **GPT-5 Nano**, **Gemini 3.0 Flash**, **DeepSeek V3** | Volume is high, cost matters    |
| Code Generation     | **Claude 4.5 Sonnet**, **GPT-5**                      | Quality over speed              |
| RAG / Search        | **Gemini 3.0 Flash** + Embeddings                     | Cost-effective at scale         |
| Real-time Voice     | **Gemini 3.0 Flash** (Multimodal)                     | Native audio support            |
| Budget-Critical     | **DeepSeek V3**                                       | Up to 95% cheaper than GPT-5    |

## 3. Pricing Model Templates

### Option A: Credit System (Recommended for AI SaaS)

- Users purchase credits (e.g., 100 credits = ¥500).
- Each AI action consumes credits based on complexity.
- **Pros**: Predictable revenue, users self-limit usage.
- **Cons**: Requires UX for credit visibility.

### Option B: Tiered Subscription

- Free: 50 requests/month
- Pro (¥980/month): 500 requests/month
- Business (¥4,980/month): 5,000 requests/month
- **Pros**: Simple to understand.
- **Cons**: Heavy users can cause losses; must set hard limits.

### Option C: Usage-Based (Pay-as-you-go)

- Charge per request (e.g., ¥5/request).
- **Pros**: Fair, transparent.
- **Cons**: Users hesitate to use features ("it costs money!").

### Hybrid Approach

- Base subscription includes N requests.
- Overage charged per request.
- **Best of both worlds**: Predictable base revenue + overage protection.

## 4. Cost Control Strategies

1. **Model Cascading**: Use cheap models first (GPT-5 Nano, DeepSeek V3), escalate to expensive models (GPT-5, Claude 4.5 Sonnet) only when needed.
2. **Caching**: Cache identical requests to avoid redundant API calls. GPT-5 offers 90% cache discount.
3. **Token Optimization**: Keep prompts concise; avoid unnecessary context.
4. **Rate Limiting**: Enforce per-user daily/monthly limits.
5. **Batch Processing**: Use batch APIs for non-real-time tasks (50% cheaper).
6. **DeepSeek for Volume**: For high-volume, non-critical tasks, DeepSeek V3 can save 95% vs GPT-5.

## 5. Official Pricing Links

Always check these for the latest prices:

- [OpenAI Pricing](https://openai.com/api/pricing/) - GPT-5 series
- [Anthropic Pricing](https://www.anthropic.com/pricing) - Claude 4.5 series
- [Google AI Pricing](https://ai.google.dev/pricing) - Gemini 3.0 series
- [DeepSeek Pricing](https://platform.deepseek.com/api-docs/pricing/) - DeepSeek V3/R1
- [AWS Bedrock Pricing](https://aws.amazon.com/bedrock/pricing/) - Multi-provider access

## 6. Cost Estimation Formula

```
Monthly Cost (JPY) =
  (Requests per User per Month) ×
  (Cost per Request) ×
  (Number of Users) ×
  1.2 (buffer for variance)
```

### Example

- 100 users
- 50 requests/user/month
- **GPT-5 Mini** at ¥0.5/request (approx.)

```
100 × 50 × ¥0.5 × 1.2 = ¥3,000/month
```

This leaves room for pricing at ¥49/user/month (¥4,900 total revenue) to achieve healthy margins.

### Budget Example (DeepSeek V3)

- 100 users
- 50 requests/user/month
- **DeepSeek V3** at ¥0.1/request (approx.)

```
100 × 50 × ¥0.1 × 1.2 = ¥600/month
```

Allows for ultra-competitive pricing at ¥29/user/month while maintaining 80%+ margins.
