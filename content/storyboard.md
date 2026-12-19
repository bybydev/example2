# Storyboard — LLM Structured Outputs Explained

- **Target length:** ~8–9 min finished (≈1,283 spoken words at ~175 words/min + clip/chapter padding + 2.0s brand sting) — calibrated with `mycli remotion doctor --storyboard`.
- **Audience:** Application and AI engineers shipping extraction, classification, agents, or tool calling who have hit broken JSON or schema edge cases in production.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (keep consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Valid tokens, schema, grammar rails, structured-output path
    - **Rose (`#FB7185`)** — Invalid tokens, broken JSON, masked-to-zero, failure modes
    - **Amber (`#F59E0B`)** — Trade-offs, schema subsets, reasoning cost, silent ignores
    - **Emerald (`#34D399`)** — Validated, schema-valid, production-ready outcomes
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & captions, `JetBrains Mono` (`mono`) for JSON, grammars, token chips, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Toolkit, not a fixed layout mold:** Build bespoke JSON/token/grammar graphics for this topic; do not clone the starter card grid. Use boxes sparingly and leave breathing room — diagrams, token bars, and code panels can sit directly on the open canvas.
  - **Multi-paragraph chapters & `< 40s` Chatterbox hard limit:** Every chapter uses multiple paragraphs except the hook, recap, and outro; every paragraph stays strictly under 40 seconds (~100 words max; target ~60–95 words).
  - **Include drafted voiceover text per beat:** Narration, visual layout, and `cueFrame()` words are reviewed together here; Step 2 extracts `content/voiceover.md` from these paragraphs with light TTS polish.
  - **Concise spatial choreography:** Each beat is written as *Start → On `"cue"` → reframe/reveal* (2–4 lines), not ASCII wireframes.
  - Use `<Stage>`'s default **transient chapter badge** (`0px` layout cost, fades out after `~2.5s`) — never pin a permanent header bar or legend strip across every chapter.
  - **Busy illustration beats** (token masks, compilers, provider matrices, charts, validation gates): **no `<SectionTitle>` header/eyebrow/subtitle** — let the diagram own the full canvas with labels inside the nodes/panels.
  - **Spacious thesis / recap beats:** keep a crisp single-line title only (no redundant narration subtitle).
  - **Progressive reveal & spatial reframing (no dimmed spoilers):** Open every beat visually alive on its first focal subject, then reveal panels, bars, and rows fresh (`opacity: 0 → 1`) on exact single-word `cueFrame()` cues while earlier elements glide/reframe — never pre-show future elements dimmed at `0.3` opacity. Pass `{ keepAtEnd: true }` to `sceneWindow()` on each chapter's last beat.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | Broken JSON → the token mask reframe (25–45s, < 60s) | ~84 | ~0:29 |
| 02 — The Schema Gap | `02-schema-gap` | 3 | Prompting vs. JSON mode vs. structured outputs | ~266 | ~1:31 |
| 03 — Grammar & Mask | `03-grammar-mask` | 3 | Schema → grammar → per-token mask; tokens & caching | ~277 | ~1:35 |
| 04 — Guarantees & Limits | `04-guarantees-limits` | 3 | Shape ≠ truth; schema subsets; reasoning penalty | ~288 | ~1:39 |
| 05 — Production Playbook | `05-production-playbook` | 3 | Design for reasoning; validate; choose the engine | ~263 | ~1:30 |
| 06 — Recap | `06-recap` | 1 | Grammar → mask → validate mental model | ~69 | ~0:24 |
| 07 — Outro | `07-outro` | 1 | Spokio Studio CTA | ~26 | ~0:09 (+ padding) |
| **Total** | **7 chapters** | **15 paras** | **Full explainer arc** | **~1,273** | **~7:00 spoken → ~8–9 min finished** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Land the pain in the first sentence, then reframe the fix from "better prompt" to "token mask" — aim for **25–45 seconds** and stay **under 60 seconds** so the brand sting lands early.

- **Paragraph 1 — Broken JSON vs. the Mask *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Ask a model for JSON and watch it improvise. It wraps the object in markdown fences, adds a trailing comma, or invents a field you never defined. So you write a stricter prompt, and it still happens. Here is the shift. The fix is not better wording. It is a mask. At every token, the decoder asks which tokens keep your schema valid, and sets the probability of every other token to zero. Valid JSON stops being a request. It becomes the only path."*
  - **Beat:** A broken response card self-destructs, then a glowing token mask sweeps it into schema-valid JSON. Frame 0 opens on the broken card, already visible and centered.
  - **Visuals & Choreography:** Full canvas, no title. **Start:** centered `CodePanel` (`response.json`) with three rose defects: markdown fence lines above/below, a trailing comma, and an invented `"confidence": 0.99` field. **On `"fences"`:** rose fence glyphs clamp the card while a `glitch-short` jitter runs. **On `"mask"`:** a horizontal token-grid lens sweeps down; invalid token chips fall to a `0.00` rail (rose), valid cyan chips survive. **On `"path"`:** the card snaps into a clean schema-valid object, a cyan path draws to a `200 OK` stamp, and a handwritten `Caveat` note reads "the only valid next token".
  - **Motion & `cueFrame` cues:** On `"fences"` → `glitch-short` SFX + fence glyphs; on `"mask"` → `power-down` SFX (trimmed) + token lens sweep; on `"path"` → `magnetic-snap` SFX + clean object snap + `200 OK`; final `success-ding` as the path locks. `{ keepAtEnd: true }` — calm, fully revealed under the brand sting wipe.

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — The Schema Gap (`02-schema-gap`, paragraphs: 2, 3, 4)

**Goal:** Separate three things viewers conflate: soft prompting, JSON mode, and schema-constrained structured outputs. Show what each one actually guarantees.

- **Paragraph 2 — Soft Constraints *(Full-Canvas Probability Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Under the hood, a language model is doing one thing, predicting the next token from a probability distribution. Nothing in that objective says the output must be JSON, or that a field named price must be a number. A prompt is a soft constraint. It nudges the distribution, but every token stays available. That is why the same prompt can work in testing and fail in production. The model is not ignoring you. It is sampling from everything it knows, and your format is only one signal in the context."*
  - **Beat:** Next-token probabilities stay mostly free; a prompt only nudges them. Sampling can still walk off the JSON path.
  - **Visuals & Choreography:** Full canvas. **Start:** centered prompt bubble above five horizontal token-probability bars (`{`, `"`, `The`, ```` ``` ````, `def`), all nonzero. **On `"objective"`:** a `NEXT TOKEN` label and probability axis fade in; bars settle into a distribution. **On `"nudges"`:** the prompt bubble glows cyan and the JSON-leaning bars rise slightly, but every bar stays alive. **On `"sampling"`:** a sampler die rolls and lands on the fence token; the output strip prints ```` ```json ```` in rose.
  - **Motion & `cueFrame` cues:** On `"objective"` → `data-blip` SFX + axis/bars; on `"nudges"` → `swish` SFX + gentle bar shift; on `"sampling"` → `error-buzz` SFX + fence token selected.

- **Paragraph 3 — JSON Mode Is Not Your Schema *(Full-Canvas Comparison Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"JSON mode looks like the fix, and it is a real improvement. The model is constrained to produce parseable JSON. But parseable is not the same as your schema. OpenAI's own docs put it plainly. JSON mode guarantees valid JSON, not schema adherence. The model can still rename a key, skip a required field, or return a string where you expected a number. You get something your parser accepts and your database rejects. JSON mode handles syntax. It says nothing about your contract."*
  - **Beat:** Left: JSON mode passes a parser. Right: the schema contract still fails on key name, required field, and type.
  - **Visuals & Choreography:** Full canvas, two columns. **Start:** left `CodePanel` (`JSON.parse ✓`) centered-left; right a compact `Card` titled `YOUR SCHEMA` with three contract rows (`price: number`, `currency: string`, `in_stock: boolean`). **On `"plainly"`:** the contract card draws its required-field checks. **On `"rename"`:** left JSON key `price` morphs to `cost`, rose strike on the contract row. **On `"skip"`:** `currency` vanishes from the object, amber missing-field flag. **On `"string"`:** `in_stock` flips to a string, rose type-mismatch flag. **On `"rejects"`:** both columns stamp `SYNTAX ✓` / `CONTRACT ✗`, parser check stays emerald while the DB icon turns rose.
  - **Motion & `cueFrame` cues:** On `"plainly"` → `pop-in` SFX + contract rows; on `"rename"` → `error-buzz` SFX + key morph; on `"string"` → `click-subtle` SFX + type flip; on `"rejects"` → `thud-low` SFX + split stamp.

- **Paragraph 4 — The Structured-Outputs Contract *(Full-Canvas Proof Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Structured outputs go one layer deeper. You send the schema with the request, and the provider guarantees the response will match it. OpenAI launched this in August, 2024, and reported a perfect score on their complex schema eval, up from under forty percent for an older model. Anthropic and Gemini now offer the same basic contract. The model still chooses the values, but the shape is enforced during generation. That distinction matters. The output is not cleaned up afterward. Invalid structure is never allowed to exist in the first place."*
  - **Beat:** A schema card enters the request; the response exits already shaped. A three-layer stack shows only the top layer locks structure; values remain model-chosen.
  - **Visuals & Choreography:** Full canvas. **Start:** schema card on the left feeding a provider pipeline; a response object exits right, already shaped. **On `"layer"`:** a 3-row stack (`prompt`, `JSON mode`, `structured outputs`) rises between them; only the top row locks with a cyan clamp. **On `"values"`:** the object's field values shimmer with a "model chooses" label while the keys/types stay rigid. **On `"afterward"`:** ghost invalid tokens approach the object and dissolve before entry; a compact `100% vs < 40%` eval bar pair slides in beneath the pipeline.
  - **Motion & `cueFrame` cues:** On `"layer"` → `slide` SFX + stack; on `"values"` → `data-blip` SFX + value shimmer; on `"afterward"` → `success-ding` SFX + dissolve + eval bars. `{ keepAtEnd: true }` — hold the shaped object and eval bars calmly into the chapter gap.

---

## Chapter 03 — Grammar & Mask (`03-grammar-mask`, paragraphs: 5, 6, 7)

**Goal:** Make the mechanism concrete: schema compiles to a grammar, grammar answers "is this token a valid prefix?", invalid logits are masked to zero, and the loop repeats token by token. Close on the tokenizer and compile-cache engineering details.

- **Paragraph 5 — Schema Becomes Grammar *(Full-Canvas Compiler Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Here is the mechanism. Your JSON Schema is not sent to the sampler as a checklist. It is compiled into a grammar, a formal set of rules that describes every valid string in your output language. For simple shapes, that grammar can be a finite state machine. For nested or recursive objects, providers like OpenAI use a context-free grammar, which can express recursion that a state machine cannot. Either way, the grammar knows what can legally come next. It turns your schema from documentation into an executable constraint."*
  - **Beat:** JSON Schema card enters a compiler, splits into an FSM rail and a recursive CFG loop, then exits as an executable grammar.
  - **Visuals & Choreography:** Full canvas. **Start:** centered `CodePanel` showing a small schema (`type: object`, `price: number`, `tags: string[]`). **On `"compiled"`:** the card feeds a compact `COMPILER` block with a turning gear; a grammar rail begins to draw on the right. **On `"recursive"`:** the rail splits into two lanes — a straight `FSM` path for the flat object and a looped `CFG` path around a `$ref` node that points back to itself; the loop pulses cyan. **On `"legally"`:** both lanes merge into a lit grammar strip stamped `EXECUTABLE CONSTRAINT`.
  - **Motion & `cueFrame` cues:** On `"compiled"` → `magnetic-snap` SFX + compiler; on `"recursive"` → `swish` SFX + split lanes + loop; on `"legally"` → `success-ding` SFX + merge/stamp.

- **Paragraph 6 — The Per-Token Mask *(Full-Canvas Token-Grid Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Now watch a single decode step. The model produces a probability for every token in its vocabulary. The engine asks the grammar a simple question. If I append this token to what we have already generated, is the result still a valid prefix? Tokens that fail are masked, their probability set to zero. The ones that pass keep their scores, and the model samples among them. Then the grammar advances, and the check runs again. That loop is the trick. Not one big validation at the end. A constraint applied thousands of times, token by token."*
  - **Beat:** A vocabulary grid with probability bars. Current prefix sits above it. Invalid tokens collapse to zero; valid tokens survive; the loop repeats on a new prefix.
  - **Visuals & Choreography:** Full canvas. **Start:** centered `CodePanel` prefix `{"name":` above a 5×4 token grid, each cell with a small bar. **On `"vocabulary"`:** every token cell and score appears; a `VOCABULARY` rail labels the grid. **On `"prefix"`:** the current prefix highlights cyan and a vertical cursor blinks at the end. **On `"masked"`:** invalid tokens (rose) animate their bars to `0.00` and fade to outline, while valid tokens (cyan) keep their bars; a `MASK` gate stamps the grid. **On `"loop"`:** the prefix updates to `{"name":"Ada",` and the grid re-runs three quick mask cycles, each with a fresh set of valid tokens, ending on a completed object.
  - **Motion & `cueFrame` cues:** On `"vocabulary"` → `tick-digital` SFX + grid; on `"prefix"` → `click-subtle` SFX + cursor; on `"masked"` → `power-down` SFX (trimmed) + bars to zero; on `"loop"` → `data-blip` SFX + three quick cycles.

- **Paragraph 7 — Tokens and Compile Caches *(Full-Canvas Engineering Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Two engineering details make this harder than it looks. First, models do not emit characters. They emit tokens, and a single token can span several characters, or half a field name. The grammar has to reason about token boundaries, not just text. Second, compiling a schema costs time. OpenAI says a typical schema takes under ten seconds on the first request, and complex ones can take a minute. After that, the compiled grammar is cached. Anthropic caches schemas for up to a day. So the first call is slow, and the rest are fast."*
  - **Beat:** Left: characters vs. tokens, with one token straddling a field name. Right: a compile timer that resolves into a cache badge.
  - **Visuals & Choreography:** Full canvas, two panels. **Start:** left tokenizer strip with `"price"` as character cells; right an empty `COMPILE` timer. **On `"span"`:** character cells group into colored token chips, showing one chip spanning `e":` and half the next key. **On `"boundaries"`:** a rose seam highlights the token boundary cutting through the field name; the grammar rail re-routes around the seam. **On `"cached"`:** the timer runs `0 → 10s` quickly and a cache cylinder lights; a small `first request` label attaches. **On `"day"`:** a `24h` badge drops onto the cache with `Anthropic` attribution.
  - **Motion & `cueFrame` cues:** On `"span"` → `swish` SFX + token grouping; on `"boundaries"` → `click-subtle` SFX + seam; on `"cached"` → `clock-tick` SFX (trimmed) + timer/cache; on `"day"` → `pop-in` SFX + 24h badge. `{ keepAtEnd: true }`.

---

## Chapter 04 — Guarantees & Limits (`04-guarantees-limits`, paragraphs: 8, 9, 10)

**Goal:** Break the "valid JSON means correct JSON" assumption, expose schema-subset silent ignores, then show the reasoning penalty and distribution distortion with real numbers.

- **Paragraph 8 — Shape, Not Truth *(Full-Canvas Limits Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Structured outputs guarantee shape. They do not guarantee truth. A schema can require an integer between one and five, and the model can still return the wrong integer. It can choose a valid enum value that is factually wrong. A plausible number can land in a field that should have been null. There are also hard stops. If the model refuses, or hits the token limit, you can get an incomplete response that never finishes the grammar. OpenAI tells developers to handle refusals and incomplete responses. Anthropic says only parse when the stop reason is end turn."*
  - **Beat:** A schema-valid object passes shape, then fails truth. Refusal and max-token truncation are shown as hard stops.
  - **Visuals & Choreography:** Full canvas. **Start:** centered valid JSON card (`"sentiment": "positive"`) with a large emerald `SHAPE ✓` stamp. **On `"truth"`:** an amber `TRUTH ?` stamp slams beside it and the card splits into two layers (shape / content). **On `"factually"`:** the value flips to `"negative"` with a rose underline and a factual counterexample label. **On `"finishes"`:** the JSON truncates mid-field, a rose `max_tokens` chip appears, and the grammar rail snaps unfinished. **On `"handle"`:** two stop-reason panels slide in (`end_turn` emerald vs `max_tokens` rose) with a `parse only on end_turn` note.
  - **Motion & `cueFrame` cues:** On `"truth"` → `camera-shutter` SFX + split stamp; On `"factually"` → `error-buzz` SFX + value flip; on `"finishes"` → `tape-stop` SFX (trimmed) + truncation; on `"handle"` → `pop-in` SFX + stop panels.

- **Paragraph 9 — The Schema Subset Trap *(Full-Canvas Provider Matrix — No `SectionTitle`)*:**
  - **Voiceover:** *"The second limit is the schema itself. Every provider supports a subset of JSON Schema, and the subsets do not match. OpenAI's strict mode requires every field to be required and forbids extra properties. Gemini ignores string length limits, property counts, and unique item checks during decoding. Its docs say to validate those in your application. llama dot c p p skips unsupported features silently, so a schema can look stricter than the grammar that actually runs. This is the quiet failure mode. You believe you enforced a rule, but the decoder never saw it."*
  - **Beat:** A support matrix across OpenAI, Anthropic, Gemini, and llama.cpp. Some constraints are enforced, some ignored, some skipped silently — then app-side validation catches the gap.
  - **Visuals & Choreography:** Full canvas matrix. **Start:** four provider columns (`OpenAI`, `Anthropic`, `Gemini`, `llama.cpp`) and three constraint rows (`minLength`, `uniqueItems`, `additionalProperties`). **On `"subset"`:** cells populate with `✓`, `✗`, and `ignored`; OpenAI's `additionalProperties` cell highlights as required-false. **On `"ignores"`:** Gemini's `minLength` and `uniqueItems` cells turn amber and get a strike-through; a small `not enforced at decode` label appears. **On `"validate"`:** a cyan validation shield slides under the matrix and catches the ignored constraints with `app-side check` labels. **On `"silently"`:** the llama.cpp row's unsupported cells fade to dotted outlines with a `skipped silently` tag.
  - **Motion & `cueFrame` cues:** On `"subset"` → `swish` SFX + matrix fill; on `"ignores"` → `error-buzz` SFX + amber strikes; on `"validate"` → `success-ding` SFX + shield; on `"silently"` → `pop-out` SFX + dotted fade.

- **Paragraph 10 — The Reasoning Cost *(Full-Canvas Chart + Key-Order Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Then there is the reasoning cost. A 2024 study called Let Me Speak Freely tested models on math and logic under different format restrictions. Performance dropped, and stricter formats dropped further. On a grade school math benchmark, Claude 3 Haiku fell from eighty six point five in plain text to twenty three point four with a schema constraint. The older GPT three point five model put the answer key before the reasoning key, so the model answered before it thought. A later paper showed greedy grammar masking can distort the model's distribution, producing grammatical but unlikely outputs."*
  - **Beat:** Grouped bars show the text-vs-JSON drop; key-order panels show why; a distribution curve shows greedy masking distorting likelihoods.
  - **Visuals & Choreography:** Full canvas. **Start:** centered grouped bar chart with two pairs (`Claude 3 Haiku` and `GPT-3.5`), text bars tall emerald, JSON bars short rose; axis `GSM8K accuracy`. **On `"benchmark"`:** bars grow to `86.5 → 23.4` and `76.0 → 49.3` with counters; a `Let Me Speak Freely, 2024` source tag drops in. **On `"answer"`:** two compact JSON panels slide in below — left `{"answer": ..., "reasoning": ...}` flagged rose `answer first`; right `{"reasoning": ..., "answer": ...}` flagged emerald `reason first`. **On `"greedy"`:** a probability curve appears at right; greedy grammar masking flattens and shifts the curve, with a `grammatical, but unlikely` label and a `Grammar-Aligned Decoding, NeurIPS 2024` tag.
  - **Motion & `cueFrame` cues:** On `"benchmark"` → `scale-down` SFX + bars/counters; on `"answer"` → `thud-low` SFX + key-order panels; on `"greedy"` → `glitch-short` SFX + curve distortion. `{ keepAtEnd: true }`.

---

## Chapter 05 — Production Playbook (`05-production-playbook`, paragraphs: 11, 12, 13)

**Goal:** Turn the mental model into three practical rules: design schemas for reasoning, validate semantics in code, and choose the right enforcement layer.

- **Paragraph 11 — Design for Reasoning *(Full-Canvas Schema-Order Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"So the first rule is to design the schema around how the model thinks. Put reasoning before the answer. Give the model room to work in a scratchpad field, or let a reasoning model think outside the grammar and constrain only the final answer. OpenAI's docs show a separate reasoning field for exactly this. Anthropic notes that thinking is not constrained by the output schema. And V L L M applies the grammar only after the reasoning boundary. If your schema forces a verdict in the first token, you are asking the model to skip its own computation."*
  - **Beat:** Field order flips from answer-first to reasoning-first; a scratchpad/thinking zone sits outside the grammar rails while only the final answer is constrained.
  - **Visuals & Choreography:** Full canvas. **Start:** centered schema field stack with `answer` at the top, clamped by a cyan grammar rail; the stack looks cramped. **On `"thinks"`:** the stack flips to `reasoning` then `answer` with a smooth vertical reorder and an emerald check; the rail loosens around the reasoning field. **On `"scratchpad"`:** a wide free-text `scratchpad` panel unfolds to the left, outside the rail. **On `"thinking"`:** a `thinking` bubble appears above it with an `unconstrained` label and a dashed border. **On `"verdict"`:** the final `answer` field locks inside the grammar with a cyan clamp, while the scratchpad stays open.
  - **Motion & `cueFrame` cues:** On `"thinks"` → `swish` SFX + field reorder; on `"scratchpad"` → `slide` SFX + panel; on `"thinking"` → `pop-in` SFX + bubble; on `"verdict"` → `success-ding` SFX + answer lock.

- **Paragraph 12 — Validate Semantics *(Full-Canvas Validation Gate — No `SectionTitle`)*:**
  - **Voiceover:** *"The second rule is to validate what the grammar cannot. Check business rules in code, ranges, cross-field consistency, dates, totals, permissions. Treat a schema-valid response as untrusted input. Handle refusals and truncation explicitly. If validation fails, retry with the specific error, not the same prompt again. Sending the error message back gives the model something concrete to fix. That turns a silent bad record into a recoverable event. The grammar handles syntax. Your application still owns correctness."*
  - **Beat:** A schema-valid object enters a validation gate; one business rule fails, the object loops back with a concrete error, then exits corrected.
  - **Visuals & Choreography:** Full canvas. **Start:** centered `VALID JSON` object entering a cyan gate with four check rows (`range`, `dates`, `cross-field`, `permissions`). **On `"validate"`:** the gate lights and the four checks begin scanning. **On `"untrusted"`:** a shield icon and `untrusted input` label attach to the object; the gate border turns amber. **On `"retry"`:** the `range` check flips rose with `price must be ≤ 500`, the object loops back along a return lane carrying the error message, then returns corrected. **On `"recoverable"`:** all four checks turn emerald and the object exits to a `DB` cylinder with a `validated` stamp.
  - **Motion & `cueFrame` cues:** On `"validate"` → `click-subtle` SFX + gate scan; on `"untrusted"` → `thud-low` SFX + shield; on `"retry"` → `swish` SFX + loop/error; on `"recoverable"` → `success-ding` SFX + DB exit.

- **Paragraph 13 — Choose the Enforcement Layer *(Full-Canvas Engine Landscape — No `SectionTitle`)*:**
  - **Voiceover:** *"The third rule is to pick the right enforcement layer. Hosted APIs give you schema support with no infrastructure, and they cache compiled grammars for you. Open weight stacks give you control. V L L M supports JSON, regex, choices, and full grammars through X grammar or Guidance. llama dot c p p uses its own grammar format. Outlines popularized the guided generation approach with finite state machines. The interfaces differ, but the mental model is the same. Schema in, grammar compiled, invalid tokens masked. Choose based on where the model runs, not on the logo."*
  - **Beat:** Hosted cloud panel vs. open-weight server panel; both converge into one pipeline strip.
  - **Visuals & Choreography:** Full canvas split. **Start:** two empty panels, `HOSTED` on the left (cloud outline) and `OPEN WEIGHT` on the right (server outline). **On `"hosted"`:** `OpenAI`, `Claude`, `Gemini` chips populate the cloud panel with a `managed cache` tag. **On `"control"`:** `V L L M`, `llama.cpp`, `Outlines` chips populate the server panel, each with a tiny interface tag (`json`, `grammar`, `FSM`). **On `"interfaces"`:** the tags expand into three mini cards showing the same three-step strip. **On `"same"`:** both panels merge into one wide strip `schema → grammar → mask`. **On `"logo"`:** a crossed-out logo badge is replaced by `where it runs`.
  - **Motion & `cueFrame` cues:** On `"hosted"` → `pop-in` SFX + cloud chips; on `"control"` → `power-up` SFX (trimmed) + server chips; on `"interfaces"` → `swish` SFX + interface cards; on `"same"` → `chime-positive` SFX + merge; on `"logo"` → `click-subtle` SFX + badge swap. `{ keepAtEnd: true }`.

---

## Chapter 06 — Recap (`06-recap`, paragraphs: 14)

**Goal:** Compress the whole video into three words and one mental model, with a spacious checklist beat that breathes before the outro.

- **Paragraph 14 — Grammar, Mask, Validate *(Spacious Checklist Beat — Single-Line Title)*:**
  - **Voiceover:** *"Let's recap. Structured outputs compile your schema into a grammar, and the decoder masks every token that would break it. That guarantees shape, not truth. JSON mode only guarantees parseable JSON. Schema subsets and silent ignores mean you still check in code. And because strict formats can hurt reasoning, put reasoning before the answer and keep validation outside the model. Three moving parts, one mental model. Grammar, mask, validate."*
  - **Beat:** Three centered cards — Grammar, Mask, Validate — resolve into one checklist; the SHAPE ✓ / TRUTH ? stamp returns as the through-line.
  - **Visuals & Choreography:** Spacious beat with a single-line `SectionTitle` `The mental model` (no subtitle). **Start:** three cards centered in a row, only `Grammar` lit cyan. **On `"shape"`:** the `SHAPE ✓ / TRUTH ?` split stamp settles above the row; `Mask` lights. **On `"validation"`:** `Validate` lights emerald, a check strip connects all three cards, and the row settles with clean bottom breathing room.
  - **Motion & `cueFrame` cues:** On `"recap"` → `pop-in` SFX + three cards; on `"shape"` → `camera-shutter` SFX + stamp; on `"validation"` → `success-ding` SFX + check strip. `{ keepAtEnd: true }`.

---

## Chapter 07 — Outro (`07-outro`, paragraphs: 15)

**Goal:** Close with a clean Spokio Studio CTA while leaving YouTube's right-hand end-screen card zone unobstructed.

- **Paragraph 15 — Spokio Studio Outro *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this helped, hit like, subscribe to Spokio Studio, and drop a comment below. Thanks for watching, and see you in the next one."*
  - **Visuals & Choreography:** `<OutroScene />` (`src/ui/OutroScene.tsx`) with the Spokio Studio lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left, keeping the right side clean open space for YouTube end-screen elements (no visible placeholder boxes).
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
