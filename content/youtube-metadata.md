# YouTube Publish Metadata

## Recommended Title
**KV Cache Explained: How LLMs Stream Fast (And Why They Hit a VRAM Wall)**

### Alternative A/B Title Ideas
- Why LLMs Pause, Stream Smoothly, Then Crash at Scale (KV Cache Explained)
- How One Prompt Uses 320 GB of VRAM — KV Cache, GQA, MLA & PagedAttention
- KV Cache Explained Visually: Prefill vs. Decode, VRAM Math, and Prompt Caching

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** Giant 2-line display headline **`KV CACHE EXPLAINED`** (`O(n²) → O(n)` · `TTFT vs. TPOT` + cached `K₁..K₃` / `V₁..V₃` chips) paired with a high-contrast **`320 GB → 40 GB` (`↓ 8× WITH GQA + MLA`)** VRAM collapse graphic on the right.
- **Safe zone:** Bottom-right `250×110` corner is reserved unobstructed (`paddingBottom: 92` on right column) for YouTube's duration badge.

---

## Description (Copy-Paste Ready)

```text
Paste a massive codebase into an LLM and hit enter: it stalls for seconds, then suddenly streams effortlessly — until long context or high concurrency brings the server to its knees. The hidden engine behind all three behaviors is the KV Cache.

In this visual engineering breakdown, we trace how autoregressive generation creates O(n²) redundant work, how causal masking unlocks Key and Value caching, why Prefill and Decode hit completely different hardware bottlenecks, exact VRAM math on a 70B-class model, and the modern breakthroughs (GQA, MLA, PagedAttention, 8-bit quantization, and Prefix Caching) that make production inference scale.

Chapters:
00:00 The Latency Paradox
01:02 The Redundant Math Problem
02:21 Inside the KV Cache
03:53 Prefill vs. Decode
05:31 The Memory Wall
07:02 Shrinking the Cache in the Model
08:37 Serving at Scale
10:11 Recap & Outro

Key Takeaways:
• Causal masking freezes past tokens forever — caching K and V collapses per-step projection math from O(n²) to O(n) (and we never cache Q).
• Prefill is compute-bound (parallel GEMM, governs TTFT), while Decode is memory-bandwidth-bound (sequential GEMV, governs TPOT).
• On a 70B-class model with standard MHA (64 KV heads), a single 128K context consumes ~320 GB of KV cache — over 2× the model weights (~140 GB).
• Grouped-Query Attention (8 KV heads) cuts that exact 320 GB cache 8× down to ~40 GB, and Multi-Head Latent Attention (MLA) compresses K & V even further into a shared low-rank latent vector.
• In production, PagedAttention eliminates VRAM fragmentation, FP8/INT8 KV quantization halves footprint and decode reads, and Prefix Caching turns shared prompts into instant TTFT and steep API discounts.

#KVCache #LLMInference #MachineLearning #vLLM #AIArchitecture
```

---

## Tags (Copy-Paste Comma-Separated — under 500 chars)

```text
kv cache explained,kv cache,llm inference,transformer attention,prefill vs decode,ttft vs tpot,grouped query attention,gqa,multi head latent attention,mla,deepseek mla,pagedattention,vllm,prompt caching,prefix caching,kv cache quantization,llm vram math,memory bandwidth bottleneck,ai engineering,machine learning systems
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Exact timestamps copied from `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > Which part of LLM inference surprised you most — a single 128K MHA prompt taking ~320 GB of VRAM, or how PagedAttention borrows virtual memory straight from operating systems? Drop your thoughts or questions below!
- **End Screen:** `src/chapters/08-outro/index.tsx` mounts `<OutroScene />` with unobstructed right-hand `680×360` end-screen card safe zones.
