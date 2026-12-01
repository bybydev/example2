# Storyboard — AI Quantization Explained

- **Target length:** ~10–12 minutes (~1,800 words across 30 paragraphs and 8 chapters; calibration rule: `words / 170 * 60 + paragraphs * 0.7s + (chapters - 1) * 0.6s + 2.0s brand sting` ≈ `11m 00s`; verify with `mycli remotion doctor --storyboard`)
- **Audience:** AI builders, software engineers, and technical practitioners who want intuitive math paired with real VRAM, memory-bandwidth, and production format mechanics.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` | Surface cards: `#1C2842` | Elevated surface: `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Baseline precision (`FP32` / `FP16` / `BF16`), core math mechanics, data flow, local/standard paths
    - **Amber (`#F59E0B`)** — Memory pressure, trade-offs, quantization error, calibration, hardware bandwidth bottlenecks
    - **Emerald (`#34D399`)** — Quantization wins (`4×` size/speed), smart fixes (group scales, AWQ, `Q4_K_M`, `FP8`), optimal sweet spots
    - **Rose (`#FB7185`)** — VRAM OOM ceilings, catastrophic outliers, `Q2_K` quality collapse, KV-cache memory spikes
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & labels, `JetBrains Mono` (`mono`) for bit registers, VRAM math, filenames, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - Every chapter uses bespoke, topic-driven SVG diagrams (bit-register strips, number-line snap animations, GPU silicon memory-highway schematics, bell-curve outlier collapses, tensor block slicers, Pareto quality curves) rather than repetitive card grids.
  - `<Stage>` uses its default **transient chapter badge** (`0px` layout cost, fades out after `~2.5s`).
  - **Busy illustration beats** omit `<SectionTitle>` completely so the diagram owns the full `1760×972px` live canvas.
  - **Spacious thesis / roadmap / cheat-sheet beats** keep a crisp single-line title only (no redundant subtitle).
  - Primary visual containers appear early in a calm state and activate highlights, packets, and counters on exact `cueFrame()` triggers; the final beat of every chapter uses `{ keepAtEnd: true }`.

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1–2)

**Goal:** Open with the concrete VRAM impossibility paradox (shrinking a 140 GB 70B model to ~35 GB on a single workstation with near-zero quality loss), frame the central mystery, and preview the four-part roadmap before the automatic silent 2.0-second Spokio Studio brand sting.

- **Paragraph 1 — The Impossible Shrink *(Full-Canvas Visual Paradox — No `SectionTitle`)*:**
  - **Voiceover:** *"A seventy billion parameter language model normally demands around one hundred forty gigabytes of memory, enough to require multiple expensive datacenter GPUs. Yet with a single technique called quantization, engineers compress that exact same model down to roughly thirty five gigabytes so it runs smoothly on a single workstation, while keeping nearly ninety nine percent of its original intelligence."*
  - **Beat:** Contrast a towering `140 GB` FP16 weight monolith crushing a datacenter rack against a hydraulic precision compression into a compact `35 GB` 4-bit cube slotting effortlessly onto a single local workstation while an intelligence gauge holds at `99%`.
  - **Visuals:** Full-canvas bespoke SVG transformation scene: left monolith (`70B · FP16 · 140 GB` with `2× H100` cost tag in rose/amber) → central animated compression press (`QUANTIZE · 16-bit → 4-bit`) → right sleek cube (`70B · 4-bit · 35 GB` on a single workstation/Mac/GPU silhouette in emerald) + live circular accuracy dial holding at `99%` with handwritten `Caveat` note *"4× smaller, barely a scratch!"*.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +-------------------+                      +-------------------+  |
    |  |  70B MODEL (FP16) |     [QUANTIZE]       |  70B MODEL (4-bit)|  |
    |  |  ███████████████  |    16b ====> 4b      |      ███████      |  |
    |  |  ███████████████  |   >>>>>>>>>>>>>>>    |      35 GB        |  |
    |  |      140 GB       |                      |   1 Workstation   |  |
    |  |   [2x H100 GPU]   |                      +-------------------+  |
    |  +-------------------+                              |              |
    |                                             +-------------------+  |
    |                                             |  Quality: ( 99% ) |  |
    |                                             +-------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"seventy"` → `thud-low` SFX + reveal towering `140 GB` monolith & GPU cost chip; on `"quantization"` → `whoosh-fast` SFX + fire compression press beam; on `"thirty"` → `scale-down` SFX + morph monolith into sleek `35 GB` emerald cube; on `"intelligence"` → `chime-positive` (trimmed `45f`, `vol 0.25`) + sweep quality dial to `99%` + handwritten callout.

- **Paragraph 2 — The Question & Roadmap *(Spacious Thesis Beat — Single-Line Title)*:**
  - **Voiceover:** *"Usually, throwing away seventy five percent of the bits in your data destroys it completely. So why can modern neural networks survive such aggressive rounding, and how do you pick the right format without silently wrecking accuracy? Let us break down the memory wall, the bit math, the outlier problem, and the practical formats that power local and cloud inference today."*
  - **Beat:** Pose the core paradox ("throw away 75% of bits → still works?") and light up a clean 4-node horizontal journey rail previewing the episode's architecture.
  - **Visuals:** Crisp single-line `SectionTitle` (`"How AI Quantization Actually Works"`) + central 16-bit register visually shedding 12 bits into a 4-bit core (`-75% bits`), above a 4-station connected SVG roadmap rail (`1. Memory Wall` in rose → `2. Bit Math` in cyan → `3. Outliers` in amber → `4. Real Formats` in emerald). `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"destroys"` → `glitch-short` SFX + shed 12 bits off top bit-bar; on `"memory"` → `pop-in` SFX + light Station 1; on `"math"` → `pop-in` SFX + light Station 2; on `"outlier"` → `pop-in` SFX + light Station 3; on `"formats"` → `success-ding` SFX + light Station 4.

- **Post-Hook Bumper — Silent Channel Brand Sting (`<BrandSting />`, 2.0s / 60 frames, no voiceover):**
  - **Visuals:** Automatically mounted by `src/Video.tsx` immediately after `01-hook`. Full-bleed Spokio Studio geometric wipe + mascot & wordmark lockup (`src/ui/BrandSting.tsx`).
  - **SFX:** Built-in trimmed `whoosh-fast`, `thud-low`, `bass-drop`, and `swish` (`sound="bass"`, `volume={0.32}`).

---

## Chapter 02 — The Memory Wall (`02-memory-wall`, paragraphs: 3–6)

**Goal:** Show why VRAM capacity and memory bandwidth — not raw GPU math speed — are the true bottlenecks in LLM inference, making quantization both a size win and a speed win.

- **Paragraph 3 — Inside the 140 GB Footprint *(Full-Canvas Weight Blueprint — No `SectionTitle`)*:**
  - **Voiceover:** *"To see why quantization matters, start with what a trained model actually is. A seventy billion parameter model is essentially seventy billion decimal numbers stored inside giant matrices. At standard sixteen bit precision, each parameter takes two bytes of memory, which puts the weights alone at one hundred forty gigabytes before you even type a single prompt."*
  - **Beat:** Reveal a 70B LLM as stacked weight matrices (`W_q, W_k, W_v, W_mlp`) feeding a live VRAM tank calculator (`70B × 2 bytes = 140 GB`) that overflows standard `24 GB` and `80 GB` GPU bars.
  - **Visuals:** Left: 3D-style stacked SVG matrix slabs filled with live monospace decimals (`0.142`, `-0.831`, `0.029`). Right: live VRAM meter equation (`70,000,000,000 × 2 Bytes = 140 GB`) stacked against horizontal GPU capacity benchmarks (`RTX 4090 · 24 GB`, `H100 · 80 GB`) flashing red `OOM` barriers.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +------------------------+     +-------------------------------+  |
    |  |  LLM WEIGHT MATRICES   |     |  VRAM FOOTPRINT (FP16)        |  |
    |  |  [ 0.14  -0.83   0.02] |     |  70B params x 2 bytes = 140GB |  |
    |  |  [-0.41   0.67  -0.19] | --> |                               |  |
    |  |  [ 0.92   0.05  -0.55] |     |  RTX 4090 (24 GB)  [█]  OOM!  |  |
    |  |    70,000,000,000 #s   |     |  H100     (80 GB)  [███] OOM! |  |
    |  +------------------------+     |  Model   (140 GB)  [███████]  |  |
    |                                 +-------------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"matrices"` → `slide` SFX + fan out weight matrix slabs; on `"two"` → `tick-digital` SFX + highlight `2 bytes / param`; on `"forty"` → `thud-low` SFX + surge VRAM bar to `140 GB` and flash `OOM` badges on `24 GB` and `80 GB` GPUs.

- **Paragraph 4 — The Hidden Bottleneck: Memory Bandwidth *(Full-Canvas GPU Silicon Schematic — No `SectionTitle`)*:**
  - **Voiceover:** *"Even if you buy enough hardware to hold all those weights, you immediately slam into a second wall: memory bandwidth. Modern GPUs have astonishing compute power for multiplying numbers, yet during text generation, most of those math cores sit idle. They spend almost all their time waiting for weights to travel from memory into the compute unit."*
  - **Beat:** Expose the GPU silicon reality — massive glowing Tensor Core factory starved by a narrow, congested VRAM memory bus.
  - **Visuals:** Full-canvas bespoke GPU die diagram (`nvidia` brand chip subtly tucked in corner): Left block = `VRAM / HBM` reservoir packed with weights; Center = narrow glowing `Memory Bus` pipe clogged with moving packets (`SvgPacket`); Right block = massive `Tensor Cores` grid showing `Utilization: 8% (WAITING FOR DATA)` pulsing amber/rose.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +----------------+       MEMORY BUS        +-------------------+  |
    |  |                |     (BOTTLENECK!)       |   TENSOR CORES    |  |
    |  |   VRAM / HBM   | ===> [pkt] [pkt] ===>   |  [][][][][][][][] |  |
    |  |   140 GB       |      narrow pipe        |  [][][][][][][][] |  |
    |  |   Weights      |                         |  Util: 8% (IDLE)  |  |
    |  +----------------+                         +-------------------+  |
    |                     ^ waiting for bytes ^                          |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"bandwidth"` → `whoosh-fast` SFX + highlight narrow central memory pipe; on `"multiplying"` → `power-up` (trimmed `35f`, `vol 0.22`) + light up Tensor Core grid; on `"idle"` → `power-down` (trimmed `35f`, `vol 0.25`) + dim 92% of cores to amber `IDLE`; on `"waiting"` → `data-blip` SFX + slow congested packets crawling across bus.

- **Paragraph 5 — One Token Costs the Whole Model *(Full-Canvas Decode Loop & Bandwidth Math — No `SectionTitle`)*:**
  - **Voiceover:** *"Here is the catch with autoregressive generation. To predict every single next token, the GPU must stream every single model weight across that memory bus from start to finish. On a chip with one terabyte per second of bandwidth, reading one hundred forty gigabytes caps you near seven tokens per second, while a thirty five gigabyte four bit model immediately jumps close to twenty eight."*
  - **Beat:** Animate one-word-at-a-time token generation triggering a full sweep of the entire weight array, then compute the exact ceiling speed formula live (`Bandwidth ÷ Model Size`).
  - **Visuals:** Top strip: prompt box generating `"The" → "future" → "runs" → "local"` where every new word flashes a full left-to-right scan across the weight slab. Bottom split comparison: Left formula card in amber (`1,000 GB/s ÷ 140 GB ≈ 7 tok/s`), Right formula card in emerald (`1,000 GB/s ÷ 35 GB ≈ 28 tok/s · 4× FASTER`).
  - **Motion & `cueFrame` cues:** On `"autoregressive"` → `pop-in` SFX + reveal token output strip; on `"stream"` → `swish` SFX + sweep full weight-read wave across bus; on `"seven"` → `thud-low` SFX + stamp `~7 tok/s` ceiling in amber; on `"twenty"` → `scale-up` SFX + surge right meter to `~28 tok/s` (`4×`) in emerald.

- **Paragraph 6 — The Double Win *(Full-Canvas Live Streaming Race — No `SectionTitle`)*:**
  - **Voiceover:** *"That is why quantization is not just a storage trick for squeezing models onto smaller laptops. By cutting each weight from sixteen bits down to four, you transfer four times fewer bytes per token. You fit bigger models on cheaper hardware, and you unlock a dramatic speed boost at the exact same time."*
  - **Beat:** Visual side-by-side live streaming race comparing `FP16` vs `4-bit` token output speed, VRAM footprint, and hardware cost.
  - **Visuals:** Split dual-terminal race: Top terminal (`FP16 · 140 GB · 2× H100`) trickles words slowly at `~7 tok/s`; Bottom terminal (`4-bit · 35 GB · Single GPU`) streams words rapidly at `~28 tok/s`, with two synced `StatCallout` badges (`4× Less VRAM`, `~3–4× Faster Decode`) popping in emerald. `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"laptops"` → `slide` SFX + frame both streaming terminals; on `"transfer"` → `typing-loop` (trimmed `55f`, `vol 0.16`) + launch live side-by-side token race; on `"cheaper"` → `cash-chime` (trimmed `45f`, `vol 0.25`) + badge `1 GPU` savings; on `"boost"` → `success-ding` SFX + lock in `4×` emerald speed multiplier.

---

## Chapter 03 — Bit-Level Mechanics (`03-bit-mechanics`, paragraphs: 7–12)

**Goal:** Demystify what actually happens to the bits — floating-point anatomy (`FP32` / `FP16` / `BF16`), snapping to `INT8` / `INT4` integer grids, symmetric scale factors, asymmetric zero-points, and why over-parameterized neural nets tolerate small rounding noise.

- **Paragraph 7 — Anatomy of Floating-Point Bits *(Full-Canvas Bit-Register Dissection — No `SectionTitle`)*:**
  - **Voiceover:** *"So what are we actually throwing away when we quantize a number? Inside a computer, a standard thirty two bit float splits into three pieces: one sign bit, eight exponent bits that control how huge or tiny the number can be, and twenty three mantissa bits that control fine decimal precision. Sixteen bit formats shrink those fields, with bfloat sixteen keeping the wide exponent range while trimming the mantissa."*
  - **Beat:** Dissect 32-bit float into color-coded bit cells (`Sign` rose, `Exponent` amber, `Mantissa` cyan) and visually morph down to `FP16` and `BF16`.
  - **Visuals:** Three aligned horizontal SVG bit-register rows with crisp individual bit tiles:
    - `FP32` (`1` Sign | `8` Exponent | `23` Mantissa)
    - `FP16` (`1` Sign | `5` Exponent | `10` Mantissa) — small range badge
    - `BF16` (`1` Sign | `8` Exponent | `7` Mantissa) — wide range badge + handwritten note *"Same range as FP32!"*
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  FP32  [S][EEEEEEEE][MMMMMMMMMMMMMMMMMMMMMMM]   32 bits (4 bytes)  |
    |         1     8               23                                   |
    |           (Range)         (Precision)                              |
    |                                                                    |
    |  FP16  [S][EEEEE][MMMMMMMMMM]                   16 bits (2 bytes)  |
    |         1    5        10                                           |
    |                                                                    |
    |  BF16  [S][EEEEEEEE][MMMMMMM]                   16 bits (2 bytes)  |
    |         1     8         7    <-- wide range, fewer decimals        |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"sign"` → `pop-in` SFX + light up Sign bit; on `"huge"` → `click-subtle` SFX + expand Range bracket over 8 exponent bits; on `"precision"` → `click-subtle` SFX + expand Precision bracket over 23 mantissa bits; on `"bfloat"` → `slide` SFX + drop in `FP16` and `BF16` strips comparing their exponent widths.

- **Paragraph 8 — From Floats to Integer Grids *(Full-Canvas Number-Line Snap — No `SectionTitle`)*:**
  - **Voiceover:** *"Training needs that huge floating point range to track tiny gradient updates smoothly. Inference is different. Once weights are frozen, we can replace complex floating point representations with simple integers. An eight bit integer gives you two hundred fifty six discrete steps, while a four bit integer leaves you with just sixteen buckets to represent every weight."*
  - **Beat:** Contrast a smooth continuous float ruler against `INT8` (256 fine ticks) and `INT4` (just 16 chunky pegs), animating continuous decimal weights snapping onto integer pegs.
  - **Visuals:** Full-canvas horizontal ruler stack: Top continuous glowing cyan wave (`FP16 · 65,536 values`) → Middle fine ruler (`INT8 · 256 steps`) → Bottom sparse pegboard (`INT4 · 16 steps: -8 ... +7`). Animated weight dots fall from the continuous curve and magnet-snap onto the nearest `INT4` peg.
  - **Motion & `cueFrame` cues:** On `"frozen"` → `toggle-on` (trimmed `35f`, `vol 0.25`) + lock top float ruler; on `"integers"` → `slide` SFX + reveal integer pegboards below; on `"fifty"` → `tick-digital` SFX + populate `INT8` 256-tick density; on `"sixteen"` → `magnetic-snap` SFX + snap floating dots onto the 16 `INT4` pegs.

- **Paragraph 9 — Symmetric Quantization & Scale *(Full-Canvas Live Formula & Mapping — No `SectionTitle`)*:**
  - **Voiceover:** *"How do you map real decimal weights onto just sixteen integers? The cleanest approach is symmetric quantization. Take the largest absolute weight in your tensor, say two point zero, and divide it by the maximum integer value, seven. That gives you a single scale factor. Divide every weight by that scale, round to the nearest whole number, and your decimals become tiny four bit integers."*
  - **Beat:** Walk through a crystal-clear, concrete worked example of symmetric (absmax) quantization on screen without clutter.
  - **Visuals:** Full-canvas dual-track mapping diagram: Top float number line `[-2.0 ... 0 ... +2.0]` with sample weight `w = 0.88` highlighted; Center glowing formula pill `scale = max(|w|) / 7 = 2.0 / 7 ≈ 0.286` and `q = round(0.88 / 0.286) = 3`; Bottom `INT4` ruler `[-7 ... 0 ... +7]` with peg `+3` lighting up in emerald!
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  FLOAT WEIGHTS    -2.0           0.0      [0.88]          +2.0     |
    |                    |--------------|---------|--------------|       |
    |                                             |                      |
    |              scale = 2.0 / 7 = 0.286        v  q = round(w / s)    |
    |                                             |                      |
    |  INT4 GRID         -7             0        [+3]            +7      |
    |                    o--o--o--o--o--o--o--o--o--●--o--o--o--o--o     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"symmetric"` → `pop-in` SFX + reveal mirrored top/bottom number lines; on `"largest"` → `marker-draw` SFX + circle `-2.0` and `+2.0` endpoints; on `"factor"` → `magnetic-snap` SFX + calculate `s = 0.286` pill; on `"round"` → `data-blip` SFX + drop `0.88` vertically onto integer peg `+3`.

- **Paragraph 10 — Dequantization & Rounding Error *(Full-Canvas Round-Trip Recovery — No `SectionTitle`)*:**
  - **Voiceover:** *"When the model later runs a calculation, it reverses the process by multiplying that stored integer by the same scale factor. Three times zero point two eight six brings us back to zero point eight six instead of the original zero point eight eight. That tiny gap is called quantization error, the unavoidable price of rounding continuous values onto a coarse grid."*
  - **Beat:** Reverse the arrow upward (`q × s → ŵ`) and zoom in on the tiny residual gap (`0.88` vs `0.86`, `ε = -0.02`) as a glowing amber error bracket.
  - **Visuals:** Continuation of the number-line canvas: upward return arrow from `q = +3` multiplying `3 × 0.286 = 0.858`; side magnifying lens SVG zooming in on the millimeter gap between true weight `0.880` (cyan dot) and reconstructed weight `0.858` (amber dot) labeled `Quantization Error (ε = -0.022)`.
  - **Motion & `cueFrame` cues:** On `"reverses"` → `swish` SFX + animate upward dequantization arrow `3 × 0.286`; on `"original"` → `pop-in` SFX + open magnifying lens comparing `0.880` vs `0.858`; on `"error"` → `click-subtle` SFX + highlight amber delta bracket `ε = -0.022`.

- **Paragraph 11 — Asymmetric Quantization & Zero-Point *(Full-Canvas Skewed Distribution Shift — No `SectionTitle`)*:**
  - **Voiceover:** *"Symmetric mapping works great when weights are centered neatly around zero. But intermediate activations are often heavily skewed, sitting mostly on the positive side. If you force a symmetric grid onto positive only numbers, half of your integer buckets sit completely wasted. Asymmetric quantization fixes this by adding a zero point offset, shifting the grid so every single bucket covers active data."*
  - **Beat:** Show a positive-skewed activation curve `[0.0, +4.0]` wasting all negative buckets (`-8` to `-1`) in cross-hatched rose, then smoothly sliding a **Zero-Point (`z`)** lever to reclaim all 16 buckets in emerald!
  - **Visuals:** Top curve: skewed post-ReLU/SiLU distribution sitting purely on `[0, +4]`. Middle: `Symmetric` grid with left half hatched red (`50% WASTED BITS`). On cue, grid slides right via an animated `Zero-Point (z)` anchor badge (`q = round(x/s) + z`), doubling effective resolution across `[0, +4]` in emerald.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  SKEWED ACTIVATIONS (0.0 to +4.0)             ___---___            |
    |  -------------------------------------------|/         \---        |
    |                                             0.0           +4.0     |
    |  Symmetric:   [//// WASTED -8..-1 ////][ 0 .. +7 ]  (only 8 bins!) |
    |                                                                    |
    |  Asymmetric:                            [ 0 ......... 15 ] (+z)    |
    |               +Zero-Point shift ------> ALL 16 BINS USED (2x res!) |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"skewed"` → `slide` SFX + draw positive-only activation hill; on `"wasted"` → `error-buzz` SFX + shade unused negative buckets in rose hatch; on `"offset"` → `magnetic-snap` SFX + slide Zero-Point (`z`) lever across; on `"active"` → `success-ding` SFX + illuminate all 16 bins tightly under the curve in emerald.

- **Paragraph 12 — Why Neural Networks Survive Rounding *(Full-Canvas Noise Resilience Visualization — No `SectionTitle`)*:**
  - **Voiceover:** *"So why does this tiny rounding noise not break the entire model? Large neural networks are massively over parameterized, and their weights cluster tightly in smooth bell curves around zero. Because individual rounding errors average out across thousands of multiplied weights in every layer, the overall direction of the computation stays remarkably intact."*
  - **Beat:** Show thousands of weights forming a smooth Gaussian bell curve, each jittering slightly with +/- rounding errors that cancel out in a dot-product sum so the output vector arrow barely budges!
  - **Visuals:** Left: glowing bell-curve histogram of real LLM layer weights centered tightly at `0.0` with alternating `+ε` / `-ε` tiny micro-arrows canceling out. Right: 2D vector compass comparing `FP16 Output Vector` (cyan arrow) and `4-bit Output Vector` (emerald arrow) nearly overlapping (`cosine similarity: 0.996`). `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"bell"` → `whoosh-soft` (trimmed `45f`, `vol 0.25`) + draw smooth Gaussian weight curve; on `"average"` → `tick-digital` SFX + animate `+ε` and `-ε` errors canceling in pairs; on `"intact"` → `chime-positive` (trimmed `45f`, `vol 0.25`) + lock overlapping vectors with `0.996` cosine similarity badge.

---

## Chapter 04 — Outliers & Modern Precision Tricks (`04-outliers-and-methods`, paragraphs: 13–18)

**Goal:** Explain the #1 enemy of quantization — extreme outliers — and illustrate the four landmark engineering breakthroughs that conquered them: **Group-wise quantization**, **SmoothQuant**, **GPTQ**, and **AWQ**.

- **Paragraph 13 — The Outlier Catastrophe *(Full-Canvas Range-Stretch Collapse — No `SectionTitle`)*:**
  - **Voiceover:** *"There is just one massive problem that ruins naive quantization: outliers. Imagine ninety nine percent of your weights sit gently between minus one and plus one, except for a single rogue value sitting out at twenty four. To avoid clipping that lone outlier, the scale factor stretches wildly, squashing all your normal weights into just two buckets and destroying output quality."*
  - **Beat:** Dramatically show a healthy 16-bucket bell curve get wrecked by a single towering outlier spike at `+24.0`, crushing the entire bell curve into buckets `0` and `1`!
  - **Visuals:** Full-canvas animated number-line drama: starts clean (`[-1.2, +1.2]` spread nicely across all 16 cyan buckets). Suddenly a glowing rose spike shoots up at `+24.0`! The integer ruler stretches brutally to reach `24.0`, collapsing the entire normal bell curve into a crushed sliver inside buckets `0` and `1` while sample model output garbles (`"The capital of France is the the the..."`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |       ___                                                          |
    |      /   \  99% normal weights (-1..+1)               |  OUTLIER   |
    |  ---/     \-------------------------------------------|  (+24.0!)  |
    |     [0][1]  [2]  [3]  [4]  [5]  [6]  [7]              [+7]         |
    |     ^^^^^^                                                         |
    |     ALL NORMAL WEIGHTS CRUSHED INTO 2 BUCKETS!  -> Garbage Output  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"outliers"` → `thud-low` SFX + shoot rose outlier spike at `+24.0`; on `"stretches"` → `tape-stop` (trimmed `35f`, `vol 0.28`) + yank the integer ruler wide right; on `"squashing"` → `scale-down` SFX + compress normal bell curve into buckets `0` and `1`; on `"destroying"` → `glitch-short` SFX + corrupt preview output text box in rose.

- **Paragraph 14 — Group-Wise (Block-Wise) Quantization *(Full-Canvas Tensor Slicer — No `SectionTitle`)*:**
  - **Voiceover:** *"The first major breakthrough is surprisingly simple: stop sharing one scale across an entire giant matrix. Instead, slice weights into tiny blocks of thirty two, sixty four, or one hundred twenty eight values, giving each group its own private scale factor. If an outlier shows up, its damage stays trapped inside one tiny block while every other block keeps crisp precision."*
  - **Beat:** Visually slice a monolithic matrix into rows (per-channel) and then into neat 64/128-element micro-blocks, containing the single red outlier tile inside one isolated block while the rest glow emerald!
  - **Visuals:** Full-canvas isometric/2D matrix grid progression: `Per-Tensor (1 scale)` (entire grid tinted rose by 1 outlier) → slices horizontally into `Per-Channel` → slices into `Group-Wise (g = 128)` blocks where ONLY one tiny cell turns amber and the remaining 99% snap bright emerald. Bottom metadata chip: `Overhead: 16-bit scale ÷ 128 weights = +0.125 bits/weight`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  PER-TENSOR (1 scale)    -->    GROUP-WISE (group = 128 weights)   |
    |  +------------------+           +------+------+------+------+      |
    |  |  ALL CORRUPTED   |           | [s1] | [s2] | [s3] | [s4] |      |
    |  |    BY 1 SPIKE    |   SLICE   +------+------+------+------+      |
    |  |         *        |   ====>   | [s5] |  *!  | [s7] | [s8] |      |
    |  |     (ROSE)       |           +------+------+------+------+      |
    |  +------------------+           | [s9] | [s10]| [s11]| [s12]|      |
    |                                 +------+------+------+------+      |
    |  Extra memory overhead: just +0.125 bits per weight!               |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"sharing"` → `pop-in` SFX + show contaminated single-scale tensor; on `"slice"` → `swish` SFX + animate clean laser grid cuts into blocks of 32/64/128; on `"trapped"` → `magnetic-snap` SFX + isolate outlier in one amber block; on `"crisp"` → `success-ding` SFX + illuminate all healthy blocks emerald + show `+0.125 bits` chip.

- **Paragraph 15 — Weights vs Live Activations *(Full-Canvas Split Terrain Comparison — No `SectionTitle`)*:**
  - **Voiceover:** *"Block scaling works wonders for static weights, which are smooth and fixed before deployment. Activations are much trickier. As text flows through a large model, certain feature channels erupt into massive vertical spikes that can be a hundred times larger than neighboring values, making straightforward eight bit activation quantization painfully inaccurate."*
  - **Beat:** Contrast a calm rolling terrain of static weights (`W`) against a jagged skyline of live activations (`X`) with tall crimson outlier skyscrapers along specific feature channels.
  - **Visuals:** Split 2.5D SVG bar-terrain comparison: Left card = `Weights (W)` showing smooth, low rolling hills in cyan (`Static · Easy to quantize`); Right card = `Activations (X)` showing flat valleys punctured by 3 towering `100×` skyscraper columns in rose (`Dynamic · Outlier Channels`).
  - **Motion & `cueFrame` cues:** On `"smooth"` → `slide` SFX + draw calm rolling cyan weight hills; on `"trickier"` → `whoosh-fast` SFX + reveal right-side activation matrix; on `"erupt"` → `thud-low` SFX + shoot 3 huge `100×` crimson activation spikes upward; on `"inaccurate"` → `error-buzz` SFX + flash warning badge on `INT8` activation bar.

- **Paragraph 16 — SmoothQuant: Shifting the Burden *(Full-Canvas Mathematical Balance Animation — No `SectionTitle`)*:**
  - **Voiceover:** *"SmoothQuant solves this with a clever algebraic trade. Since matrix multiplication gives the exact same result if you divide an activation channel by a factor and multiply the matching weight channel by that same factor, SmoothQuant migrates the outlier difficulty from activations into weights. Both matrices become smooth enough for fast eight bit integer math."*
  - **Beat:** Animate the algebraic identity `Y = (X · diag(s)⁻¹) · (diag(s) · W)` visually: towering activation skyscrapers sink down as smooth weight hills rise slightly to meet in the middle — both turning emerald!
  - **Visuals:** Center transformation diagram: `X` (tall rose spikes) × `W` (flat cyan plains) → animated balancing fulcrum (`÷ s` on `X`, `× s` on `W`) → `X̂` (calm emerald hills) × `Ŵ` (gentle emerald hills) = `Exact Same Y` (`INT8 × INT8` badge!).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   BEFORE:  X (Spiky 100x)        x        W (Flat)                 |
    |            __|__|____                     ~~~~~~~~                 |
    |                  |  divide by s   multiply by s  |                 |
    |                  v     (SmoothQuant Trade)       v                 |
    |   AFTER:   X̂ (Smooth)            x        Ŵ (Slightly taller)      |
    |            ~~^~~^~~~~                     ~~^~~^~~                 |
    |                   ===>  EXACT SAME OUTPUT Y (INT8 Ready!)          |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"algebraic"` → `pop-in` SFX + display `X · W = (X / s) · (s · W)` equation; on `"migrates"` → `scale-down` SFX + smoothly lower activation spikes while nudging weight channels up; on `"smooth"` → `chime-positive` (trimmed `45f`, `vol 0.25`) + tint both matrices emerald with `INT8 Ready` badge.

- **Paragraph 17 — GPTQ: Compensating Errors on the Fly *(Full-Canvas Sequential Domino Repair — No `SectionTitle`)*:**
  - **Voiceover:** *"When pushing all the way down to four bit weights, researchers developed even smarter algorithms. GPTQ quantizes a weight matrix column by column using a small calibration dataset. Whenever rounding one weight introduces a tiny error, GPTQ uses curvature information to nudge the remaining unquantized weights in that row, canceling out the mistake at the layer output."*
  - **Beat:** Visualize a row of weights being quantized left-to-right; each rounding error triggers an immediate corrective ripple into the remaining right-hand weights so the layer output stays dead-on target!
  - **Visuals:** Horizontal row of 6 weight tiles (`w₁` to `w₆`): `w₁` snaps to 4-bit (amber error `-0.04` pops above it) → curved emerald compensation arcs (`Hessian update`) leap forward to slightly tweak `w₂, w₃, w₄` → output balance scale on right stays perfectly level (`ΔOutput ≈ 0.000`).
  - **Motion & `cueFrame` cues:** On `"calibration"` → `slide` SFX + reveal weight row & calibration data feed; on `"error"` → `tick-digital` SFX + snap `w₁` to 4-bit showing `-0.04` error blip; on `"nudge"` → `data-blip` SFX + fire curved Hessian update arcs to remaining weights; on `"canceling"` → `success-ding` SFX + lock output balance beam level at `Δ ≈ 0`.

- **Paragraph 18 — AWQ: Protecting the VIP Weights *(Full-Canvas Salient Channel Radar — No `SectionTitle`)*:**
  - **Voiceover:** *"Activation Aware Weight Quantization, or AWQ, takes an even more intuitive angle. It notices that roughly one percent of weights matter far more than the rest because they multiply the largest activation channels. Instead of keeping those weights in clunky mixed precision formats, AWQ simply scales those vital channels up before rounding so they preserve high fidelity inside pure four bit hardware."*
  - **Beat:** Scan activation magnitudes with a radar sweep, spotlight the golden `1% VIP` weight channels, scale them up before quantization to shrink relative rounding error, and run cleanly on uniform `INT4` kernels.
  - **Visuals:** Weight matrix grid with a vertical radar scan (`ping-radar`) sweeping across columns driven by live activation bars underneath. Top `1%` columns ignite in bright emerald/amber (`VIP Channels · ×s`), zooming slightly taller before snapping cleanly into a uniform `Pure INT4` hardware chip (no messy mixed-precision branches). `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"notices"` → `ping-radar` (trimmed `45f`, `vol 0.22`) + sweep activation magnitude scanner across columns; on `"percent"` → `pop-in` SFX + spotlight top `1%` VIP columns; on `"scales"` → `scale-up` SFX + boost VIP channels before rounding; on `"pure"` → `magnetic-snap` SFX + lock uniform `INT4` kernel block cleanly.

---

## Chapter 05 — PTQ, QAT & The KV Cache (`05-ptq-qat-kv-cache`, paragraphs: 19–22)

**Goal:** Clarify *when* quantization happens (Post-Training Quantization vs Quantization-Aware Training) and spotlight the silent long-context memory killer: the **KV Cache**.

- **Paragraph 19 — Post-Training Quantization (PTQ) *(Full-Canvas Fast-Track Pipeline — No `SectionTitle`)*:**
  - **Voiceover:** *"Notice that SmoothQuant, GPTQ, and AWQ all share one huge advantage: they are post training quantization methods. You start with an already trained model, feed through a few hundred sample sentences to calibrate your scales, and export a compressed model in minutes. For eight bit and most four bit models, post training quantization gets you almost everything you need."*
  - **Beat:** Draw the top highway of a 2-track pipeline: `Pretrained FP16 Model` → `Calibration (~128 samples)` → `Quantized Model` with a crisp `Minutes · Low Compute` stopwatch badge.
  - **Visuals:** Upper half of a full-canvas dual-pipeline diagram (lower half dimmed/teased for QAT in P20): `NodeBox` pipeline with glowing `SvgPacket` flow (`FP16 Weights` → `Calibration Pass` → `4-bit / 8-bit Artifact`), tagged with `PTQ`, `~10–30 min`, `No Retraining` in cyan/emerald.
  - **Motion & `cueFrame` cues:** On `"advantage"` → `slide` SFX + light up top PTQ pipeline track; on `"calibrate"` → `data-blip` SFX + stream sample tokens through calibration node; on `"minutes"` → `success-ding` SFX + stamp `Fast · No Retraining` emerald badge on output artifact.

- **Paragraph 20 — Quantization-Aware Training (QAT) *(Full-Canvas Training Loop with Fake-Quant — No `SectionTitle`)*:**
  - **Voiceover:** *"Sometimes, though, rounding after the fact is not enough, especially below four bits or on strict reasoning benchmarks. That is where quantization aware training comes in. During training or fine tuning, engineers insert simulated rounding operations directly into the forward pass so the model feels the quantization noise and adjusts its weights to work around it."*
  - **Beat:** Activate the bottom QAT closed 4-node polygon loop showing simulated rounding (`FakeQuant`) inside the forward pass and `Straight-Through Estimator (STE)` passing gradients cleanly backward!
  - **Visuals:** Bottom track activates in amber/emerald as a clean 4-node rectangular feedback loop (`FP Weights` → `FakeQuant Round` → `Loss` → `STE Gradient Update` → back to `FP Weights`), ensuring zero overlapping arrows. Comparison pill: `PTQ: Fast & Cheap` vs `QAT: Higher Cost, Best Ultra-Low-Bit Quality`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  PTQ:  [FP16 Model] --> [Calibrate ~128 samples] --> [4-bit Ready] |
    |  ----------------------------------------------------------------  |
    |  QAT:  +--------------+    Forward     +------------------------+  |
    |        |  FP Weights  | -------------> |  FakeQuant (Round Sim) |  |
    |        +--------------+                +------------------------+  |
    |               ^                                    |               |
    |               |  STE Gradient                      v               |
    |        +--------------+    Backward    +------------------------+  |
    |        | Update W     | <------------- |  Loss (Feels Noise!)   |  |
    |        +--------------+                +------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"below"` → `pop-in` SFX + illuminate bottom QAT loop; on `"simulated"` → `toggle-on` (trimmed `35f`, `vol 0.25`) + pulse `FakeQuant` node in amber; on `"adjusts"` → `data-blip` SFX + fire `STE Gradient` packet around return edge into `FP Weights` turning loop emerald.

- **Paragraph 21 — The Hidden Memory Thief: KV Cache *(Full-Canvas Growing Context Bar — No `SectionTitle`)*:**
  - **Voiceover:** *"Even after you quantize every model weight down to four bits, one silent memory consumer can still crash your GPU: the key value cache. To avoid recomputing attention for earlier words, models store key and value vectors for every token in the conversation. Stretch the context window to thirty two or one hundred twenty eight thousand tokens, and that cache explodes."*
  - **Beat:** Show a VRAM bar where `4-bit Weights` look compact and calm (`35 GB`), while a rising `KV Cache` ribbon expands across `4K → 32K → 128K` context length until it smashes through the GPU VRAM ceiling!
  - **Visuals:** Horizontal stacked VRAM bar with live animated context slider (`4K` → `32K` → `128K tokens` + `Multi-User Batch`): fixed emerald `Weights` segment on left, rapidly expanding rose `KV Cache (FP16)` segment on right slamming into the `VRAM Ceiling` wall with warning sparks.
  - **Motion & `cueFrame` cues:** On `"silent"` → `slide` SFX + show calm 4-bit weights bar inside GPU memory box; on `"attention"` → `pop-in` SFX + append `KV Cache` block next to weights; on `"explodes"` → `riser-short` (trimmed `45f`, `vol 0.22`) + expand context slider to `128K` until KV bar slams red `OOM` ceiling with `thud-low` SFX.

- **Paragraph 22 — Quantizing the KV Cache *(Full-Canvas Compression Relief — No `SectionTitle`)*:**
  - **Voiceover:** *"Fortunately, you can quantize the key value cache too. Compressing cached keys and values from sixteen bit floats down to eight bit or even four bit cuts that growing context footprint in half or better, with minimal accuracy loss. In production serving, pairing quantized weights with a quantized cache unlocks far longer conversations and much higher user concurrency."*
  - **Beat:** Flip a `KV Quant: FP8 / INT8` switch that compresses the bloated rose KV bar by `2×`–`4×` into a crisp emerald bar, opening wide headroom for `4×` more concurrent user slots!
  - **Visuals:** Same VRAM bar from P21, now toggling `KV Cache: FP16 → FP8 / INT4`. The rose bar smoothly shrinks to half/quarter width in emerald, revealing `Free VRAM Headroom` that populates with parallel user session chips (`User 1`, `User 2`, `User 3`, `User 4`). `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"Compressing"` → `toggle-on` (trimmed `35f`, `vol 0.25`) + flip `KV Quant` switch; on `"half"` → `scale-down` SFX + shrink KV bar cleanly into emerald; on `"concurrency"` → `pop-in` SFX + slot concurrent user chips into newly freed VRAM headroom.

---

## Chapter 06 — Real-World Formats & Decision Guide (`06-practical-formats`, paragraphs: 23–27)

**Goal:** Translate theory into everyday engineering choices — decoding GGUF `Q4_K_M` filenames, reading the quality-vs-size Pareto curve, contrasting local `W4A16` vs datacenter `FP8`, evaluating quantized models properly, and landing on a clear cheat sheet.

- **Paragraph 23 — Decoding GGUF & K-Quants *(Full-Canvas Filename Anatomy — No `SectionTitle`)*:**
  - **Voiceover:** *"Now let us translate all of this into the cryptic filenames you actually see on Hugging Face or in Ollama. Take a popular local file labeled Q four K M in the GGUF format. The four means four bit base weights, the K stands for K quants that use smart nested super blocks, and the M means medium, automatically keeping sensitive attention layers at higher six bit precision."*
  - **Beat:** Explode a giant monospace filename (`Llama-3-70B-Q4_K_M.gguf`) with animated callout brackets decoding `Q4`, `K`, `M`, and `.gguf` alongside `huggingface` and `ollama` brand chips.
  - **Visuals:** Full-canvas hero filename decoder centered horizontally with `BrandChip` badges (`huggingface`, `ollama`, `meta`, `qwen`). Four color-coded callout cards unfold below exact substring highlights: `Q4` (4-bit bulk MLP weights), `K` (K-quant nested super-blocks), `M` (Medium mix: sensitive attention/output layers bumped to 6-bit!), `.gguf` (Self-contained CPU/GPU single-file format).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  [Hugging Face]  [Ollama]                                          |
    |                                                                    |
    |            Llama-3-70B - [ Q4 ] _ [ K ] _ [ M ] . [ gguf ]         |
    |                             |       |       |        |             |
    |    +------------+   +-------+----+  |   +---+------+ |  +--------+ |
    |    | 4-bit base |   | Nested     |  |   | Medium:  | |  | Single | |
    |    | bulk layers|   | SuperBlocks|  |   | 6-bit on | |  | local  | |
    |    +------------+   +------------+      | key attn |    | file   | |
    |                                         +----------+    +--------+ |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"cryptic"` → `slide` SFX + display hero filename + `huggingface`/`ollama` chips; on `"base"` → `pop-in` SFX + bracket `Q4`; on `"nested"` → `pop-in` SFX + bracket `K`; on `"sensitive"` → `chime-positive` (trimmed `45f`, `vol 0.25`) + bracket `M` showing 6-bit boost on attention layers.

- **Paragraph 24 — The Quality vs Size Curve *(Full-Canvas Pareto Knee Chart — No `SectionTitle`)*:**
  - **Voiceover:** *"Plot real model quality against file size and a clear knee appears in the curve. Dropping down to two bit formats falls straight off a cliff, causing repetition and broken logic. Four bit K medium sits right on the sweet spot, delivering roughly ninety eight to ninety nine percent of full quality at a quarter of the size, while six bit and eight bit offer near lossless polish."*
  - **Beat:** Draw a crisp custom SVG Pareto curve plotting `Q2_K` (rose cliff), `Q4_K_M` (glowing emerald knee), `Q5_K_M` / `Q6_K` (cyan plateau), and `Q8_0` / `FP16` (diminishing returns).
  - **Visuals:** Clean full-canvas SVG XY curve: X-axis = `Model Size (GB)` (`18 GB` → `140 GB`), Y-axis = `Quality Retention (%)`. Animated `SvgPathDraw` draws the steep climb from `Q2_K` (`~78%`, rose warning) up to the sharp knee at `Q4_K_M` (`~98.5%`, glowing emerald halo + handwritten *"Sweet Spot!"*), flattening across `Q5_K_M` / `Q6_K` (`~99.5%`) and `Q8_0` / `FP16` (`100%`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  Quality                                                           |
    |  100% |             (Q4_K_M) *----*------*----------------* FP16   |
    |   95% |             /  SWEET    Q5_K_M  Q6_K            Q8_0       |
    |   85% |            /   SPOT!                                       |
    |   75% |      (Q2_K)*  <-- Brain-damage cliff!                      |
    |       +----------------------------------------------------> Size  |
    |              20GB     38GB   48GB   58GB                 140GB     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"knee"` → `whoosh-soft` (trimmed `40f`, `vol 0.25`) + draw chart axes & curve; on `"cliff"` → `error-buzz` SFX + pulse `Q2_K` point in rose; on `"sweet"` → `success-ding` SFX + ignite glowing emerald halo around `Q4_K_M` + handwritten annotation; on `"lossless"` → `click-subtle` SFX + highlight `Q6_K` and `Q8_0` plateau.

- **Paragraph 25 — Local Weight-Only vs Datacenter FP8 *(Full-Canvas Architecture Split — No `SectionTitle`)*:**
  - **Voiceover:** *"Hardware also dictates which format wins. On a single GPU or laptop serving one user, decoding is memory bound, so storing four bit weights and unpacking them to sixteen bit during math gives huge speedups. On datacenter servers handling dozens of users at once, compute becomes the bottleneck again, which is why modern NVIDIA GPUs accelerate native eight bit floating point for both weights and activations."*
  - **Beat:** Split full canvas into two real-world hardware regimes: Left = `W4A16` (Memory-Bound Local / Small Batch) vs Right = `W8A8 / FP8` (Compute-Bound High-Batch Datacenter on `nvidia` Hopper/Blackwell Tensor Cores).
  - **Visuals:** Two sleek side-by-side hardware architecture panels:
    - Left (`W4A16 · Local / Small Batch`, cyan/emerald): `4-bit Weights` → `Fast Unpack` → `FP16 Math` (`Wins when Memory-Bound`).
    - Right (`W8A8 / FP8 · High-Batch Server`, amber/emerald + `nvidia` logo): `FP8 Weights` + `FP8 Activations` → `Native FP8 Tensor Core` (`2× Native FLOPS when Compute-Bound`).
  - **Motion & `cueFrame` cues:** On `"single"` → `slide` SFX + illuminate left `W4A16` unpack flow; on `"dozens"` → `slide` SFX + illuminate right high-batch server panel; on `"native"` → `power-up` (trimmed `35f`, `vol 0.22`) + fire native `FP8 Tensor Core` engine with `nvidia` chip.

- **Paragraph 26 — How to Test a Quantized Model *(Full-Canvas Evaluation Trap — No `SectionTitle`)*:**
  - **Voiceover:** *"One crucial engineering habit: never judge a quantized model by perplexity scores alone. A model can post nearly identical text prediction scores while quietly slipping on strict JSON formatting, tricky coding bugs, or multi step math. Always validate a quantized checkpoint against a small suite of your real production prompts before shipping it."*
  - **Beat:** Show the "Perplexity Illusion" — a comforting green `Perplexity +0.08` gauge on the left juxtaposed against a subtle red `JSON Syntax Fail` / `Math Step Drift` check on the right, reinforcing real evals.
  - **Visuals:** Split audit dashboard: Left shows `Perplexity Delta: +0.08 (Looks Fine ✓)` in amber; Right shows a 3-row real-task eval harness (`Strict JSON Output`, `Code Refactor Test`, `Multi-Step Reasoning`) checking pass/fail states (`CheckRow` style) so engineers test what actually matters.
  - **Motion & `cueFrame` cues:** On `"perplexity"` → `pop-in` SFX + show calm perplexity gauge; on `"slipping"` → `glitch-short` SFX + flag subtle failure in `JSON` & `Code` test rows; on `"validate"` → `success-ding` SFX + turn production eval checklist green.

- **Paragraph 27 — The Practical Cheat Sheet *(Spacious Decision Matrix Beat — Single-Line Title)*:**
  - **Voiceover:** *"So here is the simple cheat sheet you can use tomorrow. For local laptops and single GPUs, start with GGUF Q four K medium, or step up to five or six bit if you have spare memory. For high traffic cloud APIs on modern GPUs, reach for native eight bit float or AWQ, and turn on eight bit key value cache whenever long contexts start crowding your memory."*
  - **Beat:** Clean, scannable 4-lane decision table mapping real deployment scenarios directly to the winning format.
  - **Visuals:** Crisp single-line `SectionTitle` (`"Which Quantization Format Should You Pick?"`) + 4 clean horizontal decision rows with `Pill` badges:
    1. `Local Laptop / Single GPU (Default)` → **`GGUF Q4_K_M`** (`Best size/quality knee`)
    2. `Local Max Fidelity (Extra VRAM)` → **`GGUF Q5_K_M` / `Q6_K`** (`Near-lossless`)
    3. `High-Traffic Cloud API (H100 / B200)` → **`FP8 (W8A8)` or `AWQ`** (`Max throughput`)
    4. `Long Context / High Concurrency` → **`+ FP8 / INT8 KV Cache`** (`2× context headroom`)
  - `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"laptops"` → `pop-in` SFX + activate Row 1 (`Q4_K_M`); on `"spare"` → `pop-in` SFX + activate Row 2 (`Q5_K_M / Q6_K`); on `"cloud"` → `pop-in` SFX + activate Row 3 (`FP8 / AWQ`); on `"crowding"` → `success-ding` SFX + activate Row 4 (`KV Cache`).

---

## Chapter 07 — Recap (`07-recap`, paragraphs: 28–29)

**Goal:** Crystallize the entire video into three durable engineering mental models and bring the opening 140 GB → 35 GB hook full circle.

- **Paragraph 28 — Three Mental Models to Keep *(Spacious Synthesis Beat — Single-Line Title)*:**
  - **Voiceover:** *"Pulling it all together, three mental models explain almost all of AI quantization. First, text generation is throttled by memory bandwidth, so smaller weights make models both lighter and faster. Second, outliers are the true enemy, and techniques like block scaling, SmoothQuant, and AWQ exist specifically to tame them. Third, match your format to your hardware and always test on real tasks."*
  - **Beat:** Lock in the 3 core takeaways as glowing numbered pillars with compact icon graphics.
  - **Visuals:** Crisp single-line `SectionTitle` (`"Three Mental Models of Quantization"`) + 3 tall balanced takeaway pillars (Cyan / Amber / Emerald):
    - `01 · Memory Bandwidth Wins` (bus icon + `4× Size & Speed`)
    - `02 · Tame the Outliers` (bell-curve + block-grid icon)
    - `03 · Match Hardware & Eval` (chip + checkmark icon)
  - **Motion & `cueFrame` cues:** On `"First"` → `pop-in` SFX + activate Pillar 01; on `"Second"` → `pop-in` SFX + activate Pillar 02; on `"Third"` → `chime-positive` (trimmed `45f`, `vol 0.25`) + activate Pillar 03.

- **Paragraph 29 — Closing the Loop *(Full-Canvas Transformation Payoff — No `SectionTitle`)*:**
  - **Voiceover:** *"Once you see how scale factors, block groups, and smart precision mixing work under the hood, quantization stops feeling like risky magic. It is the engineering bridge turning massive datacenter research models into fast, affordable intelligence that anyone can run right on their own machine."*
  - **Beat:** Callback to Chapter 01's monolith — now cleanly transformed from an opaque black box into a transparent, glowing quantized engine powering both cloud servers and personal laptops smoothly.
  - **Visuals:** Full-canvas visual callback: the translucent `35 GB` emerald cube from the Hook now reveals its glowing internal K-quant blocks, scale badges, and fast token stream flowing cleanly into both a workstation and a cloud API node, with handwritten `Caveat` note *"Not magic — just smart math."* `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"hood"` → `whoosh-soft` (trimmed `40f`, `vol 0.25`) + open translucent X-ray view of quantized cube; on `"bridge"` → `magnetic-snap` SFX + connect glowing flow lines to workstation & server; on `"machine"` → `chime-positive` (trimmed `45f`, `vol 0.25`) + write handwritten closing annotation.

---

## Chapter 08 — Outro (`08-outro`, paragraphs: 30)

**Goal:** Close with the reusable Spokio Studio CTA (`like`, `subscribe`, `comment`, `next`) while keeping YouTube's right-hand `680×360` end-screen card safe zones unobstructed.

- **Paragraph 30 — Spokio Studio Outro *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this helped clarify how quantization works, hit like, subscribe to Spokio Studio, and drop a comment below with the quantized models you run. Thanks for watching, and see you in the next one."*
  - **Visuals:** `<OutroScene />` (`src/ui/OutroScene.tsx`) with Spokio Studio mascot & wordmark lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left, plus 2 subtle `680×360` end-screen card safe-zone frames on the right. `{ keepAtEnd: true }`.
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
