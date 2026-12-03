# YouTube Publish Metadata

## Recommended Title
**Reasoning Models Explained: Test-Time Compute, RLVR, GRPO & When Not to Use Them**

### Alternative A/B Title Ideas
- Why AI Suddenly Pauses Before Answering (Reasoning Models Explained)
- Inside Reasoning Models: How Thinking Tokens, RLVR & GRPO Actually Work
- Reasoning Models for Engineers: Mechanics, Costs & Routing Playbook

---

## Thumbnail (`src/Thumbnail.tsx` → `out/thumbnail.png`, 1280×720)
- **Visual hook:** `REASONING MODELS EXPLAINED` (Cyan/White display typography + `TEST-TIME COMPUTE` pill + `RLVR · GRPO · THINKING TOKENS` tags) paired with a high-contrast `FAST LLM (1 PASS)` vs. `<think> MODE (14s PAUSE → SELF-VERIFIED ANSWER)` comparison on the right.
- **Safe zone:** Bottom-right `250×110px` area is kept completely unobstructed (`marginBottom: 88` on the right column) so YouTube's duration badge never covers text or cards.

---

## Description (Copy-Paste Ready)

```text
Why did frontier AI models suddenly stop answering instantly and start pausing for seconds of "Thinking..." before printing a single character? That quiet pause isn't lag — it is test-time compute, a second scaling law that fundamentally changes how AI solves hard engineering problems.

In this deep dive for software engineers and AI builders, we unpack how reasoning models actually work under the hood: why standard LLMs hit a fixed-compute ceiling per token, how RLVR and GRPO train models to backtrack without hand-written traces, how thinking budgets and tool-interleaved loops work at inference, how OpenAI, DeepSeek, Claude, and Gemini compare, and the real production traps (overthinking, hidden-token billing, and unfaithful traces) to watch out for.

Chapters:
00:00 Hook
00:30 Fixed Compute & Test-Time Scaling
02:29 Training with RLVR & GRPO
05:09 Inside a Thinking Pass
07:02 The Reasoning Landscape
08:26 Traps, Costs & Routing Playbook
10:50 Recap & Outro

Key Takeaways:
• Thinking tokens turn serial token generation into working memory, breaking the fixed-FLOPs-per-token ceiling.
• Reinforcement learning with verifiable rewards (RLVR) and critic-free GRPO let models discover self-correction on their own — and distill cleanly into compact 7B/32B models.
• Reasoning is shifting from a separate product line into a tunable cognitive gear with effort controls and tool-interleaved loops.
• Hidden thinking tokens are billed as output tokens and add TTFT latency — route simple prompts to fast models, cap thinking budgets, and pair reasoning models with real automated verifiers (compilers, type checkers, unit tests).

#ReasoningModels #AI #MachineLearning #TestTimeCompute #LLM #DeepSeekR1 #SoftwareEngineering
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
reasoning models explained,test time compute,RLVR,GRPO,DeepSeek R1,OpenAI o3,Claude extended thinking,Gemini thinking,chain of thought,thinking tokens,AI engineering,LLM architecture,reinforcement learning verifiable rewards,LLM routing,unfaithful chain of thought,System 1 System 2 AI
```

*(Character count: 294 / 500)*

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Exact timestamps copied from `content/youtube-chapters.txt` starting at `00:00`
- **Pinned Comment Idea:**
  > Where have reasoning models actually saved you time in production — and where have hidden thinking tokens or overthinking tripped you up? Drop your routing setup below!
- **End Screen:** Right-hand `680×360` end-screen safe zone is kept completely open in `07-outro` (`<OutroScene />`).
