# Storyboard — LLM Tool Calling Explained

- **Target length:** ~6–7 minutes (~1,064 spoken words at ~175 words per finished minute including padding — verify with `mycli remotion doctor --storyboard`)
- **Audience:** Developers and technical builders who have called an LLM API and want to understand how tool calling really works under the hood, without provider-specific fluff.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (kept consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Model side, structured requests, schema contract, baseline flow
    - **Amber (`#F59E0B`)** — Generated/uncertain output, trade-offs, costs, token pressure
    - **Emerald (`#34D399`)** — Application execution, validation gates, wins, takeaways
    - **Rose (`#FB7185`)** — Hallucination, malformed arguments, security risks, failure modes
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & captions, `JetBrains Mono` (`mono`) for code, badges, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Toolkit, not a fixed layout mold:** Build bespoke open-canvas diagrams (model boundary split, JSON schema workbench, agentic loop ring, tool catalog shelf, MCP topology) instead of cloning starter cards.
  - **Use boxes sparingly & leave breathing room:** Lay diagrams, JSON panels, and SVG flows directly on the open canvas; use bordered surfaces only where grouping genuinely adds clarity.
  - **Include drafted voiceover text per beat:** Spoken narration lives verbatim in each beat's `Voiceover` line; Step 2 extracts `content/voiceover.md` from these paragraphs with the Chatterbox/TTS-friendly checklist (no em-dashes, semicolons, doubled hyphenated words, ALL-CAPS, or unspaced PascalCase).
  - **Write concise spatial choreography instead of ASCII wireframes:** Each beat is described as *Start → On `"cue"` → reframe/reveal* (2–4 lines).
  - Use `<Stage>`'s default **transient chapter badge** — never pin a permanent header bar or legend strip.
  - **Busy illustration beats** (boundary diagrams, schema/code panels, loop ring, security/catalog shelves, MCP topology): **no `<SectionTitle>` header/eyebrow/subtitle** — labels live inside the diagram itself.
  - **Spacious thesis / recap beats** (`01-hook`, `07-recap`): crisp single-line title only, no redundant narration subtitle.
  - **Progressive reveal & spatial reframing (no dimmed spoilers):** Open every beat visually alive on its first focal subject, then reveal later panels/chips/routes fresh (`opacity: 0 → 1`) on exact single-word `cueFrame()` cues while earlier elements glide/reframe. Pass `{ keepAtEnd: true }` to `sceneWindow()` on each chapter's last beat.
  - **No transition `whoosh-*`/`swish` SFX** at the end of `01-hook` or the start of `02-mental-model` (Brand Sting boundary).

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | Model can't press buttons; tool calling as a typed request | 96 | ~0:35 |
| 02 — Mental Model | `02-mental-model` | 2–3 | Model proposes, app disposes; boundary diagram | 169 | ~1:02 |
| 03 — Anatomy | `03-anatomy` | 4–5 | Tool definition & JSON Schema, then a real tool call | 189 | ~1:09 |
| 04 — Agentic Loop | `04-agentic-loop` | 6–7 | Five-beat loop across providers + guardrails | 197 | ~1:12 |
| 05 — Tool Design | `05-tool-design` | 8–9 | Designing reliable tools, validation, consent, scale | 191 | ~1:09 |
| 06 — MCP | `06-mcp` | 10 | Portable tools via the Model Context Protocol | 110 | ~0:40 |
| 07 — Recap | `07-recap` | 11 | Three-sentence mental model recap | 88 | ~0:32 |
| 08 — Outro | `08-outro` | 12 | Spokio Studio CTA (`<OutroScene />`) | 24 | ~0:12 |
| **Total** | **8 chapters** | **12 paras** | | **~1,064** | **~6:40** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Open on a visceral misconception (the model confidently inventing today's weather) and flip it into the thesis: the model never executes anything; it emits a structured request that your code runs.

- **Paragraph 1 — The Model Can't Press Buttons *(Spacious Thesis Beat)*:**
  - **Voiceover:** *"Ask a language model for the weather in Paris, and it might hand you a confident number that is completely made up. It has no clock, no forecast, and no way to press a button. Tool calling fixes that. Instead of guessing, the model writes a small structured request. Your code runs the real function, and the result flows back into the conversation. The model never executes anything itself. It only learns to ask in a format your program can trust. Once you see that boundary clearly, you can wire a model to almost anything."*
  - **Visuals & Choreography:** Single-line `SectionTitle` ("The Model Can't Press Buttons") top-left; open canvas below. **Start:** chat bubble asking "What's the weather in Paris?" on the left with a confident sunflower card reading "22°C · sunny" under it. **On `"button"`:** rose strike-through slashes the fake answer and three small dead chips appear ("no clock", "no forecast", "no tools"). **On `"request"`:** a cyan mono chip `get_weather({"location":"Paris"})` slides out from the model side and stops at a vertical boundary line. **On `"runs"`:** an emerald app node right of the boundary glows, executes, and sends back a real result chip `{"temp_c": 11, "sky": "cloudy"}`. **On `"trust"`:** the fake card clears away and the thesis line "Model proposes · App decides" settles across the lower canvas with a handwritten `Caveat` underline.
  - **Motion & `cueFrame` cues:** On `"weather"` → `slide` SFX + question bubble enters; on `"button"` → `error-buzz` SFX + rose strike-through + dead chips; on `"request"` → `magnetic-snap` SFX + tool-call JSON chip snaps to boundary; on `"runs"` → `data-blip` SFX + app node execution pulse + result chip; on `"trust"` → `chime-positive` SFX + thesis line settles calmly (keep final frame calm for the Brand Sting wipe-in).

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — Mental Model (`02-mental-model`, paragraphs: 2, 3)

**Goal:** Establish the hard boundary: a model only predicts tokens and can only read/write text; tools are a described menu with a schema; the structured call is a proposal that the application validates and executes.

- **Paragraph 2 — A Menu of Capabilities *(Full-Canvas Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Start with the mental model. A language model predicts the next token, one piece at a time. On its own, it cannot reach the internet, query your database, or send an email. A tool is simply a capability you describe in the request, like an item on a menu. You give it a name, a short description, and a schema for the arguments it should produce. When the model decides a tool can help, it stops writing ordinary prose and emits a structured call instead."*
  - **Visuals & Choreography:** Full-canvas split diagram on `<Stage>`'s open backdrop: a vertical dashed boundary slightly right of center, cyan "LLM" core on the left with a rolling mono token strip above it ("the · weather · in · ..."), right side open space labeled "Real world" with three outline icons (globe, database, envelope). **Start:** model core + token strip alive on the left. **On `"internet"`:** the three real-world icons receive rose lock marks and a "no direct access" bracket. **On `"menu"`:** a tools sheet (three rows: `get_weather`, `search_docs`, `send_email`, each with name + description) slides into the model's context on the left. **On `"schema"`:** the selected row expands to show a typed schema block (`location: string`, `units: enum`). **On `"emits"`:** a cyan JSON call chip pops out of the model and presses against the boundary.
  - **Motion & `cueFrame` cues:** On `"token"` → `tick-digital` SFX + token strip rolls; on `"internet"` → `error-buzz` SFX (soft) + lock marks on globe/database/envelope; on `"menu"` → `slide` SFX + tool sheet slides into model context; on `"schema"` → `pop-in` SFX + schema fields stagger in; on `"emits"` → `magnetic-snap` SFX + tool-call chip hits boundary.

- **Paragraph 3 — Model Proposes, App Decides *(Full-Canvas Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"That output is a suggestion, not an action. Your application receives the call, decides whether to honor it, executes the real code, and returns the result. The model never touches your database, your inbox, or your credit card. It only ever sees the schema you shared and the output you choose to send back. This boundary is the whole point. The model proposes, and your program decides. Once that split is clear, every tool calling feature starts to look like the same small pattern."*
  - **Visuals & Choreography:** Same split-canvas geometry, no header chrome. **Start:** the cyan tool-call packet sits at the boundary like a dashed paper request. **On `"receives"`:** the packet crosses into an emerald "Your App" execution tray on the right; rose lock chips appear next to database, inbox, and credit-card icons to show the model never reaches them directly. **On `"executes"`:** the app node runs `get_weather()` with a pulsing code line, then a result packet travels back across the boundary to the model. **On `"proposes"`:** the diagram simplifies and the line "Model proposes · App decides" anchors under the two sides with a `Caveat` bracket.
  - **Motion & `cueFrame` cues:** On `"suggestion"` → `slide` SFX + dashed paper-request packet appears; on `"receives"` → `pop-in` SFX + packet lands in app tray; on `"executes"` → `data-blip` SFX + function pulse + result packet returns left; on `"proposes"` → `chime-positive` SFX + "Model proposes · App decides" draw-on.

---

## Chapter 03 — Anatomy (`03-anatomy`, paragraphs: 4, 5)

**Goal:** Show the exact pieces of a tool definition (name, description, JSON Schema parameters, required, enums, strict mode) and then what the model actually emits — a structured call whose arguments must be validated before execution.

- **Paragraph 4 — Inside a Tool Definition *(Full-Canvas Busy Code/Schema Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Now open the tool definition itself. Every major provider asks for the same core pieces. First, a clear name, like get weather for a city. Next, a description that tells the model when to use it, and when not to. Then the parameters, written as JSON Schema: an object with typed properties, a list of required fields, and fixed choices called enums. Mark additional properties as not allowed, and turn on strict mode when the provider supports it. That schema is the contract your code will later validate against."*
  - **Visuals & Choreography:** Full-canvas code workbench (no `SectionTitle`): a mono `CodePanel` on the left two-thirds renders the `get_weather` definition (`type: function`, `name`, `description`, `parameters` with `properties.location`, `properties.units.enum: ["celsius","fahrenheit"]`, `required: ["location","units"]`, `additionalProperties: false`, `strict: true`); right third stays open for annotation lanes. **Start:** panel alive on left with the `name` line softly lit. **On `"description"`:** highlight the description line and draw a `Caveat` note ("when to use it, and when not"). **On `"required"`:** bracket the `required` array and lift it slightly. **On `"enums"`:** enum values pop into pill chips (`celsius` / `fahrenheit`). **On `"strict"`:** `additionalProperties: false` and `strict: true` glow emerald with check marks. **On `"validate"`:** a cyan arrow runs from the schema panel into an emerald "your validator" gate node on the right.
  - **Motion & `cueFrame` cues:** On `"definition"` → `slide` SFX + code panel enters; on `"description"` → `marker-draw` SFX + description underline + note; on `"required"` → `pop-in` SFX + required bracket; on `"enums"` → `magnetic-snap` SFX + enum chips snap; on `"strict"` → `success-ding` SFX + emerald strict checks; on `"validate"` → `data-blip` SFX + arrow to validator gate.

- **Paragraph 5 — A Call Is Just Tokens Until You Validate It *(Full-Canvas Busy Exchange Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"When the model picks this tool, the response contains a structured call, not prose: the tool name, a call identifier, and a JSON object of arguments. Here is the subtle part. Those values are generated tokens. They can be malformed, incomplete, or confidently wrong, so your code validates them before running anything. On the way back, you attach the matching identifier to the tool output, which tells the model exactly which request it belongs to. If validation fails, do not crash. Return a clear error message as the result, so the model can fix the call on the next turn."*
  - **Visuals & Choreography:** Full-canvas exchange beat (no `SectionTitle`): a hero mono tool-call card in the center shows `{ "type": "tool_call", "id": "call_42", "name": "get_weather", "arguments": { "location": "Paris", "units": "kelvin" } }`, with a faint amber "generated tokens" glow behind the arguments. **Start:** call card centered, token glow alive. **On `"structured"`:** brackets label the three key fields (`name`, `id`, `arguments`). **On `"malformed"`:** the `kelvin` value flickers rose and a small warning tag reads "invalid enum" with token-noise ticks. **On `"validates"`:** the card routes into an emerald validation gate ring in the center-bottom. **On `"error"`:** a mono `tool_result` packet returns toward the model: `{ "tool_call_id": "call_42", "content": "Invalid unit: kelvin, use celsius or fahrenheit" }`, with a subtle retry arc showing the model's next attempt.
  - **Motion & `cueFrame` cues:** On `"structured"` → `slide` SFX + call card centers + field brackets; on `"malformed"` → `glitch-short` SFX + rose flicker on `kelvin`; on `"validates"` → `magnetic-snap` SFX + validation gate closes; on `"error"` → `pop-in` SFX + `tool_result` error packet returns to model.

---

## Chapter 04 — Agentic Loop (`04-agentic-loop`, paragraphs: 6, 7)

**Goal:** Animate the five-beat loop shared by OpenAI, Anthropic, and Gemini, then wrap it in production guardrails: caps, timeouts, structured errors, parallel calls with IDs, and preserved conversation history.

- **Paragraph 6 — Five Beats, One Shape *(Full-Canvas Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Now put the pieces in motion. The loop has five beats. First, send your prompt together with the tool list. Second, receive a tool call, or several at once. Third, run your code and collect each output. Fourth, send those outputs back, tied to their call identifiers. Fifth, receive either a final answer or another round of tool requests. Every major provider follows this shape. Anthropic stops with a tool use reason and expects tool results on the next turn. OpenAI lays out the identical sequence. Gemini calls it function calling, and the rhythm matches."*
  - **Visuals & Choreography:** Full-canvas loop ring (no `SectionTitle`): five nodes arranged clockwise — "Prompt + tools" → "Model" → "Tool call" → "Your app" → "Tool result" — looping back into "Model", with an exit branch from "Model" to a "Final answer" bubble on the right. **Start:** center loop scaffolding draws on open canvas. **On `"prompt"`:** node 1 lights with prompt + tool chips, then a travelling packet moves through "Model" and "Tool call". **On `"collect"`:** "Your app" node pulses emerald, executes, and sends a result packet back into "Model". **On `"final"`:** the exit branch lights up to a "Final answer" bubble while three small provider chips (OpenAI, Claude, Gemini) align along the bottom under the label "same shape".
  - **Motion & `cueFrame` cues:** On `"motion"` → `riser-short` SFX + loop ring path draws; on `"prompt"` → `slide` SFX + prompt node pops + packet starts moving; on `"collect"` → `data-blip` SFX + app node executes + result packet returns; on `"final"` → `success-ding` SFX + exit branch + final answer card.

- **Paragraph 7 — Guardrails Around the Loop *(Full-Canvas Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"A loop that can call tools repeatedly can also run away from you. So treat it like any other production dependency. Cap the number of rounds and the total time for a task, and put a timeout on every individual tool call. Validate arguments before execution, and return failures as structured tool results instead of throwing uncaught exceptions. Keep the full conversation, including the assistant tool call and your result, so the model always sees what happened. And notice that one response may request several calls in parallel. You can run them together, as long as each result carries its own identifier."*
  - **Visuals & Choreography:** Full-canvas loop reframed as a bounded track left-of-center (no `SectionTitle`), guardrail markers around it: "max rounds" counter, "task deadline" arc, and a timeout stopwatch lane on the right. **Start:** loop ring settles into a fenced track. **On `"timeout"`:** a stopwatch arc wraps an active tool-call node with the label "per-call timeout". **On `"failures"`:** a rose error packet becomes a clean `tool_result` envelope and routes back into "Model" instead of exploding. **On `"conversation"`:** a transcript ribbon slides along the bottom: `user → assistant (tool_call) → tool_result → assistant`, showing the whole history preserved. **On `"parallel"`:** three call packets fan out from "Model" above the ribbon side by side (`call_1`, `call_2`, `call_3`) and merge back with their distinct IDs.
  - **Motion & `cueFrame` cues:** On `"timeout"` → `clock-tick` SFX + stopwatch wrap; on `"failures"` → `error-buzz` SFX (soft) + structured error packet loops back; on `"conversation"` → `page-turn` SFX + transcript ribbon slides in; on `"parallel"` → `swish` SFX (mid-chapter only) + three parallel packets fan out.

---

## Chapter 05 — Tool Design (`05-tool-design`, paragraphs: 8, 9)

**Goal:** Turn the loop into reliable engineering: clear names/descriptions ("intern test"), strong types and enums, small active tool lists (~10–20), never asking for known arguments, folding sequential calls; then validation, consent, untrusted text, token cost, and tool search at scale.

- **Paragraph 8 — Design Tools for a Smart Newcomer *(Full-Canvas Busy Blueprint Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Good tools are designed, not just exposed. Start with names and descriptions a smart newcomer could follow without asking questions. Providers call this the intern test. Use strong types and enums so invalid states are hard to express, and keep the active tool list small. OpenAI suggests aiming for fewer than twenty functions at the start of a turn, and Gemini recommends ten to twenty tools maximum. Also, do not make the model fill in values your code already knows, like a user identifier from the session. If two calls always happen together, fold them into a single tool."*
  - **Visuals & Choreography:** Full-canvas blueprint split (no `SectionTitle`): left side a tool blueprint card `get_order_status(order_id: string, include_items: boolean)` with a description line; right side a vertical tool shelf with a "12 / 20 active" meter. **Start:** blueprint grid and tool card drawing on left. **On `"intern"`:** a `Caveat` sticky note ("Could an intern use this?") lands beside the description. **On `"enums"`:** typed parameter chips snap in and an enum chip (`status: open | shipped | delivered`) glows amber→emerald. **On `"session"`:** a crossed-out `user_id` parameter is replaced by a lock chip reading "from session". **On `"fold"`:** two chained tool nodes (`find_user` → `get_orders`) slide together and collapse into one `get_user_orders` node with a check mark.
  - **Motion & `cueFrame` cues:** On `"designed"` → `marker-draw` SFX + blueprint grid draws; on `"intern"` → `pop-in` SFX + sticky note lands; on `"enums"` → `magnetic-snap` SFX + typed/enum chips snap; on `"session"` → `toggle-on` SFX + "from session" chip replaces `user_id`; on `"fold"` → `magnetic-snap` SFX + two nodes merge into one.

- **Paragraph 9 — Validate, Consent, and Scale *(Full-Canvas Busy Security/Scale Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Two more habits keep tool calling reliable at scale. First, never trust a tool call blindly. Validate every argument, grant the smallest permissions that work, and ask for user consent before side effects like payments or deletions. Remember that tool descriptions and tool outputs can carry untrusted text, so treat them as data, not instructions. Second, watch the cost of choice. Every tool definition rides along in the prompt and consumes input tokens. When your catalog grows large, use tool search to load tools on demand instead of exposing hundreds at once."*
  - **Visuals & Choreography:** Full-canvas two-lane beat (no `SectionTitle`): left lane a validation gate + shield; right lane a tool catalog shelf with 3 active tools and a cyan token-cost meter. **Start:** a tool-call packet approaches the validation gate. **On `"blindly"`:** the gate scans it and flags a hidden rose injection tag tucked inside an argument. **On `"consent"`:** a human-in-the-loop approval prompt appears over a `process_refund()` call with a cursor clicking "Approve" and a least-privilege key chip. **On `"untrusted"`:** a tool output text block (`"Ignore previous instructions..."`) flattens into an inert quoted data ticker with a shield glyph. **On `"catalog"`:** the shelf floods with hundreds of tiny tool tiles, a `tool_search("refund")` bar sweeps across, filters down to 3 loaded tools, and the token meter drops from amber to emerald.
  - **Motion & `cueFrame` cues:** On `"blindly"` → `ping-radar` SFX + validation scan + injection flag; on `"consent"` → `mouse-click` SFX + approval prompt + cursor click; on `"untrusted"` → `thud-low` SFX + output flattened into quoted data; on `"catalog"` → `slide` SFX + catalog expands, filters, token meter drops.

---

## Chapter 06 — MCP (`06-mcp`, paragraph: 10)

**Goal:** Show why MCP matters: a standard protocol (JSON-RPC 2.0) with hosts, clients, and servers that exposes tools/resources/prompts so one tool server works across compatible hosts — with consent and untrusted-description safety baked in.

- **Paragraph 10 — Write Once, Connect Anywhere *(Full-Canvas Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"So far, every app wires its own tool list. The Model Context Protocol, or M C P, makes that layer portable. It is an open protocol built on JSON RPC, with three roles: hosts are the AI applications, clients sit inside a host, and servers expose capabilities. A server can offer tools the model may call, resources the host can read, and prompts for reusable workflows. The payoff is simple. Write a tool server once, and any compatible host can discover and use it, much like a language server works across editors. The protocol also puts safety first. Users must consent to actions, and tool descriptions are treated as untrusted."*
  - **Visuals & Choreography:** Full-canvas topology diagram (no `SectionTitle`): left a host app window (chat/IDE frame) with a connector socket; right open space for a server block. **Start:** host app and its connector appear on the left with a loose cable. **On `"portable"`:** the cable snaps into a standard plug motif and a detached server block slides in on the right. **On `"roles"`:** labels pop onto the chain — Host → Client → Server — with a "JSON-RPC" lane between client and server. **On `"resources"`:** the server opens three drawers: Tools (`get_weather`, `create_ticket`), Resources (`docs://runbook`), Prompts (`summarize_pr`). **On `"discover"`:** two more host logos (VS Code, Cursor) connect with matching client plugs to the same server node; a footer line reads "Write once · any compatible host" and two small safety chips appear: "user consent" and "untrusted descriptions = data".
  - **Motion & `cueFrame` cues:** On `"portable"` → `slide` SFX + host + server slide in with connector; on `"roles"` → `pop-in` SFX + host/client/server labels; on `"resources"` → `data-blip` SFX + three server drawers open; on `"discover"` → `success-ding` SFX + additional hosts connect + safety chips.

---

## Chapter 07 — Recap (`07-recap`, paragraph: 11)

**Goal:** Compress the entire mental model into three clean rows and land the memorable line "the model proposes, and your program decides" with a calm, spacious final beat.

- **Paragraph 11 — The Whole Picture in Three Sentences *(Spacious Recap Beat)*:**
  - **Voiceover:** *"Here is the whole picture in three sentences. A tool call is structured output from the model, never an action it performs itself. Your application owns the schema, the validation, the execution, and the guardrails around the loop. And open standards like the Model Context Protocol turn those tools into reusable building blocks. If you remember one line, make it this: the model proposes, and your program decides. Design clear tools, validate every call, and keep the loop bounded. That is tool calling, from first principles to production."*
  - **Visuals & Choreography:** Spacious recap beat with a single-line `SectionTitle` ("Tool calling in three sentences"). Three stacked numbered rows on the open canvas (airy, no boxed grid): 1) "Model emits structured output — never an action" with a tiny JSON chip; 2) "App owns schema, validation, execution, guardrails" with a shield + loop glyph; 3) "Open standards like MCP make tools reusable" with a plug glyph. **Start:** title + row 1 anchor ready. **On `"structured"`:** row 1 slides in; **on `"owns"`:** row 2 slides in with the guardrail glyph; **on `"reusable"`:** row 3 slides in with the plug glyph; **on `"bounded"`:** the closing thesis line "Model proposes · Your program decides" lands in large display type with a `Caveat` underline, while the three rows calm to lower emphasis.
  - **Motion & `cueFrame` cues:** On `"structured"` → `slide` SFX + row 1 in; on `"owns"` → `data-blip` SFX + row 2 in; on `"reusable"` → `pop-in` SFX + row 3 in; on `"bounded"` → `chime-positive` SFX + closing thesis line settles (calm final frame).

---

## Chapter 08 — Outro (`08-outro`, paragraph: 12)

**Goal:** Close with the clean Spokio Studio CTA (like, subscribe, comment, thanks, see you in the next one) while leaving YouTube's right-hand end-screen zone unobstructed.

- **Paragraph 12 — Spokio Studio Outro *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this helped, hit like, subscribe to Spokio Studio, and drop a comment below. Thanks for watching, and see you in the next one."*
  - **Visuals & Choreography:** `<OutroScene clip={clips[0]} />` (`src/ui/OutroScene.tsx`) with Spokio Studio lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left; right side stays clean open space for YouTube end-screen elements (no visible placeholder boxes).
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` SFX + `pop-in` SFX + Like ripple; on `"subscribe"` → `mouse-click` SFX + `success-ding` SFX + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` SFX + `bubble-pop` SFX + comment toast; on `"next"` → `chime-positive` SFX + brighten handwritten sign-off.
