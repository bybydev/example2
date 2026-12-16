# Video Plan — Why AI Hallucinates (It's Not a Bug)

> **Step 0 Output (Persisted Handoff):** Created in Step 0 and approved/locked before Step 1. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis
- **Topic:** Why large language models hallucinate, explained through the training objective and the incentives that reward confident guessing.
- **Core Thesis:** Hallucination is not a random glitch or a phase that bigger models simply grow out of. It is the predictable output of systems trained to maximize the plausibility of the next token, then graded almost everywhere on whether they answered rather than whether they knew. Scale and retrieval reduce the rate, but they do not change the objective, so trust has to come from grounding, abstention, uncertainty measurement, and verification.
- **Why Now / Misconception:** Millions of people now use chatbots for research, legal work, medicine, and code. The common story is that hallucination is a bug waiting for a bigger model, or that retrieval-augmented generation has already solved it. The evidence says otherwise: a Stanford study found legal RAG tools still hallucinated 17% to 33% of the time, and OpenAI's 2025 analysis argues the training and evaluation pipeline actively rewards guessing over admitting uncertainty.

## 2. Target Audience & Technical Depth
- **Target Viewer:** Developers, product builders, technical managers, and curious professionals who use LLMs and need a durable mental model for when to trust them.
- **Assumed Baseline:** Knows what ChatGPT or Claude is, has seen a hallucinated answer, and understands that models are trained on lots of text. No transformer math or ML research background required.
- **Unpacked From Scratch:** Next-token prediction and probability distributions, why plausibility and truth are different targets, binary classification errors, how benchmark grading and reinforcement learning reward confident guessing, what retrieval does and does not fix, semantic entropy as an uncertainty signal, and the four practical defenses.

## 3. Recommended Length, Pacing & Chapter Arc
- **Target Runtime:** ~4:35–5:00 — a focused explainer with one thesis and five supporting beats, at ~175 spoken words per finished minute including clip padding.
- **Total Word Budget:** ~735 words (8 voiceover paragraphs across 7 chapters).

| # | Chapter ID | Focus | Paragraphs | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: | ---: |
| 1 | `01-hook` | Fake citation paradox + thesis reveal (under 60s before brand sting) | 1 | ~100 | ~0:34 |
| 2 | `02-next-token` | Next-token prediction loop, then the plausibility vs truth gap | 2, 3 | ~180 | ~1:02 |
| 3 | `03-guessing-game` | Binary classification + benchmark incentives reward confident guessing | 4 | ~115 | ~0:39 |
| 4 | `04-reality-check` | Evidence at scale: legal RAG, GSM-Symbolic, summarization leaderboard | 5 | ~115 | ~0:39 |
| 5 | `05-fixes` | Four defenses: grounding, abstention, semantic entropy, verification | 6 | ~130 | ~0:45 |
| 6 | `06-recap` | Compact recap + the "bill for plausibility" thesis callback | 7 | ~65 | ~0:22 |
| 7 | `07-outro` | Separate CTA-only outro (`<OutroScene />`) | 8 | ~28 | ~0:10 |
| **Total** | **7 chapters** | **One thesis, five proof beats, one recap** | **8 paras** | **~733** | **~4:31 + sting/padding ≈ 4:50** |

## 4. Opening Hook Angle (`01-hook`)
- **Hook Type:** Paradox plus high-stakes before/after.
- **First 30s Payoff:** Open on a polished, completely fabricated legal citation that looks ready to file. Then name the phenomenon and flip the common explanation: hallucination is not a random glitch, it is what happens when a system is trained to sound right and rewarded for answering even when it does not know. This sets up the whole video's question without a questionnaire or throat-clearing.

## 5. Scope Boundaries
- **Must-Cover Pillars:**
  - The next-token objective: models learn probability of text, not truth, and fluent falsehoods are still high-probability text.
  - The incentive problem: binary grading and benchmark leaderboards reward guessing over abstaining, so models learn to be confident test takers.
  - The evidence that scale and RAG are not a cure: 17%–33% legal RAG hallucination, up to 65% GSM-Symbolic drop from one irrelevant clause, and a few percent residual hallucination even for top summarization models.
  - The practical defenses: grounding with checkable citations, training and grading abstention, semantic entropy as an uncertainty signal, and human verification of every output.
- **Intentional Skips (Keep Narrative Focused):**
  - Transformer architecture, attention math, tokenizer internals, and pretraining corpus details, because they do not change the incentive story.
  - A full taxonomy of every hallucination type (faithfulness, factuality, reasoning errors, sycophancy), because the video needs one clear causal thread.
  - Model-by-model benchmark rankings and vendor comparisons, because they date quickly and invite tribalism.
  - "Prompt engineering fixes" folklore such as "just tell it not to hallucinate", which the evidence does not support as a primary defense.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes
- **Tone & Visual Motif:** Calm forensic audit of a confident machine. Documents, evidence cards, stamped labels, probability bars, exam grading sheets, and a layered defense stack. Dark technical canvas with semantic colors: cyan for the mechanism, amber for incentives, rose for failure modes, emerald for defenses and wins.
- **Verified Benchmarks / Key Numbers:**
  - **17%–33%** hallucination rate for Lexis+ AI and Westlaw AI-Assisted Research despite RAG marketing (Magesh et al., 2024, source #3).
  - **Up to 65%** performance drop across all state-of-the-art models when one irrelevant clause is added to a GSM-Symbolic math problem (Mirzadeh et al., 2024, source #4).
  - **1.8%–24.2%** hallucination rates on the Vectara HHEM summarization leaderboard, with top models around **2%–3%** (snapshot dated 30 Nov 2026, source #5).
  - **AUROC 0.790 vs 0.691**: semantic entropy beats naive token entropy across 30 task/model combinations (Farquhar et al., Nature 2024, source #2).
  - **Binary grading**: the OpenAI 2025 paper argues training and evaluation reward guessing over acknowledging uncertainty (source #1).
- **Key Visual Assets:** Fabricated case citation card with a rose "FABRICATED" stamp; next-token probability distribution with candidate words; two diverging lanes labeled "PLAUSIBLE" and "TRUE"; exam scorecard comparing "I don't know" (0 points) with a confident guess (expected 0.5 points); three-panel evidence dashboard; four-layer defense stack; receipt-style "THE BILL" recap card.
- **TTS Pronunciation / Voice Notes:** Speak "OpenAI" naturally as one phrase. Say "17 to 33 percent" and "65 percent" (numerals are fine). Avoid saying "RAG" or "LLM" aloud; the narration says "retrieval" and "large language model". "Semantic entropy" is fine. "Spokio Studio" in the outro is the brand name; the previous template clip was heard as "Spokeo" by Whisper but audio was clean, so treat that as a benign proper-noun diff, not a resync trigger.

## 7. Primary Sources & References (Feeds Step 1 & Step 6)
- **[Why Language Models Hallucinate](https://arxiv.org/abs/2509.04664)** — Kalai, Nachum, Vempala, Zhang (OpenAI, 2025). Frames hallucination as binary classification error and argues training/evaluation reward guessing over admitting uncertainty; proposes changing benchmark scoring.
- **[Detecting hallucinations in large language models using semantic entropy](https://www.nature.com/articles/s41586-024-07421-0)** — Farquhar, Kossen, Kuhn, Gal, *Nature* 630, 625–630 (2024). Semantic entropy detects confabulations; AUROC 0.790 vs 0.691 for naive entropy across 30 task/model combinations.
- **[Hallucination-Free? Assessing the Reliability of Leading AI Legal Research Tools](https://arxiv.org/abs/2405.20362)** — Magesh, Surani, Dahl, Suzgun, Manning, Ho (Stanford, 2024). Lexis+ AI and Westlaw AI-Assisted Research hallucinated 17%–33% of the time despite RAG and "hallucination-free" marketing.
- **[GSM-Symbolic: Understanding the Limitations of Mathematical Reasoning in Large Language Models](https://arxiv.org/abs/2410.05229)** — Mirzadeh et al. (Apple, 2024). Changing numerical values and adding one irrelevant clause causes performance drops up to 65%; models replicate reasoning steps rather than reason formally.
- **[Vectara Hallucination Leaderboard](https://github.com/vectara/hallucination-leaderboard)** — Public HHEM benchmark for summarization factual consistency; snapshot dated 30 Nov 2026 shows top models at 1.8%–3.3% and the full list up to 24.2%.
- **[GPT-4 Technical Report](https://arxiv.org/abs/2303.08774)** — OpenAI (2023). Establishes hallucination as a documented limitation of frontier models, useful background for "not a small-model problem".
- **[A Survey on Hallucination in Large Language Models](https://arxiv.org/abs/2311.05232)** — Huang et al. (2023). Background taxonomy and mitigation landscape; not cited on screen.
