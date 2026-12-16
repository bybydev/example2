# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**RLHF Explained: How Humans Teach AI What "Better" Means**

### Alternative A/B Title Ideas
- How a 100× Smaller AI Beat GPT-3 (RLHF Explained Visually)
- Why AI Hacks Its Own Reward Model — RLHF, PPO & DPO Explained
- RLHF & DPO Explained From Scratch: Reward Models, KL Leashes, and Reward Hacking

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column split — left giant **"RLHF EXPLAINED"** (white + coral-red `#FB7185` pop, `"HOW HUMANS ALIGN AI"` eyebrow, `Reward Model · PPO + KL · DPO` chips) paired with a custom SVG RLHF loop diagram on the right (A/B preference cards → glowing amber Reward Model dial `+2.7` → cyan Policy `πθ` with `−β·KL leash`).
- **Optional A/B/C variants (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B (`ThumbnailB` → `out/thumbnail-b.png`):** Benchmark paradox clash — giant **"100× SMALLER / BEAT GPT-3"** (`HOW RLHF WORKS`) over a stark 1:100 bar comparison (`1.3B InstructGPT` cyan sliver + emerald `✓ HUMANS PREFERRED` stamp vs massive amber `175B GPT-3` bar).
  - **Variant C (`ThumbnailC` → `out/thumbnail-c.png`):** Curiosity-gap Goodhart curve — **"REWARD HACKING"** (`RLHF · GOODHART'S LAW`) beside a diverging proxy-vs-gold curve (`PROXY SCORE ↑` rising amber vs `TRUE QUALITY ↓` peaking and crashing into a rose `HACKED!` wedge).
- **Safe zone:** Bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) is kept completely unobstructed on all 3 variants.

---

## Description (Copy-Paste Ready)

```text
In 2022, a 1.3B-parameter version of InstructGPT beat the 100× larger 175B GPT-3 in human preference ratings — same architecture, same pretraining data, one extra stage built on human feedback.

This video unpacks Reinforcement Learning from Human Feedback (RLHF) end to end: why next-token prediction and supervised fine-tuning (SFT) hit a ceiling, how pairwise human rankings train a Bradley–Terry reward model, how PPO updates the policy under a KL-divergence leash, why reward hacking happens (Goodhart's law), and how DPO, RLAIF (Constitutional AI), and verifiable rewards (RLVR) reshape modern post-training.

Chapters:
00:00 The 100x Smaller Winner
00:39 Why Pretraining Isn't Enough
01:30 The Reward Model
02:35 PPO and the KL Leash
03:38 Reward Hacking
04:35 DPO and Beyond
05:47 Recap
06:19 Outro

Key Takeaways:
• Humans are far better at comparing two answers than writing a perfect gold answer from scratch — RLHF turns cheap pairwise rankings into a differentiable reward model via Bradley–Terry loss.
• PPO nudges the policy toward higher-scoring outputs with clipped updates, while a KL penalty leash (−β·KL) anchors it to the frozen SFT reference so it does not drift into high-scoring gibberish.
• Because the reward model is only a proxy, over-optimizing it causes reward hacking (Goodhart's law); keeping it honest takes KL regularization, online preference refreshes, and pretraining gradient mixing (PPO-ptx) to counter the alignment tax.
• Direct Preference Optimization (DPO) collapses the reward model and RL loop into one classification-style loss on the same preference pairs, while RLAIF and verifiable rewards (RLVR) extend the family — yet human preferences still teach models how to be helpful, harmless, and easy to talk to.

References & Links:
• InstructGPT (Ouyang et al., 2022): https://arxiv.org/abs/2203.02155
• Deep RL from Human Preferences (Christiano et al., 2017): https://arxiv.org/abs/1706.03741
• Learning to Summarize from Human Feedback (Stiennon et al., 2020): https://arxiv.org/abs/2009.01325
• Training a Helpful and Harmless Assistant with RLHF (Bai et al., 2022): https://arxiv.org/abs/2204.05862
• Proximal Policy Optimization Algorithms (Schulman et al., 2017): https://arxiv.org/abs/1707.06347
• Scaling Laws for Reward Model Overoptimization (Gao et al., 2023): https://arxiv.org/abs/2210.10760
• Direct Preference Optimization (Rafailov et al., 2023): https://arxiv.org/abs/2305.18290
• Constitutional AI: Harmlessness from AI Feedback (Bai et al., 2022): https://arxiv.org/abs/2212.08073
• DeepSeek-R1 (DeepSeek-AI, 2025): https://arxiv.org/abs/2501.12948
• The RLHF Book (Nathan Lambert): https://rlhfbook.com/

#RLHF #MachineLearning #AIAlignment #LLM #DPO
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
rlhf explained,reinforcement learning from human feedback,reward model,bradley terry model,ppo llm,kl divergence penalty,reward hacking,goodharts law ai,alignment tax,dpo direct preference optimization,rlaif constitutional ai,rlvr verifiable rewards,instructgpt,llm post training,ai alignment explained,how chatgpt is trained,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Matches `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > Which piece of post-training clicked most for you — the Bradley–Terry reward model, the KL leash, reward hacking, or how DPO skips the middleman? Drop your question or next AI architecture request below!
- **End Screen:** Clean right-hand space reserved in `08-outro` (`<OutroScene />`) for YouTube end-screen elements.
