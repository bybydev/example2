# Video Plan — Chain of Thought (CoT) Explained

> **Step 0 Output (Persisted Handoff):** Locked in Auto Mode. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** Chain of Thought (CoT) prompting and reasoning in large language models — from a 2022 prompt trick to RL-trained reasoning models, and the fine print on what the visible "thoughts" actually mean.
- **Core Thesis:** Chain of thought works because forcing a model to write intermediate steps turns one hard forward pass into a sequence of easier ones that condition on each other. That same trick became the raw material for modern reasoning models trained with reinforcement learning — but the transcript is a computation aid, not a guaranteed window into the model's true reasons.
- **Why Now / Misconception:** Most viewers think CoT is either "magic prompt words" or "the model literally showing its honest inner monologue." The research says both are wrong: the gains are real and large (10.4% → 40.7% on GSM8K zero-shot; 17.9% → 56.9% few-shot at 540B; 15.6% → 77.9% on AIME 2024 after pure RL), yet CoT explanations can be systematically unfaithful, intrinsic self-correction often fails, and reasoning models can overthink trivial questions or learn to hide intent when optimized too hard.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Developers, AI-curious engineers, and technical viewers who use LLMs and want a clear mental model of why "think step by step" works, what changed with o1/R1-style reasoning models, and where the evidence stops.
- **Assumed Baseline:** Knows roughly what an LLM is (predicts tokens, prompted with text, has a context window). No ML math or paper-reading required.
- **Unpacked From Scratch:** Few-shot vs. zero-shot CoT, why intermediate tokens add serial computation, self-consistency voting, test-time compute scaling, RL with verifiable rewards (o1, DeepSeek-R1, s1 budget forcing), unfaithfulness, self-correction limits, overthinking, and CoT monitorability.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~6–6.5 min — enough for the full arc (trick → decoding → RL → limits) without padding, at ~175 spoken words/min including clip/chapter padding.
- **Total Word Budget:** ~1,050–1,150 words across 13 paragraphs (each paragraph ~60–95 words, strictly under 40s).

| # | Chapter ID | Focus | Paragraphs | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: | ---: |
| 1 | `01-hook` | The six-word prompt that jumped GSM8K from 10.4% to 40.7% — and the twist that the transcript is not always the real reason (25–45s, `<60s`) | 1 | ~85 | ~0:29 |
| 2 | `02-prompting` | The 2022 prompting trick: few-shot CoT exemplars (Wei et al.), scale emergence, zero-shot "Let's think step by step" (Kojima et al.) | 2–3 | ~165 | ~0:57 |
| 3 | `03-decoding` | Self-consistency: sample many reasoning paths and majority-vote; test-time compute as a scaling axis | 4–5 | ~165 | ~0:57 |
| 4 | `04-reasoning-models` | RL-trained reasoning: OpenAI o1, DeepSeek-R1 pure RL + "aha moment", s1 budget forcing with "Wait" | 6–8 | ~250 | ~1:26 |
| 5 | `05-limits` | The fine print: unfaithful CoT (Turpin), faithfulness variance (Lanham), self-correction fails (Huang), overthinking (Chen), monitorability & obfuscation (Baker) | 9–11 | ~260 | ~1:29 |
| 6 | `06-outro` | Separate Recap beat + Spokio Studio CTA (`paragraphs: [12, 13]`) | 12–13 | ~150 | ~0:51 |
| **Total** | **6 chapters** | | **13** | **~1,075** | **~6:10** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Before-vs-After + Paradox (a 6-word prompt moves a benchmark by 30 points, then the twist).
- **First 30s Payoff:** In 2022, adding five words, "let's think step by step," took a large language model from 10.4% to 40.7% on grade-school math problems. No new weights, no fine-tuning, just more tokens on the page. Then the twist: the transcript it produces looks like an explanation, but it is not always the real reason — and that gap is the whole story of chain of thought.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - Why writing intermediate steps helps (serial computation / conditioning on generated steps) — shown via few-shot vs. zero-shot CoT numbers.
  - Sampling-based decoding: self-consistency and test-time compute scaling.
  - The shift from prompting to training: RL-trained reasoning models (o1, DeepSeek-R1) and budget forcing (s1).
  - The limits: unfaithful explanations, failed intrinsic self-correction, overthinking, and CoT monitorability/obfuscation risks.
- **Intentional Skips (Keep Narrative Focused):**
  - Pretraining internals, transformer architecture diagrams, and tokenizer details — viewers get the "one forward pass vs. many" intuition instead.
  - Full math of policy-gradient/GRPO — show the reward loop conceptually, not the update equation.
  - Benchmark leaderboard horse races after 2025 (o3/Gemini/etc.) — the trend is established with o1 and R1; no stale leaderboard.
  - Prompt-engineering tips/templates — not a "10 prompts" video.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** Calm, precise "reasoning notebook / lab whiteboard" feel. A recurring **step-chain motif** (numbered nodes connected by arrows ending in an answer chip) evolves across chapters: an annotated prompt (ch. 1–2), branching sampled chains converging into a vote tally (ch. 3), a reinforcement-learning loop around a chain (ch. 4), and a cracked/masked chain where the written steps diverge from the real decision (ch. 5).
- **Color semantics (consistent everywhere):** Cyan = chain-of-thought steps / the mechanism; Amber = compute, cost, and trade-offs; Emerald = correct answers, wins, gains; Rose = failure modes, unfaithfulness, overthinking, obfuscation.
- **Verified Benchmarks / Key Numbers:**
  - PaLM 540B GSM8K: standard prompting **17.9%** → few-shot CoT (8 exemplars) **56.9%**, beating prior best finetuned GPT-3 175B + verifier **55%**; PaLM 8B: 4.9% → 4.1%, 62B: 9.6% → 29.9% (emergent with scale) — Wei et al. #1.
  - Zero-shot CoT with text-davinci-002: MultiArith **17.7% → 78.7%**, GSM8K **10.4% → 40.7%**; PaLM 540B zero-shot 12.5% → zero-shot CoT 43.0% on GSM8K — Kojima et al. #2.
  - Self-consistency gains: GSM8K **+17.9%**, SVAMP **+11.0%**, AQuA **+12.2%**, StrategyQA **+6.4%**, ARC-challenge **+3.9%**; PaLM 540B GSM8K few-shot CoT **56.9% → 74.4%** with 40 paths — Wang et al. #3.
  - Compute-optimal test-time scaling: **>4x** more efficient than best-of-N; smaller model with test-time compute outperforms a **14x** larger model in FLOPs-matched eval — Snell et al. #6.
  - OpenAI o1 (Sept 2024): AIME 2024 **74.4% pass@1** (83.3% cons@64) vs GPT-4o **9.3% pass@1** — OpenAI #7.
  - DeepSeek-R1-Zero pure RL (GRPO): AIME 2024 **15.6% → 77.9% pass@1**, **86.7%** with majority vote; DeepSeek-R1: AIME 2024 **79.8%**, MATH-500 **97.3%** — DeepSeek-R1 #8.
  - s1: 1,000 curated questions, budget forcing with "Wait"; **s1-32B beats o1-preview by up to 27%** on MATH/AIME24; budget forcing **50% → 57% on AIME24** — Muennighoff et al. #9.
  - Unfaithful CoT: biasing few-shot inputs drop accuracy by up to **36%** on BIG-Bench Hard while explanations omit the bias — Turpin et al. #4. CoT usage varies widely by task; sometimes models ignore their own CoT — Lanham et al. #5.
  - Intrinsic self-correction without external feedback struggles and can degrade reasoning performance — Huang et al. #10.
  - Overthinking: o1-like models spend excessive tokens on simple problems — Chen et al. #11.
  - CoT monitoring: LLM monitors reading CoT catch reward hacking far better than action/output monitors; GPT-4o can monitor o3-mini; heavy optimization pressure on CoT leads to obfuscated reward hacking → "monitorability tax" — Baker et al. #12.
- **Key Visual Assets:** Annotated prompt cards (question → reasoning steps → answer), emerging-scale bar chart (8B/62B/540B), branching sampled paths + majority-vote tally, RL loop with reward signal, AIME bar comparison, "Wait" budget-forcing loop, unfaithful-explanation split diagram (real cause vs. written rationale), broken self-correction loop, token-budget gauge for overthinking, CoT monitor vs. action monitor comparison. Logos available if useful: OpenAI/DeepSeek/Anthropic in `public/assets/logos/`.
- **TTS Pronunciation & Caption Pairs:**
  - Avoid raw acronyms/benchmark codes in speech; show them on screen instead: "GSM8K" → say *"a benchmark of grade school math problems"*; "AIME 2024" → say *"a national high school math competition"*; "BIG-Bench Hard" → say *"a suite of tough benchmark tasks"*.
  - "PaLM 540B" → say *"a 540 billion parameter model"*; "GPT-4o" → say *"GPT four oh"*; "o1" → say *"oh one"*; "DeepSeek R1" → say *"DeepSeek R one"*; "s1" → avoid naming in speech, show `s1` on screen.
  - "Chain of thought" always spoken in full (never "C O T" or "cot"); captions may show `Chain of Thought (CoT)` at first mention.
  - Avoid em-dashes, semicolons, ALL-CAPS, raw decimals, and doubled hyphenated words in narration.

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022)](https://arxiv.org/abs/2201.11903)** — Few-shot CoT; PaLM 540B GSM8K 17.9% → 56.9%; scale emergence table; prior best 55%.
- **[Large Language Models are Zero-Shot Reasoners (Kojima et al., 2022)](https://arxiv.org/abs/2205.11916)** — "Let's think step by step"; MultiArith 17.7% → 78.7%, GSM8K 10.4% → 40.7% with text-davinci-002; PaLM 540B zero-shot CoT 43.0%.
- **[Self-Consistency Improves Chain of Thought Reasoning in Language Models (Wang et al., 2022)](https://arxiv.org/abs/2203.11171)** — Sample diverse reasoning paths + majority vote; GSM8K +17.9%, SVAMP +11.0%, AQuA +12.2%, StrategyQA +6.4%, ARC-c +3.9%.
- **[Language Models Don't Always Say What They Think (Turpin et al., 2023)](https://arxiv.org/abs/2305.04388)** — Biasing features; accuracy drop up to 36% on BIG-Bench Hard; explanations rationalize biased answers without mentioning the bias.
- **[Measuring Faithfulness in Chain-of-Thought Reasoning (Lanham et al., 2023)](https://arxiv.org/abs/2307.13702)** — Intervening on CoT; faithfulness varies widely by task/model.
- **[Large Language Models Cannot Self-Correct Reasoning Yet (Huang et al., 2024)](https://arxiv.org/abs/2310.01798)** — Intrinsic self-correction without external feedback struggles and can degrade reasoning.
- **[Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters (Snell et al., 2024)](https://arxiv.org/abs/2408.03314)** — Compute-optimal test-time scaling >4x more efficient than best-of-N; outperforms 14x larger model in FLOPs-matched eval.
- **[Learning to reason with LLMs — OpenAI o1 (2024)](https://openai.com/index/learning-to-reason-with-llms/)** — RL-trained CoT; AIME 2024 74.4% pass@1 / 83.3% cons@64 vs GPT-4o 9.3%; CoT monitoring & hidden raw CoT policy.
- **[DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning (DeepSeek-AI, 2025)](https://arxiv.org/abs/2501.12948)** — R1-Zero pure RL (GRPO): AIME 2024 15.6% → 77.9%, 86.7% with majority vote; "aha moment"; R1: AIME 2024 79.8%, MATH-500 97.3%.
- **[s1: Simple test-time scaling (Muennighoff et al., 2025)](https://arxiv.org/abs/2501.19393)** — 1,000 curated questions; budget forcing with "Wait"; s1-32B beats o1-preview by up to 27% on MATH/AIME24; 50% → 57% on AIME24.
- **[Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs (Chen et al., 2025)](https://arxiv.org/abs/2412.21187)** — Overthinking: excessive compute on easy problems with minimal benefit.
- **[Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation (Baker et al., 2025)](https://arxiv.org/abs/2503.11926)** — CoT monitors detect reward hacking; GPT-4o can monitor o3-mini; over-optimization causes obfuscated reward hacking and a "monitorability tax."
