# Video Plan — Post-training Explained

> **Step 0 Output (Persisted Handoff):** Locked in Auto Mode. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** How large language models are post-trained — the pipeline from a raw next-token predictor to an assistant that follows instructions, respects preferences, and reasons.
- **Core Thesis:** Pretraining gives a model knowledge; post-training gives it a job. The modern recipe is a stack of three levers — supervised imitation (SFT), preference optimization (RLHF/DPO), and reinforcement learning against verifiable rewards (RLVR) — and each lever solves a different problem. Behavior is manufactured after pretraining, not discovered in it.
- **Why Now / Misconception:** Most explainers treat "training" as one blob or assume the instruct model is just a bigger base model. In reality, a 1.3B InstructGPT model was preferred over 175B GPT-3, and DeepSeek-R1 showed reasoning behaviors can emerge from pure RL without human-written reasoning traces. Post-training is now where product differentiation, safety, and reasoning quality are decided.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Developers, technical PMs, and AI-curious engineers who use LLM APIs or fine-tune open models and want a correct mental model of what happens after pretraining.
- **Assumed Baseline:** Knows what a token, parameter, and fine-tune are; has heard of RLHF but may not know PPO, DPO, or GRPO; no math required.
- **Unpacked From Scratch:** Why base models behave strangely; what the SFT loss actually optimizes; how preference pairs become a reward signal; why DPO removes the reward model; what "verifiable reward" means; why GRPO is cheaper than PPO; how distillation transfers reasoning; where reward hacking comes from.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~6:45 including padding (six mechanisms plus a synthesis; ~175 spoken words/min)
- **Total Word Budget:** ~1,120 words (~6:23 spoken + lead/tail/gaps)

| # | Chapter ID | Focus | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: |
| 1 | `01-hook` | The 1.3B-beats-175B paradox; define post-training (25–45s, `<60s` before brand sting) | ~96 | ~0:33 |
| 2 | `02-base-vs-post` | Base model = autocomplete; post-training = three-layer stack | ~177 | ~1:01 |
| 3 | `03-sft` | Imitation, response-only loss, data quality ceiling | ~187 | ~1:04 |
| 4 | `04-preferences` | Rankings → reward model → PPO; DPO simplification; reward hacking | ~194 | ~1:06 |
| 5 | `05-rlvr` | Verifiable rewards, GRPO, R1-Zero, distillation, limits | ~291 | ~1:40 |
| 6 | `06-recipe` | The modern stack, evaluation, data flywheel | ~79 | ~0:27 |
| 7 | `07-recap-outro` | Separate recap + Spokio Studio CTA | ~93 | ~0:32 |
| **Total** | **7 chapters** | **13 paragraphs** | **~1,117** | **~6:23** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox / benchmark clash.
- **First 30s Payoff:** "A 1.3 billion parameter model beat a 175 billion parameter model. Not because it knew more, but because it was trained to behave." Then define post-training as the phase after pretraining and promise the three levers that manufacture behavior. The number clash is the visual spine of the hook.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - Pretraining vs post-training: knowledge vs behavior.
  - SFT: demonstrations, response-only loss, quality ceiling.
  - Preference optimization: rankings, reward model, PPO, DPO, overoptimization.
  - RLVR: verifiers, GRPO, DeepSeek-R1/R1-Zero, distillation.
  - Synthesis: the modern recipe, evaluation, and the data flywheel.
- **Intentional Skips (Keep Narrative Focused):**
  - Full PPO/GRPO math and KL-divergence derivations (show the idea, not the derivation).
  - Constitutional AI, RLAIF, and synthetic-data pipelines beyond a passing mention.
  - Benchmark leaderboard tourism and model-specific hyperparameters.
  - Tool-use/agentic RL environments (deserves its own video).

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** "Model factory / assembly line" — a dark engineering blueprint where a raw token predictor moves through three stations (imitation, preference, reward) and comes out as an assistant. Recurring visual: a model chip traveling along a rail; each chapter lights up one station. Typography-led, generous negative space, no card-grid slide deck.
- **Verified Benchmarks / Key Numbers:**
  - InstructGPT 1.3B outputs preferred over 175B GPT-3 in human evaluations — source #1.
  - InstructGPT pipeline: demonstrations → SFT → rankings → reward model → PPO — source #1.
  - DPO replaces RLHF's separate reward model + RL loop with a simple classification loss — source #2.
  - Reward overoptimization follows Goodhart's law; too much optimization against a proxy hurts true performance — source #3.
  - Tülu 3 recipe = SFT + DPO + RLVR, fully open, surpasses GPT-4o-mini and Claude 3.5 Haiku on its multi-task eval — source #4.
  - DeepSeek-R1: pure RL (no human-labeled reasoning trajectories) produces self-reflection, verification, and long chains of thought; R1-Zero is the pure-RL variant — source #5.
  - GRPO: PPO variant that drops the value network by using group-relative baselines, cutting memory — source #6.
  - Llama 3 405B: post-trained model released alongside base model; 128K context — source #7 (context only, no benchmark claim).
- **Key Visual Assets:** Custom SVG assembly rail; base-model "autocomplete" terminal; three-station stack; SFT prompt/response token grid with masked prompt; preference pair cards with a reward-model dial; DPO equation `L_DPO` via `Latex`; verifier checklist (math/code/proof); GRPO group-of-answers bar chart; R1-Zero chain-of-thought trace; distillation funnel; modern recipe stack. Logos: `openai.svg`, `meta.svg`, `deepseek.svg` where relevant. No overuse of cards.
- **TTS Pronunciation / Voice Notes:** Say "post-training" normally; "InstructGPT" as "instruct G P T"; "GPT-3" as "G P T three"; "DeepSeek-R1" as "deep seek R one"; "R1-Zero" as "R one zero"; "GRPO" spelled out "G R P O"; "DPO" as "D P O"; "RLHF" as "R L H F"; "Tülu" as "too-loo" (write "Tulu" in voiceover to avoid odd TTS); "Tülu 3" → "Tulu three". Avoid raw `1.3B`/`175B` in prose; write "1.3 billion" and "175 billion".

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[Training language models to follow instructions with human feedback (InstructGPT)](https://arxiv.org/abs/2203.02155)** — 1.3B preferred over 175B GPT-3; SFT + rankings + reward model + PPO pipeline.
- **[Direct Preference Optimization: Your Language Model is Secretly a Reward Model](https://arxiv.org/abs/2305.18290)** — DPO's classification-loss reformulation; stable and lightweight vs RLHF.
- **[Scaling Laws for Reward Model Overoptimization](https://arxiv.org/abs/2210.10760)** — Goodhart's law / reward hacking as optimization pressure grows.
- **[Tulu 3: Pushing Frontiers in Open Language Model Post-Training](https://arxiv.org/abs/2411.15124)** — open SFT + DPO + RLVR recipe; data curation and evaluation.
- **[DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning](https://arxiv.org/abs/2501.12948)** — pure RL, emergent self-reflection/verification, distillation; Nature 645, 633–638 (2025).
- **[DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models](https://arxiv.org/abs/2402.03300)** — GRPO introduced; group-relative baseline removes the value network.
- **[The Llama 3 Herd of Models](https://arxiv.org/abs/2407.21783)** — 405B base + post-trained release; production-scale post-training context.
