# YouTube Publish Metadata

## Recommended Title
**AI Quantization Explained: How 140 GB Models Shrink to 35 GB**

### Alternative A/B Title Ideas
- Why Throwing Away 75% of an LLM's Bits Barely Hurts Intelligence
- AI Quantization Explained (FP16, INT4, GGUF Q4_K_M, AWQ, GPTQ & FP8)
- How Local AI Actually Runs: Memory Bandwidth, Outliers & 4-Bit Quantization

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** `140GB → 35GB · 4-BIT AI EXPLAINED` paired with a high-contrast `70B FP16 (140 GB)` → `-75% BITS · QUANTIZE` → `Q4_K_M 4-BIT (35 GB)` compression stack on the right.
- **Safe zone:** Bottom-right `250×110` corner (`x:1030..1280, y:610..720`) is kept unobstructed for YouTube's duration badge.

---

## Description (Copy-Paste Ready)

```text
How does a 70-billion-parameter LLM shrink from 140 GB down to roughly 35 GB — running smoothly on a single workstation while keeping nearly 99% of its quality?

In this visual engineering breakdown, we demystify AI quantization from first principles: why LLM token generation is throttled by VRAM memory bandwidth, how floating-point weights map onto 8-bit and 4-bit integer grids using scale factors and zero-points, why extreme outliers break naive quantization (and how group scaling, SmoothQuant, GPTQ, and AWQ fix them), plus when to pick GGUF Q4_K_M, FP8, QAT, and KV-cache quantization in the real world.

Chapters:
00:00 Hook
00:41 The Memory Wall
01:56 Bit-Level Mechanics
03:56 Outliers & Modern Precision Tricks
05:58 PTQ, QAT & The KV Cache
07:20 Real-World Formats & Decision Guide
09:00 Recap
09:38 Outro

Key Takeaways:
• Autoregressive token generation is memory-bandwidth bound — shrinking weights from 16-bit to 4-bit cuts VRAM usage by 4× and directly lifts decode speed.
• Extreme weight and activation outliers are the true enemy of low-bit precision; block-wise scaling, SmoothQuant, GPTQ, and AWQ tame them with minimal overhead.
• Start with GGUF Q4_K_M (or Q5_K_M / Q6_K) for local single-GPU setups, FP8 (W8A8) or AWQ for high-batch cloud serving, and enable FP8/INT8 KV-cache quantization for long contexts — always validated on real task evals, not perplexity alone.

#AIQuantization #LLM #MachineLearning #LocalAI #GGUF
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
ai quantization explained,llm quantization,4-bit quantization,gguf q4_k_m,awq vs gptq,smoothquant,fp16 vs int4,fp8 quantization,kv cache quantization,ptq vs qat,local llm,ollama,llama.cpp,vram memory bandwidth,ai engineering,machine learning systems,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Exact timestamps copied from `content/youtube-chapters.txt` into the Description above
- **Pinned Comment Idea:**
  > What quantized model + format combo are you running right now (e.g., Q4_K_M in Ollama, AWQ/FP8 on vLLM, or something else), and have you noticed any subtle drops on coding or JSON tasks?
- **End Screen:** Chapter 08 (`08-outro`) uses `<OutroScene />` with unobstructed right-hand `680×360` end-screen card safe zones.
