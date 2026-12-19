# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**LLM Structured Outputs Explained: How JSON Schema Becomes a Token Mask**

### Alternative A/B Title Ideas
- **A — curiosity / paradox (pairs with Variant B):** `Valid JSON, Broken Schema: What JSON Mode Actually Guarantees`
- **B — concrete metric / comparison (pairs with Variant C):** `Strict JSON Schemas Cut This Model's Accuracy From 86.5% to 23.4%`
- **C — outcome / developer takeaway (pairs with Primary):** `Stop Prompting for JSON: Constrain the Decoder Instead`

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column split. **Left:** giant 3-line title keywords `STRUCTURED / OUTPUTS / EXPLAINED` in white with **`OUTPUTS`** in `accentRose` (`#FB7185`), cyan `LLM ENGINEERING` eyebrow pill, handwritten amber sub-line "not a prompt — a token mask", and `schema → grammar → mask` sequence. **Right:** glowing cyan `TOKEN MASK` panel (6 token rows: valid tokens with probability bars vs. struck-through masked-to-zero tokens like `confidence`, ```` ```json ````, `,`) layered over an emerald-bordered `response.json` `SCHEMA ✓` card. *Pairs with Recommended Title / Alt C.*
- **Variants (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B — editorial comparison ("PARSEABLE ≠ CORRECT"):** `THE SCHEMA GAP` amber eyebrow, giant white/rose `PARSEABLE ≠ CORRECT` headline, sub-line "JSON mode guarantees valid JSON. Not your schema.", emerald `SYNTAX ✓` vs. rose `CONTRACT ✗` stamps, handwritten "your parser accepts it. your database rejects it.", and a right-side `response.json` card with 3 rose defect rows (renamed key, wrong type, missing field). *Pairs with Alt A.*
  - **Variant C — benchmark stat clash ("STRICT FORMATS HURT REASONING"):** `THE REASONING COST` amber eyebrow, white/rose headline, giant mono stat hero **86.5** (`PLAIN TEXT`, emerald) → **23.4** (`WITH SCHEMA`, rose) for Claude 3 Haiku on GSM8K, `Let Me Speak Freely? · 2024` source tag, and a right-side plain-text-vs-schema bar chart. *Pairs with Alt B.*
- **Safe zone:** Bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) is kept clear on all three variants — every right-side element ends above `y = 610` or left of `x = 1030`.

---

## Description (Copy-Paste Ready)

```text
Ask a model for JSON and watch it improvise: markdown fences, a trailing comma, or a field you never defined. Prompting harder doesn't fix it — the fix is a mask.

This video breaks down how LLM structured outputs actually work under the hood: how your JSON Schema is compiled into a grammar, how the decoder masks every token that would break that grammar at each step, and why that guarantees shape — not truth. You'll also see where JSON mode falls short, which JSON Schema keywords providers silently ignore, how strict formats can hurt reasoning, and a three-part production playbook for shipping structured outputs reliably.

Chapters:
00:00 Hook
00:27 The Schema Gap
01:49 Grammar & Mask
03:21 Guarantees & Limits
04:59 Production Playbook
06:34 Recap
07:01 Outro

Key Takeaways:
• Structured outputs compile your JSON Schema into a grammar and mask invalid next tokens to zero at every decode step — invalid structure is never generated in the first place.
• JSON mode only guarantees parseable JSON, not schema adherence; schema-constrained decoding guarantees shape, not truth.
• Every provider enforces a different subset of JSON Schema, and some unsupported keywords are ignored silently — validate semantics (ranges, cross-field rules, permissions) in your application.
• Strict output formats can degrade reasoning: on GSM8K, Claude 3 Haiku dropped from 86.5 in plain text to 23.4 under a schema constraint.
• Design schemas around how the model thinks (reasoning before answer, scratchpad/thinking fields), validate what the grammar can't, retry with the specific error, and choose hosted vs. open-weight enforcement based on where the model runs.

References & Links:
• Introducing Structured Outputs in the API — OpenAI: https://openai.com/index/introducing-structured-outputs-in-the-api/
• Structured model outputs — OpenAI API Guide: https://platform.openai.com/docs/guides/structured-outputs
• Structured outputs — Anthropic Claude Docs: https://platform.claude.com/docs/en/build-with-claude/structured-outputs
• Structured outputs — Google Gemini API Docs: https://ai.google.dev/gemini-api/docs/structured-output
• GBNF Guide — llama.cpp: https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md
• Let Me Speak Freely? — Tam et al., arXiv:2408.02442: https://arxiv.org/abs/2408.02442
• Grammar-Aligned Decoding — Park et al., NeurIPS 2024: https://arxiv.org/abs/2405.21047
• JSONSchemaBench — Geng et al., arXiv:2501.10868: https://arxiv.org/abs/2501.10868
• XGrammar — mlc-ai/xgrammar: https://github.com/mlc-ai/xgrammar
• Structured Outputs — vLLM Docs: https://docs.vllm.ai/en/latest/features/structured_outputs.html
• Outlines — dottxt-ai/outlines: https://github.com/dottxt-ai/outlines

#LLM #StructuredOutputs #JSONSchema #ConstrainedDecoding #AIEngineering
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
llm structured outputs,structured outputs,json schema,constrained decoding,json mode,token masking,grammar constrained decoding,llm json schema,openai structured outputs,anthropic structured outputs,gemini structured outputs,vllm,xgrammar,outlines,llama.cpp,gbnf,json schema validation,guided generation,llm engineering,ai engineering,function calling,llm output parsing,llm production,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Comments:** Keep enabled (pinned comment below invites war stories about "valid JSON, wrong data" bugs)
- **Captions:** Upload `content/subtitles.srt` (170 cues, timestamps and cue indices preserved, text-polished; in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above (00:00 Hook → 07:01 Outro)
- **Thumbnails:** Upload primary `out/thumbnail.png`; use `out/thumbnail-b.png` and `out/thumbnail-c.png` for YouTube Test & Compare against the paired alternative titles above
- **Pinned Comment Idea:**
  > JSON mode guarantees valid JSON, not your schema — and structured outputs guarantee shape, not truth. What's the nastiest "valid JSON, wrong data" bug you've caught in production? Drop it below. 👇
- **End Screen:** The closing Outro chapter leaves the right 680px clear for YouTube end-screen cards (latest video + subscribe); add the end-screen overlay pointing at the reserved area.
