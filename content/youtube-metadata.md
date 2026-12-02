# YouTube Publish Metadata

## Recommended Title
**AI Agent Harness Explained: Why the Runtime Matters More Than the Prompt**

### Alternative A/B Title Ideas
- Same LLM, Wildly Different Results: Inside Modern AI Agent Harnesses
- Stop Prompt Engineering — Build a Better AI Agent Harness Instead
- How Claude Code, Cursor & Codex Actually Work Under the Hood (Agent Harnesses)

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** Bold `AI AGENT HARNESS` display headline with `SAME LLM · MASSIVE GAP` pill (`BARE 22% → HARNESS 78%`), paired with a high-contrast concentric `LLM` core + 4-layer Harness Ring (`LOOP`, `TOOLS`, `CONTEXT`, `SANDBOX`) on the right.
- **Safe zone:** Right focal ring is lifted (`marginBottom: 82`) so YouTube's bottom-right duration badge (`1030–1280 × 610–720`) stays completely unobstructed.

---

## Description (Copy-Paste Ready)

```text
Give the exact same frontier LLM the exact same coding task inside two different setups, and one loops in circles while the other ships a verified working patch. The difference isn't the neural network weights — it's the AI agent harness wrapped around it.

In this architectural deep dive, we break down every layer of a modern AI agent harness (like Claude Code, Cursor, and Codex): the core reason-and-act loop, ergonomic tool schemas, context compaction and KV-cache prefix stability, deterministic verification loops, layered sandboxing, isolated sub-agents, and how to avoid over-scaffolding as models get smarter.

Chapters:
00:00 The Harness Difference
01:03 The Core Loop & Tool Runtime
02:52 Context & State Management
04:41 Verification & Self-Correction
06:06 Sandboxing & Blast-Radius Control
07:32 Sub-Agents & Context Isolation
08:55 Thin vs. Thick Harnesses
10:23 Recap & Outro

Key Takeaways:
• Tool schemas are the model's UI — a small, surgical toolkit with actionable error shaping beats 40 overlapping tools.
• Protect the attention budget with compaction, external scratchpads, append-only KV-cache prefixes, and progressive skill disclosure.
• Fast deterministic verifiers (types, linters, tests) + doom-loop breakers often beat raw model size coding blind.
• Contain shell blast radius with layered sandboxes, credential proxies, and tiered human approval gates.
• Isolate exploration noise with focused sub-agents, and keep orchestration thin so your harness scales with every new model release.

#AIAgents #AgentHarness #SoftwareEngineering #ContextEngineering #LLM
```

---

## Tags (Copy-Paste Comma-Separated — 412 chars, under 500-char limit)

```text
ai agent harness,ai agents explained,agentic ai architecture,claude code architecture,cursor ai architecture,context engineering,kv cache llm,ai coding agents,agent loop react,llm tool calling,ai agent sandbox,multi agent systems,subagents ai,bitter lesson ai,software engineering ai,llm verification loops,ai systems design,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Timestamps copied verbatim from `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > Which layer of an AI agent harness has made the biggest difference in your own builds — tool ergonomics, context compaction, verification loops, or sandboxing? Drop it below!
- **End Screen:** Clean right-hand end-screen card safe zones reserved in `src/chapters/08-outro/index.tsx` via `<OutroScene />`.
