# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**Why AI Hallucinates — And Why Bigger Models Won't Fix It**

### Alternative A/B Title Ideas
- AI Hallucination Is Not a Bug — It's the Objective
- 17% to 33%: Even "Hallucination-Free" AI Legal Tools Make Things Up
- Why AI Makes Things Up (It's Not What You Think)

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** “WHY AI / MAKES THINGS / UP” (white + rose “UP”) with a fabricated case-citation card stamped “FABRICATED,” a 99% confidence ring, and a “FACT CHECK 0” chip.
- **Variant B (`ThumbnailB` → `out/thumbnail-b.png`):** Centered “WHY AI CAN'T STOP GUESSING” hook with two scored answer cards (“I don't know” = 0 points vs. a confident guess = 0 or 1 point) and a coin flip between them.
- **Variant C (`ThumbnailC` → `out/thumbnail-c.png`):** Editorial “AI HALLUCINATION, EXPLAINED” headline over a verified-stat band: 17–33% legal RAG, −65% from one odd clause, 1.8–24.2% summaries.
- **Safe zone:** Bottom-right duration badge kept clear on every variant; all three use the dark technical palette with rose/amber/cyan accents.

---

## Description (Copy-Paste Ready)

```text
Why does AI make things up with total confidence? Because it was trained to sound right, not to be right — and the way we grade models rewards guessing over admitting uncertainty.

This video breaks down the actual mechanism: next-token prediction, binary grading, benchmark incentives, and the evidence that scale and retrieval reduce hallucinations without fixing the objective. Then it covers the four defenses that do help: grounding, abstention, semantic entropy, and verification.

Chapters:
00:00 Hook
00:28 Next Token
01:21 The Guessing Game
01:57 Reality Check
02:33 What Actually Helps
03:13 Recap
03:36 Outro

Key Takeaways:
• Hallucination is the predictable output of optimizing next-token plausibility, not a random glitch waiting for a bigger model.
• Benchmarks and reinforcement learning reward confident answers, while "I don't know" earns nothing — so models learn to guess.
• Retrieval and scale reduce the rate but do not change the objective: a Stanford study found legal RAG tools still hallucinated 17–33% of the time.
• Grounding, abstention training, semantic entropy, and human verification make the failure visible — which is what makes the tool usable.

References & Links:
• Why Language Models Hallucinate (OpenAI, 2025): https://arxiv.org/abs/2509.04664
• Detecting hallucinations using semantic entropy (Nature, 2024): https://www.nature.com/articles/s41586-024-07421-0
• Hallucination-Free? Assessing Leading AI Legal Research Tools (Stanford, 2024): https://arxiv.org/abs/2405.20362
• GSM-Symbolic: Limitations of Mathematical Reasoning in LLMs (Apple, 2024): https://arxiv.org/abs/2410.05229
• Vectara Hallucination Leaderboard: https://github.com/vectara/hallucination-leaderboard
• GPT-4 Technical Report (OpenAI, 2023): https://arxiv.org/abs/2303.08774

#AI #Hallucination #LLM
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
ai hallucination,why ai hallucinates,llm hallucination,ai makes things up,large language models,next token prediction,semantic entropy,ai fact checking,retrieval augmented generation,rag hallucination,ai reliability,ai trust,openai research,ai benchmarks,hallucination explained,ai explained,machine learning,ai safety,ai evaluation,gpt hallucination,ai legal research,gsm symbolic,ai summarization,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above
- **Pinned Comment Idea:**
  > What's the most confident wrong answer an AI has ever given you? Drop it below — and tell me whether you caught it before it cost you anything.
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements.
