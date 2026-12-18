# YouTube Publish Metadata

## Recommended Title *(Persisted in Step 5, finalized in Step 6)*
**AI Evals Explained: Benchmarks Score Models, Evals Prove Your Product**

### Alternative A/B Title Ideas
- OpenAI Shut Down Its Evals Platform — Here's What Replaces It
- A 92% Benchmark Score Can Hide a Broken Product: Build Evals Instead
- How to Build an Eval Suite That Catches AI Regressions Before Users Do

---

## Thumbnails *(Persisted in Step 5 — `src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)*
- **Primary (`Thumbnail` → `out/thumbnail.png`):** **AI EVALS / EXPLAINED** — left column stacks giant white **AI** with rose **EVALS** and white **EXPLAINED**, under an eyebrow pill **2026 · EVALS MOVE TO CODE**; two sublines read "Benchmarks score models" (rose ×) and "Evals prove your product" (emerald ✓). Right column is a bespoke eval-lab scene: a tilted cracked rose **BENCHMARK 92%** card (a fixed test) sits behind a cyan-bordered **EVAL — YOUR PRODUCT** scorecard with an emerald 95% ring, "0 wrong approvals" row, and a four-color grading strip. Bottom-right duration badge zone stays clear.
- **Optional A/B/C variants (`EXTRA_THUMBNAILS` → `out/thumbnail-b.png`, `out/thumbnail-c.png`):**
  - **Variant B (split-screen score clash):** Left rose panel shows a **BENCHMARK 92%** with cracked bars and "fixed test · someone else's score"; right cyan/emerald panel shows an **EVAL 95%** check with a **CI GATE: PASS** tag and "your product · proven"; a giant amber **≠** badge pins the contrast at the center divider (bottom-left channel tag; badge zone clear).
  - **Variant C (centered editorial hook):** A cracked green check hero sits above a two-line headline — emerald **GREEN BENCHMARK.** / rose **BROKEN PRODUCT.** — with a cyan pill **WHY YOU NEED EVALS**; top-left channel tag; badge zone clear.
- **Safe zone:** Keep the bottom-right corner clear for YouTube's video duration badge on every variant.

---

## Description (Copy-Paste Ready)

```text
On November 30, 2026, OpenAI shut down its Evals platform — the company that helped popularize evals now points developers to code. This video explains the difference between a benchmark and an eval, why a leaderboard score isn't a release gate, and how to build a small eval suite that catches regressions before your users do.

In under 5 minutes, you'll learn:
• Why public benchmarks (MMLU, GPQA, SWE-bench) saturate and only tell you how a model scores on someone else's fixed test
• The four parts of an eval — dataset, task, grader, threshold — using a support-bot refund example
• How to pick graders you can trust: deterministic checks first, a calibrated LLM judge second, and human review for the judgment calls
• How to close the production loop: capture real failures, grow the dataset, run evals in CI, and treat a score drop as a release blocker
• Two durability habits: version everything (dataset, prompt, model, grader), and reset your baseline whenever you switch models

Chapters:
00:00 Hook
00:30 Benchmarks vs Evals
01:30 Anatomy of an Eval
02:31 Graders & Judges
03:30 Evals in Production
04:25 Recap
04:50 Outro

Key Takeaways:
• A benchmark scores a model on someone else's fixed test; an eval tells you whether your product works on your own traffic.
• Start with 20–50 real cases. Prefer deterministic graders, calibrate any model judge against human labels, and reserve human review for genuine judgment calls.
• Version the dataset, prompt, model, and grader; reset your baseline whenever you switch models; and make a score drop a release blocker, not a curiosity.

References & Links:
• OpenAI API deprecations — Evals platform shutdown: https://developers.openai.com/api/docs/deprecations#2026-06-03-evals-platform
• OpenAI — Evaluation best practices: https://developers.openai.com/api/docs/guides/evaluation-best-practices
• Inspect AI — UK AI Security Institute: https://inspect.aisi.org.uk/
• METR — Task-completion time horizons: https://metr.org/time-horizons/
• SWE-bench official leaderboards: https://www.swebench.com/ (paper: https://arxiv.org/abs/2310.06770)
• GPQA paper: https://arxiv.org/abs/2311.12022
• OpenAI — Introducing SimpleQA: https://openai.com/index/introducing-simpleqa/ (paper: https://arxiv.org/abs/2411.04368)
• Anthropic — A postmortem of three recent issues: https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues

#AIEvals #LLMEvals #AITesting
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
ai evals,llm evals,ai evaluations,llm evaluation,openai evals,promptfoo,inspect ai,swe-bench,gpqa,llm as a judge,llm judge,eval suite,ai testing,ci regression testing,eval driven development,ai product,mlops,spokio studio
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above
- **Pinned Comment Idea (copy-paste):**
  > What is the first eval you are adding to your AI product? Drop it below — and if you want a starting point: 20–50 real cases, graders you have actually calibrated, and a CI gate that blocks regressions before customers see them.
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements.
