# Video Plan — RLHF Explained: How Humans Teach AI What "Better" Means

> **Step 0 Output (Persisted Handoff):** Locked in Auto Mode. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** Reinforcement Learning from Human Feedback (RLHF) — the post-training recipe that turns a raw next-token predictor into a helpful, instruction-following assistant.
- **Core Thesis:** RLHF never asks humans to write a reward function. It turns cheap pairwise comparisons into a learned reward model, then lets the model practice against that learned critic while a KL "leash" keeps it from drifting away from what it already knows. The full chain is **demonstrations → preferences → learned critic → RL with a leash**, and newer methods like DPO collapse the middle of that loop.
- **Why Now / Misconception:** Two common myths: (1) RLHF means humans grade every response in real time, and (2) RLHF is just fine-tuning on good answers. In reality, humans only rank pairs of outputs offline; the model trains against a proxy reward it can learn to game (Goodhart's law). In 2025–2026, "RLHF" is the umbrella for preference-based alignment (PPO-RLHF, DPO and relatives) while RLVR handles verifiable reasoning tasks — but the human-preference pipeline is still the layer that shapes tone, safety, and helpfulness.

## 2. Target Audience & Technical Depth
- **Target Viewer:** ML-curious developers, engineers, technical PMs, and students who use chat assistants daily and have heard "RLHF" or "DPO" but cannot draw the training pipeline from memory.
- **Assumed Baseline:** Knows an LLM predicts the next token and is trained on lots of text. No reinforcement-learning or calculus background required.
- **Unpacked From Scratch:** Next-token prediction vs. human preference; demonstrations vs. comparisons; the reward model as a learned scalar critic (Bradley–Terry loss); PPO update + KL penalty leash; reward hacking and the alignment tax; the DPO closed-form shortcut; where RLAIF and RLVR fit.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~6:40–7:00 — the topic needs a full pipeline walkthrough, two equations (reward-model loss, RL objective/DPO loss), and a short landscape synthesis. Calibrated at ~175 spoken words/min including padding.
- **Total Word Budget:** ~1,150 words across 8 chapters / 13 paragraphs.

| # | Chapter ID | Focus | Paragraphs | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: | ---: |
| 1 | `01-hook` | Paradox hook: 1.3B InstructGPT vs 175B GPT-3; name the pipeline (25–45s, `<60s`) | 1 | ~105 | ~0:37 |
| 2 | `02-pretraining-gap` | Why next-token pretraining ≠ following intent; SFT imitation and its ceiling → why comparisons beat demonstrations | 2 | ~180 | ~1:02 |
| 3 | `03-reward-model` | Pairwise preference data → Bradley–Terry → reward-model loss → the amber learned critic | 2 | ~190 | ~1:05 |
| 4 | `04-ppo-leash` | The RL loop: policy samples, critic scores, PPO updates, KL leash to the reference model | 2 | ~190 | ~1:05 |
| 5 | `05-reward-hacking` | Proxy vs. gold reward curve, over-optimization, alignment tax & PPO-ptx | 2 | ~170 | ~0:58 |
| 6 | `06-dpo-beyond` | DPO collapses reward model + RL into one classification loss; RLAIF & RLVR map; takeaway | 2 | ~180 | ~1:02 |
| 7 | `07-recap` | 3-pillar visual recap (imitation → preferences → RL with a leash) | 1 | ~90 | ~0:31 |
| 8 | `08-outro` | Dedicated `<OutroScene />` CTA (like / subscribe / comment / sign-off) | 1 | ~42 | ~0:15 |
| **Total** | **8 chapters** | | **13 paras** | **~1,147** | **~6:45** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox / benchmark contrast.
- **First 30s Payoff:** In 2022, OpenAI showed a **1.3B-parameter InstructGPT** whose answers human raters preferred to **175B-parameter GPT-3** — over 100× fewer parameters, same architecture, same pretraining. Then name the four-stage machine: demonstrations, preferences, reward model, policy. This lands before the 2.0s brand sting, aiming for ~36s.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - Why pretraining (next-token prediction) and SFT imitation are not enough.
  - Pairwise human preferences → reward model (Bradley–Terry loss) as a learned proxy critic.
  - PPO training loop + KL penalty leash; why the reward is `RM score − β·KL`.
  - Reward hacking / over-optimization (Goodhart's law) and the alignment tax + PPO-ptx fix.
  - DPO as the closed-form shortcut; one-line map of RLAIF (Constitutional AI) and RLVR.
- **Intentional Skips (Keep Narrative Focused):**
  - Full PPO derivation (GAE, value head, clipping ratio math) — show only the objective and explain the leash intuition.
  - Full DPO derivation from the KL-regularized optimum — show the final loss and the "reward model is implicit" insight.
  - General RL fundamentals (policy gradients, Bellman equations) — only the intuition needed.
  - Constitutional AI critique/revise mechanics and GRPO/RLVR algorithm internals — one sentence each.
  - Company-specific recipes beyond cited papers; no claims about unreleased models.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** "Alignment whiteboard" — a single recurring visual metaphor: **answer cards** (cyan = policy/reference), the **reward critic** as an amber scoring dial/gauge, the **KL leash** as a tether anchored to the frozen reference model, and the **Goodhart curve** rising proxy reward vs. peaking true quality in rose. Equations sit directly on the open canvas via KaTeX.
- **Semantic color coding:** cyan = policy/reference/imitation path; amber = reward signal/critic/preferences; emerald = wins, takeaways, DPO shortcut; rose = reward hacking, failure modes, drift.
- **Verified Benchmarks / Key Numbers:**
  - 1.3B InstructGPT preferred to 175B GPT-3 despite >100× fewer parameters — InstructGPT (Ouyang et al., 2022), abstract + §1.
  - 175B InstructGPT preferred to 175B GPT-3 **85% ± 3%** of the time (and 71% ± 4% vs. few-shot GPT-3) — InstructGPT §1.
  - Dataset scale: **~13k** SFT prompts, **~33k** reward-model prompts, **~31k** PPO prompts — InstructGPT §3 / Table 6.
  - Alignment tax: PPO models regress on some public NLP datasets; **PPO-ptx** mixes pretraining gradients to mitigate it — InstructGPT §1–2.
  - Christiano et al. 2017: feedback on **<1%** of agent interactions; novel behaviors from ~1 hour of human time — abstract.
  - Reward grows roughly linearly with **√KL divergence** between policy and initialization — Bai et al., 2022, abstract.
  - Over-optimizing a proxy reward model eventually lowers gold reward (Goodhart's law); coefficients scale with RM parameters — Gao et al., 2023.
  - DPO matches or improves PPO-based RLHF on summarization and single-turn dialogue, exceeds it on sentiment control, with no reward model and no RL sampling — DPO abstract.
  - Constitutional AI trains a preference model from AI feedback against a list of principles (RLAIF), with no human labels identifying harmful outputs — abstract.
- **Key Visual Assets:** Custom SVG diagrams (pipeline, preference pair cards, reward critic dial, PPO loop with KL tether, Goodhart curve), KaTeX equations for RM loss / RL objective / DPO loss, bundled `openai.svg` logo accent in the hook, lucide icons. All self-contained in `src/chapters/`.
- **TTS Pronunciation / Voice Notes:**
  - Do **not** spell "RLHF" or "PPO"/"DPO"/"KL" as bare acronyms in voiceover prose; write full names ("reinforcement learning from human feedback", "proximal policy optimization", "direct preference optimization", "K L penalty") or spaced letters only where natural. On-screen labels keep the acronyms.
  - Space PascalCase: "Instruct GPT"; write "GPT-3" sparingly (never as a cue word).
  - Avoid em-dashes/semicolons in narration; no doubled hyphenated words or echoed sentence starters.
  - Default voice from `~/.mycli/.env` (no `--voice` override).

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[Training language models to follow instructions with human feedback (InstructGPT) — Ouyang et al., 2022](https://arxiv.org/abs/2203.02155)** — 1.3B vs 175B parity/preference result, 85% ± 3% win rate, data sizes (~13k/33k/31k), PPO-ptx and alignment tax.
- **[Deep Reinforcement Learning from Human Preferences — Christiano et al., 2017](https://arxiv.org/abs/1706.03741)** — origin of learning a reward model from pairwise human preferences (<1% of interactions).
- **[Learning to summarize from human feedback — Stiennon et al., 2020](https://arxiv.org/abs/2009.01325)** — reward model + RL beats supervised baselines on summarization.
- **[Training a Helpful and Harmless Assistant with RLHF — Bai et al., 2022](https://arxiv.org/abs/2204.05862)** — HH RLHF recipe; reward vs. √KL relation.
- **[Proximal Policy Optimization Algorithms — Schulman et al., 2017](https://arxiv.org/abs/1707.06347)** — the PPO optimizer used in RLHF.
- **[Scaling Laws for Reward Model Overoptimization — Gao et al., 2023](https://arxiv.org/abs/2210.10760)** — proxy reward over-optimization / Goodhart's law curves.
- **[Direct Preference Optimization: Your Language Model is Secretly a Reward Model — Rafailov et al., 2023](https://arxiv.org/abs/2305.18290)** — DPO closed-form simplification.
- **[Constitutional AI: Harmlessness from AI Feedback — Bai et al., 2022](https://arxiv.org/abs/2212.08073)** — RLAIF, principles instead of human harm labels.
- **[DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning — DeepSeek-AI, 2025](https://arxiv.org/abs/2501.12948)** — modern pure-RL / verifiable-reward direction.
- **[The RLHF Book — Nathan Lambert](https://rlhfbook.com/)** — practitioner reference framing post-training and the RLHF family.
