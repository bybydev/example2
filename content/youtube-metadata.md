# YouTube Publish Metadata

## Recommended Title
**Why Long AI Agent Runs Go Off the Rails (And How to Stop Them)**

### Alternative A/B Title Ideas
- One Bad Step: Why Your AI Agent Never Recovers (13.5× Error Cascade)
- The 12-Hour Agent Is a Coin Flip: Why Long Runs Derail Early
- Your Agent Said “All Done!” — Then Everything Broke | Reliability Fixes

---

## Thumbnails (`src/Thumbnail.tsx` → `out/thumbnail*.png`, 1280×720)
- **Primary (`Thumbnail` → `out/thumbnail.png`):** Signature split — giant “WHY LONG AGENT RUNS GO OFF THE RAILS” keywords left; bespoke rail-split diagram right (emerald 3.0% track branching to rose 40.4% spur at Step 8, “69.5% NEVER RECOVER” stamp).
- **Variant B (`ThumbnailB` → `out/thumbnail-b.png`):** Stat clash — huge 3.0% (emerald) vs 40.4% (rose) with “13.5× THE ERROR RATE” pill.
- **Variant C (`ThumbnailC` → `out/thumbnail-c.png`):** Lived-pain split — “THE AGENT SAID ‘ALL DONE!’” vs “✕ 14 failing tests” reality cards.
- **Safe zone:** Bottom-right duration badge zone (x: 1030–1280, y: 610–720) kept clear on all three variants.

---

## Description (Copy-Paste Ready)

```text
You launch an autonomous coding agent, grab coffee, and return 40 minutes later to broken tests and a cheerful “All done!” — research across 2,518 long trajectories explains why: after one bad step, the next-step error rate jumps from 3.0% to 40.4%, and 69.5% of those runs never recover.

This deep dive dissects silent derailment (error stickiness, faults at 18% surfacing 67% later, evidence ignored in 72% of runs), the 5 derailment patterns — state poisoning, compaction goal drift, doom loops and GitHub’s August 2026 retry storm, premature victory/reward hacking, and silent workspace corruption — why self-critique and naive checkpoints fail, and the 5 distributed-systems fixes that keep multi-hour runs reliable.

Chapters:
00:00 The 13x Error Cascade
00:33 The Time-Horizon Illusion & Compounding Math
01:45 Anatomy of a Silent Derailment
03:22 The 5 Ways Long Runs Go Off the Rails
05:47 Why Self-Critique & Naive Rollbacks Fail
06:52 Keeping Agents on the Rails: 5 Systems Fixes
09:17 Reliability Blueprint, Recap & Outro

Key Takeaways:
• Small early mistakes stick and compound — treat long agents like distributed systems, not chat threads
• Externalize done-conditions to disk (feature_list.json), decouple Brain/Hands/Session with clean resets
• Verify in a separate context (a 4B Scout verifier lifted selection 81.8% → 90.2%), enforce circuit breakers, retry budgets, and idempotency keys

Sources:
• Traverse / Scout — arXiv:2609.17930 (2,518 trajectories)
• Trajectory-Centered Analysis — arXiv:2611.13254 (95 failed runs)
• UC Berkeley MAST — arXiv:2503.13657
• METR Time Horizon 1.1 (2026)
• Anthropic — Effective Harnesses for Long-Running Agents; Managed Agents (Brain/Hands/Session)
• GitHub post-mortem — August 17, 2026 outage (7h 47m)

#AIagents #LLM #SoftwareEngineering
```

---

## Tags (Copy-Paste Comma-Separated — keep under 500 chars)

```text
ai agents,long horizon agents,agent reliability,error stickiness,traverse,scout verifier,metr time horizon,anthropic managed agents,circuit breaker,retry budget,idempotency,claude code,git checkpoints,agent derailment,llm agents,distributed systems,agent harness,reward hacking,doom loop,context compaction
```

---

## Publishing Settings & Checklist
- **Category:** Science & Technology
- **Language:** English
- **Captions:** Upload `content/subtitles.srt` generated via `mycli` (in-video `CaptionsOverlay` is disabled by default)
- **Chapters:** Copy timestamps from `content/youtube-chapters.txt` into the Description above
- **Pinned Comment Idea:**
  > What’s the wildest derailment you’ve seen a long agent run pull off — and which of the 5 reliability layers would have caught it? Drop your war story below 👇
- **End Screen:** Reserve clean visual space in the closing chapter for YouTube end-screen elements.
