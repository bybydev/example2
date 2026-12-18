# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**How LLMs Are Actually Trained (Not What You Think)**

### Alternative A/B Title Ideas
- **A (curiosity / paradox):** LLMs Aren't Taught Answers — They're Steered by Rewards
- **B (concrete metric / comparison):** From 15.6% to 77.9%: How RL Teaches LLMs to Reason
- **C (outcome / developer takeaway):** The 3-Stage LLM Training Pipeline Explained in 7 Minutes

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Giant 3-line title keywords **HOW / LLMs ARE / TRAINED** (white → cyan → coral-rose `accentRose`) on the left, paired on the right with a bespoke "training control room" SVG: token chips (`The · cat · sat`) feeding a glowing TRANSFORMER block, next-token probability bars (`sat` 82% highlighted), a descending pretraining loss curve, and a 3-stage pipeline strip (PRETRAIN · POST-TRAIN · REASONING RL).
- **Variants B & C (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B (three-stage editorial typography):** Stacked **PREDICT. / ALIGN. / REASON.** headline (white / amber `accentWarm` / emerald `accentEmerald`) beside three numbered stage cards — 01 PRETRAINING, 02 POST-TRAINING, 03 REASONING RL — each with a short detail line and mini metric-bar sparkline.
  - **Variant C (benchmark-jump hook):** **RL MAKES IT REASON** (white + emerald) with an AIME 2024 pass@1 callout (`15.6% → 77.9%`) beside a bold rising bar chart comparing BASE MODEL 15.6% to R1-ZERO · PURE RL 77.9%, tied together by an amber 5× jump arrow.
- **Safe zone:** All three variants keep the bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) free of text, numbers, and diagram labels — only the decorative blueprint grid/glow reaches that corner, and all right-column visuals sit above `y ≈ 600`.

---

## Description (Copy-Paste Ready)

```text
An LLM isn't "taught answers" in one shot. It starts as a next-token prediction engine, then gets shaped by demonstrations, human preferences, and verifiable rewards into an assistant that reasons step by step.

This video breaks down the real 3-stage training pipeline — pretraining on trillions of tokens, SFT + RLHF/DPO for alignment, and reasoning RL with verifiable rewards (GRPO) — including the data filtering, scaling laws, GPU clusters, and safety evals that decide what ships. Plus the InstructGPT and DeepSeek-R1 numbers that show why each stage matters.

Chapters:
00:00 Hook
00:32 Pretraining
01:42 Data and Scale
03:01 Post-Training
04:16 Reasoning RL
05:35 Safety and Evals
06:15 Recap and Outro

Key Takeaways:
• Pretraining compresses trillions of tokens via next-token prediction into a base model; cross-entropy loss + backprop update billions of weights.
• Data curation and scaling laws matter: Chinchilla showed ~20 tokens per parameter (70B on 1.4T tokens) can beat a 280B model at equal compute.
• Post-training steers the base predictor with demonstrations (SFT) and preferences; InstructGPT 1.3B was preferred over 175B GPT-3.
• Reasoning RL rewards verifiable correctness: DeepSeek-R1-Zero's AIME 2024 pass@1 rose from 15.6% to 77.9% with pure RL — while reward hacking and contamination remain real limits.
• Safety fine-tuning, red teaming, and evals balance violation rate against false refusals before release.

References & Links:
• Attention Is All You Need (Transformer): https://arxiv.org/abs/1706.03762
• Scaling Laws for Neural Language Models: https://arxiv.org/abs/2001.08361
• Training Compute-Optimal Large Language Models (Chinchilla): https://arxiv.org/abs/2203.15556
• Training Language Models to Follow Instructions with Human Feedback (InstructGPT): https://arxiv.org/abs/2203.02155
• Direct Preference Optimization (DPO): https://arxiv.org/abs/2305.18290
• Constitutional AI: Harmlessness from AI Feedback: https://arxiv.org/abs/2212.08073
• The Llama 3 Herd of Models: https://arxiv.org/abs/2407.21783
• DeepSeek-R1: Incentivizing Reasoning Capability via RL: https://arxiv.org/abs/2501.12948
• DeepSeekMath (GRPO): https://arxiv.org/abs/2402.03300

#LLM #MachineLearning #AI
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
how llms are trained,llm training explained,how large language models work,llm pretraining,next token prediction,transformer explained,supervised fine tuning,rlhf explained,dpo explained,reinforcement learning llm,deepseek r1,grpo,chain of thought,ai reasoning models,llm alignment,ai safety evals
```

---

## Publishing Settings & Checklist
- **Title:** How LLMs Are Actually Trained (Not What You Think)
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above (already mirrored verbatim, starting at `00:00`)
- **Thumbnails:** Render `Thumbnail` → `out/thumbnail.png` (primary) plus `ThumbnailB` → `out/thumbnail-b.png` and `ThumbnailC` → `out/thumbnail-c.png` for YouTube Test & Compare
- **Pinned Comment Idea:**
  > Which stage of LLM training surprised you most: pretraining, post-training, or reasoning RL? And what's the biggest myth you want debunked next — scaling laws, RLHF, or reward hacking? Drop your questions below and I'll answer the best ones. All papers are linked in the description.
- **End Screen:** Chapter 07 reserves clean right-hand space for YouTube end-screen elements (subscribe + next-video card); `OutroScene` uses `showEndScreenGuides={false}`.
