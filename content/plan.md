# Video Plan — Local LLMs Explained

> **Step 0 Output (Persisted Handoff):** Locked in Auto Mode from primary sources (December 2026). Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** How local LLMs actually run on hardware you own — the real math behind the file size, the memory bill, and the tokens-per-second you should expect.
- **Core Thesis:** A local LLM is not magic and not just "a smaller ChatGPT." It is three measurable budgets on your own machine — **bits per weight** (the quantized file), **working memory** (weights + KV cache + overhead), and **memory bandwidth** (what caps generation speed). Once you can estimate those three, choosing a model stops being guesswork.
- **Why Now / Misconception:** "Local" has become mainstream — llama.cpp hit v1.0.0 in November 2026, Ollama/LM Studio put one-click local chat and OpenAI-compatible endpoints on laptops, and 2026 open models like Gemma 4 and Qwen3.5 ship multimodal, 128K–256K context models built for on-device use. The common mistake is judging a model by its parameter label alone: Gemma 4 "E2B" is 2.3B *effective* parameters yet its Ollama download is about **7.2 GB** and wants **8 GB** of available memory; meanwhile an 8B model at 4-bit is ~4.6 GiB, and its KV cache can add another 4.5 GiB at 32K context.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Curious developers, technical hobbyists, and AI users deciding whether (and how) to run a model on a laptop, Mac, or GPU PC — no ML PhD required.
- **Assumed Baseline:** Comfort with "an LLM predicts tokens"; knows what RAM/VRAM and a GB roughly are; has heard of Llama, Gemma, or Ollama.
- **Unpacked From Scratch:** What "open weights" and local inference mean in practice; GGUF and quantization (bits per weight, Q4_K_M vs Q8_0); the memory equation (weights + KV cache + 1.2× overhead headroom); why token *generation* is memory-bandwidth-bound while prompt *processing* is compute-bound; why "effective" and "active" parameters differ from stored file size.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** **~5.5 min** — enough to work through all three budgets with concrete numbers and a practical checklist, without turning into a benchmark roundup (~175 spoken words/min including padding).
- **Total Word Budget:** **~950 words**

| # | Chapter ID | Focus | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: |
| 1 | `01-hook` | The 2B model that needs 8 GB: paradox + three-budget thesis (25–45s, `<60s`) | ~95 | ~0:33 |
| 2 | `02-why-local` | What "local" actually means; why run one (privacy, offline, no per-token bill, control); the local/hybrid caveat | ~125 | ~0:43 |
| 3 | `03-quantization` | GGUF, bits per weight, Q4_K_M vs Q8_0 vs F16 with verified Llama 3.1 8B sizes; quality trade-off | ~155 | ~0:53 |
| 4 | `04-memory` | Fitting it in memory: weights + KV cache formula (Qwen3-8B worked example) + overhead + context window | ~160 | ~0:55 |
| 5 | `05-speed` | Why generation is memory-bandwidth-bound: llama.cpp Q4_K_M vs F16 t/s; MoE active vs total params; effective params | ~160 | ~0:55 |
| 6 | `06-pick` | Practical checklist: pick by task → fit memory → quant + context dial → measure real t/s → choose runner | ~125 | ~0:43 |
| 7 | `07-outro` | Para 7: Recap of the three budgets. Para 8: Spokio Studio CTA | ~70 | ~0:24 |
| **Total** | **7 chapters** | **8 paragraphs** | | **~950** | **~5:26** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox + concrete numbers.
- **First 30s Payoff:** Open on Gemma 4 **E2B** — labelled 2.3B *effective* parameters — yet Ollama's download is **~7.2 GB** and it recommends **8 GB** of memory. Ask: "If local models are just smaller files, why does a 2-billion-parameter model need eight gigabytes?" Then land the thesis: every local LLM is governed by three budgets — **quantization, memory, and bandwidth** — and this video shows how to read all three in under a minute. Ends on a calm thesis card under the 2s brand sting.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - **Why local / what it means now (2026):** weights + inference on your own hardware; privacy, offline, predictable cost, control; open-weight ecosystems; distinction from cloud fallback/hybrid runners.
  - **File size & quantization:** GGUF format, bits per weight, why Q4_K_M is ~4.9 bits/weight rather than pure 4-bit, measured size difference (Llama 3.1 8B: 4.58 GiB at Q4_K_M vs 14.96 GiB at F16), quality trade-off and how to choose a quant.
  - **Memory fit:** `total ≈ 1.2 × weights + KV cache`; KV cache formula `2 × layers × kv_heads × head_dim × context_tokens × bytes`; worked Qwen3-8B example (144 KiB/token → 4.5 GiB at 32K); context window as a memory dial; hybrid attention / GQA shrink the cache.
  - **Speed:** decode is memory-bandwidth-bound (`tokens/s ≲ memory bandwidth ÷ active bytes read per token`); prompt prefill is compute-bound. Verified llama.cpp Llama 3.1 8B table: Q4_K_M ~71.9 t/s vs F16 ~29.2 t/s generation, while 512-token prompt processing is 821.8 vs 923.5 t/s. MoE (Gemma 4 26B A4B: 25.2B total / 3.8B active) speeds tokens but still stores all weights; Gemma 4 E2B's 2.3B effective / 5.1B with embeddings PLE lookup tables; Qwen3.5-0.8B's hybrid linear-attention stack for 262K native context.
  - **Practical picking checklist + runners:** Ollama, LM Studio (llama.cpp/MLX), `llama-server` OpenAI-compatible endpoint; start with Q4_K_M, leave headroom, measure on your own task.
  - **Separate Recap + CTA:** evergreen, no runtime mentions, no next-video tease.
- **Intentional Skips (Keep Narrative Focused):**
  - Full training/fine-tuning/LoRA pipeline — local *inference* is the topic.
  - Exhaustive benchmark leaderboards and model-vs-model rankings — numbers date quickly and are hardware-dependent.
  - Deep math of speculative decoding / MTP / imatrix algorithms — mentioned only as an optional speed lever in a footnote-level visual, not a chapter.
  - Cloud pricing comparisons and any specific hardware buying guide — keeps video evergreen.
  - Step 8 social launch assets — opt-in only, not started.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** **"The Local Ledger"** — an engineering cost-accounting blueprint. Three recurring semantic-ledger panels: **Quantization** (amber: compressed weight blocks and bit-width scale), **Memory** (cyan: stacked memory bar of weights + KV cache + overhead), **Bandwidth** (emerald: tokens flowing through a pipe whose width is memory bandwidth). Rose marks the traps/ceilings (VRAM overflow, context blow-up, MoE "fits fast ≠ fits small"). Dark blueprint canvas per `src/theme/tokens.ts`, open diagrams directly on the grid, generous negative space, no card-grid slide deck.
- **Verified Benchmarks / Key Numbers (use exact values, cite visually):**
  - **Gemma 4 E2B-it:** 2.3B effective params (5.1B with embeddings incl. PLE tables), 128K context, built for on-device — *Gemma 4 model card*. Ollama `gemma4:e2b`: download ~7.2 GB; recommends 8 GB available VRAM/unified memory; larger context needs more memory; RAM spill works but slower — *Ollama quickstart*.
  - **Gemma 4 26B A4B (MoE):** 25.2B total / 3.8B active; 8 active / 128 total experts + 1 shared; "runs almost as fast as a 4B-parameter model" — *Gemma 4 model card*.
  - **Qwen3.5-0.8B:** 0.8B params, 24 layers, hybrid Gated DeltaNet + Gated Attention (full attention every 4th layer, only 2 KV heads), 262,144-token native context, vision-language — *Qwen3.5-0.8B model card + config.json*.
  - **Llama 3.1 8B quantization table (llama.cpp docs):** F16 16.0005 bpw / 14.96 GiB / 29.17 t/s gen / 923.49 t/s prompt @512; Q8_0 8.5008 bpw / 7.95 GiB / 50.93 t/s / 865.09 t/s; Q4_K_M 4.8944 bpw / 4.58 GiB / 71.93 t/s / 821.81 t/s. Original unquantized size 32.1 GB (F32) in the same README's memory table.
  - **Qwen3-8B KV cache worked example (from official config):** 36 layers, 8 KV heads (32 Q heads, GQA), head_dim 128; fp16 KV = `2 × 36 × 8 × 128 × 2 B = 144 KiB/token` → **4.5 GiB at 32K tokens** (~18 GiB at 128K). Model card: 8.2B params, 32K native context, 32 Q / 8 KV heads.
  - **llama.cpp v1.0.0 (Nov 13, 2026):** 150+ architecture variants, all mainstream speculative decoding methods, MIT license, backends on NVIDIA/AMD/Qualcomm/Arm/IBM/Intel.
  - **Inference memory heuristic:** `total ≈ 1.2 × model memory` (overhead ≤ ~20%) — *EleutherAI Transformer Math 101*.
  - **KV cache & decode roofline:** KV cache stores K and V per token per layer (`2 × layers × kv_heads × head_dim × bytes`); small-batch token generation is memory-bandwidth bound, passing all weights through memory per token — *Kipply, Transformer Inference Arithmetic*.
- **Key Visual Assets:** Bespoke SVG diagrams (no stock screenshots): GGUF block-compression visual (16-bit cells → 4-bit cells + scale factors); stacked memory ledger bar (weights + KV cache + 20% headroom) with a VRAM/RAM ceiling line; bandwidth pipe with token drops; MoE sparse activation grid (25.2B total vs 3.8B lit); E2B effective-vs-embedded table-vs-backbone split; runner stack map (Ollama / LM Studio → llama.cpp/GGUF & MLX). Logos optional from `public/assets/logos/`.
- **TTS Pronunciation / Voice Notes:**
  - Avoid speaking underscores/symbols: show `Q4_K_M` on screen but say "the four-bit mixed quant" or "four-bit K-quant"; show `llama.cpp` on screen but say "llama C P P"; show `llama-server` but say "the llama server".
  - Say "G G U F" as spaced letters (or refer to "the GGUF format" — expect spelling; check Whisper), avoid cueing on acronyms. Show "KV cache" and say "K V cache".
  - "Qwen" — prefer naming Gemma and Llama out loud, show Qwen on screen; if used, spell "Chwen" is avoided in prose by referring to "the Qwen family" only if TTS renders cleanly (test in Pass 0).
  - "Gemma" = JEM-uh; "MoE" = "mixture of experts"; "GiB" = "gibibytes" or say "gigabytes" in narration while showing exact GiB on screen.
  - Avoid spelling out decimals like "4.8944" — say "just under five bits per weight"; show exact value on screen.

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[llama.cpp repository (ggml-org)](https://github.com/ggml-org/llama.cpp)** — LLM inference in C/C++, ggml engine, `llama cli` / `llama serve`, GGUF examples, 140k stars.
- **[llama.cpp v1.0.0 — A stronger foundation for the local AI ecosystem (HF Blog, Nov 13 2026)](https://huggingface.co/blog/ggml-org/llama-cpp-v1)** — library v1.0.0, 150+ architecture variants, all mainstream speculative decoding methods, multi-vendor backends, GGUF/my-repo tooling context.
- **[llama.cpp docs/models.md](https://github.com/ggml-org/llama.cpp/blob/master/docs/models.md)** — llama.cpp requires GGUF format; conversion scripts; `-hf user/model:quant` pull examples.
- **[llama.cpp tools/quantize/README.md](https://github.com/ggml-org/llama.cpp/blob/master/tools/quantize/README.md)** — quantization overview; Q4_K_M; Llama 3.1 8B size/speed table (bpw, GiB, prompt t/s, gen t/s); original vs Q4_K_M memory table (8B 32.1 GB → 4.9 GB).
- **[llama.cpp llama-server README](https://github.com/ggml-org/llama.cpp/blob/master/tools/server/README.md)** — OpenAI/Anthropic-compatible local API, continuous batching, KV cache types (f16 default, q8_0/q4_0 options), MoE CPU-offload flags, router/service mode.
- **[Ollama Quickstart docs](https://docs.ollama.com/quickstart.md)** — `ollama run gemma4:e2b`; gemma4:e2b ~7.2 GB download, 8 GB VRAM/unified memory recommended, larger context needs more memory, system RAM fallback slower; localhost OpenAI-compatible API; coding-agent integrations.
- **[Ollama Cloud docs](https://docs.ollama.com/cloud.md)** — cloud models vs "use only local models", disabling cloud features; positioning of local vs cloud inference.
- **[Google Gemma 4 E2B-it model card](https://huggingface.co/google/gemma-4-E2B-it)** — E2B/E4B effective parameter counts with PLE (2.3B effective / 5.1B with embeddings), 128K–256K context, 26B A4B MoE 25.2B total / 3.8B active, 12B unified, 31B dense, 140+ languages, on-device optimization.
- **[Qwen3.5-0.8B model card](https://huggingface.co/Qwen/Qwen3.5-0.8B)** — 0.8B multimodal model, 262,144 native context, hybrid Gated DeltaNet + Gated Attention, Apache-2.0, 24 layers.
- **[Qwen3.5-0.8B config.json](https://huggingface.co/Qwen/Qwen3.5-0.8B/raw/main/config.json)** — layer_types (18 linear attention + 6 full attention), 2 KV heads, head_dim 256, max_position_embeddings 262144.
- **[Qwen3-8B model card](https://huggingface.co/Qwen/Qwen3-8B)** — 8.2B params, 36 layers, 32 Q / 8 KV heads (GQA), 32,768 native context, 131,072 with YaRN.
- **[Qwen3-8B config.json](https://huggingface.co/Qwen/Qwen3-8B/raw/main/config.json)** — exact layer count, KV head count, head_dim, context limit used in KV cache worked example.
- **[Kipply — Transformer Inference Arithmetic](https://kipp.ly/transformer-inference-arithmetic/)** — KV cache bytes-per-token formula, memory-bandwidth-bound vs compute-bound decoding, roofline arithmetic.
- **[EleutherAI — Transformer Math 101](https://blog.eleuther.ai/transformer-math/)** — bytes per parameter by precision, inference memory ≈ 1.2 × model memory heuristic.
- **[LM Studio docs](https://lmstudio.ai/docs/app)** — local LLM desktop app running GGUF via llama.cpp and MLX on Apple Silicon; offline operation; local OpenAI-compatible API; MCP support.
- **[Ollama library — gemma4](https://ollama.com/library/gemma4)** — model tags and local sizes (supports the ~7.2 GB e2b download figure in Quickstart).
