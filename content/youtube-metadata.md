# YouTube Publish Metadata

## Recommended Title
**Pretraining Explained: How LLMs Learn From Trillions of Tokens**

### Alternative A/B Title Ideas
- The Simple Loop That Trains a Frontier LLM
- Chinchilla, MoE & 16,000 GPUs: Pretraining by the Numbers
- Why Post-Training Can't Beat the Base Model

---

## Thumbnails (`src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)
- **Primary (`Thumbnail` → `out/thumbnail.png`):** `PRETRAINING EXPLAINED.` on the left with a bespoke token-compression press illustration on the right, plus `15.6T tokens` and `16K H100s` metric pills.
- **Variant B (`ThumbnailB` → `out/thumbnail-b.png`):** `JUST NEXT-TOKEN PREDICTION?` editorial hook with a single next-token probability card (`The cat sat on the → mat`, 82%).
- **Variant C (`ThumbnailC` → `out/thumbnail-c.png`):** `PREDICT. COMPRESS. SCALE.` verb stack paired with a circular data-to-base-model loop diagram.
- **Safe zone:** The bottom-right duration badge zone (`x: 1030..1280, y: 610..720`) stays clear on all three variants.

---

## Description (Copy-Paste Ready)

```text
Every frontier language model starts the same way: predicting the next token, over and over, across trillions of tokens of text. That simple objective is pretraining, and keeping it alive through a months-long run across thousands of GPUs is the real engineering challenge.

This video breaks down the full pretraining stack: the cross-entropy objective and decoder-only Transformer, the data curation funnel behind FineWeb and Llama 3, scaling laws from Kaplan to Chinchilla, Mixture of Experts, 4D parallelism, and the reliability systems that keep a run moving. It closes with why the base model sets the ceiling that post-training can shape but cannot easily escape.

Chapters:
00:00 The Hook
00:28 Next-Token Prediction
01:24 Data Is the Product
02:26 Scaling Laws
03:32 Training at Scale
04:35 The Base Model
05:08 Recap & Outro

Key Takeaways:
• Pretraining is self-supervised next-token prediction: every position in ordinary text becomes its own labeled training example.
• A strong next-token predictor is a compression engine, internalizing grammar, facts, style, and a surprising amount of reasoning along the way.
• Data quality is often the cheapest performance gain, from MinHash dedup to quality classifiers and mixes like Llama 3's 50/25/17/8 split.
• Chinchilla showed parameters and tokens should scale together (about 20 tokens per parameter), yet modern models intentionally overtrain because inference costs dominate.
• Keeping a frontier run healthy takes 4D parallelism, low-precision math, checkpointing, and automatic restarts. Meta logged 466 interruptions in a 54-day window for Llama 3, including 419 unexpected ones.
• Post-training shapes behavior, but the pretraining corpus sets the knowledge ceiling and the blind spots the base model inherits.

References & further reading:
• Vaswani et al., Attention Is All You Need (2017): https://arxiv.org/abs/1706.03762
• Brown et al., Language Models are Few-Shot Learners (GPT-3, 2020): https://arxiv.org/abs/2005.14165
• Kaplan et al., Scaling Laws for Neural Language Models (2020): https://arxiv.org/abs/2001.08361
• Hoffmann et al., Training Compute-Optimal Large Language Models (Chinchilla, 2022): https://arxiv.org/abs/2203.15556
• Ouyang et al., Training Language Models to Follow Instructions with Human Feedback (InstructGPT, 2022): https://arxiv.org/abs/2203.02155
• Delétang et al., Language Modeling Is Compression (2023): https://arxiv.org/abs/2309.10668
• Jiang et al., Mixtral of Experts (2024): https://arxiv.org/abs/2401.04088
• Penedo et al., The FineWeb Datasets (2024): https://arxiv.org/abs/2406.17557
• Llama Team, AI @ Meta, The Llama 3 Herd of Models (2024): https://arxiv.org/abs/2407.21783
• DeepSeek-AI, DeepSeek-V3 Technical Report (2024): https://arxiv.org/abs/2412.19437

#Pretraining #LLMs #MachineLearning #DeepLearning #AIEngineering
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
LLM pretraining,how LLMs are trained,pretraining explained,next-token prediction,cross-entropy loss,decoder-only transformer,language model training,data curation,FineWeb,Chinchilla scaling laws,Kaplan scaling laws,scaling laws LLM,Llama 3 training,Mixture of Experts,DeepSeek-V3,4D parallelism,distributed training,GPU cluster reliability,base model vs instruct model,post-training,SFT,RLHF,AI engineering,deep learning
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` (124 cues generated via `mycli`; in-video `CaptionsOverlay` is disabled by default).
- **Chapters:** The timestamps above match `content/youtube-chapters.txt`; YouTube requires the first chapter at `00:00` and at least three listed chapters.
- **Thumbnails:** Upload `out/thumbnail.png` as the primary and test `out/thumbnail-b.png` / `out/thumbnail-c.png` in YouTube's Test & Compare.
- **Pinned Comment:**
  > Which part of pretraining surprised you most: the data curation funnel, the Chinchilla correction, or keeping 16,000 GPUs alive through 466 interruptions? Drop your questions and your favorite primary sources below. If this helped, subscribe to Spokio Studio for more engineering-first AI explainers.
- **End Screen:** The final chapter's reusable outro scene keeps the right-hand end-screen area clear for YouTube end-screen elements.
