# Storyboard — Post-Quantum Encryption Explained (Why AI Labs Just Panicked)

- **Target length:** **~11.5–12.5 minutes** (~1,970 spoken words across 21 paragraphs; calibrated at ~175 words/min including clip/chapter padding + 2.0s brand sting; verified with `mycli remotion doctor --storyboard`)
- **Audience:** Curious developers, security-minded engineers, and tech-literate viewers who saw the late-2026 AI/encryption headlines and want both the real story (zero hype) and clear visual intuition for how quantum attacks, lattice math, and post-quantum migration actually work.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Post-quantum math, lattices, hybrid TLS pipelines, quantum wave interference, defensive architecture
    - **Amber (`#F59E0B`)** — Trade-offs, structured-lattice symmetry, key/signature overhead, timeline compression, caution
    - **Emerald (`#34D399`)** — Verified safety, good lattice basis, symmetric crypto resilience, formal proofs (Lean 4), crypto-agility wins
    - **Rose (`#FB7185`)** — Legacy RSA/ECC exposure, Shor's algorithm, Harvest Now Decrypt Later, panic rumors, firmware bottlenecks
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for hero titles & stat numbers, `Inter` (`sans`) for clean diagram labels, `JetBrains Mono` (`mono`) for algorithms (`RSA-2048`, `ML-KEM-768`, `SLH-DSA`), byte sizes, and timelines, `Caveat` (`handwritten`) for Margin-style math annotations.
  - Brand logos & icons: Bundled SVGs via `<BrandLogo />` / `<BrandChip />` (`anthropic`, `claude`, `openai`, `apple`, `aws`, `gcp`, `cloudflare`, plus clean monochrome vector marks for Google, Microsoft, Oracle, NSA, NIST) + `lucide-react` icons + bespoke inline SVGs laid directly on `<Stage>`'s open canvas.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack`, global `<BackgroundMusic />` (`volume={0.08}`), typed `<Sfx />` cues (`public/sfx/README.md`), with long SFX (`riser-short`, `bass-drop`, `tape-stop`, `clock-tick`, `power-up`, `typing-loop`) always trimmed with `durationInFrames` and lowered `volume`.
- **Anti-slide-deck rules:**
  - Lay bespoke SVGs (wave interference, 2D/3D lattice grids, Mosca's Inequality bars, iceberg diagram, handshake tunnels) directly on `<Stage>`'s open backdrop with generous negative space; use `<Card>` selectively only where contrast genuinely helps.
  - Use `<Stage>`'s transient chapter badge (`0px` layout cost, fades out after ~2.5s) — never pin permanent header chrome.
  - Omit `<SectionTitle>` on busy illustration/diagram beats; reserve crisp single-line titles for spacious thesis/checklist beats.
  - Reveal framing visuals near beat start (no empty-screen delays), anchor every animation and SFX to **unique, single, unhyphenated words** via `cueFrame()`, and pass `{ keepAtEnd: true }` to `sceneWindow()` on every chapter's last paragraph.

---

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | Weekend rumor storm vs. real reason AI labs panicked (tight < 60s) | ~95 | ~0:34 |
| *Brand Sting* | — | — | Silent 2.0s Spokio wipe (`afterChapter: "01-hook"`) | — | 0:02 |
| 02 — The Panic | `02-the-panic` | 2–4 | Anthropic's 4 papers, CIRG's "galactic" verdict, NSA + 8-company alert | ~285 | ~1:38 |
| 03 — The Quantum Cliff | `03-quantum-cliff` | 5–8 | RSA/ECC one-way trap, Shor's wave interference, AES myth, Harvest Now Decrypt Later | ~370 | ~2:08 |
| 04 — Inside Lattice Math | `04-lattice-math` | 9–12 | Classical PQC myth-bust, 2D→768D lattice intuition, ML-KEM/ML-DSA, structured vs. unstructured | ~385 | ~2:12 |
| 05 — AI Meets Cryptanalysis | `05-ai-cryptanalysis` | 13–15 | Hardware timeline vs. AI+Lean 4 math speed, why NSA pushed toward PQC, defensive proofs | ~285 | ~1:38 |
| 06 — Upgrading the Internet | `06-upgrading-internet` | 16–19 | Hybrid TLS 1.3, firmware iceberg, non-lattice backups (SLH-DSA/HQC), crypto-agility | ~375 | ~2:09 |
| 07 — Outro | `07-outro` | 20–21 | 3-pillar synthesis recap + Spokio Studio CTA | ~175 | ~1:00 |
| **Total** | **7 chapters** | **21 paras** | **Full deep dive + breaking late-2026 context** | **~1,970** | **~11:21** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Open immediately on the late-2026 encryption panic paradox — viral rumors, four Anthropic papers, an NSA emergency advisory, and eight bitter tech rivals signing the same warning — and pose the central question cleanly under 45 seconds before the brand sting.

- **Paragraph 1 — The Weekend Encryption Panic *(Full-Canvas Dynamic Split Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Over one chaotic weekend, rumors exploded across the internet that a frontier artificial intelligence lab had finally cracked modern encryption. Hours later, Anthropic dropped four dense mathematics papers, the National Security Agency issued an urgent advisory, and eight fierce tech rivals signed the exact same warning letter. Here is the twist. Nobody broke your bank account, and web encryption still works. So why did the world's top research labs and intelligence agencies suddenly tell everyone to upgrade their cryptography immediately? To understand the panic, we need to look inside post quantum encryption."*
  - **Beat:** Open on a pulsing rose "RSA BROKEN?" rumor radar that halts mid-beat on `"twist"`, resolves into calm cyan/emerald clarity ("YOUR BANK IS SAFE"), and sets up the core tension: why did 8 rivals and the NSA sound the alarm anyway? End on a calm, fully revealed lock-and-lattice emblem with `{ keepAtEnd: true }` to sit cleanly under the Brand Sting wipe-in.
  - **Visuals:** Directly on the open canvas (no boxy grid): top-to-bottom timeline pulse strip on the left (Rumor Storm → 4 Papers → NSA Advisory → 8 Rivals Letter), transitioning on `"twist"` to a crisp central visual contrast — a cracked-rumor stamp fading out as a glowing cyan lattice-shield lock locks into place on the right with subtle handwritten `Caveat` note *"Not broken today... yet."*
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                                                                    |
    |   [!] RUMOR: "RSA CRACKED?"           +------------------------+   |
    |         |                             |   [LOCK + LATTICE]     |   |
    |   [4] Anthropic Papers (Nov 30)       |                        |   |
    |         |                             |   POST-QUANTUM         |   |
    |   [!] NSA Urgent Advisory             |   ENCRYPTION           |   |
    |         |                             |                        |   |
    |   [8] Big Tech Joint Letter           |   "Not broken today... |   |
    |                                       |    so why the panic?"  |   |
    |                                       +------------------------+   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - Reveal timeline rail immediately at beat start (dimmed) so there is zero blank delay.
    - `"rumors"` → `glitch-short` (`vol 0.28`) + pulse rose rumor node.
    - `"Anthropic"` → `pop-in` (`vol 0.30`) + light up 4-paper badge.
    - `"rivals"` → `pop-in` (`vol 0.30`) + light up 8-company node.
    - `"twist"` → `tape-stop` (`durationInFrames: 24, vol 0.25`) + strike through "RSA CRACKED?" and shift backdrop accent from rose to calm cyan.
    - `"immediately"` → `chime-positive` (`vol 0.28`) + lock lattice emblem steady (`{ keepAtEnd: true }`). *(No `whoosh`/`swish` at chapter end — Brand Sting owns the transition audio.)*

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — The Panic (`02-the-panic`, paragraphs: 2–4)

**Goal:** Separate social media fiction from fact with surgical clarity: what Anthropic's unreleased Claude models actually proved, why the 21-cryptographer CIRG panel called the attack "galactic," and why the NSA + 8 tech giants still treated it as an urgent wake-up call.

- **Paragraph 2 — Rumor vs. Reality *(Full-Canvas Split Comparison — No `SectionTitle`)*:**
  - **Voiceover:** *"The panic started with a classic internet telephone game. An academic workshop abruptly changed its schedule, a newly formed panel of twenty one cryptographers quietly launched a review portal, and social media jumped straight to doomsday. People claimed an artificial intelligence model had shattered classic internet security overnight. When Anthropic actually published its four papers, the real story looked completely different. An unreleased Claude model had not broken classic encryption at all. Instead, it discovered a theoretical quantum shortcut aimed at structured lattices, the mathematical backbone of next generation post quantum standards."*
  - **Beat:** Split the open canvas with a thin vertical divider: Left side ("THE RUMOR" in muted rose) vs. Right side ("THE REALITY" in bright cyan/emerald). Show the 4 paper tiles with a verified `Lean 4` badge and highlight the target shifting from `RSA-2048` (safe/untouched) to `Structured Lattices`.
  - **Visuals:** Left column: stylized social-feed rumor bubble + `RSA-2048` crossed out with `FALSE ALARM` stamp. Right column: `<BrandChip name="anthropic" />` + `<BrandChip name="claude" />`, four stacked crisp paper sheets (`Paper 1: Structured Lattice Quantum Algorithm`, `Papers 2–4: Lattice Reductions & Unstructured Bounds`) with a small emerald `Lean 4 Verified` pill.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |       THE RUMOR (Rose)          |        THE REALITY (Cyan)        |
    |                                 |                                  |
    |   "AI broke RSA-2048!"          |   [Anthropic]  [Claude]          |
    |   MIT Workshop + CIRG (21)      |   +--------------------------+   |
    |                                 |   | Paper 1: Structured LWE  |   |
    |      [ RSA-2048 ]               |   | Papers 2-4: Reductions   |   |
    |      ~~SHATTERED~~              |   +--------------------------+   |
    |      [ FALSE ALARM ]            |   Target: Lattice Math (PQC)     |
    |                                 |   [✓ Formally Verified: Lean 4]  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - *(No entry whoosh — first ~0.4s plays under Brand Sting wipe-out.)*
    - `"cryptographers"` → `pop-in` (`vol 0.28`) + highlight CIRG 21-member badge on left.
    - `"different"` → `slide` (`vol 0.28`) + illuminate right-hand reality column and stamp `FALSE ALARM` on left.
    - `"Claude"` → `click-subtle` (`vol 0.28`) + fan out the four papers cleanly.
    - `"lattices"` → `marker-draw` (`vol 0.30`) + circle target label (`Structured Lattices`) in cyan.

- **Paragraph 3 — The "Galactic" Verdict *(Full-Canvas Scale Meter Visualization — No `SectionTitle`)*:**
  - **Voiceover:** *"That independent review group immediately poured cold water on the fear. They confirmed the math was clever, yet labeled the actual attack galactic. In computer science, that kind of algorithm works on a chalkboard, but requires so much hardware and energy that nobody could ever run it in the real universe. Applying it to deployed encryption standards would be drastically slower than attacks we already knew about. Everyday web traffic remained completely safe. Still, the shockwave did not fade, because an artificial intelligence system had just invented novel frontier cryptanalysis on its own."*
  - **Beat:** Visualize the word `"galactic"` directly on the open canvas as a dramatic logarithmic resource bar / scale comparison: *"Practical Threat"* (tiny green band on left) → *"Known Attacks"* → *"Anthropic's Algorithm (GALACTIC)"* shooting off the right edge into cosmic scale. Then pivot to the real headline insight: the model *found it autonomously*.
  - **Visuals:** Horizontal SVG scale axis across the middle of the canvas with glowing tick marks and a handwritten `Caveat` callout pointing to the far right: *"Works on paper. Impossible to build."* Below the axis, a clean emerald status strip (`TLS / Banking / ML-KEM: SAFE TODAY`) alongside an amber warning callout (`THE REAL SHOCK: Autonomous AI Cryptanalysis`).
  - **Motion & `cueFrame` cues:**
    - `"galactic"` → `scale-up` (`vol 0.30`) + sweep logarithmic bar all the way to the right edge with glowing amber/rose overshoot marker.
    - `"universe"` → `marker-draw` (`vol 0.28`) + draw handwritten annotation.
    - `"safe"` → `success-ding` (`vol 0.26`) + light up emerald safety confirmation badges.
    - `"shockwave"` → `thud-low` (`vol 0.32`) + reveal the amber bottom callout (`Autonomous AI Cryptanalysis`).

- **Paragraph 4 — The NSA & Eight-Rival Coalition *(Spacious Headline + Logo Wall Beat)*:**
  - **Voiceover:** *"Within forty eight hours, the National Security Agency published an urgent advisory urging operators to push toward post quantum encryption right now. Officials quickly clarified that no overnight collapse was underway, yet the safety window for legacy systems was shrinking fast. Then came an extraordinarily rare sight. Eight fierce competitors, including OpenAI, Anthropic, Google, and Cloudflare, signed a joint statement backing the government warning and telling global organizations to migrate as soon as possible. When rivals who fight over everything suddenly agree on an emergency, you pay attention."*
  - **Beat:** Show the official NSA advisory banner on top-left feeding directly into an unprecedented 8-company coalition wall on the open canvas (`OpenAI`, `Anthropic`, `Google`, `Microsoft`, `Apple`, `Amazon`, `Cloudflare`, `Oracle` — visually displaying all 8 while narration names only 4 naturally).
  - **Visuals:** Clean single-line title (`THE DECEMBER 2026 WAKE-UP CALL`) at top. Left: crisp NSA advisory card (`Immediate Actions to Push Toward Post-Quantum` + CISA clarification pill: `No immediate collapse — accelerated timeline`). Right: open 2×4 floating logo grid using `<BrandLogo />` (`openai`, `anthropic`, `cloudflare`, `apple`, `aws`, `gcp`, plus clean vector marks for Microsoft & Oracle) united under an emerald-cyan joint-statement quote strip: *"Accelerate migration to NIST PQC standards as soon as possible."*
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  THE DECEMBER 2026 WAKE-UP CALL                                    |
    |                                                                    |
    |  +-------------------------+      [OpenAI]  [Anthropic] [Google]   |
    |  | NSA ADVISORY            |      [Apple]   [Amazon]    [Cloudflr] |
    |  | "Immediate Actions to   |            [Microsoft]  [Oracle]      |
    |  |  Push Toward PQC"       |                                       |
    |  |                         |      +-----------------------------+  |
    |  | CISA: Not overnight,    |      | JOINT STATEMENT (8 RIVALS): |  |
    |  | but migration takes yrs |      | "Migrate to NIST PQC ASAP." |  |
    |  +-------------------------+      +-----------------------------+  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"urgent"` → `thud-low` (`vol 0.28`) + pulse NSA advisory card.
    - `"clarified"` → `click-subtle` (`vol 0.26`) + reveal CISA calm note.
    - `"competitors"` → `pop-in` (`vol 0.28`) + rapid staggered reveal of all 8 company logos.
    - `"joint"` → `magnetic-snap` (`vol 0.30`) + draw connecting bracket uniting all 8 logos into the joint statement (`{ keepAtEnd: true }`).

---

## Chapter 03 — The Quantum Cliff (`03-quantum-cliff`, paragraphs: 5–8)

**Goal:** Give viewers crystal-clear visual intuition for *why* legacy public-key encryption (RSA & ECC) is doomed against quantum computers, bust the "quantum tries every key at once" myth, clarify why AES-256 survives, and show why Harvest Now Decrypt Later makes this a *today* problem.

- **Paragraph 5 — The One-Way Padlock of RSA & ECC *(Full-Canvas Bespoke SVG Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"To see why everybody wants off legacy encryption so urgently, look at how internet security works right now. Almost every website handshake, software update, and secure login relies on public key algorithms like RSA and Elliptic Curve Cryptography. They work like a mathematical one way padlock. Take two giant prime numbers and multiply them together, and your laptop finishes in microseconds. Hand somebody only the final product and ask them to find the original primes, and every classical supercomputer on earth would run longer than the age of the universe."*
  - **Beat:** Clean left-to-right vs. right-to-left asymmetry diagram on open canvas. Top lane (Emerald, fast): `Prime A × Prime B` zips into a 617-digit number in `0.0001s`. Bottom lane (Rose, blocked): trying to reverse-factor that 617-digit number hits a brick wall with a spinning clock reading `10^15+ years`.
  - **Visuals:** Bespoke SVG flow directly on open backdrop. Two crisp cyan/emerald prime pills merge through a `×` node into a large monospace `N` (2048-bit key) block. Beneath it, a rose return arrow runs through a dashed maze of failed divisors and slams into a glowing `CLASSICAL WALL` icon. Small subtle chips at top showing where RSA/ECC live: `HTTPS / TLS`, `SSH`, `Code Signing`, `PKI`.
  - **Motion & `cueFrame` cues:**
    - `"handshake"` → `pop-in` (`vol 0.26`) + fade in the 4 protocol chips along top edge.
    - `"padlock"` → `magnetic-snap` (`vol 0.28`) + reveal central one-way trapdoor frame.
    - `"microseconds"` → `data-blip` (`vol 0.28`) + zip forward packet from `Prime A × Prime B` to `N` with `0.0001s` badge.
    - `"universe"` → `thud-low` (`vol 0.30`) + reverse search arrow hits classical wall + counter flashes `> 13.8B yrs`.

- **Paragraph 6 — Shor's Algorithm (No Pop-Sci Myths) *(Full-Canvas Wave Interference SVG — No `SectionTitle`)*:**
  - **Voiceover:** *"Then came Peter Shor in nineteen ninety four, and he broke that one way door on paper. People often think a quantum computer breaks encryption by trying every password at the exact same time. That is actually a myth. Instead, Shor showed you can translate factoring into finding a hidden repeating rhythm inside modular arithmetic. A quantum computer encodes that math as overlapping probability waves. Through a trick called the Quantum Fourier Transform, wrong guesses cancel each other out like noise cancelling headphones, while the hidden period spikes straight up, handing over the secret keys."*
  - **Beat:** Bust the brute-force myth with a crisp visual cross-out at top, then let a gorgeous full-width animated SVG wave visualizer own the canvas: multiple overlapping cyan/amber sine waves destructively interfere to flat zero almost everywhere, while constructively spiking into a razor-sharp emerald peak labeled `HIDDEN PERIOD (r) → PRIVATE KEYS`.
  - **Visuals:** Top compact pill: `MYTH: "Tries every key at once"` struck through cleanly. Center 70% of canvas: open-backdrop animated SVG waveform panel showing (1) Modular sequence dots, (2) Quantum Fourier Transform wave superposition, (3) Constructive interference spike lighting up cleanly and outputting `p, q` factors.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   ~~MYTH: Tries every key at once~~  -->  REALITY: Period Finding  |
    |                                                                    |
    |   f(x) = a^x mod N      [ QFT ]           /\                       |
    |   ·  ·  ·  ·  ·  ·   ===========>        /  \                      |
    |   ~~~\/~~/\~~\/~~~                  ____/    \____                 |
    |     Superposition                  Cancel  PEAK  Cancel            |
    |     (Wrong waves cancel)                  (r = period)             |
    |                                                |                   |
    |                                       [ RSA / ECC BROKEN ]         |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"myth"` → `error-buzz` (`vol 0.24`) + strike through brute-force myth pill.
    - `"rhythm"` → `ping-radar` (`vol 0.26`) + light up repeating dot pattern along left axis.
    - `"waves"` → `slide` (`vol 0.26`) + animate overlapping cyan and amber sine waves.
    - `"guesses"` → `scale-down` (`vol 0.26`) + flatten side lobes toward zero.
    - `"spikes"` → `chime-positive` (`vol 0.30`) + shoot central interference peak upward and unlock `p, q` factors.

- **Paragraph 7 — What Quantum Does NOT Break *(Spacious 2-Column Clarity Beat)*:**
  - **Voiceover:** *"Before we go further, let us clear up a massive misconception. Quantum computers do not break all encryption equally. Symmetric ciphers like AES and hashing functions like SHA two fifty six do not have that neat mathematical rhythm for Shor to exploit. The best quantum speedup against them is Grover's algorithm, which essentially cuts their effective key strength in half. Cutting a two hundred fifty six bit key down to one hundred twenty eight bits still leaves it unbreakable for billions of years. The real bullseye is public key exchange and digital signatures."*
  - **Beat:** Clean two-sided comparison on open canvas with breathing room: Left side (`SYMMETRIC & HASHING` — Emerald Shield: `AES-256 → 128-bit PQ security: SAFE`, `SHA-256: SAFE`), Right side (`PUBLIC KEY & SIGNATURES` — Rose Cracked Shield: `RSA-2048: BROKEN`, `ECC / ECDSA: BROKEN`).
  - **Visuals:** Single-line title (`NOT ALL ENCRYPTION BREAKS EQUALLY`). Two wide, airy columns with bespoke SVG security-bit meter bars (`MeterBar`) showing AES-256 dropping from 256 → 128 bits (still well above the "Safe Threshold" dashed line), while RSA-2048 and ECC-256 plummet from 112–128 bits straight down to `0`.
  - **Motion & `cueFrame` cues:**
    - `"misconception"` → `pop-in` (`vol 0.28`) + display both columns in baseline classical strength.
    - `"half"` → `scale-down` (`vol 0.28`) + animate AES-256 meter from `256` to `128` bits, stopping cleanly above the green safe line.
    - `"unbreakable"` → `success-ding` (`vol 0.26`) + stamp emerald `STILL SAFE` shield on left column.
    - `"bullseye"` → `thud-low` (`vol 0.30`) + drop RSA & ECC meters to zero with rose `EXPOSED` target reticle.

- **Paragraph 8 — Harvest Now, Decrypt Later & Mosca's Inequality *(Full-Canvas Timeline Equation Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"You might still wonder why anyone cares today if huge fault tolerant quantum computers do not exist yet. The answer is a strategy intelligence agencies call Harvest Now, Decrypt Later. Adversaries are already intercepting encrypted traffic, diplomatic cables, and corporate secrets, storing them on cheap hard drives, and waiting. Cryptographer Michele Mosca captured this in a simple rule. Take how long your data must remain private, add how many years it takes to upgrade your systems. If that sum beats the arrival of a code breaking machine, you are already too late."*
  - **Beat:** Top half: crisp animated `SvgPacket` flow showing encrypted traffic copied off a fiber line into a dark rose `ARCHIVE VAULT` waiting for a future decryptor. Bottom half: **Mosca's Inequality** (`X + Y > Z`) drawn as three vivid horizontal stacked timeline bars directly on open canvas so viewers *feel* the deadline math instantly.
  - **Visuals:** Top: `[Client] --TLS--> [Server]` with a subtle tap arrow siphoning encrypted packets into `[Adversary Storage Vault]`. Bottom: Horizontal timeline chart with `X` (Shelf Life: e.g., 10 yrs in cyan) + `Y` (Migration Time: e.g., 5 yrs in amber) visibly extending past `Z` (Threat Horizon in rose), lighting up `X + Y > Z → ALREADY LATE`.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   [Client] ======(Encrypted TLS)======> [Server]                   |
    |                      |  (copy today)                               |
    |                      v                                             |
    |              [ Adversary Vault ] --- (decrypt later) ---> [!]      |
    |   -------------------------------------------------------------    |
    |   MOSCA'S INEQUALITY:   X + Y > Z                                  |
    |                                                                    |
    |   [==== X: Secret Shelf Life ====][== Y: Migration ==]             |
    |   [========== Z: Time Until Quantum / AI Break ======]|            |
    |                                                       ^ TOO LATE   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"Harvest"` → `data-blip` (`vol 0.28`) + siphon rose copy packets downward into adversary vault.
    - `"Mosca"` → `slide` (`vol 0.28`) + draw horizontal timeline axes below.
    - `"private"` → `scale-up` (`vol 0.26`) + grow cyan `X` bar.
    - `"upgrade"` → `scale-up` (`vol 0.26`) + extend amber `Y` bar right after `X`.
    - `"arrival"` → `thud-low` (`vol 0.32`) + drop vertical rose `Z` threshold line showing `X + Y` overshooting it (`{ keepAtEnd: true }`).

---

## Chapter 04 — Inside Lattice Math (`04-lattice-math`, paragraphs: 9–12)

**Goal:** Deliver the signature "aha!" visual explanation of the video — debunking the idea that PQC needs quantum hardware, showing how lattice encryption works from 2D dots to 768D geometry, introducing NIST's ML-KEM & ML-DSA, and showing the exact **Structured vs. Unstructured** seam that Anthropic's AI probed.

- **Paragraph 9 — Post-Quantum Runs on Classical Chips *(Spacious Myth-Bust Beat)*:**
  - **Voiceover:** *"So what actually replaces RSA and elliptic curves? First, clear up the most common confusion about the name. Post quantum encryption does not need a quantum computer, chilled helium tanks, or exotic photon cables. It is pure software math that runs on your phone, your browser, and ordinary cloud servers today. The word post simply means math designed to survive in a world after quantum computers arrive. Instead of relying on prime numbers and hidden periods, cryptographers pivoted to a completely different kind of geometry that quantum interference cannot easily untangle."*
  - **Beat:** Clean contrast on open canvas: Left (dimmed/crossed-out): iconic chandelier dilution refrigerator SVG (`Quantum Hardware — NOT REQUIRED`). Right (glowing cyan): ordinary laptop, phone, and server icons running `Post-Quantum Math (Pure Software)`.
  - **Visuals:** Crisp single-line title (`POST-QUANTUM = CLASSICAL SOFTWARE`). Minimal open-canvas SVG juxtaposition — chandelier quantum fridge on left gets a calm `NOT NEEDED` tag while standard devices on right light up with glowing cyan geometric grid overlays.
  - **Motion & `cueFrame` cues:**
    - `"confusion"` → `pop-in` (`vol 0.28`) + reveal quantum chandelier icon on left.
    - `"software"` → `toggle-on` (`vol 0.28`) + cross out hardware requirement and illuminate phone/laptop/server cluster on right.
    - `"geometry"` → `chime-positive` (`vol 0.28`) + fade subtle isometric lattice grid behind the classical devices.

- **Paragraph 10 — The 2D Lattice Intuition (Good Basis vs. Bad Basis + Noise) *(Full-Canvas Interactive Geometry SVG — No `SectionTitle`)*:**
  - **Voiceover:** *"The leading replacement is lattice based cryptography, and the intuition starts on a simple sheet of graph paper. Picture an endless grid of evenly spaced dots. You can describe every dot using two short, perpendicular arrows. That clean pair is your private key. Now imagine describing the exact same grid using two horribly long, nearly parallel arrows. That tangled pair is your public key. To encrypt a secret, a sender picks a grid dot using the public arrows and nudges it slightly off target with tiny random noise. With the clean private arrows, snapping back to the nearest dot is effortless."*
  - **Beat:** The centerpiece visual explanation of the video! Full-canvas animated SVG 2D lattice coordinate grid. Show dots appearing cleanly, then overlay the short orthogonal emerald basis arrows (`Private Key`), swap to the skewed long amber basis arrows (`Public Key`) generating the *identical* dots, drop a rose noisy message dot slightly off a lattice point (`+ Random Noise / LWE`), and watch the emerald basis snap it right back to the exact secret dot!
  - **Visuals:** Full-bleed open SVG coordinate grid (`~1100×820px` centered-left) with a clean vertical legend strip on the far right (3 compact callout pills, no bulky boxes): `1. Good Basis (Private)`, `2. Bad Basis (Public)`, `3. Secret + Noise (LWE)`. Handwritten `Caveat` arrow pointing to the offset dot: *"Find the nearest dot!"*
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    ·     ·     ·     ·     ·     ·     ·                           |
    |       ·     ·     ·     ·     ·     ·     ·    [1] GOOD BASIS      |
    |    ·     ·    ^  ·     ·  *<-- noisy dot       Short, 90° arrows   |
    |       ·     · |-->  ·     ·     ·     ·        = PRIVATE KEY       |
    |    ·     ·     ·     ·     ·     ·     ·                           |
    |       ·   =========>   ·     ·     ·           [2] BAD BASIS       |
    |    ·     · (skewed public arrows)              Long, skewed arrows |
    |       ·     ·     ·     ·     ·     ·          = PUBLIC KEY        |
    |    ·     ·     ·     ·     ·     ·     ·                           |
    |                                                [3] + SMALL NOISE   |
    |       "With skewed arrows, snapping back       Learning With       |
    |        in 768 dimensions is a nightmare"       Errors (LWE)        |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"endless"` → `pop-in` (`vol 0.26`) + fade in lattice dot field across canvas.
    - `"perpendicular"` → `marker-draw` (`vol 0.28`) + draw short orthogonal emerald basis vectors.
    - `"tangled"` → `slide` (`vol 0.28`) + draw long skewed amber basis vectors reaching the same grid points.
    - `"noise"` → `data-blip` (`vol 0.28`) + nudge glowing rose message dot slightly away from a lattice vertex with a dashed offset ring.
    - `"effortless"` → `magnetic-snap` (`vol 0.30`) + snap noisy dot back to nearest lattice point using the emerald basis.

- **Paragraph 11 — Scaling to 768 Dimensions & NIST's Workhorses *(Full-Canvas Dimension & Spec Comparison — No `SectionTitle`)*:**
  - **Voiceover:** *"In two dimensions, your eyes can spot the closest dot instantly. Now stretch that same grid into seven hundred sixty eight or a thousand dimensions. Without the clean private arrows, finding the nearest lattice point explodes into an impossible hyperdimensional maze, and Shor's wave trick has no simple rhythm to grab onto. After an eight year global competition, the National Institute of Standards and Technology locked in two lattice workhorses. ML KEM handles key exchange across networks, while ML DSA handles digital signatures. Their keys are larger than classic elliptic curves, around one kilobyte instead of thirty two bytes, yet still blazingly fast."*
  - **Beat:** Morph the 2D lattice smoothly into a layered 3D→N-D wireframe projection cube with a spinning dimension counter (`2D → 3D → 768D`), then slide into two crisp NIST standard profiles (`ML-KEM · FIPS 203` for Key Exchange, `ML-DSA · FIPS 204` for Signatures) with visual byte-size comparison bars (`X25519: 32 B` vs `ML-KEM-768: 1,184 B`).
  - **Visuals:** Left: animated hyper-lattice SVG projection + `AnimatedNumber` climbing `2 → 768` dimensions. Right: two sleek horizontal spec cards (`FIPS 203: ML-KEM (Kyber)` in cyan, `FIPS 204: ML-DSA (Dilithium)` in emerald) + proportional byte-size bar comparison showing that 1,184 bytes still fits inside a single standard `1,500 B` Ethernet/TCP packet!
  - **Motion & `cueFrame` cues:**
    - `"stretch"` → `scale-up` (`vol 0.28`) + expand 2D grid into spinning multi-dimensional wireframe + counter climbs to `768D`.
    - `"competition"` → `pop-in` (`vol 0.26`) + reveal `NIST 8-Year PQC Standardization` stamp.
    - `"exchange"` → `magnetic-snap` (`vol 0.28`) + illuminate `ML-KEM (FIPS 203)` profile.
    - `"signatures"` → `magnetic-snap` (`vol 0.28`) + illuminate `ML-DSA (FIPS 204)` profile.
    - `"kilobyte"` → `click-subtle` (`vol 0.26`) + fill proportional byte-size comparison bar (`32 B` vs `1,184 B` inside `1,500 B` packet frame).

- **Paragraph 12 — Structured vs. Unstructured Lattices (Closing the Anthropic Loop!) *(Full-Canvas Split Matrix Diagram — No `SectionTitle`)*:**
  - **Voiceover:** *"Now comes the crucial trade off that connects directly back to Anthropic's headline papers. A completely random, unstructured lattice is remarkably tough, yet describing it takes megabyte sized keys that would choke everyday web traffic. To shrink keys down to a single kilobyte, modern standards use structured lattices built from repeating polynomial algebra, so one tiny row generates the entire giant grid. That extra symmetry is what makes web encryption fast, and it is the exact seam Anthropic's model probed. Meanwhile, their companion papers actually strengthened our mathematical confidence in unstructured lattices."*
  - **Beat:** The ultimate "aha!" connection tying the breaking news directly to the math! Side-by-side matrix visualization: Left (`UNSTRUCTURED LATTICE` — Emerald): giant random noise matrix (`~1 MB` key, slow, *zero* algebraic shortcut, **strengthened** by Papers 2–4). Right (`STRUCTURED / MODULE LATTICE` — Amber/Cyan): tiny seed row wrapping cyclically into the full matrix (`~1.2 KB` key, fast, **probed** by Paper 1's galactic quantum shortcut).
  - **Visuals:** Two open-canvas SVG matrix diagrams with visual color-coded cells. Left matrix: chaotic multi-shade dots (`100% Independent Entries` · `~1 MB Key` · `Anthropic Papers 2–4: Stronger Bounds`). Right matrix: shifting diagonal bands clearly showing repeating algebraic symmetry (`1 Compact Row → Full Grid` · `1.2 KB Key` · `Anthropic Paper 1: Galactic Quantum Probe` with subtle amber magnifying lens on the symmetry seam).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    UNSTRUCTURED LATTICE              STRUCTURED (MODULE) LATTICE   |
    |    +---------------------+           +---------------------+       |
    |    | # . * % @ ~ & ! + $ |           | A B C D E F G H I J |       |
    |    | ! @ + . # $ % * ~ & |           | J A B C D E F G H I | <--   |
    |    | % ~ & ! $ # @ + . * |           | I J A B C D E F G H | cyclic|
    |    | * $ . # ~ & ! % @ + |           | H I J A B C D E F G | symm. |
    |    +---------------------+           +---------------------+       |
    |    Key: ~1 MB (Too heavy)            Key: ~1.2 KB (Web-fast!)      |
    |    [✓ Papers 2-4: STRONGER]          [⚠ Paper 1: Galactic Probe]   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"megabyte"` → `pop-in` (`vol 0.28`) + draw left random matrix with `~1 MB` tag.
    - `"shrink"` → `scale-down` (`vol 0.28`) + animate single top row unrolling diagonally into the right structured matrix (`~1.2 KB`).
    - `"seam"` → `ping-radar` (`vol 0.28`) + sweep amber magnifying scanner across the diagonal symmetry bands (`Paper 1 Target`).
    - `"confidence"` → `chime-positive` (`vol 0.28`) + glow emerald verification badge on the left unstructured matrix (`{ keepAtEnd: true }`).

---

## Chapter 05 — AI Meets Cryptanalysis (`05-ai-cryptanalysis`, paragraphs: 13–15)

**Goal:** Explain the strategic paradigm shift that actually scared AI labs and intelligence agencies: physical quantum hardware moves on a decade-long engineering curve, whereas AI paired with formal proof verifiers moves on a software-overnight curve — and clarify the apparent paradox of why the NSA urged moving *to* PQC right after an AI paper examined lattices.

- **Paragraph 13 — Hardware Decades vs. Math Afternoons *(Full-Canvas Dual-Track Race Chart — No `SectionTitle`)*:**
  - **Voiceover:** *"This brings us to why security leaders actually lost sleep. For thirty years, everybody tracked the quantum threat by counting physical qubits in laboratory freezers. Building millions of error corrected qubits is slow, expensive physics that we can see coming from years away. Frontier artificial intelligence breaks that cozy forecast. When models pair reasoning with formal proof verifiers like Lean, they can test thousands of mathematical proof paths overnight without a human getting tired. Hardware progress takes a decade. A clever mathematical shortcut only takes one surprising afternoon."*
  - **Beat:** Full-canvas dual-curve chart comparing two completely different risk profiles: bottom steady diagonal line (`Physical Quantum Hardware — Predictable, Decade-Scale` in cyan) vs. top sudden step-function jump (`AI + Formal Proof Search — Unpredictable Overnight Jumps` in rose/amber), with a sleek closed 4-node diamond loop on the right showing `AI Hypothesis → Lean 4 Proof Check → Counterexample / Feedback → Refine` (using 4-node diamond geometry so arrows never overlap).
  - **Visuals:** Left 58%: open-canvas SVG chart (`Time` on X-axis, `Cryptanalytic Power` on Y-axis) contrasting smooth linear hardware growth against sudden vertical step spikes from AI math discovery. Right 38%: clean 4-node diamond loop (`Frontier Model` → `Proof Search` → `Lean 4 Verifier` → `New Reduction`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  Power ^                     / [!] AI Step Jump     [Frontier AI]  |
    |        |                    |                          /     ^     |
    |        |            _______/ (Afternoon)              v       \    |
    |        |           /                         [Conjecture]  [Refine]|
    |        |      ...-/---- Hardware Qubits               \       ^    |
    |        |   ../         (Decade-scale)                  v     /     |
    |        +---------------------------------> Time   [Lean 4 Check]   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"freezers"` → `slide` (`vol 0.26`) + draw steady dashed cyan hardware curve along the chart.
    - `"forecast"` → `riser-short` (`durationInFrames: 45, vol 0.22`) + trace the AI line up to a sudden vertical step jump.
    - `"Lean"` → `data-blip` (`vol 0.28`) + animate glowing packets orbiting the 4-node AI + Lean 4 diamond loop.
    - `"afternoon"` → `thud-low` (`vol 0.30`) + flash amber/rose step-jump spike callout.

- **Paragraph 14 — Resolving the Paradox: Why Push Toward PQC Now? *(Spacious Decision-Matrix Beat)*:**
  - **Voiceover:** *"Wait a second. If Anthropic's paper looked at lattice math, why did the National Security Agency and those eight tech giants immediately tell everyone to adopt lattice based standards faster? Because the math comparison is not even close. Classic RSA and elliptic curves already have a proven, practical quantum kill switch sitting on the shelf in Shor's algorithm, plus shrinking margins against new mathematical discoveries. Moving to post quantum standards eliminates that known cliff immediately, whereas Anthropic's lattice algorithm remains completely unusable in the real world. Staying on legacy encryption is standing on a burning bridge."*
  - **Beat:** Directly answer the smartest viewer question ("Wait — if AI poked at lattices, why rush *into* lattices?!"). Show a clean visual bridge/risk comparison: Left (`STAY ON RSA / ECC` — Rose): known practical kill switch (Shor's) + HNDL active today + AI narrowing classical margins = `BURNING BRIDGE`. Right (`MIGRATE TO PQC` — Emerald/Cyan): immune to Shor's + galactic attack unusable + gives years of headroom = `SOLID GROUND`.
  - **Visuals:** Clean single-line title (`WHY RUSH INTO POST-QUANTUM NOW?`). Two bold open-canvas visual columns with crisp status pills (`CheckRow` style) and a visual risk gauge (`GaugeRing`) under each: `Legacy RSA/ECC` pinned in rose red danger vs. `NIST PQC` seated calmly in emerald green.
  - **Motion & `cueFrame` cues:**
    - `"Wait"` → `click-subtle` (`vol 0.28`) + highlight the paradox question mark briefly before revealing the two columns.
    - `"kill"` → `error-buzz` (`vol 0.26`) + spike the legacy RSA/ECC `GaugeRing` into rose red (`Shor's Algorithm: PROVEN`).
    - `"eliminates"` → `chime-positive` (`vol 0.28`) + calm emerald `GaugeRing` locks onto `NIST PQC`.
    - `"bridge"` → `thud-low` (`vol 0.28`) + pulse rose warning tag under legacy column.

- **Paragraph 15 — The Flip Side: AI Defending Cryptography *(Full-Canvas Split Loop Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"There is also an encouraging flip side that headlines mostly skipped. The exact same reasoning models and proof checkers that probe for cryptographic weaknesses can also strengthen our defenses. Remember those three companion papers Anthropic released alongside the main attack? They used machine verified proofs to tighten security guarantees for unstructured lattices. Security teams are also starting to aim frontier models at real world cryptographic libraries, hunting down subtle timing bugs and implementation flaws long before attackers find them. Artificial intelligence raises the stakes for offense, yet hands defenders a powerful microscope too."*
  - **Beat:** Balance the narrative with nuance! Show a central `AI + Lean 4` core sending cyan/emerald beams to two defensive pillars: Pillar A (`Mathematical Proofs` — tightening security bounds on unstructured lattices) and Pillar B (`Implementation Audits` — catching timing & side-channel bugs in OpenSSL / TLS C code).
  - **Visuals:** Open-canvas symmetric radial hub: Center glowing cyan node (`AI + Formal Verification`) branching left via `SvgLink` to a `Math Proofs` panel (`Papers 2–4: Unstructured Bounds`) and right to a compact `CodePanel` snippet highlighting a subtle constant-time check bug caught and patched in emerald.
  - **Motion & `cueFrame` cues:**
    - `"defenses"` → `power-up` (`durationInFrames: 36, vol 0.24`) + illuminate central `AI + Formal Verification` hub.
    - `"tighten"` → `success-ding` (`vol 0.26`) + draw left link to `Unstructured Lattice Proofs` (`✓ Verified`).
    - `"libraries"` → `typing-loop` (`durationInFrames: 40, vol 0.16`) + highlight a side-channel bug line in the right `CodePanel` turning from rose to patched emerald.
    - `"microscope"` → `chime-positive` (`vol 0.28`) + pulse both defensive beams steady (`{ keepAtEnd: true }`).

---

## Chapter 06 — Upgrading the Internet (`06-upgrading-internet`, paragraphs: 16–19)

**Goal:** Show concretely how the global migration is actually happening right now — Hybrid TLS 1.3 already protecting billions of sessions, the hidden firmware/PKI iceberg that worried the NSA, non-lattice insurance policies (SLH-DSA & HQC), and the three-step **Crypto-Agility** playbook for engineers.

- **Paragraph 16 — Hybrid Encryption in Action Today *(Full-Canvas Handshake Pipeline — No `SectionTitle`)*:**
  - **Voiceover:** *"Here is the good news. You do not have to bet the entire internet on brand new math alone. Right now, Chrome, Cloudflare, Apple, and Signal are rolling out hybrid encryption inside standard TLS connections. During a hybrid handshake, your browser negotiates two locks side by side, combining classic elliptic curve key exchange with post quantum ML KEM. An attacker would have to break both systems at once to spy on the session. Even better, that extra protection adds roughly one kilobyte to the opening handshake, so everyday users barely notice a millisecond of delay."*
  - **Beat:** Show a sleek full-canvas TLS 1.3 handshake tunnel between `[Browser / App]` and `[Cloud Server]` with two braided lock channels running in parallel (`X25519 Classical` + `ML-KEM-768 Post-Quantum`) fusing into one glowing emerald `Session Key`. Include small `<BrandChip />` badges for Cloudflare & Apple alongside clean labels for Chrome & Signal.
  - **Visuals:** Top strip: 4 sleek deployment pills (`Chrome`, `Cloudflare`, `Apple PQ3`, `Signal PQXDH`). Center: wide horizontal TLS tunnel with dual `SvgLink` rails carrying parallel cyan (`ML-KEM-768`) and emerald (`X25519`) packets into a central `KDF Combiner` node (`BOTH MUST BREAK`). Bottom: minimal latency/overhead readout (`+~1.1 KB handshake` · `< 1 ms overhead`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    DEPLOYED TODAY:  [Chrome] [Cloudflare] [Apple PQ3] [Signal]     |
    |                                                                    |
    |  +----------+   ====[ X25519 (Classic) ]====\     +------------+   |
    |  |  CLIENT  |                                >--> | HYBRID KEY |   |
    |  | (Browser)|   ====[ ML-KEM-768 (PQC) ]====/     | (TLS 1.3)  |   |
    |  +----------+                                     +------------+   |
    |                     BOTH LOCKS MUST BREAK                          |
    |                                                                    |
    |          Handshake Overhead: +1.1 KB  |  Latency: < 1 ms           |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"Cloudflare"` → `slide` (`vol 0.28`) + reveal client/server nodes and the 4 deployed-today badges.
    - `"combining"` → `data-blip` (`vol 0.28`) + launch twin classical + post-quantum packets along parallel rails.
    - `"both"` → `magnetic-snap` (`vol 0.30`) + fuse both rails into the glowing emerald `HYBRID KEY` shield.
    - `"millisecond"` → `success-ding` (`vol 0.26`) + pop in `+1.1 KB | < 1 ms` metric pills below.

- **Paragraph 17 — The Hidden Migration Iceberg *(Full-Canvas Bespoke Iceberg SVG — No `SectionTitle`)*:**
  - **Voiceover:** *"If browsers and cloud providers can switch over quietly, why does every government advisory say migration takes years? Because websites are only the visible tip of the cryptographic iceberg. Beneath the surface sits decades of invisible plumbing. Certificate authorities, hardware security modules, code signing pipelines, banking mainframes, and firmware burned permanently into network routers and satellites. A browser updates itself next Tuesday. A power grid controller or medical device shipped this year might stay in the field for fifteen years. That is why intelligence agencies demanded post quantum firmware signatures immediately."*
  - **Beat:** Iconic open-canvas SVG iceberg divided by a shimmering cyan waterline! Above water (small, emerald): `Browsers & Cloud TLS (Auto-Updates)`. Below water (massive, amber-to-rose): layered strata showing `Certificate Authorities (PKI)`, `Hardware Security Modules`, `Enterprise & Banking APIs`, and at the deep base `Burned-In Firmware & Hardware Roots of Trust (15–20 yr lifespan)`.
  - **Visuals:** Clean minimalist vector iceberg centered on the canvas with left/right callout leader lines — no heavy rectangular cards cluttering the water. Right margin shows lifespan tags (`Days` above waterline vs. `5–20 Years` deep underwater).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                        /\       <-- Browsers & Cloud (Days)        |
    | ~~~~~~~~~~~~~~~~~~~~~~/  \~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~ |
    |                     /      \    <-- Root Certs & PKI (2-5 yrs)     |
    |                   /          \                                     |
    |                  /   HIDDEN   \ <-- HSMs & Code Signing (5-10 yrs) |
    |                 /   PLUMBING   \                                   |
    |                 \              / <-- Routers, Grid, Satellites     |
    |                  \____________/      Burned-In Firmware (15+ yrs)  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:**
    - `"iceberg"` → `slide` (`vol 0.28`) + draw waterline and small bright tip above water.
    - `"plumbing"` → `scale-up` (`vol 0.28`) + reveal massive submerged iceberg body descending smoothly downward.
    - `"Tuesday"` → `pop-in` (`vol 0.26`) + flash quick green badge on tip (`Auto-Update: Days`).
    - `"fifteen"` → `thud-low` (`vol 0.30`) + highlight deep rose firmware stratum (`15–20 Year Lifespan`).

- **Paragraph 18 — Non-Lattice Insurance Policies *(Full-Canvas 3-Pillar Architecture Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"There is another smart lesson baked into modern standards. Never bet the planet on a single mathematical family. Even though structured lattices remain secure today, standards bodies deliberately built non lattice backup plans. For digital signatures, NIST standardized SLH DSA, a conservative scheme built purely on cryptographic hash functions. Its signatures are larger and slower, yet it uses zero lattice math at all, making it ideal for root certificates and firmware. And for key exchange, NIST also selected HQC, a code based algorithm designed as a drop in backup if lattices ever stumble."*
  - **Beat:** Show three distinct mathematical "vault pillars" standing side by side on open canvas so viewers see defense-in-depth at a glance: Pillar 1 (Cyan — `Lattices`: ML-KEM / ML-DSA, Primary Workhorse), Pillar 2 (Emerald — `Hash Functions`: SLH-DSA / FIPS 205, Zero Lattice Math, Root & Firmware), Pillar 3 (Amber — `Error-Correcting Codes`: HQC, Non-Lattice KEM Backup).
  - **Visuals:** Three tall, clean architectural columns directly on the backdrop with distinct miniature icon emblems (geometric grid / hash chain / error-correction matrix), clear trade-off chips (`Fast · ~1 KB` vs. `Conservative · Hash-Only` vs. `Code-Based Backup`), and a handwritten `Caveat` note bridging all three: *"Different math = no single point of failure."*
  - **Motion & `cueFrame` cues:**
    - `"family"` → `pop-in` (`vol 0.28`) + reveal Pillar 1 (Lattices) on the left.
    - `"hash"` → `magnetic-snap` (`vol 0.28`) + reveal Pillar 2 (`SLH-DSA · FIPS 205`) in the center with emerald `0% Lattice Math` pill.
    - `"firmware"` → `click-subtle` (`vol 0.26`) + attach `Root Certs & Firmware` tag to Pillar 2.
    - `"selected"` → `magnetic-snap` (`vol 0.28`) + reveal Pillar 3 (`HQC · Code-Based KEM`) on the right + handwritten bridging note.

- **Paragraph 19 — Crypto-Agility: The Real Engineering Playbook *(Spacious 3-Step Checklist Beat)*:**
  - **Voiceover:** *"Put all of this together, and the ultimate takeaway for every developer and engineering team is one phrase: crypto agility. For decades, companies hardcoded RSA directly into databases, tokens, and hardware, assuming it would last forever. In an era of quantum research and rapid artificial intelligence cryptanalysis, no algorithm deserves blind permanence. Start with three practical moves. First, build an automated inventory of every key and certificate in your stack. Second, turn on hybrid TLS at your edge and load balancers. Third, decouple cryptography from business logic so swapping algorithms becomes a routine configuration update instead of a multiyear emergency."*
  - **Beat:** Crisp, actionable engineering takeaway beat. Single-line display title (`THE REAL GOAL: CRYPTO-AGILITY`), followed by three wide, calm `CheckRow` progression rows directly on the open canvas with clean right-side action badges (`01. Inventory`, `02. Hybrid Edge`, `03. Modular Swap`).
  - **Visuals:** Clean single-line title + three generously spaced horizontal rows (not cramped cards) that illuminate sequentially from dimmed → active emerald with subtle terminal/config icon accents (`TLS 1.3 X25519MLKEM768`, `CBOM / Key Inventory`, `Algorithm-Agnostic Interface`).
  - **Motion & `cueFrame` cues:**
    - `"agility"` → `chime-positive` (`vol 0.28`) + glow title keyword `CRYPTO-AGILITY`.
    - `"inventory"` → `success-ding` (`vol 0.26`) + activate Row 1 (`Automated Crypto Inventory / CBOM`).
    - `"edge"` → `success-ding` (`vol 0.26`) + activate Row 2 (`Enable Hybrid TLS at Edge & Proxies`).
    - `"routine"` → `success-ding` (`vol 0.28`) + activate Row 3 (`Decouple Crypto → Config-Level Swaps`) (`{ keepAtEnd: true }`).

---

## Chapter 07 — Outro (`07-outro`, paragraphs: 20–21)

**Goal:** Deliver a sharp 3-point visual synthesis recap that leaves viewers feeling informed rather than panicked, then close with a clean Spokio Studio outro leaving YouTube's right-hand end-screen card zone unobstructed.

- **Paragraph 20 — Three Takeaways That Actually Matter *(Spacious 3-Point Synthesis Beat)*:**
  - **Voiceover:** *"So here is the real story behind the headlines. First, internet encryption did not collapse, and Anthropic's theoretical lattice attack stays strictly in the galactic chalkboard zone. Second, artificial intelligence just compressed the timeline for mathematical surprises, proving we cannot procrastinate on retiring vulnerable legacy RSA and elliptic curves. And third, the path forward is already running today through hybrid TLS, non lattice backups, and crypto agile software built to adapt. The panic was a false alarm, yet the wake up call could not be more real."*
  - **Beat:** Clean 3-row visual synthesis directly on open canvas (no cluttered boxes): `1. No Collapse Today (Galactic Attack)` in emerald, `2. AI Compressed the Math Clock` in amber, `3. Hybrid PQC + Crypto-Agility Wins` in cyan. Bottom closing line fades in calmly: *"False alarm today. Real wake-up call for the decade."*
  - **Visuals:** Crisp single-line title (`THE REAL STORY`). Three bold numbered horizontal takeaway lines with generous vertical breathing room and minimal glowing tone accents.
  - **Motion & `cueFrame` cues:**
    - `"collapse"` → `pop-in` (`vol 0.28`) + light up Takeaway 1 (Emerald).
    - `"compressed"` → `pop-in` (`vol 0.28`) + light up Takeaway 2 (Amber).
    - `"adapt"` → `pop-in` (`vol 0.28`) + light up Takeaway 3 (Cyan).
    - `"wake"` → `chime-positive` (`vol 0.28`) + fade in closing motto strip cleanly.

- **Paragraph 21 — Spokio Studio Sign-Off *(OutroScene Beat — Right-Side End-Screen Safe Zone Clear)*:**
  - **Voiceover:** *"If this breakdown cleared up the post quantum headlines for you, hit the like button and subscribe for more deep dives on the technology reshaping our digital world. Drop a comment below and let me know whether your team has started auditing legacy encryption keys yet, or what part of lattice math surprised you most. Thank you so much for watching, and I will see you in the next one."*
  - **Beat:** Render `<OutroScene />` (`{ keepAtEnd: true }` built-in) with crisp left-column Spokio Studio branding, recap pill strip, and Like / Subscribe / Comment prompt while keeping YouTube's right-hand end-screen video/subscribe card zone completely unobstructed.
  - **Visuals:** `<OutroScene />` left-aligned hero block with cyan/emerald lattice accent + subtle comment prompt badge (`Has your team audited RSA/TLS yet?`). Right side stays clean open gradient for YouTube end-screen cards.
  - **Motion & `cueFrame` cues:**
    - `"like"` → `pop-in` (`vol 0.26`) + highlight Like & Subscribe pills.
    - `"comment"` → `bubble-pop` (`vol 0.26`) + reveal comment question prompt card.
    - `"watching"` → `chime-positive` (`vol 0.26`) + calm final glow hold (`{ keepAtEnd: true }`).
