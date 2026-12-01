# Storyboard — <Video Title>

- **Target length:** ~6–15+ minutes *(quick calibration rule: **~160 words per finished minute** including padding — `words / 170 * 60 + paragraphs * 0.7s + (chapters - 1) * 0.6s`; verify with `mycli remotion doctor --storyboard`)*
- **Audience:** <Define your target viewer and depth>
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#0B1020` | Surface cards: `#141B30` | Subtle border: `rgba(255,255,255,0.12)`
  - **Semantic color coding (keep consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Primary concept, baseline, parallel/efficient path
    - **Amber (`#F59E0B`)** — Contrasting concept, trade-off, cost/latency pressure
    - **Emerald (`#34D399`)** — Optimizations, wins, takeaways, positive outcomes
    - **Rose (`#FB7185`)** — Bottlenecks, failure modes, hard ceilings, warnings
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & captions, `JetBrains Mono` (`mono`) for code, badges, and counters, `Caveat` (`handwritten`) for callout annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Toolkit, not a fixed layout mold:** The starter chapters and `src/ui/` primitives are a minimal demo and optional building blocks — never blindly clone their card/grid look. Tailor each video's visual style, custom graphics/SVGs, layout composition, and pacing to its own topic and narrative.
  - **Include drafted voiceover text per beat:** Write each beat's spoken narration directly inside `content/storyboard.md` so narration, visual layout, and `cueFrame()` words are reviewed together; in Step 2, derive and extract `content/voiceover.md` from these paragraphs (with light TTS-friendly polish as needed). Keep speech human: when showing a long list on screen (e.g., 6+ tools or agents), read only 2–3 representative examples out loud and move on.
  - **Draw 16:9 ASCII layout wireframes in the storyboard:** Include clean ASCII wireframes for key beats or visual archetypes so layout balance, negative space, and title/chrome placement are reviewed visually *before* implementation.
  - Use `<Stage>`'s default **transient chapter badge** (`0px` layout cost, fades out after `~2.5s`) — never pin a permanent header bar or 4-dot legend strip across every chapter.
  - **Busy illustration beats** (loops, pipelines, code + diagram splits, waterfalls, trees, shields): **no `<SectionTitle>` header/eyebrow/subtitle** — let the diagram fill the full canvas with labels inside its nodes/panels.
  - **Spacious thesis / roadmap / checklist beats:** keep a crisp single-line title only (no redundant narration subtitle).
  - Reveal framing cards near beat start (avoid empty screens waiting for late speech cues), anchor transitions & SFX to single unhyphenated words via `cueFrame()`, and pass `{ keepAtEnd: true }` to `sceneWindow()` on each chapter's last beat.

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1–2)

**Goal:** Open with a concrete hook or paradox, frame the core question, establish the video's thesis, and transition cleanly through the Spokio Studio brand sting.

- **Paragraph 1 — Opening Hook *(Spacious Thesis Beat)*:**
  - **Voiceover:** *"Welcome to this video. Replace this hook paragraph with your real opening narration."*
  - **Beat:** State the hook and showcase bundled fonts, SFX, music, and synced Whisper timing.
  - **Visuals:** Clean single-line `SectionTitle` (no redundant subtitle) + glowing thesis `Card` with handwritten `Caveat` note + 3-column `StatCallout` & `AnimatedNumber` strip.
  - **Motion & `cueFrame` cues:** On `"Replace"` → slide in thesis banner; on `"hook"` → `pop-in` SFX + stat cards; on `"narration"` → `chime-positive` SFX + handwritten annotation.

- **Paragraph 2 — Channel Brand Sting *(Full-Canvas Reusable `<BrandSting />`)*:**
  - **Voiceover:** *"This is Spokio Studio."*
  - **Beat:** Crisp ~2s MKBHD-style geometric wipe + Spokio Studio mascot & wordmark reveal between the hook and main content.
  - **Visuals:** `<BrandSting />` (`src/ui/BrandSting.tsx`) using `spokio-mascot.svg`, `spokio-wordmark.svg`, and Spokio Studio's Cream/Peach/Teal/Mustard/Coral palette.
  - **SFX:** Built-in trimmed `whoosh-fast`, `thud-low`, `bass-drop`, and `swish` (`sound="bass"`).

---

## Chapter 02 — Main Point (`02-main-point`, paragraphs: 3)

**Goal:** Illustrate the script-to-timeline sync pipeline visually using full-canvas diagrams and SFX.

- **Paragraph 3 — Sync Pipeline *(Full-Canvas Busy Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Here is the main point. Split your script into one paragraph per blank line so each paragraph maps to one voiceover clip and one Whisper timing sidecar."*
  - **Beat:** Show `content/voiceover.md` splitting into `public/voiceover/*.mp3` and `content/timings/*.json` (+ `content/subtitles.srt`).
  - **Visuals:** Full-canvas 3-column diagram (`CodePanel` → `SvgLink` + `SvgPacket` → stacked `NodeBox`es with `DataChip` & `MeterBar`) + bottom `CheckRow` for `content/subtitles.srt`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  +------------------------+         +---------------------------+  |
    |  | content/voiceover.md   |  MP3    | public/voiceover/*.mp3    |  |
    |  |                        |-------> | [001.mp3] [002.mp3]       |  |
    |  | Para 1                 |         +---------------------------+  |
    |  |                        |  JSON   +---------------------------+  |
    |  | Para 2                 |-------> | content/timings/*.json    |  |
    |  +------------------------+         | [█████████████████] 100%  |  |
    |                                     +---------------------------+  |
    |  +--------------------------------------------------------------+  |
    |  | ✓ content/subtitles.srt & youtube-chapters.txt     [SYNCED]  |  |
    |  +--------------------------------------------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** On `"Split"` → `slide` SFX + reveal `CodePanel`; on `"maps"` → `magnetic-snap` SFX + draw `SvgLink` connectors; on `"voiceover"` → `data-blip` SFX + `MP3` packet; on `"Whisper"` → `success-ding` SFX + `JSON` packet + `MeterBar` to 100% + `CheckRow` active.

---

## Outro & End-Screen Notes (when adding your final chapter)

- Mirror the opening contrast in one clean synthesis card so viewers leave with a single mental model.
- Reserve clean visual space in the final ~15–20 seconds for YouTube end-screen cards.
