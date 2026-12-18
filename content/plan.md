# Video Plan — AI Evals Explained

> **Step 0 Output (Persisted Handoff):** Created in Step 0 and approved/locked before Step 1. Feeds **Step 1** (`content/storyboard.md`), **Step 5** (`src/Thumbnail.tsx`), and **Step 6** (`content/youtube-metadata.md` references/links).

---

## 1. Topic Angle & Core Thesis

- **Topic:** AI evaluations ("evals") for people building with LLMs — what they are, why public benchmarks are not enough, and how to build a small eval harness that actually protects a product.
- **Core Thesis:** A benchmark tells you how a model scores on someone else's test. An eval tells you whether *your* product works. In 2026, with vendor eval dashboards shutting down and leaderboards saturating, the durable skill is building a small, task-specific eval suite tied to real production traffic, with graders you trust and a CI gate that blocks regressions.
- **Why Now / Misconception:** OpenAI's Evals API and dashboard shut down on **November 30, 2026**, and its own migration guide points developers to code-first tools like Promptfoo. Many teams still treat a leaderboard rank or a single "vibe check" as evidence their AI feature is ready. Meanwhile, METR's time-horizon work shows agent capability doubling roughly every 7 months, so the failure modes that matter keep shifting toward longer, multi-step tasks that no static benchmark captures. Anthropic's September 2025 postmortem is the cautionary tale: its standard benchmarks and spot checks did not catch a real quality degradation, because the evals were not sensitive to the actual user-facing failure.

## 2. Target Audience & Technical Depth

- **Target Viewer:** Developers, PMs, and technical founders shipping LLM features (chatbots, RAG, agents, coding assistants) who have heard "evals" but have not built a suite.
- **Assumed Baseline:** Comfort with calling an LLM API, writing a prompt, and reading a test suite or CI pipeline. No statistics background assumed.
- **Unpacked From Scratch:** Benchmark vs. eval distinction, the four parts of an eval (dataset, task, grader, threshold), the grader ladder (code → calibrated LLM judge → human), judge biases, and the production-to-regression loop.

## 3. Recommended Length, Pacing & Chapter Arc

- **Target Runtime:** ~7–8 minutes — enough to build the mental model and walk one full loop, without turning into an eval-framework tour. Calibrated at ~175 spoken words per finished minute including padding.
- **Total Word Budget:** ~1,150 words.

| # | Chapter ID | Focus | Target Words | Est. Time |
| --- | --- | --- | ---: | ---: |
| 1 | `01-hook` | The 2026 eval-platform shutdown paradox + thesis (25–45s, `<60s` before brand sting) | ~95 | ~0:33 |
| 2 | `02-benchmarks` | Why public benchmarks saturate and what they are actually for | ~210 | ~1:12 |
| 3 | `03-anatomy` | The four parts of an eval and the task-specific scorecard | ~220 | ~1:15 |
| 4 | `04-graders` | Grader ladder, LLM-as-judge, bias and calibration | ~220 | ~1:15 |
| 5 | `05-production` | Eval-driven development: production failures → dataset → CI gate → monitoring | ~220 | ~1:15 |
| 6 | `06-recap` | Three-step recap | ~90 | ~0:31 |
| 7 | `07-outro` | Separate Spokio Studio CTA | ~55 | ~0:19 |
| **Total** | **7 chapters** | | **~1,110** | **~6:20 + padding ≈ 7:10** |

## 4. Opening Hook Angle (`01-hook`)

- **Hook Type:** Paradox / news peg.
- **First 30s Payoff:** "On November 30, 2026, OpenAI shut down its Evals platform. The company that popularized evals just told developers to move them into code. That is not the end of evals. It is the moment evals stop being a dashboard and become part of your product." Then land the thesis: benchmarks measure models, evals measure your product.

## 5. Scope Boundaries

- **Must-Cover Pillars:**
  - Benchmark vs. eval: what each answers, and why leaderboard scores are a model-selection input, not a ship decision.
  - Anatomy of one eval: dataset, task, grader, threshold — with a concrete support-bot or RAG example.
  - Grader ladder: deterministic checks first, calibrated LLM judge second, human review for the hard tail; name position/verbosity bias and judge–human agreement.
  - The production loop: sample real failures, grow the dataset, run in CI, monitor drift, re-baseline when models change.
- **Intentional Skips (Keep Narrative Focused):**
  - No tour of every eval framework (Inspect, Promptfoo, Braintrust, LangSmith, etc.) — name Inspect and Promptfoo once as examples, then move on.
  - No deep statistics (confidence intervals, bootstrap, power analysis) — mention "enough cases to trust the delta" without a math detour.
  - No safety/red-teaming eval taxonomy — worth its own video; one sentence of acknowledgment at most.
  - No model-specific benchmark score comparisons — scores age badly and would date the video.

## 6. Tone, Visual Motif, Benchmarks & Pronunciation Notes

- **Tone & Visual Motif:** Calm, engineering-minded explainer. Visual system = "eval lab": a leaderboard that cracks under its own weight, then a clean four-stage scorecard pipeline, a grader ladder, and a CI gate. Use the channel palette semantically: cyan for the product/eval path, amber for trade-offs and judge bias, emerald for wins and passing gates, rose for failures and regressions.
- **Verified Benchmarks / Key Numbers:**
  - OpenAI Evals API and dashboard shut down **November 30, 2026**; notice date June 3, 2026 — source #1.
  - METR: task-completion time horizon doubling roughly every **7 months** over six years; measurements above **16 hours** are unreliable with the current task suite (page last updated September 8, 2026) — source #4.
  - SWE-bench: **2,294** original task instances from **12** Python repositories; SWE-bench Verified is a human-filtered **500**-instance subset — source #5.
  - GPQA: **448** expert-written questions; PhD-level experts score **65%** (74% discounting acknowledged mistakes), skilled non-experts **34%** with web access, GPT-4 baseline **39%** — source #6.
  - SimpleQA: **4,326** short fact-seeking questions; models are consistently overconfident relative to accuracy — source #7.
  - Inspect: **200+** pre-built evals, open source, built by the UK AI Security Institute and Meridian Labs — source #3.
  - OpenAI eval guidance names "vibe-based evals" as an anti-pattern and flags position bias and verbosity bias in LLM judges — source #2.
- **Key Visual Assets:** Leaderboard panel with saturating bars; benchmark-vs-eval split diagram; four-stage eval anatomy pipeline; grader ladder with a calibrated judge dial; production → dataset → CI → monitor loop; Anthropic postmortem as a "missed regression" callout. No external logos required; text labels and simple SVG geometry are enough.
- **TTS Pronunciation / Voice Notes:** Say "evals" as a word ("ee-vals") — Chatterbox handles it, but avoid starting a paragraph with the bare word "Evals" repeatedly. Say "M L U" only if needed (avoid reciting benchmark acronyms; show them on screen). "GPQA" is not spoken. "METR" is spoken as "meter" — avoid the acronym in narration and say "METR" only if written as "METR"; safer to say "one research group" or "METR" once. "Anthropic" = an-THROP-ik. "Promptfoo" = prompt-foo. Avoid "LLM-as-a-judge" hyphen stack in speech; say "using a model as the judge."

## 7. Primary Sources & References (Feeds Step 1 & Step 6)

- **[OpenAI API deprecations — Evals platform shutdown](https://developers.openai.com/api/docs/deprecations#2026-06-03-evals-platform)** — Evals API/dashboard, Datasets, prompt optimizer, and eval graders shut down November 30, 2026; replacement guidance points to Promptfoo.
- **[OpenAI — Evaluation best practices](https://developers.openai.com/api/docs/guides/evaluation-best-practices)** — Evals vs. industry benchmarks; eval workflow (objective, dataset, metrics, run/compare, continuous evaluation); "vibe-based evals" anti-pattern; LLM judge position and verbosity bias; calibrate judges against human labels.
- **[Inspect AI — UK AI Security Institute](https://inspect.aisi.org.uk/)** — Open-source frontier eval framework; 200+ pre-built evals; datasets, solvers, scorers, agents, sandboxing.
- **[METR — Task-completion time horizons](https://metr.org/time-horizons/)** — 50% time horizon doubling ~7 months; >16h measurements unreliable; methodology and caveats.
- **[SWE-bench official leaderboards](https://www.swebench.com/)** — 2,294 original instances from 12 Python repos; Verified = 500 human-filtered instances; Bash-only standardized harness. Paper: [arXiv:2310.06770](https://arxiv.org/abs/2310.06770).
- **[GPQA paper](https://arxiv.org/abs/2311.12022)** — 448 graduate-level questions; expert/non-expert accuracy; Google-proof design.
- **[OpenAI — Introducing SimpleQA](https://openai.com/index/introducing-simpleqa/)** — 4,326 fact-seeking questions; calibration measurement; models overstate confidence. Paper: [arXiv:2411.04368](https://arxiv.org/abs/2411.04368).
- **[Anthropic — A postmortem of three recent issues](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues)** — Standard evals and spot checks missed a real quality degradation; noisy evaluations and lack of production-sensitive signals delayed detection.
