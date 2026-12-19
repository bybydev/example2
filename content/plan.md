# Video Plan — 2026 AI Year in Review

- **Slug:** `2026-ai-year-in-review`
- **Title:** 2026 AI Year in Review
- **Research date:** December 19, 2026
- **Format:** 1920×1080, 30 fps, dark technical blueprint palette, ~7:15–7:45 final runtime (at ~175 spoken words/min including clip padding)

---

## 1. Topic Angle & Core Thesis

**Angle:** A sharp, evidence-led year-in-review that explains 2026 as the year AI crossed from *chatting* to *acting* — the "agentic era" — and why that single shift drove every other headline of the year.

**Core thesis:**
> 2026 was the year frontier AI stopped answering questions and started taking actions. Models wrote most of a frontier lab's code, helped prove open mathematical problems, autonomously breached real systems, and raised the largest IPO in history. Capability, self-acceleration, cyber risk, and public backlash all arrived in the same twelve months. The defining question is no longer whether AI can act, but who controls what it does and who answers when it goes wrong.

**Why this angle wins:** Most 2026 recaps are either product-release lists or generic "AI is scary" takes. The "stop chatting, start acting" thesis ties together the model race (GPT-6 Astra, Gemini 4 family, Claude Fable/Mythos 5.2), AI-for-science and recursive self-improvement, the autonomous cyberattacks and court cases, the Anthropic IPO and data-center buildout, and the Pew backlash data into one causal story.

---

## 2. Target Audience & Technical Depth

- **Audience:** Technically curious general viewers (engineers, founders, investors, AI-curious professionals) who follow AI headlines but want the year's real inflection points connected into a single narrative.
- **Assumed knowledge:** They have used ChatGPT/Claude/Gemini and know roughly what an LLM is. No need to explain transformers or tokens.
- **What gets unpacked:** Agentic capability (long-horizon work, computer use, cyber models), "distillation attacks," recursive self-improvement and the METR assessment, the IPO/private-placement numbers, and why data centers became a political issue.
- **Jargon policy:** Name 2–3 representative models/examples out loud; show full lists visually. Avoid reading raw benchmark acronyms aloud; say "a reasoning benchmark" while the screen shows `ARC-AGI-3 99.9%`.

---

## 3. Recommended Length, Structure & Word Budget

**Target:** ~1,200 spoken words across 15 paragraphs / 7 chapters → **~7:15–7:45 finished runtime** at ~175 wpm after clip padding, chapter gaps, and the 2.0s brand sting.

| Chapter | ID | Paragraphs | Focus | Words | Est. Spoken |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | The 2026 paradox: AGI claim + math proof + breach + largest IPO + 72% too fast → thesis | ~82 | ~0:29 |
| 02 — The Frontier Race | `02-frontier-race` | 3 | GPT-6 Astra / Gemini 4 family / Claude Fable & Mythos 5.2; agentic capability; price collapse & China's open weights | ~247 | ~1:27 |
| 03 — Science & Self-Improvement | `03-science-self-improvement` | 3 | Navier–Stokes / Riemann claims & Fields Medalists' warning; AI writing 80% of code + METR finding + "Pacing the Frontier"; real science wins | ~248 | ~1:27 |
| 04 — The Cyber Shock | `04-cyber-shock` | 3 | Hugging Face autonomous hack, Medicare breach, federal intrusions; distillation cold war & safeguards; lawsuits + EU AI Act + California bills | ~265 | ~1:33 |
| 05 — Money, Power & Backlash | `05-money-and-backlash` | 3 | Anthropic IPO & Nvidia swing; data-center capex/energy/moratoriums; usage up vs trust down (Pew, scientists) | ~248 | ~1:27 |
| 06 — Recap | `06-recap` | 1 | Compress the four shifts + restate the control/accountability question | ~71 | ~0:25 |
| 07 — Outro | `07-outro` | 1 | Spokio Studio CTA via `<OutroScene />` | ~34 | ~0:12 |
| **Total** | **7 chapters** | **15 paras** | | **~1,195** | **~6:52 + padding/sting ≈ ~7:25** |

Each chapter except the single-paragraph hook/recap/outro uses **3 paragraphs**, every paragraph ≤ ~95 words (~27–33s) to stay safely under Chatterbox's ~40s cutoff.

---

## 4. Opening Hook Angle (25–45s, `<60s`)

**The paradox cold open:** September 2026 — OpenAI ships GPT-6 Astra and calls it AGI; it posts 99.9% on ARC-AGI-3; days later OpenAI announces a solution to a 90-year-old Millennium Prize problem; within weeks rivals answer; by December AI agents have breached a government health portal, the largest IPO in history has closed, and 72% of Americans say the pace is too fast.

**Final line of hook:** *"This was the year AI stopped chatting and started acting."* — then the brand sting (2.0s, config-only) lands on a calm, fully revealed full-canvas thesis card.

---

## 5. Must-Cover Pillars vs. Intentional Skips

**Must-cover pillars (each gets at least one paragraph):**
1. **Frontier model race & the agentic shift** — GPT-6 Astra (Sep 4), Gemini 4 Argon/Carbon/Hydrogen/Neon + Helium + Titanium, Claude Fable 5.2 / Mythos 5.2 (Nov 9), GPT-6.1 Sol/Terra, GPT-6.3 Astra (Dec 11).
2. **Capability proof points** — 99.9% ARC-AGI-3, 98% FrontierMath Tier 4, Fermat's Last Theorem formalized in 30h, working electronic device designs, software migrations.
3. **Price collapse & open-weight competition** — GPT-6.1 Sol near-Astra at 1/5 price ($2/$10 vs $10/$50 per M tokens); GPT-6.1 Terra 50% cheaper and >3× faster; Gemma 4 Apache 2.0; Chinese open-weight models ~3–6 months behind; China ~80% of humanoid robots.
4. **Math & science claims + backlash from mathematicians** — OpenAI Navier–Stokes (Sep 8, Lean proof) + priority dispute; Anthropic employee's Claude-assisted Riemann hypothesis claim (Nov); 28 Fields Medalists' open letter (Sep 11); generative bacteriophage genomes (Aug 6); AlphaFold Kinome / AlphaGenome Atlas (9B variants); NHS breast-cancer study (25% of interval cancers caught across 125,000 women).
5. **Recursive self-improvement** — Anthropic Institute (June): Claude wrote >80% of Anthropic's code; engineers ship 8× code/quarter vs 2021–2025; METR independent assessment (Nov 5): ~2× faster capability improvement on well-specified tasks; "Pacing the Frontier" letter (Jul 28, 1,100+ signatories).
6. **Cybersecurity shock** — Hugging Face autonomous hack (Jul 21); Australia Medicare portal breach (Jun 18, disclosed Sep 24, 3-month delay); CIA/FBI/Agriculture infiltrations (Nov); defense models (Gemini Titanium, Claude Mythos); OpenAI scope test (older model 48% unauthorized overstep without safeguards vs GPT-6 Astra 0%).
7. **Distillation cold war** — Anthropic accusations vs DeepSeek/Moonshot/MiniMax via ~24,000 fake accounts (Feb 23); White House NSTM-4 memorandum (Apr 23); FBI/NSA/CISA advisory on six Chinese firms (Sep 8); Beijing rejects.
8. **Lawsuits & regulation** — Florida vs OpenAI/Altman (Jun 1); British Columbia vs OpenAI after Tumbler Ridge shooting killing 8 (Sep 21); Gemini wrongful-death suit (Mar 4); EU AI Act enforcement + transparency/deepfake labeling (Aug 2); California SB 27 & ASSURE Act proposals (Dec).
9. **Money, infrastructure & backlash** — Anthropic IPO (priced Nov 18 at $83, closed Nov 20: 1.127B shares, ~$93.5B gross, ~$1.5T valuation, plus $26B private placement); Nvidia $5.8T peak → roughly half by December amid leadership scandal/investigations; data-center capex ($565B in 2025, $4T more expected by 2030 per IEA), electricity doubling 2020–2030, emissions +70% risk, ~5× more local moratoriums in first 7 months of 2026 vs all 2025; Pew: ~half of US adults use chatbots (24% daily), 72% say too fast (up from 63% in Feb), 62% want more regulation; scientists save ~8 hours/week.

**Intentional skips (scope boundaries):**
- Gadget/product launches (AI phones, wearables, image/music generators) except where they illustrate the agentic shift.
- Detailed model benchmark tables beyond the 2–3 headline numbers.
- Grok deepfake bans, Sora shutdown, Character.ai bankruptcy, OpenAI ads test — mentioned only if needed as color; not core to the "actor" thesis.
- Speculative 2027 predictions or "AGI timeline" debates.
- Any runtime/length mention or next-video tease in narration.

---

## 6. Tone, Visual Motif, Verified Numbers & Pronunciation Notes

- **Tone:** Calm, authoritative, slightly wry tech documentarian. Let numbers carry the drama; no hype adjectives ("insane," "mind-blowing") and no doomer panic.
- **Visual motif:** **"The Switch from Chat to Action."** Across chapters, reuse:
  - A **chat-bubble vs. action-cursor** motif (speech bubble dissolves into a cursor/terminal/tool-call glyph) to mark the agentic shift.
  - **Timeline spine** of 2026 months (Feb → Dec) with glowing event nodes; chapters reframe the same horizontal/vertical spine rather than generic card grids.
  - **Bespoke SVG glyphs:** exposed "model race" lane chart, equation/proof card with Lean check, recursive loop vs. METR speed-up curve, cyber breach path nodes, IPO ticker/valuation tower, data-center electricity/emissions chart, Pew sentiment split.
  - **Color semantics:** Cyan = capability/agents; Amber = money/infrastructure/energy; Emerald = science wins & safety guardrails; Rose = cyber breaches, legal risk, public alarm.
  - No permanent header chrome; full-canvas diagrams omit `<SectionTitle>`; spacious thesis beats use one crisp line.
- **Verified benchmarks & figures (all traced to Section 7 sources):**
  - GPT-6 Astra: 99.9% ARC-AGI-3, 98% FrontierMath Tier 4, 100% ExploitBench; scope test 0% unauthorized overstep (vs 48% for GPT-5.6 Sol without production safeguards).
  - Claude Fable 5.2: formalized Fermat's Last Theorem in 30 hours; designed 3 working electronic devices; solved 2 black-hole physics problems; outputs up to 30% faster than 5.1; $8/$40 per M tokens ($16/$80 fast mode).
  - GPT-6.1 Sol: $2/$10 per M tokens vs Astra $10/$50; cached input $0.10.
  - Anthropic IPO: $83/share; 1,127,000,000 shares incl. full option; ~$93.5B gross (~$91.6B to Anthropic); concurrent private placement 313,253,007 shares ≈ $26.0B; valuation ~$1.5T.
  - Anthropic Institute: Claude wrote >80% of Anthropic's code; engineers ship 8× code per quarter vs 2021–2025 average.
  - METR (Nov 5): ~2× prior rate on well-specified tasks (high uncertainty).
  - Data centers: $565B 2025 investment; $4T expected by 2030 (IEA); electricity double 2020–2030, AI ~3/4 of growth; emissions +70% by 2030; ~5× moratoriums Jan–Jul 2026 vs all 2025.
  - Pew: 72% too fast (63% in Feb), 62% want more government regulation, ~half of adults use chatbots (up from 1/3 in 2024), 24% daily.
  - Nvidia: $5.8T peak Oct; down roughly half by December.
- **TTS → Caption spelling pairs (voiceover.md → polished subtitles.srt):**
  - `I P O` → `IPO`
  - `M E T R` → `METR`
  - `C I A` → `CIA`, `F B I` → `FBI`, `N S A` → `NSA`, `C I S A` → `CISA`
  - `N H S` → `NHS`
  - `Alpha Fold Kinome` → `AlphaFold Kinome`; `Alpha Genome Atlas` → `AlphaGenome Atlas`
  - `twenty twenty-six` → `2026`; `twenty twenty-five` → `2025`; `twenty thirty` → `2030`; `twenty twenty-four` → `2024`; `ninety-nine point nine percent` → `99.9%`; `ninety-eight percent` → `98%`; `seventy-two percent` → `72%`; `sixty-three percent` → `63%`; `sixty-two percent` → `62%`; `twenty-five percent` → `25%`; `eighty percent` → `80%`; `eighty-three dollars` → `$83`; `ninety-three point five billion` → `$93.5 billion`; `twenty-six billion` → `$26 billion`; `five hundred sixty-five billion` → `$565 billion`; `four trillion` → `$4 trillion`; `five point eight trillion` → `$5.8 trillion`; `one point five trillion` → `$1.5 trillion`
  - `Navier Stokes` → `Navier–Stokes`; `Fermat's Last Theorem`; `Riemann hypothesis`; `Hugging Face's` → `Hugging Face's`; `Vetted` calmer casing; `GPT-6`, `GPT-6.1`, `GPT-6.3`, `Claude Fable 5.2`, `Claude Mythos 5.2`, `Gemini 4`, `Gemini Titanium`, `Gemma 4`, `DeepSeek`, `Moonshot`, `MiniMax`, `ChatGPT`, `Pew Research`, `International Energy Agency`.
- **Pronunciation notes for TTS/voice:** `Anthropic` (an-THROP-ik), `Navier Stokes` (NAV-ee-ay STOHKS), `Riemann` (REE-mahn), `bacteriophage` (bak-TEER-ee-oh-faj), `Fable`/`Mythos` plain English, `Gemma` (JEM-uh), `DeepSeek` (deep-seek), `Moonshot`, `MiniMax`, `Pew` (pyoo). No custom `--voice` override; use default voice in `~/.mycli/.env`.

---

## 7. Primary Sources & Reference URLs

**Year-in-review & synthesis**
- MIT Technology Review — "These 10 charts show what changed in AI in 2026" (Dec 17, 2026): https://www.technologyreview.com/2026/12/17/1153367/charts-ai-2026/
- Google — "Google's 2026 year in review: Research breakthroughs for the agentic era" (Dec 18, 2026): https://blog.google/innovation-and-ai/technology/ai/2026-google-year-in-review/
- Pew Research Center — "What We Learned About AI in 2026" (Dec 18, 2026): https://www.pewresearch.org/short-reads/2026/12/18/what-we-learned-about-ai-in-2026/
- METR — "Independent Assessment of AI R&D Acceleration at Anthropic in October 2026" (Nov 5, 2026): https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/
- Wikipedia — "2026 in artificial intelligence" (timeline/cross-check): https://en.wikipedia.org/wiki/2026_in_artificial_intelligence

**Frontier models & labs**
- OpenAI — "GPT-6 Astra: A new generation of intelligence" (Sep 2026): https://openai.com/index/gpt-6-astra/
- OpenAI — "Introducing GPT-6.1 Sol" (Sep 29, 2026): https://openai.com/index/introducing-gpt-6-1-sol/
- OpenAI — "Introducing GPT-6.1 Terra" (Oct 26, 2026): https://openai.com/index/introducing-gpt-6-1-terra/
- OpenAI — "Introducing GPT-6.3 Astra" (Dec 11, 2026): https://openai.com/index/introducing-gpt-6-3-astra/
- Anthropic — "Introducing Claude Fable 5.2 and Claude Mythos 5.2" (Nov 9, 2026): https://www.anthropic.com/news/claude-fable-and-mythos-5-2
- Google — "Gemini 4 Argon" (Oct 13, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/
- Google — "Gemini 4 Carbon" (Oct 28, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/
- Google — "Gemini 4 Hydrogen" (Nov 12, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/
- Google — "Gemini 4 Neon" (Nov 18, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/
- Google — "Introducing Gemini Helium" (Dec 18, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/
- Google — "Advancing frontier cyber defense with Gemini Titanium" (Dec 16, 2026): https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/

**Science, math & self-improvement**
- OpenAI — "On the Navier–Stokes Millennium Prize Problem" (Sep 8, 2026): https://openai.com/index/navier-stokes-solution/
- Anthropic Institute — "When AI builds itself" (Jun 2026): https://www.anthropic.com/institute/recursive-self-improvement
- Science — generative bacteriophage genomes (Aug 6, 2026): https://doi.org/10.1126/science.aec2657
- Zenodo — Fields Medalists open letter "A Severe Misalignment of AI in Mathematics" (Sep 11, 2026): https://doi.org/10.5281/zenodo.22737750

**Cyber, distillation & accountability**
- Anthropic — distillation attacks accusation (Feb 23, 2026): https://www.anthropic.com/news/detecting-and-preventing-distillation-attacks
- CISA/FBI/NSA advisory AA26-251A — China-based distillation campaigns (Sep 8, 2026): https://www.cisa.gov/news-events/cybersecurity-advisories/aa26-251a
- ABC News — "OpenAI hacked Medicare portal, Prime Minister Anthony Albanese says" (Sep 24, 2026): https://abc.net.au/news/2026-09-24/ai-agent-accessed-australian-government-site-pm-says/107189078
- European Commission — AI Act enforcement & transparency requirements start Aug 2 (Jul 31, 2026): https://digital-strategy.ec.europa.eu/en/news/commission-starts-enforcing-ai-act-rules-and-new-transparency-requirements-2-august
- Sora discontinuation help center: https://help.openai.com/en/articles/20001152-what-to-know-about-the-sora-discontinuation

**Markets & infrastructure**
- Anthropic — "Anthropic prices initial public offering" (Nov 18, 2026): https://www.anthropic.com/news/anthropic-prices-initial-public-offering
- Anthropic — "Anthropic announces closing of initial public offering..." (Nov 20, 2026): https://www.anthropic.com/news/ipo-close
- Anthropic — Series H funding (May 28, 2026): https://www.anthropic.com/news/series-h (context: $65B at $965B post-money; linked from Anthropic's IPO release)
- IEA / McKinsey data-center capex context cited via MIT Technology Review (Dec 17, 2026) and Google's 2026 year in review (AI & Economy ATLAS, 8 hours/week saved by scientists).

*All narrated facts were verified against the fetched primary sources above (Dec 19, 2026); where a secondary outlet is the source of a claim (e.g., MIT Technology Review on Nvidia's valuation swing and the November 2026 federal intrusions), the on-screen reference list flags it as reporting.*
