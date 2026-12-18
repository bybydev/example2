# Storyboard — AI Evals Explained

- **Target length:** ~6:40–7:10 (≈1,090 spoken words at ~175 words per finished minute including padding — verify with `mycli remotion doctor --storyboard`)
- **Audience:** Developers, PMs, and technical founders shipping LLM features who have heard "evals" but have not built a suite.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (keep consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — the eval/product path, primary concept, the thing we are building
    - **Amber (`#F59E0B`)** — trade-offs, judge bias, model-selection context
    - **Emerald (`#34D399`)** — passing gates, verified graders, wins
    - **Rose (`#FB7185`)** — benchmark failure modes, regressions, false confidence
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & captions, `JetBrains Mono` (`mono`) for code, badges, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Visual motif — "eval lab":** a leaderboard that cracks under its own weight, then a clean four-stage scorecard pipeline, a grader ladder, and a CI gate. Bespoke SVG geometry on the open canvas; boxes only where grouping adds clarity.
  - **Progressive reveal & spatial reframing:** every beat opens alive on its first focal subject, then reveals panels fresh on exact single-word `cueFrame()` cues. No dimmed spoilers.
  - **No permanent header chrome:** use `<Stage>`'s transient badge; busy diagram beats omit `<SectionTitle>`.
  - **Pass `{ keepAtEnd: true }`** on each chapter's last beat.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | The 2026 platform shutdown paradox + thesis | ~93 | ~0:33 |
| 02 — Benchmarks | `02-benchmarks` | 2–3 | Why public benchmarks saturate and what they are for | ~191 | ~1:06 |
| 03 — Anatomy | `03-anatomy` | 4–5 | Dataset, task, grader, threshold — with a support-bot example | ~220 | ~1:16 |
| 04 — Graders | `04-graders` | 6–7 | Grader ladder, judge bias, calibration | ~220 | ~1:16 |
| 05 — Production | `05-production` | 8–9 | Eval-driven development, CI gate, versioning | ~220 | ~1:16 |
| 06 — Recap | `06-recap` | 10 | Three-step recap | ~92 | ~0:32 |
| 07 — Outro | `07-outro` | 11 | Separate Spokio Studio CTA | ~55 | ~0:19 |
| **Total** | **7 chapters** | **11 paras** | | **~1,091** | **~6:18 + padding ≈ 6:55** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Open on a concrete 2026 news peg, land the benchmark-vs-eval distinction, and state the build promise — all in under 45 seconds before the brand sting.

- **Paragraph 1 — The Dashboard Goes Dark *(Spacious Thesis / Split Reveal)*:**
  - **Voiceover:** *"On November 30, 2026, OpenAI shut down its Evals platform. The company that helped popularize evals told developers to move them into code. That is not the end of evals. It is the moment evals stop being a dashboard, and become part of your release process. Here is the distinction that matters. A benchmark tells you how a model scores on someone else's test. An eval tells you whether your product works. In this video, we build the second one: a small, honest eval suite you can trust."*
  - **Visuals & Choreography:** **Start:** full-canvas split — left, giant `AI EVALS` title with a short `explained` subline; right, a clean leaderboard panel with three green score rows (`MMLU`, `GPQA`, `SWE-bench Verified`). **On `"shut"`:** a rose `SHUT DOWN · NOV 30, 2026` stamp lands on the panel and the rows desaturate to rose. **On `"dashboard"`:** the panel frame collapses into a `CodePanel` reading `evals/run.ts` and a cyan play arrow. **On `"benchmark"`:** the right side splits into two stacked cards — `BENCHMARK` (rose, "someone else's test") above `EVAL` (cyan, "your product"). **On `"product"`:** the `EVAL` card expands and a green pass check lands. **On `"small"`:** a handwritten Caveat note `small + honest` appears beside the title.
  - **Motion & `cueFrame` cues:** On `"shut"` → `thud-low` SFX + stamp slam; on `"dashboard"` → `slide` SFX + code panel reveal; on `"benchmark"` → `magnetic-snap` SFX + split cards; on `"product"` → `success-ding` SFX + pass check; on `"small"` → `pop-in` SFX + handwritten note.

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — Benchmarks (`02-benchmarks`, paragraphs: 2–3)

**Goal:** Show that public benchmarks answer a narrow model-comparison question, then show the moving target and the real regression they miss.

- **Paragraph 2 — The Fixed Test *(Full-Canvas Busy Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"Public benchmarks are useful, but they answer a narrow question: how does this model compare on a fixed test? The famous ones have been squeezed hard. A multitask knowledge test covers fifty-seven subjects. A graduate level science test is designed to be hard to search. A coding benchmark uses five hundred human-filtered tasks. These are model-selection tools. They are not your release criteria. Worse, a high score can hide the failure your users actually hit, because the benchmark was written before your product existed."*
  - **Visuals & Choreography:** **Start:** centered on a single exam sheet labeled `FIXED TEST` with a green `92%` score ring. **On `"narrow"`:** the sheet glides left and a narrow funnel outline draws to its right. **On `"subjects"`:** an amber chip `57 subjects · knowledge` slides out of the funnel. **On `"graduate"`:** an amber chip `448 questions · science` stacks below it. **On `"coding"`:** an amber chip `500 tasks · coding` stacks below that. **On `"not"`:** a rose stamp `NOT A RELEASE GATE · model-selection only` lands below the chips. **On `"hide"`:** a rose product-failure card (`user hit a wrong refund`) slides out from behind the green score ring, cracking the ring; the three chips dim and the failure card takes focus.
  - **Motion & `cueFrame` cues:** On `"narrow"` → `swish` SFX + funnel draw; on `"subjects"` → `data-blip` SFX + chip 1; on `"graduate"` → `data-blip` SFX + chip 2; on `"coding"` → `data-blip` SFX + chip 3; on `"not"` → `click-subtle` SFX + stamp; on `"hide"` → `error-buzz` SFX + failure card + ring crack.

- **Paragraph 3 — The Moving Target *(Full-Canvas Timeline — No `SectionTitle`)*:**
  - **Voiceover:** *"And the target keeps moving. One research group measures how long a task an agent can complete, and that time horizon has doubled roughly every seven months for six years. The tasks that matter are getting longer, more agentic, and more specific to your workflow. No static leaderboard can follow that. Anthropic learned the same lesson the hard way. In a September 2025 postmortem, it admitted its standard evaluations and spot checks did not catch a real quality degradation, because those tests were not sensitive to what users were reporting. The benchmark was green. The product was not."*
  - **Visuals & Choreography:** **Start:** centered on a glowing cyan exponential curve with a small `task length` axis beginning to draw. **On `"horizon"`:** the axis labels (`minutes → hours → days`) appear and the curve climbs through three dot markers. **On `"workflow"`:** the curve extends right into a long amber task bar labeled `your workflow`, and a `7 months / doubling` chip pins to the curve. **On `"postmortem"`:** the curve freezes and a rose `Anthropic postmortem · Sep 2025` card slides in from the right. **On `"reporting"`:** once the report lands, the card splits into a green `benchmark: green` check on the left and a rose `product: degraded` alert on the right; the green check visibly cracks while the rose alert pulses.
  - **Motion & `cueFrame` cues:** On `"horizon"` → `tick-digital` SFX + axis draw; on `"workflow"` → `scale-up` SFX + task bar; on `"postmortem"` → `page-turn` SFX + card; on `"reporting"` → `tape-stop` SFX + green/rose split.

---

## Chapter 03 — Anatomy (`03-anatomy`, paragraphs: 4–5)

**Goal:** Define an eval as four concrete parts, then walk one support-assistant example end to end.

- **Paragraph 4 — Four Parts *(Spacious Pipeline Beat)*:**
  - **Voiceover:** *"So what is an eval? Think of it as a tiny experiment with four parts. First, a dataset: real inputs, drawn from the traffic you actually serve. Second, a task: the exact thing your system must do with each input. Third, a grader: the rule that decides whether the output passed. Fourth, a threshold: the score that separates ship from stop. That is it. You do not need a platform. A folder of cases, a script, and a number can be an eval. Plumbing is not the hard part. Choosing cases that represent the failures you care about is."*
  - **Visuals & Choreography:** **Start:** centered `EVAL` pill with a subtle pulse. **On `"experiment"`:** the pill glides up into a tight `SectionTitle` position and four dashed structural slots appear in a centered row (`1 DATASET`, `2 TASK`, `3 GRADER`, `4 THRESHOLD`). **On `"dataset"`:** slot 1 fills cyan with `real inputs` and a small ticket icon. **On `"task"`:** slot 2 fills cyan with `answer + cite policy`. **On `"grader"`:** slot 3 fills emerald with `pass / fail rule`. **On `"threshold"`:** slot 4 fills amber with `ship / stop line` and a needle marker. **On `"folder"`:** a mono chip `evals/ · 42 cases` and a folder icon drop in below the row. **On `"choosing"`:** a handwritten Caveat note `pick failures you care about` underlines slots 1 and 3.
  - **Motion & `cueFrame` cues:** On `"experiment"` → `pop-in` SFX + slot scaffolds; on `"dataset"` → `slide` SFX + slot 1; on `"task"` → `click-subtle` SFX + slot 2; on `"grader"` → `magnetic-snap` SFX + slot 3; on `"threshold"` → `tick-digital` SFX + slot 4 + needle; on `"folder"` → `data-blip` SFX + repo chip; on `"choosing"` → `marker-draw` SFX + handwritten note.

- **Paragraph 5 — Support-Bot Example *(Full-Canvas Worked Example — No `SectionTitle`)*:**
  - **Voiceover:** *"Here is a concrete example. Suppose you ship a support assistant that answers questions about refunds. Your dataset is two hundred real tickets, including the messy ones: angry customers, missing order numbers, and policy edge cases. Your task is to answer with a correct refund decision and a citation to policy. Your grader checks the decision against a label, and checks that a source is attached. Your threshold might be ninety five percent correct, with zero wrong approvals. Now the eval is specific. It can fail for a reason you understand, and pass for evidence you can defend."*
  - **Visuals & Choreography:** **Start:** centered on a single rose `support ticket` card with a short angry-customer line. **On `"refunds"`:** the card flips to a cyan `refund request` card with a question mark. **On `"tickets"`:** the card multiplies into a fanned stack of three messy tickets (angry, missing order, edge case) with a `200 real tickets` counter. **On `"citation"`:** a policy snippet panel slides in beneath the task card and a cyan `cite policy §4` link draws between them. **On `"ninety"`:** the workspace reframes left as the emerald scorecard enters on the right and its GaugeRing animates to `95%`. **On `"approvals"`:** a rose `0 wrong approvals` badge snaps under the gauge and flips to emerald on landing; the whole scorecard settles centered.
  - **Motion & `cueFrame` cues:** On `"refunds"` → `page-turn` SFX + card flip; on `"tickets"` → `slide` SFX + fan stack + counter; on `"citation"` → `magnetic-snap` SFX + policy link; on `"ninety"` → `scale-up` SFX + gauge fill; on `"approvals"` → `success-ding` SFX + zero-badge.

---

## Chapter 04 — Graders (`04-graders`, paragraphs: 6–7)

**Goal:** Teach the grader ladder and the calibration habit that makes an LLM judge trustworthy.

- **Paragraph 6 — The Grader Ladder *(Full-Canvas Ladder — No `SectionTitle`)*:**
  - **Voiceover:** *"Graders sit on a ladder. At the bottom, code: exact match, a unit test, a schema check, a regex. Code is cheap, fast, and boring, which is exactly what you want. In the middle, a model acting as a judge. This scales, but it has known biases. Judges favor the first answer they see, and they reward longer answers. OpenAI's own guidance says to use pairwise comparisons, control for length, and validate the model against expert labels before you trust it. At the top, human review, for the rare cases where correctness is a judgment call."*
  - **Visuals & Choreography:** **Start:** centered on a solid emerald base block labeled `CODE · exact, tests, schema`. **On `"ladder"`:** two vertical rails draw upward from the base, and three tier labels appear beside them (`CODE`, `JUDGE`, `HUMAN`). **On `"schema"`:** three small mono chips (`exact`, `unit test`, `regex`) stack on the code tier. **On `"judge"`:** an amber judge tier rises into the middle slot with a small gavel icon. **On `"biases"`:** two amber tags (`position bias`, `verbosity bias`) pin to the judge tier. **On `"pairwise"`:** a compact `A vs B` card and a `length control` slider appear beside the tags. **On `"human"`:** a cyan human tier rises to the top with a `rare judgment calls` label; the ladder settles centered.
  - **Motion & `cueFrame` cues:** On `"ladder"` → `slide` SFX + rails; on `"schema"` → `data-blip` SFX + chips; on `"judge"` → `power-up` SFX + amber tier; on `"biases"` → `error-buzz` SFX + bias tags; on `"pairwise"` → `toggle-on` SFX + comparison card; on `"human"` → `chime-positive` SFX + top tier.

- **Paragraph 7 — Calibrate the Judge *(Spacious Calibration Beat)*:**
  - **Voiceover:** *"The mistake teams make is skipping the calibration step. They wire up a judge, run a hundred cases, and treat the score as truth. But a judge is a measurement instrument, and instruments drift. So measure the measurement. Label a small sample by hand. Compare it to those labels. If agreement is low, fix the rubric, not the prompt. And keep a few deterministic checks even when you use one, because a model cannot reliably catch a broken data field or a missing source. Trust the grader only as far as you have tested the grader."*
  - **Visuals & Choreography:** **Start:** centered on a large amber gauge labeled `judge agreement` at `?`. **On `"calibration"`:** the gauge splits into two columns — left `human labels`, right `judge scores` — with a dashed comparison bridge between them. **On `"hundred"`:** a rose tag `100 cases · a score you cannot verify yet` slides in beside the gauge. **On `"instrument"`:** a small instrument dial and a drifting needle appear under the gauge. **On `"sample"`:** a stack of `50 labeled cases` chips fills the left column. **On `"agreement"`:** the bridge solidifies and the gauge animates to `82%` emerald. **On `"rubric"`:** a rubric card with three criteria (`correct`, `cited`, `safe`) slides in below. **On `"deterministic"`:** a `+ deterministic checks stay` chip pops onto the rubric card. **On `"source"`:** a green `VALIDATED` stamp lands on the rubric card and a handwritten note `measure the measurement` appears.
  - **Motion & `cueFrame` cues:** On `"calibration"` → `swish` SFX + split columns; on `"hundred"` → `error-buzz` SFX + warning tag; on `"instrument"` → `tick-digital` SFX + dial; on `"sample"` → `data-blip` SFX + case stack; on `"agreement"` → `scale-up` SFX + gauge fill; on `"rubric"` → `page-turn` SFX + rubric; on `"deterministic"` → `toggle-on` SFX + checks chip; on `"source"` → `success-ding` SFX + stamp.

---

## Chapter 05 — Production (`05-production`, paragraphs: 8–9)

**Goal:** Close the loop from production failure to dataset to CI gate, then make the system durable with versioning and re-baselining.

- **Paragraph 8 — Close the Loop *(Full-Canvas Loop Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"Now close the loop. Your eval suite should live in the same repository as your product, and run on every change, just like your other tests. Start with a small set: twenty to fifty cases that cover the failures you have actually seen. When production breaks, do not just patch it. Add the failing input to the dataset. That is how the set grows in the direction of reality. Track the score over time, and treat a drop as a release blocker, not a curiosity. Do not chase a perfect number. The point is to notice regressions before your customers do."*
  - **Visuals & Choreography:** **Start:** centered on a cyan `PRODUCTION` screen with a live request ticker and one rose error toast. **On `"repository"`:** the screen glides left and a `repo/` card with a branch icon appears on the right, connected by a short lane. **On `"tests"`:** a grid of 24 small green test cells draws inside the repo card. **On `"patch"`:** a wrench/patch icon flashes on the error toast, then the toast glides down into a `dataset/` tray. **On `"dataset"`:** the tray fills with the captured failing input and a counter ticks `+1 case`. **On `"blocker"`:** a CI gate drops between the repo and production and turns rose with `BLOCK` on a failing case. **On `"point"`:** the failing case is caught at the gate, the gate flips emerald `PASS`, and a curved return arrow closes the loop back to production.
  - **Motion & `cueFrame` cues:** On `"repository"` → `slide` SFX + repo card; on `"tests"` → `data-blip` SFX + test grid; on `"patch"` → `click-subtle` SFX + patch flash; on `"dataset"` → `magnetic-snap` SFX + captured case; on `"blocker"` → `error-buzz` SFX + rose gate; on `"point"` → `success-ding` SFX + gate flip + return arrow.

- **Paragraph 9 — Make It Durable *(Spacious Ledger Beat)*:**
  - **Voiceover:** *"Two more habits make this durable. First, version everything: the dataset, the prompt, the model, and the grader. When a score changes, you need to know which variable moved. Second, reset your baseline when you switch models. A new model is a new measurement, not a free upgrade. Run the old suite, compare the deltas, and look at the cases that flipped. A few will improve. Others will quietly get worse. And keep a human in the loop for the failures that matter most. Evals do not replace judgment. They show you where it is needed."*
  - **Visuals & Choreography:** **Start:** centered on a mono version tag `eval-suite v3`. **On `"version"`:** four ledger chips fan out beneath it (`dataset v3`, `prompt v7`, `model`, `grader v2`). **On `"changes"`:** a score-changed callout asks which variable moved. **On `"upgrade"`:** a model chip swaps from `model-a` to `model-b` with an amber arrow, and the four chips align into a compact row. **On `"deltas"`:** a small before/after bar pair appears (`old 91%` rose, `new 88%` amber) with a `−3 pts` delta tag. **On `"human"`:** a cyan `human review` card slides in beside the deltas with three flagged cases; a handwritten note `judgment lives here` points to it.
  - **Motion & `cueFrame` cues:** On `"version"` → `pop-in` SFX + ledger chips; on `"changes"` → `data-blip` SFX + score-changed callout; on `"upgrade"` → `toggle-on` SFX + model swap; on `"deltas"` → `scale-down` SFX + delta bars; on `"human"` → `chime-positive` SFX + review card + note.

---

## Chapter 06 — Recap (`06-recap`, paragraph: 10)

**Goal:** Compress the whole argument into three memorable moves, ending on the "hoping vs. knowing" line.

- **Paragraph 10 — Three Moves *(Spacious Checklist Beat)*:**
  - **Voiceover:** *"So, three steps. One: stop treating a leaderboard as a release gate. Pick a handful of real cases from your own traffic. Two: define the task, the grader, and the threshold before you argue about prompts. Three: run the suite on every change, and feed every production failure back into it. That is the whole loop. It is small, it is unglamorous, and it is the difference between hoping your AI feature works and knowing it does."*
  - **Visuals & Choreography:** **Start:** centered `3 MOVES` pill with a thin cyan underline. **On `"leaderboard"`:** row 1 (`1 · PICK REAL CASES`) slides in from the left with a small `leaderboard → trash` icon; on `"handful"` a `20–50 cases` chip attaches to row 1. **On `"argue"`:** row 2 (`2 · DEFINE TASK, GRADER, THRESHOLD`) slides in beneath row 1 with three small stage chips. **On `"change"`:** row 3 (`3 · RUN IN CI + FEED FAILURES BACK`) slides in with a loop icon. **On `"hoping"`:** the three rows compress upward and a split banner lands beneath them — rose `HOPING` on the left, emerald `KNOWING` on the right — with a handwritten note `the whole loop`.
  - **Motion & `cueFrame` cues:** On `"leaderboard"` → `slide` SFX + row 1; on `"handful"` → `data-blip` SFX + case chip; on `"argue"` → `click-subtle` SFX + row 2; on `"change"` → `magnetic-snap` SFX + row 3 + loop icon; on `"hoping"` → `chime-positive` SFX + split banner + note.

---

## Chapter 07 — Outro (`07-outro`, paragraph: 11)

**Goal:** Separate CTA-only paragraph. Let `<OutroScene />` handle the Like / Subscribe / Comment / sign-off choreography.

- **Paragraph 11 — Outro CTA *(OutroScene Beat)*:**
  - **Voiceover:** *"If this helped, hit like, subscribe to Spokio Studio, and drop a comment below. Tell me, which eval are you building first? Thanks for watching, and see you in the next one."*
  - **Visuals & Choreography:** `<OutroScene clip={clips[0]} signoffWord="thanks" />` with the standard Spokio Studio lockup, closing headline, and YouTube action bar. Right-side end-screen safe zones stay reserved (guides off).
  - **Motion & `cueFrame` cues:** Built into `<OutroScene />` — `like`, `subscribe`, `comment`, `thanks` cues drive the cursor, button states, and sign-off.
