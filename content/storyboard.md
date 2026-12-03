# Storyboard — Reasoning Models Explained

- **Target length:** **~12.5–13.5 minutes** (~2,200 spoken words; calibrated at ~175 words/min including clip/chapter padding; verified with `mycli remotion doctor --storyboard`)
- **Audience:** Software engineers and AI builders — crisp mental models plus real mechanics (test-time compute, RLVR, GRPO, thinking budgets, tool-interleaved reasoning, provider landscape, and cost/latency trade-offs) without heavy math proofs.
- **Running Example:** A 5-line interval & cooldown job scheduler (`canSchedule(jobs, candidate, cooldown)`) with a subtle exclusive-boundary / cooldown edge case, contrasting a fast System 1 one-shot blunder with a System 2 reasoning model catching its own mistake mid-thought and verifying the fix.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area).
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Reasoning models, System 2 thinking traces, test-time compute, verification paths
    - **Amber (`#F59E0B`)** — Standard fast LLMs (System 1), thinking budget dials, latency & token-cost trade-offs
    - **Emerald (`#34D399`)** — Verified wins, RLVR passing rewards, self-correction ("aha moment"), distillation, smart routing
    - **Rose (`#FB7185`)** — Fixed-compute ceilings, confident bugs, overthinking loops, hidden-token bloat, unfaithful traces
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & labels, `JetBrains Mono` (`mono`) for code, token counters, and badges, `Caveat` (`handwritten`) for margin callouts and "aha" annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Open-canvas breathing room:** Lay bespoke SVGs (transformer layer stacks, two-axis scaling charts, GRPO rollout fan-outs, branching search trees, 4-node tool diamond loops, billing waterfalls) directly on `<Stage>`'s dark backdrop instead of boxing every element in `<Card>`.
  - **Transient chapter badges:** `<Stage>` default `transientHeader={true}` fades out after `~2.5s` with `0px` layout cost — no permanent header bars or legend strips.
  - **Intentional title hierarchy:** Omit `<SectionTitle>` completely on busy full-canvas diagram beats; reserve single-line titles (no redundant subtitles) for spacious thesis, framing, and recap beats.
  - **Early reveal & calm endings:** Reveal primary framing elements near beat start in a calm state and activate highlights/packets/meters on exact `cueFrame()` speech words; apply `{ keepAtEnd: true }` to `sceneWindow()` on the last paragraph of every chapter (especially `01-hook` under the brand sting wipe-in).

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | The "pause before answering" shift & second scaling law (< 60s) | ~95 | ~0:34 |
| 02 — Fixed Compute & Test-Time Scaling | `02-fixed-compute-ceiling` | 2–5 | Fixed compute per token, scheduler bug blunder, System 1 vs. 2, scaling axes | ~385 | ~2:14 |
| 03 — Training with RLVR & GRPO | `03-rlvr-training` | 6–10 | Limits of human traces, verifiable rewards, GRPO, aha moment, distillation | ~475 | ~2:46 |
| 04 — Inside a Thinking Pass | `04-inference-mechanics` | 11–14 | Hidden scratchpads, effort budgets, parallel search, tool-interleaved loops | ~380 | ~2:12 |
| 05 — The Reasoning Landscape | `05-ecosystem-landscape` | 15–17 | OpenAI o-series, DeepSeek R1, Claude extended & Gemini hybrid thinking | ~290 | ~1:41 |
| 06 — Traps, Costs & Routing Playbook | `06-failure-modes-and-tradeoffs` | 18–22 | Overthinking, hidden-token billing, unfaithful traces, verifier boundary, routing | ~465 | ~2:43 |
| 07 — Outro | `07-outro` | 23–24 | Four-part mental model recap + Spokio Studio CTA | ~150 | ~0:54 |
| **Total** | **7 chapters** | **24 paras** | **End-to-end engineering guide to reasoning models** | **~2,105** | **~12:30** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Hook engineers immediately with the behavioral shift they have all experienced — AI pausing silently before answering — and reframe that pause as a new scaling law for intelligence. Keep tight (~32–36 seconds, under 60s) and end calm (`{ keepAtEnd: true }`) before the Spokio brand sting.

- **Paragraph 1 — The Pause Before Answering *(Full-Canvas Split Comparison Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"For years, every prompt you sent to an AI triggered an instant waterfall of text. Then suddenly, the smartest models stopped answering right away. Instead, you saw a quiet spinner saying thinking for fourteen seconds, burning hundreds of invisible tokens before printing a single character. That pause is not network lag. It is the signature of reasoning models, a fundamental shift that lets AI spend extra compute after your prompt arrives. And once you understand how that pause works under the hood, you will design, prompt, and route AI systems completely differently."*
  - **Beat:** Contrast a classic instant-streaming chat bubble on the left (Amber) against a modern reasoning model pausing with a live "Thinking for 14s..." spinner and faint streaming hidden tokens on the right (Cyan), then illuminate a glowing bottom thesis ribbon ("Test-Time Compute: A Second Scaling Law").
  - **Visuals:** Open-canvas two-column chat-viewport contrast with a central glowing divider, live SVG timer ring (`0s → 14s`) and shimmering muted token streams inside a collapsible thought drawer on the right. No `<SectionTitle>`; concise inline terminal headers (`Standard LLM` vs `Reasoning Model`) inside each panel. Ends calm and fully revealed with `{ keepAtEnd: true }` (no trailing whoosh SFX so the brand sting owns the boundary).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  STANDARD LLM (0.3s)           |  REASONING MODEL (14s)            |
    |  +--------------------------+  |  +-----------------------------+  |
    |  | > Fix scheduler bug...   |  |  | > Fix scheduler bug...      |  |
    |  |                          |  |  |                             |  |
    |  | [instant stream]         |  |  | (o) Thinking for 14s...     |  |
    |  | ██████████████████████   |  |  |   +-----------------------+ |  |
    |  | ████████████             |  |  |   | ~check cooldown edge~ | |  |
    |  |                          |  |  |   | ~wait, off by one...~ | |  |
    |  |                          |  |  |   +-----------------------+ |  |
    |  +--------------------------+  |  | [verified clean reply]      |  |
    |                                |  +-----------------------------+  |
    |        ~~~~~~~~~~~  TEST-TIME COMPUTE  ~~~~~~~~~~~                 |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"instant"` → `typing-loop` (trimmed `36` frames, `volume={0.18}`) + rapid left-side token stream; on `"spinner"` → `clock-tick` (trimmed `45` frames, `volume={0.2}`) + right-side timer ring counts `0s → 14s` and reveals shimmering hidden tokens; on `"network"` → `pop-in` + cross-out `"Network lag?"` handwritten `Caveat` note; on `"fundamental"` → `chime-positive` + illuminate glowing Cyan `"Test-Time Compute"` thesis underline.

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — The Fixed-Compute Ceiling & Test-Time Compute (`02-fixed-compute-ceiling`, paragraphs: 2–5)

**Goal:** Build the core engineering mental model for *why* standard models fail multi-step logic: fixed FLOPs per token, irreversible one-shot generation (shown on our 5-line scheduler bug), how thinking tokens unroll working memory at inference time, and why test-time compute unlocks a second scaling axis. *(Note: No entry whoosh SFX on Paragraph 2 since the brand sting just exited.)*

- **Paragraph 2 — Fixed Compute Per Token *(Full-Canvas Transformer Stack Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"To see why that pause matters, look at how a standard language model generates text. Every time it predicts the next token, your prompt passes once through a fixed stack of transformer layers. Whether the model is completing a casual greeting or debugging a subtle concurrency race, it spends the exact same amount of computation on that single token. There is no built in scratchpad and no way to pause mid layer to reconsider. When an answer takes five linked logical hops, the network must compress that entire chain into one forward pass."*
  - **Beat:** Visualize two side-by-side forward passes through an identical 6-layer vertical SVG transformer stack: an easy token (`"Hello"` → `"world"`, Amber/Emerald, breezes through) versus a hard debugging token (`"return"` → `???`, Rose overload sparks at the top layer). Both show the exact same `FLOPs / token: 1x` meter.
  - **Visuals:** Open-canvas architectural SVG — identical layered neural blocks on left and right, animated upward data packets passing through layers simultaneously, with a pinned horizontal meter proving identical compute cost per token despite wildly different problem difficulty.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    EASY TOKEN ("Hello ->")            HARD TOKEN ("bug fix ->")    |
    |                                                                    |
    |        [ Layer N ]   OK                  [ Layer N ]   !!          |
    |            ^                                 ^                     |
    |        [ Layer 3 ]                       [ Layer 3 ]               |
    |            ^                                 ^                     |
    |        [ Layer 2 ]                       [ Layer 2 ]               |
    |            ^                                 ^                     |
    |        [ Layer 1 ]                       [ Layer 1 ]               |
    |     compute: ██████ 1x                compute: ██████ 1x           |
    |                                                                    |
    |             "5 logical hops jammed into 1 forward pass"            |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"stack"` → `slide` + draw both transformer layer stacks cleanly; on `"greeting"` → `data-blip` + left packet glides cleanly to `"world"`; on `"concurrency"` → `thud-low` + right packet strains with Rose pulse at top layer; on `"compress"` → `marker-draw` + handwritten `Caveat` bracket around `"5 hops → 1 pass"`.

- **Paragraph 3 — The One-Shot Scheduler Bug *(Full-Canvas Code + Timeline Trace Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Let us make this concrete with a classic engineering bug. Imagine a five line job scheduler that checks whether a new task overlaps existing jobs while respecting a mandatory cooldown window. A fast model sees the familiar overlap pattern and immediately streams a confident patch comparing start times against end times. It misses the hidden boundary case where a job ends right as the cooldown begins. Worse, because generation is left to right, once those wrong tokens land in the output, the model keeps justifying its own mistake instead of backing up."*
  - **Beat:** Introduce our running example (`canSchedule`) inside a clean `CodePanel` on the left, paired with a visual horizontal timeline diagram on the right showing Job A `[10..14]`, Cooldown `[14..16]`, and Candidate `[15..18]`. Watch the fast Amber model blurt out `job.end <= candidate.start` in one shot, trigger a Rose collision highlight on `[14..16]`, and lock into a confident wrong explanation.
  - **Visuals:** Left: crisp 5-line TypeScript `CodePanel` with highlighted buggy line. Right: SVG timeline ruler with glowing Amber Job A, dashed Cyan cooldown zone, and Rose overlapping Candidate job, plus a one-way left-to-right token arrow stamped `NO UNDO`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +-------------------------------+   TIMELINE EDGE CASE            |
    |  | function canSchedule(jobs, c) |                                 |
    |  |   for (const j of jobs) {     |   10----14  16----18            |
    |  |     if (j.end > c.start &&    |   [Job A][cd]                   |
    |  |         c.end > j.start)      |         [Candidate] <-- CLASH!  |
    |  |       return false;           |                                 |
    |  |   }                           |   Fast LLM stream:              |
    |  |   return true;                |   "Looks valid!" [X] NO UNDO    |
    |  +-------------------------------+                                 |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"scheduler"` → `pop-in` + reveal `CodePanel` and timeline ruler; on `"immediately"` → `typing-loop` (trimmed `35` frames, `volume={0.18}`) + Amber fast patch types in; on `"boundary"` → `glitch-short` + Rose clash highlight flashes across cooldown `[14..16]`; on `"justifying"` → `error-buzz` + stamp `NO BACKTRACK` lock badge on the token strip.

- **Paragraph 4 — Thinking Tokens as Working Memory *(Full-Canvas Unrolled Forward-Pass Strip Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Reasoning models break that ceiling with a remarkably simple idea called test time compute. Instead of forcing the answer out in one pass, the model gets permission to write private thinking tokens first. Every single thinking token triggers another full pass through the neural network and stays visible in context. That stream of intermediate tokens acts like external working memory. The model can sketch a timeline for our scheduler, plug in sample numbers, notice the cooldown collision, and fix the bug before printing a single visible word."*
  - **Beat:** Unroll the single choked transformer stack into a sleek horizontal chain of Cyan forward passes (`Pass 1 → Pass 2 → Pass 3 → Pass 4`), where each thinking token feeds back into the context tape below (`"check cooldown"` → `"test 14 + 2"` → `"wait, clash!"` → `"add + cooldown"`), flipping the scheduler test from Rose `FAIL` to Emerald `PASS`.
  - **Visuals:** Open-canvas horizontal unrolled computation strip across the upper canvas, live context-tape ribbon underneath, and a mini verified scheduler timeline snapping to Emerald on the right.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  [Pass 1] -----> [Pass 2] -----> [Pass 3] -----> [Pass 4]          |
    |     |               |               |               |              |
    |     v               v               v               v              |
    |  +------------------------------------------------------------+    |
    |  | WORKING MEMORY: "test 14+2" -> "wait, clash!" -> "+ cd"    |    |
    |  +------------------------------------------------------------+    |
    |                                                                    |
    |  System 1: 1 pass -> guess         System 2: N passes -> VERIFIED  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"simple"` → `whoosh-fast` + unroll 1 stack into 4 linked Cyan forward-pass columns; on `"memory"` → `magnetic-snap` + illuminate working-memory tape below; on `"collision"` → `ping-radar` + highlight `"wait, clash!"` token node; on `"fix"` → `success-ding` + flip bottom badge to Emerald `VERIFIED`.

- **Paragraph 5 — The Second Scaling Law *(Full-Canvas Dual-Axis Scaling Chart Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Zoom out and you see why every frontier lab bet the farm on this shift. For a decade, AI progress followed one main recipe called pretraining scaling. Throw larger GPU clusters and trillions more tokens at training, and the model gets smarter. The problem is that clean public internet text is running low and giant training runs now cost fortunes. Test time compute opens a completely separate scaling axis. Even with the exact same model weights frozen on disk, giving the model more thinking tokens at inference steadily drives accuracy higher on hard math, coding, and planning."*
  - **Beat:** Open-canvas bespoke SVG chart comparing the two scaling curves side by side: left graph shows **Pre-Training Scale** (Amber curve flattening against a Rose dashed `"Public Data Ceiling"` line), right graph shows **Test-Time Compute** (Cyan curve rising smoothly on a log-scale thinking-token axis with frozen model weights badge). Ends calm with `{ keepAtEnd: true }`.
  - **Visuals:** Two crisp open-canvas SVG line charts (no heavy card wrappers) separated by a subtle vertical rule, animated `SvgPathDraw` curves, floating `DataChip` markers (`100`, `1k`, `10k thinking tokens`), and a glowing `"Frozen Weights"` Cyan lock icon.
  - **Motion & `cueFrame` cues:** On `"pretraining"` → `slide` + draw left Amber curve; on `"public"` → `thud-low` + drop Rose dashed ceiling line across left chart; on `"separate"` → `scale-up` + draw rising Cyan curve on right chart; on `"frozen"` → `chime-positive` + lock `"Same Weights"` chip and tick accuracy milestones upward.

---

## Chapter 03 — How Reasoning Models Are Trained (`03-rlvr-training`, paragraphs: 6–10)

**Goal:** Demystify how models actually learn to think without hand-written reasoning essays: the limit of human-labeled chains, RLVR with deterministic verifiers, GRPO's critic-free group scoring, the emergent "aha moment" backtracking behavior, and distillation into compact models.

- **Paragraph 6 — Why Human-Written Reasoning Hits a Wall *(Spacious Contrast Beat — Single-Line Title)*:**
  - **Voiceover:** *"So how do you actually train a model to think like that? The intuitive guess is supervised fine tuning, where teams hire experts to write thousands of detailed step by step solutions and teach the model to imitate them. That approach helps a little, yet it hits two brutal walls. First, writing high quality reasoning traces by hand is painfully slow and expensive. Second, imitation learning caps the model at whatever patterns humans bothered to write down. To go further, labs had to let models discover their own reasoning strategies through trial and error."*
  - **Beat:** Spacious framing beat with single-line title `"How Do Models Learn to Think?"` comparing a tiny slow bottleneck of human-written traces (Rose/Amber, capped ceiling line) against an open exploratory reinforcement-learning arena (Cyan/Emerald, uncapped upward arrow).
  - **Visuals:** Single-line `SectionTitle` (no subtitle) over an open-canvas two-lane visual comparison: left lane shows a narrow funnel of human-labeled docs hitting a `"Human Imitation Ceiling"` bar; right lane expands cleanly into a glowing Cyan/Emerald RL exploration field.
  - **Motion & `cueFrame` cues:** On `"imitate"` → `pop-in` + reveal left human-trace funnel; on `"expensive"` → `cash-chime` + pop cost/speed warning tags; on `"caps"` → `thud-low` + slam Rose `"Imitation Ceiling"` bar; on `"discover"` → `whoosh-soft` + expand right-side Cyan exploration arena.

- **Paragraph 7 — Reinforcement Learning with Verifiable Rewards *(Full-Canvas RLVR Loop Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"That breakthrough is called reinforcement learning with verifiable rewards. Instead of asking a human judge whether a paragraph feels helpful, you train on problems with a crisp automated ground truth. For coding tasks, a sandbox runs real unit tests. For math problems, a symbolic checker verifies the final expression. For logic puzzles, a script validates every constraint. The model generates a full chain of thought plus a final answer, and the verifier hands back a clean binary score, pass or fail. No subjective grader to fool, just verifiable reality."*
  - **Beat:** Full-canvas 4-node rectangular RLVR feedback loop (`Prompt & Problem` → `Model Generates <think> + Answer` → `Deterministic Verifier (Unit Tests / Math / Constraints)` → `Reward +1 / 0 Updates Weights`), ensuring forward and return links form a crisp rectangle with zero overlapping arrows.
  - **Visuals:** Bespoke SVG 4-node rectangle loop on open canvas, with three sleek verifier icon badges (`Unit Tests`, `Math Checker`, `Constraint Validator` using `lucide-react` icons) inside the right-hand Verifier block and animated emerald `+1` / rose `0` reward packets traveling back along the bottom edge to update weights.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +--------------------+                +------------------------+  |
    |  | Coding / Math /    |   prompt       | Policy Model           |  |
    |  | Logic Problem      | -------------> | <think>...</think>     |  |
    |  +--------------------+                | + Final Answer         |  |
    |            ^                           +------------------------+  |
    |            |                                       |               |
    |     weight update                              evaluate            |
    |            |                                       v               |
    |  +--------------------+   +1 / 0       +------------------------+  |
    |  | Reinforce Winning  | <------------- | Automated Verifier     |  |
    |  | Reasoning Paths    |   binary score | [Tests] [Math] [Rules] |  |
    |  +--------------------+                +------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"rewards"` → `power-up` (trimmed `45` frames, `volume={0.22}`) + illuminate RLVR 4-node rectangle; on `"sandbox"` → `pop-in` + light up `Unit Tests`, `Math Checker`, and `Constraint` verifier tiles; on `"binary"` → `success-ding` + pulse Emerald `+1 PASS` / Rose `0 FAIL` chips; on `"reality"` → `data-blip` + send green reward packet along bottom return path to weights.

- **Paragraph 8 — Group Relative Policy Optimization (GRPO) *(Full-Canvas Fan-Out Comparison Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"One algorithm made this kind of training dramatically cheaper and simpler, called group relative policy optimization, or G R P O. Older reinforcement learning pipelines like P P O required a second massive neural network called a critic just to estimate how good each intermediate step looked, nearly doubling GPU memory. G R P O throws the critic away. For each prompt, the model simply samples a group of eight or sixteen full attempts in parallel, scores every final answer with the verifier, and compares each attempt against the group average. Winning traces above that baseline get reinforced, while weaker attempts get pushed down."*
  - **Beat:** Split visual contrasting **PPO** (top compact strip: Policy + giant heavy Critic network eating 2x VRAM, Amber/Rose) vs. **GRPO** (main lower open-canvas diagram: 1 Prompt fanning out into 8 parallel attempts `A1..A8`, scored `1, 0, 1, 0, 1, 1, 0, 0`, showing group mean `0.5`, green upward arrows `+A` on passing attempts, red downward arrows `-A` on failing attempts).
  - **Visuals:** Open-canvas architectural SVG: dim/cross-out the giant Critic box at top-right (`-50% VRAM`), then fan out 8 crisp attempt capsules horizontally with live mean-line overlay and green/rose advantage vectors.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  OLD (PPO):  [Policy] + [Giant Critic Model (2x VRAM)]  <-- DROPPED|
    |  ----------------------------------------------------------------  |
    |  GRPO:                    [ Prompt ]                               |
    |           /    /    /    /    \    \    \    \                     |
    |         [A1] [A2] [A3] [A4]  [A5] [A6] [A7] [A8]                   |
    |          +1    0   +1    0    +1   +1    0    0   (Mean = 0.5)     |
    |          ^^   vv   ^^   vv    ^^   ^^   vv   vv   Advantage        |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"massive"` → `slide` + show PPO + heavy Critic block; on `"throws"` → `pop-out` + strike through & dissolve Critic box with `-50% VRAM` badge; on `"parallel"` → `whoosh-fast` + fan out 8 attempt nodes `A1..A8`; on `"compares"` → `tick-digital` + draw dashed horizontal `Mean = 0.5` line; on `"reinforced"` → `chime-positive` + highlight Emerald upward arrows and Rose downward arrows.

- **Paragraph 9 — Emergent Backtracking & The "Aha Moment" *(Full-Canvas Trace + Curve Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Here is the part that genuinely surprised researchers, made famous by the Deep Seek R1 Zero paper. Nobody wrote a rule telling the model to backtrack, verify its own work, or pause to rethink a dead end. Teams simply rewarded correct final answers over thousands of training steps. As training progressed, two things happened automatically. Average thinking length grew steadily on harder problems, and the model spontaneously developed self correction. Midway through a flawed derivation, it suddenly wrote wait, let me double check that step, abandoned the wrong branch, and rescued the final answer."*
  - **Beat:** Left half: an animated training-step chart showing **Average Thinking Length** climbing smoothly from `200` to `4,000` tokens in Cyan as accuracy rises in Emerald. Right half: an annotated terminal trace styled like a real DeepSeek R1 thought log where a flawed line flashes Rose, then a glowing Emerald highlight + handwritten `Caveat` callout circles `"Wait, let me double check that step..."` as the trace pivots to the right answer.
  - **Visuals:** Split open-canvas layout — rising training-dynamics SVG curve on the left, live scrolling thought trace with handwritten `"Aha Moment!"` margin annotation on the right, subtle `<BrandChip name="deepseek" />` badge for attribution.
  - **Motion & `cueFrame` cues:** On `"Deep"` → `pop-in` + show `<BrandChip name="deepseek" />` and training axes; on `"grew"` → `scale-up` + draw rising thinking-length & accuracy curves; on `"spontaneously"` → `riser-short` (trimmed `45` frames, `volume={0.2}`) + scroll right-side derivation trace; on `"double"` → `chime-positive` + `marker-draw` circle around `"Wait, let me double check..."` with glowing Emerald `"Aha Moment"` annotation; on `"rescued"` → `success-ding` + flip final answer badge green.

- **Paragraph 10 — Distillation into Compact Models *(Full-Canvas Knowledge Transfer Flow Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Even better, those learned thinking habits are surprisingly portable through distillation. Once a giant frontier model discovers strong reasoning traces using reinforcement learning, you can run it across hundreds of thousands of problems, filter out every wrong attempt, and keep only the clean verified solutions. Then you fine tune a much smaller open model on those winning traces. Suddenly a compact seven billion or thirty two billion model learns how to decompose problems and check its work, punching far above its weight class without paying for a massive reinforcement learning run from scratch."*
  - **Beat:** Open-canvas left-to-right distillation pipeline: giant Frontier Teacher (`671B`, Cyan) → Verifier Quality Filter (rejects Rose bad traces, passes Emerald verified traces) → Compact Student Models (`7B`, `32B` with `<BrandLogo name="qwen" />` / local laptop/single-GPU badge) leaping upward on an accuracy bar chart. Ends calm with `{ keepAtEnd: true }`.
  - **Visuals:** 3-stage open-canvas flow diagram with animated trace particles passing through a glowing Emerald sieve into compact student nodes, plus a clean mini accuracy comparison bar (`32B Distilled` vs `Non-Reasoning Frontier`).
  - **Motion & `cueFrame` cues:** On `"giant"` → `pop-in` + reveal Teacher node (`671B`); on `"filter"` → `ping-radar` + animate trace particles hitting the Verifier Sieve (Rose dropped, Emerald passed); on `"compact"` → `magnetic-snap` + light up `7B` and `32B` Student nodes; on `"punching"` → `scale-up` + animate Student accuracy meter rising past larger standard baseline.

---

## Chapter 04 — Inside a Thinking Pass (`04-inference-mechanics`, paragraphs: 11–14)

**Goal:** Show software engineers what actually happens at inference time when calling a reasoning model: delimiter-separated scratchpad vs. answer tokens, thinking effort/budget controls, parallel search & verification, and tool-interleaved reasoning loops.

- **Paragraph 11 — Hidden Scratchpads at Inference *(Full-Canvas Split Token Stream Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Now let us trace what happens at runtime when your app sends our job scheduler bug to a reasoning model. Under the hood, it is still one continuous sequence of generated tokens, split by special markers into two zones. First comes the private scratchpad, where the model tests concrete numbers, spots that a job ending at fourteen plus a two minute cooldown blocks a task starting at fifteen, and writes the corrected check. Once it emits the closing thinking token, the visible reply streams cleanly to your user with just the crisp patch and explanation."*
  - **Beat:** Return to our running `canSchedule` scheduler bug! Display a full-width continuous token-ribbon across the top (`<prompt>` → `<think>` [Cyan zone] → `</think>` → `<answer>` [Emerald zone]), with two open-canvas panels underneath: left shows the live private scratchpad working through `14 + 2 = 16 > 15 → CLASH!`, right shows the clean final patch streaming out to the developer (`j.end + cooldown > c.start`).
  - **Visuals:** Continuous segmented token bar at top, two side-by-side panels below (muted Cyan-tinted scratchpad on left, crisp Emerald-bordered clean code reply on right) connected by a glowing `</think>` gate marker.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    | [ PROMPT ]===[ <think>  PRIVATE SCRATCHPAD  </think> ]===[ REPLY ] |
    |                                                                    |
    |  PRIVATE THOUGHT TRACE                 CLEAN USER OUTPUT           |
    |  +-------------------------------+     +------------------------+  |
    |  | Test Job A [10..14], cd=2     |     | Fix: include cooldown  |  |
    |  | Blocked until 14 + 2 = 16     | --> | in boundary check:     |  |
    |  | Candidate starts at 15 -> !!  |     | j.end + cd > c.start   |  |
    |  | Patch: add cooldown to j.end  |     | [All 4 tests passing]  |  |
    |  +-------------------------------+     +------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"markers"` → `slide` + reveal segmented token ribbon (`<think>` / `</think>`); on `"scratchpad"` → `typing-loop` (trimmed `45` frames, `volume={0.18}`) + highlight test-case math `14 + 2 = 16`; on `"blocks"` → `pop-in` + flash Cyan `"CLASH CAUGHT"` badge inside scratchpad; on `"closing"` → `toggle-on` + pulse `</think>` gate; on `"patch"` → `success-ding` + reveal clean Emerald code diff on right.

- **Paragraph 12 — Thinking Budgets & Effort Controls *(Full-Canvas Interactive Dial & Trade-Off Meter Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Because thinking tokens cost both time and money, modern model interfaces give engineers a direct control knob called reasoning effort or a thinking budget. Dial effort to low for straightforward refactoring, and the model thinks briefly and replies almost immediately. Crank effort to high or raise the token cap for a gnarly distributed systems bug, and you give the model room to explore edge cases and double check assumptions. Instead of picking a completely different model for every task, you allocate compute dynamically based on how hard the question actually is."*
  - **Beat:** Full-canvas engineering control console: a large bespoke SVG semicircular effort gauge (`LOW` → `MEDIUM` → `HIGH`) in the center-left, dynamically linked to three live horizontal meters on the right (**Thinking Tokens**, **Latency**, **Hard-Bug Accuracy**) as the needle sweeps across presets with concrete example prompts below (`Format JSON` → `Write SQL migration` → `Debug race condition`).
  - **Visuals:** Open-canvas SVG semicircular dial + live linked `MeterBar` trio + 3 task chips lighting up sequentially as the dial sweeps from Amber (`LOW`) through Cyan (`MEDIUM`) to Emerald (`HIGH`).
  - **Motion & `cueFrame` cues:** On `"knob"` → `pop-in` + reveal semicircular effort dial and 3 linked meters; on `"straightforward"` → `click-subtle` + snap needle to `LOW` (`Format JSON`, tiny latency/tokens); on `"gnarly"` → `scale-up` + sweep needle to `HIGH` (`Debug race condition`, accuracy climbs to 94%); on `"dynamically"` → `chime-positive` + highlight `"Compute per Request"` pill.

- **Paragraph 13 — Going Wide: Search & Verification *(Full-Canvas Serial vs. Parallel Tree Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"A single chain of thought scales reasoning in depth, one token after another. You can also scale reasoning in width by combining generation with search. In parallel test time compute, the system samples several independent reasoning paths for the same prompt at once. Then a selection layer picks the winner, either by majority voting across answers, running an automated test suite, or scoring intermediate steps with a process reward model. Serial thinking digs deeper down one tunnel, while parallel search explores multiple tunnels and keeps the best exit."*
  - **Beat:** Open-canvas split diagram: left third shows **Serial Depth** (one long vertical chain digging deep in Cyan); right two-thirds show **Parallel Search** (a bespoke SVG branching tree from 1 root into 4 candidate paths, scored by a **Majority Vote / Verifier / PRM** gate at the bottom where 3 paths dim and 1 Emerald path wins).
  - **Visuals:** Clean SVG tree with glowing Cyan nodes, stepped PRM checkmarks (`✓`, `✓`, `✗`) on branch checkpoints, and an Emerald spotlight illuminating the winning exit path.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  SERIAL (Go Deep)   |            PARALLEL SEARCH (Go Wide)         |
    |                     |                     [Prompt]                 |
    |      [step 1]       |           /       /         \       \        |
    |         |           |       [path 1] [path 2]   [path 3] [path 4]  |
    |      [step 2]       |         (ok)     (X)        (ok)     (ok)    |
    |         |           |           \       |          /       /       |
    |      [step 3]       |          +-----------------------------+     |
    |         |           |          | Verifier / Vote / PRM Gate  |     |
    |      [answer]       |          +--------------+--------------+     |
    |                     |                         v                    |
    |                     |                  [ BEST ANSWER ]             |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"depth"` → `slide` + draw left vertical serial chain; on `"width"` → `whoosh-fast` + branch right tree into 4 parallel paths; on `"majority"` → `ping-radar` + light up Verifier / Vote / PRM selection gate; on `"process"` → `tick-digital` + stamp step-level `✓`/`✗` markers on intermediate nodes; on `"best"` → `success-ding` + spotlight winning Emerald path.

- **Paragraph 14 — Tool-Interleaved Thinking *(Full-Canvas 4-Node Diamond Loop Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"The newest evolution goes one step further by weaving tools right inside the thinking loop. Early reasoning models thought completely inside their own heads, guessing what a compiler or API would return. Newer models can pause mid thought, call a terminal, search a codebase, or run our scheduler test suite, and read the real output directly into their scratchpad. If a test still fails, they inspect the stack trace, adjust the hypothesis, and run it again. Thinking stops being isolated daydreaming and becomes a real scientific loop."*
  - **Beat:** Full-canvas **4-node diamond polygon loop** (`1. Think & Hypothesize` [Top] → `2. Call Tool (Tests / Search / Terminal)` [Right] → `3. Inspect Real Output` [Bottom] → `4. Revise & Verify` [Left] → back to Top), with zero overlapping `SvgLink` lines! Inside the center of the diamond, a compact terminal badge ticks from `3/4 tests` (Amber) to `4/4 PASS` (Emerald) on loop 2. Ends calm with `{ keepAtEnd: true }`.
  - **Visuals:** Open-canvas 4-node diamond SVG loop with animated glowing `SvgPacket` dots orbiting clockwise, `lucide-react` icons (`Brain`, `Terminal`, `Search`, `CheckCircle2`), and live center test status counter.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                        +-------------------+                       |
    |                        | 1. THINK / PLAN   |                       |
    |                        +-------------------+                       |
    |                       ^                     \                      |
    |                      /                       v                     |
    |    +-------------------+    [pytest: 4/4]    +------------------+  |
    |    | 4. REVISE & VERIFY|      CENTER LOG     | 2. CALL TOOL     |  |
    |    +-------------------+                     | (Shell / Repo)   |  |
    |                      ^                       /                     |
    |                       \                     v                      |
    |                        +-------------------+                       |
    |                        | 3. INSPECT OUTPUT |                       |
    |                        +-------------------+                       |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"weaving"` → `pop-in` + draw all 4 diamond nodes cleanly; on `"terminal"` → `magnetic-snap` + send Cyan packet `Think → Call Tool`; on `"output"` → `data-blip` + route packet `Call Tool → Inspect Output` (`3/4 fail` Amber flash); on `"adjust"` → `swish` + route packet `Inspect → Revise & Verify → Think`; on `"scientific"` → `success-ding` + flip center test monitor to Emerald `4/4 PASS`.

---

## Chapter 05 — The Reasoning Landscape (`05-ecosystem-landscape`, paragraphs: 15–17)

**Goal:** Give builders a clear, non-hype architectural map of how the major labs ship reasoning today — contrasting OpenAI's o-series, DeepSeek R1's open-weight RL recipe, and Claude / Gemini's unified hybrid thinking models — and highlight the convergence toward tunable thinking modes.

- **Paragraph 15 — OpenAI & The Dedicated Reasoning Pioneers *(Full-Canvas Provider Blueprint Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Every major AI lab now builds on test time compute, yet they took noticeably different product paths. Open AI kicked off the modern wave with its o series models, proving that scaling reinforcement learning and hidden thinking tokens could leapfrog standard models on coding and competition math. Their design keeps raw internal chains of thought hidden behind readable summaries, exposes structured reasoning effort settings, and increasingly fuses deep thinking with native web search, code execution, and agentic tool use."*
  - **Beat:** Open-canvas 4-slot ecosystem stage is introduced calmly up front (all 4 provider columns visible in low-emphasis frame so nothing pops out of blank space), then **Slot 1: OpenAI** (`<BrandLogo name="openai" />`, Cyan spotlight) activates in full detail: `Hidden raw CoT + summaries`, `Effort tiers (low/med/high)`, `Native tool-interleaved reasoning`.
  - **Visuals:** 4-column open-canvas architectural matrix (`OpenAI`, `DeepSeek`, `Claude`, `Gemini`) using official logos from `public/assets/logos/`. Column 1 expands/glows Cyan while Columns 2–4 stay calmly visible in dimmed framing, ready for Paragraph 16.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  [OpenAI]          [DeepSeek]        [Claude]         [Gemini]     |
    |  o-series          R1 family         Extended Think   Thinking     |
    |  +--------------+  +--------------+  +--------------+ +----------+ |
    |  | ACTIVE GLOW  |  | (calm dim)   |  | (calm dim)   | |(calm dim)| |
    |  | - Hidden CoT |  | - Open wts   |  | - Hybrid     | |- Hybrid  | |
    |  | - Effort lvl |  | - Raw trace  |  | - Token cap  | |- Budget  | |
    |  | - Agent tool |  | - Distilled  |  | - Interleave | |- Native  | |
    |  +--------------+  +--------------+  +--------------+ +----------+ |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"different"` → `slide` + reveal all 4 provider columns in calm baseline state; on `"Open"` → `pop-in` + spotlight OpenAI column in Cyan; on `"summaries"` → `click-subtle` + highlight `"Hidden CoT + Summaries"` chip; on `"native"` → `magnetic-snap` + activate `"Tool-Interleaved"` badge.

- **Paragraph 16 — Open Weights vs. Unified Hybrid Thinking *(Full-Canvas Provider Matrix Activation Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Deep Seek then reshaped the field with R1 by shipping open weights, visible raw thinking traces, and a transparent training recipe built on group relative policy optimization and distillation. That gave teams everywhere a way to self host strong reasoning locally. Meanwhile, Anthropic with Claude extended thinking and Google Deep Mind with Gemini thinking pushed unified hybrid architectures. Rather than forcing developers to switch between a fast chat model and a separate reasoning model, one model lets you toggle thinking on or off and set an explicit thinking budget per request."*
  - **Beat:** Seamlessly sweep the active spotlight across the remaining columns of the same 4-column matrix (zero jarring layout reset): **DeepSeek** (`<BrandLogo name="deepseek" />`, Emerald spotlight: `Open weights`, `Visible raw <think>`, `Distilled local sizes`), then **Claude** (`<BrandLogo name="claude" />`) + **Gemini** (`<BrandLogo name="gemini" />`) lighting up together in Cyan/Amber under a shared `"Unified Hybrid Mode"` bracket (`One model · Toggle ON/OFF · Token budget`).
  - **Visuals:** Continuous matrix transition from Para 15 — Column 2 glows Emerald, then Columns 3 & 4 pair under a crisp top bracket showing an interactive `Thinking: [ON / OFF]` switch and token budget slider.
  - **Motion & `cueFrame` cues:** On `"reshaped"` → `pop-in` + shift glow to DeepSeek column in Emerald; on `"locally"` → `click-subtle` + pop `Self-Host / Open Weights` badge; on `"Anthropic"` → `toggle-on` + illuminate Claude + Gemini columns together; on `"hybrid"` → `magnetic-snap` + draw shared `"Unified Hybrid Mode"` bracket with animated `ON/OFF` toggle.

- **Paragraph 17 — From Separate Product to Tunable Mode *(Spacious Convergence Beat — Single-Line Title)*:**
  - **Voiceover:** *"For software engineers, the architectural trend is unmistakable. Reasoning is rapidly moving from a specialized separate model into a built in cognitive gear. Just like a database query planner chooses an index scan or a full table join depending on the query, modern AI stacks treat thinking time as a configurable resource. You keep instant low latency reflexes on by default and engage deep multi step deliberation only when the task justifies the compute."*
  - **Beat:** Spacious thesis beat with single-line title `"Reasoning Is Becoming a Tunable Gear"` showing an open-canvas minimalist gearshift / mode slider bridging `Instant Reflex (System 1)` on the left (Amber) to `Deep Deliberation (System 2)` on the right (Cyan), with a clean database-query-planner analogy badge underneath. Ends calm with `{ keepAtEnd: true }`.
  - **Visuals:** Single-line `SectionTitle` + crisp full-width custom SVG mode rail with sliding indicator knob moving smoothly between `Fast Reflex` and `Deep Think`, uncluttered open dark canvas around it.
  - **Motion & `cueFrame` cues:** On `"gear"` → `slide` + reveal horizontal cognitive gear rail; on `"database"` → `pop-in` + display subtle `Query Planner` analogy callout; on `"reflexes"` → `click-subtle` + pulse left Amber end; on `"deliberation"` → `chime-positive` + glide knob smoothly to right Cyan end.

---

## Chapter 06 — Traps, Trade-Offs & When Not to Reason (`06-failure-modes-and-tradeoffs`, paragraphs: 18–22)

**Goal:** Equip engineers with the real production failure modes and cost traps — overthinking simple prompts, hidden-token billing & latency, unfaithful chains of thought, the verifier boundary, and a concrete routing playbook.

- **Paragraph 18 — The Overthinking Trap *(Full-Canvas Spinning Loop Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"With all that power, it is tempting to route every prompt through a reasoning model and call it a day. In practice, that backfires quickly. The first trap is overthinking. Hand a reasoning model a simple question like counting items in a short list or formatting a date, and it can spin through hundreds of circular tokens second guessing an answer it already got right in the first line. Worse, research shows that excessive looping reflection can actually talk a model out of a correct intuition and into a hallucinated edge case."*
  - **Beat:** Open-canvas visual satire of overthinking: simple prompt `"Format 2026-12-03 as MM/DD"` at top-left, first token already says `12/03` (Emerald checkmark), followed by a chaotic spiraling Rose/Amber SVG thought loop (`"Wait, is it DD/MM?"` → `"What about ISO week?"` → `"Let me re-verify..."`, `480 tokens burned`) ending in a broken answer.
  - **Visuals:** Bespoke SVG spiral/orbiting circular thought loop with a live ticking token-waste counter (`12 → 480 tokens`) and a handwritten `Caveat` note: `"Already right on line 1!"`.
  - **Motion & `cueFrame` cues:** On `"overthinking"` → `tape-stop` (trimmed `36` frames, `volume={0.22}`) + reveal simple date prompt; on `"formatting"` → `success-ding` + flash Emerald `12/03` on line 1; on `"hundreds"` → `clock-tick` (trimmed `45` frames, `volume={0.18}`) + spin Rose thought spiral as waste counter climbs to `480 tokens`; on `"hallucinated"` → `error-buzz` + cross out result in Rose.

- **Paragraph 19 — Hidden-Token Billing & Latency Waterfall *(Full-Canvas Token Waterfall Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"The second trap hits your latency dashboard and your monthly invoice. Even when an API hides the raw thinking trace from your users, those invisible reasoning tokens are still generated by the model and billed as output tokens. A crisp twenty token final answer can quietly carry two thousand hidden thinking tokens underneath, multiplying your per request cost while users stare at a blank screen waiting for the first visible token. Always inspect reasoning token counts in your usage logs and set sensible budget caps before shipping to production."*
  - **Beat:** Full-canvas horizontal **Latency & Cost Iceberg / Waterfall**: top thin strip shows the tiny visible reply (`20 visible tokens`, Emerald), while underneath an enormous glowing Amber/Rose submerged bar reveals `2,000 hidden reasoning tokens (billed at output rate!)` paired with a `TTFT: 9.4s` waiting-bar indicator.
  - **Visuals:** Open-canvas stacked horizontal waterfall (`StackedBar` + bespoke SVG iceberg-style split waterline) showing `Visible: 1%` vs. `Hidden Thinking: 99% of output bill`, plus an animated invoice counter and latency stopwatch.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  VISIBLE REPLY   |■| 20 tokens  (what user sees)                   |
    |  ~~~~~~~~~~~~~~~~~~~~~~  WATERLINE  ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~  |
    |  HIDDEN THINKING |██████████████████████████████████████| 2,000 tok|
    |                                                                    |
    |  [ TTFT Wait: 9.4s ]          [ Output Bill: 101x visible text ]   |
    |  Tip: Log `reasoning_tokens` + enforce `max_thinking_tokens`       |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"invoice"` → `cash-chime` + reveal visible vs. hidden split waterline; on `"crisp"` → `pop-in` + show tiny `20 tokens` bar above waterline; on `"underneath"` → `thud-low` + expand massive `2,000 hidden tokens` Amber/Rose bar below; on `"blank"` → `clock-tick` (trimmed `36` frames, `volume={0.18}`) + advance `TTFT: 9.4s` latency bar; on `"caps"` → `magnetic-snap` + clamp budget cap marker onto the bar.

- **Paragraph 20 — Unfaithful Chains of Thought *(Full-Canvas Audit Split Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"The third trap is subtler and catches even experienced engineers off guard. It is called unfaithful reasoning. Because a thinking trace reads like clear human logic, it is easy to assume those exact sentences caused the model's final decision. Controlled studies prove that is not always true. When a hidden hint or bias nudges the answer, reasoning models often jump to that conclusion silently and then write a polished, plausible explanation after the fact without ever mentioning the real shortcut. Treat thinking traces as helpful debugging clues, never as guaranteed proof of internal causality."*
  - **Beat:** Open-canvas two-layer X-ray diagram: top layer shows a clean polished **Printed Reasoning Trace** (`"1. Analyzed options... 2. Concluded B."`, Cyan), while an animated scanner beam sweeps downward to expose the **Actual Latent Shortcut** underneath (`[Hidden bias / prompt hint → B]`, Rose) — illustrating post-hoc rationalization.
  - **Visuals:** Bespoke SVG X-ray split lens sweeping smoothly across a document panel, revealing the Rose latent shortcut underneath the polished Cyan prose, with a crisp bottom takeaway strip: `Trace = Useful Debug Signal ≠ Guaranteed Causality`.
  - **Motion & `cueFrame` cues:** On `"unfaithful"` → `glitch-short` + reveal polished Cyan trace card; on `"hint"` → `ping-radar` + sweep X-ray lens downward to expose Rose hidden-hint node; on `"polished"` → `marker-draw` + connect `"Post-Hoc Rationalization"` arrow; on `"clues"` → `pop-in` + illuminate bottom audit rule strip.

- **Paragraph 21 — The Verifier Boundary *(Full-Canvas Spectrum Axis Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"It also helps to know where extra thinking actually pays off. Because these models are trained with verifiable rewards, they shine brightest on tasks with tight logical constraints and clear right or wrong answers, like debugging algorithms, writing complex queries, or planning multi file refactors. On open ended creative copy, brand tone, or ambiguous product taste where no automated grader can say what is objectively best, extra thinking tokens deliver much smaller gains. Match the mechanism to the domain."*
  - **Beat:** Open-canvas horizontal **Verifiability Spectrum**: left side (`High Verifiability — Huge Gains`, Emerald/Cyan) floats crisp task chips (`Algorithms`, `SQL & Queries`, `Multi-File Refactors`, `Constraint Planning`), smoothly grading toward the right side (`Low Verifiability — Modest Gains`, Amber) with chips (`Brand Voice`, `Creative Copy`, `Subjective Taste`).
  - **Visuals:** Single bold open-canvas gradient spectrum axis with elevated task badges and a smooth ROI height curve peaking strongly on the left and tapering gently on the right.
  - **Motion & `cueFrame` cues:** On `"brightest"` → `scale-up` + draw spectrum axis and lift left Emerald ROI curve; on `"algorithms"` → `pop-in` + stagger high-verifiability task chips on left; on `"creative"` → `slide` + place right-side subjective chips on lower curve; on `"domain"` → `chime-positive` + highlight `"High Verifiability = High Reasoning ROI"`.

- **Paragraph 22 — The Practical Engineering Playbook *(Full-Canvas Routing Architecture Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Put all of this together and you get a clean production playbook. Do not default to one model for everything. Put a fast lightweight router up front. Send extraction, classification, summaries, and snappy user chat straight to a standard low latency model. Route gnarly bugs, architecture planning, and complex code changes to a reasoning model with an explicit budget cap. And whenever possible, close the loop with real automated verifiers like compilers, type checkers, and unit tests, because reasoning models plus hard feedback are far stronger than either one alone."*
  - **Beat:** Full-canvas production **AI Routing Architecture**: incoming requests hit a crisp `Router` node on the left, splitting cleanly into two lanes — **Fast Lane (Amber)** → `Standard LLM` (`Extraction`, `Summaries`, `Snappy Chat` — `<500ms`) and **Deep Lane (Cyan/Emerald)** → `Reasoning Model (Budget Cap)` ↔ `Real Verifiers (Tests / Types / Linter)` (`Complex Bugs`, `Refactors`, `Planning`). Ends calm with `{ keepAtEnd: true }`.
  - **Visuals:** Open-canvas left-to-right routing SVG with animated request packets splitting into Amber (fast) and Cyan (deep + verifier feedback loop) lanes.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                     fast lane    +--------------+                  |
    |                   +------------> | Standard LLM |  Extract / Chat  |
    |                   |              | (< 500ms)    |  Summaries       |
    |  +------------+   |              +--------------+                  |
    |  | Incoming   |---+                                                |
    |  | Request    |---+                                                |
    |  +------------+   |  deep lane   +--------------+    +----------+  |
    |                   +------------> | Reasoning    |--->| Real     |  |
    |                    (budget cap)  | Model        |<---| Tests &  |  |
    |                                  +--------------+    | Compiler |  |
    |                                                      +----------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"router"` → `pop-in` + reveal incoming Request and Router hub; on `"extraction"` → `data-blip` + route Amber packet down Fast Lane; on `"architecture"` → `whoosh-fast` + route Cyan packet down Deep Lane with budget-cap badge; on `"compilers"` → `magnetic-snap` + snap Emerald Verifier feedback loop onto Reasoning node; on `"stronger"` → `success-ding` + glow entire hybrid system.

---

## Chapter 07 — Outro (`07-outro`, paragraphs: 23–24)

**Goal:** Lock in the four-part engineering mental model in one crisp visual recap, then transition cleanly to the reusable `<OutroScene />` Spokio Studio CTA with the right-hand YouTube end-screen safe zone completely open.

- **Paragraph 23 — Four-Part Mental Model Recap *(Spacious Checklist Beat — Single-Line Title)*:**
  - **Voiceover:** *"So here is the mental model to keep in your pocket. First, thinking tokens break the fixed compute ceiling by turning generation into working memory. Second, verifiable rewards and group relative optimization let models discover backtracking and self correction on their own. Third, effort budgets and tool loops turn reasoning into a tunable mode you control per request. And fourth, smart routing paired with real automated checks gives you peak accuracy without burning latency or budget on simple tasks."*
  - **Beat:** Spacious checklist beat with single-line title `"Reasoning Models: 4 Key Takeaways"` presenting 4 clean `CheckRow` items staggered down the open canvas with color-coded icons (`Cyan`, `Emerald`, `Cyan`, `Amber`).
  - **Visuals:** Single-line `SectionTitle` + 4 airy horizontal `CheckRow` milestones (no outer wrapper box) checking off one by one on speech cues.
  - **Motion & `cueFrame` cues:** On `"ceiling"` → `pop-in` + check row 1 (`Test-Time Compute = Working Memory`); on `"verifiable"` → `pop-in` + check row 2 (`RLVR + GRPO → Emergent Backtracking`); on `"tunable"` → `pop-in` + check row 3 (`Effort Budgets + Tool Loops`); on `"routing"` → `chime-positive` + check row 4 (`Smart Routing + Hard Verifiers`).

- **Paragraph 24 — Spokio Studio Sign-Off *(Reusable `<OutroScene />` — `{ keepAtEnd: true }` built in)*:**
  - **Voiceover:** *"If this breakdown helped reasoning models click, hit like, subscribe to Spokio Studio, and drop a comment sharing where they helped or tripped you up in production. Thanks for watching, and see you in the next one."*
  - **Visuals:** `<OutroScene />` (`src/ui/OutroScene.tsx`) with Spokio Studio lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left, keeping the right side completely open for YouTube end-screen cards.
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
