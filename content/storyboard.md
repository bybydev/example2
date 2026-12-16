# Storyboard — Why AI Hallucinates (It's Not a Bug)

- **Target length:** ~4:50 (8 paragraphs, ~733 spoken words at ~175 words per finished minute including padding) — calibrated from `content/plan.md`, not an arbitrary default.
- **Audience:** Developers, product builders, and technical professionals who use LLMs and need a durable mental model for trust. No ML math background assumed.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (keep consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — mechanism, model behavior, neutral explanation
    - **Amber (`#F59E0B`)** — incentives, trade-offs, "plausible but unverified"
    - **Emerald (`#34D399`)** — defenses, verification, wins
    - **Rose (`#FB7185`)** — hallucination, failure modes, warnings
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnail, `Inter` (`sans`) for body, `JetBrains Mono` (`mono`) for citations, scores, labels & counters, `Caveat` (`handwritten`) for margin notes.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Forensic-audit motif, not a card grid:** documents, evidence stamps, probability bars, grading sheets, and a defense stack laid directly on the open canvas. Use boxes only where grouping genuinely clarifies.
  - **No dimmed spoilers:** every element either belongs to the opening frame or enters fresh (`0 → 1`) on its spoken cue. Bare scaffolds (axes, empty document rules) are allowed; future answers are not.
  - **Start centered, then reframe:** each chapter opens on its first focal subject in the middle of the stage, then glides left/up as evidence panels or layers arrive.
  - **Full-canvas busy diagrams** (next-token loop, evidence dashboard, defense stack) omit `<SectionTitle>`; labels live inside the diagram.
  - **Spacious thesis beats** (`01-hook`, `06-recap`) use a crisp single-line title at most, never a redundant narration subtitle.
  - **Pass `{ keepAtEnd: true }`** on each chapter's final beat so the last frame sits calmly under the chapter gap and brand sting.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | Fabricated citation paradox + thesis reveal | ~100 | ~0:34 |
| 02 — Next Token | `02-next-token` | 2, 3 | Prediction loop, then the plausibility vs truth gap | ~180 | ~1:02 |
| 03 — Guessing Game | `03-guessing-game` | 4 | Binary grading + benchmark incentives | ~115 | ~0:39 |
| 04 — Reality Check | `04-reality-check` | 5 | Legal RAG, GSM-Symbolic, summarization leaderboard | ~115 | ~0:39 |
| 05 — Fixes | `05-fixes` | 6 | Grounding, abstention, semantic entropy, verification | ~130 | ~0:45 |
| 06 — Recap | `06-recap` | 7 | Receipt-style recap + thesis callback | ~65 | ~0:22 |
| 07 — Outro | `07-outro` | 8 | CTA-only `<OutroScene />` | ~28 | ~0:10 |
| **Total** | **7 chapters** | **8 paras** | **One thesis, five proof beats, one recap** | **~733** | **~4:31 + padding ≈ 4:50** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Open on a polished fabricated citation, name the phenomenon, then flip the "just a bug" explanation into the video's thesis in under 40 seconds.

- **Paragraph 1 — The Confident Fake *(Spacious Thesis Beat)*:**
  - **Voiceover:** *"Ask a chatbot for a court case that does not exist, and it will invent one, complete with a judge, a date, and a confident citation. Ask it to summarize a document, and it can add a fact that was never there. We call this hallucination, and the usual story is that it is a bug waiting for a bigger model. But the research says something stranger. Hallucination is not a random glitch. It is what happens when a system is trained to sound right, and rewarded for answering, even when it does not know."*
  - **Visuals & Choreography:** **Start:** centered chat prompt pill (`Find a court case on AI liability.`) above a wide 780×330 case-citation document card with docket number, judge, date, and holding lines; a mono cursor underline draws under the citation at frame 0. **On `"invent"`:** the citation line flashes amber and a rose `FABRICATED` stamp lands across the card (`thud-low`). **On `"call"`:** the card glides up-left and shrinks to ~58%; the word `HALLUCINATION` arrives center-right in giant display type with the line `confident text, not grounded in fact` and a rose underline (`glitch-short`). **On `"stranger"`:** the term reframes to a small header and two audit cards spring in below: `THE USUAL STORY: a bug waiting for a bigger model` and `WHAT THE RESEARCH SAYS: the training and grading pipeline` (`page-turn`). **On `"glitch"`:** the "bug" card gets a rose X and a `NOT A RANDOM GLITCH` label (`error-buzz`, low volume). **On `"rewarded"`:** the thesis banner lands: `TRAINED TO SOUND RIGHT` → `REWARDED FOR ANSWERING` with an incentive loop arrow and a handwritten Caveat note `even when it doesn't know`; keep this final state calm for the brand sting.
  - **Motion & `cueFrame` cues:** On `"invent"` → `thud-low` SFX + stamp; on `"call"` → `glitch-short` SFX + giant term reveal; on `"stranger"` → `page-turn` SFX + two audit cards; on `"glitch"` → `error-buzz` SFX + cross out the bug card; on `"rewarded"` → `chime-positive` SFX + thesis banner and handwritten note.

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — Next Token (`02-next-token`, paragraphs: 2, 3)

**Goal:** Show the next-token loop as a mechanism, then make the plausibility/truth gap visceral with one concrete wrong answer.

- **Paragraph 2 — The Prediction Loop *(Full-Canvas Busy Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"Every large language model is, at its core, a next-token predictor. Given the text so far, it estimates a probability for every possible next word, picks one, appends it, and repeats. Nothing in that loop checks a database. Nothing verifies a fact. The only training signal is whether the next word was likely in the text it saw. That is how a model learns grammar, style, and a surprising amount of trivia, all from one simple objective: make the observed text more probable."*
  - **Visuals & Choreography:** **Start:** a centered prompt card `The capital of Australia is` with a blinking mono caret and a small `NEXT TOKEN?` chip; the stage is otherwise open. **On `"predictor"`:** a circular four-node loop draws around the prompt (`PREDICT → SAMPLE → APPEND → REPEAT`) with curved cyan `<SvgPathDraw>` arrows and a central token card (`data-blip`). **On `"probability"`:** the loop glides left and a probability panel springs in on the right: four vertical bars for `Sydney`, `Canberra`, `Melbourne`, `Perth`, tallest bar amber, labeled `model's estimate (illustrative)` (`slide`). **On `"database"`:** a bottom strip of three verification icons (`database`, `shield-check`, `search`) gets rose strikethroughs and the label `no lookup · no fact check` (`error-buzz`, low). **On `"signal"`:** a left inset panel appears: `training signal = was the next word likely?` with mono formula `−log p(next token)` (`tick-digital`). **On `"objective"`:** the bottom line locks in: `Make observed text more probable.` with a cyan underline; hold all elements steady.
  - **Motion & `cueFrame` cues:** On `"predictor"` → `data-blip` SFX + loop arrows; on `"probability"` → `slide` SFX + distribution panel; on `"database"` → `error-buzz` SFX + crossed-out verification strip; on `"signal"` → `tick-digital` SFX + loss panel; on `"objective"` → `chime-positive` SFX + objective underline.

- **Paragraph 3 — Plausible Is Not True *(Full-Canvas Split Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"Now look at what that objective actually rewards. A sentence can be perfectly fluent and completely false. Plausibility and truth are different targets. A model that learns to maximize plausibility will sometimes produce a confident, well-formed sentence that happens to be wrong, and nothing in training marks that sentence as a failure. The loss only cares about the next word, not whether the claim survives a fact check. So the model becomes very good at sounding right, which is not the same skill as being right."*
  - **Visuals & Choreography:** **Start:** centered on a large typeset sentence card: `Sydney is the capital of Australia.` in Space Grotesk with a soft cyan glow; a small `next-word likelihood: HIGH` chip sits above it. **On `"rewards"`:** the likelihood chip flips green while a separate rose chip `fact check: not run` appears beside it (`tick-digital`). **On `"fluent"`:** a cyan calligraphic underline sweeps under the sentence and a `FLUENT` label docks to its left (`marker-draw`). **On `"targets"`:** the canvas splits into two vertical lanes: left `PLAUSIBLE` (cyan), right `TRUE` (emerald, dashed border); the sentence stays in the left lane while the right lane shows an empty `requires evidence` slot (`slide`). **On `"wrong"`:** a rose `WRONG` tag stamps onto the sentence, the left lane glows, the right lane stays untouched (`glitch-short`, low). **On `"skill"`:** a bottom takeaway bar lands: `Sounding right ≠ being right` with two small badges (`sound` vs `truth`); keep this final state calm.
  - **Motion & `cueFrame` cues:** On `"rewards"` → `tick-digital` SFX + likelihood/fact-check chips; on `"fluent"` → `marker-draw` SFX + underline; on `"targets"` → `slide` SFX + two lanes; on `"wrong"` → `glitch-short` SFX + WRONG stamp; on `"skill"` → `chime-positive` SFX + takeaway bar.

---

## Chapter 03 — Guessing Game (`03-guessing-game`, paragraphs: 4)

**Goal:** Explain why training and grading push a model toward confident guessing, using a binary-classification overlap and a benchmark scoreboard.

- **Paragraph 4 — The Test-Taker *(Full-Canvas Busy Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"Scale that up, and the incentives get worse. Researchers at OpenAI analyzed the modern training pipeline and reached an uncomfortable conclusion. Hallucinations start as errors in binary classification. If a model cannot tell a fact from a falsehood, statistical pressure pushes it toward a guess. Then reinforcement learning adds another push. Most benchmarks grade the final answer as right or wrong. Saying I am not sure earns nothing. A guess at least has a chance. So the model learns to be a good test taker. It guesses when uncertain, and it sounds confident, because confidence is what gets rewarded. The paper calls this an epidemic of penalizing uncertainty."*
  - **Visuals & Choreography:** **Start:** centered on a clean exam sheet card `Question: When did the treaty take effect?` with two answer rows, `I don't know` (grey, 0 points) and `Confident guess` (amber, `0 or 1 point`), plus a small `GRADER` stamp in the corner. **On `"researchers"`:** a source tab slides in above-left: `OpenAI · Why Language Models Hallucinate (2025)` with a paper icon (`page-turn`). **On `"binary"`:** the exam sheet glides left and a binary decision map appears center-right: a vertical boundary with `FACT` on one side, `FALSEHOOD` on the other, and an overlapping amber lens labeled `can't distinguish`; a coin sits in the overlap (`magnetic-snap`). **On `"pushes"`:** the coin flips and lands on `GUESS`, an arrow points to `answer anyway` (`tick-digital`). **On `"benchmarks"`:** a leaderboard panel springs in on the far right: three rows `Model A 82%`, `Model B 80%`, `Abstain 0%`, with the abstain row rose and greyed (`slide`). **On `"confident"`:** a confidence gauge needle snaps to `95%` above the leaderboard and a label reads `confidence is graded · calibration is not` (`scale-up`, trimmed). **On `"epidemic"`:** a bottom grid of nine small answer cards flips from `?` to confident one-line answers, rose tint spreading left to right (`riser-short`, trimmed low). Final state: a quote card at bottom center `“An epidemic of penalizing uncertainty.” — OpenAI, 2025`; keep it calm.
  - **Motion & `cueFrame` cues:** On `"researchers"` → `page-turn` SFX + source tab; on `"binary"` → `magnetic-snap` SFX + decision map; on `"pushes"` → `tick-digital` SFX + coin lands on GUESS; on `"benchmarks"` → `slide` SFX + leaderboard; on `"confident"` → `scale-up` SFX (trimmed) + 95% gauge; on `"epidemic"` → `riser-short` SFX (trimmed low) + answer-card grid and quote.

---

## Chapter 04 — Reality Check (`04-reality-check`, paragraphs: 5)

**Goal:** Prove that scale and retrieval reduce but do not eliminate hallucination, with three verified evidence panels.

- **Paragraph 5 — The Evidence Board *(Full-Canvas Evidence Dashboard — No `SectionTitle`)*:**
  - **Voiceover:** *"This is not a small-model problem. A Stanford study tested legal research tools built on retrieval, systems specifically marketed as eliminating hallucinations. They still hallucinated between 17 and 33 percent of the time. Retrieval helped. It did not eliminate the failure. Math tells a similar story. When researchers changed the numbers in grade school word problems, accuracy dropped across every state-of-the-art model. Add one irrelevant sentence, and performance fell by up to 65 percent. The models were not reasoning from first principles. They were matching patterns to problems they had seen. And on a public summarization benchmark, even the best models still hallucinate in a few percent of summaries."*
  - **Visuals & Choreography:** **Start:** centered legal evidence panel (~720×560): a legal memo card with a highlighted citation, a rose gauge reading `17–33%`, and the footer `Stanford · legal RAG tools`; a thin scan line moves across it at frame 0. **On `"study"`:** the panel header `HALLUCINATION-FREE?` and source stamp `Magesh et al., 2024` land (`camera-shutter`). **On `"legal"`:** scales-of-justice icon and the citation line light up rose (`pop-in`). **On `"built"`:** a compact RAG loop (`source docs → retriever → model`) draws around the memo, with an emerald `helps` check and a rose `doesn't eliminate` warning (`magnetic-snap` + `ping-radar` low). **On `"numbers"`:** the legal panel glides left and a math panel springs in center: an accuracy line chart with a cliff, `GSM-Symbolic` label, and a big `−65%` badge (`scale-down`). **On `"irrelevant"`:** a single clause chip `one irrelevant sentence` drops into the problem card and the line chart drops off the cliff (`thud-low`). **On `"reasoning"`:** a two-row verdict appears under the chart: `reasoning from first principles` (emerald, crossed out) and `matching patterns` (amber, checked) (`error-buzz`, low). **On `"benchmark"`:** a third panel slides in on the right: a 5×6 grid of tiny summary cards, one flagged rose, with `even the best models` and `a few %` labels (`data-blip`). **On `"summaries"`:** all three panels settle into one balanced evidence row with source footnotes at the bottom; keep this final state calm.
  - **Motion & `cueFrame` cues:** On `"study"` → `camera-shutter` SFX + source stamp; on `"legal"` → `pop-in` SFX + citation highlight; on `"built"` → `magnetic-snap` + `ping-radar` (low) SFX + RAG loop; on `"numbers"` → `scale-down` SFX + math panel; on `"irrelevant"` → `thud-low` SFX + clause chip and cliff drop; on `"reasoning"` → `error-buzz` SFX + verdict rows; on `"benchmark"` → `data-blip` SFX + summary grid; on `"summaries"` → `chime-positive` SFX (low) + balanced final row.

---

## Chapter 05 — Fixes (`05-fixes`, paragraphs: 6)

**Goal:** Build a four-layer defense stack that turns an invisible failure into a visible, checkable one.

- **Paragraph 6 — The Defense Stack *(Full-Canvas Layered Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"So what actually helps? First, grounding. Give the model the source text and require it to answer only from that text, with citations you can check. Second, teach it to abstain. Train and grade models so that admitting uncertainty scores better than a confident guess. Third, measure uncertainty. Semantic entropy samples several answers and clusters them by meaning. If the meanings disagree, the model is probably confabulating. Across thirty task and model combinations, that signal detected errors far better than raw token confidence. Finally, verify. Treat every output as a draft: check the citation, open the source, run the code. None of these fixes make hallucination impossible. They make it visible, and that is the difference between a useful tool and a liability."*
  - **Visuals & Choreography:** **Start:** a single centered layer card `01 · GROUNDING` with a source-document icon and a citation check, framed as the base of a stack. **On `"grounding"`:** the card expands to show `answer only from the source` and `citations you can check` (`pop-in`). **On `"abstain"`:** Layer 2 stacks above it: a scorecard with `I don't know  +1` in emerald and `confident guess  0` in rose; the whole stack glides up to stay centered (`success-ding`, low). **On `"entropy"`:** Layer 3 appears: five sampled answer chips fan out above the stack, labeled `semantic entropy` (`data-blip`). **On `"clusters"`:** the five chips snap into two meaning clusters, one emerald, one rose, with a `disagreement = warning` tag (`magnetic-snap`). **On `"verify"`:** Layer 4 lands on top: a checklist `citation ✓  source ✓  code ✓` with a human eye icon (`tick-digital`). **On `"visible"`:** a beacon on the top layer lights up and a label reads `failure made visible` (`ping-radar`, trimmed low). **On `"liability"`:** the stack is enclosed by a shield outline and a bottom banner reads `useful tool  >  liability`; keep the final frame calm.
  - **Motion & `cueFrame` cues:** On `"grounding"` → `pop-in` SFX + expanded layer; on `"abstain"` → `success-ding` SFX (low) + scorecard layer; on `"entropy"` → `data-blip` SFX + sample chips; on `"clusters"` → `magnetic-snap` SFX + meaning clusters; on `"verify"` → `tick-digital` SFX + checklist layer; on `"visible"` → `ping-radar` SFX (trimmed low) + beacon; on `"liability"` → `chime-positive` SFX + shield and banner.

---

## Chapter 06 — Recap (`06-recap`, paragraphs: 7)

**Goal:** Recap the causal chain in four receipt lines, then stamp the thesis callback: hallucination is the bill for optimizing plausibility.

- **Paragraph 7 — The Bill *(Spacious Recap Beat)*:**
  - **Voiceover:** *"Here is the short version. Models predict plausible text, not true text. Training and benchmarks reward confident answers over honest uncertainty. Scale helps, but it does not change the objective. Grounding, abstention, uncertainty detection, and human verification are how you make the failure visible. Hallucination is not a ghost in the machine. It is the bill for optimizing for plausibility."*
  - **Visuals & Choreography:** **Start:** centered receipt card (~760×620) with a serrated top edge, mono header `THE BILL`, and a dashed divider; a small `FOR: LLM OUTPUT` line is already present at frame 0. **On `"plausible"`:** line 1 prints: `plausible text, not truth` with a cyan token icon (`tick-digital`). **On `"reward"`:** line 2 prints: `confident answers, rewarded` with an amber score icon (`tick-digital`). **On `"objective"`:** line 3 prints: `scale ≠ new objective` with a scale icon (`tick-digital`). **On `"visible"`:** line 4 prints: `ground · abstain · measure · verify` with an emerald shield icon (`tick-digital`). **On `"bill"`:** the total row lands in giant type: `TOTAL: optimizing for plausibility` with a rose `PAID IN CONFIDENCE` stamp (`thud-low`); the receipt settles and holds calmly.
  - **Motion & `cueFrame` cues:** On `"plausible"` → `tick-digital` SFX + line 1; on `"reward"` → `tick-digital` SFX + line 2; on `"objective"` → `tick-digital` SFX + line 3; on `"visible"` → `tick-digital` SFX + line 4; on `"bill"` → `thud-low` SFX + total row and stamp.

---

## Chapter 07 — Outro (`07-outro`, paragraphs: 8)

**Goal:** Close with a clean Spokio Studio CTA while leaving YouTube's right-hand end-screen card zone unobstructed.

- **Paragraph 8 — Spokio Studio Outro *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this helped, hit like, subscribe to Spokio Studio, and drop a comment below. Thanks for watching, and see you in the next one."*
  - **Visuals:** `<OutroScene />` (`src/ui/OutroScene.tsx`) with the Spokio Studio lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left, keeping the right side clean open space for YouTube end-screen elements (no visible placeholder boxes). No `<SectionTitle>` chrome; the Stage's transient chapter badge fades out.
  - **Motion & `cueFrame` cues:** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
