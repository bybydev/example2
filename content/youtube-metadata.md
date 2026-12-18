# YouTube Publish Metadata

## Recommended Title *(Step 5 pick — 54 / 100 chars)*
**Post-Training Explained: How AI Models Learn to Behave**

### Alternative A/B Title Ideas
- **Alternative A (paradox / curiosity gap):** Why a 1.3B Model Beat 175B GPT-3
- **Alternative B (concrete comparison):** SFT vs RLHF vs DPO vs RLVR: Post-Training Explained
- **Alternative C (outcome / developer takeaway):** How Post-Training Turns Base Models Into Assistants

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature 2-column split — left giant 3-line headline `POST- / TRAINING / EXPLAINED` (white with rose `TRAINING` pop) under an amber `1.3B BEAT 175B` eyebrow pill and subline “How raw models become assistants”; right bespoke model-factory SVG with a glowing emerald `ASSISTANT / TRAINED BEHAVIOR` output card fed by three color-coded layers (`03 RL`, `02 PREFERENCE`, `01 SFT`) from a dashed cyan `RAW MODEL / next-token predictor` block.
- **Variant B (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`):** Stat-clash hook — giant emerald `1.3B` over white `BEAT` + muted struck-through `175B` on the left; right shows a dim giant `175B / GPT-3 · PRETRAINED` parameter tower behind a glowing emerald `1.3B / INSTRUCTGPT` chip with check medallion and rotated rose `PREFERRED` stamp; handwritten amber caption “not smarter — just taught how to behave.”
- **Variant C (`EXTRA_THUMBNAILS` → `out/thumbnail-c.png`):** Centered takeaway poster — cyan `POST-TRAINING · EXPLAINED` eyebrow and giant `THE 3 LEVERS` headline (white + rose) above three color-coded columns (`01 SFT`, `02 PREFERENCE`, `03 RL`) with icon tiles, descriptors (`imitate examples`, `learn judgment`, `practice & verify`) and rose flow chevrons; bottom-left takeaway `KNOWLEDGE IS GIVEN · BEHAVIOR IS MADE`.
- **Safe zone:** Bottom-right corner (`YOUTUBE_SAFE_ZONES.thumbnailDurationBadge`: x 1030..1280, y 610..720) kept clear on all three variants.

---

## Description (Copy-Paste Ready)

```text
A 1.3 billion parameter model beat GPT-3, a model more than 100 times larger. Not because it was smarter — because it was taught how to behave. That second phase after pretraining is called post-training, and it is where most of a model's personality, reliability, and reasoning ability is actually made.

This video breaks down how raw next-token predictors become useful assistants: what supervised fine-tuning really optimizes, how human rankings shape preference methods like RLHF and DPO, how verifiable rewards and GRPO train reasoning at scale, and the practical recipe that ties it together.

Chapters:
00:00 Hook
00:34 Base vs. Post
01:26 SFT
02:25 Preferences
03:33 RLVR
05:09 Recipe
05:37 Recap & Outro

Key Takeaways:
• Pretraining supplies knowledge; post-training supplies behavior.
• SFT imitates demonstrations with a response-only loss, so its ceiling is the quality of the data.
• Preference methods learn human judgment (RLHF with a reward model + PPO, or DPO directly), but over-optimizing a proxy causes reward hacking.
• Verifiable rewards (math, code, proofs) make RL practical — GRPO drops the value network by using group-relative baselines, and strong reasoning traces can be distilled into smaller models.
• The modern recipe is a data flywheel: SFT → preference optimization → RL at scale where verifiers exist → evaluate after every stage, then retrain.

References & Links:
• Training language models to follow instructions with human feedback (InstructGPT): https://arxiv.org/abs/2203.02155
• Direct Preference Optimization: Your Language Model is Secretly a Reward Model: https://arxiv.org/abs/2305.18290
• Scaling Laws for Reward Model Overoptimization: https://arxiv.org/abs/2210.10760
• Tulu 3: Pushing Frontiers in Open Language Model Post-Training: https://arxiv.org/abs/2411.15124
• DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning: https://arxiv.org/abs/2501.12948
• DeepSeekMath: Pushing the Limits of Mathematical Reasoning in Open Language Models: https://arxiv.org/abs/2402.03300
• The Llama 3 Herd of Models: https://arxiv.org/abs/2407.21783

#PostTraining #LLM #AI
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
post-training,post training,llm post-training,supervised fine-tuning,sft,preference optimization,rlhf,dpo,direct preference optimization,rlvr,grpo,reward model,instructgpt,deepseek r1,r1-zero,verifiable rewards,reward hacking,distillation,ai explained,how llms work,large language models,fine-tuning,llm training,openai,llama 3,tulu 3,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default).
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` — already embedded in the Description above.
- **Thumbnails:** Upload `out/thumbnail.png` as primary; use `out/thumbnail-b.png` and `out/thumbnail-c.png` for YouTube Test & Compare (all 1280×720, bottom-right duration badge zone kept clear).
- **Pinned Comment (Copy-Paste):**
  > Which post-training stage matters most in practice: SFT, preference optimization, or RL against verifiers? Drop your pick below — and tell me which one you want a deep dive on next.
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements (the right side of the outro stays clear).
