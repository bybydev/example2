# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**LLM Tool Calling Explained: The Model Never Runs Your Code**

### Alternative A/B Title Ideas
- **Alt A (curiosity / paradox):** Your LLM Isn't Running Tools — Your Code Is
- **Alt B (concrete metric / comparison):** Tool Calling Explained in 6 Minutes (Schema → Loop → MCP)
- **Alt C (outcome / developer takeaway):** LLM Tool Calling Explained: Build Reliable Tools & Agents

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column layout — left giant headline **"LLM / TOOL / CALLING"** (white with `accentRose` pop on "CALLING"), cyan eyebrow pill "FUNCTION CALLING · EXPLAINED", and sub-line "The model asks. Your code runs."; right bespoke diagram: a cyan **MODEL** node emits the structured `get_weather("Paris")` tool-call card, handing off to an emerald **YOUR APP** executor node (validated + check badge), while a dashed emerald return lane carries the `11°C · cloudy` result back to the model.
- **Optional A/B/C variants (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B ("NO HANDS. JUST JSON."):** Centered editorial hook (white + amber pop) above a horizontal pipeline — **MODEL proposes** → amber `tool_call get_weather("Paris")` JSON contract card (schema-checked) → **YOUR APP runs it** with emerald check badge.
  - **Variant C ("WHO ACTUALLY RUNS IT?"):** Split-screen question hook (white + rose pop) with a cyan **MODEL · proposes** panel on the left and an emerald **YOUR APP · decides** panel (validate + execute) on the right, bridged by a center amber JSON contract badge.
- **Safe zone:** Bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) is kept clear on all three variants.

---

## Description (Copy-Paste Ready)

```text
Ask a language model for today's weather in Paris, and it can hand you a confident number it completely made up. Tool calling fixes that: the model writes a small structured request, your code runs the real function, and the result flows back into the conversation.

This video breaks down LLM tool calling (function calling) from first principles — the boundary between the model and your application, the anatomy of a tool definition with JSON Schema, the five-beat agentic loop shared by OpenAI, Anthropic, and Gemini, production guardrails, tool design for reliability and scale, and how the Model Context Protocol (MCP) makes tools portable across hosts. The core idea: the model never executes anything — it only proposes, and your program decides.

Chapters:
00:00 The Model Can't Press Buttons
00:28 The Mental Model
01:17 Anatomy of a Tool Call
02:21 The Agentic Loop
03:26 Designing Reliable Tools
04:28 MCP and Portable Tools
05:04 Recap
05:35 Outro

Key Takeaways:
• Tool calling is structured output, not execution: the model only proposes a call; your application owns the schema, validation, execution, and the loop.
• A tool definition is a typed contract — clear name, description, JSON Schema parameters (typed properties, required fields, enums, additionalProperties: false, and strict mode when supported).
• Guard the loop: cap rounds and total task time, set a timeout on every tool call, validate arguments before running, return failures as structured tool_result errors, preserve the full conversation, and tie each parallel result to its call identifier.
• Design for reliability: pass the intern test, keep the active tool list around 10–20, never ask the model for values your code already knows, fold calls that always happen together, treat tool descriptions and outputs as untrusted data, and require user consent before side effects.
• At scale, tool definitions ride along in the prompt and cost input tokens — use tool search to load tools on demand, and use MCP (JSON-RPC 2.0; hosts, clients, servers) so a tool server works across compatible hosts.

References & Links:
• OpenAI — Function Calling Guide: https://platform.openai.com/docs/guides/function-calling
• Anthropic — Tool Use Overview: https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview
• Anthropic — How Tool Use Works: https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works
• Gemini API — Function Calling: https://ai.google.dev/gemini-api/docs/function-calling
• Model Context Protocol — Specification (2025-11-25): https://modelcontextprotocol.io/specification/2025-11-25
• JSON Schema — What is JSON Schema?: https://json-schema.org/overview/what-is-jsonschema
• Berkeley Function Calling Leaderboard (BFCL V4): https://gorilla.cs.berkeley.edu/leaderboard.html

#LLMToolCalling #FunctionCalling #AIAgents #MCP
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
llm tool calling,function calling,tool calling explained,llm function calling,ai tool calling,json schema tool calling,openai function calling,anthropic tool use,gemini function calling,model context protocol,mcp explained,agentic loop,ai agents,llm agents,tool calling tutorial,structured output,llm api,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above *(verified: 00:00, 00:28, 01:17, 02:21, 03:26, 04:28, 05:04, 05:35)*
- **Thumbnails:** Upload `out/thumbnail.png` as primary; optionally run `out/thumbnail-b.png` and `out/thumbnail-c.png` against it in YouTube's Test & Compare
- **Runtime:** ~5:43 (10,275 frames at 30 fps, including the 2.0s Brand Sting)
- **Pinned Comment Idea:**
  > Quick gut-check: if a model emits a tool call that asks to refund a customer, where should the approval prompt live — in your app code or in the prompt? Drop how you're handling consent, timeouts, and tool search in your own tool loops below. 👇
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements.
