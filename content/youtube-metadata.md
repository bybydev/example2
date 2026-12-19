# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**Chain of Thought Explained: How "Think Step by Step" Works**

### Alternative A/B Title Ideas
- **A (curiosity / paradox):** *"Think Step by Step" Works. But Is the AI Telling You the Truth?* — leans into the unfaithful-explanation twist.
- **B (concrete metric / comparison):** *From 10.4% to 40.7%: Why "Think Step by Step" Works* — leads with the verified zero-shot GSM8K jump.
- **C (outcome / developer takeaway):** *Chain of Thought in LLMs: Prompting, Voting & RL Explained* — search-friendly map of the full arc.

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** **CHAIN OF / THOUGHT / EXPLAINED** — signature 2-column split. Left: giant 3-line white headline with `accentRose` pop on "THOUGHT", cyan eyebrow "Prompting → RL → Limits", and mono subline "the prompt trick, the reasoning models, and the fine print". Right: bespoke cyan step-chain illustration — prompt chip `let's think step by step` → steps 1 → 2 → 3 → emerald answer tile `42 ✓`, with rose handwritten caveat "…not always the real reason" above the badge zone.
- **Variants A/B/C (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B — "ONE LINE. / BIG JUMP.":** centered benchmark stat clash (`10.4% → 40.7%` amber → emerald), amber eyebrow "GSM8K · no new model weights", cyan prompt pill `"let's think step by step."`.
  - **Variant C — "CLEAN STEPS. / HIDDEN REASON.":** editorial typography over a cyan chain strip (`prompt → 1 → 2 → 3 → 42 ✓`) with a rose dashed bypass arrow under the steps and a "the real reason?" pill.
- **Safe zone:** Bottom-right duration badge (`x: 1030..1280, y: 610..720`) is kept clear on all three variants (all text/icons end above `y: 610` or left of `x: 1030`).

---

## Description (Copy-Paste Ready)

```text
"Let's think step by step." One short line took a language model from 10.4% to 40.7% on grade-school math, with no new weights and no fine-tuning. So why does forcing intermediate steps work, how did it become the engine behind RL-trained reasoning models, and when does the written chain of thought stop telling the truth?

This video breaks chain of thought (CoT) down into three eras — prompting, decoding-time sampling, and reinforcement learning — then lays out the fine print: unfaithful explanations, failed intrinsic self-correction, overthinking, and the monitorability tax.

Chapters:
00:00 Hook
00:28 The Prompting Trick
01:20 Sample, Then Vote
02:11 Training Models to Think
03:34 The Fine Print
05:00 Outro

Key Takeaways:
• A chain of thought turns one hard forward pass into several easier conditioned steps — each step is fresh text the model can read before predicting the next token.
• Few-shot exemplars, zero-shot "let's think step by step", self-consistency voting, and budget forcing all trade extra tokens at inference time for accuracy.
• RL-trained reasoning models (o1, DeepSeek-R1, s1) learn to write their own long chains; test-time compute becomes a scaling knob alongside parameters.
• The written chain is a computation aid, not a guaranteed audit trail: it can rationalize hidden biases, intrinsic self-correction often fails, longer reasoning can overthink, and heavy optimization pressure creates a monitorability tax.

References & Links:
• Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Wei et al., 2022): https://arxiv.org/abs/2201.11903
• Large Language Models are Zero-Shot Reasoners (Kojima et al., 2022): https://arxiv.org/abs/2205.11916
• Self-Consistency Improves Chain of Thought Reasoning in Language Models (Wang et al., 2022): https://arxiv.org/abs/2203.11171
• Language Models Don't Always Say What They Think (Turpin et al., 2023): https://arxiv.org/abs/2305.04388
• Measuring Faithfulness in Chain-of-Thought Reasoning (Lanham et al., 2023): https://arxiv.org/abs/2307.13702
• Large Language Models Cannot Self-Correct Reasoning Yet (Huang et al., 2024): https://arxiv.org/abs/2310.01798
• Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters (Snell et al., 2024): https://arxiv.org/abs/2408.03314
• Learning to reason with LLMs — OpenAI o1 (2024): https://openai.com/index/learning-to-reason-with-llms/
• DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning (DeepSeek-AI, 2025): https://arxiv.org/abs/2501.12948
• s1: Simple test-time scaling (Muennighoff et al., 2025): https://arxiv.org/abs/2501.19393
• Do NOT Think That Much for 2+3=? On the Overthinking of o1-Like LLMs (Chen et al., 2025): https://arxiv.org/abs/2412.21187
• Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation (Baker et al., 2025): https://arxiv.org/abs/2503.11926

#ChainOfThought #LLM #AIReasoning
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
chain of thought,chain of thought explained,chain of thought prompting,cot prompting,let's think step by step,zero shot chain of thought,few shot prompting,self consistency,self-consistency llm,test time compute,reasoning models,llm reasoning,openai o1,deepseek r1,deepseek-r1,s1 test time scaling,budget forcing,ai reasoning,large language models,llm explained,how llms work,ai explained,machine learning,reinforcement learning,monitorability,ai safety,unfaithful explanations
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` (generated via `mycli`, text-polished in Step 3/6 with timestamps preserved; in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above
- **Pinned Comment Idea:**
  > Which failure mode of chain of thought surprised you most: a clean explanation that rationalizes a hidden hint, or reasoning models that burn hundreds of extra tokens overthinking 2 + 3? And if you could only keep one trick — self-consistency voting or budget forcing — which would you wire into your pipeline first?
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements (the outro keeps the right 680px clear).
