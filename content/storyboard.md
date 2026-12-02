# Storyboard — AI Distillation Explained

- **Target length:** **~12 minutes** (~2,065 spoken words across 8 chapters / 20 paragraphs; calibration rule: **~175 words per finished minute** including clip/chapter padding and 2.0s brand sting; verify with `mycli remotion doctor --storyboard`)
- **Audience:** Software engineers & AI builders — clear intuition plus core mechanics (temperature-scaled soft targets, KL vs. cross-entropy loss, hidden-state & attention alignment, on-policy / reverse-KL distillation, CoT reasoning traces, and practical production ROI) without heavy formal proofs.
- **Examples & tone:** Balanced modern mix bridging classic origins (Buciluă 2006, Hinton 2015, DistilBERT) into modern LLMs (DeepSeek-R1 distilled Qwen/Llama, Gemini Flash, Claude Haiku, GPT-4o mini). Crisp, visual, engineering-first explanations — never hype, never dry slide-deck lists.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Student network, primary distillation mechanics, compact/efficient path
    - **Amber (`#F59E0B`)** — Giant teacher model, cost/compute pressure, trade-offs & offline baselines
    - **Emerald (`#34D399`)** — Dark knowledge wins, verified filters, on-policy/reverse-KL gains, production ROI
    - **Rose (`#FB7185`)** — Bottlenecks, exposure bias, teacher ceiling, model collapse, illicit API scraping & hard limits
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for hero titles & thumbnails, `Inter` (`sans`) for labels & body, `JetBrains Mono` (`mono`) for formulas, parameter badges, and counters, `Caveat` (`handwritten`) for margin annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - Lay diagrams, probability curves, neural cross-sections, formulas, and scatter plots directly on `<Stage>`'s open dark canvas with generous breathing room; use `<Card>` selectively where grouping genuinely helps.
  - Use `<Stage>`'s default **transient chapter badge** (`0px` layout cost, fades out after `~2.5s`) — no permanent header bar or legend strip.
  - **Busy illustration beats** omit `<SectionTitle>` so the diagram owns the full `1920×1080` canvas; **spacious thesis/timeline/comparison beats** use a crisp single-line title only.
  - Reveal primary visual framing near beat start in a calm/dimmed state (no empty-screen waits), activate highlights/packets on single unhyphenated `cueFrame()` words, and pass `{ keepAtEnd: true }` to `sceneWindow()` on every chapter's final beat.
  - Keep `01-hook` under 60s before the silent 2.0s Brand Sting, and omit transition whoosh/swish SFX on the boundary across the sting.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | The Compression Paradox (target 25–45s, < 60s) | ~98 | ~0:34 |
| *Brand Sting* | *(timeline)* | *—* | *Silent Spokio brand sting (`2.0s`, bass)* | *0* | *0:02* |
| 02 — Toolkit | `02-compression-toolkit` | 2–3 | Distillation vs. Quantization & Pruning + lineage | ~206 | ~1:10 |
| 03 — Dark Knowledge | `03-dark-knowledge` | 4–6 | Soft vs. hard targets, Temperature `T`, KL + CE loss | ~330 | ~1:53 |
| 04 — Beyond Logits | `04-beyond-logits` | 7–9 | Hidden-state/attention matching, exposure bias, on-policy & reverse KL | ~327 | ~1:52 |
| 05 — LLM & Reasoning | `05-llm-reasoning-distillation` | 10–12 | Black-box synthetic data, DeepSeek-R1 CoT traces, Flash/Haiku/Mini tiers | ~322 | ~1:50 |
| 06 — Limits & API Wars | `06-limits-and-drama` | 13–15 | Teacher ceiling, model collapse, illicit API distillation & defenses | ~320 | ~1:49 |
| 07 — Builder Playbook | `07-builder-playbook` | 16–18 | Escalation ladder, high-ROI use cases, 4-step practical recipe | ~322 | ~1:50 |
| 08 — Outro | `08-outro` | 19–20 | Mental-model synthesis + Spokio Studio CTA | ~140 | ~0:49 |
| **Total** | **8 chapters** | **20 paras** | **Full engineering guide to AI distillation** | **~2,065** | **~11:55** |

---

## Chapter 01 — Hook: The Compression Paradox (`01-hook`, paragraphs: 1)

**Goal:** Open immediately with a concrete scale contrast — a 671B datacenter giant vs. a 7B laptop model solving the same math problem — overturn the "zipping weights" misconception, and establish the video's core thesis in ~34 seconds before the Brand Sting.

- **Paragraph 1 — The Compression Paradox *(Spacious Hero Visual Beat — Single-Line Title Only, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"A frontier language model can span hundreds of billions of parameters and require a rack of datacenter accelerators just to answer one question. Yet a model a hundred times smaller can run quietly on a laptop and solve the exact same math puzzle. That leap does not happen by zipping up weights or deleting random layers. It happens through knowledge distillation. Instead of shrinking a giant brain, you train a nimble student to imitate how the giant thinks, guesses, and reasons. Here is how distillation actually works under the hood, and when you should use it."*
  - **Beat:** Contrast datacenter scale vs. laptop scale on the exact same reasoning puzzle, cross out the "ZIP compression" myth, and light up the Teacher → Student knowledge-transfer beam.
  - **Visuals:** Open-canvas architectural contrast with crisp single-line display title `AI Distillation` at top. Left: towering Amber GPU rack silhouette (`671B Params · 8× H100 Rack`) glowing with a heavy neural core. Right: sleek Cyan laptop silhouette (`7B Params · Local Laptop`) solving the same math prompt (`✓ Verified`). Center: initially shows a Rose `.ZIP` clamp icon that gets cleanly crossed out on `"zipping"`, morphing into a flowing Cyan/Emerald `SvgLink` + `SvgPacket` knowledge beam labeled in `Caveat` handwriting: `"Transfer behavior, not compressed weights"`. Ends calm and fully revealed for the Brand Sting wipe-in (`{ keepAtEnd: true }`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                           AI Distillation                          |
    |                                                                    |
    |   +-------------------+                    +-------------------+   |
    |   |  [GPU RACK SVG]   |      [X .ZIP]      |   [LAPTOP SVG]    |   |
    |   |   671B Frontier   |  ===============>  |    7B Student     |   |
    |   |   8x H100 Rack    |   Behavior Beam    |   Runs Locally    |   |
    |   |  [Solve: 42 ✓]    |                    |  [Solve: 42 ✓]    |   |
    |   +-------------------+                    +-------------------+   |
    |                         "Transfer how it thinks,                   |
    |                           not zipped weights"                      |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Framing silhouettes fade in calmly at beat start (`0.0s`). On `"datacenter"` → `thud-low` SFX + illuminate Amber GPU rack & `671B` counter; on `"laptop"` → `pop-in` SFX + light up Cyan laptop & `7B` matching `✓` badge; on `"zipping"` → `error-buzz` SFX + flash & strike out Rose `.ZIP` clamp; on `"knowledge"` → `chime-positive` SFX + ignite glowing Teacher→Student beam; on `"student"` → `data-blip` SFX + launch reasoning packets into laptop; on `"reasons"` → `marker-draw` SFX + write `Caveat` thesis note. *(No exit whoosh SFX — Brand Sting provides entry/exit audio.)*

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — Distillation vs. Quantization & Pruning (`02-compression-toolkit`, paragraphs: 2–3)

**Goal:** Clearly separate distillation from quantization and pruning so engineers immediately understand what makes distillation structurally different, then anchor its lineage from Hinton (2015) and DistilBERT to modern Flash/Haiku/Mini tiers.

- **Paragraph 2 — Three Ways to Shrink a Model *(Full-Canvas 3-Column Schematic Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"When engineers need a smaller, faster model, three techniques dominate the toolkit. Quantization lowers numerical precision, compressing sixteen bit floating point numbers down to eight or four bits so the same network occupies less memory. Pruning takes virtual scissors to the neural graph, slicing away redundant connections or entire attention heads. Both methods modify an existing giant. Knowledge distillation plays a completely different game. You start with a brand new, much smaller architecture and train it using the giant as a mentor. Because the student is an independent network, you can change layer counts, shrink hidden widths, or even switch model families entirely."*
  - **Beat:** Visually contrast in-place weight surgery (quantization & pruning) against training an independent compact student architecture (distillation).
  - **Visuals:** Full-canvas 3-column open-canvas schematic (no `<SectionTitle>`, minimal light dividers instead of heavy nested cards):
    - **Left (Amber) — `Quantization`:** 16-bit binary grid (`FP16`) compressing smoothly into compact 4-bit tiles (`INT4`) inside the *same* network silhouette (`Same Architecture · Fewer Bits`).
    - **Center (Rose) — `Pruning`:** Dense neural mesh with animated scissors clipping weak connections into dashed faded lines (`Same Architecture · Fewer Weights`).
    - **Right (Cyan → Emerald) — `Distillation`:** Amber Teacher silhouette projecting soft guidance signals across a gap to a brand-new, smaller Cyan Student blueprint with fewer layers and narrower width (`New Architecture · Trained Fresh`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    QUANTIZATION      |       PRUNING        |     DISTILLATION     |
    |  (Shrink Precision)  |    (Cut Weights)     |  (Train New Student) |
    |                      |                      |                      |
    |  [16-bit][16-bit]    |    o---o---o---o     |   [TEACHER]          |
    |         ||           |    | \ | x | / |     |   (Giant)  ~~~>  [S] |
    |         vv           |    o---o-x-o---o     |            Soft (New |
    |  [4b][4b][4b][4b]    |         ✂            |          Signals Net)|
    |                      |                      |                      |
    |   Same Giant Model   |   Same Giant Model   |  Independent Model   |
    |   4x Less Memory     |   Sparse Connections |  Any Depth / Family  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** *(No entry whoosh — chapter opens smoothly under Brand Sting wipe-out.)* All 3 column outlines appear dimmed at beat start. On `"Quantization"` → `click-subtle` SFX + animate FP16 blocks shrinking to INT4; on `"Pruning"` → `swish` SFX + animate scissors snipping edges; on `"scissors"` → `pop-out` SFX + fade pruned weights; on `"distillation"` → `pop-in` SFX + brighten right column & reveal new Cyan student; on `"mentor"` → `magnetic-snap` SFX + connect Teacher→Student transfer arcs; on `"families"` → `chime-positive` SFX + morph Student block shape (e.g., Dense ↔ Smaller Transformer).

- **Paragraph 3 — From Hinton to Modern Mini Models *(Spacious Timeline Strip Beat — Single-Line Title Only, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"This idea is not a passing trend. Early ensembles were compressed into single networks back in two thousand six, and Geoffrey Hinton popularized neural distillation in twenty fifteen. A few years later, Distil Bert proved the recipe at language scale, keeping ninety seven percent of Bert accuracy while cutting size by forty percent and running sixty percent faster. Today that same philosophy powers the fast, affordable tiers developers call every day, from Gemini Flash and Claude Haiku to compact Llama and Qwen checkpoints. You can even stack distillation with quantization afterward for dramatic compound speedups."*
  - **Beat:** Trace 20 years of distillation milestones and highlight that distillation composes cleanly with quantization.
  - **Visuals:** Clean single-line title `Twenty Years of Distillation` + open horizontal SVG timeline with 4 milestone nodes (`2006 Buciluă`, `2015 Hinton et al.`, `2019 DistilBERT`, `2024–2026 Frontier Tiers`). Below `2019 DistilBERT`, three compact `MeterBar` metrics (`97% Accuracy`, `-40% Size`, `+60% Speed`). Below `2024–2026`, crisp `<BrandChip>` badges (`gemini` Flash, `claude` Haiku, `meta` Llama, `qwen` Qwen). Bottom emerald banner strip appears at the end: `[Distillation] + [4-bit Quantization] = Compound Speedup`.
  - **Motion & `cueFrame` cues:** Timeline rail draws in at beat start. On `"Hinton"` → `pop-in` SFX + highlight `2015 Hinton` milestone node; on `"accuracy"` → `scale-up` SFX + fill `97%` DistilBERT accuracy meter; on `"faster"` → `tick-digital` SFX + pop `-40% Size` & `+60% Speed` chips; on `"Gemini"` → `bubble-pop` SFX + reveal modern `<BrandChip>` cluster; on `"stack"` → `magnetic-snap` SFX + snap `Distillation` and `Quantization` blocks together; on `"compound"` → `success-ding` SFX + glow emerald speedup badge. `{ keepAtEnd: true }`.

---

## Chapter 03 — Classic Logit Distillation & Dark Knowledge (`03-dark-knowledge`, paragraphs: 4–6)

**Goal:** Build deep visual intuition for classic white-box logit distillation: why hard one-hot targets discard concept geometry, how Softmax Temperature `T` rescues buried "dark knowledge," and how the dual KL + Cross-Entropy loss stabilizes student training.

- **Paragraph 4 — Hard Labels vs. Dark Knowledge *(Full-Canvas Probability Spectrum Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"So what is the student actually learning that regular training misses? Imagine classifying a photo of a golden retriever. A standard dataset gives you a hard label: one hundred percent dog, and zero for every other class. That single spike tells the model what the answer is, but nothing about how concepts relate. Now look at a trained teacher instead. Its output layer says eighty five percent dog, ten percent wolf, four percent fox, and nearly zero for tractor. Geoffrey Hinton called those tiny secondary probabilities dark knowledge. They reveal the hidden similarity map inside the teacher, showing what a dog resembles and what sits worlds apart."*
  - **Beat:** Contrast a binary one-hot spike against a teacher's rich relative probability distribution ("dark knowledge").
  - **Visuals:** Full-canvas side-by-side probability bar comparison directly on dark canvas, anchored at top-center by a clean minimal Golden Retriever input badge (`Input: Golden Retriever`).
    - **Left (Rose/Amber) — `Hard Label (One-Hot)`:** Single tall `100%` bar on `Dog`; flat `0%` on `Wolf`, `Fox`, `Cat`, `Tractor`.
    - **Right (Cyan/Emerald) — `Teacher Soft Distribution`:** `Dog 85%`, `Wolf 10%`, `Fox 4%`, `Cat 0.9%`, `Tractor 0.001%`. A glowing Emerald spotlight bracket wraps `Wolf · Fox · Cat` with `Caveat` callout: `"Dark Knowledge: concept similarity map!"`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                      [ Input: Golden Retriever ]                   |
    |                                                                    |
    |     HARD TARGET (One-Hot)       |     TEACHER SOFT TARGETS         |
    |  100% |  ██                     |  100% |  ██                      |
    |   50% |  ██                     |   50% |  ██                      |
    |   10% |  ██                     |   10% |  ██  ▓▓                  |
    |    0% |__██___.___.___.___.__   |    0% |__██__▓▓__▒▒__░░___.__    |
    |         Dog Wlf Fox Cat Trc     |         Dog Wlf Fox Cat Trc      |
    |                                 |             \_________/          |
    |    "Only right vs. wrong"       |      "Dark Knowledge" (Emerald)  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Input pill & axes render calmly at start. On `"retriever"` → `pop-in` SFX + pulse input badge; on `"spike"` → `thud-low` SFX + slam `100% Dog` hard bar up while other bars stay flat at 0; on `"wolf"` → `scale-up` SFX + animate teacher soft bars (`Dog 85%`, `Wolf 10%`, `Fox 4%`); on `"tractor"` → `click-subtle` SFX + highlight `0.001% Tractor` contrast marker; on `"dark"` → `chime-positive` SFX + draw glowing Emerald bracket around secondary bars; on `"similarity"` → `marker-draw` SFX + reveal mini semantic proximity web (`Dog ↔ Wolf ↔ Fox  ...  Tractor`).

- **Paragraph 5 — Turning Up the Temperature *(Full-Canvas Live Temperature Morph Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"There is a catch, though. Well trained neural networks are wildly overconfident. On an easy example, the raw logits before softmax might produce ninety nine point nine nine percent for dog, squashing wolf and fox down into rounding noise. To rescue that signal, distillation introduces a scaling knob called temperature. Before running softmax, you divide every raw logit by a number greater than one, typically between two and five. Raising the temperature softens the curve, lowering the dominant peak and lifting those buried runner up classes back into view. Think of it like turning up contrast in a dim photograph so faint background textures become legible."*
  - **Beat:** Animate softmax temperature `T` sweeping from `T = 1` to `T = 4`, visibly lifting squashed secondary logits out of rounding noise.
  - **Visuals:** Full-canvas open interactive-style equation + morphing distribution visualizer:
    - Top strip: Clean monospace formula on open canvas: `pᵢ = exp(zᵢ / T) / Σ exp(zⱼ / T)` with an animated horizontal `Temperature (T)` slider (`T = 1.0` → `T = 4.0`, Amber → Cyan).
    - Main area: 5 wide bars (`Dog`, `Wolf`, `Fox`, `Cat`, `Tractor`) initialized at `T = 1` (`99.99%` needle peak, tiny invisible slivers for Wolf/Fox). As `T` climbs to `4`, the tall peak smoothly drops to `~62%` while `Wolf (21%)`, `Fox (11%)`, and `Cat (5%)` rise dramatically into view, with a glowing circular magnifier callout over the runner-up classes.
  - **Motion & `cueFrame` cues:** Formula & `T = 1` bars appear at start. On `"overconfident"` → `thud-low` SFX + flash Rose `99.99%` needle peak; on `"noise"` → `glitch-short` SFX + zoom error bracket on tiny `0.008%` sliver; on `"knob"` → `pop-in` SFX + illuminate `T` slider control; on `"divide"` → `click-subtle` SFX + highlight `/ T` denominator inside formula; on `"softens"` → `scale-up` SFX + smoothly sweep slider `T = 1 → 4` while bars morph live; on `"buried"` → `chime-positive` SFX + light up newly elevated `Wolf / Fox / Cat` bars; on `"photograph"` → `marker-draw` SFX + show crisp contrast-boost badge.

- **Paragraph 6 — The Dual Loss Function *(Full-Canvas Dataflow Architecture Beat — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"During training, the student learns from two feedback channels at once. The same input passes through both the frozen teacher and the active student, each softened with the same temperature. First, a distillation loss measures the divergence between their two probability distributions, nudging the student to copy the teacher's full geometry. Second, a regular cross entropy loss compares the student's crisp predictions against the true dataset labels, preventing it from blindly inheriting teacher mistakes. A weighting factor blends both objectives together. Notice what happens when you scale the gradients properly: the soft targets act like a rich regularizer, helping small models generalize far better than starting cold on plain data."*
  - **Beat:** Walk through the exact dual-branch training graph (`KL` distillation loss + `Cross-Entropy` hard-label anchor) and blended objective.
  - **Visuals:** Full-canvas horizontal training schematic directly on `<Stage>` backdrop:
    - Left: `Input Batch x` forks along `SvgLink` lines with animated `SvgPacket` dots into:
      - Top lane (Amber, padlock icon): `Frozen Teacher` → `Softmax(T)` → `Soft Targets`
      - Bottom lane (Cyan, active icon): `Student Network` → forks to `Softmax(T)` (soft preds) and `Softmax(T=1)` (crisp preds)
    - Right-center: Two loss junctions:
      - Upper (Cyan): `L_KD = T² · KL(P_T || P_S)`
      - Lower (Emerald): `L_CE = CrossEntropy(y_true, P_S)` receiving `True Labels y`
    - Far right: Combined objective formula `L = α·L_KD + (1−α)·L_CE` with an animated `α` balance bar and Emerald `"Better Generalization"` badge.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                    +-------------------+                           |
    |                 +->| Frozen Teacher 🔒 |->[Softmax T]-+            |
    |                 |  +-------------------+              v            |
    |   +---------+   |                                 ( KL Loss )--+   |
    |   | Input x |---+                                     ^        |   |
    |   +---------+   |  +-------------------+              |        v   |
    |                 +->| Trainable Student |->[Softmax T]-+    [Total] |
    |                    +-------------------+                   [Loss ] |
    |                               |---------->[Softmax 1]-+        ^   |
    |                                                       v        |   |
    |                    [ True Labels y ]------------>( CE Loss )---+   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Graph skeleton reveals calmly at start. On `"frozen"` → `magnetic-snap` SFX + lock Amber teacher & launch `SvgPacket` inputs along both branches; on `"divergence"` → `data-blip` SFX + light up Cyan `KL Loss` junction; on `"entropy"` → `pop-in` SFX + light up Emerald `CE Loss` & `True Labels y`; on `"mistakes"` → `click-subtle` SFX + show ground-truth anchor shield; on `"blends"` → `slide` SFX + reveal combined `α·L_KD + (1−α)·L_CE` balance bar; on `"regularizer"` → `success-ding` SFX + pop Emerald generalization win callout. `{ keepAtEnd: true }`.

---

## Chapter 04 — Feature Matching & On-Policy Distillation (`04-beyond-logits`, paragraphs: 7–9)

**Goal:** Show how modern distillation moves *inside* the transformer (hidden-state & attention alignment) and solves autoregressive LLM drift via on-policy rollouts and Reverse KL.

- **Paragraph 7 — Matching Hidden States & Attention *(Full-Canvas Layer-Bridge Cross-Section Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Copying only the final output probabilities works great when teacher and student are close in capacity. But when a massive deep transformer teaches a shallow student, the final layer alone can be too distant a target. Feature distillation opens the hood and aligns internal representations along the way. Instead of judging only the final answer, extra projection bridges match the student's intermediate hidden states or attention maps to corresponding layers inside the teacher. That is how models like Distil Bert align every second teacher layer during pretraining. The student does not just mimic the final guess. It learns which tokens deserve focus in the middle of the network."*
  - **Beat:** Open up two transformer layer stacks and connect matching intermediate hidden states and attention heatmaps with projection bridges.
  - **Visuals:** Full-canvas open architectural cross-section:
    - Left: Tall 12-layer Amber Teacher stack (`L1` through `L12`).
    - Right: Compact 6-layer Cyan Student stack (`S1` through `S6`).
    - Center: Glowing dashed Cyan/Emerald projection bridges connecting every 2nd teacher layer (`L2→S1`, `L4→S2`, `L6→S3`, `L8→S4`, `L10→S5`, `L12→S6`) with a compact `Projection + MSE / Cosine` pill.
    - Inset floating cleanly beside `L6↔S3`: Twin mini 5×5 token attention heatmaps morphing into identical glowing diagonal/focus patterns on `"attention"` and `"focus"`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    TEACHER (12 Layers)                       STUDENT (6 Layers)    |
    |      [ L12 ] ============ Logit Loss ============> [ S6 ]          |
    |      [ L11 ]                                                       |
    |      [ L10 ] ----------- Projection -------------> [ S5 ]          |
    |      [  L9 ]                                                       |
    |      [  L8 ] ----------- Projection -------------> [ S4 ]          |
    |      [  L7 ]            +-------------+                            |
    |      [  L6 ] ---------> | Attn Matrix | ---------> [ S3 ]          |
    |      [  L5 ]            |  ▓ ░ ░ ▓ ░  |                            |
    |      [  L4 ] -----------+-------------+----------> [ S2 ]          |
    |      [  L2 ] ----------- Projection -------------> [ S1 ]          |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Both layer stacks fade in at start with only top logit arrow lit. On `"shallow"` → `click-subtle` SFX + highlight height gap (`12L` vs `6L`); on `"hood"` → `slide` SFX + expand internal layer slabs to show hidden vectors; on `"bridges"` → `magnetic-snap` SFX + draw projection links across intermediate layers; on `"attention"` → `pop-in` SFX + expand twin glowing attention-matrix heatmaps; on `"second"` → `tick-digital` SFX + sequentially pulse `L2, L4, L6, L8, L10, L12` pairings; on `"focus"` → `chime-positive` SFX + sync student attention cells to match teacher focus peaks.

- **Paragraph 8 — The Autoregressive Drift Problem *(Full-Canvas Token Trajectory Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"With language models, a trickier failure mode shows up at generation time. Traditional distillation is offline: the student trains exclusively on prompt and response sequences written by the teacher. Everything looks clean while the teacher keeps feeding perfect prefixes. Once deployed, however, the student must generate text by feeding its own previous tokens back in. One slightly awkward word pushes it into unfamiliar territory the teacher never visited during training, and small errors snowball into rambling or hallucination. Researchers call this mismatch exposure bias. And it gets even worse when the student is forced to imitate every stylistic quirk of a much larger model."*
  - **Beat:** Show why offline teacher-forced training looks clean on paper, then diverges during autoregressive live inference (exposure bias).
  - **Visuals:** Full-canvas dual-track token trajectory diagram:
    - **Top rail (Emerald) — `Offline Training (Teacher-Forced)`:** Clean horizontal token chain `[The] → [proof] → [follows] → [by] → [induction]` riding straight on a green track (`Teacher prefixes = 100% on-distribution`).
    - **Bottom rail (Cyan → Rose) — `Live Inference (Autoregressive)`:** `[The] → [proof]` stay on rail, then token 3 slips downward (`[maybe?]` in Amber), triggering a widening Rose divergence cone where `[so...] → [Wait...] → [Hallucination]` cascade off-track, stamped with `Exposure Bias`.
  - **Motion & `cueFrame` cues:** Top rail renders calmly at start. On `"offline"` → `pop-in` SFX + animate smooth Emerald teacher-forced tokens; on `"prefixes"` → `data-blip` SFX + flash green checkmark along top rail; on `"awkward"` → `glitch-short` SFX + bend token 3 off the bottom rail in Amber; on `"snowball"` → `thud-low` SFX + expand Rose divergence cone & drifting tokens; on `"exposure"` → `marker-draw` SFX + underline `Exposure Bias` diagnosis label; on `"quirk"` → `error-buzz` SFX + show overloaded student meter shaking.

- **Paragraph 9 — On-Policy Distillation & Reverse KL *(Full-Canvas Split Loop & Curve Beat — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"Modern labs fix exposure bias with two powerful upgrades: on policy distillation and reverse K L divergence. In on policy training, popularized by methods like Generalized Knowledge Distillation, the student generates its own candidate completions first. Then the teacher steps in as a live grader, scoring the student's actual trajectories so mistakes are corrected exactly where they happen. Pairing that with reverse K L changes the geometry of imitation. Standard forward K L forces a tiny student to cover every possible teacher mode, smearing probability mass across mediocre compromises. Reverse K L is mode seeking. It lets the student lock tightly onto one high quality teacher answer instead of averaging several conflicting styles."*
  - **Beat:** Combine a clean 4-node on-policy feedback loop with the signature Forward-KL (mode-covering) vs. Reverse-KL (mode-seeking) 2D distribution curves.
  - **Visuals:** Full-canvas 2-column open visual layout (left 48% loop, right 48% curves):
    - **Left — 4-Node On-Policy Loop (Rectangle Polygon so `SvgLink` lines never overlap):**
      - Top-Left: `Prompt` → Top-Right: `Student Rollout (Own Tokens)` → Bottom-Right: `Teacher Live Grader` → Bottom-Left: `Reverse-KL Update` → back to Top-Left.
    - **Right — Twin 2D Distribution Curves (SVG paths directly on canvas):**
      - Upper (`Forward KL · Mode-Covering`, Rose): Two tall Amber teacher peaks (`Style A`, `Style B`); wide flat Rose student hump smeared across the empty low-probability valley (`"Mediocre average"`).
      - Lower (`Reverse KL · Mode-Seeking`, Emerald): Same two Amber teacher peaks; tall crisp Emerald student curve locked tightly onto Peak A (`"Sharp & high quality"`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |     ON-POLICY LOOP (GKD)       |   FORWARD KL (Mode-Covering)      |
    |                                |     /\          /\   Teacher      |
    |   [Prompt] -----> [Student]    |    /  \  ____  /  \               |
    |      ^            [Rollout]    |   /   _\/    \/_   \ Student      |
    |      |                |        |  /___/  valley  \___\ (Smeared)   |
    |      |                v        |-----------------------------------|
    |   [Update] <----- [Teacher]    |   REVERSE KL (Mode-Seeking)       |
    |   [Weights]       [Grader ]    |     /\          /\   Teacher      |
    |                                |    /##\        /  \               |
    |   "Fix errors where they       |   /####\      /    \ Student      |
    |    actually happen"            |  /__##__\____/______\ (Locked!)   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Left loop frame & twin teacher curves appear at start. On `"upgrades"` → `pop-in` SFX + brighten both zone headers; on `"candidate"` → `data-blip` SFX + send `SvgPacket` from Student Rollout; on `"grader"` → `magnetic-snap` SFX + illuminate Teacher Live Grader & return gradient loop; on `"smearing"` → `thud-low` SFX + draw smeared Rose Forward-KL bell across the valley; on `"seeking"` → `chime-positive` SFX + snap tall Emerald Reverse-KL curve onto the primary peak; on `"conflicting"` → `success-ding` SFX + highlight `Locked on High-Quality Mode ✓`. `{ keepAtEnd: true }`.

---

## Chapter 05 — Modern LLM & Reasoning Distillation (`05-llm-reasoning-distillation`, paragraphs: 10–12)

**Goal:** Show how distillation transformed modern LLMs — from black-box synthetic SFT when logits are locked, to the 2025–2026 reasoning-trace breakthrough (DeepSeek-R1 → Qwen/Llama), to the Flash/Haiku/Mini production ecosystem.

- **Paragraph 10 — Black-Box & Synthetic Data Distillation *(Full-Canvas Pipeline Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"There is a huge practical hurdle in the frontier model era. Often you cannot access a teacher's raw logits at all. Maybe the teacher sits behind a commercial endpoint that only returns text, or maybe teacher and student use completely different tokenizers, making token by token probability alignment impossible. So modern language distillation frequently goes black box, also called sequence level distillation. You feed tens of thousands of diverse prompts into the teacher, collect its finished responses, filter out weak or wrong outputs, and train the student with supervised fine tuning on that curated synthetic dataset. The teacher's probability vector vanishes, replaced by clean, high signal text."*
  - **Beat:** Illustrate why white-box logit matching often breaks in LLM practice (API-only / mismatched tokenizers) and map the black-box synthetic data pipeline.
  - **Visuals:** Full-canvas horizontal 5-stage pipeline directly on open canvas:
    - Top callout strip: Two Rose blockers (`🔒 API-Only Endpoint`, `≠ Mismatched Tokenizers`) crossing out `Logit Alignment`.
    - Center pipeline connected by `SvgLink` + `SvgPacket`:
      `[50k+ Diverse Prompts]` → `[Opaque Teacher API (Amber)]` → `[Quality & Verification Filter (Emerald Sieve)]` (dropping red rejected samples downward) → `[Curated Synthetic Dataset]` → `[Student SFT (Cyan)]`.
  - **Motion & `cueFrame` cues:** Pipeline backbone fades in at start. On `"hurdle"` → `thud-low` SFX + show logit-access blocker banner; on `"endpoint"` → `click-subtle` SFX + pop `🔒 API-Only` badge on Teacher box; on `"tokenizers"` → `glitch-short` SFX + show mismatched token splits (`[distill][ation]` vs `[dis][til][lation]`); on `"diverse"` → `data-blip` SFX + launch prompt packets into Teacher; on `"filter"` → `ping-radar` SFX + activate Emerald sieve rejecting bad outputs; on `"synthetic"` → `success-ding` SFX + fill Curated Dataset & light up Student SFT.

- **Paragraph 11 — Distilling How to Think: Reasoning Traces *(Full-Canvas Split Reasoning Stream Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"That black box pipeline unlocked a stunning breakthrough with reasoning models. When Deep Seek released R one, a massive six hundred seventy one billion parameter reasoning giant, they did not just train small models on final answers. They captured eight hundred thousand full chain of thought trajectories, complete with planning steps, dead ends, and self corrections, then fine tuned open Qwen and Llama checkpoints from one point five to seventy billion parameters. The result shocked the field. Distilling those reasoning traces outperformed running expensive reinforcement learning directly on the small models from scratch. Instead of forcing a tiny network to rediscover problem solving alone, the teacher handed over a worked textbook of cognitive habits."*
  - **Beat:** Show DeepSeek-R1's `<think>` reasoning trace distillation into Qwen/Llama and why distilled traces beat direct RL on small models.
  - **Visuals:** Full-canvas 2-column open showcase:
    - **Left (Amber → Cyan) — `800k Reasoning Trajectories`:** `<BrandChip name="deepseek" /> R1 (671B)` emitting a clean terminal-style `<think>` stream (`1. Decompose problem...` → `2. Try path A... wait, boundary fails!` [highlighted Emerald `Self-Correction`] → `3. Pivot to path B → ✓ Answer`) funneling into `<BrandChip name="qwen" />` & `<BrandChip name="meta" />` student checkpoints (`1.5B · 7B · 32B · 70B`).
    - **Right (Emerald vs. Amber) — `Small-Model Benchmark Shift`:** Clean open-canvas grouped bar comparison (`Math & Reasoning Benchmarks`) contrasting `Direct RL on Small Model` (Amber, lower bar) vs. `Distilled CoT Traces` (Emerald, dramatically taller bar) with handwritten `Caveat` callout: `"Worked textbook of cognitive habits!"`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  [DeepSeek R1 · 671B]             |   SMALL-MODEL REASONING GAIN   |
    |  +-----------------------------+  |                                |
    |  | <think>                     |  |   Distilled CoT Traces         |
    |  |  Step 1: Factor equation... |  |   [███████████████████] (Emr)  |
    |  |  Wait — check edge case! ↺  |  |                                |
    |  |  Pivot & verify → 42 ✓      |  |   Direct RL (From Scratch)     |
    |  | </think>                    |  |   [███████████]         (Amb)  |
    |  +-----------------------------+  |                                |
    |          | 800k Traces            |                                |
    |          v                        |   "Handed over a worked        |
    |   [Qwen 7B/32B]  [Llama 8B/70B]   |    textbook of thinking!"       |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Left teacher header & right chart axes fade in at start. On `"breakthrough"` → `pop-in` SFX + illuminate DeepSeek R1 `671B` badge; on `"trajectories"` → `typing-loop` SFX (`durationInFrames={45}`, `volume={0.18}`) + stream `<think>` lines; on `"corrections"` → `marker-draw` SFX + highlight `"Wait — check edge case!"` pivot line; on `"shocked"` → `riser-short` SFX (`durationInFrames={45}`, `volume={0.22}`) + slide Qwen/Llama student chips in; on `"reinforcement"` → `scale-up` SFX + grow Amber Direct-RL bar then shoot Emerald Distilled-CoT bar sharply past it; on `"textbook"` → `chime-positive` SFX + reveal handwritten takeaway note.

- **Paragraph 12 — How Frontier Labs Power Fast Tiers *(Spacious Cost/Intelligence Curve Beat — Single-Line Title Only, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"Even inside frontier AI labs, distillation is the secret engine behind the entire product lineup. Frontier teams spend massive compute training one flagship monolith, then distill it into fast, low cost workhorses like Gemini Flash, Claude Haiku, and GPT four oh mini. They combine private logit matching, synthetic preference data, and hardware aware architecture tweaks so every tier hits a different point on the cost and latency curve. For production engineers, that means ninety percent of daily API traffic never needs to touch a giant flagship model. You reserve the heavy thinker for hard edge cases, and route routine work to its distilled sibling."*
  - **Beat:** Map the frontier flagship → distilled fast-tier ecosystem onto a Cost/Latency vs. Intelligence Pareto frontier and show the 90/10 traffic routing split.
  - **Visuals:** Single-line title `The Frontier Distillation Lineup` + open SVG Pareto Frontier scatter chart (`X: Latency & Cost (Lower is Better)`, `Y: Capability`):
    - Top-right Amber node: `Flagship Monolith` (high cost, slow).
    - Smooth glowing downward-left distillation arcs feeding an Emerald sweet-spot cluster with crisp `<BrandChip>` nodes (`gemini` Flash, `claude` Haiku, `openai` GPT-4o mini, `qwen` Distilled).
    - Bottom compact `StackedBar` showing production API routing: `90% Distilled Workhorse (Emerald)` vs `10% Flagship Escalation (Amber)`.
  - **Motion & `cueFrame` cues:** Axes & curve fade in calmly at start. On `"secret"` → `pop-in` SFX + highlight Pareto curve; on `"monolith"` → `thud-low` SFX + glow large Amber Flagship orb; on `"workhorses"` → `swish` SFX + animate arcs into Gemini Flash, Claude Haiku, GPT-4o mini chips; on `"hardware"` → `click-subtle` SFX + flash mini recipe pills (`Private Logits · Synthetic Prefs · Hardware-Aware`); on `"traffic"` → `scale-up` SFX + fill `90% / 10%` stacked traffic router bar; on `"sibling"` → `chime-positive` SFX + pulse Emerald fast-tier cluster. `{ keepAtEnd: true }`.

---

## Chapter 06 — Ceilings, Model Collapse & API Wars (`06-limits-and-drama`, paragraphs: 13–15)

**Goal:** Deliver an honest engineering breakdown of where distillation breaks down — the teacher ceiling, iterative model collapse, and the real-world legal & technical battle over unauthorized API distillation.

- **Paragraph 13 — The Teacher Ceiling & Rare Exceptions *(Full-Canvas Ceiling Graph Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"With gains this dramatic, it is tempting to treat distillation as free magic. It is not. First comes the teacher ceiling. Because a student learns by imitating teacher outputs, it inherits the teacher's blind spots, factual gaps, and subtle biases right alongside its strengths. In pure imitation, the student approaches the teacher rather than surpassing it. There are narrow exceptions. Combining an ensemble of diverse teachers can beat any single model, and pairing distillation with verifiable reinforcement learning lets a smaller model exceed its mentor on checkable math or code tasks. Still, without external ground truth, imitation alone cannot invent brand new knowledge."*
  - **Beat:** Visualize the asymptotic teacher ceiling, inherited flaws, and the two rare ways a student can surpass a single teacher (ensembles + verifiable RL).
  - **Visuals:** Full-canvas open learning-curve SVG graph:
    - Horizontal glowing dashed Rose line near upper-third: `Teacher Ceiling` with small cracked-lens warning badges (`Blind Spots`, `Factual Gaps`, `Biases`).
    - Smooth Cyan `Pure Distillation` curve climbing steeply, then flattening asymptotically right under the dashed Rose ceiling.
    - Right side: Two Emerald breakout callouts punching slightly *above* the ceiling line: (1) `Multi-Teacher Ensemble`, (2) `+ Verifiable RL (Math / Unit Tests)`.
  - **Motion & `cueFrame` cues:** Graph axes & Rose ceiling line appear at start. On `"magic"` → `tape-stop` SFX (`durationInFrames={36}`, `volume={0.25}`) + stamp subtle `NOT FREE MAGIC` amber tag; on `"blind"` → `glitch-short` SFX + illuminate inherited flaw badges along ceiling; on `"approaches"` → `scale-up` SFX + draw Cyan student curve flattening just below the ceiling; on `"ensemble"` → `pop-in` SFX + show 3 mini teacher nodes merging into an Emerald upward bump; on `"verifiable"` → `chime-positive` SFX + launch Emerald breakout arc with `✓ Unit Test / Proof` badge above ceiling; on `"invent"` → `click-subtle` SFX + underline `Requires External Ground Truth`.

- **Paragraph 14 — Model Collapse & Tail Shrinkage *(Full-Canvas Generational Decay Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"The second trap is recursive model collapse, nicknamed Habsburg AI. Suppose one model trains a student, a second wave distills from it, and the loop repeats across several cycles with no fresh human data. Each pass trims away rare facts and edge cases, squeezing outputs into blander averages. After a few generations, variance collapses into repetitive mush. That is why strong pipelines blend real human writing with deduplication and automated verifiers. Synthetic data is powerful fuel, yet it still needs fresh oxygen."*
  - **Beat:** Animate a vibrant distribution progressively collapsing across 4 recursive synthetic generations, then reveal the 3-part safeguard that prevents it.
  - **Visuals:** Full-canvas 5-stage horizontal distribution evolution (`Gen 0 Human` → `Gen 1` → `Gen 2` → `Gen 3` → `Gen 4 Collapse`):
    - Starts as a rich, wide Cyan distribution with labeled long-tail edge cases (`Rare Facts`, `Edge Cases`, `Nuance`).
    - Each generation narrows and shifts from Cyan → Amber → narrow spiky Rose needle as gray edge-case dots drift downward and fade out.
    - Bottom Emerald safeguard strip slides in smoothly at end: `[Fresh Human Data] + [Strict Deduplication] + [Automated Verifiers]`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    Gen 0         Gen 1         Gen 2         Gen 3         Gen 4   |
    |  (Human)                                                (Collapse) |
    |     ___           ___           _             |              |     |
    |   /     \       /     \        / \           /|\             |     |
    | _/  Cyan \_    / Amber \     _/   \_        / | \           /|\    |
    |  Long Tails    Trimmed      Narrower       Spiky       Rose Mush   |
    |   · ·  · ·       ·  ·                                              |
    |                                                                    |
    |  +--------------------------------------------------------------+  |
    |  | Safeguard:  [Fresh Human Data] + [Deduplication] + [Verifiers]| |
    |  +--------------------------------------------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Gen 0 distribution renders at start. On `"recursive"` → `pop-in` SFX + reveal `Gen 0 → Gen 4` progression headers; on `"cycles"` → `tick-digital` SFX + sequentially light up `Gen 1`, `Gen 2`, `Gen 3` arrows; on `"trims"` → `scale-down` SFX + shed long-tail dots off the edges; on `"mush"` → `thud-low` SFX + collapse Gen 4 into a sharp Rose spike labeled `Repetitive Collapse`; on `"deduplication"` → `magnetic-snap` SFX + reveal bottom Emerald 3-part safeguard bar; on `"oxygen"` → `chime-positive` SFX + re-expand healthy distribution glow.

- **Paragraph 15 — Illicit Distillation & The API Wars *(Full-Canvas Economics & Defense Shield Beat — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"That brings us to the fiercest business battle in modern AI: unauthorized API distillation. Training a frontier teacher can cost hundreds of millions of dollars, yet harvesting its reasoning traces through public endpoints can cost a tiny fraction of that. Most major providers explicitly forbid using their outputs to train competing models inside their terms of service. Behind the scenes, labs now deploy technical defenses too. They hide raw log probabilities, summarize or mask hidden chain of thought tokens, inject subtle statistical watermarks, and monitor accounts for automated scraping patterns. Distillation turned intelligence into something remarkably portable, and the industry is still rewriting the rules around who owns it."*
  - **Beat:** Contrast the asymmetric economics of frontier training vs. API trace harvesting, then light up the 4 real-world technical defenses labs deploy.
  - **Visuals:** Full-canvas two-tier open composition:
    - **Top half:** Asymmetric cost bar comparison — towering Amber bar (`Frontier Pretraining: $100M+`) vs. tiny Rose bar (`API Trace Harvesting: Fraction of Cost`) separated by a crisp Rose `ToS: Competing Training Prohibited` seal.
    - **Bottom half:** Central API Gateway Shield guarded by 4 clean defense nodes (`Hidden Logprobs`, `Masked CoT Summaries`, `Statistical Watermarks`, `Scraping Pattern Detection`) arranged horizontally with pulsing defensive arcs.
  - **Motion & `cueFrame` cues:** Top cost comparison bars appear at start. On `"battle"` → `thud-low` SFX + glow Amber `$100M+` pretraining bar; on `"harvesting"` → `data-blip` SFX + animate Rose scraping packets siphoning tiny cost bar; on `"forbid"` → `error-buzz` SFX + stamp `Terms of Service Prohibited` seal; on `"defenses"` → `power-up` SFX (`durationInFrames={45}`, `volume={0.22}`) + raise Cyan/Amber API shield; on `"watermarks"` → `ping-radar` SFX + illuminate all 4 technical defense badges; on `"portable"` → `chime-positive` SFX + subtle closing pulse on intelligence-portability badge. `{ keepAtEnd: true }`.

---

## Chapter 07 — When to Distill: Builder Playbook (`07-builder-playbook`, paragraphs: 16–18)

**Goal:** Give software engineers a grounded, practical playbook: where distillation belongs on the engineering escalation ladder, which production workloads see 10×–30× ROI, and the disciplined 4-step workflow to ship a distilled model safely.

- **Paragraph 16 — The Engineering Escalation Ladder *(Full-Canvas 4-Rung Staircase Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"As a builder, should you rush to distill your own model tomorrow? Usually, no. Treat distillation as the fourth rung on an engineering ladder. Start with smart prompting and structured outputs on a frontier model to prove product value fast. Add retrieval when your task depends on fresh or private company facts. Move to standard fine tuning if you need a strict house style or custom schema. Only climb to distillation when your prompt already works reliably, your traffic volume is high, and frontier latency or token bills start hurting your margins. Distillation optimizes a proven capability. It will not rescue a vague product requirement."*
  - **Beat:** Position distillation at Rung 4 — after prompting, RAG, and fine-tuning — so builders never distill prematurely.
  - **Visuals:** Full-canvas ascending 4-rung diagonal staircase rising bottom-left to top-right directly on open backdrop:
    - Rung 1 (Cyan): `1. Smart Prompting` — *Prove product value fast*
    - Rung 2 (Cyan): `2. Retrieval (RAG)` — *Fresh & private facts*
    - Rung 3 (Amber): `3. Fine-Tuning (SFT / LoRA)` — *Strict style & schema*
    - Rung 4 (Emerald, halo): `4. Distillation` — *High volume · Latency & margin pressure*
    - Bottom-right `Caveat` margin warning in Rose: `"Distillation scales a proven prompt — it won't fix a vague spec."`
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                                               +------------------+ |
    |                                               | 4. DISTILLATION  | |
    |                                 +-------------+ High Vol / Cost  | |
    |                                 | 3. FINE-TUNE| [EMERALD HALO]   | |
    |                   +-------------+ Style/Schema+------------------+ |
    |                   | 2. RAG      |                                  |
    |     +-------------+ Fresh Facts +                                  |
    |     | 1. PROMPT   |                                                |
    |     | Prove Value +               "Never distill a vague spec!"    |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Dimmed 4-step staircase silhouette visible at start. On `"ladder"` → `pop-in` SFX + frame staircase axes; on `"prompting"` → `click-subtle` SFX + light up Rung 1; on `"retrieval"` → `click-subtle` SFX + light up Rung 2; on `"schema"` → `click-subtle` SFX + light up Rung 3; on `"margins"` → `chime-positive` SFX + ignite Rung 4 Distillation with Emerald glow; on `"vague"` → `marker-draw` SFX + write Rose `Caveat` warning note.

- **Paragraph 17 — Where Distillation Wins Big *(Spacious Trade-Off & ROI Beat — Single-Line Title Only)*:**
  - **Voiceover:** *"When the use case fits, though, the payoff is massive. Distillation shines brightest on narrow, high volume production tasks like intent classification, document extraction, code autocomplete, or SQL generation. You also unlock deployment modes a cloud API simply cannot match. A distilled seven or eight billion parameter student can run inside a private virtual network, on a developer workstation, or directly on edge hardware with zero external data leakage and predictable sub second latency. In many enterprise pipelines, swapping a flagship model for a task specific distilled student cuts inference costs by ten to thirty times while preserving ninety five percent of production quality."*
  - **Beat:** Highlight sweet-spot narrow workloads, private/edge deployment modes, and realistic cost/latency/quality numbers.
  - **Visuals:** Crisp single-line title `Where Distillation Wins Big` + open 2-column layout:
    - **Left:** Two clean clusters — `High-ROI Tasks` (`Intent Classification`, `Doc Extraction`, `Code Autocomplete`, `SQL Generation`) and `Unlocked Deployments` (`Private VPC`, `Workstation` with `<BrandLogo name="ollama" />`, `Edge / Local` with `<BrandLogo name="apple" />` & `<BrandLogo name="nvidia" />`).
    - **Right:** Three large open-canvas `StatCallout` + `AnimatedNumber` hero metrics (`10×–30×` Cost Reduction in Emerald, `< 300ms` Local Latency in Cyan, `95%+` Quality Preserved in Emerald, plus `0% External Data Egress` shield badge).
  - **Motion & `cueFrame` cues:** Left clusters fade in at start. On `"shines"` → `pop-in` SFX + brighten narrow task badges; on `"extraction"` → `tick-digital` SFX + highlight `Doc Extraction` & `SQL Generation`; on `"workstation"` → `magnetic-snap` SFX + illuminate VPC / Workstation / Edge badges; on `"leakage"` → `success-ding` SFX + lock `Zero Data Egress` shield; on `"swapping"` → `cash-chime` SFX + roll `10×–30×` cost-cut counter & `< 300ms` latency counter; on `"preserving"` → `chime-positive` SFX + fill `95%+` quality gauge ring.

- **Paragraph 18 — The Four-Step Practical Recipe *(Full-Canvas 4-Stage Engineering Pipeline Beat — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"If you decide to build one, keep the workflow disciplined and grounded in measurement. Step one: assemble a golden evaluation set of real production inputs before training anything, so you know what good actually looks like. Step two: run your strongest teacher over diverse domain prompts, capturing reasoning steps when helpful, and filter ruthlessly using schema validators, unit tests, or an independent judge model. Step three: train a compact open weights student with supervised fine tuning or LoRA, adding logit or on policy loss if you control both checkpoints. Step four: benchmark the student against the teacher on accuracy, latency, and unit cost, then promote it behind a router that still escalates tricky edge cases."*
  - **Beat:** Walk through a concrete, repeatable 4-step engineering pipeline from Golden Eval Set to Router-Backed Production Rollout.
  - **Visuals:** Full-canvas 4-stage horizontal workflow connected by `SvgLink` + `SvgPacket` flow arrows:
    - **Step 1 (Cyan):** `01 Golden Eval Set` — Real prod inputs & ground-truth rubric (`Build First!`).
    - **Step 2 (Amber):** `02 Teacher Gen + Filter` — Domain prompts + CoT + `Validators / Tests / Judge` sieve.
    - **Step 3 (Cyan):** `03 Train Compact Student` — `<BrandLogo name="pytorch" />` SFT / LoRA (+ Logit / On-Policy if open weights).
    - **Step 4 (Emerald):** `04 Benchmark & Route` — Quality/Latency/Cost scorecard + live router splitting `Routine → Student` & `Edge Cases → Teacher`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +-------------+   +-------------+   +-------------+   +--------+  |
    |  | 01 GOLDEN   |   | 02 TEACHER  |   | 03 TRAIN    |   | 04 EVAL|  |
    |  | EVAL SET    |-->| GEN+FILTER  |-->| STUDENT     |-->| & ROUTE|  |
    |  | Real Prod   |   | Schema/Test |   | SFT / LoRA  |   | Cost   |  |
    |  | Inputs First|   | + Judge     |   | (+ On-Pol)  |   | Latency|  |
    |  +-------------+   +-------------+   +-------------+   +---+----+  |
    |                                                            |       |
    |                             +------------------------------+       |
    |                             v                                      |
    |             [ 90% Routine → Student ]  [ 10% Tricky → Teacher ]    |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** All 4 stage headers visible calmly at start. On `"disciplined"` → `slide` SFX + brighten pipeline rail; on `"golden"` → `pop-in` SFX + activate Step 1 Golden Eval Set; on `"ruthlessly"` → `ping-radar` SFX + activate Step 2 validator/judge sieve; on `"compact"` → `magnetic-snap` SFX + activate Step 3 SFT/LoRA training stage; on `"benchmark"` → `scale-up` SFX + fill Step 4 accuracy/latency/cost bars; on `"escalates"` → `success-ding` SFX + animate bottom traffic router with fallback lane. `{ keepAtEnd: true }`.

---

## Chapter 08 — Recap & Sign-Off (`08-outro`, paragraphs: 19–20)

**Goal:** Distill the entire video into one unforgettable mental model ("Distillation transfers judgment, not compressed weights"), then close cleanly with the Spokio Studio outro CTA.

- **Paragraph 19 — The Core Mental Model *(Spacious Synthesis Beat — Single-Line Title Only)*:**
  - **Voiceover:** *"Here is the takeaway to keep in mind. Quantization shrinks precision and pruning removes connections, but distillation transfers judgment. Whether it happens through temperature softened logits, intermediate attention bridges, or full reasoning traces, the goal is always the same: capture the hard won intuition of a massive teacher inside a nimble student that fits your real world budget. Pair strong synthetic traces with real human data, verify everything against a golden eval set, and you get frontier caliber performance without frontier scale bills. That is the real power of AI distillation."*
  - **Beat:** Unify all three distillation mechanisms into one calm visual capstone.
  - **Visuals:** Single-line display title `Distillation Transfers Judgment` + open radial/converging diagram:
    - Left 3 glowing Cyan/Amber streams: `Temperature-Softened Logits`, `Hidden States & On-Policy`, `Reasoning Trajectories` converging via smooth `SvgLink` lines into a glowing Emerald centerpiece badge: `Frontier Intuition · Practical Scale`.
    - Subtle bottom checklist strip (`Human + Synthetic Data` · `Golden Eval Verified` · `10×–30× Lower Cost`).
  - **Motion & `cueFrame` cues:** Title & subtle converging lines fade in at start. On `"judgment"` → `chime-positive` SFX + glow centerpiece diamond; on `"softened"` → `pop-in` SFX + light up Logits stream; on `"reasoning"` → `pop-in` SFX + light up Hidden States & Reasoning streams; on `"budget"` → `magnetic-snap` SFX + launch converging packets into centerpiece; on `"verify"` → `success-ding` SFX + check off Golden Eval badge; on `"bills"` → `scale-down` SFX + highlight cost-savings callout.

- **Paragraph 20 — Spokio Studio Outro *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this breakdown made distillation click, hit like, subscribe to Spokio Studio, and drop a comment telling me which model or task you would distill first. Thanks so much for watching, and I will see you in the next one."*
  - **Beat:** Clean Spokio Studio CTA with animated engagement clicks on the left and open right-hand space for YouTube end-screen elements.
  - **Visuals:** `<OutroScene />` (`src/ui/OutroScene.tsx`) with Spokio Studio lockup + animated cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left; right half remains clean open backdrop for YouTube end-screen cards (no placeholder boxes). (`<OutroScene />` applies `{ keepAtEnd: true }` internally.)
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
