# Storyboard — AI Agent Harness Explained

- **Target length:** **~11–12 minutes** (~1,920 spoken words across 25 paragraphs in 8 chapters; calibration formula: `words / 180 * 60 + paragraphs * 0.7s + (chapters - 1) * 0.6s`, verified with `mycli remotion doctor --storyboard`)
- **Audience:** Software engineers & AI builders — architectural depth with concrete system patterns, light pseudo-code/schemas, and coding-agent harnesses (Claude Code, Cursor, Codex) as tangible anchors while keeping principles general.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards (used selectively): `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across all 8 chapters):**
    - **Cyan (`#38BDF8`)** — Core harness runtime, clean control/data flow, active model/tool execution
    - **Amber (`#F59E0B`)** — Context pressure, trade-offs, cache risks, approval gates, over-scaffolding drag
    - **Emerald (`#34D399`)** — Grounded verification, cache hits, isolation wins, clean handoffs, thin-harness gains
    - **Rose (`#FB7185`)** — Raw failures, context rot, doom loops, blast-radius danger, heuristic ceilings
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for hero titles & thumbnails, `Inter` (`sans`) for body & labels, `JetBrains Mono` (`mono`) for schemas, token counts, and terminal traces, `Caveat` (`handwritten`) for organic margin annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`), with long SFX (`typing-loop`, `clock-tick`, `power-up`, `power-down`, `bass-drop`, `riser-short`, `tape-stop`) always trimmed via `durationInFrames` and lowered `volume`.
- **Motion-design & anti-slide-deck rules:**
  - Bespoke SVG illustrations, open-canvas timelines, loop polygons, prefix tapes, feedback curves, containment shields, and tree diagrams laid directly on `<Stage>` with generous negative space (cards used only where grouping adds clarity).
  - `<Stage>` defaults to transient chapter badges (`0px` layout cost, fades out after `~2.5s`) — no permanent header bars or legend strips.
  - **Full-Canvas Busy Illustration Beats** omit `<SectionTitle>` completely so the diagram owns the full `1760×972` live area; **Spacious Thesis / Blueprint Beats** use a single crisp title with no redundant narration subtitle.
  - Framing elements reveal early near beat start (no empty-screen waits); animations and SFX anchor on unique, single, unhyphenated spoken words via `cueFrame()`; every chapter's final beat passes `{ keepAtEnd: true }` to `sceneWindow()` (except the `<BrandSting />` wipe beat in `01-hook`, which exits cleanly to the dark backdrop).

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — The Harness Difference | `01-hook` | 1–3 | Same model, massive gap + thesis + BrandSting | ~175 | ~1:02 |
| 02 — The Core Loop & Tool Runtime | `02-agent-loop-tools` | 4–7 | 4-stage loop, tool schemas, error shaping, runtime guards | ~325 | ~1:52 |
| 03 — Context & State Management | `03-context-state` | 8–11 | Context rot, compaction/scratchpads, KV-cache, progressive disclosure | ~325 | ~1:52 |
| 04 — Verification & Self-Correction | `04-verification-loops` | 12–14 | Deterministic oracles, feedback vs model size, doom-loop breakers | ~240 | ~1:23 |
| 05 — Sandboxing & Blast-Radius Control | `05-sandboxing-safety` | 15–17 | Shell blast radius, layered containment, tiered approval gates | ~240 | ~1:23 |
| 06 — Sub-Agents & Context Isolation | `06-subagents-delegation` | 18–20 | Single-thread collapse, forked workers, compressed handoffs | ~235 | ~1:21 |
| 07 — Thin vs. Thick Harnesses | `07-bitter-lesson` | 21–23 | Over-scaffolding trap, Bitter Lesson curve, timeless primitives | ~245 | ~1:25 |
| 08 — Recap & Outro | `08-outro` | 24–25 | Engine-vs-car mental model + Spokio Studio CTA | ~135 | ~0:47 |
| **Total** | **8 chapters** | **25 paras** | **Full architectural deep dive** | **~1,920** | **~11:05** |

---

## Chapter 01 — The Harness Difference (`01-hook`, paragraphs: 1–3)

**Goal:** Hook viewers with the stark real-world paradox — identical frontier model, dramatically different engineering outcomes — define what an agent harness actually is, and transition via `<BrandSting />` without shifting the global timeline.

- **Paragraph 1 — Same Model, Massive Gap *(Full-Canvas Split Comparison Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Take one frontier language model, hand it a real coding task, and plug it into two different agent setups. One setup loops endlessly and breaks the build. The other navigates an unfamiliar repository, edits five files, runs the test suite, and ships a working patch. Same weights, same intelligence, completely different outcome. The difference was never the neural network inside the API call. Everything came down to the software wrapped around it. Engineers call that surrounding runtime the agent harness."*
  - **Beat:** Visually prove that identical model weights produce wildly diverging task outcomes purely based on the surrounding runtime harness.
  - **Visuals:** Open-canvas Y-split diagram (no heavy outer boxes). Top center: a single glowing **Frontier LLM** hub (`BrandLogo` cycling/paired subtly with `claude`, `openai`, `gemini`). Two curved SVG feeds split downward: left path (`Rose`) enters a bare wrapper (`Wrapper A`) where a spinning red retry gauge stalls at `22%` with `BUILD FAILED`; right path (`Emerald`) enters a full **Agent Harness** (`Wrapper B`) with crisp file-edit ticks, passing tests, and a clean rising score bar hitting `78%`. Bottom-center cyan glow wraps around the runtime ring labeled `AGENT HARNESS`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                       [  FRONTIER LLM  ]                           |
    |                         (Same Weights)                             |
    |                          /          \                              |
    |                         /            \                             |
    |      Wrapper A (Bare)                  Wrapper B (Full Harness)    |
    |      ----------------                  ------------------------    |
    |      [x] Retry loop...                 [✓] Explore repo            |
    |      [x] Build broken                  [✓] Edit 5 files            |
    |                                        [✓] Tests passing           |
    |      ████░░░░░░░░░░  22%               ███████████████░  78%       |
    |            (Rose)                            (Emerald)             |
    |                                                                    |
    |             ~~~ Highlight Ring: THE AGENT HARNESS ~~~              |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Framing LLM node + split paths visible immediately at beat start; on `"loops"` → `glitch-short` SFX + left path spins red and fails; on `"navigates"` → `scale-up` SFX + right checklist ticks green and bar climbs; on `"weights"` → `click-subtle` SFX + subtle pulse on top LLM node; on `"harness"` → `chime-positive` SFX + glowing cyan halo wraps around Wrapper B with handwritten `Caveat` callout `"The real differentiator"`.

- **Paragraph 2 — Spokio Studio Brand Sting *(`<BrandSting />` Full-Bleed Silent Beat)*:**
  - **Voiceover:** *"Let us open the hood and trace every layer."* *(muted in `VoiceoverTrack` and stripped from `content/subtitles.srt` so the full-bleed `1920×1080` sting plays cleanly right after the `26s` cold-open hook with only its bass/whoosh SFX)*
  - **Beat:** Crisp full-bleed Spokio Studio geometric ribbon wipe directly bridging the cold-open hook into the thesis.
  - **Visuals:** Mount `<BrandSting durationInFrames={b2.duration} sound="bass" tagline="AI SYSTEMS" />` as a full-bleed sibling **outside `<Stage>`** inside `<Sequence from={b2.start} durationInFrames={b2.duration}>`.
  - **Motion & `cueFrame` cues:** Triggered directly on Beat 2 window (`b2.start` to `b2.end`); wipes cleanly over Beat 1 and sweeps out to reveal Beat 3 underneath.

- **Paragraph 3 — From Prompts to Harness Engineering *(Spacious Thesis Beat — Single-line `SectionTitle`, `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"On its own, a large language model is a stateless text predictor sitting behind an endpoint. It cannot read your files, execute commands, or remember what failed three turns ago. Early builders focused on prompt engineering, crafting clever wording for a single turn. Then came context engineering, carefully curating what fits inside the token window. Today, reliable autonomy depends on harness engineering. That means building the control loop, tool layer, memory strategy, verification signals, and safety boundaries that turn raw predictions into dependable work."*
  - **Beat:** Establish the historical progression (`Prompt → Context → Harness Engineering`) and preview the 6 runtime pillars orbiting the stateless model.
  - **Visuals:** Clean single-line `SectionTitle` (`"What Is an AI Agent Harness?"`, no subtitle). Left half (open canvas): 3-step vertical timeline stepping from `Prompt Engineering` (dimmed) → `Context Engineering` (`Amber`) → `Harness Engineering` (`Cyan` active glow). Right half: open-canvas concentric architecture diagram — small muted `Stateless LLM` core in the center, surrounded by 6 crisp glowing orbital nodes (`Loop & Tools`, `Context & Cache`, `Verifiers`, `Sandbox`, `Sub-Agents`, `Thin Design`) activating in sequence.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  What Is an AI Agent Harness?                                      |
    |                                                                    |
    |  (1) Prompt Engineering             [Loop]       [Context]         |
    |         |                              \           /               |
    |  (2) Context Engineering          [Thin] -- (LLM) -- [Verifiers]   |
    |         |                              /           \               |
    |  (3) Harness Engineering  *       [Sub-Agents]   [Sandbox]         |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"stateless"` → `pop-in` SFX + center LLM core pulses dimmed; on `"prompt"` → `click-subtle` SFX + Step 1 lights up; on `"context"` → `click-subtle` SFX + Step 2 lights up amber; on `"harness"` → `magnetic-snap` SFX + Step 3 glows cyan and orbital ring draws; on `"dependable"` → `success-ding` SFX + all 6 pillar nodes glow emerald/cyan.

---

## Chapter 02 — The Core Loop & Tool Runtime (`02-agent-loop-tools`, paragraphs: 4–7)

**Goal:** Show how the compact 4-stage agent loop operates, why tool schemas act as the model's UI, how error shaping turns crashes into steering signals, and how runtime boundaries absorb messy real-world output.

- **Paragraph 4 — The Four-Stage Agent Loop *(Full-Canvas 4-Node Polygon Loop — No `SectionTitle`)*:**
  - **Voiceover:** *"At the heart of every coding agent, from Claude Code to Cursor to Codex, sits a surprisingly compact loop. First, the model reasons over the current conversation and picks an action. Second, the harness intercepts that structured tool call and executes it in the real environment. Third, it captures the raw output and appends it back as an observation. Finally, the loop checks whether the model returned a final answer or needs another turn. Everything else in a modern harness exists to make each lap around this loop sharper."*
  - **Beat:** Animate one full turn around a clean 4-node rectangle polygon so forward and return arrows never overlap.
  - **Visuals:** Open-canvas 4-node polygon (`Reason` top-left `Cyan` → `Act` top-right `Amber` → `Observe` bottom-right `Emerald` → `Decide` bottom-left `Cyan` → straight return edge back up to `Reason`). Animated `SvgPacket` dots travel edge-by-edge (`tool_call`, `stdout`, `next_turn`). Subtle top-left brand chips (`claude-code`, `cursor`, `openai`) ground the loop in real coding agents. Center of the rectangle holds a live mono telemetry counter (`TURN 01 → 02`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  [Claude Code]  [Cursor]  [Codex]                                  |
    |                                                                    |
    |      +----------------+   tool_call   +----------------+           |
    |      |  1. REASON     |-------------->|  2. ACT        |           |
    |      |  LLM decides   |               |  Run in env    |           |
    |      +----------------+               +----------------+           |
    |              ^                                |                    |
    |   next_turn  |          [ TURN 02 ]           | stdout             |
    |              |                                v                    |
    |      +----------------+    append     +----------------+           |
    |      |  4. DECIDE     |<--------------|  3. OBSERVE    |           |
    |      |  Done or loop? |               |  Capture state |           |
    |      +----------------+               +----------------+           |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** 4 loop nodes appear dimmed immediately at beat start; on `"compact"` → `whoosh-fast` SFX + polygon connectors draw via `SvgPathDraw`; on `"reasons"` → `pop-in` SFX + Node 1 glows; on `"intercepts"` → `data-blip` SFX + packet travels `1→2` and Node 2 activates; on `"captures"` → `data-blip` SFX + packet travels `2→3` and Node 3 activates; on `"lap"` → `magnetic-snap` SFX + packet completes `3→4→1` and turn counter increments (`tick-digital` SFX).

- **Paragraph 5 — Tool Schemas as the Agent's UI *(Full-Canvas Split Schema & Toolkit Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Tools are not just backend functions. Their schemas are the user interface that the model sees. When a harness dumps forty overlapping tools into the prompt, the model burns focus deciding between near duplicates and hallucinates parameter names. Great harnesses design a small, ergonomic toolkit, like targeted search, surgical file editing, and shell execution. Clear parameter descriptions, strict types, and intuitive defaults guide the model toward the right move on the first try. Clean tool design often outperforms hours of prompt tweaking."*
  - **Beat:** Contrast a cluttered 40-tool prompt against a lean, strictly typed 5-tool surgical kit (`read`, `grep`, `edit`, `glob`, `bash` shown visually; VO names 3 examples naturally).
  - **Visuals:** Two-column open-canvas layout. Left: animated contrast strip — starts as a dense, overlapping cloud of `40 tools` in `Rose` (with a confused attention-scatter indicator), then cross-fades cleanly into a crisp vertical stack of 5 surgical tool chips (`read_file`, `grep_search`, `edit_file`, `glob`, `run_shell`) in `Cyan`/`Emerald`. Right: clean dark `CodePanel` displaying the `edit_file` JSON schema with highlighted `description`, `required`, and `old_string` fields.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  40 Overlapping Tools (Rose)  |  CodePanel: edit_file schema       |
    |  [x] read_a [x] read_b ...    |  {                                 |
    |             v                 |    "name": "edit_file",            |
    |  Lean Surgical Kit (Cyan)     |    "description": "Replace exact   |
    |  [ grep ] [ edit ] [ shell ]  |       unique block in file",       |
    |  [ read ] [ glob ]            |    "params": { path, old, new }    |
    |                               |  }                                 |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"interface"` → `slide` SFX + `CodePanel` glides in; on `"forty"` → `thud-low` SFX + 40-tool clutter cloud pulses rose; on `"ergonomic"` → `whoosh-soft` SFX + clutter collapses into 5 clean cyan/emerald tool chips; on `"strict"` → `marker-draw` SFX + parameter types & descriptions highlight in `CodePanel`; on `"tweaking"` → `chime-positive` SFX + green badge `First-Try Tool Accuracy ↑`.

- **Paragraph 6 — Actionable Error Shaping *(Full-Canvas Before/After Error Flow — No `SectionTitle`)*:**
  - **Voiceover:** *"What happens when a tool call fails matters just as much as when it succeeds. A naive runtime throws a raw exception or a vague failure message back to the model, leaving it to guess what went wrong. A thoughtful harness shapes every error into an actionable hint. Instead of merely saying an edit failed, it reports that the target snippet did not match and suggests reading the surrounding lines again. Good error shaping turns dead ends into immediate steering signals."*
  - **Beat:** Compare raw crash output vs. harness-shaped diagnostic hints side-by-side horizontally.
  - **Visuals:** Two horizontal swimlanes laid directly on `<Stage>` (no full-screen border). Top lane (`Rose` — Naive Runtime): `edit_file()` → `Error: MatchFailed (exit 1)` + blurry stack trace → `Agent guesses blindly [x]`. Bottom lane (`Emerald` — Shaped Harness Error): `edit_file()` → `Harness Interceptor` → compact structured hint (`"old_string not found near L48. Read L40–L65 and retry."`) → `Agent self-corrects [✓]`.
  - **Motion & `cueFrame` cues:** On `"naive"` → `error-buzz` SFX + top raw-error lane flashes rose; on `"shapes"` → `magnetic-snap` SFX + bottom Harness Interceptor node locks in; on `"snippet"` → `pop-in` SFX + structured hint panel expands cleanly; on `"steering"` → `success-ding` SFX + emerald packet completes bottom lane into `Self-Corrected ✓`.

- **Paragraph 7 — Guarding the Runtime Boundary *(Full-Canvas Three-Channel Shock Absorber — No `SectionTitle`)*:**
  - **Voiceover:** *"Real environments are messy, so the tool runtime also acts as a shock absorber. Suppose an agent runs a test command that prints fifty thousand lines of debug logs. Dumping all of that straight into the conversation would instantly drown the prompt. The harness truncates huge outputs, preserves the useful head and tail, and saves the full log to disk if needed. It also enforces strict command timeouts against hanging processes and retries transient network errors automatically so one hiccup never kills a long session."*
  - **Beat:** Visualize the 3 runtime stabilizers protecting the agent loop from messy real-world tool output. `{ keepAtEnd: true }`.
  - **Visuals:** Open-canvas 3-row telemetry visualization without heavy outer cards: (1) **Output Truncation**: a wide `50,000 lines` amber/rose stream narrows cleanly through a scissor/funnel icon into `[Head 40L] ... [Saved to disk] ... [Tail 60L]` (`Emerald`); (2) **Command Timeouts**: a stalled `dev server` progress bar hits `30s MAX` and cleanly terminates with a structured timeout signal (`Cyan`); (3) **Transient Retries**: a flaky API call bounces `1s → 2s → 4s` backoff hops and succeeds (`Emerald`).
  - **Motion & `cueFrame` cues:** On `"absorber"` → `slide` SFX + 3 guardrail lanes appear; on `"drown"` → `thud-low` SFX + top 50k-line log flood swells rose; on `"truncates"` → `swish` SFX + stream slices down to compact head/tail + disk chip; on `"timeouts"` → trimmed `clock-tick` SFX (`durationInFrames={36}`, `volume={0.2}`) + middle bar caps cleanly at `30s`; on `"hiccup"` → `success-ding` SFX + backoff hops land green.

---

## Chapter 03 — Context & State Management (`03-context-state`, paragraphs: 8–11)

**Goal:** Explain context rot, show how compaction and external scratchpads protect the attention budget, illustrate KV-cache prefix stability visually, and introduce progressive disclosure of skills/tools.

- **Paragraph 8 — Context Rot & the Attention Budget *(Full-Canvas Token Meter + Decay Curve — No `SectionTitle`)*:**
  - **Voiceover:** *"Every turn of the loop appends more tokens to the prompt, and that creates a hidden enemy called context rot. Even when a model advertises a massive context window, its reasoning quality degrades long before the window actually fills up. Stale file reads, abandoned debug logs, and outdated plans compete with your real instructions for attention. Treating the prompt window like an unlimited dump slows every request, inflates token cost, and makes the agent forget constraints you gave it at the start."*
  - **Beat:** Make "Context Rot" visceral using a synchronized token-fill bar and downward recall curve.
  - **Visuals:** Full-canvas bespoke SVG graph. Top strip: a wide horizontal `200K Context Window` segmented bar filling steadily from left to right with color-coded chunks (`System Prompt` cyan, then growing blocks of `Stale Reads` amber, `Old Logs` rose, `Dead Plans` rose). Below: a large clean SVG line chart plotting **Effective Reasoning Quality** vs. **Tokens Used** — curve stays crisp near 95% in the left third, then sags sharply downward into the red zone past 60% capacity, annotated with a handwritten `Caveat` note `"Attention diluted"`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  CONTEXT WINDOW [ SYS | Stale Reads | Old Logs | Dead Plans |   ]  |
    |                                                                    |
    |  Reasoning  100% |---___                                           |
    |  Quality         |      ---___   "Attention diluted"               |
    |                  |            ---____                              |
    |              40% |                   -----_____  (Context Rot)     |
    |                  +--------------------------------------------->   |
    |                  0k            60k           120k          200k    |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Axes and empty bar render immediately; on `"rot"` → `riser-short` SFX (`durationInFrames={45}`, `volume={0.22}`) + token segments begin filling; on `"degrades"` → `scale-down` SFX + SVG recall curve draws downward into rose zone; on `"stale"` → `pop-in` SFX + noisy segments highlight with callout labels; on `"inflates"` → `cash-chime` SFX + cost/latency telemetry chips rise in amber/rose.

- **Paragraph 9 — Compaction & External Scratchpads *(Full-Canvas Compression Funnel + Disk State — No `SectionTitle`)*:**
  - **Voiceover:** *"Strong harnesses defend that attention budget with two habits, compaction and externalized state. When a session approaches a threshold, the harness compresses older turns into a dense summary of decisions made, files changed, and remaining tasks, dropping noisy intermediate logs. Meanwhile, durable plans and notes are written out to disk as a scratchpad rather than kept alive only in chat history. That way, even after compaction wipes the old transcript, the agent can reload exact project state on demand."*
  - **Beat:** Visually compress a bloated transcript through a compaction gate while offloading durable state to a clean disk scratchpad.
  - **Visuals:** Left-to-right open-canvas flow. Left: tall stacked block of `140k tokens` (turns 1–35, mostly noisy logs). Center: glowing cyan **Compaction Gate** funnel icon. Top-right: crisp compressed `8k Summary` block (`Decisions`, `Edited Files`, `Next Steps`, `Emerald`). Bottom-right: persistent **Filesystem Scratchpad** node (`plan`, `findings`, `checklist`, `Cyan`) linked by a clean bidirectional `Read / Write` arrow back to the active turn.
  - **Motion & `cueFrame` cues:** On `"defend"` → `slide` SFX + full pipeline framing enters; on `"compresses"` → `whoosh-fast` SFX + tall 140k block squeezes through the funnel into the crisp 8k summary; on `"scratchpad"` → `magnetic-snap` SFX + durable files detach cleanly into disk storage; on `"reload"` → `data-blip` SFX + glowing cyan packet returns from disk to active context.

- **Paragraph 10 — KV-Cache Prefix Stability *(Full-Canvas Dual Prefix Tape — No `SectionTitle`)*:**
  - **Voiceover:** *"Beneath the hood, context layout also controls speed and cost through the key value cache. Inference engines cache attention states for matching prompt prefixes across turns. If a harness keeps the system prompt and tool definitions strictly stable at the front, and only appends new messages at the end, almost every turn hits the cache at a steep discount. Injecting a changing timestamp or shuffling tool order near the top breaks that prefix match and forces an expensive full recompute on every single step."*
  - **Beat:** Make KV-cache prefix hits vs. cache-busting mutations immediately obvious with two parallel token tapes.
  - **Visuals:** Two wide horizontal token-block tapes spanning the full width of the canvas:
    - Top tape (`KV-Cache Friendly — Append Only`): `[System] [Tools] [Project Docs]` glowing solid `Emerald` with a lock icon (`CACHED PREFIX`), while `[Turn 12]` appends cleanly on the far right (`90% Cache Hit · Fast TTFT`).
    - Bottom tape (`Prefix Mutated — Cache Miss`): a tiny flashing `Amber/Rose` tag `[time: 16:42:03]` inserts near the start, sending a sharp red wave across every block to the right (`0% Cache Hit · Full Recompute`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  APPEND-ONLY (Emerald)                             [90% CACHE HIT] |
    |  [🔒 SYSTEM  ][🔒 TOOLS   ][🔒 DOCS    ] + [Turn 12]               |
    |                                                                    |
    |  MUTATED PREFIX (Rose)                             [FULL RECOMPUTE]|
    |  [SYS][⚡16:42][✕ TOOLS   ][✕ DOCS    ][✕ Turn 12]  <-- red wave   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Both tapes visible at beat start; on `"prefixes"` → `data-blip` SFX + emerald scan sweep locks left blocks on top tape; on `"stable"` → `success-ding` SFX + `[Turn 12]` snaps onto right edge; on `"discount"` → `cash-chime` SFX + `90% Cache Hit` pill pops green; on `"timestamp"` → `glitch-short` SFX + tiny amber clock block wedges into bottom tape; on `"recompute"` → `error-buzz` SFX + red invalidation shockwave sweeps across the entire bottom tape.

- **Paragraph 11 — Progressive Disclosure of Skills & Tools *(Full-Canvas Three-Tier Lazy Load — No `SectionTitle`)*:**
  - **Voiceover:** *"Modern coding agents also avoid bloating the prompt up front by using progressive disclosure. Rather than preloading dozens of specialized playbooks or external server schemas on turn one, the harness exposes only a compact index of available capabilities. When the task actually touches databases or deployment scripts, the agent pulls in the full instructions for that narrow skill on demand. Keeping unused knowledge outside the active prompt preserves both cache efficiency and sharp reasoning."*
  - **Beat:** Contrast upfront prompt bloat against 3-tier lazy-loaded capability drawers. `{ keepAtEnd: true }`.
  - **Visuals:** Three progressive vertical columns expanding left-to-right on the open canvas with a live compact token meter along the bottom:
    - Column 1 (`Always Loaded · ~300 tok`, `Cyan`): concise manifest list (`db-migrations`, `deploy-ci`, `perf-profile`, `mcp-postgres` — shown visually, VO mentions databases & deployment naturally).
    - Column 2 (`Triggered On Demand`, `Emerald`): `db-migrations` smoothly expands its full instructions only when matched.
    - Column 3 (`Stays Dormant · 0 tok`, muted): other playbooks remain collapsed outside the active context window.
  - **Motion & `cueFrame` cues:** On `"disclosure"` → `slide` SFX + 3-tier layout reveals; on `"playbooks"` → `pop-in` SFX + dormant playbook stack appears faded; on `"index"` → `click-subtle` SFX + slim Column 1 manifest highlights cyan; on `"databases"` → `magnetic-snap` SFX + `db-migrations` drawer slides open into Column 2; on `"preserves"` → `chime-positive` SFX + bottom token meter stays lean and emerald.

---

## Chapter 04 — Verification & Self-Correction (`04-verification-loops`, paragraphs: 12–14)

**Goal:** Show how deterministic oracles ground probabilistic models, prove why tight feedback often beats raw model size, and illustrate doom-loop detection and breakers.

- **Paragraph 12 — Deterministic Oracles in the Loop *(Full-Canvas Closed Feedback Circuit — No `SectionTitle`)*:**
  - **Voiceover:** *"Language models are probabilistic generators, which means even the strongest model makes subtle syntax slips and logic mistakes. A great harness never trusts a single generation blindly. Instead, it wires deterministic verifiers straight into the feedback loop. Type checkers, linters, and automated test suites act as objective oracles that tell the model immediately whether its edit actually works. When a test fails, the failure trace supplies concrete evidence for the next step, replacing random guesswork with grounded iteration."*
  - **Beat:** Visualize a generated code patch passing through a deterministic verification gate, failing once, looping back with exact diagnostics, and passing on turn two.
  - **Visuals:** Open-canvas closed feedback loop (4-node rectangular circuit so arrows never cross): `Model Patch` (top-left, `Cyan`) → `Deterministic Verifiers` stack (top-right: `Type Check`, `Linter`, `Test Suite`, `Build`) → `Pass / Fail Gate` (bottom-right) → bottom return rail (`Failure Trace`, `Amber`) back to `Model Patch` (`Iteration 2`), then final exit green `Verified ✓`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   +---------------+      diff      +-------------------------+     |
    |   |  Model Patch  |--------------->|  Deterministic Oracles  |     |
    |   |  (Turn 1 → 2) |                |  [✓] Types  [✓] Lint    |     |
    |   +---------------+                |  [✕→✓] Unit Tests       |     |
    |           ^                        +-------------------------+     |
    |           |                                     |                  |
    |           +------- structured failure trace ----+-----> [VERIFIED] |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"probabilistic"` → `pop-in` SFX + Model Patch appears with subtle amber uncertainty shimmer; on `"verifiers"` → `magnetic-snap` SFX + oracle checklist locks in on right; on `"oracles"` → `error-buzz` SFX + `Unit Tests` flashes red first; on `"evidence"` → `data-blip` SFX + diagnostic packet travels along bottom return rail; on `"iteration"` → `success-ding` SFX + Turn 2 patch turns every oracle emerald.

- **Paragraph 13 — Feedback Beats Raw Model Size *(Full-Canvas Two-Track Convergence Graph — No `SectionTitle`)*:**
  - **Voiceover:** *"This feedback dynamic explains one of the biggest surprises in agent engineering. A slightly smaller model paired with fast, crisp verification often outperforms a much larger model coding blind. Without environment feedback, every tiny assumption compounds across files until the whole change collapses. With tight verification hooks, errors get caught seconds after they are written, while the relevant code is still fresh in context. Speed of feedback matters as much as raw model intelligence."*
  - **Beat:** Show visually why fast course-correction outperforms open-loop one-shot generation.
  - **Visuals:** Bespoke full-canvas SVG trajectory chart from `Task Start` (left) to `Working Solution Target` (right bullseye).
    - Upper trajectory (`Rose`, open-loop): `Larger Model · No Feedback` launches straight, drifts steadily off course at 3 compounding assumption markers, and misses the target completely (`FAILED`).
    - Lower trajectory (`Emerald`, closed-loop): `Smaller Model · Fast Verifiers` hits 2 small cyan verification bumpers that immediately deflect it back onto the bullseye (`SOLVED`).
  - **Motion & `cueFrame` cues:** On `"surprises"` → `whoosh-soft` SFX + target bullseye and start nodes reveal; on `"blind"` → `slide` SFX + upper rose open-loop path begins drawing; on `"compounds"` → `thud-low` SFX + 3 drift markers cause upper path to veer off-target; on `"caught"` → `magnetic-snap` SFX + lower emerald path hits fast verifier bumpers and course-corrects; on `"intelligence"` → `chime-positive` SFX + lower trajectory locks onto the green bullseye.

- **Paragraph 14 — Detecting & Breaking Doom Loops *(Full-Canvas Watchdog Circuit Breaker — No `SectionTitle`)*:**
  - **Voiceover:** *"Of course, automated retries have a dark side called the doom loop. Left unchecked, an agent can edit the same function five times in a row, oscillating between two broken fixes while burning tokens and time. Smart harnesses watch for stuck patterns, like repeated failing commands or identical error signatures. Once a threshold trips, the harness intervenes. It can inject a nudge telling the model to step back and rethink its strategy, cap the retry budget, or pause cleanly and ask a human for direction."*
  - **Beat:** Visualize a stuck agent oscillating between two broken patches until the harness watchdog trips a circuit breaker and recovers. `{ keepAtEnd: true }`.
  - **Visuals:** Three-zone open-canvas sequence: Left (`Rose` — Doom Loop): animated ping-pong oscillation between `Fix A (Err #402)` and `Fix B (Err #118)` with a spinning `Attempts: 1 → 5` counter and rising token burn meter. Center (`Amber` — Harness Watchdog): pattern detector flashes `REPEATED FAILURE DETECTED` and snaps open a physical SVG circuit-breaker switch. Right (`Cyan`/`Emerald` — Recovery): forks into two clean exits (`Inject Step-Back Nudge` and `Pause & Ask Human`).
  - **Motion & `cueFrame` cues:** On `"doom"` → `glitch-short` SFX + left ping-pong loop illuminates rose; on `"oscillating"` → `tick-digital` SFX (3 quick ticks) + attempt counter climbs `1 → 5`; on `"patterns"` → `ping-radar` SFX + center Watchdog radar highlights matching error hash; on `"intervenes"` → `toggle-off` SFX + circuit-breaker switch snaps open, freezing the loop; on `"pause"` → `chime-positive` SFX + two clean recovery branches light up on the right.

---

## Chapter 05 — Sandboxing & Blast-Radius Control (`05-sandboxing-safety`, paragraphs: 15–17)

**Goal:** Contrast harmless chat output against shell blast radius, lay out concentric containment layers, and show how tiered approval policies preserve speed without sacrificing safety.

- **Paragraph 15 — Autonomy vs. Blast Radius *(Full-Canvas Blast-Radius Radar — No `SectionTitle`)*:**
  - **Voiceover:** *"Giving a language model a terminal changes its risk profile overnight. A chatbot that hallucinates can only write an embarrassing paragraph. An autonomous agent with unrestricted shell access can delete a working directory, force push broken history, or accidentally leak environment secrets through an outbound network call. Because models can be fooled by prompt injection hidden inside untrusted files or web pages, safety cannot rely on polite system instructions alone. The harness itself must enforce hard technical boundaries."*
  - **Beat:** Contrast a text-only chatbot against an unrestricted terminal agent using expanding blast-radius rings.
  - **Visuals:** Split open-canvas visual. Left third (calm, small): `Chat Box` icon with a tiny muted ring (`Text Only`). Right two-thirds (dramatic SVG radar): central `Unrestricted Shell` terminal icon radiating 4 expanding `Rose` concentric rings labeled outward (`Working Dir`, `Git History`, `Env Secrets`, `Outbound Network`). A sneaky `Amber` `Prompt Injection` packet slides in from an untrusted file icon toward the center, illustrating why system-prompt politeness is not a security boundary.
  - **Motion & `cueFrame` cues:** On `"profile"` → `whoosh-fast` SFX + split canvas appears; on `"embarrassing"` → `bubble-pop` SFX + harmless chat bubble pops on left; on `"leak"` → `thud-low` SFX + 4 concentric rose blast rings ripple outward on right; on `"injection"` → `glitch-short` SFX + untrusted-file payload pierces a thin dashed "System Prompt" line; on `"boundaries"` → `magnetic-snap` SFX + solid cyan outer perimeter wall slams down around the core.

- **Paragraph 16 — Layered Containment & Isolation *(Full-Canvas Concentric Shield Fortress — No `SectionTitle`)*:**
  - **Voiceover:** *"Production harnesses contain that blast radius using layered isolation. First, they separate workspace boundaries, running edits inside an isolated container, virtual machine, or dedicated branch so your host machine stays untouched. Second, they restrict filesystem paths and default network egress so stray commands cannot scan private directories or phone home to arbitrary domains. Third, sensitive credentials live outside the prompt whenever possible, injected only by trusted proxies at the moment an approved call actually runs."*
  - **Beat:** Build a 3-layer containment shield around the agent process directly on `<Stage>`.
  - **Visuals:** Centered bespoke SVG layered defense diagram (generous breathing room, crisp technical lines):
    - Core: `Agent Process` (`Cyan`).
    - Shield 1 (`Emerald`): **Workspace Isolation** (`Docker` logo badge + `Container / Git Worktree`, separating from `Host Machine`).
    - Shield 2 (`Cyan`): **Filesystem & Egress Policy** (`Allowed: /workspace` ✓, `Blocked: ~/.ssh, unknown outbound` ✕).
    - Shield 3 (`Amber`): **Credential Proxy Vault** — API tokens sit *outside* the sandbox box and are injected strictly on approved proxy calls.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |            +----------------------------------------+              |
    |            |  SHIELD 2: FS & Network Egress Policy  |              |
    |            |   +--------------------------------+   |   +-------+  |
    |  Host OS   |   | SHIELD 1: Container / Worktree |   |   | Vault |  |
    | (Untouched)|   |     +--------------------+     |===|==>|[Token]|  |
    |            |   |     |   Agent Process    |     |   |   | Proxy |  |
    |            |   |     +--------------------+     |   |   +-------+  |
    |            |   +--------------------------------+   |              |
    |            +----------------------------------------+              |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"layered"` → `slide` SFX + core agent node settles center; on `"container"` → `magnetic-snap` SFX + Shield 1 locks around core while Host OS slides safely clear on left; on `"egress"` → `toggle-on` SFX + Shield 2 perimeter activates and deflects a stray outbound probe; on `"credentials"` → `pop-in` SFX + Vault card appears outside the sandbox; on `"proxies"` → `data-blip` SFX + single green authorized token flows cleanly through the proxy gate.

- **Paragraph 17 — Tiered Approval Gates & Least Privilege *(Full-Canvas Three-Tier Permission Lanes — No `SectionTitle`)*:**
  - **Voiceover:** *"Strict security would feel unusable if the agent begged for permission on every single keystroke. That is why modern harnesses use tiered approval policies built on least privilege. Safe file inspections and isolated test runs execute automatically so momentum stays high. State changing commands, like pushing code, installing packages, or touching external services, pause at a clear human approval gate. Truly destructive actions stay blocked outright. That balance lets developers stay fast without handing over the keys to the kingdom."*
  - **Beat:** Show three horizontal traffic-light policy lanes balancing developer velocity with human-in-the-loop safety. `{ keepAtEnd: true }`.
  - **Visuals:** Three sleek horizontal command lanes flowing left-to-right across the open canvas:
    - Lane 1 (`Emerald` — Auto-Approve): `read_file`, `grep`, `run_tests` glide unimpeded through a green pass-through gate (`Fast Path`).
    - Lane 2 (`Amber` — Human Gate): `git push`, `npm install`, `prod API` halt at an amber checkpoint showing a crisp `[Approve / Reject]` dialog pill.
    - Lane 3 (`Rose` — Hard Deny): `rm -rf /`, `read ~/.ssh`, `force push main` bounce off a solid red wall (`Blocked by Policy`).
  - **Motion & `cueFrame` cues:** On `"keystroke"` → `mouse-click` SFX + nagging popup mock briefly flashes and dismisses; on `"tiered"` → `slide` SFX + 3 horizontal policy lanes draw in; on `"momentum"` → `scale-up` SFX + emerald packets zip cleanly across Lane 1; on `"gate"` → `click-subtle` SFX + amber checkpoint pops open on Lane 2; on `"blocked"` → `error-buzz` SFX + red packet bounces off Lane 3 wall.

---

## Chapter 06 — Sub-Agents & Context Isolation (`06-subagents-delegation`, paragraphs: 18–20)

**Goal:** Show why a single mega-thread degrades on multi-step exploration + coding, illustrate forked sub-agent context windows, and explain clean compressed handoffs and delegation trade-offs.

- **Paragraph 18 — Why One Giant Thread Collapses *(Full-Canvas Polluted Thread Timeline — No `SectionTitle`)*:**
  - **Voiceover:** *"Even with compaction and sandboxes, a single agent thread hits a natural ceiling on complex tasks. Suppose you ask a coding agent to trace an obscure authentication bug across forty files and then refactor the middleware cleanly. Half of its context window immediately fills with dead end searches, unrelated modules, and exploratory logs. By the time it begins writing the real fix, all that exploration noise is still sitting in the thread, distracting the model from the clean architecture it needs to produce."*
  - **Beat:** Show exploration clutter crowding out implementation quality inside a single monolithic conversation thread.
  - **Visuals:** One wide open-canvas horizontal thread bar stretching across the screen:
    - Left 10% (`Cyan`): `Task Goal`.
    - Middle 72% (`Amber`/`Rose` jagged blocks): `grep #1..14`, `dead-end file reads`, `40-file trace logs` swelling rapidly and pushing right.
    - Far-right 18% (cramped, squeezed): `Actual Middleware Refactor` shaking slightly under a `Context Polluted` badge.
  - **Motion & `cueFrame` cues:** On `"ceiling"` → `slide` SFX + single horizontal thread rail appears; on `"authentication"` → `pop-in` SFX + Task Goal chip locks left; on `"unrelated"` → `typing-loop` SFX (`durationInFrames={40}`, `volume={0.14}`) + noisy amber/rose exploration blocks rapidly pile into the middle; on `"distracting"` → `thud-low` SFX + right-hand refactor block visibly compresses under rose warning glow.

- **Paragraph 19 — Forked Context Windows & Focused Workers *(Full-Canvas Coordinator-to-Worker Tree — No `SectionTitle`)*:**
  - **Voiceover:** *"The architectural solution is context isolation through sub-agents. Instead of doing noisy research inside the main conversation, the coordinator harness spawns a focused worker with a brand new context window and a narrow slice of tools. One worker can inspect the codebase without write access, another can diagnose a failing build, and a third can audit security edge cases in parallel. Each sub-agent absorbs its own messy intermediate steps inside an isolated bubble, protecting the coordinator from token pollution."*
  - **Beat:** Fan out from a calm, clean Coordinator into three isolated worker pods running in parallel.
  - **Visuals:** Full-canvas top-down SVG tree:
    - Top center (`Cyan`): **Coordinator Agent** with a calm `18% Context Used` meter.
    - Three clean branching `SvgLink` lines drop down to 3 isolated worker pods, each enclosed in its own subtle dashed bubble with its own fresh context meter and scoped tool icons:
      1. `Code Explorer` (`Read-Only Tools`, scanning repo)
      2. `Build Debugger` (`Test Runner`, diagnosing error)
      3. `Security Auditor` (`Diff Inspector`, checking edge cases)
    - Inside each bubble, busy amber search blocks fill *locally* while the parent Coordinator bar at the top stays crisp and cyan.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                     [ COORDINATOR AGENT ]                          |
    |                     Context: [███░░░░░░░] 18%                      |
    |                       /        |        \                          |
    |                      /         |         \                         |
    |   +----------------+  +----------------+  +----------------+       |
    |   | Code Explorer  |  | Build Debugger |  | Security Audit |       |
    |   | (Read-Only)    |  | (Test Runner)  |  | (Diff Check)   |       |
    |   | [████████░░]   |  | [██████░░░░]   |  | [█████░░░░░]   |       |
    |   +----------------+  +----------------+  +----------------+       |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"isolation"` → `whoosh-soft` SFX + clean Coordinator settles at top; on `"spawns"` → `magnetic-snap` SFX + 3 `SvgLink` branches draw downward; on `"parallel"` → `pop-in` SFX + all 3 worker pods activate simultaneously; on `"bubble"` → `data-blip` SFX + noisy search bars fill inside the 3 worker bubbles; on `"pollution"` → `chime-positive` SFX + Coordinator's top context meter pulses cleanly untouched at 18%.

- **Paragraph 20 — Clean Handoffs & Delegation Trade-Offs *(Full-Canvas Upward Synthesis + Trade-Off Strip — No `SectionTitle`)*:**
  - **Voiceover:** *"When a worker finishes, it does not dump its entire transcript back upstream. It returns a concise handoff containing only verified findings, exact file locations, or a tested diff. The parent stays clean, focused, and ready to synthesize the final solution. Still, delegation is not free. Spawning sub-agents adds latency, duplicates some prefix setup, and breaks down when two workers need to edit the same tightly coupled logic. Great harnesses fan out for independent research and verification, while keeping tightly linked edits together."*
  - **Beat:** Show compressed emerald payloads returning upstream to the Coordinator, then reveal the coupling/latency trade-off rule. `{ keepAtEnd: true }`.
  - **Visuals:** Top two-thirds: the 3 worker pods dim their raw 40k transcripts and fire tiny glowing `Emerald` summary packets (`~450 tok`) upward along return paths into the Coordinator (`Final Refactor ✓`). Bottom third (open-canvas comparison strip): left emerald pill (`Good Fit: Parallel Research, Independent Audits`) vs. right amber pill (`Poor Fit: Tightly Coupled Shared Edits + Latency Overhead`).
  - **Motion & `cueFrame` cues:** On `"upstream"` → `swish` SFX + raw worker transcripts fade; on `"handoff"` → `data-blip` SFX + 3 small emerald summary packets glide upward; on `"synthesize"` → `success-ding` SFX + Coordinator lights up `Clean Patch Ready`; on `"latency"` → `click-subtle` SFX + bottom trade-off strip slides in; on `"coupled"` → `error-buzz` SFX (subtle, low volume) + two overlapping edit icons collide in amber on the right pill.

---

## Chapter 07 — Thin vs. Thick Harnesses (`07-bitter-lesson`, paragraphs: 21–23)

**Goal:** Warn against over-scaffolding, visualize Rich Sutton's Bitter Lesson applied to AI agents, and give engineers a concrete checklist of timeless primitives to keep vs. brittle workarounds to delete.

- **Paragraph 21 — The Over-Scaffolding Trap *(Full-Canvas Rigid DAG vs. Fluid Loop — No `SectionTitle`)*:**
  - **Voiceover:** *"Once teams discover how much a harness improves reliability, a tempting trap appears, building too much scaffolding. Early agent frameworks relied on rigid workflow graphs, hardcoded routing trees, brittle regex extractors, and mandatory planning templates because older models could not stay on track alone. At the time, those heavy guardrails were essential. Today, forcing a frontier model through twelve prescriptive steps often slows it down, strips away its flexibility, and causes failures whenever a real task deviates from the flowchart."*
  - **Beat:** Visually contrast an over-engineered hardcoded DAG against a clean, flexible agent runtime.
  - **Visuals:** Left 60% (`Amber`/`Rose` — Thick Rigid Scaffold): a cramped 8-node hardcoded flowchart (`Classify → Plan JSON → Regex Parse → Route A/B → Strict Format → Retry...`) where a glowing `Frontier Model` packet gets stuck trying to squeeze through a tiny detour that isn't on the chart. Right 40% (`Cyan`/`Emerald` — Thin Runtime): wide open loop with clean tools & verifier gliding straight to completion.
  - **Motion & `cueFrame` cues:** On `"scaffolding"` → `slide` SFX + tangled left DAG draws in; on `"rigid"` → `click-subtle` SFX + hardcoded router/regex badges flash amber; on `"essential"` → `pop-in` SFX + subtle `2023–2024 Models` era label appears; on `"prescriptive"` → `thud-low` SFX + packet jams inside the 12-step maze; on `"flowchart"` → `whoosh-soft` SFX + right-side thin loop illuminates cleanly.

- **Paragraph 22 — The Bitter Lesson for Agent Harnesses *(Full-Canvas Crossover Line Chart — No `SectionTitle`)*:**
  - **Voiceover:** *"This is Rich Sutton's Bitter Lesson playing out in agent architecture. General methods that leverage improving models eventually outperform brittle human heuristics. Every six months, newer models absorb planning, tool selection, and error recovery straight into their weights through reinforcement learning. A clever prompt hack or rigid state machine that rescued a weaker model last year can quickly turn into an artificial ceiling next year. The best harness engineers constantly audit their own code and ask what scaffolding they can safely delete."*
  - **Beat:** Plot the iconic crossover between a Thick Heuristic Harness and a Thin General Harness across model generations.
  - **Visuals:** Clean full-canvas SVG line chart (`Model Capability` on X-axis → `Real-World Reliability` on Y-axis):
    - `Amber` dashed curve (**Thick Heuristic Harness**): starts higher on early models, then bends flat into a hard horizontal cap labeled `Heuristic Ceiling`.
    - `Emerald` solid curve (**Thin General Harness**): starts lower, climbs steadily with every model release, and crosses decisively above the amber curve.
    - Handwritten `Caveat` annotation pointing to the crossover point: `"Yesterday's crutch becomes tomorrow's ceiling"`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  Reliability                                      / Thin Harness   |
    |     ^                                           /   (Emerald)      |
    |     |                             * Crossover /                    |
    |     |              --------------X-----------/--- Thick Harness    |
    |     |        -----/             /            (Heuristic Ceiling)   |
    |     |   ----/               ---/                                   |
    |     +---------------------------------------------------------->   |
    |         Early LLMs         Mid-Gen            Frontier LLMs        |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Chart axes visible immediately; on `"Bitter"` → `pop-in` SFX + `The Bitter Lesson` chart badge appears; on `"heuristics"` → `slide` SFX + amber Thick Harness curve draws and flattens; on `"reinforcement"` → `scale-up` SFX + emerald Thin Harness curve surges upward and crosses above; on `"ceiling"` → `marker-draw` SFX + handwritten annotation & crossover glow activate; on `"delete"` → `swish` SFX + two brittle scaffold tags strike through cleanly.

- **Paragraph 23 — Build Harnesses Meant to Shrink *(Spacious Two-Column Principle Beat — Single-line `SectionTitle`)*:**
  - **Voiceover:** *"So where should you actually invest your engineering effort? Focus on the timeless runtime primitives that never become obsolete when a smarter model drops. Fast sandboxes, clean tool interfaces, deterministic test suites, cache friendly context management, and honest benchmark evaluations get more valuable with every new model generation. Meanwhile, keep orchestration logic thin, modular, and easy to rip out. A great agent harness does not try to outthink the model. It gives the model a clean workspace, sharp tools, and immediate truth."*
  - **Beat:** Give engineers an actionable keep-vs-prune architectural guide. `{ keepAtEnd: true }`.
  - **Visuals:** Crisp single-line `SectionTitle` (`"Build Harnesses Meant to Shrink"`). Below, two generous open-canvas columns separated by a subtle vertical rule:
    - Left (`Emerald` — Invest Deeply / Timeless Primitives): 5 crisp `CheckRow`s (`Fast Sandboxes`, `Ergonomic Tool APIs`, `Deterministic Verifiers`, `Cache-Friendly Context`, `Real Benchmark Evals`).
    - Right (`Rose`/`Amber` — Keep Thin & Removable): 3 crossed-out/removable pills (`Hardcoded Multi-Step DAGs`, `Fragile Regex Parsers`, `Prompt-Hack Wrappers`).
    - Bottom open-canvas pull-quote: `Clean Workspace · Sharp Tools · Immediate Truth`.
  - **Motion & `cueFrame` cues:** On `"timeless"` → `slide` SFX + left column header glows emerald; on `"obsolete"` → `pop-in` SFX + first 3 CheckRows tick green; on `"evaluations"` → `success-ding` SFX + remaining 2 CheckRows tick green; on `"modular"` → `click-subtle` SFX + right removable column fades in cleanly; on `"truth"` → `chime-positive` SFX + bottom 3-word mantra lights up across the canvas.

---

## Chapter 08 — Recap & Outro (`08-outro`, paragraphs: 24–25)

**Goal:** Cement the "Model = Engine, Harness = Vehicle" mental model visually, then close with a warm, evergreen Spokio Studio CTA keeping YouTube's end-screen card zone unobstructed.

- **Paragraph 24 — The Complete Mental Model *(Spacious Synthesis Blueprint Beat — Single-line `SectionTitle`)*:**
  - **Voiceover:** *"If you remember one mental model, make it this. The language model is the engine, and the harness is the entire vehicle built around it. The loop and tool schemas act as the steering wheel. Context management and compaction keep the fuel line clean. Deterministic verifiers and sandboxes provide the brakes and roll cage. Sub-agents split heavy loads across fresh engines, and thin design ensures the chassis never slows the engine down. Upgrade the model for more power, but engineer the harness for real reliability."*
  - **Beat:** Unify all 6 chapters into one memorable, scannable radial blueprint.
  - **Visuals:** Crisp single-line `SectionTitle` (`"The Model Is the Engine. The Harness Is the Vehicle."`). Centered open-canvas blueprint diagram: glowing `LLM Engine` core in the middle, connected by clean radial spokes to all 6 recap badges lighting up one by one (`Steering: Loop & Tools`, `Fuel Line: Context & Cache`, `Brakes: Verifiers`, `Roll Cage: Sandbox`, `Fresh Engines: Sub-Agents`, `Light Chassis: Thin Design`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  The Model Is the Engine. The Harness Is the Vehicle.              |
    |                                                                    |
    |    [Loop & Tools]       [Context & Cache]       [Verifiers]        |
    |         (Steering)         (Fuel Line)           (Brakes)          |
    |                 \               |               /                  |
    |                  +--- [  LLM ENGINE Core  ] ---+                   |
    |                 /               |               \                  |
    |      [Sandbox]            [Sub-Agents]          [Thin Design]      |
    |      (Roll Cage)        (Fresh Engines)        (Light Chassis)     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Blueprint core + dimmed spokes visible immediately; on `"vehicle"` → `whoosh-soft` SFX + outer chassis ring draws; on `"steering"` → `pop-in` SFX + Loop & Tools badge lights up cyan; on `"fuel"` → `pop-in` SFX + Context & Cache lights up amber/cyan; on `"brakes"` → `magnetic-snap` SFX + Verifiers & Sandbox badges glow emerald; on `"reliability"` → `chime-positive` SFX + Sub-Agents & Thin Design complete the full blueprint glow.

- **Paragraph 25 — Spokio Studio Outro *(`<OutroScene />` — `{ keepAtEnd: true }`)*:**
  - **Voiceover:** *"If this breakdown gave you a clearer map of how real AI agents work under the hood, hit the like button, subscribe to Spokio Studio, and drop a comment sharing which harness layer you are building next. Thanks for watching, and see you in the next one."*
  - **Beat:** Clean Spokio Studio sign-off inviting likes, subscriptions, and comments while keeping YouTube's right-hand end-screen card zone unobstructed.
  - **Visuals:** Reusable `<OutroScene />` (`src/ui/OutroScene.tsx`, `{ keepAtEnd: true }` built-in) with brand lockup & CTA on the left and clean open canvas on the right for YouTube end-screen cards.
  - **Motion & `cueFrame` cues:** Driven cleanly by `<OutroScene />` across Beat 25's full clip window.
