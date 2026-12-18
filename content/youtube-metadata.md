# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**LLM Tokens Explained: Why AI Reads Chunks, Not Words**

### Alternative A/B Title Ideas
- **A (curiosity / paradox):** Why AI Can't Count the R's in Strawberry (Tokens Explained)
- **B (concrete metric / comparison):** LLM Tokens Explained: 15× Language Gaps & Real API Bills
- **C (outcome / developer takeaway):** Stop Guessing Token Costs: LLM Tokens Explained for Developers

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column layout — giant 3-line headline **"TOKENS / NOT / WORDS"** on the left (crisp white with `accentRose` `NOT` pop + small "LLM TOKENS EXPLAINED" cyan eyebrow), paired on the right with a bespoke illustration of `strawberry` (the three r's highlighted rose) splitting via a cyan connector into cyan/emerald token tiles **`straw` + `berry`**, captioned "Two tokens · not ten letters".
- **A/B/C variants (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B (stat clash):** Centered huge amber **"15× MORE TOKENS"** hook with "Same sentence · another language" eyebrow and English vs translated bar comparison — tests the multilingual-tax angle.
  - **Variant C (curiosity-gap editorial):** Centered **"WHY AI CAN'T COUNT R'S"** headline (white + `accentRose`) above a row of `strawberry` letter tiles with the three r's highlighted — tests the strawberry letter-counting hook.
- **Safe zone:** Bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) verified clear on all 3 variants; palette reuses `TOKENS` / `TONE_STYLES`.

---

## Description (Copy-Paste Ready)

```text
Ask an LLM how many r's are in "strawberry" and it may stumble. Translate the same question into another language and the price can multiply. Upgrade the model and the exact same sentence can become more tokens. None of that is a reasoning bug — language models never read letters or words the way we do.

This video breaks down what tokens actually are: how byte pair encoding builds a vocabulary from bytes and frequent pairs, how tokens become integer IDs and embedding vectors, and why tokens set context limits, API bills, model quirks, and multilingual cost gaps. You'll also see real December 2026 per-million pricing for Claude Sonnet 5.5 and GPT-6.1 Terra, how tokenization changes across model versions, and why you should always count with the exact tokenizer you plan to use.

Chapters:
00:00 Hook
00:31 Tokens, Not Words
01:07 Byte Pair Encoding
02:15 Why Tokens Matter
03:36 Recap
04:03 Outro

Key Takeaways:
• LLMs don't read letters or words — they read tokens, subword chunks built by byte pair encoding.
• Each token maps to an integer ID and then to a vector the transformer attends over.
• Tokens drive everything downstream: context-window limits, input / cached input / output / reasoning-token pricing, letter-counting and digit-arithmetic quirks, and multilingual cost gaps (up to 15× more tokens for the same sentence).
• Token counts vary by language and model version (Claude 4.7+ tokenizers produce roughly 30% more tokens than earlier models) — count with the target tokenizer instead of reusing an old estimate.

References & Links:
• OpenAI Help Center — Understanding and counting tokens: https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens
• openai/tiktoken — BPE tokenizer source & encodings: https://github.com/openai/tiktoken (encoding definitions: https://github.com/openai/tiktoken/blob/main/tiktoken_ext/openai_public.py)
• Anthropic — Token counting: https://platform.claude.com/docs/en/build-with-claude/token-counting
• Anthropic — Pricing: https://platform.claude.com/docs/en/about-claude/pricing
• OpenAI API Pricing: https://developers.openai.com/api/docs/pricing
• Google Gemini API — Understand and count tokens: https://ai.google.dev/gemini-api/docs/tokens
• Sennrich, Haddow & Birch (2016) — Neural Machine Translation of Rare Words with Subword Units: https://arxiv.org/abs/1508.07909
• Petrov, La Malfa, Torr & Bibi (NeurIPS 2023) — Language Model Tokenizers Introduce Unfairness Between Languages: https://arxiv.org/abs/2305.15425 (project page: https://aleksandarpetrov.github.io/tokenization-fairness)

#LLMTokens #BytePairEncoding #LLM
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
llm tokens,tokens explained,byte pair encoding,tokenizer,bpe tokenizer,how llms work,llm api pricing,context window,token counting,gpt tokenizer,claude tokenizer,ai explained,llm explained,chatgpt tokens,ai pricing,prompt engineering,tiktoken,machine learning,developer tutorial,llm basics
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above
- **Thumbnails:** Primary `out/thumbnail.png` + Test & Compare variants `out/thumbnail-b.png` / `out/thumbnail-c.png`
- **Pinned Comment Idea:**
  > What token-count surprise have you hit in production — a language blow-up, a model upgrade, or a "simple" prompt that cost way more than expected? Drop your tokenizer story below 👇 Try `tiktoken` or your provider's `count_tokens` endpoint on the exact prompt you care about!
- **End Screen:** Clean right-hand end-screen area is reserved in the closing chapter (Outro) for YouTube end-screen cards.
