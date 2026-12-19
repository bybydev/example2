# Video Plan — LLM Tool Calling Explained

> **Step 0 Output (Persisted Handoff):** Created in Step 0 and locked in Auto Mode. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** LLM tool calling (function calling): how language models request external actions through structured JSON, and how your application stays in control of the loop.
- **Core Thesis:** The model never runs your code. Tool calling is a typed contract: you describe tools with JSON Schema, the model emits a structured call, your application validates and executes it, and the result returns to the conversation until the model produces a final answer.
- **Why Now / Misconception:** Viewers often imagine the model "using a browser" or "querying a database" by itself, or think tool calling is just a prompt trick. In reality the model only produces text tokens (a tool call is a structured output), all execution and authority stay in application code, and every major provider (OpenAI, Anthropic, Gemini) plus the open Model Context Protocol (MCP) now converges on the same request → execute → result loop.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Developers, technical founders, and AI-curious engineers building or debugging LLM apps; viewers who have called a chat API once and now need reliable tools, agents, and integrations.
- **Assumed Baseline:** Familiar with HTTP APIs, JSON, and the idea of an LLM generating text from a prompt.
- **Unpacked From Scratch:** The mental model of model vs. application responsibility, anatomy of a tool definition (name, description, JSON Schema parameters, required, enum, strict mode), the agentic loop and parallel/multiple calls, loop guardrails, tool-design best practices (10–20 active tools, enums, "intern test"), validation/security, and MCP (hosts, clients, servers, JSON-RPC, tools/resources/prompts).

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~6–7 minutes — a tight definition, schema walkthrough, loop diagram, engineering practices, and a short ecosystem/MCP close; calibrated at ~175 spoken words/min including padding and the 2.0s Brand Sting (no padding for padding's sake).
- **Total Word Budget:** ~1,063 words across 12 paragraphs in 8 chapters.

| # | Chapter ID | Focus | Paragraphs | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: | ---: |
| 1 | `01-hook` | Opening hook & thesis (25–45s, `<60s` before brand sting) | 1 | 96 | ~0:35 |
| 2 | `02-mental-model` | What tool calling actually is: model proposes, app disposes | 2 | 169 | ~1:02 |
| 3 | `03-anatomy` | Tool definitions & JSON Schema, then a real tool call | 2 | 189 | ~1:09 |
| 4 | `04-agentic-loop` | The agentic loop: request → call → execute → result → repeat | 2 | 197 | ~1:12 |
| 5 | `05-tool-design` | Designing reliable tools + validation, security & scale | 2 | 191 | ~1:09 |
| 6 | `06-mcp` | MCP makes tools portable across apps | 1 | 110 | ~0:40 |
| 7 | `07-recap` | Three-sentence mental model recap | 1 | 88 | ~0:32 |
| 8 | `08-outro` | Spokio Studio CTA (`<OutroScene />`) | 1 | 24 | ~0:12 |
| **Total** | **8 chapters** | | **12** | **~1,064** | **~6:05 + padding / sting (~6:40)** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox / misconception.
- **First 30s Payoff:** Ask an LLM for today's weather in Paris and it can hand you a confident made-up number — it has no clock, no forecast, and no way to press a button. Flip the premise: the model never executes anything; it writes a small structured request, your code runs the real function, and the result flows back. Tool calling is the contract that makes that safe and programmable.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - Model vs. application boundary: a tool call is structured output, not execution.
  - Tool definition anatomy: `name`, `description`, JSON Schema `parameters` (`type`, `properties`, `required`, `enum`, `additionalProperties: false`, strict mode).
  - The agentic loop and provider convergence: OpenAI five-step flow, Anthropic `tool_use`/`tool_result` with `stop_reason: "tool_use"`, Gemini function calling use cases; parallel/multiple calls and loop exits.
  - Loop guardrails: max calls/deadline, per-call timeout, validate before executing, return errors as results, preserve history.
  - Tool design & safety: clear names/descriptions, strong types/enums, "intern test", don't ask for known arguments, combine sequential calls, keep active tools roughly 10–20, least privilege/user consent, untrusted tool outputs/descriptions.
  - Tool search / deferred loading for large tool catalogs (OpenAI `tool_search`, Anthropic tool search), token cost of tool definitions.
  - MCP as the portable tool layer: JSON-RPC 2.0, hosts/clients/servers, tools/resources/prompts, security principles.
- **Intentional Skips (Keep Narrative Focused):**
  - Provider-specific SDK syntax tours and full code walkthroughs in every language — the concepts are provider-agnostic; one compact JSON example is enough.
  - Fine-tuning for function calling, model benchmarks/leaderboard rankings, and detailed token-pricing tables — mention BFCL only as context if needed, no stale scores.
  - Full MCP transport/auth implementation details (OAuth, SSE/streamable HTTP, sampling/roots/elicitation beyond a one-line mention) — out of scope for an "explained" primer.
  - Building a complete agent framework (LangChain/LangGraph/Agents SDK) or coding a production app end to end.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** Calm, confident engineering explainer with a "contract between two machines" visual motif: a model on one side that only emits tokens, an application boundary in the middle that owns execution, and a clean typed JSON/Schema layer connecting them. Use blueprint-style flow diagrams on the open canvas, a live loop/cursor animation for the agentic cycle, and restrained cards only where grouping helps.
- **Verified Benchmarks / Key Numbers:**
  - OpenAI tool calling flow has **5 high-level steps** (request with tools → receive tool call → execute app code → send tool output → receive final response or more calls) — OpenAI Function Calling guide.
  - OpenAI advises aiming for **fewer than 20 functions** available at the start of a turn (soft suggestion) and using `tool_search` to defer rarely used tools — OpenAI Function Calling guide.
  - Gemini best practices advise keeping the active tool set to **10–20 tools maximum** — Gemini Function Calling docs.
  - JSON Schema latest version is **2020-12**; tool `parameters` are defined as JSON Schema — JSON Schema docs + OpenAI guide.
  - Anthropic tool use adds tokens from the `tools` parameter, `tool_use` blocks, and `tool_result` blocks to input/output token counts (example table: 286–804 tool-use system-prompt tokens depending on model and `tool_choice`) — Anthropic Tool Use Overview.
  - MCP uses **JSON-RPC 2.0**, defines **hosts, clients, servers**, and servers expose **resources, prompts, tools** — MCP Specification 2025-11-25.
  - BFCL V4 evaluates function calling accuracy (AST matching, multi-turn, agentic/web search) — Berkeley Function Calling Leaderboard.
  - Exact figures above must be re-verified in Step 6 before phrasing on screen; do not quote dynamic leaderboard scores.
- **Key Visual Assets:** Bespoke SVG diagrams (model boundary, JSON Schema card, agentic loop ring, tool-catalog shelf with 10–20 active tools, MCP host/client/server topology), logo chips for `openai`, `claude` (Anthropic), `gemini` (Google), `mcp`, `typescript`/`python`, `postgres`/`github` as example tools, mono JSON/code panels, KaTeX-free (no equations needed).
- **TTS Pronunciation / Voice Notes:** Say "M C P" or spell out "Model Context Protocol" once then "M C P"; write "JSON" as normal text (Chatterbox reads it fine, Whisper may transcribe "Jason" — avoid anchoring cues on it); avoid ALL-CAPS in narration; say "tool calling" and "function calling" as normal words; proper nouns OpenAI, Anthropic, Gemini, Claude, Spokio (Whisper transcribes Spokio as "Spokeo", benign non-cue). No custom `--voice` override — use default voice in `~/.mycli/.env`.

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[OpenAI Function Calling Guide](https://platform.openai.com/docs/guides/function-calling)** — Defines function/tool calling, the 5-step tool calling flow, tool definition fields (`type`, `name`, `description`, `parameters`, `strict`), JSON Schema parameters, best practices (<20 initial functions, enums, intern test, don't fill known arguments), tool search, and loop deadlines/timeouts.
- **[Anthropic Tool Use Overview](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview)** — Client vs. server tools, `tool_use`/`tool_result` round trip, `stop_reason: "tool_use"`, `tool_choice`, strict tool use, and token accounting for tool definitions and blocks.
- **[Anthropic — How Tool Use Works](https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works)** — The tool-use contract ("the model never runs anything on its own"), client agentic loop, server-side loop, when to use tools vs. not, and the regex-extraction rule of thumb.
- **[Gemini API Function Calling](https://ai.google.dev/gemini-api/docs/function-calling)** — Three use cases (take actions, augment knowledge, extend capabilities), function declaration schema, best practices (strong typing, 10–20 active tools max, validate calls, error handling, security).
- **[Model Context Protocol Specification 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25)** — Open protocol built on JSON-RPC 2.0; hosts/clients/servers; resources, prompts, tools; security and trust principles (user consent, tool safety, untrusted descriptions/annotations).
- **[JSON Schema — What is JSON Schema?](https://json-schema.org/overview/what-is-jsonschema)** — Declarative language for defining structure and constraints for JSON data; latest version 2020-12.
- **[Berkeley Function Calling Leaderboard (BFCL V4)](https://gorilla.cs.berkeley.edu/leaderboard.html)** — Independent benchmark evaluating function calling accuracy (AST matching, multi-turn, agentic evaluation); reference only, no stale scores quoted.
