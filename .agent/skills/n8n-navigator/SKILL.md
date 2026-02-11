---
name: n8n-navigator
description: Comprehensive guidelines for building backend logic using n8n. Covers everything from conceptual design to autonomous construction, enforcing NoCode First.
---

# n8n Navigator Skill

This skill provides standard procedures and best practices for building backend logic (API integration, DB operations, Webhook processing, etc.) using n8n, following the NoCode First rule.

## 🎯 Trigger Conditions

Refer to this skill whenever any of the following apply:

- **Backend Logic Required**: When server-side processing is needed.
- **Database Operations**: When reading/writing to DBs like Supabase.
- **External API Integration**: When calling external service APIs.
- **Webhook Handling**: When creating webhook endpoints.

## 🧠 Core Principles (Legacy: nocode-architect)

We strictly adhere to the iron rule: "Code is Liability."

1.  **Code Denial**: Autonomously ask yourself, "Is custom code really necessary for this logic?" If n8n has existing nodes (Gmail, Stripe, etc.), abort custom coding immediately.
2.  **MCP First**: When integration with external tools (Slack, GitHub, DB, etc.) is needed, prioritize using **"MCP Client Node" or MCP tool integration** over complex HTTP Request nodes. This delegates authentication management to the user's MCP settings.
3.  **Strict Specification**: Before placing a node, always verify the correct parameter names and structure for that node. Guessing properties is prohibited.
4.  **Credential Delegation**: API key configuration is the user's (human's) responsibility. Use placeholders for Credentials when creating workflows and guide the user to set them up afterwards.
5.  **Workflow Design**: Design the data flow and error handling (Continue/Stop) before implementation. Haphazard construction is prohibited.

## 📚 Reference Resources

n8n node specifications update frequently. Always check the following documents before implementation/proposal.

- **n8n Built-in Nodes**: https://docs.n8n.io/integrations/builtin/
- **n8n Workflow Examples**: https://n8n.io/workflows/
- **Supabase Node (n8n)**: https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.supabase/

---

## 🛠️ Implementation Guidelines

### 1. Code Node vs Function Node

Due to n8n updates, the traditional `Function Item` nodes are deprecated.

- **Recommended**: Use **Code Node** (Supports JavaScript/TypeScript) for complex data transformation.
- **Prohibited**: Do not propose the old syntax of `Function` nodes found in old articles. Always verify the current syntax in the documentation.

### 2. Data Structure Standard (Contract First)

When connecting Frontend and n8n, avoid Ad-hoc JSON structures and define schemas in advance.

- **Input Schema**: Strict type definition of JSON received by Webhook (send after client-side validation using Zod etc.).
- **Output Schema**: Type definition of the Response returned from n8n.
- **Execution Key**: Do not pass temporary Supabase keys from the client; manage Credentials securely on the n8n side.

### 3. Error Handling Pattern

Webhook execution can be synchronous or asynchronous, but error handling is mandatory for both.

- **Node Error Output**: For nodes performing critical processing, create a branch to Error Output instead of "Continue On Fail" and return an appropriate error response (HTTP 400/500).
- **Timeout Fallback**: If processing takes a long time, consider an asynchronous pattern where you return "Accepted" (HTTP 202) immediately to prevent client-side timeout, and notify the result separately.

### 4. Documentation

Save screenshots or JSON exports of created workflows in the `docs/n8n/` directory to keep them under repository management.

---

## 🤖 Autonomous Workflow Generation

Guidelines for when the AI Agent autonomously constructs Workflows using MCP tools like `create_workflow`.

### 1. Workflow JSON Structure

n8n Workflows are mainly composed of `nodes` and `connections`.

#### Nodes

Each node has the following structure. Calculate `position` to avoid overlap (e.g., shift X coordinate by 300px).

```json
{
  "parameters": {
    "path": "test-webhook",
    "httpMethod": "POST",
    "responseMode": "onReceived",
    "options": {}
  },
  "name": "Webhook",
  "type": "n8n-nodes-base.webhook",
  "typeVersion": 1,
  "position": [0, 0],
  "id": "unique-uuid-v4"
}
```

#### Connections

Connections between nodes use "Source Node Name" as the key and have an array of "Target Node information".

```json
{
  "Webhook": {
    "main": [
      [
        {
          "node": "Code",
          "type": "main",
          "index": 0
        }
      ]
    ]
  }
}
```

### 2. Standard Templates

Examples of frequently used node settings.

#### Webhook Trigger

```json
{
  "name": "Webhook",
  "type": "n8n-nodes-base.webhook",
  "typeVersion": 1,
  "position": [0, 0],
  "parameters": {
    "httpMethod": "POST",
    "path": "my-webhook-path",
    "responseMode": "lastNode"
  }
}
```

#### Code Node (JavaScript)

```json
{
  "name": "Code",
  "type": "n8n-nodes-base.code",
  "typeVersion": 2,
  "position": [300, 0],
  "parameters": {
    "jsCode": "return items.map(item => ({ json: { message: 'Hello', body: item.json } }));"
  }
}
```

#### Respond to Webhook

```json
{
  "name": "Respond to Webhook",
  "type": "n8n-nodes-base.respondToWebhook",
  "typeVersion": 1,
  "position": [600, 0],
  "parameters": {
    "respondWith": "json",
    "responseBody": "={{ $json }}"
  }
}
```

### 3. Implementation Steps

1. **Search**: Search for nodes or MCP tools that can fulfill the user's request.
2. **Plan**: Design the necessary node configuration and data flow (decide whether to use MCP nodes instead of HTTP Request here).
3. **Generate JSON**: Generate `nodes` and `connections` according to the structure above. Make `name` unique and descriptive.
4. **Create**: Call the `create_workflow` tool.
5. **Activate**: Enable it with `activate_workflow`.
6. **Verify**: Check operation using `trigger_webhook` etc.
