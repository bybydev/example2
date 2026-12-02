# Storyboard — KV Cache Explained

- **Target length:** ~11 minutes (10–12 min target; ~1,900 spoken words across 22 paragraphs & 8 chapters — rule of thumb: **~175 words per finished minute** including padding & 2.0s brand sting; verify with `mycli remotion doctor --storyboard`)
- **Audience:** Practical AI engineers & developers — strong visual intuition backed by clean tensor shapes, exact VRAM math, and real production serving concepts (vLLM, quantization, prompt caching).
- **Evergreen framing:** Uses `"70B-class model"` (seventy-billion-parameter architecture) and `"steep API discounts"` rather than hardcoded model versions or exact pricing percentages; zero mentions of video runtime and no teased next video.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across all 8 chapters):**
    - **Cyan (`#38BDF8`)** — Primary mechanics, parallel Prefill compute, Queries & cached Keys, baseline architecture
    - **Amber (`#F59E0B`)** — Decode sequential path, Values, HBM memory-bandwidth pressure, architectural trade-offs
    - **Emerald (`#34D399`)** — Optimizations & wins (KV cache speedup, GQA 8× drop, MLA latent compression, PagedAttention, FP8/INT8 quantization, Prefix Caching)
    - **Rose (`#FB7185`)** — Bottlenecks & ceilings (redundant quadratic compute, 320 GB VRAM wall, concurrency OOM, contiguous memory fragmentation)
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for headlines & hero numbers, `Inter` (`sans`) for labels, `JetBrains Mono` (`mono`) for tensor shapes, formulas, VRAM counters, and badges, `Caveat` (`handwritten`) for Margin callouts.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack`, global `<BackgroundMusic />` (`volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`, trimming long SFX such as `clock-tick`, `typing-loop`, `power-up`, `riser-short`, `bass-drop` with `durationInFrames` and reduced volume).

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Drafted Words | Est. Time |
| --- | --- | --- | --- | --- | --- |
| 01 — The Latency Paradox | `01-hook` | 1–2 | Opening paradox + roadmap + 2s brand sting | 179 | ~1:03 |
| 02 — The Redundant Math Problem | `02-redundant-math` | 3–5 | Autoregressive loop, quadratic waste, causal mask lock | 249 | ~1:25 |
| 03 — Inside the KV Cache | `03-inside-kv-cache` | 6–8 | Q/K/V roles, append-and-reuse step, why no Q cache | 270 | ~1:32 |
| 04 — Prefill vs. Decode | `04-prefill-vs-decode` | 9–11 | Compute-bound GEMM (TTFT) vs. bandwidth-bound GEMV (TPOT) | 278 | ~1:34 |
| 05 — The Memory Wall | `05-memory-wall` | 12–14 | 70B MHA math (2.5 MB/tok → 320 GB @ 128K) + concurrency OOM | 264 | ~1:30 |
| 06 — Shrinking the Cache in the Model | `06-model-compression` | 15–17 | Brief MQA bridge, GQA hero (320 GB → 40 GB), MLA hero | 263 | ~1:29 |
| 07 — Serving at Scale | `07-serving-at-scale` | 18–20 | PagedAttention hero, ~15s FP8/INT8 strip, Prefix Caching hero | 254 | ~1:26 |
| 08 — Recap & Outro | `08-outro` | 21–22 | 4-pillar mental model cheat sheet + Spokio Studio outro | 116 | ~0:40 |
| **Total** | **8 chapters** | **22 paras** | **Full arc** *(incl. chapter gaps & 2.0s brand sting)* | **1,873** | **~10:45** |

---

## Chapter 01 — The Latency Paradox (`01-hook`, paragraphs: 1–2, ~180 words)

**Goal:** Hook viewers with the unmistakable real-world LLM latency paradox (long initial pause → smooth streaming → sudden slowdown/OOM under long context or high concurrency), name the KV Cache as the hidden engine behind it all, and transition through the silent 2.0s Spokio Studio brand sting.

- **Paragraph 1 — The Latency Paradox *(Full-Canvas Live Chat + Telemetry Split — No `SectionTitle`)*:**
  - **Voiceover (~98 words):** *"Paste a massive codebase into a large language model and hit enter. For several agonizing seconds, nothing happens at all. Then suddenly, words begin streaming across your screen with effortless speed. Yet keep that conversation going long enough, or put fifty active users on the same server, and the entire system slows to a crawl or crashes outright. Why does the exact same neural network stall on the very first word, fly smoothly through the middle, and choke violently at scale? The answer is not the model weights. It is a hidden memory structure running behind every single token."*
  - **Beat:** Visualize a dark-mode AI chat console on the left paired with a live GPU telemetry wall on the right: waiting spinner + rising TTFT clock → smooth green token stream → red VRAM spike & concurrency stall.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +----------------------------------+  +------------------------+  |
    |  |  AI CONSOLE   [128K PROMPT]      |  |  TELEMETRY             |  |
    |  |  > Analyzing 420 files...        |  |  TTFT:  [ 4.2s  WAIT ] |  |
    |  |  [● ● ●] stalling...             |  |  STREAM: 68 tok/s  ██  |  |
    |  |  ------------------------------- |  |  USERS:  1 -> 50       |  |
    |  |  "Here is the root cause in..."  |  |  VRAM:   [██████████!] |  |
    |  |  "The service pool..."  [SLOW]   |  |  STATUS: [ OOM / CRAWL]|  |
    |  +----------------------------------+  +------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Framing console & telemetry panels visible immediately at calm opacity. On `"enter"` → `mouse-click` SFX + prompt submits & `clock-tick` (trimmed 65f, `volume={0.18}`) with amber TTFT counter climbing; on `"streaming"` → `pop-in` + `typing-loop` (trimmed 55f, `volume={0.16}`) as emerald tokens flow smoothly; on `"fifty"` → `scale-up` SFX + concurrent user chips fan out; on `"crashes"` → `thud-low` + `glitch-short` SFX + VRAM bar slams rose red (`OOM`).

- **Paragraph 2 — Meet the KV Cache *(Spacious Thesis & Roadmap Beat — Single-line Title, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~88 words):** *"That hidden structure is the KV cache. It is the reason modern chat interfaces feel responsive, and the primary reason serving large language models in production gets painfully expensive. First, we will expose the redundant math that forces caching to exist. Next, we will separate prompt ingestion from token generation, calculate why a single long prompt can outgrow the model weights themselves, and finally unpack the architectural and serving breakthroughs that keep modern inference fast, scalable, and affordable in production."*
  - **Beat:** Clean single-line display headline (`The KV Cache`) above a glowing cyan/emerald KV tensor centerpiece and a crisp 4-node horizontal roadmap strip (`01 Mechanics` → `02 Prefill/Decode` → `03 Memory Wall` → `04 Modern Fixes`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                       THE KV CACHE                                 |
    |                                                                    |
    |            +----------------------------------------+              |
    |            |   [ K_1 K_2 ... K_t ]  [ V_1 ... V_t ] |              |
    |            |      Speed Engine  <--->  VRAM Cost    |              |
    |            +----------------------------------------+              |
    |                                                                    |
    |   [1. Redundant Math] -> [2. Prefill vs Decode] ->                 |
    |   [3. 320 GB Wall]    -> [4. GQA, MLA & PagedAttention]            |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"cache"` → `chime-positive` SFX + centerpiece KV lockup illuminates; on `"expensive"` → amber cost pulse on right side of centerpiece; on `"redundant"` → `pop-in` node 1; on `"ingestion"` → `pop-in` node 2; on `"outgrow"` → `pop-in` node 3 (rose border); on `"breakthroughs"` → `success-ding` SFX + node 4 (emerald border).

- **Post-Hook Bumper — Silent Channel Brand Sting (`<BrandSting />`, 2.0s / 60 frames, no voiceover):**
  - **Visuals:** Full-bleed Spokio Studio geometric wipe + mascot & wordmark lockup (`src/ui/BrandSting.tsx`).
  - **SFX:** Built-in trimmed `whoosh-fast`, `thud-low`, `bass-drop`, and `swish`.

---

## Chapter 02 — The Redundant Math Problem (`02-redundant-math`, paragraphs: 3–5, ~245 words)

**Goal:** Show visually why naive autoregressive decoding recomputes the same prefix over and over in `O(n²)` work, and prove via the lower-triangular causal attention mask why past Key/Value vectors are mathematically frozen forever.

- **Paragraph 3 — One Token at a Time *(Full-Canvas Autoregressive Loop Diagram — No `SectionTitle`)*:**
  - **Voiceover (~82 words):** *"To see why caching matters, start with how a decoder Transformer actually writes. It does not generate a full paragraph in a single burst. Instead, it predicts one next token, appends that new token to the end of the prompt, and feeds the entire growing sequence back into the network all over again. Every word you watch appear on screen represents another complete forward pass through dozens of transformer layers, marching from the very first token all the way to the newest one."*
  - **Beat:** 4-node rectangular autoregressive feedback loop (so forward & return `SvgLink` edges never overlap) driving an animated token ribbon (`["The"]` → `["The", "KV"]` → `["The", "KV", "cache"]` → `["The", "KV", "cache", "saves"]`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   +---------------------+            +-------------------------+   |
    |   |  INPUT SEQUENCE     |  Forward   |   TRANSFORMER STACK     |   |
    |   |  [The][KV][cache]   | ---------> |   Layer 1 ... Layer N   |   |
    |   +---------------------+            +-------------------------+   |
    |             ^                                     |                |
    |             | Append                              v Next Token     |
    |   +---------------------+            +-------------------------+   |
    |   |  GROWING PROMPT     | <--------- |   LOGITS -> [ "saves" ] |   |
    |   |  +1 token each pass |   Loop     |   Softmax & Sample      |   |
    |   +---------------------+            +-------------------------+   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** All 4 loop boxes visible early at calm opacity. On `"predicts"` → `pop-in` SFX + cyan packet traverses top edge into Transformer stack; on `"appends"` → `magnetic-snap` SFX + `"saves"` chip drops onto return edge; on `"growing"` → `data-blip` SFX + input ribbon expands by one token; on `"layers"` → layered glow sweep inside Transformer box.

- **Paragraph 4 — The Quadratic Escalator *(Full-Canvas Naive Recomputation Staircase — No `SectionTitle`)*:**
  - **Voiceover (~98 words):** *"Now watch what happens inside attention without a cache. On the first pass, you compute attention projections for token one. On the second pass, you project token two, yet you also recompute token one completely from scratch. By the thousandth token, you have recalculated the opening token a thousand separate times, and every token after it nearly as often. Total compute explodes quadratically with sequence length, burning enormous GPU cycles over and over just to rediscover identical numbers you already finished calculating moments ago."*
  - **Beat:** Full-canvas stepped staircase diagram showing Step 1..Step 6 on the left (rose-red `RECOMPUTED` blocks stacking up behind one cyan `NEW` block per row) paired with a rising `O(n²)` curve & wasted-FLOPs counter on the right.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  NAIVE DECODE (NO CACHE)             |   COMPUTE COST              |
    |  Step 1: [T1]                        |          ^        / O(n^2)  |
    |  Step 2: [REDO][T2]                  |   FLOPs  |       /          |
    |  Step 3: [REDO][REDO][T3]            |          |     /            |
    |  Step 4: [REDO][REDO][REDO][T4]      |          |   /              |
    |  Step 5: [REDO][REDO][REDO][REDO][T5]|          +-------------->   |
    |          |<-- wasted work -->| new   |            Sequence Length  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"first"` → `tick-digital` SFX + Step 1 cyan block; on `"recompute"` → `error-buzz` (subtle) + rose `REDO` blocks cascade down Steps 2–5; on `"quadratically"` → `scale-up` SFX + right-hand `O(n²)` curve draws steeply upward via `SvgPathDraw`; on `"rediscover"` → `thud-low` SFX + handwritten `Caveat` callout `"99% duplicate math!"` underlines the rose triangle.

- **Paragraph 5 — Why Past Tokens Never Change *(Full-Canvas Lower-Triangular Causal Mask Matrix — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~85 words):** *"Here is the crucial structural insight that breaks that quadratic trap. Decoder models enforce a strict causal attention mask. Each token can only look backward at itself and earlier tokens, never forward into the future. Because token one can never attend to token fifty, its hidden states, keys, and values are frozen forever the exact instant it is processed. Nothing added later in the conversation can ever alter them. Recomputing them on future steps is mathematically equivalent to throwing away finished work."*
  - **Beat:** Large clean `6×6` causal attention grid centered on canvas: lower triangle glowing cyan (`ALLOWED`), upper triangle dimmed with crisp `×` lock icons (`MASKED / FUTURE`), while an animated lock badge snaps onto Row 1 & Column 1 (`FROZEN FOREVER`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                  KEYS (Attended To)                                |
    |                 T1    T2    T3    T4    T5                         |
    |     Q  T1    [  ●  ][  x  ][  x  ][  x  ][  x  ]  <-- Never sees   |
    |     U  T2    [  ●  ][  ●  ][  x  ][  x  ][  x  ]      future tokens|
    |     E  T3    [  ●  ][  ●  ][  ●  ][  x  ][  x  ]                   |
    |     R  T4    [  ●  ][  ●  ][  ●  ][  ●  ][  x  ]  +-------------+  |
    |     Y  T5    [  ●  ][  ●  ][  ●  ][  ●  ][  ●  ]  | LOCKED K, V |  |
    |                                                   | = REUSABLE! |  |
    |                                                   +-------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Grid renders at calm opacity immediately. On `"causal"` → `slide` SFX + upper-right future cells dim with subtle mask diagonal; on `"backward"` → `data-blip` SFX + leftward cyan arcs highlight lower triangle; on `"frozen"` → `magnetic-snap` SFX + emerald lock badges stamp onto past K/V columns; on `"equivalent"` → `chime-positive` SFX + callout banner brightens (`Save once. Reuse forever.`).

---

## Chapter 03 — Inside the KV Cache (`03-inside-kv-cache`, paragraphs: 6–8, ~275 words)

**Goal:** Demystify the exact tensor mechanics of Q, K, and V, animate a single cached decode step appending `(k_t, v_t)` and computing `1×T` attention, and clearly answer why Queries are never cached.

- **Paragraph 6 — Query, Key, and Value Roles *(Full-Canvas Q/K/V Projection & Attention Wiring — No `SectionTitle`)*:**
  - **Voiceover (~92 words):** *"To see exactly what gets saved, look closely at the three vectors every attention layer projects for each token: a Query, a Key, and a Value. Think of attention like searching a reference library. The Query represents the specific question the current token is asking right now. Every token's Key acts as an index label advertising what context it offers. And its Value holds the actual semantic payload retrieved once a match scores high. Attention compares the Query against every Key, then blends the Values together."*
  - **Beat:** Clean horizontal flow diagram: Token embedding `x_t` splits into three color-coded projection matrices (`W_Q` cyan, `W_K` emerald, `W_V` amber) producing `Q` ("What do I need?"), `K` ("What do I index?"), and `V` ("What payload do I carry?"), feeding into a compact `Softmax(Q · Kᵀ) · V` mixer.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                 +---> [ W_Q ] ---> ( Q ) "Current question"        |
    |                 |                     \                            |
    |   Token x_t --->+---> [ W_K ] ---> ( K ) "Index label" -->[Score]  |
    |                 |                                            |     |
    |                 +---> [ W_V ] ---> ( V ) "Content payload"->[Blend]|
    |                                                              |     |
    |                                                         Output h_t |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Three projection branches visible early. On `"question"` → `pop-in` SFX + cyan glow on `Q` branch; on `"label"` → `pop-in` SFX + emerald glow on `K` branch; on `"payload"` → `pop-in` SFX + amber glow on `V` branch; on `"blends"` → `data-blip` + `chime-positive` SFX + packets converge into `Output h_t`.

- **Paragraph 7 — Append and Reuse at Step `t` *(Full-Canvas Cached Decode Strip & Matrix Shapes — No `SectionTitle`)*:**
  - **Voiceover (~100 words):** *"Now flip the KV cache on. Whenever a token passes through a layer, we keep its Key and Value vectors sitting right inside GPU memory. On the next decode step, we project only the single brand new token into one Query, one Key, and one Value. We append that fresh Key and Value directly onto the end of our stored tensors, then multiply our lone Query row against every cached Key column and combine the cached Values. Per-step projection work collapses from the entire sequence history down to just one token, turning sluggish generation into smooth streaming."*
  - **Beat:** Full-canvas GPU cache ribbon showing frozen cached blocks `[K_1..K_{t-1}]` and `[V_1..V_{t-1}]` in glowing emerald/amber trays; a single new token `x_t` projects `q_t [1×d]`, `k_t [1×d]`, `v_t [1×d]`, snaps `k_t`/`v_t` onto the right end of the cache trays, and runs a sleek `1×t` dot-product sweep (`[1×d] · [d×t] → [1×t]`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  NEW TOKEN ONLY: [x_t] --> [q_t 1xd]   [k_t 1xd]    [v_t 1xd]      |
    |                               |            |            |          |
    |                               |            v append     v append   |
    |  GPU KV CACHE (Layer l):      |   +----------------+ +-----------+ |
    |                               |   | K_1..K_t-1 |k_t| |V_1..V_|v_t| |
    |                               |   +----------------+ +-----------+ |
    |                               v            |               |       |
    |  ATTENTION:          [q_t] · [K_cache^T] -> [1 x t scores] · [V]   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Cache trays pre-filled with `1..t-1` on screen from start. On `"flip"` → `toggle-on` SFX + cache trays light up emerald; on `"single"` → `pop-in` SFX + `x_t` projects `q_t`, `k_t`, `v_t`; on `"append"` → `magnetic-snap` SFX + `k_t` and `v_t` slide and lock onto the cache trays; on `"multiply"` → `data-blip` SFX + scanline sweeps across `[1×t]` attention scores; on `"collapses"` → `scale-down` SFX + badge flips `O(n²)` → `O(n)`.

- **Paragraph 8 — Why Not a QKV Cache? *(Full-Canvas Q vs. K/V Lifetime Comparison — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~88 words):** *"Engineers frequently ask a great follow-up question: why is this a KV cache instead of a QKV cache? Look at the lifetime of a Query. Token three's Query was used once to score earlier context and predict token four, and then its job was finished forever. Future tokens never look backward at old Queries; they only query past Keys and pull from past Values. And notice one crucial detail: every transformer layer maintains its own separate cache, so deep models carry dozens of growing caches stacked together."*
  - **Beat:** Left half shows `q_3` firing once and dissolving cleanly (`EPHEMERAL — DISCARDED AFTER STEP`); right half shows stacked multi-layer GPU shelves (`Layer 1`, `Layer 2`, ..., `Layer L`) each accumulating bright persistent `K` + `V` bars.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  WHY NO Q CACHE?               |  PERSISTENT PER-LAYER KV STACK    |
    |                                |  Layer L  [ K_1..K_t ][ V_1..V_t ]|
    |   q_3 --> predicts T4 --> [X]  |  ...                              |
    |   (Used once. Discarded.)      |  Layer 2  [ K_1..K_t ][ V_1..V_t ]|
    |                                |  Layer 1  [ K_1..K_t ][ V_1..V_t ]|
    |   Future tokens only query     |                                   |
    |   past K and read past V.      |  [ Every layer = its own cache ]  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"lifetime"` → `click-subtle` SFX + `q_3` highlights cyan; on `"finished"` → `pop-out` SFX + `q_3` fades out with crisp `DISCARDED` stamp; on `"separate"` → `slide` SFX + multi-layer cache shelves fan upward in staggered stack; on `"stacked"` → subtle amber warning glow appears around the stacked shelves, foreshadowing Chapters 04–05.

---

## Chapter 04 — Prefill vs. Decode (`04-prefill-vs-decode`, paragraphs: 9–11, ~275 words)

**Goal:** Sharply distinguish the two hardware execution regimes — **Prefill** (parallel compute-bound `GEMM` → **TTFT**) vs. **Decode** (sequential memory-bandwidth-bound `GEMV` → **TPOT**) — solving the opening latency paradox before Ch. 05 dives into VRAM capacity math.

- **Paragraph 9 — Phase One: Compute-Bound Prefill *(Full-Canvas Parallel GEMM GPU Utilization Diagram — No `SectionTitle`)*:**
  - **Voiceover (~93 words):** *"With the KV cache active, inference divides cleanly into two radically different hardware regimes. Phase one is prefill. The moment your prompt arrives, every input token is already known, so the GPU feeds the entire prompt through massive parallel matrix-matrix multiplications. Tensor cores fire near peak compute utilization as they process all prompt tokens simultaneously and populate the initial KV cache in one sweeping pass. That heavy compute burst determines your time to first token, which is exactly why long prompts pause before the first word appears."*
  - **Beat:** Full-canvas GPU hardware schematic: wide batch of prompt tokens (`[T1..T_N]`) enters parallel `GEMM` block `[N × d] × [d × d]`, lighting up a dense cyan tensor-core array to `~95%` utilization, filling the initial KV cache bar while the `TTFT` timer badge locks in.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  PHASE 1: PREFILL (ALL PROMPT TOKENS IN PARALLEL)                  |
    |                                                                    |
    |  [T1 T2 T3 ... T_N] ---> [ N x d ] x [ d x d ]  (GEMM)             |
    |                                  |                                 |
    |                        +-------------------+      +-------------+  |
    |                        | TENSOR CORES 95%  | ---> | INITIAL KV  |  |
    |                        | █████████████████ |      |   CACHE     |  |
    |                        +-------------------+      +-------------+  |
    |                                                   [ TTFT = WAIT ]  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Hardware blueprint visible early. On `"prefill"` → `power-up` (trimmed 45f, `volume={0.22}`) + prompt matrix slides into `GEMM` block; on `"utilization"` → `scale-up` SFX + tensor-core gauge climbs to `95%` cyan; on `"simultaneously"` → `data-blip` SFX + all prompt lanes fire in parallel into the initial KV cache; on `"pause"` → `pop-in` SFX + `TTFT` badge snaps into focus.

- **Paragraph 10 — Phase Two: Bandwidth-Bound Decode *(Full-Canvas HBM Pipe & Starved Tensor Cores — No `SectionTitle`)*:**
  - **Voiceover (~112 words):** *"Phase two is decode, and the hardware physics flips completely upside down. Now the model generates strictly one token per step, collapsing wide matrix-matrix math down into thin matrix-vector products with very low arithmetic intensity. For every single output token, the GPU must haul all of the model weights plus the entire growing KV cache out of high-bandwidth memory, across the memory bus, and into the compute cores just to perform a tiny burst of arithmetic. The actual math finishes in microseconds, leaving most of the chip sitting completely idle and starving for bytes from memory."*
  - **Beat:** Dramatic hardware bottleneck diagram: huge HBM memory bank on left (`Model Weights` + growing `KV Cache`) forced through a glowing amber memory-bandwidth pipe (`HBM Bus: 100% SATURATED`) feeding tiny `[1 × d]` vector math into Tensor Cores stuck at `~8%` utilization.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  PHASE 2: DECODE (ONE TOKEN AT A TIME — GEMV)                      |
    |                                                                    |
    |  +-------------------+    HBM BANDWIDTH PIPE     +--------------+  |
    |  | HBM MEMORY        |    [ 100% SATURATED ]     | TENSOR CORES |  |
    |  | [ Model Weights ] | =========================>| [█         ] |  |
    |  | [ + KV Cache    ] | ====> [1xd] tiny math ===>|   8% IDLE    |  |
    |  +-------------------+                           +--------------+  |
    |        ^ Re-read EVERY token!                    [ TPOT = SPEED ]  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"flips"` → `swish` SFX + transition from cyan GEMM to amber GEMV bottleneck schematic; on `"thin"` → matrix visually compresses into a 1-row vector `[1 × d]`; on `"haul"` → `whoosh-fast` SFX + dense stream of amber byte packets rushes through the HBM pipe; on `"starving"` → `thud-low` SFX + tensor-core meter drops to `8%` with `MEMORY-BOUND` stamp.

- **Paragraph 11 — Two Metrics, Two Bottlenecks *(Full-Canvas Split Regime Comparison — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~97 words):** *"That sharp split explains the two latency numbers every AI engineer monitors in production. Prefill is compute-bound and governs time to first token, scaling directly with how much context you feed in. Decode is memory-bandwidth-bound and governs time per output token, the smooth streaming cadence you see on screen. Notice the subtle penalty as conversations grow longer: because decode streams the entire KV cache out of memory on every step, longer histories mean hauling many more gigabytes per token, steadily dragging generation speed downward even while your compute cores still sit with massive unused headroom."*
  - **Beat:** Crisp side-by-side comparison columns (`PREFILL / TTFT` in cyan vs. `DECODE / TPOT` in amber) with a live bottom telemetry slider showing context length growing from `4K → 128K` as `Bytes Read / Token` rises and `tok/s` drifts downward.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +-----------------------------+  +-----------------------------+  |
    |  | PREFILL  (Prompt Ingestion) |  | DECODE   (Token Generation) |  |
    |  | Math:       Parallel GEMM   |  | Math:       Sequential GEMV |  |
    |  | Bottleneck: COMPUTE (FLOPs) |  | Bottleneck: HBM BANDWIDTH   |  |
    |  | Metric:     TTFT            |  | Metric:     TPOT (tok/s)    |  |
    |  +-----------------------------+  +-----------------------------+  |
    |  Context: 4K ================> 128K  |  KV Read/Step: UP | tok/s: v|
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Both regime cards appear early. On `"monitors"` → `pop-in` SFX + cyan highlight on Prefill card; on `"cadence"` → `pop-in` SFX + amber highlight on Decode card; on `"gigabytes"` → `scale-up` SFX + bottom context slider sweeps from `4K` to `128K`; on `"headroom"` → `chime-positive` SFX + handwritten `Caveat` note: `"Fast compute can't outrun slow memory reads."`

---

## Chapter 05 — The Memory Wall (`05-memory-wall`, paragraphs: 12–14, ~275 words)

**Goal:** Deliver concrete, unforgettable VRAM capacity math on a **70B-class model using standard MHA (64 KV heads)** → `2.5 MB/token` → **~320 GB at 128K context** (dwarfing the ~140 GB weights), then multiply by concurrent users to expose the hard VRAM wall that sets up Chapter 06's exact 8× GQA payoff.

- **Paragraph 12 — The Exact Per-Token Formula *(Full-Canvas Interactive Multiplier Strip — No `SectionTitle`)*:**
  - **Voiceover (~93 words):** *"Memory bandwidth is only half the crisis. The far scarier shock is raw GPU memory capacity. Let us plug real dimensions into a classic seventy-billion-parameter model using standard multi-head attention. For every single token, the GPU stores two tensors, Keys and Values, across eighty transformer layers, sixty-four attention heads, and one hundred twenty-eight dimensions per head, saved in sixteen-bit floating point at two bytes per number. Multiply those five factors together and a single token quietly consumes exactly two and a half megabytes of GPU memory."*
  - **Beat:** Full-canvas animated formula builder showing the five color-coded multiplier tiles locking into place one by one (`2 (K,V)` × `80 layers` × `64 KV heads` × `128 head_dim` × `2 bytes FP16`), resolving into a glowing amber hero badge: **`2.5 MB / token`** (with an `MHA Baseline: 64 KV Heads` tag ready to carry into Ch. 06).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  70B-CLASS MODEL  |  STANDARD MHA BASELINE (64 KV HEADS)           |
    |                                                                    |
    |  [ 2 ]  x  [ 80 ]  x  [ 64 ]  x  [ 128 ]  x  [ 2 B ]               |
    |  K & V     Layers    KV Heads    Head Dim     FP16                 |
    |                           |                                        |
    |                           v                                        |
    |              +---------------------------+                         |
    |              |   =  2.5 MB  /  TOKEN     |                         |
    |              +---------------------------+                         |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Formula frame & `70B-CLASS / MHA` header badge visible at beat start. On `"tensors"` → `tick-digital` tile `2 (K,V)`; on `"eighty"` → `tick-digital` tile `80 layers`; on `"heads"` → `tick-digital` tile `64 KV heads` (bright amber outline); on `"bytes"` → `tick-digital` tiles `128 dim` + `2 B FP16`; on `"megabytes"` → `magnetic-snap` + `pop-in` SFX + hero result `2.5 MB / token` snaps in.

- **Paragraph 13 — One Prompt Outgrows the Model *(Full-Canvas Proportional VRAM Bar Showdown — No `SectionTitle`)*:**
  - **Voiceover (~114 words):** *"Two and a half megabytes sounds modest until you stretch a modern context window out to one hundred twenty-eight thousand tokens. Multiply it out, and the KV cache for one single conversation explodes to roughly three hundred twenty gigabytes. That alone would fill four entire eighty-gigabyte datacenter GPUs for just one user. Stop and compare that number against the model itself. Stored in sixteen-bit precision, all seventy billion model weights occupy about one hundred forty gigabytes. Under standard multi-head attention, a single long prompt demands more than twice the GPU memory of the entire neural network."*
  - **Beat:** Full-canvas proportional scale showdown: a sleek cyan bar for `Model Weights (70B FP16): ~140 GB` sits beside an animated rose bar (`Single 128K KV Cache, MHA: ~320 GB`) that shoots past 140 GB, crosses 2×, and fills 4× 80 GB GPU outlines on its own!
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  SINGLE REQUEST VRAM FOOTPRINT (70B-CLASS, MHA, 128K CONTEXT)      |
    |                                                                    |
    |  Model Weights   [██████████████                ]  ~140 GB         |
    |  (Shared)                                                          |
    |                                                                    |
    |  1x KV Cache     [██████████████████████████████]  ~320 GB  (>2x!) |
    |  (128K tokens)   |<-- 4 full 80 GB GPUs just for ONE user! -->|    |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Weights bar (`~140 GB`) revealed early as visual anchor. On `"stretch"` → `riser-short` (trimmed 55f, `volume={0.20}`) as the 128K KV cache bar climbs rapidly; on `"explodes"` → `bass-drop` (trimmed 45f, `volume={0.26}`) + `~320 GB` hero counter locks in rose; on `"compare"` → dashed `140 GB` reference line extends across to spotlight the >2× overhang; on `"twice"` → `thud-low` SFX + handwritten `Caveat` callout: `"1 user > 2x model weights!"`.

- **Paragraph 14 — The Concurrency Explosion *(Full-Canvas Multi-User Batch Grid & GPU Rack Overflow — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~90 words):** *"Now add real production traffic. Serving engines rely on batching dozens of users together so the GPU amortizes the bandwidth cost of reading model weights. Those weights are shared cleanly across everyone in the batch. The KV cache is not. Every active conversation requires its own private slice of GPU memory. Multiply a massive cache across twenty or fifty concurrent sessions and total VRAM explodes into multiple terabytes, forcing servers to throttle concurrency, shrink context windows, or crash outright with out-of-memory errors."*
  - **Beat:** Split visual: left shows `1× Shared Weights (140 GB)` cleanly pinned at the base of a GPU cluster; right shows private colored KV cache blocks piling vertically for `User 1`, `User 2`, `User 10`, `User 50` until they burst straight through the `VRAM CEILING` line (`TB+ → OOM`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  SHARED ONCE                 |  PRIVATE PER CONCURRENT USER        |
    |                              |  ---- VRAM CEILING [ OOM! ] ------  |
    |                              |  [User 50 KV] [User 49 KV] ...      |
    |                              |  [User 12 KV] [User 11 KV] ...      |
    |  +------------------------+  |  [User 2 KV ] [User 3 KV ] ...      |
    |  | 70B MODEL WEIGHTS      |  |  [User 1 KV ]  x N concurrent users |
    |  | ~140 GB (Static)       |  +----------------------------------+  |
    |  +------------------------+     Batching hits the Memory Wall!     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Shared weights base visible immediately. On `"batching"` → `pop-in` SFX + first row of user KV blocks stacks cleanly; on `"private"` → `click-subtle` SFX + distinct user lock badges appear on each block; on `"terabytes"` → `scale-up` SFX + stack multiplies rapidly above the dashed ceiling; on `"crash"` → `error-buzz` + `glitch-short` SFX + red `OOM / THROTTLED` alert banner locks in.

---

## Chapter 06 — Shrinking the Cache in the Model (`06-model-compression`, paragraphs: 15–17, ~270 words)

**Goal:** De-crowded two-hero architectural chapter: brief MQA stepping stone → **GQA hero** delivering the exact `320 GB → 40 GB` (8×) payoff from Ch. 05 → **MLA hero** compressing K and V jointly into a tiny low-rank latent vector.

- **Paragraph 15 — From MHA to MQA to GQA *(Full-Canvas 3-Column Head-Sharing Evolution — No `SectionTitle`)*:**
  - **Voiceover (~97 words):** *"When the KV cache starts crushing GPU capacity, the first place researchers attack is inside the attention block itself. Standard multi-head attention assigns every single query head its own dedicated Key and Value head, duplicating memory across the entire layer. Multi-query attention pushed that idea to the extreme, forcing all query heads to share just one single Key and Value head, which slashes memory dramatically but can degrade output quality on complex reasoning tasks. Grouped-query attention finds the ideal balance, clustering query heads into small teams that share one KV head each."*
  - **Beat:** Clean 3-panel visual progression across the full canvas: `MHA` (8 Q → 8 K,V, rose `1×`), `MQA` (8 Q → 1 K,V, compact amber bridge note `Max savings, quality dip`), and `GQA` (8 Q in 2-head/group clusters → shared K,V heads, glowing emerald `Sweet Spot`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  MHA (Standard)     |  MQA (Extreme)       |  GQA (Sweet Spot)     |
    |  Q Q Q Q Q Q Q Q    |  Q Q Q Q Q Q Q Q     |  [Q Q][Q Q][Q Q][Q Q] |
    |  | | | | | | | |    |   \ \ \ || / / /     |    \|   \|   \|   \|  |
    |  K K K K K K K K    |         K            |     K    K    K    K  |
    |  V V V V V V V V    |         V            |     V    V    V    V  |
    |  [64 KV heads]      |  [1 KV head: risky]  |  [Grouped KV heads]   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** All 3 column frames visible early. On `"dedicated"` → `pop-in` SFX + MHA 1-to-1 connectors highlight rose; on `"extreme"` → `swish` SFX + MQA lines converge to 1 KV head with brief amber trade-off badge; on `"balance"` → `magnetic-snap` + `chime-positive` SFX + GQA clusters snap neatly into glowing emerald shared KV heads.

- **Paragraph 16 — The Exact 8× Payoff: 320 GB to 40 GB *(Full-Canvas Continuity Counter & Bar Collapse — No `SectionTitle`)*:**
  - **Voiceover (~104 words):** *"Watch what grouped-query attention does to the exact seventy-billion-parameter example we just measured. Keep all sixty-four query heads intact for rich reasoning, while trimming the Key and Value heads from sixty-four down to eight, so every team of eight queries shares one KV pair. That single design change cuts our cache size by an exact factor of eight. That monstrous three hundred twenty gigabyte cache at long context drops straight down to forty gigabytes, fitting easily inside a fraction of the hardware with virtually no measurable drop in accuracy."*
  - **Beat:** Direct visual callback to Chapter 05's exact formula & bar! The `64 KV Heads` tile flips cleanly to `8 KV Heads`, triggering an animated 8× collapse of the rose `320 GB` bar straight down into a compact emerald **`40 GB`** bar (fitting comfortably inside a single 80 GB GPU alongside other requests).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  70B-CLASS CONTINUITY  |  64 Q HEADS  -->  [ 8 KV HEADS (GQA) ]    |
    |                                                                    |
    |  Before (MHA, 64 KV): [██████████████████████████████]  ~320 GB    |
    |                                       |  / 8x                      |
    |                                       v                            |
    |  After  (GQA,  8 KV): [████                          ]   ~40 GB    |
    |                        (0.31 MB / token  |  Same 64 Q quality)     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Chapter 05's `~320 GB` bar starts on top for instant visual continuity. On `"trimming"` → `toggle-on` SFX + `64 → 8 KV Heads` badge flips emerald; on `"factor"` → `scale-down` SFX + animated `8×` compression bracket squeezes the bar down; on `"forty"` → `success-ding` SFX + **`~40 GB`** counter locks in emerald; on `"accuracy"` → `pop-in` SFX + `64 Q Heads Intact` checkmark pill.

- **Paragraph 17 — Multi-Head Latent Attention (MLA) *(Full-Canvas Low-Rank Bottleneck Pipeline — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~105 words):** *"Can architectures compress the KV cache even further? Frontier designs like Multi-Head Latent Attention, popularized by DeepSeek, exploit a clever linear-algebra shortcut. Instead of storing separate full-size Key and Value vectors for every head, MLA projects the token's hidden state jointly down into one tiny, shared low-rank latent vector and caches only that compact bottleneck code in VRAM. During attention, lightweight up-projection matrices reconstruct full Keys and Values on the fly, shrinking both memory capacity and decode bandwidth far beyond grouped-query attention."*
  - **Beat:** Full-canvas emerald/amber bottleneck compression pipeline (with subtle `deepseek` `<BrandChip />`): wide hidden vector `h_t` funnels through `W_DKV` into a tiny glowing emerald capsule **`c_KV` (Cached Latent)** sitting in VRAM, while during decode `W_UK` and `W_UV` expand it back out on the fly into per-head `K` and `V` (compared visually against the much wider GQA cache bar below).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  MULTI-HEAD LATENT ATTENTION (MLA)              [DeepSeek chip]    |
    |                                                                    |
    |  Hidden h_t         Compress         CACHE ONLY THIS   Reconstruct |
    |  [████████] --W_DKV-->  +--------+   +--------------+  --W_UK--> K |
    |  (Wide)                 | [c_KV] |==>| [c_1..c_t]   |  --W_UV--> V |
    |                         +--------+   | Tiny Latent! |  (On the fly)|
    |                                      +--------------+              |
    |  Cache Size:  MHA [████████████] > GQA [███] > MLA [█]             |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Pipeline structure visible early. On `"shortcut"` → `pop-in` SFX + DeepSeek brand chip & MLA badge appear; on `"projects"` → `scale-down` SFX + wide `h_t` squeezes through `W_DKV` funnel into glowing `c_KV` capsule; on `"bottleneck"` → `magnetic-snap` SFX + `c_KV` locks into the narrow VRAM cache tray; on `"reconstruct"` → `data-blip` SFX + up-projection beams rebuild `K` and `V` on the fly; on `"beyond"` → `chime-positive` SFX + bottom 3-tier bar (`MHA > GQA > MLA`) snaps to final comparison.

---

## Chapter 07 — Serving at Scale (`07-serving-at-scale`, paragraphs: 18–20, ~260 words)

**Goal:** De-crowded serving systems chapter with two full-canvas visual heroes (**PagedAttention** and **Prefix / Prompt Caching**) plus a tight, ~15-second **FP8/INT8 KV Quantization** interlude bridging them.

- **Paragraph 18 — PagedAttention & Virtual Memory Blocks *(Full-Canvas Fragmentation vs. Block Table Split — No `SectionTitle`)*:**
  - **Voiceover (~114 words):** *"Shrinking the model's cache only solves half the engineering battle. In production, naive serving engines pre-allocate one massive contiguous slab of GPU memory for every request up to the maximum context length, even when a user only types fifty words. Over half of your expensive VRAM can sit completely empty due to internal and external fragmentation. PagedAttention, pioneered by vLLM, borrows virtual memory straight from operating systems. It splits each KV cache into small fixed-size blocks placed anywhere in physical GPU memory, mapped through a lightweight block table, reclaiming almost all wasted VRAM and dramatically multiplying concurrent batch capacity."*
  - **Beat:** Full-canvas split architecture (with subtle `vllm` `<BrandChip />`): Left shows `NAIVE CONTIGUOUS VRAM` filled with wasted rose-striped empty reserved slots (`60–80% WASTED`); right shows `PAGEDATTENTION` with logical sequence blocks (`Req A`, `Req B`) cleanly mapped via pointer arrows through a `Block Table` into densely packed, non-contiguous emerald physical VRAM frames (`~96% UTILIZED`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  NAIVE CONTIGUOUS ALLOCATION     |  PAGEDATTENTION    [vLLM chip]  |
    |  Req A [███|  RESERVED EMPTY  ]  |  Req A: [B0][B1] --+            |
    |  Req B [██ |  RESERVED EMPTY  ]  |  Req B: [B0]     --+-> [Block   |
    |  [   FRAGMENTATION GAP        ]  |                         Table]  |
    |  Req C [  BLOCKED / QUEUED!   ]  |  Physical VRAM:           |     |
    |                                  |  [A0][B0][A1][C0][C1][D0] v     |
    |  VRAM Wasted: ~70%               |  Near-zero waste -> Bigger Batch|
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Both sides visible early. On `"contiguous"` → `slide` SFX + naive pre-allocated slabs appear with huge rose-hatched empty zones; on `"fragmentation"` → `error-buzz` (subtle) + `Req C` bounces off blocked gap; on `"virtual"` → `pop-in` SFX + `vLLM` chip & PagedAttention right side illuminates; on `"blocks"` → `magnetic-snap` SFX + logical blocks route through Block Table into dense physical slots; on `"multiplying"` → `success-ding` SFX + `Req C` and `Req D` snap effortlessly into reclaimed VRAM.

- **Paragraph 19 — KV Cache Quantization *(Compact ~15s Bit-Width Compression Strip — No `SectionTitle`)*:**
  - **Voiceover (~44 words):** *"On top of smarter memory paging, serving engines also quantize cached Keys and Values from sixteen-bit down to eight-bit precision. That quick drop instantly cuts both the remaining VRAM footprint and the decode memory bandwidth in half, with barely measurable impact on quality."*
  - **Beat:** Fast, punchy ~15-second horizontal bit-compression visual: `FP16 [16 bits]` cache rows compress smoothly into `FP8 / INT8 [8 bits]`, halving both the `VRAM Capacity` gauge (`40 GB → 20 GB`) and the `HBM Decode Read` meter (`2× Faster Bandwidth`) simultaneously.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |            KV QUANTIZATION: 16-BIT  --->  8-BIT                    |
    |                                                                    |
    |   FP16  [ 16-bit K ][ 16-bit V ]   =====>   FP8 / INT8 [8b K][8b V]|
    |                                                                    |
    |   VRAM Size:  [████████████] -> [██████      ]  (-50%)             |
    |   HBM Reads:  [████████████] -> [██████      ]  (-50% Bandwidth)   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"quantize"` → `toggle-on` SFX + 16-bit cells begin shrinking; on `"precision"` → `scale-down` SFX + `FP8 / INT8` emerald badges lock in; on `"half"` → `chime-positive` SFX + both VRAM and HBM bandwidth bars snap to `50%`.

- **Paragraph 20 — Prefix & Prompt Caching *(Full-Canvas Shared Prefix Tree & Instant TTFT Reuse — No `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~122 words):** *"Once KV caches live in reusable paged blocks, an even bigger unlock emerges: prefix caching, often exposed to developers as prompt caching. Think about multi-turn chat, coding agents, or system prompts packed with tool definitions and reference documents. Request after request begins with the exact same thousands of opening tokens, staying warm across back-to-back turns. Instead of repeating prefill over and over, the server hashes each block of that shared opening and links new requests directly to the already-computed KV blocks sitting in memory. Prefill compute drops near zero, time to first token plummets, and that reused compute is exactly how modern model providers offer steep API discounts on cached input tokens."*
  - **Beat:** Full-canvas prefix tree / shared block graph: a thick glowing emerald trunk of `Cached Prefix Blocks` (`[System Prompt] → [Tool Schemas] → [Repo Context]`, stamped with `HASH HIT ✓`) fans out directly into three distinct live requests (`Turn 4`, `Agent B`, `User C`), bypassing the dimmed `Prefill Compute` engine entirely while `TTFT` plunges and an emerald `API Cost Savings` badge chimes in.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  SHARED PREFIX KV BLOCKS (HASH HIT ✓)       BRANCHING REQUESTS     |
    |                                                +--> [Turn 4 query] |
    |  [System] -> [Tools] -> [Docs / Repo] ---------+--> [Agent B task] |
    |  (Computed ONCE. Reused across requests.)      +--> [User C edit ] |
    |                                                                    |
    |  Prefill Compute: [ SKIPPED ]   |   TTFT: [ 4.2s -> 0.2s ]         |
    |  Provider Cost:   [ STEEP API DISCOUNTS ON CACHED TOKENS ]         |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Prefix trunk & 3 request cards visible early. On `"prefix"` → `pop-in` SFX + emerald hash badges light up along `[System] → [Tools] → [Docs]`; on `"hashes"` → `ping-radar` SFX + hash check scans and confirms `CACHE HIT`; on `"links"` → `magnetic-snap` SFX + cyan/emerald `SvgLink` branches connect straight to all 3 requests, bypassing dimmed `Prefill`; on `"plummets"` → `scale-down` SFX + TTFT drops `4.2s → 0.2s`; on `"discounts"` → `cash-chime` SFX + `Steep API Discounts` emerald pill glows.

---

## Chapter 08 — Recap & Outro (`08-outro`, paragraphs: 21–22, ~120 words)

**Goal:** Crystallize the entire video into a clean 4-pillar engineering mental model, then close with the evergreen Spokio Studio CTA inside `<OutroScene />` with unobstructed YouTube end-screen safe zones.

- **Paragraph 21 — The Complete Mental Model *(Spacious 4-Pillar Cheat Sheet — Single-line Title)*:**
  - **Voiceover (~88 words):** *"Step back and the entire mental model clicks cleanly together. First, the KV cache trades GPU memory for speed by saving frozen past Keys and Values so decode never repeats old math. Second, prefill is compute-bound while decode is memory-bandwidth-bound. Third, architectures like GQA and MLA shrink the cache right inside the model. And finally, serving engines combine PagedAttention, quantization, and prefix caching to eliminate waste and reuse work across requests. Master the KV cache, and you understand the true physics of LLM inference."*
  - **Beat:** Clean single-line title (`The KV Cache Mental Model`) above a crisp 2×2 full-width summary grid — each quadrant color-coded to its semantic pillar (`01 Reuse K & V` cyan, `02 Prefill vs Decode` amber, `03 GQA & MLA` emerald, `04 Paged + Quant + Prefix` emerald) with ultra-scannable 4-word badges.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                    THE KV CACHE MENTAL MODEL                       |
    |                                                                    |
    |  +------------------------------+  +----------------------------+  |
    |  | 01  SAVE K & V               |  | 02  TWO REGIMES            |  |
    |  | Causal lock: O(n^2) -> O(n)  |  | Prefill=FLOPs | Decode=HBM |  |
    |  +------------------------------+  +----------------------------+  |
    |                                                                    |
    |  +------------------------------+  +----------------------------+  |
    |  | 03  MODEL COMPRESSION        |  | 04  SERVING AT SCALE       |  |
    |  | GQA (8x drop) & MLA latents  |  | Paged + 8-bit + Prefix Hit |  |
    |  +------------------------------+  +----------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** All 4 quadrant cards visible at calm opacity from start. On `"First"` → `pop-in` SFX + Quadrant 1 lights up cyan; on `"Second"` → `pop-in` SFX + Quadrant 2 lights up amber; on `"Third"` → `pop-in` SFX + Quadrant 3 lights up emerald; on `"finally"` → `pop-in` SFX + Quadrant 4 lights up emerald; on `"physics"` → `chime-positive` SFX + subtle unified glow across all 4 cards.

- **Paragraph 22 — Spokio Studio Outro *(Reusable `<OutroScene />`, `{ keepAtEnd: true }`)*:**
  - **Voiceover (~32 words):** *"If this breakdown helped you see how LLM inference really works, hit like, subscribe to Spokio Studio, and leave a comment below. Thanks for watching, and see you in the next one."*
  - **Visuals:** `<OutroScene />` (`src/ui/OutroScene.tsx`) with Spokio Studio lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left, plus 2 subtle `680×360` YouTube end-screen card safe-zone frames on the right.
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
