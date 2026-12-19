# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**Local LLMs Explained: Why a 2B Model Needs 8 GB**

### Alternative A/B Title Ideas
- **Curiosity / paradox:** Your Laptop Can Run a Local LLM — If You Read These 3 Budgets
- **Concrete metric / comparison:** 4.6 GB Weights, 18 GB Cache: The Real Memory Math of Local LLMs
- **Outcome / developer takeaway:** How to Pick a Local LLM That Fits Your Machine (Without Guessing)

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column split — giant white/rose title stack **"WHY A 2B MODEL NEEDS 8 GB"** with amber/cyan/emerald budget chips on the left; bespoke "Local Ledger" SVG on the right (2B GGUF chip streaming into a memory stack: amber `weights 4.6 GiB`, cyan `KV cache 4.5 GiB` / `144 KiB per token`, hatched `+20%` headroom under a rose dashed `16 GB ceiling`, plus an emerald `tokens/sec` pipe).
- **Variant B (`ThumbnailB` → `out/thumbnail-b.png`) — The Cache Trap:** Stat-clash layout with huge 2-line editorial headline **"SMALL FILE. HUGE CACHE."** (white + rose) above two comparison cards: amber **`4.58 GiB`** weights on disk vs rose **`18 GiB`** KV cache alone at 128K tokens, split by a giant `≠` and a mini cache-overflow bar.
- **Variant C (`ThumbnailC` → `out/thumbnail-c.png`) — 3 Budgets, 1 Machine:** Editorial takeaway layout with giant **"3 BUDGETS. 1 MACHINE."** typography (white + emerald), three numbered ledger strips (`01 Compression`, `02 Memory`, `03 Bandwidth`) on the left, and an emerald **FITS** stamp + laptop ledger illustration on the right.
- **Safe zone:** Bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) is kept clear on all three variants (all focal content ends above `y ≈ 592` or left of `x = 1030`).

---

## Description (Copy-Paste Ready)

```text
A tiny 2-billion-parameter model that needs 8 GB of memory? Local LLMs are not magic — they are three measurable budgets on hardware you already own.

This video breaks down the real math behind running open-weights models locally: how quantization sets the file size, why weights + KV cache + overhead decide whether a model fits, and why memory bandwidth — not raw compute — caps how fast tokens arrive. Using verified numbers from Gemma 4 E2B, Llama 3.1 8B, Qwen3-8B, and the llama.cpp quantization benchmarks, you will learn how to read all three budgets and pick a local model that fits your machine without guessing.

Chapters:
00:00 Why a 2B Model Needs 8 GB
00:31 What Local Really Means
01:10 Bits Per Weight
01:51 The Memory Bill
02:33 Bandwidth, Not Magic
03:25 The Fitting Checklist
04:09 Recap & Outro

Key Takeaways:
• A local model is never just a file: Compression (bits per weight), Memory (weights + KV cache + ~20% headroom), and Bandwidth (bytes read per token) are the three budgets that matter.
• Llama 3.1 8B at Q4_K_M is 4.58 GiB and 4.8944 bits/weight (not 4.0), roughly half of Q8_0's 7.95 GiB; the 4.58 GiB file still cannot fit a long context on an 8 GB machine.
• KV cache scales linearly with context: 2 × 36 layers × 8 KV heads × 128 head_dim × 2 bytes = 144 KiB per token, or 4.5 GiB at 32K tokens and ~18 GiB at 128K on Qwen3-8B.
• Token generation is memory-bandwidth-bound, while prompt processing is compute-bound: Q4_K_M reaches ~71.93 tokens/sec vs F16's ~29.17 tokens/sec on the same llama.cpp benchmark, yet prompt processing stays nearly flat (821.81 vs 923.49 t/s).
• Pick by task, fit all weights comfortably in fast memory, start with Q4_K_M, dial context to what the task needs, measure tokens/sec on your own prompt, and reduce size or context if it spills.

References & Links:
• llama.cpp repository (ggml-org): https://github.com/ggml-org/llama.cpp
• llama.cpp tools/quantize README (quantization table): https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md
• llama.cpp v1.0.0 release blog (Nov 2026): https://huggingface.co/blog/ggml-org/llama-cpp-v1
• Ollama Quickstart docs: https://docs.ollama.com/quickstart.md
• Google Gemma 4 E2B-it model card: https://huggingface.co/google/gemma-4-E2B-it
• Qwen3-8B model card and config: https://huggingface.co/Qwen/Qwen3-8B
• Qwen3.5-0.8B model card (hybrid attention, 262K context): https://huggingface.co/Qwen/Qwen3.5-0.8B
• LM Studio docs: https://lmstudio.ai/docs/app
• Kipply — Transformer Inference Arithmetic: https://kipp.ly/transformer-inference-arithmetic/
• EleutherAI — Transformer Math 101: https://blog.eleuther.ai/transformer-math/

#LocalLLM #LLM #Quantization #llamacpp #Ollama #AI
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
local llm,run llm locally,llama.cpp,ollama,lm studio,gguf,quantization,q4_k_m,q8_0,kv cache,memory bandwidth,local ai,open weights,gpu memory,context window,mixture of experts,gemma 4,qwen3,llama 3.1,how to run local llm,local llm explained,llm memory,llama cpp benchmark,tokens per second
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above (verified identical, starting at `00:00`)
- **Thumbnails:** Primary `out/thumbnail.png`; A/B/C variants `out/thumbnail-b.png` and `out/thumbnail-c.png` for YouTube Test & Compare. Duration badge zone clear on all.
- **Pinned Comment Idea:**
  > What are you running locally right now — model, quant, and context length? Drop your machine's specs and your tokens/sec below, and we can sanity-check the three budgets together. 👇
- **End Screen:** Reserve the right-hand 680×360 card slots in the closing `Recap & Outro` chapter; the reusable outro scene keeps that area clear for YouTube end-screen elements.
