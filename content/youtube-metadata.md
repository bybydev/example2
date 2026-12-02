# YouTube Publish Metadata

## Recommended Title
**AI Distillation Explained: How Small Models Rival Frontier Giants**

### Alternative A/B Title Ideas
- How a 7B Laptop Model Rivals a 671B Giant (AI Distillation Explained)
- AI Distillation vs Quantization & Pruning: How Fast Models Actually Work
- Dark Knowledge, Reasoning Traces & Reverse KL: AI Distillation Deep Dive

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** Bold 3-word stack `AI DISTILLATION EXPLAINED` with `671B → 7B · 100× SMALLER` paired with an Amber Frontier Teacher → Emerald Local Student funnel (`DARK KNOWLEDGE` + `CoT TRACES`).
- **Safe zone:** Right-side graphic is elevated with `marginBottom: 92` so the bottom-right `250×110` YouTube duration badge zone stays completely clear.

---

## Description (Copy-Paste Ready)

```text
How can a 7-billion-parameter model running quietly on a laptop solve the exact same math puzzle as a 671-billion-parameter datacenter giant? It isn't by zipping weights or deleting layers — it's knowledge distillation.

In this engineering deep dive, we break down how AI distillation actually works under the hood: from Geoffrey Hinton's "dark knowledge" and softmax temperature scaling, to intermediate hidden-state matching, on-policy Reverse-KL distillation, DeepSeek-R1 reasoning traces, model collapse, the API distillation wars, and a practical 4-step builder playbook for deciding when to distill your own model.

Chapters:
00:00 The Compression Paradox
00:32 Distillation vs. Quantization & Pruning
01:40 Logit Distillation & Dark Knowledge
03:27 Feature Matching & On-Policy Distillation
05:12 LLM & Reasoning Distillation
07:05 Ceilings, Model Collapse & API Wars
08:51 When to Distill: Builder Playbook
10:42 Key Takeaways & Outro

Key Takeaways:
• Quantization shrinks precision and pruning cuts connections, while distillation trains a brand-new compact student to imitate a teacher's judgment.
• Softmax temperature (T = 2–5) lifts buried runner-up probabilities ("dark knowledge") out of rounding noise, giving small models rich concept geometry.
• On-policy distillation (GKD) and Reverse KL fix autoregressive exposure bias by letting the student lock tightly onto high-quality teacher modes.
• Modern LLM distillation transfers full Chain-of-Thought reasoning traces (like DeepSeek-R1 into Qwen/Llama) and powers fast production tiers like Gemini Flash, Claude Haiku, and GPT-4o mini.
• Treat distillation as rung 4 on the engineering ladder (Prompting → RAG → Fine-Tuning → Distillation), always anchored on a golden eval set and real human data to prevent model collapse.

#AIDistillation #KnowledgeDistillation #MachineLearning #LLM #AIEngineering
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
ai distillation,knowledge distillation,ai distillation explained,llm distillation,dark knowledge hinton,softmax temperature distillation,on policy distillation,reverse kl divergence,deepseek r1 distillation,distillation vs quantization vs pruning,model collapse,habsburg ai,synthetic data fine tuning,reasoning traces,small language models,ai engineering,machine learning explained
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Timestamps synced directly from `content/youtube-chapters.txt`
- **Pinned Comment Idea:**
  > If you were distilling a compact 7B–8B model for your own stack tomorrow, which production task would you target first — routing, document extraction, code autocomplete, or SQL generation? Drop it below!
- **End Screen:** Right-hand `680×360` end-screen card zones are kept completely clean inside `08-outro` (`<OutroScene />`).
