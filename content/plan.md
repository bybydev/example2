# Video Plan — LLM Tokens Explained

> **Step 0 Output (Persisted Handoff):** Created in Step 0 and locked in Auto Mode before Step 1. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).
> **Topic source:** Project title `LLM Tokens Explained` (`.mycli/project.yml`, `video.config.json`, `package.json`). Research verified **2026-12-18**.

---

## 1. Topic Angle & Core Thesis
- **Topic:** LLM tokens — what they are, how byte pair encoding builds them, and why they drive context limits, API pricing, and classic model quirks.
- **Core Thesis:** A language model never reads letters or words; it reads **tokens** — subword chunks produced by byte pair encoding, mapped to integer IDs and embedding vectors. Every context-window limit, price tag, and odd failure (the "strawberry" letter-count test, multilingual cost gaps, arithmetic slips, model-upgrade cost surprises) follows from that single fact.
- **Why Now / Misconception:** Most people treat a token as "about a word" (it is not — spaces, capitalization, language, and even model version change the count). In December 2026 this is more visible than ever: Anthropic documents that Claude 4.7+ tokenizers produce **roughly 30% more tokens for the same text** than earlier Claude models, and Gemini 4 shares a single **1,048,576-token** context window across input, thinking, and output. Developers who float between models or languages can be surprised by both bills and context overflow.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Developers building with LLM APIs, AI-curious engineers, and technical product/PM viewers who see "per million tokens" on every pricing page and want a durable mental model.
- **Assumed Baseline:** Comfort with the idea that an LLM predicts text and has a context window; no prior knowledge of tokenizers, BPE, embeddings, or API billing mechanics required.
- **Unpacked From Scratch:** Token ≠ word/character; tokenizer → integer IDs → embedding vectors; byte pair encoding merges; why common words compress and rare words split; context-window budgeting; input vs cached input vs output vs reasoning token pricing; multilingual token inflation; why letter counting and digit arithmetic are hard; recounting when tokenizers change.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~5.5–6 minutes (natural depth for one focused concept; ~175 spoken words per finished minute including clip padding + 2.0s brand sting after the hook).
- **Total Word Budget:** ~880–940 words across 6 chapters / 8 paragraphs.

| # | Chapter ID | Focus | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: |
| 1 | `01-hook` | Opening paradox: strawberry letter count, language price gap, model-upgrade token shift → thesis that LLMs read tokens (25–45s, `<60s` before brand sting) | ~100 | ~0:38 |
| 2 | `02-not-words` | What a token is: character/word/punctuation chunks, spaces & case, IDs → vectors, next-token prediction | ~125 | ~0:48 |
| 3 | `03-bpe` | Byte pair encoding: bytes → frequent-pair merge → vocabulary slots; real text splits, leading spaces, vocab growth (~50k → ~200k), model-version shifts | ~235 | ~1:28 |
| 4 | `04-consequences` | Context window + pricing tiers (input/cached/output/reasoning); multilingual tax, letter counting, digit chunking, tokenizer updates | ~285 | ~1:45 |
| 5 | `05-recap` | Dedicated recap of the mental model (separate paragraph) | ~75 | ~0:30 |
| 6 | `06-outro` | Spokio Studio CTA `<OutroScene />` (separate paragraph) | ~25 | ~0:12 |
| **Total** | **6 chapters** | **8 paragraphs** | **~845–900** | **~5:20 + padding/sting ≈ 5:50–6:10** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox / misconception stack.
- **First 30s Payoff:** Ask an LLM how many times the letter **r** appears in **strawberry** → it may stumble. Translate the same question into another language → **price can multiply**. Upgrade the model → **the same sentence can become more tokens** (~30% more on Claude 4.7+ tokenizers). None of that is a reasoning bug: models read **token chunks**, not letters or words — which immediately explains context limits, API bills, and strange model behavior.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - Token = subword chunk (character, word piece, whole word, punctuation); spaces and capitalization matter; tokens are not words.
  - Tokenizer → integer IDs → embedding vectors → self-attention predicts next token.
  - Byte pair encoding: start from bytes, count frequent neighboring pairs, merge, repeat; vocabulary builds common words/pieces as single tokens; rare words split into reusable pieces; lossless/reversible.
  - Consequences: context window budgets (input + output + reasoning), per-million pricing with input/cached/output tiers, multilingual token inflation (up to 15×), letter-counting/digit arithmetic quirks, tokenizer changes across model versions, pin to the tokenizer you are billed with.
- **Intentional Skips (Keep Narrative Focused):**
  - Full BPE math/training code, SentencePiece/Unigram vs WordPiece taxonomy — mention only that token rules differ across model families.
  - LLM architecture/transformer math deep dive — only the token → ID → vector → prediction bridge.
  - Prompt-engineering tips beyond "count with the right tokenizer, leave room, cache prefixes" — keeps the video conceptual.
  - Fine-tuning, embeddings pricing, image/video generative modalities details — shown only as a quick "multimodal tokens exist" footnote if needed (not narrated).

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** Calm, engineering-workbench explainer — "text under a microscope". Sentences physically break into token tiles; tiles flip to integer IDs, then to glowing vector grids; a BPE conveyor merges adjacent pieces into vocabulary slots; a stacked context-window bar and per-million price cards visualize limits and bills. Bespoke SVG diagrams, not a card-grid slide deck.
- **Semantic Color Coding (consistent across chapters):**
  - **Cyan `#38BDF8`** — tokens/tokenizer/representation (core concept, input tokens).
  - **Emerald `#34D399`** — compression wins, common vocabulary slots, caching savings, correct counting/takeaways.
  - **Amber `#F59E0B`** — cost/output/reasoning tokens, multilingual tax, price pressure.
  - **Rose `#FB7185`** — quirks/failures/limits: hidden letters, token inflation, count-change warnings.
- **Verified Benchmarks / Key Numbers (checked 2026-12-18):**
  - English rules of thumb: 1 token ≈ 4 characters ≈ ¾ word; 100 tokens ≈ 75 words — **OpenAI Help Center #1** (Gemini docs give ~4 chars/token, 100 tokens ≈ 60–80 English words — **#6**).
  - OpenAI encodings: GPT-2 ~50k vocab (`gpt2` 50,257), GPT-4-era ~100k (`cl100k_base`), newer ~200k (`o200k_base`) — **tiktoken source #2**. Same text can produce different token counts by model/encoding/language — **#1**.
  - BPE: reversible/lossless, works on arbitrary text, ~4 bytes per token on average, common subwords like `encod` + `ing` — **tiktoken README #2**; BPE subword tokenization introduced for NMT by Sennrich et al. 2016 — **#7**.
  - Anthropic tokenizer update: Claude 4.7+ (and Mythos/Fable 5.x) tokenizer produces **≈30% more tokens for the same text** than Claude 4.6 and earlier — **#3, #4**.
  - Pricing per 1M tokens (Standard, Dec 2026): Claude Sonnet 5.5 = **$2 input / $0.10 cache hit (0.05×) / $10 output** — **#4**; GPT-6.1 Terra = **$1 input / $0.05 cached input / $5 output** — **#5**. Output usually costs several times input; lower per-token price can still lose if tokenization inflates count — **#1**.
  - Reasoning tokens are billed as output and count toward limits — **#1**; Gemini 4 models share a **1,048,576-token** window across input, thinking, and output — **#6**.
  - Multilingual tax: 17 tokenizers evaluated; same text translated across languages can need **up to 15× tokens**, affecting cost, latency, and context room — **#8**.
  - Multimodal tokens (not narrated, optional on-screen chip): Gemini counts an image ≤384px as 258 tokens, audio ~32 tokens/sec — **#6**.
- **Key Visual Assets:** Custom SVG token strip (`red Red  red!`), ID/vector flip tiles, BPE merge conveyor + vocabulary shelf, context-window stacked bar, pricing comparison cards (Claude Sonnet 5.5 vs GPT-6.1 Terra, labeled "Dec 2026"), multilingual token-multiplier bar chart, strawberry letter-mask diagram, model-version tokenizer gauge. No external chapter bitmaps required; use lucide icons + `TOKENS`.
- **TTS Pronunciation / Voice Notes:**
  - Say **"byte pair encoding"** in narration (not the acronym "BPE") to avoid letter-by-letter TTS artifacts; show `BPE` on screen only.
  - Say **"Claude Sonnet five point five"**, **"GPT six point one Terra"** (or refer generically to "one current Claude model" / "a mid-tier OpenAI model"); digits appear on screen with "as of Dec 2026".
  - "Anthropic" = an-THROP-ik (default voice should handle; not used as a `cueFrame` target).
  - "tiktoken" appears on screen only, not in narration.
  - Outro uses the standard "Spokio Studio" line (Whisper may transcribe "Spokio" as "Spokeo" — benign non-cue diff).
  - Default voice in `~/.mycli/.env`; no `--voice` override.

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[OpenAI Help Center — Understanding and counting tokens](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens)** — token ≠ word; ~4 chars / ¾ word / 100 tokens ≈ 75 words; spaces & capitalization matter; input vs output vs cached vs reasoning tokens; context window & output limits; model/encoding/language token-count differences; lower price per million can lose to tokenization differences; token counting tools.
- **[openai/tiktoken — GitHub repository & encodings source](https://github.com/openai/tiktoken)** (vocab/encoding definitions: [openai_public.py](https://github.com/openai/tiktoken/blob/main/tiktoken_ext/openai_public.py)) — BPE tokenizer; reversible/lossless; arbitrary text; ~4 bytes per token; `encod` + `ing` subword example; `gpt2` / `cl100k_base` / `o200k_base` encodings and relative vocab sizes.
- **[Anthropic — Token counting](https://platform.claude.com/docs/en/build-with-claude/token-counting)** — `count_tokens` endpoint; token counts are estimates; **Claude 4.7+ & Mythos/Fable 5.x tokenizer produces ≈30% more tokens for the same text** than earlier models; recount per target model.
- **[Anthropic — Pricing](https://platform.claude.com/docs/en/about-claude/pricing)** — per-MTok pricing (Claude Sonnet 5.5: $2 input / $0.10 cache hit / $10 output); prompt caching multipliers; tokenizer update note and FAQ.
- **[OpenAI API Pricing](https://developers.openai.com/api/docs/pricing)** — per-1M-token Standard rates (GPT-6.1 Terra: $1 input / $0.05 cached input / $5 output), cached input differences, output premium.
- **[Google Gemini API — Understand and count tokens](https://ai.google.dev/gemini-api/docs/tokens)** — token ≈ 4 chars, 100 tokens ≈ 60–80 English words; vocabulary/tokenization; `count_tokens`; multimodal token units (image ≤384px = 258 tokens, audio 32 tokens/sec, video ~100 tok/s); Gemini 4 single 1,048,576-token context across input/thinking/output.
- **[Sennrich, Haddow & Birch (2016) — Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909)** — introduces BPE-based subword units for open-vocabulary neural MT (ACL 2016).
- **[Petrov, La Malfa, Torr & Bibi (NeurIPS 2023) — Language Model Tokenizers Introduce Unfairness Between Languages](https://arxiv.org/abs/2305.15425)** ([project page](https://aleksandarpetrov.github.io/tokenization-fairness)) — 17 tokenizers; up to **15×** tokenization length differences for the same text across languages; impact on cost, latency, and context; 4×+ differences even for character/byte-level models.
