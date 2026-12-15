# Video Plan — Pretraining Explained

## 1. Topic Angle & Core Thesis

**Thesis:** Pretraining is one deceptively simple loop, predict the next token, turned into a compression engine at trillion-token scale. The model builds most of its knowledge, fluency, and reasoning patterns here, and the real challenge is everything that keeps that loop alive: curated data, compute-optimal scaling, sparse architectures, and a cluster that survives thousands of failures.

**Hook paradox:** A frontier model is just predicting the next token, yet that single objective costs thousands of GPUs, months of engineering, and trillions of tokens. The simple part is the objective, the hard part is making it survive at scale.

## 2. Audience & Technical Depth

- **Audience:** Developers and AI-curious engineers who use LLM APIs or open-weight models and know basic Transformer/token concepts, but have never seen how a base model is actually trained.
- **What viewers know:** tokens, prompts, chat models, "LLM".
- **What gets unpacked from scratch:** cross-entropy next-token training, decoder-only stack, data curation funnel, scaling laws (Kaplan vs. Chinchilla), intentional overtraining, Mixture of Experts, 4D parallelism, precision/reliability, and why post-training inherits a ceiling from the base model.
- **Skips:** tokenizer BPE math details, attention internals, RLHF algorithms, benchmark leaderboards, and product/company news.

## 3. Recommended Length & Pacing

- **Natural target:** ~5:50–6:15 finished (~977 spoken words at ~175 wpm plus lead/tail, chapter gaps, and the 2.0s brand sting).
- **Structure:** 7 chapters, 12 paragraphs, one paragraph per TTS clip.

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | ---: | --- | ---: | ---: |
| 01 — The Hook | `01-hook` | 1 | Simple loop, massive scale paradox | ~88 | ~0:33 |
| 02 — Next-Token Prediction | `02-objective` | 2 | Objective, self-supervision, Transformer, compression | ~166 | ~1:00 |
| 03 — Data Is the Product | `03-data` | 2 | Curation funnel, data mix, FineWeb evidence, tokenizer | ~170 | ~1:01 |
| 04 — Scaling Laws | `04-scaling` | 2 | Kaplan → Chinchilla, 20 tokens/param, intentional overtraining | ~183 | ~1:05 |
| 05 — Training at Scale | `05-systems` | 2 | Mixture of Experts, modern architecture, 4D parallelism, reliability | ~177 | ~1:03 |
| 06 — The Base Model | `06-base-model` | 1 | Base model vs. post-training, inherited ceiling | ~99 | ~0:36 |
| 07 — Recap & Outro | `07-outro` | 2 | Recap + Spokio Studio CTA (separate paragraphs) | ~102 | ~0:36 |
| **Total** | **7 chapters** | **12** | | **~990** | **~6:15** |

## 4. Opening Hook Angle (25–45s, `01-hook`)

Open on the literal prediction card (`The cat sat on the ___` → probability bars) and the contrast between a one-line objective and the scale of a frontier run. Land the question: *why does it take thousands of GPUs and months of engineering?* Keep the hook ~33s so the brand sting lands early.

## 5. Must-Cover Pillars vs. Intentional Skips

**Must-cover:**

1. **Objective:** next-token prediction, cross-entropy, every position is a training example, labels come from the text itself.
2. **Compression view:** a good next-token predictor must internalize grammar, facts, style, and reasoning.
3. **Data:** crawl extraction, MinHash dedup, heuristics + quality classifiers, benchmark decontamination, data mix (Llama 3: ~50% general, 25% math/reasoning, 17% code, 8% multilingual), FineWeb 15T / FineWeb-Edu 1.3T, tokenizer vocab (~100K).
4. **Scaling laws:** Kaplan 2020 power laws → Chinchilla 2022 equal scaling (70B params / 1.4T tokens beat 280B Gopher on same compute); modern overtraining (Llama 3 405B on 15.6T tokens; even 8B saw ~15T) because inference is paid repeatedly.
5. **Architecture & systems:** MoE routing (DeepSeek-V3: 671B total / 37B active, 14.8T tokens), RoPE/GQA/multi-token prediction; 4D parallelism (data/tensor/pipeline/context), low precision, gradient accumulation, LR schedules, checkpointing; Llama 3 reliability data (466 interruptions over a 54-day snapshot, 419 unexpected).
6. **Base model ceiling:** base model is not an assistant; post-training (SFT + preference learning) shapes behavior but inherits knowledge, biases, and blind spots from pretraining.
7. **Recap + separate CTA paragraph** with Spokio Studio outro scene.

**Intentional skips:** BPE merge mechanics, positional encoding math, full distributed-training algorithms (ZeRO/FSDP implementation details), RLHF/DPO internals, safety policy details, specific benchmark tables.

## 6. Tone, Visual Motif & Key Assets/Benchmarks

- **Tone:** confident, concrete, engineering-grounded; numbers only when they sharpen the point.
- **Visual motif:** "The Prediction Engine" blueprint. Token chips, loss curves, data funnel, iso-FLOP contour map, MoE router fan-out, GPU mesh/checkpoint loop. Lighter framing on open grid backdrop; boxes only where grouping helps.
- **Semantic colors:** Cyan = objective/model/baseline; Amber = data/compute trade-off/cost; Emerald = wins/quality/methods that work; Rose = failures/bottlenecks/hard ceilings.
- **Signature assets:** token predict card, cross-entropy equation, Transformer stack, data-funnel + 50/25/17/8 mix bar, Chinchilla vs Gopher comparison, tokens-per-parameter axis, MoE router diagram, 4D parallelism grid, base-vs-instruct split, OutroScene.
- **Verified numbers only:** 70B/1.4T Chinchilla vs 280B Gopher; Llama 3 405B 15.6T tokens, 15T multilingual corpus, 16K H100s, 54-day snapshot / 466 interruptions / 419 unexpected; data mix 50/25/17/8; 128K vocab; FineWeb 15T from 96 snapshots, FineWeb-Edu 1.3T; DeepSeek-V3 671B total / 37B active, 14.8T tokens; 20 tokens/param implied by Chinchilla; Llama 3 8B saw ~15T tokens (~1,875 tokens/param).

## 7. Sources (Primary)

1. Vaswani et al., *Attention Is All You Need* (2017) — https://arxiv.org/abs/1706.03762
2. Brown et al., *Language Models are Few-Shot Learners* (GPT-3, 2020) — https://arxiv.org/abs/2005.14165
3. Kaplan et al., *Scaling Laws for Neural Language Models* (2020) — https://arxiv.org/abs/2001.08361
4. Hoffmann et al., *Training Compute-Optimal Large Language Models* (Chinchilla, 2022) — https://arxiv.org/abs/2203.15556
5. Ouyang et al., *Training Language Models to Follow Instructions with Human Feedback* (InstructGPT, 2022) — https://arxiv.org/abs/2203.02155
6. Delétang et al., *Language Modeling Is Compression* (2023) — https://arxiv.org/abs/2309.10668
7. Jiang et al., *Mixtral of Experts* (2024) — https://arxiv.org/abs/2401.04088
8. Penedo et al., *The FineWeb Datasets: Decanting the Web for the Finest Text Data at Scale* (2024) — https://arxiv.org/abs/2406.17557
9. Llama Team, AI @ Meta, *The Llama 3 Herd of Models* (2024) — https://arxiv.org/abs/2407.21783
10. DeepSeek-AI, *DeepSeek-V3 Technical Report* (2024) — https://arxiv.org/abs/2412.19437
