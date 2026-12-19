# Storyboard — Local LLMs Explained

- **Target length:** ~5.0–5.5 minutes (7 chapters, 15 short paragraphs of ≤ ~80 words each so no Chatterbox clip approaches the 40s cap, ~865 spoken words at ~175 words/min + clip/chapter padding and 2.0s brand sting)
- **Audience:** Curious developers, technical hobbyists, and AI users deciding whether and how to run an open-weights model on a laptop, Mac, or GPU PC — no ML PhD required
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (keep consistent across every chapter — "The Local Ledger" motif):**
    - **Cyan (`#38BDF8`)** — Memory ledger, baseline concepts, local boundary, KV cache
    - **Amber (`#F59E0B`)** — Quantization / compression blocks, file-size trade-offs, stored weights
    - **Emerald (`#34D399`)** — Wins, sweet spots, speed gains, checklist takeaways
    - **Rose (`#FB7185`)** — Hard ceilings, VRAM/memory overflow, "fits fast is not fits small" traps
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & captions, `JetBrains Mono` (`mono`) for code, badges, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Visual motif — "The Local Ledger":** an engineering cost-accounting blueprint. Three recurring ledger languages: amber compressed weight blocks, cyan stacked memory bars (weights + KV cache + headroom) against a ceiling line, emerald bandwidth pipe with tokens. Rose marks ceilings and traps. Diagrams sit directly on the open grid with generous negative space; boxes only where grouping adds clarity.
  - **Multi-paragraph chapters = consecutive sub-beats:** each paragraph has its own clip and beat `SceneBeat` inside the same chapter component (indexed via `clips[i]`); earlier visual state persists while later elements reveal fresh. Never pre-show future elements dimmed.
  - **Busy illustration beats** (boundary map, quantization ledger, memory stack, bandwidth pipe, MoE grid): **no `<SectionTitle>` header/eyebrow/subtitle** — let the diagram fill the full canvas with labels inside its nodes/panels.
  - **Spacious thesis / checklist / recap beats:** keep a crisp single-line title only (no redundant narration subtitle).
  - **Progressive reveal & spatial reframing:** every beat opens visually alive on its first focal subject (centered or wide), then reveals later panels, bars, rows, and callouts fresh (`opacity: 0 → 1`) on exact single-word `cueFrame()` cues while earlier elements glide/reframe. Pass `{ keepAtEnd: true }` to `sceneWindow()` on each chapter's last beat.
  - **Narration is TTS-safe and clipped short:** every voiceover paragraph is ≤ ~80 words (~25s max) to stay far below Chatterbox's hard cutoff; no em-dashes, semicolons, slashes, ALL-CAPS, math symbols, or raw filenames in the voiceover; acronyms and decimals are spoken naturally while exact values and labels appear on screen.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 2 | The 2B model that needs 8 GB: paradox (P1) + three-budget thesis (P2) — under 60s | ~101 | ~0:35 |
| 02 — Why Local | `02-why-local` | 2 | What "local" means, benefits (P3) + GGUF/runners/hybrid caveat (P4) | ~122 | ~0:42 |
| 03 — Quantization | `03-quantization` | 2 | GGUF & Q4_K_M math (P5) + Q8_0 comparison & sweet spot (P6) | ~122 | ~0:42 |
| 04 — Memory | `04-memory` | 2 | KV cache math & 32K growth (P7) + overhead/overflow/attention (P8) | ~137 | ~0:47 |
| 05 — Speed | `05-speed` | 3 | Bandwidth pipe & F16 baseline (P9) + bars/prompt flat (P10) + MoE/E2B (P11) | ~155 | ~0:53 |
| 06 — Pick | `06-pick` | 2 | Task first & memory fit (P12) + quant/measure/runner/spill (P13) | ~135 | ~0:46 |
| 07 — Outro | `07-outro` | 2 | P14: Three-budget recap. P15: Spokio Studio CTA (`OutroScene`) | ~95 | ~0:33 |
| **Total** | **7 chapters** | **15 paras** | **The Local Ledger** | **~867** | **~4:58 + padding** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 2)

**Goal:** Open with the Gemma 4 E2B paradox (2.3B effective params vs ~7.2 GB download / 8 GB memory ask), frame the core question, and land the three-budget thesis — 25–45s and **under 60s** before the brand sting.

- **Paragraph 1 — The 2B Model That Wants 8 GB *(Spacious Thesis Beat)*:**
  - **Voiceover:** *"Here is a puzzle. Gemma 4 E two B is a tiny open model with about two billion effective parameters. Yet its download is over seven gigabytes, and it wants eight gigabytes of memory just to start."*
  - **Visuals & Choreography:** Spacious thesis beat with concise single-line `SectionTitle` "Why a 2B model needs 8 GB" and transient chapter badge. **Start:** centered `Gemma 4 E2B` model chip with giant mono `2.3B` effective parameters and handwritten `Caveat` note "tiny, right?". **On `"puzzle"`:** chip glides left and a rose contradiction panel springs in on the right. **On `"download"`:** the `~7.2 GB` counter ticks up with a small amber disk-slab illustration. **On `"memory"`:** a cyan `8 GB` memory-ask slab lands beside it with a rose upward arrow. No `whoosh-*`/`swish` SFX.
  - **Motion & `cueFrame` cues:** On `"puzzle"` → `slide` SFX + contradiction panel; on `"download"` → `scale-up` SFX + `~7.2 GB` counter + disk slab; on `"memory"` → `pop-in` SFX + `8 GB` memory slab.

- **Paragraph 2 — Three Budgets On Your Hardware *(Spacious Thesis Beat)*:**
  - **Voiceover:** *"So why does a two billion parameter model need eight gigabytes? Because a local model is never just a pile of weights. It is three budgets on your own hardware. Compression sets the file size. Memory holds the weights and the growing context. And bandwidth decides how many words come out per second. Read those three budgets, and local models stop being guesswork."*
  - **Visuals & Choreography:** Continues the spacious thesis layout. **Start:** centered question "Why 8 GB?" over a compact amber stack of weight blocks with the `Gemma 4 E2B` chip. **On `"pile"`:** weight blocks fan out into a central pile, framing it as files rather than the whole story. **On `"Compression"`:** the pile reframes left into an amber `Compression` ledger column (bit-width cells). **On `"growing"`:** a cyan `Memory` column reveals fresh beside it (weights + growing context stack). **On `"bandwidth"`:** an emerald `Bandwidth` column reveals right (token pipe). **On `"guesswork"`:** the three columns settle into a calm, fully revealed ledger strip `COMPRESSION · MEMORY · BANDWIDTH` with emerald check stamp and handwritten "measured, not guessed" (chapter's last beat; final frame sits under the brand sting wipe-in; `keepAtEnd: true`). No `whoosh-*`/`swish` SFX near the end.
  - **Motion & `cueFrame` cues:** On `"pile"` → `data-blip` SFX + weight pile fan; on `"Compression"` → `slide` SFX + amber compression column; on `"growing"` → `magnetic-snap` SFX + cyan memory column; on `"bandwidth"` → `data-blip` SFX + emerald bandwidth column; on `"guesswork"` → `success-ding` SFX + calm ledger strip settle (final beat, `keepAtEnd: true`).

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — Why Local (`02-why-local`, paragraphs: 2)

**Goal:** Define what "local" means in practice (weights on your machine, inference on your chip), show the real benefits (privacy, offline, no per-token meter), then map the runner stack (Ollama / LM Studio → GGUF + llama.cpp / MLX) and flag the local-vs-cloud caveat in hybrid apps.

- **Paragraph 3 — Weights On Your Machine *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"First, what does local actually mean? It means the model weights live on your machine, and the work happens on your own chip. Nothing leaves your laptop unless you send it. That brings real benefits. Your documents stay private, the model keeps working offline, and there is no meter running for every token."*
  - **Visuals & Choreography:** Full-canvas boundary diagram on `<Stage>`'s open backdrop (no `SectionTitle`). **Start:** a large cyan-bordered "your machine" zone covering the left two-thirds, with an amber GGUF weight-slab alive inside it and a thin network line running right toward a cloud outline. **On `"weights"`:** the GGUF slab snaps inside the machine zone with a lock ring. **On `"private"`:** a cyan shield row rises under the slab ("documents stay private"). **On `"offline"`:** the network line gets a rose cut mark + `offline` toggle badge. **On `"token"`:** a small meter dial labeled `per-token meter` locks at zero / struck through while a small "no meter" note appears.
  - **Motion & `cueFrame` cues:** On `"weights"` → `magnetic-snap` SFX + GGUF slab locks in zone; on `"private"` → `power-up` SFX + privacy shield row; on `"offline"` → `toggle-off` SFX + network cut mark + offline badge; on `"token"` → `tick-digital` SFX + zeroed per-token meter.

- **Paragraph 4 — GGUF, Runners & The Hybrid Caveat *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Runners make this easy. Ollama and LM Studio wrap the same core idea, a compressed file format called G G U F running on an engine like llama C P P. And because the model is open, you can inspect it, change the settings, or swap models whenever a better one appears. One caveat: some apps now blend local and cloud models, so check which one answers your prompt."*
  - **Visuals & Choreography:** Continues the boundary diagram. **Start:** machine zone anchored left with the amber slab and a runner rail along the bottom edge. **On `"compressed"`:** the slab expands into a GGUF compression strip (16-bit cells → 4-bit blocks with scale factors) and a runner stack springs in along the bottom: `Ollama`, `LM Studio` → core engines `llama.cpp`, `MLX`. **On `"inspect"`:** compact open-model chips (settings sliders, swap-model card) slide beside the slab inside the machine zone. **On `"caveat"`:** the right cloud outline turns amber/rose with a split hybrid toggle `local ↔ cloud` and handwritten note "check which model answers". Layout stays airy: machine zone left, cloud/hybrid badge far right, runner stack bottom-left (`keepAtEnd: true`).
  - **Motion & `cueFrame` cues:** On `"compressed"` → `data-blip` SFX + GGUF cell compression + runner stack; on `"inspect"` → `click-subtle` SFX + settings/swap chips; on `"caveat"` → `glitch-short` SFX + hybrid toggle warning.

---

## Chapter 03 — Quantization (`03-quantization`, paragraphs: 2)

**Goal:** Explain quantization concretely: why raw weights are huge, how GGUF stores fewer bits per weight, why Q4_K_M is ~4.9 bits/weight rather than 4.0 (Llama 3.1 8B: F16 14.96 GiB → Q4_K_M 4.58 GiB), then compare with Q8_0 (7.95 GiB) and show the quality trade-off and sweet spot.

- **Paragraph 5 — Bits Per Weight *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Every local model starts with a format problem. At full sixteen bit precision, Llama 3.1 eight billion takes almost fifteen gigabytes. So we compress, or quantize, each weight into fewer bits inside a G G U F file. The popular four bit mixed quant is not exactly four bits. It averages about 4.9 bits per weight, which brings that same model down to 4.6 gigabytes."*
  - **Visuals & Choreography:** Full-canvas "bit-width ledger" for **Llama 3.1 8B** (no `SectionTitle`). **Start:** an amber 16-bit cell strip across the top with the baseline bar alive: `F16 · 16.0005 bpw · 14.96 GiB` and a small model label `Llama 3.1 8B`. **On `"format"`:** a cyan `GGUF` container chip snaps around the cell strip. **On `"quantize"`:** the 16-bit strip collapses into 4-bit blocks tagged `block + scale factor`, and the bar visibly contracts. **On `"popular"`:** a highlighted `Q4_K_M · 4 bit mixed` row slot drops in beneath the F16 bar. **On `"averages"`:** mono callout `Q4_K_M = 4.8944 bpw (not 4.0)` appears with the emerald bar landing at `4.58 GiB`.
  - **Motion & `cueFrame` cues:** On `"format"` → `slide` SFX + GGUF container chip; on `"quantize"` → `data-blip` SFX + 16-bit → 4-bit block collapse; on `"popular"` → `pop-in` SFX + `Q4_K_M` row slot; on `"averages"` → `tick-digital` SFX + `4.8944 bpw` callout + `4.58 GiB` bar.

- **Paragraph 6 — The Sweet Spot *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"An eight bit build lands near eight gigabytes, so the four bit file is roughly half the size again. Less precision costs some accuracy. You can measure that loss with a standard score before trusting a build. For most local chat and coding tasks, that four bit build is the sweet spot between size, quality, and speed."*
  - **Visuals & Choreography:** Continues the bit-width ledger. **Start:** anchored Q4_K_M `4.58 GiB` bar left, F16 bar above. **On `"half"`:** the middle `Q8_0 · 8.5008 bpw · 7.95 GiB` comparison bar reveals fresh (both rows readable, fresh opacity) with an emerald bracket `Q4_K_M ≈ half of Q8_0`. **On `"accuracy"`:** a small amber/rose gauge card notes `quality loss: perplexity / KLD` with mono note `measurable`. **On `"measure"`:** a mono score line `measure loss before trusting a build` ticks in beneath the gauge. **On `"quality"`:** emerald sweet-spot bracket spans the `Q4_K_M 4.58 GiB` row with handwritten `best size · quality · speed`; bars, cells, and notes sit directly on the open canvas with generous spacing (`keepAtEnd: true`).
  - **Motion & `cueFrame` cues:** On `"half"` → `scale-down` SFX + Q8_0 comparison bar + half-size bracket; on `"accuracy"` → `pop-in` SFX + quality-loss gauge; on `"measure"` → `tick-digital` SFX + score line; on `"quality"` → `chime-positive` SFX + emerald sweet-spot bracket.

---

## Chapter 04 — Memory (`04-memory`, paragraphs: 2)

**Goal:** Make the memory bill tangible: weights + KV cache + ~20% overhead against a ceiling line. Work the verified Qwen3-8B example (36 layers, 8 KV heads, fp16 → 144 KiB/token → 4.5 GiB at 32K), show the total ≈ 11 GiB with headroom, then show 128K context ballooning the cache past 18 GiB and why grouped/hybrid attention shrinks it.

- **Paragraph 7 — The KV Cache Math *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"File size is only half the memory story. To answer, the model keeps a key value cache, one pair of vectors for every token you send. Watch the math on an eight billion parameter model with thirty six layers and eight key value heads. At sixteen bit precision, each token costs about 144 kilobytes of cache. That sounds small, until the chat grows. At thirty two thousand tokens, the cache alone is 4.5 gigabytes."*
  - **Visuals & Choreography:** Full-canvas "memory ledger" stacked bar against a horizontal ceiling line (no `SectionTitle`). **Start:** left-side amber weight block alive at `4.6 GiB` with model chip `8B model · 36 layers · 8 KV heads` and a cyan `KV cache` lane starting empty; dashed ceiling line labeled `8 GB / 16 GB class memory`. **On `"vectors"`:** one token cell appears beside the cache lane showing a K/V pair (`2 × vectors · fp16`). **On `"layers"`:** the single cell multiplies into a 36-layer micro-stack and a mono price tag snaps on: `2 × 36 layers × 8 KV heads × 128 dim × 2 B = 144 KiB / token`. **On `"grows"`:** the cyan KV block grows upward to `4.5 GiB @ 32K tokens`, visibly joining the amber `4.6 GiB` weights block.
  - **Motion & `cueFrame` cues:** On `"vectors"` → `pop-in` SFX + single K/V token cell; on `"layers"` → `data-blip` SFX + 36-layer multiplier + `144 KiB / token` formula; on `"grows"` → `scale-up` SFX + cyan KV block grows to `4.5 GiB @ 32K`.

- **Paragraph 8 — Overhead, Overflow & Attention *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Add a four bit weight file, and the total passes nine gigabytes before overhead. Add twenty percent of headroom, and it is closer to eleven. Push the window to 128 thousand tokens and the cache balloons past eighteen gigabytes. That is why context length is really a memory dial, and why modern models use grouped or hybrid attention to shrink it."*
  - **Visuals & Choreography:** Continues the memory ledger. **Start:** the amber + cyan stack `weights 4.6 GiB + KV cache 4.5 GiB` anchored with mono subtotal `≈ 9 GiB` just under the ceiling. **On `"overhead"`:** a hatched `+20% headroom` cap lands on top of the stack and the total marker updates to `≈ 11 GiB`. **On `"balloons"`:** a context dial sweeps from `32K` to `128K`; the cyan cache block stretches in rose overflow past the ceiling line to `18 GiB cache` with `OVERFLOW` warning. **On `"attention"`:** two emerald pills `GQA: 8 KV heads` and `hybrid linear layers` slide beside the cache lane with a shrink arrow, showing how modern designs cut the cache bill (`keepAtEnd: true`). Keep the vertical ledger centered-left with ceiling label on the right; no pre-dimmed future blocks.
  - **Motion & `cueFrame` cues:** On `"overhead"` → `scale-up` SFX + `+20% headroom` cap + `≈ 11 GiB` total; on `"balloons"` → `riser-short` SFX + context dial to `128K` + rose overflow past ceiling; on `"attention"` → `toggle-on` SFX + GQA / hybrid-attention shrink pills.

---

## Chapter 05 — Speed (`05-speed`, paragraphs: 3)

**Goal:** Explain why generation is memory-bandwidth-bound (not compute-bound), illustrate with the verified llama.cpp Llama 3.1 8B benchmark (Q4_K_M 71.93 t/s vs Q8_0 50.93 vs F16 29.17; prompt processing nearly flat ~820–923 t/s), then extend to sparse MoE (Gemma 4 26B A4B: 25.2B stored / 3.8B active, "almost as fast as a 4B model") and "effective" param labels (Gemma 4 E2B: 2.3B effective / 5.1B stored with embeddings).

- **Paragraph 9 — The Bandwidth Pipe *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Now, speed. A model generates each token by streaming its weights through memory, so generation is limited by memory bandwidth, not raw compute. That is why compressing the weights often makes them faster. In the official llama C P P benchmark, Llama 3.1 eight billion at full sixteen bit precision generates about 29 tokens per second."*
  - **Visuals & Choreography:** Full-canvas "bandwidth pipe + benchmark board" (no `SectionTitle`). **Start:** a wide horizontal emerald pipe across the top half labeled `memory bandwidth`, with amber weight blocks streaming left-to-right and token drops falling out the right end; lower-left chart axes `Llama 3.1 8B · tokens/sec` already alive. **On `"speed"`:** the pipe animates a steady stream of blocks. **On `"bandwidth"`:** pipe width gauge and `memory bandwidth` label lock in with a subtle pulse. **On `"compressing"`:** a compression arrow shrinks the amber blocks inside the pipe (`fewer bytes read per token`). **On `"benchmark"`:** the baseline `F16` bar grows fresh to `29.17 t/s` with bpw tag `16.0`.
  - **Motion & `cueFrame` cues:** On `"speed"` → `slide` SFX + pipe flow starts; on `"bandwidth"` → `magnetic-snap` SFX + pipe gauge pulse; on `"compressing"` → `data-blip` SFX + blocks shrink in pipe; on `"benchmark"` → `tick-digital` SFX + F16 bar `29.17 t/s`.

- **Paragraph 10 — Bars & The Flat Prompt Line *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"At eight bits it reaches 51. At the four bit mixed quant it hits 72. Notice that prompt processing barely changes, because reading a long input is compute bound, while writing the answer waits on that same pipe. New architectures stretch the same idea in two directions."*
  - **Visuals & Choreography:** Continues the benchmark board + pipe. **Start:** F16 `29.17` bar anchored and pipe running. **On `"reaches"`:** `Q8_0` bar grows fresh to `50.93 t/s` (tag `8.5 bpw`) and `Q4_K_M` bar grows fresh to `71.93 t/s` (tag `4.9 bpw`), with emerald badge `≈ 2.5× F16 generation speed`. **On `"prompt"`:** three prompt-processing mini-bars slide in beneath (`923 / 865 / 822 t/s`, labeled `prompt processing ≈ flat`) with a small compute-bound note. **On `"architectures"`:** a divider wipes the lower-right quadrant and two tiles slide in fresh: (1) MoE grid `Gemma 4 26B A4B · 25.2B stored / 3.8B active · 128 experts`; (2) `Gemma 4 E2B` chip. Layout: pipe top, benchmarks lower-left, architecture tiles lower-right — generous gutters.
  - **Motion & `cueFrame` cues:** On `"reaches"` → `scale-up` SFX + Q8_0 / Q4_K_M bars + `≈ 2.5×` badge; on `"prompt"` → `data-blip` SFX + flat prompt-processing mini-bars; on `"architectures"` → `swish` SFX + MoE / E2B tiles slide in.

- **Paragraph 11 — Active Fraction vs Stored File *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Sparse expert models store every weight but activate only a fraction per token. Gemma 4 mixture of experts holds twenty five billion parameters, yet runs almost as fast as a four billion model. And labels like E two B describe compute per token, not the full file stored on disk."*
  - **Visuals & Choreography:** Continues the architecture tiles from Paragraph 10. **Start:** MoE grid tile and E2B chip anchored lower-right; pipe + benchmark chart persist left/top. **On `"fraction"`:** inside the MoE grid, only the `3.8B` worth of expert cells light emerald while the rest stay outlined amber ("stored but idle"), with emerald note `runs almost as fast as a 4B model`. **On `"disk"`:** the E2B chip splits into `2.3B effective compute/token` vs `5.1B stored incl. PLE embeddings`, with a rose note "effective ≠ file size" (`keepAtEnd: true`).
  - **Motion & `cueFrame` cues:** On `"fraction"` → `ping-radar` SFX + active expert cells light emerald; on `"disk"` → `thud-low` SFX + E2B effective-vs-stored split.

---

## Chapter 06 — Pick (`06-pick`, paragraphs: 2)

**Goal:** Turn the three budgets into a practical, evergreen checklist: start with the task (not leaderboards), fit all weights comfortably in fast memory, pick a quant (Q4_K_M) and dial context, measure real tokens/sec on your machine, choose a runner (LM Studio / Ollama / llama.cpp), and reduce size or context if the model spills into system memory.

- **Paragraph 12 — Task First, Then Fit *(Spacious Checklist Beat)*:**
  - **Voiceover:** *"So how do you choose? Start with the job, not the leaderboard. A small four billion model handles summaries, rewriting, and simple extraction on a laptop. For harder coding or reasoning, look at a larger dense model or a sparse mixture of experts model, but check that all of its weights fit comfortably in memory."*
  - **Visuals & Choreography:** Spacious single-line `SectionTitle` "How to pick a local model" above a vertical checklist ledger aligned left with generous row spacing. **Start (row 1 alive):** `01 Start with the task` with small chips `summaries · rewriting · extraction` and a side `Caveat` note "not the leaderboard". **On `"job"`:** the task chips highlight cyan. **On `"leaderboard"`:** a tiny leaderboard card gets a rose strike-through. **On `"comfortably"`:** row 2 `02 Fit all weights comfortably` springs in with a mini memory bar filled to ~60% under a ceiling line (dense or MoE).
  - **Motion & `cueFrame` cues:** On `"job"` → `pop-in` SFX + task chips highlight; on `"leaderboard"` → `pop-out` SFX + rose strike-through; on `"comfortably"` → `slide` SFX + row 2 memory-fit bar.

- **Paragraph 13 — Quant, Measure, Runner, Spill *(Spacious Checklist Beat)*:**
  - **Voiceover:** *"Next, pick a quant, usually the four bit mixed build, then dial context length to what the task actually needs. Always measure tokens per second on your machine, with your own prompt. Finally, choose a runner. LM Studio is friendly for desktop chat, Ollama is great for a local server and quick tests, and llama C P P gives you direct control. If the model spills out of fast memory into system memory, reduce size or context until it fits."*
  - **Visuals & Choreography:** Continues the checklist ledger (rows 01–02 anchored top). **Start:** rows 01–02 visible, row 03 slot ready above the clean lower canvas. **On `"quant"`:** row 3 `03 Pick a quant + dial context` with amber `Q4_K_M` chip and cyan context slider. **On `"measure"`:** a speedometer mini-gauge sweeps inside row 3 with mono readout `t/s on your prompt`. **On `"runner"`:** row 4 `04 Choose a runner` with three compact chips `LM Studio (desktop)` · `Ollama (server)` · `llama.cpp (control)`. **On `"spills"`:** row 5 turns rose `05 If it spills → reduce size or context` with a mini memory bar overflowing the ceiling line and a down-arrow fix. Final rows stay calm and fully revealed (`keepAtEnd: true`).
  - **Motion & `cueFrame` cues:** On `"quant"` → `data-blip` SFX + row 3 quant chip + context slider; on `"measure"` → `tick-digital` SFX + gauge sweep; on `"runner"` → `magnetic-snap` SFX + row 4 runner chips; on `"spills"` → `error-buzz` SFX + rose overflow row 5.

---

## Chapter 07 — Outro (`07-outro`, paragraphs: 2)

**Goal:** Close with two separate paragraphs: Paragraph 14 is a dedicated three-budget recap beat (no OutroScene yet); Paragraph 15 is the Spokio Studio CTA rendered by reusable `<OutroScene clip={clips[1]} />`, keeping the right-hand YouTube end-screen card zone unobstructed.

- **Paragraph 14 — Three Budgets Recap *(Spacious Recap Ledger Beat)*:**
  - **Voiceover:** *"Let us recap the three budgets. Compression, usually a four bit quant, sets the file size. Memory has to hold the weights, the growing key value cache, and about twenty percent of headroom. And bandwidth decides how fast those tokens arrive, with smaller weights and sparse models reading less per step. Know those numbers, and you can size a local model for your own machine with confidence."*
  - **Visuals & Choreography:** Spacious recap ledger with concise single-line `SectionTitle` "The three budgets, one more time". **Start:** three thin horizontal ledger rules alive as empty tracks across the canvas (no pre-dimmed content containers), title prompt `recap` handwritten accent. **On `"Compression"`:** amber row 1 fills fresh: bit-block glyph + `file size ≈ 4.9 bits/weight (Q4_K_M)`. **On `"headroom"`:** cyan row 2 fills: mini stacked bar `weights + KV cache + ~20% headroom` against a ceiling line. **On `"arrive"`:** emerald row 3 fills: tokens flowing through a pipe `tokens/sec ∝ bandwidth ÷ active bytes read` + small note `smaller weights, sparse active params`. **On `"confidence"`:** an emerald ledger stamp `FITS` lands at the right end with handwritten "size it for your machine" — calm, fully revealed hold (`keepAtEnd: true`), no `whoosh-*`/`swish` SFX.
  - **Motion & `cueFrame` cues:** On `"recap"` → `slide` SFX + ledger rules + handwritten note; on `"Compression"` → `data-blip` SFX + amber row 1; on `"headroom"` → `pop-in` SFX + cyan row 2 stacked bar; on `"arrive"` → `data-blip` SFX + emerald row 3 pipe; on `"confidence"` → `chime-positive` SFX + `FITS` ledger stamp.

- **Paragraph 15 — Spokio Studio Outro *(CTA Beat — Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this helped you understand local models, hit like, subscribe to Spokio Studio, and leave a comment below. Thanks for watching, and see you in the next one."*
  - **Visuals & Choreography:** Dedicated CTA beat using `<OutroScene clip={clips[1]} />` (`src/ui/OutroScene.tsx`) on a spacious `<Stage>`. Start with the Spokio Studio lockup + animated cursor on the left; **on `"like"`** Like button ripples; **on `"subscribe"`** button flips to `Subscribed` with ringing bell; **on `"comment"`** comment toast pops; **on `"next"`** handwritten sign-off brightens. Right third stays clean open space for YouTube end-screen cards (no placeholder boxes).
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
