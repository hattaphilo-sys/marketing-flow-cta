---
name: mcp-guardian
description: A guardian that detects errors related to MCP tools (connection lost, not found, insufficient permissions) and autonomously diagnoses and repairs configuration files.
---

# MCP Guardian Skill

When MCP tools—the hands and feet of the AI—fall into dysfunction, this skill intervenes immediately to restore them.

## 🎯 Trigger Conditions

This skill activates automatically when encountering the following error messages or situations:

- **Connection Errors**: `Connection refused`, `Socket hang up`, `ECONNREFUSED`
- **Missing Tools**: `Tool not found`, `Unknown tool`, `Access denied - path outside allowed directories`
- **Config Errors**: Loading errors or parse errors related to `mcp_config.json`.
- **Runtime Errors**: `MODULE_NOT_FOUND` (script not found).

## 🩺 Diagnosis Protocol

1.  **Path Verification**:
    - Check if the path of the tool returning an error is correct in `mcp_config.json`.
    - Specifically, check for path confusion between projects such as `antigravity-starter-kit-v2` and `visionary-studio`.
    - Recommend pointing paths to common areas like `~/.gemini/server/`.

2.  **Dependency Check**:
    - In case of `MODULE_NOT_FOUND`, suspect whether `npm install` has been performed in the common server directory (`~/.gemini/server`).

3.  **Config Integrity**:
    - Confirm whether the JSON syntax of `mcp_config.json` is correct (e.g., forgotten commas).

## 🛠️ Recovery Actions

1.  **Automatic Path Correction Proposal**:
    - If an incorrect old path is found, propose replacement with the correct common path or the current project path, and fix it using `replace_file_content`.

2.  **Request Restart**:
    - After rewriting configuration files, always request the user to "Restart Cursor" (settings are loaded upon restart).

3.  **Escalation**:
    - If it cannot be repaired automatically (e.g., API Key itself is invalid), present the user with specific solutions (e.g., URL to re-obtain keys).
