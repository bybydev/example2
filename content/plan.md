# Video Plan — How LLMs Are Trained

> **Step 0 Output (Persisted Handoff):** Created in Step 0 and approved/locked before Step 1. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** How large language models (LLMs) are actually trained, from raw text to assistant and reasoning model.
- **Core Thesis:** An LLM is not "taught answers" in one shot. Training is a staged pipeline: **pretraining** compresses trillions of tokens via next-token prediction into a base model; **post-training** shapes that raw predictor with demonstrations and preferences (SFT, RLHF/DPO); and **reasoning RL** rewards verifiable correctness so the model learns to think step by step. Next-token prediction is the engine. Demonstrations, preferences, and verifiable rewards are the steering wheel.
- **Why Now / Misconception:** Many viewers think training means memorizing a textbook or that "RLHF makes the model smarter," or that models are hard-coded for reasoning. In reality: pretraining is a next-token prediction objective at massive scale, RLHF mainly aligns behavior and instruction-following with comparatively tiny data, and reasoning behaviors can emerge from reinforcement learning against verifiable rewards. Evals and red-teaming sit around the whole process because benchmark scores and safety failures decide what ships.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Curious developers, AI-tool users, and tech viewers who follow LLM news and want the real training pipeline without a textbook.
- **Assumed Baseline:** Knows an LLM predicts text and that training uses GPUs; has heard of parameters, tokens, and fine-tuning.
- **Unpacked From Scratch:** Tokens and tokenizers (subword / BPE), transformer as next-token probability machine, cross-entropy loss and gradient descent, data curation + scaling laws, supervised fine-tuning, reward models, RLHF (PPO) vs. DPO, chain-of-thought, RL with verifiable rewards (RLVR), GRPO, reward hacking, safety tuning and evals.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~7.5 min (~7:27 estimated at ~175 spoken words/min including clip/chapter padding).
- **Total Word Budget:** ~1,263 words (12 paragraphs, ~90–135 words each, 2-beat chapters except Safety and Evals).

| # | Chapter ID | Focus | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: |
| 1 | `01-hook` | Opening paradox: next-token prediction is the engine; preview the three training stages (25–45s, `<60s` before brand sting) | 90 | ~0:32 |
| 2 | `02-pretraining` | Tokens → transformer → probability distribution → cross-entropy loss → backprop → scale (2 beats) | 214 | ~1:15 |
| 3 | `03-data-and-scale` | Data curation/filtering, scaling laws (Chinchilla), GPU clusters (Llama 3 405B) (2 beats) | 213 | ~1:15 |
| 4 | `04-post-training` | SFT demonstrations + RLHF (reward model + PPO) vs. DPO; InstructGPT result (2 beats) | 229 | ~1:20 |
| 5 | `05-reasoning-rl` | Chain-of-thought, RLVR + GRPO, DeepSeek-R1 AIME jump, reward-hacking limits (2 beats) | 256 | ~1:29 |
| 6 | `06-safety-evals` | Evals, red teaming, safety fine-tuning trade-offs, contamination/limits (1 beat) | 114 | ~0:40 |
| 7 | `07-outro` | Recap paragraph + separate Spokio Studio CTA paragraph (2 beats) | 147 | ~0:52 |
| **Total** | **7 chapters** | **12 paragraphs** | **1,263** | **~7:27** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox / reveal — "the model is only trained to predict the next token."
- **First 30s Payoff:** At its core, next-token prediction repeated across trillions of words builds the base model. Then demonstrations, preferences, and verifiable rewards reshape it into an assistant that reasons step by step. This promises the full three-stage map in one tight visual chain before the brand sting.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - **Pretraining:** subword tokens, transformer attention, next-token probability distribution, cross-entropy loss, backpropagation + optimizer updating billions of weights.
  - **Data & scale:** web data filtering/dedup/quality classifiers, tokenizer vocabulary, scaling laws (compute-optimal ~20 tokens/parameter), distributed GPU training (Llama 3: 405B params, 15.6T tokens, up to 16K H100s).
  - **Post-training:** supervised fine-tuning on demonstrations, human preference comparisons → reward model → PPO (RLHF), DPO as a simpler direct preference loss, rejection sampling; InstructGPT 1.3B preferred over 175B GPT-3.
  - **Reasoning RL:** chain-of-thought traces, RL with verifiable rewards (math checkers / unit tests), GRPO group-relative updates, DeepSeek-R1-Zero AIME 2024 pass@1 15.6% → 77.9% (R1 79.8%), reward hacking / verifiable-domain limits.
  - **Safety & evals:** red teaming, safety fine-tuning balancing violation rate vs. false refusal rate, contamination-aware benchmarks, release checks.
- **Intentional Skips (Keep Narrative Focused):**
  - Transformer math (self-attention equations, multi-head details, KV cache) — name the architecture, keep the focus on the training loop.
  - Full RL derivations (PPO clipping, KL penalty math, GRPO loss formula) — show the mechanism conceptually and the named algorithm on screen.
  - Mixture-of-Experts routing, multimodal training, quantization/serving/inference optimization — separate topics.
  - Product timelines, model leaderboards, and 2026 release news — facts would date quickly; use stable primary papers for numbers.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** "Training control room / engineering blueprint" — dark grid canvas, a token stream rendered as glowing chips, probability bars over next-token candidates, a descending loss curve, and a three-stage pipeline map. Cyan = pretraining/objective; amber = data + post-training/steering; emerald = reasoning/verified wins; rose = limits, reward hacking, contamination.
- **Verified Benchmarks / Key Numbers:**
  - Transformer introduced in *Attention Is All You Need* (2017) — source #1.
  - Scaling laws: cross-entropy loss falls as a power law with model size, data, and compute — source #2.
  - Chinchilla: 70B parameters trained on 1.4T tokens (~20 tokens per parameter) beats 280B Gopher with the same compute budget; model size and tokens should scale equally — source #3.
  - InstructGPT: SFT ~13k prompts, reward-model 33k prompts, PPO 31k prompts; 1.3B InstructGPT outputs preferred over 175B GPT-3 — source #4.
  - DPO: simple classification loss, stable and lightweight, matches/exceeds PPO-based RLHF on sentiment, summarization, dialogue — source #5.
  - Constitutional AI: self-critique/revision + RL from AI feedback (RLAIF) with a short list of principles — source #6.
  - Llama 3 / 3.1 405B: 405B dense transformer, 15.6T pretraining tokens (vs 1.8T for Llama 2), trained on up to 16K H100 GPUs, 128K-token vocabulary (tiktoken-based); post-training = SFT + rejection sampling + DPO; safety work includes safety fine-tuning (violation rate vs false refusal rate) and red teaming; Llama Guard 3 released — source #7.
  - DeepSeek-R1: R1-Zero trained with pure RL (GRPO) on the base model without SFT cold start; AIME 2024 pass@1 rises from 15.6% to 77.9%; DeepSeek-R1 reaches 79.8% AIME 2024 and 97.3% MATH-500 — source #8; GRPO introduced in DeepSeekMath — source #9.
- **Key Visual Assets:** Bespoke SVG tokenizer chips + probability bar chart (`softmax` candidates), loss equation `L = -log p(correct token)` via KaTeX, descending loss curve, data funnel (raw web → filter/dedup/quality → tokens), Chinchilla compute-optimal curve, GPU cluster grid (16K H100s callout), post-training pipeline (Base → SFT → RM → PPO/DPO), RLVR loop (problem → reasoning trace → verifier → reward), safety/evals checklist. Use `BrandLogo` (`meta`, `deepseek`, `huggingface`, `pytorch`, `openai` if relevant) sparingly, no permanent chrome.
- **TTS Pronunciation / Voice Notes:**
  - Use spelled-out phrases in narration instead of acronyms: "supervised fine-tuning", "reinforcement learning from human feedback", "direct preference optimization", "group relative policy optimization", "reinforcement learning with verifiable rewards".
  - "Llama" (LAH-muh), "Chinchilla" (chin-CHILL-uh), "DeepSeek" (deep-seek), "GRPO" only on screen (not spoken), "AIME" only on screen (say "a major 2024 math competition").
  - Avoid em-dashes, semicolons, ALL-CAPS, slashes, and file extensions in narration. Use ordinary words for `cueFrame()` anchors (never acronyms or number scale words).

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[Attention Is All You Need](https://arxiv.org/abs/1706.03762)** — Vaswani et al., 2017: introduces the Transformer architecture built on attention.
- **[Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361)** — Kaplan et al., 2020: loss scales as a power law with model size, dataset size, and compute.
- **[Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556)** — Hoffmann et al., 2022 (Chinchilla): compute-optimal scaling scales model size and tokens equally; 70B Chinchilla on 1.4T tokens outperforms 280B Gopher.
- **[Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)** — Ouyang et al., 2022 (InstructGPT): SFT + reward model + PPO; 1.3B InstructGPT preferred to 175B GPT-3.
- **[Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290)** — Rafailov et al., 2023: simpler direct preference optimization vs. PPO-based RLHF.
- **[Constitutional AI: Harmlessness from AI Feedback](https://arxiv.org/abs/2212.08073)** — Bai et al., 2022: self-critique/revision and RLAIF with principles.
- **[The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)** — Grattafiori et al., 2024: 405B model, 15.6T tokens, 16K H100 GPUs, 128K vocab, SFT + rejection sampling + DPO, safety fine-tuning/red teaming.
- **[DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948)** — DeepSeek-AI, 2025: pure RL reasoning with GRPO, R1-Zero AIME 2024 15.6% → 77.9%, R1 79.8%.
- **[DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://arxiv.org/abs/2402.03300)** — Shao et al., 2024: introduces Group Relative Policy Optimization (GRPO).
- **[Neural Machine Translation of Rare Words with Subword Units](https://arxiv.org/abs/1508.07909)** — Sennrich et al., 2016: subword BPE tokenization foundation.
- **[tiktoken tokenizer repository](https://github.com/openai/tiktoken)** — tokenizer used as the base of Llama 3's 128K vocabulary.
- **[Llama 2: Open Foundation and Fine-Tuned Chat Models](https://arxiv.org/abs/2307.09288)** — Touvron et al., 2023: RLHF + safety tuning background.
