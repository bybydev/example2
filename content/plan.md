# Video Plan — LLM Structured Outputs Explained

> **Step 0 Output (Persisted Handoff):** Locked in Auto Mode before Step 1. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** How LLM structured outputs actually work — from JSON Schema to constrained decoding, and where the guarantees stop.
- **Core Thesis:** Structured outputs are not a prompting trick. Your JSON Schema is compiled into a grammar, and at every token step the decoder masks out every token that would break that grammar. That guarantees *shape* (valid JSON that matches the schema), not *truth* — so production systems still design schemas for reasoning and validate semantics in application code.
- **Why Now / Misconception:** Most developers equate "JSON mode" with "structured outputs" and assume schema-constrained generation guarantees correct content. In reality: JSON mode guarantees only parseable JSON (not your schema), and every major provider supports only a *subset* of JSON Schema — some constraints are silently ignored at decode time. Research also shows strict output formats can degrade reasoning quality, especially when the schema forces an answer before the reasoning.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Application and AI engineers shipping LLM features (extraction, classification, agents, tool calling) who have hit broken JSON, missing fields, or schema edge cases in production.
- **Assumed Baseline:** Knows what an LLM API call is, has seen JSON, has written at least one function/tool call or response format. No compiler or automata theory required.
- **Unpacked From Scratch:** Why prompting fails; the difference between JSON mode and schema-constrained decoding; how a JSON Schema becomes a grammar; how token masking works step by step (CFG vs. FSM); why tokenizers make this tricky; where schema subsets and reasoning trade-offs bite; a concrete production playbook.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~8–9 min — matches the depth of a 7-chapter technical explainer at ~175 spoken words/min including clip/chapter padding.
- **Total Word Budget:** ~1,280 words across 15 paragraphs (every paragraph strictly under 40s / ≤ 100 words for Chatterbox TTS safety).

| # | Chapter ID | Focus | Paragraphs | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: | ---: |
| 1 | `01-hook` | Broken JSON → "it's not a prompt problem, it's a token mask" (25–45s, < 60s before brand sting) | 1 | ~95 | ~0:33 |
| 2 | `02-schema-gap` | Why prompting & JSON mode fall short; what structured outputs actually guarantee | 3 | ~270 | ~1:33 |
| 3 | `03-grammar-mask` | Schema → grammar → per-token mask; CFG vs. FSM; token boundaries & schema caching | 3 | ~275 | ~1:34 |
| 4 | `04-guarantees-limits` | Shape ≠ truth; schema subsets & silent ignores; reasoning penalty & distribution distortion | 3 | ~275 | ~1:34 |
| 5 | `05-production-playbook` | Schema design for reasoning; validation & retries; choosing hosted vs. open-weight engines | 3 | ~255 | ~1:27 |
| 6 | `06-recap` | Three-sentence recap of the mental model | 1 | ~80 | ~0:27 |
| 7 | `07-outro` | Spokio Studio CTA (like, subscribe, comment, see you next time) | 1 | ~27 | ~0:09 (+ padding) |
| | **Total** | **7 chapters** | **15 paras** | **~1,277** | **~7:00 spoken → ~8–9 min finished** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Pain Point + Reframe.
- **First 30s Payoff:** "Ask a model for JSON and you get markdown fences, a trailing comma, or an invented field. Prompting harder is a soft constraint. The real fix is a mask: at every token, any token that would break your schema has its probability set to zero." Visually: a stream of broken JSON tokens colliding with a glowing mask, then snapping into schema-valid tokens.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - **The gap:** prompt-only formatting vs. JSON mode vs. schema-constrained structured outputs (OpenAI docs/launch, Anthropic, Gemini).
  - **The mechanism:** JSON Schema → grammar (CFG / FSM), per-token validity check, logits masked to zero for invalid tokens, schema compilation & caching.
  - **The limits:** syntactic validity ≠ semantic truth; refusals / `max_tokens` truncation; unsupported or silently ignored schema keywords; the format-restriction reasoning penalty and key-order fix; distribution distortion from greedy grammar masking.
  - **The playbook:** design schemas that work (required + nullable, enums, reason-then-answer ordering, separate reasoning/thinking), validate business rules in code, retry with errors, choose hosted vs. open-weight backends (vLLM / XGrammar / Guidance / Outlines / llama.cpp GBNF).
- **Intentional Skips (Keep Narrative Focused):**
  - Fine-tuning for JSON / grammar-aware training — worth a mention only, not a section.
  - Full formal automata/CFG theory and parser implementation details.
  - Provider-by-provider SDK code tutorials — keep API names visual, not narrated walkthroughs.
  - Exact price/latency benchmarks across providers (fast-moving and context-dependent).
  - Non-JSON grammars like SQL or code generation — use only as a one-line aside.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** Calm, engineering-blueprint explainer. The recurring motif is **the mask**: a glowing token grid where invalid next tokens get pushed to zero while valid ones survive. **Cyan** = valid path / schema / structured outputs, **Rose** = invalid tokens / broken JSON / failure modes, **Amber** = trade-offs, schema subsets, reasoning cost, **Emerald** = validated, production-ready wins. Recurring visual objects: raw JSON schema card, grammar rails, token-probability bars, a "SHAPE ✓ / TRUTH ?" split stamp.
- **Verified Benchmarks / Key Numbers:**
  - OpenAI launch (Aug 6, 2024): `gpt-4o-2024-08-06` with Structured Outputs scores **100%** on their complex JSON-schema-following eval vs. **< 40%** for `gpt-4-0613` — source #1.
  - OpenAI schema compilation: first request with a new schema incurs latency; typical schemas take **under 10 seconds** to process, complex ones up to **a minute**, then cached — source #1.
  - OpenAI docs: JSON mode ensures valid JSON but **does not guarantee schema adherence**; strict mode requires all fields `required` + `additionalProperties: false` — source #2.
  - Anthropic: schemas compiled into grammars, cached up to **24 hours** since last use; parse only when `stop_reason` is `end_turn`; enum/const values can come back with different capitalization — source #3.
  - Gemini: compiles JSON Schema into a state machine; `minLength`, `maxLength`, `minProperties`, `maxProperties`, `uniqueItems`, `contains` are **not enforced** during constrained decoding and are stripped/ignored — source #4.
  - llama.cpp GBNF: converts a subset of JSON Schema; unsupported features are **skipped silently**; the schema constrains output but is **not injected into the prompt** — source #5.
  - "Let Me Speak Freely?" (Aug 2024): significant reasoning decline under format restrictions; stricter formats degrade more. GSM8K with schema constraint: Claude 3 Haiku **86.5 → 23.4**, GPT-3.5 Turbo **76.0 → 49.3**; 100% of GPT-3.5 JSON-mode responses put the `answer` key before `reason`, skipping step-by-step reasoning — source #6.
  - Grammar-Aligned Decoding (NeurIPS 2024): greedy grammar-constrained decoding can **distort the model's distribution**, producing grammatical but low-likelihood outputs — source #7.
  - JSONSchemaBench (Jan 2025): **10K real-world JSON schemas**, 6 constrained-decoding frameworks evaluated on efficiency, constraint coverage, and output quality — source #8.
  - XGrammar: vendor reports **near-zero overhead** in JSON generation and is the default structured-generation backend for vLLM, SGLang, TensorRT-LLM, and MLC-LLM — source #9 (attributed as vendor claim).
  - vLLM: supports `json`, `regex`, `choice`, `grammar`, `structural_tag` via XGrammar or Guidance; for reasoning models constraints apply after the reasoning-end boundary — source #10.
- **Key Visual Assets:** Recurring token-grid + mask diagram; JSON Schema card → CFG/FSM rail → token-probability bars (valid vs. masked-to-zero); a falsified `minLength` constraint panel; GSM8K text-vs-JSON bar chart (Claude 3 Haiku 86.5 vs. 23.4, GPT-3.5 Turbo 76.0 vs. 49.3); "SHAPE ✓ / TRUTH ?" split stamp; production playbook checklist; key-order comparison (`{"answer": ..., "reasoning": ...}` vs. `{"reasoning": ..., "answer": ...}`). No external logos required — use text labels/wordmarks only, no custom assets needed.
- **TTS Pronunciation & Caption Pairs:**
  - `X grammar` → **XGrammar**
  - `V L L M` → **vLLM**
  - `llama dot c p p` → **llama.cpp**
  - `G B N F` → **GBNF**
  - `S G Lang` (visual only, not spoken) → **SGLang**
  - `JSON` → **JSON** (spoken "jay-son"); `JSON Schema` → **JSON Schema**
  - Avoid ALL-CAPS acronym cues; cue anchors use ordinary words only. Numbers spoken naturally (`one hundred percent` → caption `100%`, `ten thousand` → caption `10,000`).

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[Introducing Structured Outputs in the API — OpenAI](https://openai.com/index/introducing-structured-outputs-in-the-api/)** — Launch post (Aug 6, 2024): 100% eval reliability vs. <40% for gpt-4-0613, schema → CFG compilation, per-token logit masking to 0, first-request schema latency (<10s typical, up to a minute complex), CFG vs. FSM/recursion.
- **[Structured model outputs — OpenAI API Guide](https://platform.openai.com/docs/guides/structured-outputs)** — Structured Outputs vs. JSON mode table (JSON mode does not guarantee schema), supported JSON Schema subset (all fields required, `additionalProperties: false`, unsupported composition keywords), refusals/incomplete/business-rule validation.
- **[Structured outputs — Anthropic Claude Docs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)** — `output_config.format` JSON outputs, grammar compilation & 24h schema caching, first-request latency, parse only on `end_turn`, extra system prompt tokens, enum/const casing caveat.
- **[Structured outputs — Google Gemini API Docs](https://ai.google.dev/gemini-api/docs/structured-output)** — JSON Schema subset, state-machine compilation, unenforced/ignored constraints (`minLength`, `maxLength`, `uniqueItems`, etc.), state/branching limits, validate values in app.
- **[GBNF Guide — llama.cpp](https://github.com/ggml-org/llama.cpp/blob/master/grammars/README.md)** — GBNF grammar format; JSON Schema → GBNF subset; unsupported features skipped silently; schema not injected into prompt.
- **[Let Me Speak Freely? — Tam et al., arXiv:2408.02442](https://arxiv.org/abs/2408.02442)** — Format restrictions degrade reasoning; stricter formats hurt more; GSM8K table & key-order effect; classification can improve.
- **[Grammar-Aligned Decoding — Park et al., NeurIPS 2024, arXiv:2405.21047](https://arxiv.org/abs/2405.21047)** — Grammar-constrained decoding distorts output likelihoods; outputs grammatical but low-quality.
- **[JSONSchemaBench — Geng et al., arXiv:2501.10868](https://arxiv.org/abs/2501.10868)** — 10K real-world JSON schemas benchmark across Guidance, Outlines, llama.cpp, XGrammar, OpenAI, Gemini; efficiency, coverage, quality.
- **[XGrammar — mlc-ai/xgrammar](https://github.com/mlc-ai/xgrammar)** — CFG-based structured generation engine; near-zero overhead claim; default backend for vLLM, SGLang, TensorRT-LLM, MLC-LLM.
- **[Structured Outputs — vLLM Docs](https://docs.vllm.ai/en/latest/features/structured_outputs.html)** — `structured_outputs` json/regex/choice/grammar/structural_tag, XGrammar & Guidance backends, reasoning-boundary behavior.
- **[Outlines — dottxt-ai/outlines](https://github.com/dottxt-ai/outlines)** — FSM/regex/CFG/JSON-schema guided generation; "Efficient Guided Generation for LLMs" (Willard & Louf, arXiv:2307.09702).
