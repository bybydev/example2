# Storyboard — Pretraining Explained

- **Target length:** ~5:50–6:15 (~975 spoken words at ~175 wpm plus lead/tail, chapter gaps, and the 2.0s brand sting; natural depth for a tight technical explainer).
- **Audience:** Developers and AI-curious engineers who use LLM APIs or open-weight models and know basic token/Transformer concepts, but have not seen how a base model is actually trained.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (keep consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Primary objective, architecture, baseline path
    - **Amber (`#F59E0B`)** — Data, compute budget, trade-offs, cost pressure
    - **Emerald (`#34D399`)** — Wins, quality gains, reliable systems, takeaways
    - **Rose (`#FB7185`)** — Failure modes, bottlenecks, hard ceilings, warnings
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & captions, `JetBrains Mono` (`mono`) for code, badges, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Toolkit, not a fixed layout mold:** Every beat gets bespoke blueprint-style graphics (token chips, loss curves, data funnel, MoE router, GPU mesh) laid directly on `<Stage>`'s open grid backdrop with generous negative space. Boxes only where grouping or contrast genuinely helps.
  - **Orientation & choreography:** Open every beat visually alive on its first focal subject, centered and balanced. Reveal subsequent subjects fresh on exact `cueFrame()` words while earlier elements glide/reframe smoothly. Never pre-show future elements at dimmed opacity.
  - **Busy illustration beats:** no `<SectionTitle>` chrome. Labels live inside the diagrams and panels. Keep critical small text out of the bottom `~60px` and respect the transient chapter badge (`top: 26`) during the first `~2.5s`.
  - **Spacious thesis beats:** crisp single-line `<SectionTitle align="center">` tightly grouped above the opening visual, and every chapter's last beat uses `sceneWindow(..., { keepAtEnd: true })`.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | ---: | --- | ---: | ---: |
| 01 — The Hook | `01-hook` | 1 | Simple next-token loop vs. massive scale | 86 | ~0:30 |
| 02 — Next-Token Prediction | `02-objective` | 2 | Objective, self-supervision, Transformer stack, compression | 167 | ~0:59 |
| 03 — Data Is the Product | `03-data` | 2 | Curation funnel, Llama 3 data mix, FineWeb evidence, tokenizer | 165 | ~0:58 |
| 04 — Scaling Laws | `04-scaling` | 2 | Kaplan vs. Chinchilla, 20 tokens/param, intentional overtraining | 181 | ~1:04 |
| 05 — Training at Scale | `05-systems` | 2 | Mixture of Experts, 4D parallelism, precision, reliability | 177 | ~1:03 |
| 06 — The Base Model | `06-base-model` | 1 | Base model vs. post-training and inherited ceiling | 99 | ~0:35 |
| 07 — Recap & Outro | `07-outro` | 2 | Four-part recap + Spokio Studio CTA (separate paragraphs) | 102 | ~0:37 |
| **Total** | **7 chapters** | **12 paras** | **977 spoken words** | **977** | **~5:50** |

---

## Chapter 01 — The Hook (`01-hook`, paragraphs: 1)

**Goal:** Hook the viewer with the paradox of a one-line objective running at trillion-token, thousand-GPU scale, define pretraining, and hand off calmly to the brand sting.

- **Paragraph 1 — The Prediction Loop at Scale *(Spacious Thesis Beat with Focal Prediction Card)*:**
  - **Voiceover:** *"Every frontier language model you have used started the same way: predict the next token, over and over, across trillions of tokens of text. No human labels, no reward model, just one objective and an enormous pile of data. That simple loop is pretraining, and it is where a model picks up most of its knowledge, its fluency, and its reasoning patterns. So why does it take thousands of GPUs and months of engineering? Because keeping that prediction loop alive at scale is the real challenge."*
  - **Visuals & Choreography:** Frame 0 is alive with a centered next-token card: token chips `The · cat · sat · on · the · ?` above three probability bars (`mat` cyan, `floor`, `sofa`). On `"predict"` the `mat` bar fills and locks into the blank with a cyan→emerald snap. On `"pretraining"` the card compacts upward and a definition strip appears (`PRETRAINING = next-token prediction at scale`) with a flowing token ribbon behind it. On `"engineering"` a three-chip strip springs in below: `15.6T tokens` (amber, Llama 3 405B), `16K H100 GPUs` (cyan), `54 days` (emerald). On `"challenge"` a rose pulse rings the GPU/scale chips with a handwritten Caveat note: `simple loop, brutal scale`. Hold calm to hand off to the sting.
  - **Motion & `cueFrame` cues:** On "predict" → pop-in SFX + lock next-token bar; On "pretraining" → slide SFX + definition strip; On "engineering" → data-blip SFX + three stat chips; On "challenge" → chime-positive SFX + rose scale ring and handwritten note.

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — Next-Token Prediction (`02-objective`, paragraphs: 2)

**Goal:** Demystify the pretraining objective and the decoder-only Transformer, then land the compression framing that makes next-token prediction feel inevitable.

- **Paragraph 2 — One Sentence, Many Training Examples *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"During pretraining, the model reads a sequence of tokens and tries to guess what comes next. At every step it outputs a probability for each token in its vocabulary, and the loss function rewards putting high probability on the actual next token. That is cross entropy. One sentence creates dozens of training examples, because each position is its own prediction problem. The labels are not written by humans. They are simply the next tokens in the text itself."*
  - **Visuals & Choreography:** Start centered on six large token chips (`The · cat · sat · on · the · mat`) on the open grid. On `"sequence"` the chips align into a horizontal strip with position indices `1..6`, and a sliding prediction window sweeps left to right showing a probability column above each next token. On `"entropy"` the strip lifts slightly and a centered display equation appears below it: `L = −(1/T) Σ log p(x_t | x_<t)` with a live loss readout ticking down and a `CROSS-ENTROPY` pill. On `"labels"` the strip fans into stacked input→target pairs (`The cat → sat`, `cat sat → on`, `sat on → the`, …) with an emerald `labels = next token` badge and a crossed-out `human annotators` chip. End calm with the task framed as self-supervised.
  - **Motion & `cueFrame` cues:** On "sequence" → slide SFX + token strip and sliding window; On "entropy" → pop-in SFX + display equation and loss readout; On "labels" → data-blip SFX + stacked target pairs and badge.

- **Paragraph 3 — Inside the Transformer to a Compression Engine *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"That predictor is a decoder-only Transformer. Tokens become embeddings, flow through dozens to more than a hundred stacked blocks, where attention mixes information from earlier tokens and a feed-forward network transforms each representation. A final projection turns the last hidden state into logits over the vocabulary. Backpropagation then nudges billions of parameters, gradually lowering the loss. So what is the model really learning? A strong next-token predictor is really a compression engine: to predict text well, it has to internalize grammar, facts, style, and a surprising amount of reasoning."*
  - **Visuals & Choreography:** Start centered on the left edge of a horizontal architecture flow: `tokens → embedding → stacked blocks → logits → loss`. On `"embeddings"` the `cat` token chip drops into a column of cyan embedding bars that flows into the stack. On `"attention"` the central `×N blocks` card expands to show an `Attention` panel (curved arcs linking `sat` back to `cat` and `The`) beside a `Feed-Forward` panel, with a `80–126 layers` badge and a soft pulse sweeping through the stack. On `"logits"` a vocabulary column springs up on the right with top token probabilities lighting up and a small backprop arrow running right-to-left while a loss sparkline eases downward. On `"compression"` the whole flow compresses toward center into a compression gauge/engine icon and four emerald chips spring in underneath: `Grammar`, `Facts`, `Style`, `Reasoning`. Hold calm.
  - **Motion & `cueFrame` cues:** On "embeddings" → pop-in SFX + token-to-vector bars; On "attention" → magnetic-snap SFX + attention arcs and layer badge; On "logits" → data-blip SFX + vocabulary probabilities and backprop arrow; On "compression" → success-ding SFX + four learned-skill chips.

---

## Chapter 03 — Data Is the Product (`03-data`, paragraphs: 2)

**Goal:** Show that pretraining quality is mostly decided before training starts, then back it with FineWeb evidence and the tokenizer's role.

- **Paragraph 4 — From Crawl to Curriculum *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Scale alone is not enough. Raw web text is noisy, duplicated, and full of boilerplate, so much of the work happens before a single GPU turns on. A typical pipeline extracts text from crawls, then removes near duplicates with techniques like MinHash, strips navigation junk, and filters for quality using heuristics and trained classifiers. Teams also decontaminate benchmarks and tune the data mix. Meta's Llama 3, for example, was built from roughly fifty percent general knowledge, twenty-five percent math and reasoning, seventeen percent code, and eight percent multilingual text."*
  - **Visuals & Choreography:** Start centered on a single messy raw-web card (`Common Crawl · raw HTML`) speckled with boilerplate, duplicate-page, and nav-junk tags. On `"duplicates"` the card glides left and pipeline nodes appear in sequence: `Extract text` → `Near-dedup (MinHash)` (duplicate cards collapse and drop away). On `"classifiers"` two more nodes spring in: `Heuristics` and `Quality classifier` (score gauge climbing), with a `Decontaminate benchmarks` chip lighting underneath and junk tags falling away. On `"mix"` the pipeline compresses upward and a wide `StackedBar` fills the lower canvas: `General knowledge 50%` (cyan), `Math & reasoning 25%` (amber), `Code 17%` (emerald), `Multilingual 8%` (neutral), labeled `Llama 3 data mix · Meta (2024)`. End calm.
  - **Motion & `cueFrame` cues:** On "duplicates" → slide SFX + extract and MinHash nodes; On "classifiers" → pop-in SFX + filter nodes and gauge; On "mix" → chime-positive SFX + animated data-mix bar.

- **Paragraph 5 — Quality Pays Off, and the Tokenizer Matters *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"The payoff is real. Hugging Face's FineWeb project turned 96 Common Crawl snapshots into 15 trillion tokens, and its 1.3 trillion token educational subset, FineWeb-Edu, produced models that scored much better on knowledge and reasoning tests. The tokenizer matters too. Modern models split text into roughly 100,000 subword tokens, so the same word count can mean different compute costs. In pretraining, better data is not a nice bonus. It is often the cheapest performance gain available."*
  - **Visuals & Choreography:** Start centered on a wide two-stage funnel: `96 Common Crawl snapshots → FineWeb 15T tokens`. On `"payoff"` the funnel lights cyan and the `15T tokens` readout counts up. On `"educational"` the funnel's right end branches into an emerald highlighted `FineWeb-Edu · 1.3T tokens` stream, with two benchmark bars (`Knowledge`, `Reasoning`) rising beside it and a `better` delta badge. On `"tokenizer"` the funnel compresses to the upper-left and a right-hand tokenizer panel springs in: the word `unbelievable` splits into subword chips `un | believ | able`, with a `≈100K vocab` counter and two sentence-cost rows showing the same word count mapping to different token counts. On `"cheapest"` a bottom callout strip slides in: `Better data = cheapest performance gain` in emerald with a small cost-down arrow; source caption `FineWeb · Penedo et al. (2024)`. Hold calm.
  - **Motion & `cueFrame` cues:** On "payoff" → scale-up SFX + token counter; On "educational" → chime-positive SFX + FineWeb-Edu branch and benchmark bars; On "tokenizer" → click-subtle SFX + subword-splitting panel; On "cheapest" → pop-in SFX + bottom takeaway strip.

---

## Chapter 04 — Scaling Laws (`04-scaling`, paragraphs: 2)

**Goal:** Explain how labs decide model size vs. token count, the Kaplan→Chinchilla correction, and why modern models intentionally train far past compute-optimal.

- **Paragraph 6 — Kaplan vs. Chinchilla *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Before spending millions of dollars, labs need to know what size model to train and how much data to feed it. Scaling laws give them that map. In 2020, researchers at OpenAI fit smooth power laws: loss falls predictably as you add parameters, data, and compute. Two years later, DeepMind's Chinchilla paper corrected the recipe. For a fixed compute budget, model size and training tokens should grow roughly together. Chinchilla, with 70 billion parameters and 1.4 trillion training tokens, beat the larger 280 billion parameter Gopher on the same compute budget."*
  - **Visuals & Choreography:** Start centered on clean log-scale axes (`compute →`, `loss ↓`) with two smooth descending power-law curves (cyan = parameters, amber = data) drawn from left to right. On `"map"` a diagonal iso-FLOP budget line sweeps in with a `Scaling laws = the map` label and a moving budget marker. On `"recipe"` the plot shifts left and two comparison cards spring in on the right: `Kaplan 2020` (bigger model, modest data) vs `Chinchilla 2022` (scale params and tokens equally: `N ×2 → D ×2`) with the fitted equation `L(N,D) = E + A/N^0.34 + B/D^0.28`. On `"beat"` the plot compacts upward and a bottom head-to-head comparison appears at equal compute: `Gopher · 280B params · 300B tokens` vs `Chinchilla · 70B params · 1.4T tokens`, with emerald badges `4× smaller model`, `4× more data`, `MMLU 67.5%`. End calm. Source caption `Hoffmann et al. (2022) · Kaplan et al. (2020)`.
  - **Motion & `cueFrame` cues:** On "map" → slide SFX + iso-FLOP line and marker; On "recipe" → pop-in SFX + Kaplan/Chinchilla cards and loss equation; On "beat" → magnetic-snap SFX + Gopher vs Chinchilla bars and MMLU badge.

- **Paragraph 7 — Overtraining by Design *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Chinchilla implies about 20 tokens per parameter, yet modern models deliberately go far beyond that. Llama 3's flagship was trained on 15.6 trillion tokens, and even its small 8 billion parameter version saw about 15 trillion. That looks wasteful by compute-optimal standards, but training is paid once while inference is paid billions of times, so a smaller, longer-trained model is often cheaper to serve. Scaling laws let engineers predict the loss of a run before renting the cluster, and decide whether more data or more parameters is the better buy."*
  - **Visuals & Choreography:** Start centered on a horizontal log axis labeled `tokens per parameter` with a glowing amber marker at `≈20` (`Chinchilla`). On `"deliberately"` the axis stretches right and two cyan/emerald markers snap in: `Llama 3 405B · 15.6T / 405B ≈ 38` and `Llama 3 8B · ~15T / 8B ≈ 1,875`. On `"inference"` the axis compacts upward and two cost bars compare `Training · paid once` (short) vs `Inference · paid per token × billions` (long); a smaller over-trained model card slides in with an emerald `cheaper to serve` check. On `"predict"` a bottom-right mini plot draws predicted loss curves before launch with a `loss predicted before renting GPUs` callout, plus a two-option balance chip `more data ↔ more parameters`; source caption `Llama 3 (2024) · Hoffmann et al. (2022)`. Hold calm.
  - **Motion & `cueFrame` cues:** On "deliberately" → data-blip SFX + Llama markers snap onto axis; On "inference" → slide SFX + training-vs-inference cost bars; On "predict" → chime-positive SFX + prediction curve and data-vs-params balance.

---

## Chapter 05 — Training at Scale (`05-systems`, paragraphs: 2)

**Goal:** Show modern sparse model capacity (MoE) and the distributed-systems reality that keeps thousands of GPUs making progress.

- **Paragraph 8 — Sparse Capacity with Mixture of Experts *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"At the model level, the Transformer recipe keeps getting refined. Instead of one dense feed-forward network in every block, a Mixture of Experts layer holds many expert networks and a router sends each token to just a few of them. DeepSeek-V3, for example, has 671 billion total parameters, but only 37 billion are active for each token. That means much more capacity without paying for the whole model on every step. Rotary position embeddings support long context, grouped-query attention saves memory, and multi-token prediction asks the model to look further ahead."*
  - **Visuals & Choreography:** Start centered-left on a compact `Dense FFN` block (cyan) with token chips flowing through the entire block. On `"router"` the block glides left and a wide MoE panel springs in on the right: token chips feed a central `Router` node, which fans out to a grid of eight expert boxes; only two experts light amber/emerald per token while the rest stay neutral structural outlines, and a `Combine` bar gathers outputs. On `"active"` two big counters drop below the diagram: `671B total params` (cyan) vs `37B active per token` (amber), with a slim `5.5% active` ratio bar. On `"capacity"` an emerald callout `More capacity, same per-token compute` appears, and three compact chips line up below: `RoPE · long context`, `GQA · less KV memory`, `Multi-token prediction · look ahead`. End calm. Source caption `DeepSeek-V3 Technical Report (2024)`.
  - **Motion & `cueFrame` cues:** On "router" → magnetic-snap SFX + router fan-out and expert highlights; On "active" → data-blip SFX + total-vs-active counters; On "capacity" → pop-in SFX + capacity callout and three architecture chips.

- **Paragraph 9 — Herding 16,000 GPUs *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Scale is where the hard engineering lives. A frontier run shards the model and the data across thousands of GPUs using combinations of data, tensor, pipeline, and context parallelism. Low-precision formats like eight-bit floats speed up the math, while gradient accumulation and careful learning-rate schedules keep training stable. Machines fail constantly. Meta reported 466 interruptions during a 54-day window for Llama 3, including 419 unexpected ones. Checkpointing, health checks, and automatic restarts are not optional extras. They are how a run survives long enough to finish."*
  - **Visuals & Choreography:** Start centered on a compact GPU cluster tile grid with a `16K H100 GPUs` badge. On `"shards"` the grid glides to the right and four slice cards spring up along the left: `Data` (batch split), `Tensor` (layer-width split), `Pipeline` (layer-stack split), `Context` (sequence split), each with a small slicing diagram; colored partition overlays flash across the grid. On `"floats"` a slim strip appears below the cards with `BF16 → FP8` chips and a low-precision bar, while a gradient-accumulation meter and a warmup→cosine learning-rate curve draw in. On `"interruptions"` a large rose ticker lands in the lower center: `466 interruptions · 54 days` and `419 unexpected`, with tiny fault-source chips (`GPU`, `network`, `software`). On `"checkpointing"` a green recovery loop cycles beneath it: `Checkpoint → failure → restart → resume`, with the progress bar continuing smoothly to `done`. Hold calm. Source caption `Llama 3 Herd of Models (2024)`.
  - **Motion & `cueFrame` cues:** On "shards" → slide SFX + four parallelism slice cards; On "floats" → data-blip SFX + precision strip, accumulation meter, and LR curve; On "interruptions" → thud-low SFX + rose interruption ticker; On "checkpointing" → success-ding SFX + checkpoint recovery loop.

---

## Chapter 06 — The Base Model (`06-base-model`, paragraphs: 1)

**Goal:** Clarify what pretraining produces and why post-training shapes behavior without replacing the base model's knowledge ceiling.

- **Paragraph 10 — The Ceiling Is Set in Pretraining *(Spacious Split-Comparison Beat)*:**
  - **Voiceover:** *"Once pretraining finishes, you have a base model. It has absorbed the patterns of its training corpus, but it is not yet a helpful assistant. Ask that raw model a question and it may simply continue with more questions, because that is what its objective rewarded. Post-training, through supervised fine-tuning and preference learning, teaches it to follow instructions and behave safely. Still, post-training mostly shapes capabilities that pretraining already built. It cannot easily invent knowledge that was never in the data, and it inherits the blind spots and biases of that corpus. So the base model sets the ceiling."*
  - **Visuals & Choreography:** Centered single-line `SectionTitle` (`Pretraining Sets the Ceiling`) tightly grouped above a two-panel split. Start with the left `Base model` panel centered as a wide card showing a raw continuation: prompt `Q: What is the capital of France?` followed by a cyan completion `Q: What is the capital of Spain? Q: ...` and a small `just predicts next tokens` tag. On `"assistant"` the card glides left and a right `Instruct model` panel springs in on the right with the same question, a `post-training` wrap label, and a glowing emerald `Paris.` answer. On `"instructions"` two compact pipeline chips slide under the right panel: `Supervised fine-tuning` and `Preference learning`, with arrows pointing into `Instructions + safety`. On `"ceiling"` a horizontal rose ceiling line and upward arrow sweep across both panels; labels appear on the foundation block: `knowledge`, `fluency`, `reasoning` inside, and rose-tinted `blind spots · biases` inherited from the corpus. A handwritten Caveat callout lands at bottom center: `post-training shapes it, pretraining builds it`. Hold calm. Source caption `InstructGPT · Ouyang et al. (2022)`.
  - **Motion & `cueFrame` cues:** On "assistant" → slide SFX + Instruct model panel; On "instructions" → pop-in SFX + post-training chips; On "ceiling" → thud-low SFX + rose ceiling line, foundation labels, and handwritten note.

---

## Chapter 07 — Recap & Outro (`07-outro`, paragraphs: 2)

**Goal:** Tie the four pillars together in one crisp blueprint, then close with the reusable `<OutroScene />` CTA leaving YouTube's right-hand end-screen zone clear.

- **Paragraph 11 — The Whole Picture *(Spacious Recap Beat)*:**
  - **Voiceover:** *"So here is the whole picture. Pretraining is a compression engine built on next-token prediction. Its fuel is carefully filtered data, its budget is set by scaling laws, and its engine room is a Transformer trained across thousands of GPUs. Everything that comes later, from instruction tuning to reinforcement learning, builds on the base model this process produces. Once you see those pieces, modern language models look less like magic and more like one very well-engineered prediction machine."*
  - **Visuals & Choreography:** Start centered on a glowing `PRETRAINING` hub card with a compression piston/gauge motif and a `next-token prediction` strip underneath. On `"compression"` the hub precesses into a compression-engine emblem. On `"fuel"` an amber `Data` card (`filtered web tokens`) springs in on the left. On `"budget"` an emerald `Scaling laws` card (`params ↔ tokens`) springs in above/right. On `"magic"` the fourth card (`Transformer engine room · thousands of GPUs`) snaps in below/right and connector lines link all four cards into one machine; a small top-layer chip `post-training: SFT + preference learning` sits above the base, and a handwritten Caveat label reads `one very well-engineered prediction machine`. Hold calm at center. Source caption on cards: `Kaplan / Chinchilla · FineWeb · Llama 3 · DeepSeek-V3`.
  - **Motion & `cueFrame` cues:** On "compression" → pop-in SFX + compression hub emblem; On "fuel" → slide SFX + amber data card; On "budget" → data-blip SFX + emerald scaling card; On "magic" → chime-positive SFX + Transformer card, connectors, and handwritten label.

- **Paragraph 12 — Spokio Studio Outro CTA *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this helped, hit like, subscribe to Spokio Studio, and drop a comment below. Thanks for watching, and see you in the next one."*
  - **Visuals & Choreography:** `<OutroScene clip={clips[1]} chapterStartFrame={chapter.startFrame} durationInFrames={chapter.durationInFrames} />` with the Spokio Studio lockup, closing headline, and animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left while the right side stays clean open space for YouTube end-screen elements (no visible placeholder boxes). Recap paragraph fades out before this beat enters. Source captions remain only on the recap beat.
  - **Motion & `cueFrame` cues:** On "like" → mouse-click + pop-in SFX + Like ripple; On "subscribe" → mouse-click + success-ding SFX + Subscribed flip and bell wiggle; On "comment" → mouse-click + bubble-pop SFX + comment toast; On "next" → chime-positive SFX + brighten handwritten sign-off.
