# Storyboard — Post-Quantum Cryptographic Algorithms

- **Target length:** **10–15 minutes** (~2,200 spoken words, est. ~12:40 including clip/chapter padding and 2.0s brand sting; verify with `mycli remotion doctor --storyboard`)
- **Audience:** Software engineers and curious developers — strong visual and geometric intuition for every major post-quantum mathematical family (lattices, hashes, error-correcting codes, and isogenies), skipping formal algebraic proofs while keeping algorithm mechanics front and center.
- **Canvas & visual system (`src/theme/tokens.ts`, `src/ui/Stage.tsx`):** 1920×1080, 30 fps, full-canvas compact safe padding (`80px` X / `54px` Y → `1760×972px` live visual area)
  - Background: `#131B2E` (gradient to `#0F172A`) | Surface cards: `#1C2842` / `#253456` | Subtle border: `rgba(255,255,255,0.14)`
  - **Semantic color coding (consistent across every chapter):**
    - **Cyan (`#38BDF8`)** — Primary concepts, lattice workhorses (`ML-KEM`, `ML-DSA`, `FN-DSA`), active geometric/data paths
    - **Amber (`#F59E0B`)** — Trade-offs, byte-size/latency pressure, conservative & backup families (`SLH-DSA`, `Classic McEliece`, `HQC`)
    - **Emerald (`#34D399`)** — Quantum resistance, mathematical guarantees, hybrid rollout wins, key takeaways
    - **Rose (`#FB7185`)** — Quantum breaks (`Shor` vs. `RSA`/`ECC`), classical collapse (`SIKE`), security warnings, bottlenecks
  - Typography (`public/fonts/`, `src/theme/fonts.ts`): `Space Grotesk` (`display`) for titles & thumbnails, `Inter` (`sans`) for body & labels, `JetBrains Mono` (`mono`) for byte sizes, cipher labels, matrices, and equations, `Caveat` (`handwritten`) for margin annotations.
  - Audio (`src/lib/audio.tsx`): `VoiceoverTrack` (`public/voiceover/*.mp3`), global `<BackgroundMusic />` mounted once in `src/Video.tsx` (`public/music/bg-ambient.mp3`, `volume={0.08}`), and typed `<Sfx />` cues (`public/sfx/*.mp3`).
- **Motion-design & anti-slide-deck rules:**
  - **Bespoke mathematical visuals on open canvas:** Draw vector lattices, wave-interference period finders, Merkle/hypertree pyramids, noisy codeword bitstrips, elliptic-curve isogeny graphs, and proportional byte-size bars directly on `<Stage>`'s dark backdrop with generous breathing room — using `<Card>` sparingly only where grouping aids comprehension.
  - **No permanent header/legend chrome:** `<Stage>` uses its default transient chapter badge (`0px` layout cost, fades out after `~2.5s`).
  - **Busy illustration beats** omit `<SectionTitle>` completely so the bespoke SVG diagram owns the full `1920×1080` canvas. **Spacious thesis/recap beats** keep a crisp single-line title only.
  - Reveal primary visual structure early in each beat (no blank-screen delays), activate highlights/packets/state transitions on unique unhyphenated `cueFrame()` words, and pass `{ keepAtEnd: true }` to `sceneWindow()` on each chapter's last paragraph.

### Per-Chapter Word Budget Summary

| Chapter | ID | Paragraphs | Focus | Target Words | Est. Time |
| --- | --- | --- | --- | ---: | ---: |
| 01 — Hook | `01-hook` | 1 | Harvest Now, Decrypt Later paradox (25–45s, < 60s) | ~96 | ~0:34 |
| *Brand Sting* | — | — | *Spokio wipe (silent, configured in `video.config.json`)* | — | *0:02* |
| 02 — The Asymmetric Quantum Cliff | `02-quantum-cliff` | 2–4 | Shor vs. Grover; why public-key falls and symmetric survives | ~272 | ~1:34 |
| 03 — Lattices: Needles in a Noisy Grid | `03-lattices` | 5–9 | Good vs. bad bases, SVP, LWE, ML-KEM, ML-DSA, FN-DSA | ~455 | ~2:36 |
| 04 — Hash-Based Signatures | `04-hash-based` | 10–13 | One-time hash keys, Merkle trees, stateless hypertrees in SLH-DSA | ~355 | ~2:02 |
| 05 — Code-Based Cryptography | `05-code-based` | 14–17 | Error-correcting codes + noise; Classic McEliece vs. HQC | ~358 | ~2:03 |
| 06 — When Post-Quantum Breaks: SIKE | `06-isogenies-cautionary` | 18–20 | Isogeny graphs, Castryck-Decru classical break, mathematical diversity | ~276 | ~1:35 |
| 07 — Trade-Offs & The Quiet Rollout | `07-tradeoffs-rollout` | 21–23 | Four-family byte/speed matrix + hybrid TLS and messaging wrap-up | ~268 | ~1:32 |
| 08 — Recap & Outro | `08-outro` | 24–25 | Three-pillar takeaway recap + Spokio Studio CTA | ~120 | ~0:42 |
| **Total** | **8 chapters** | **25 paras** | **Broad PQC mathematical family taxonomy** | **~2,200** | **~12:40** |

---

## Chapter 01 — Hook (`01-hook`, paragraphs: 1)

**Goal:** Open immediately with the *Harvest Now, Decrypt Later* paradox — explaining why the internet is urgently swapping its cryptographic foundation years before a cryptographically relevant quantum computer even exists. Keep strictly tight (25–45s, under 60s) and land on a calm, fully revealed final frame under the brand sting wipe-in.

- **Paragraph 1 — The Harvest Now, Decrypt Later Paradox *(Full-Canvas Busy Illustration Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Right now, no quantum computer can break the encryption guarding your bank login or private messages. Yet the internet is already racing to replace the math behind modern security. Why the urgency? Because of a threat called harvest now, and decrypt later. Adversaries are silently recording encrypted traffic today, stashing it in massive vaults, and waiting for a future quantum machine to unlock those secrets. To stop that clock, cryptographers built entirely new families of post-quantum ciphers, each resting on a wildly different hard problem."*
  - **Beat:** Split-timeline SVG flow across the open canvas: encrypted TLS packets flow smoothly between Client and Server on top, while a shadowed rose siphon taps the wire, pouring ciphertext archives into a cold storage vault connected along a dashed timeline arrow to a glowing future quantum processor unlocking them. On the final sentence, the vault timeline fractures into 4 glowing mathematical family icons (Lattice Grid, Hash Pyramid, Code Bitstrip, Isogeny Graph) ready to launch the journey.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  [ TODAY ]                                           [ FUTURE ]    |
    |                                                                    |
    |  (Client) ====== encrypted TLS packets ======> (Server)            |
    |                     |                                              |
    |                     v  silent tap (rose)                           |
    |               +-----------+    years later     +----------------+  |
    |               |  ARCHIVE  | - - - - - - - - -> |  QUANTUM CORE  |  |
    |               |   VAULT   |                    |  [ DECRYPTED ] |  |
    |               +-----------+                    +----------------+  |
    |                                                                    |
    |  --- 4 Post-Quantum Families (subtle cyan/amber/emerald strip) --- |
    |     [ Lattice ]    [ Hash Tree ]    [ Error Code ]   [ Isogeny ]   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal Client–Server encrypted TLS link immediately at beat start; on `"racing"` → `data-blip` SFX + speed up packet stream; on `"harvest"` → `thud-low` SFX + rose wiretap siphon drops into Archive Vault; on `"vaults"` → `tick-digital` SFX + stacked encrypted archive blocks fill inside vault; on `"unlock"` → `glitch-short` SFX + dashed future bridge activates and Quantum Core cracks padlock open; on `"families"` → `chime-positive` SFX + reveal the 4 clean mathematical glyphs along the lower canvas (no transition SFX at clip end so brand sting audio lands cleanly).

> **Brand sting** — after `01-hook` · 2.0s · silent (no voiceover) · configured in `video.config.json → brandSting`

---

## Chapter 02 — The Asymmetric Quantum Cliff (`02-quantum-cliff`, paragraphs: 2–4)

**Goal:** Demystify *what* quantum computers actually break and what survives. Show the stark asymmetry between Shor's algorithm (catastrophic collapse of RSA and ECC) and Grover's algorithm (manageable square-root dent on AES and SHA), framing the exact two primitives we must rebuild: key encapsulation and digital signatures.

- **Paragraph 2 — Shor's Algorithm and Hidden Periods *(Full-Canvas Busy Illustration Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"First, forget the myth that quantum computers break encryption by trying every password simultaneously. What actually breaks public-key cryptography is Shor's algorithm, discovered back in nineteen ninety four. Classical systems like RSA and elliptic curves rely on hidden traps, factoring giant numbers or reversing discrete logarithms. Shor turns both traps into a period finding problem. Using quantum wave interference, wrong answers cancel out while the repeating rhythm spikes, letting a large machine recover the secret key in hours."*
  - **Beat:** Bespoke open-canvas wave interference visualizer. Left side shows RSA (`N = p × q`) and ECC (`Q = k · G`) as glowing cyan trapdoor padlocks; center renders an animated quantum Fourier interference spectrum where chaotic oscillating waves constructively interfere into tall, razor-sharp rose period spikes; right side shows the exponential speedup curve collapsing decades of classical work into polynomial time.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   PUBLIC-KEY TRAPS             QUANTUM WAVE INTERFERENCE           |
    |                                                                    |
    |  [ RSA: N = p * q ]               |        |        |              |
    |                           ~~~^~~~~|~~~^~~~~|~~~^~~~~|~~~           |
    |  [ ECC: Q = k * G ]       wrong answers cancel -> PERIOD SPIKES    |
    |                                                                    |
    |   Classical: 2^(n^(1/3))  =================>  [ BILLIONS OF YRS ]  |
    |   Shor's:    O(n^3)       ===>                [ HOURS / BROKEN  ]  |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** No entry whoosh SFX (plays right out of brand sting wipe-out); reveal RSA/ECC trapdoor nodes and quiet sine waves immediately; on `"discovered"` → `pop-in` SFX + highlight `Shor's Algorithm (1994)` badge; on `"period"` → `ping-radar` SFX + phase-lock waves into repeating peaks; on `"cancel"` → `scale-up` SFX + background ripples flatten while rose period spikes shoot upward; on `"recover"` → `error-buzz` SFX + RSA and ECC padlocks crack open in rose.

- **Paragraph 3 — Grover's Algorithm: Why AES and SHA Survive *(Full-Canvas Comparison Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Now compare that catastrophe to symmetric cryptography like AES and cryptographic hashes like SHA two fifty six. Because symmetric ciphers lack that neat algebraic shortcut, a quantum computer falls back on Grover's algorithm, a generic unstructured search. Grover only gives a quadratic speedup, meaning it cuts effective key strength in half. A one hundred twenty eight bit key drops toward sixty four bits of security, which is too close for comfort. The fix, however, is refreshingly boring. Double the key to AES two fifty six, and even an ideal quantum machine still hits a wall."*
  - **Beat:** Clean split comparison on open canvas with horizontal logarithmic security-bit meter bars (no dense boxes). Top bar shows `AES-128` shrinking from `128-bit` down to `64-bit` (amber warning zone) under Grover's `√N` lens; bottom bar shows `AES-256` halving to `128-bit` — still solidly inside the emerald `QUANTUM SAFE` fortress (`2^128` operations). Handwritten `Caveat` callout: *"√N hurts, but 2^128 is still cosmic."*
  - **Motion & `cueFrame` cues:** Reveal AES-128 and AES-256 baseline bars at beat start; on `"unstructured"` → `slide` SFX + sweep a glowing amber `√N` divider line across both bars; on `"half"` → `scale-down` SFX + compress AES-128 bar down into the 64-bit warning zone; on `"Double"` → `toggle-on` SFX + expand AES-256 bar; on `"wall"` → `success-ding` SFX + stamp emerald `SAFE (128-bit effective)` shield + handwritten note.

- **Paragraph 4 — The Two Primitives We Must Replace *(Spacious Thesis Beat — Single-Line `SectionTitle`)*:**
  - **Voiceover:** *"So symmetric encryption and hashing are mostly fine. The real emergency is public-key cryptography, specifically two core jobs holding the internet together. Job one is key encapsulation, letting two strangers agree on a shared secret across an untrusted network. Job two is digital signatures, proving that a software update or web certificate truly came from its author. Every post-quantum family we are about to explore replaces these pillars using math that resists both classical supercomputers and quantum period finding."*
  - **Beat:** Clean single-line title: *"What Actually Needs Replacing"*. Below, an open two-pillar architectural split with subtle glowing underlines (not heavy boxes): Left pillar — **KEM (Key Encapsulation)** with Alice & Bob exchanging an encapsulated emerald shared secret over an open wire; Right pillar — **Digital Signatures** with a verified emerald seal stamped on a certificate & software binary; bottom strip shows the 4 upcoming PQC family badges dimmed and ready.
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal single-line title + dimmed two-pillar icons early; on `"encapsulation"` → `magnetic-snap` SFX + animate Alice→Bob ciphertext capsule unlocking identical emerald shared keys; on `"signatures"` → `pop-in` SFX + stamp verified checkmark seal onto certificate icon; on `"explore"` → `chime-positive` SFX + illuminate the 4 family teaser pills below.

---

## Chapter 03 — Lattices: Needles in a Noisy Grid (`03-lattices`, paragraphs: 5–9)

**Goal:** Build deep, memorable geometric intuition for lattice-based cryptography — the fast, compact workhorse family behind NIST's primary standards (`ML-KEM` / Kyber and `ML-DSA` / Dilithium, plus `FN-DSA` / Falcon). Make good vs. bad bases, Shortest Vector Problem (SVP), and Learning With Errors (LWE) click visually.

- **Paragraph 5 — High-Dimensional Lattices and Good vs. Bad Bases *(Full-Canvas Geometric Illustration Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Start with the undisputed workhorse of post-quantum cryptography, lattice-based math. Imagine an infinite grid of evenly spaced dots stretching across space, called a lattice. In two dimensions, finding the grid dot closest to a target looks trivial. You can spot it in a heartbeat. Now stretch that grid across five hundred or a thousand dimensions. You can describe the same grid with a good basis of short, perpendicular steps, or a twisted bad basis of long, slanted vectors."*
  - **Beat:** Full-canvas bespoke SVG 2D oblique lattice dot-field extending edge to edge. Starts with short, clean orthogonal-ish cyan basis vectors (`b₁, b₂`) stepping effortlessly to a nearby target dot; then smoothly morphs into a long, sharply skewed rose bad basis (`B₁, B₂`) spanning the *exact same* dot grid, with a subtle floating `2D → 512D → 1024D` dimension counter rising in the corner.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  .    .    .    .    .    .    .    .    .    .    [ dim: 1024 ]   |
    |                                                                    |
    |  .    .    .    .   (o) Target    .    .    .    .                 |
    |                   ^   \                                            |
    |  .    .    .  b2 |     \ short hop   =========> Long skewed bad    |
    |                  |      \            /          basis (B1, B2)     |
    |  .    .    .  (0)--->b1  .    .     /   .    .    .                |
    |               Good Basis (cyan)    Bad Basis (rose)                |
    |  .    .    .    .    .    .    .    .    .    .    .               |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal full-canvas lattice dots and origin immediately; on `"closest"` → `pop-in` SFX + drop glowing amber target point near a lattice node; on `"thousand"` → `scale-up` SFX + animate dimension readout `2D → 512D → 1024D`; on `"good"` → `chime-positive` SFX + draw short perpendicular cyan arrows `b₁, b₂`; on `"bad"` → `thud-low` SFX + extend long skewed rose vectors `B₁, B₂` overlapping the same grid.

- **Paragraph 6 — Shortest Vector and Learning With Errors *(Full-Canvas Math-Intuition Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"With a good private basis, snapping a noisy point to the nearest dot takes microseconds. With only the scrambled public basis, finding that shortest vector becomes a nightmare even for quantum computers. Modern schemes turn this geometry into algebra through Learning With Errors. Take a normal system of linear equations any undergrad could solve with basic row reduction. Add a tiny pinch of random noise to every answer. That microscopic fuzz destroys Gaussian elimination completely, building a rock-solid cryptographic fortress."*
  - **Beat:** Two-stage open-canvas animation: Left shows a clean matrix equation `A · s = b` (cyan) where crisp Gaussian row-reduction lines instantly solve for `s`; then on `"noise"`, an amber `+ e` error vector injects shimmering jitter into every row (`A · s + e = b`), causing the solver lines to diverge and scatter into a chaotic cloud of candidate points.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   WITHOUT NOISE (Easy)                 WITH TINY NOISE (LWE)       |
    |                                                                    |
    |   [  A  ] * [ s ] = [ b ]             [  A  ] * [ s ] + [ e ] = b' |
    |                                                         ^^^^       |
    |   Row reduction -> EXACT s             Gaussian elim -> SCATTERED  |
    |   [SOLVED IN O(n^3)] (emerald)         [ERROR EXPLODES] (rose)     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal clean `A · s = b` linear system on left immediately; on `"microseconds"` → `data-blip` SFX + snap noisy dot cleanly onto lattice point; on `"Errors"` → `slide` SFX + shift focus to algebraic LWE panel on right; on `"noise"` → `glitch-short` SFX + inject glowing amber `+ e` jitter onto every equation output; on `"destroys"` → `error-buzz` SFX + show row-reduction wave exploding into chaotic error bars; on `"fortress"` → `chime-positive` SFX + highlight emerald `Module-LWE` badge.

- **Paragraph 7 — ML-KEM (Kyber): Encapsulating a Shared Secret *(Full-Canvas Protocol Flow Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"That noisy equation trick powers ML-KEM, originally called Kyber, which NIST standardized as FIPS two hundred three for key encapsulation. Here is how it works. Alice builds a public key from a random matrix plus her secret mixed with slight error. Bob combines his own small secret and noise to wrap a shared key inside a noisy lattice point and returns the ciphertext. Because Alice holds the original secret, the big terms cancel out, letting her round away the fuzz and recover the key."*
  - **Beat:** Clean 3-column Alice ↔ Channel ↔ Bob protocol diagram directly on the dark canvas (minimal framing, crisp vector packets). Step 1: Alice publishes `(A, t = A·s + e)`. Step 2: Bob encapsulates `m` into noisy ciphertext `(u, v)` and sends it left. Step 3: Alice computes `v - s·u`, visually watching the large `A·s·r` term cancel cleanly to zero, leaving `m + tiny noise`, which snaps cleanly to exact bits via a rounding threshold bar!
  - **Motion & `cueFrame` cues:** Reveal Alice and Bob protocol nodes + FIPS 203 chip at beat start; on `"matrix"` → `pop-in` SFX + send cyan public key `(A, t)` rightward; on `"wrap"` → `magnetic-snap` SFX + Bob folds shared secret `m` + amber noise into ciphertext capsule `(u, v)`; on `"cancel"` → `swish` SFX + animate the big matrix product crossing out cleanly inside Alice's decoder; on `"round"` → `success-ding` SFX + noisy waveform snaps onto crisp `0 / 1` emerald shared-key bits.

- **Paragraph 8 — ML-DSA (Dilithium): Signing Without Leaking the Secret *(Full-Canvas Loop Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Lattices also anchor NIST's primary signature standard, originally known as Dilithium. Signing with lattices hides a subtle trap. If you directly combine your short secret with a message, the signature leans toward that secret, and collecting enough samples leaks the key. Dilithium avoids this using Fiat-Shamir with aborts. The signer adds a fresh random mask, checks whether the result stays safely inside a centered box, and if it nears the edge, discards it and retries."*
  - **Beat:** Bespoke open-canvas 2D centered-box geometry diagram (rejection sampling visualized!). A glowing cyan safe-region square sits in the center of the canvas. Candidate signature vectors `z = y + c·s` shoot out from the origin: one lands near the rose outer boundary (annotated *"Leaks secret direction!"* → `ABORT & RETRY`), while the next masked vector lands squarely inside the centered emerald safe zone (`PUBLISH SIGNATURE`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |              ML-DSA (FIPS 204) — REJECTION SAMPLING                |
    |                                                                    |
    |                 +---------------------------+                      |
    |                 |  [SAFE CENTERED BOX]      |  x Attempt 1 (rose)  |
    |                 |                           |    near edge ->      |
    |                 |       (0)----> z2 [OK]    |    ABORT & RETRY     |
    |                 |             (emerald)     |                      |
    |                 +---------------------------+                      |
    |                                                                    |
    |   z = y (mask) + c * s (secret)  -->  Distribution hides s!        |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal centered safe-box geometry and `ML-DSA · FIPS 204` pill early; on `"leaks"` → `thud-low` SFX + highlight rose bias halo around unmasked vector; on `"aborts"` → `pop-in` SFX + animate Attempt 1 landing outside the safe margin; on `"edge"` → `error-buzz` SFX + red `X` discards Attempt 1; on `"retries"` → `success-ding` SFX + Attempt 2 snaps cleanly inside the emerald safe box and emits verified signature badge.

- **Paragraph 9 — Speed, Compactness, and FN-DSA (Falcon) *(Spacious Comparison Strip Beat — Single-Line `SectionTitle`)*:**
  - **Voiceover:** *"What makes lattices so attractive to engineers is balance. Both ML-KEM and ML-DSA run blistering fast on ordinary CPUs, accelerated by polynomial math called the Number Theoretic Transform. NIST is also finalizing a third lattice signature called FN-DSA, born from Falcon, shrinking signatures under seven hundred bytes for tight networks, though its delicate floating point sampling is hard to code without side channels. Still, putting every cryptographic egg in one lattice basket carries real risk, bringing us to our second family."*
  - **Beat:** Crisp single-line title: *"Why Lattices Lead — And Why We Need Backups"*. Open horizontal comparison strip of the 3 lattice schemes (`ML-KEM-768: ~1.1 KB`, `ML-DSA-65: ~3.3 KB`, `FN-DSA-512: ~0.67 KB` with an amber warning badge `"Delicate FP sampling"`), plus a subtle `NTT Fast Path` cyan pulse bar and a handwritten `Caveat` margin note at bottom right: *"All three share lattice math — what if a break hits lattices?"*
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal single-line title and three lattice spec rows immediately; on `"fast"` → `scale-up` SFX + pulse NTT speed meter bars across ML-KEM and ML-DSA; on `"Falcon"` → `pop-in` SFX + highlight compact `666 B` FN-DSA bar; on `"delicate"` → `click-subtle` SFX + flag amber floating-point caution badge; on `"basket"` → `marker-draw` SFX + circle all three under a single `"LATTICE ASSUMPTION"` bracket with handwritten question note.

---

## Chapter 04 — Hash-Based Signatures (`04-hash-based`, paragraphs: 10–13)

**Goal:** Showcase the most mathematically conservative family in post-quantum cryptography: **hash-based signatures (`SLH-DSA` / SPHINCS+, FIPS 205)**. Visually build the ladder from a simple one-time Lamport/Winternitz chain → Merkle tree → stateless multi-layer hypertree, making the tiny-key / huge-signature trade-off crystal clear.

- **Paragraph 10 — Zero Exotic Math: One-Time Hash Signatures *(Full-Canvas Chain Illustration Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"If lattices feel too clever for comfort, hash-based signatures go the opposite direction. They rely on zero exotic algebra, no lattices, no elliptic curves, just a plain cryptographic hash function like SHA two fifty six. The core idea dates back to nineteen seventy nine. Generate random secret values, hash each one down a one-way chain, and publish the final endpoints as your public key. To sign a message, reveal intermediate links along those chains. Anyone can hash forward to verify, yet nobody can invert backward."*
  - **Beat:** Bespoke open-canvas SVG hash-chain visualizer (Winternitz-style one-way chains). Three parallel horizontal chains of glowing nodes flow left-to-right (`secret → H() → H() → H() → Public Endpoint`). Message bits pick exact intermediate positions to reveal; cyan verification packets hop strictly forward to match the published endpoints, while a rose backward arrow slams into a solid one-way diode wall (`H⁻¹ IMPOSSIBLE`).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |   SECRET SEED       ONE-WAY HASH CHAINS           PUBLIC KEY       |
    |                                                                    |
    |   [ s1 ] ---> (●) ---> [REVEAL] ---> (●) ---> [ Endpoint 1 ]       |
    |   [ s2 ] ---> [REVEAL] ---> (●) ---> (●) ---> [ Endpoint 2 ]       |
    |   [ s3 ] ---> (●) ---> (●) ---> [REVEAL] ---> [ Endpoint 3 ]       |
    |                                                                    |
    |   Verify: hash FORWARD -----> [OK]   |   Reverse: <--|X| BLOCKED   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal the three dimmed hash chains immediately; on `"exotic"` → `pop-in` SFX + flash `SHA-256 / SHAKE256 ONLY` emerald pill; on `"endpoints"` → `data-blip` SFX + cascade forward arrows from secret nodes to public endpoints; on `"reveal"` → `magnetic-snap` SFX + illuminate intermediate signature nodes; on `"forward"` → `success-ding` SFX + forward verification pulses reach endpoints; on `"invert"` → `thud-low` SFX + rose reverse arrow bounces off one-way barrier.

- **Paragraph 11 — The One-Time Catch and Merkle Trees *(Full-Canvas Tree Diagram Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"There is one huge catch with a simple hash signature. You can only use a key pair once. Sign a second message with the same chain, and you expose enough extra links for an attacker to forge signatures freely. Ralph Merkle solved this by stacking thousands of one-time public keys as leaves of a binary hash tree. Pair neighboring leaves and hash them upward layer by layer until a single tiny root remains. Now a single thirty two byte key commits to millions underneath."*
  - **Beat:** Full-canvas bespoke SVG Merkle tree building dynamically from leaves to root on the dark canvas. Starts by flashing a rose `"REUSE = FORGERY"` warning on a single leaf; then zooms out to reveal 8 glowing leaf slots hashing upward in pairs to a single tiny `32-byte Root` emerald node at the apex, with one active leaf's cyan authentication path lighting up cleanly to the root.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                       [ 32-BYTE ROOT ]  <-- Single Public Key      |
    |                         /          \                               |
    |                    ( H01 )        ( H23 )                          |
    |                    /    \         /    \                           |
    |                 (H0)    (H1)   (H2)    (H3)                        |
    |                 /  \    /  \   /  \    /  \                        |
    |                [K0][K1][K2][K3][K4][K5][K6][K7]  <-- 1-Time Keys   |
    |                 ^^                                                 |
    |             Active leaf + sibling auth path -> verifies to Root    |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal single leaf and dimmed tree skeleton early; on `"once"` → `error-buzz` SFX + show rose double-use collision warning on leaf; on `"stacking"` → `slide` SFX + illuminate the full row of leaf keys; on `"upward"` → `scale-up` SFX + cascade pairwise hashing upward tier by tier; on `"root"` → `chime-positive` SFX + lock the tiny glowing `32 B` emerald Root Public Key at the top.

- **Paragraph 12 — Going Stateless: SLH-DSA (SPHINCS+) Hypertrees *(Full-Canvas Hypertree Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Early Merkle schemes had one scary operational flaw. They were stateful. Restore a server backup and reuse an old leaf index, and your security evaporates instantly. NIST's standardized stateless hash signature, originally named Sphinx Plus, eliminates state completely. It builds an enormous hypertree of stacked Merkle trees with trillions of bottom leaves, paired with small few-time signature sets at the base. Each message hashes pseudo randomly to a fresh leaf, avoiding accidental reuse without tracking any counter."*
  - **Beat:** Vertical layered SVG hypertree illustration spanning the canvas: Top mini-tree signs the root of a middle mini-tree, which signs a lower mini-tree, terminating in a vast shimmering bottom band labeled `2⁶⁴+ leaves` + amber `FORS` few-time forest. A single message hash drops like a laser pointer to a pseudo-random bottom leaf and traces a glowing cyan path all the way back to the single 32-byte root!
  - **Motion & `cueFrame` cues:** Reveal 3-tier hypertree silhouette and `SLH-DSA · FIPS 205` badge immediately; on `"flaw"` → `thud-low` SFX + brief amber warning badge (`VM snapshot rollback = reuse risk`); on `"eliminates"` → `toggle-on` SFX + clear state warning and snap on `STATELESS` emerald pill; on `"enormous"` → `data-blip` SFX + link top, middle, and bottom Merkle layers; on `"fresh"` → `ping-radar` SFX + drop pseudo-random selection beam into bottom FORS leaf and light the full verification spine upward.

- **Paragraph 13 — The Trade-Off: Tiny Keys, Heavy Signatures *(Spacious Trade-Off Visual Beat — Single-Line `SectionTitle`)*:**
  - **Voiceover:** *"That pure hash foundation makes SLH-DSA the ultimate conservative insurance policy. Even if a breakthrough wrecked every lattice algorithm tomorrow, hash-based signatures would still stand untouched. You do pay a steep engineering price for that peace of mind. While the public key is an adorable thirty two bytes, a single signature balloons to roughly eight kilobytes in compact mode, or seventeen kilobytes in fast mode, and signing requires thousands of hash calls. That makes SLH-DSA slow for everyday web traffic, yet ideal for firmware signing and root certificates."*
  - **Beat:** Clean single-line title: *"SLH-DSA: Maximum Confidence, Heavy Payloads"*. Open-canvas proportional visual contrast: a tiny glowing emerald speck (`32 B Public Key`) next to two sweeping amber horizontal signature bars (`~7.9 KB Compact` / `~17.1 KB Fast`), paired below with two calm green ideal-use pills (`Firmware Images`, `Root CA Certs`) vs. one muted rose caution pill (`High-TPS TLS`).
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal title + tiny `32 B` key dot at beat start; on `"insurance"` → `chime-positive` SFX + surround key with emerald shield ring; on `"eight"` → `scale-up` SFX + expand compact `7,856 B` amber bar dramatically across canvas; on `"seventeen"` → `scale-up` SFX + extend fast `17,088 B` amber bar even farther; on `"firmware"` → `success-ding` SFX + highlight ideal long-lived use cases (`Firmware Signing`, `Root Certificates`).

---

## Chapter 05 — Code-Based Cryptography (`05-code-based`, paragraphs: 14–17)

**Goal:** Demystify **code-based cryptography** — a battle-tested family hiding secrets inside deliberate transmission static. Contrast the 1978 fortress (**Classic McEliece**) with NIST's March 2025 non-lattice backup KEM standard (**HQC**), explaining why error-correcting codes are the internet's key-exchange insurance policy.

- **Paragraph 14 — Hiding Messages Inside Deliberate Static *(Full-Canvas Bitstream Illustration Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Hash functions give us a rock-solid backup for signatures, yet they cannot build public-key encryption or key exchange. For a non-lattice backup to ML-KEM, cryptographers turned to a classic computer science tool, error-correcting codes. Normally, codes inside Wi-Fi and deep space probes add redundant parity bits so receivers can repair radio static. Code-based cryptography flips that idea upside down. The sender encodes a message with a public generator matrix, then deliberately injects random bit flips to bury it under noise."*
  - **Beat:** Bespoke open-canvas horizontal bitstream pipeline! Top lane shows clean emerald message bits expanding into a longer encoded codeword with cyan parity bits; then an amber `"DELIBERATE NOISE"` injector flips scattered red/amber error bits across the strip (`c = m · G + e`), transforming a readable signal into dense transmission static.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  MESSAGE BITS          ENCODE (Public Matrix G)                    |
    |  [ 1 0 1 1 ]  ======>  [ 1 0 1 1 | 0 1 1 0 1 0 0 1 ]               |
    |                                     +                              |
    |  DELIBERATE STATIC     [ 0 0 1 0 | 0 0 0 1 0 0 1 0 ] (Error e)     |
    |                                     =                              |
    |  CIPHERTEXT            [ 1 0 0 1 | 0 1 1 1 1 0 1 1 ] (Noisy!)      |
    |                                                                    |
    |  With Trapdoor: Syndromes snap errors out  |  Without: NP-Hard     |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal message bits and codeword lane immediately; on `"probes"` → `data-blip` SFX + show parity repair pulse fixing a bit; on `"upside"` → `swish` SFX + flip mode pill from `REPAIR STATIC` to `INJECT STATIC`; on `"matrix"` → `slide` SFX + stretch codeword across public generator matrix `G`; on `"deliberately"` → `glitch-short` SFX + inject glowing rose/amber bit-flip sparks across the codeword strip.

- **Paragraph 15 — The Syndrome Decoding Trapdoor *(Full-Canvas Trapdoor Contrast Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Without knowing the code's hidden structure, removing those deliberate errors is known as the general syndrome decoding problem, a classic NP-hard challenge that resists every known quantum speedup. To an eavesdropper, the public matrix looks like completely random unstructured gibberish. The rightful receiver, however, built that public matrix by scrambling a clean, structured error-correcting code with secret permutation matrices. By undoing the secret scramble first, the receiver unlocks a fast textbook decoder that snaps every single flipped bit back into place and recovers the message cleanly."*
  - **Beat:** Split-path open-canvas contrast. Top lane (**Attacker / No Trapdoor**): noisy bitstream enters an unstructured rose maze labeled `Random-Looking Matrix → General Decoding (Exponential)` and stalls. Bottom lane (**Receiver / Secret Trapdoor**): same noisy bitstream passes through a rotating emerald `Unscramble` lens, snapping into a crisp geometric Goppa/code decoder that flicks every flipped amber error bit straight back to clean emerald bits!
  - **Motion & `cueFrame` cues:** Reveal split attacker vs. receiver paths early; on `"syndrome"` → `pop-in` SFX + stamp `NP-Hard Syndrome Decoding` amber pill on attacker lane; on `"gibberish"` → `glitch-short` SFX + scramble top matrix cells into dense noise; on `"scrambling"` → `magnetic-snap` SFX + animate secret permutation lens unlocking on bottom lane; on `"snaps"` → `success-ding` SFX + flip all noisy bits back to crisp emerald plaintext.

- **Paragraph 16 — Classic McEliece: The 1978 Fortress *(Full-Canvas Timeline & Size Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"The grandfather of this entire family is Classic McEliece, proposed by Robert McEliece way back in nineteen seventy eight, just one year after RSA itself. For nearly five decades, cryptanalysts have hammered on its binary Goppa code foundation without finding a single devastating structural break. Its ciphertexts are tiny, around one hundred bytes, and encryption runs blazingly fast. So why does it not power every website? Look at the public key. Classic McEliece requires sending hundreds of kilobytes, often over a full megabyte, just to share one public key."*
  - **Beat:** Dramatic open-canvas heritage timeline (`1977 RSA` → `1978 McEliece` → `Today · Nearly 50 Years Unbroken`) above an eye-popping proportional visual comparison: a tiny cyan sliver for `Ciphertext (~96 B)` dwarfed by a colossal amber rectangle representing `Public Key (261 KB – 1.3 MB)` spilling across the lower canvas like a giant shipping container next to a postcard.
  - **Motion & `cueFrame` cues:** Reveal timeline (`1978 — Today`) at beat start; on `"decades"` → `tick-digital` SFX + sweep emerald durability bar across 50 years; on `"tiny"` → `pop-in` SFX + display compact `~96 B` ciphertext chip; on `"megabyte"` → `thud-low` SFX + unfurl giant amber `261 KB – 1.3 MB` public key block across the canvas with handwritten note *"Too huge for TLS handshakes!"*.

- **Paragraph 17 — HQC: NIST's 2025 Non-Lattice Backup KEM *(Full-Canvas Architecture Contrast Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"That giant key size made Classic McEliece awkward for fast internet handshakes, so NIST hunted for a sleeker code-based option. In March twenty twenty five, NIST selected HQC, short for Hamming Quasi-Cyclic, as its official non-lattice backup key encapsulation standard. Instead of hiding a Goppa code inside a giant random matrix, HQC uses repeating quasi-cyclic blocks that shrink the public key down to roughly two point two kilobytes, with ciphertexts near four point five. It is slightly larger than ML-KEM, while giving us true mathematical diversity."*
  - **Beat:** Clean side-by-side compression transformation on open canvas: Left shows McEliece's sprawling unstructured matrix (`261+ KB`) visually folding along diagonal circulant stripes into a compact repeating `Quasi-Cyclic Block` matrix for **HQC-128** (`2,249 B Key` / `4,481 B Ciphertext`), then sitting cleanly beside `ML-KEM-768` as an emerald `BACKUP KEM` insurance shield.
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal McEliece matrix on left and `NIST March 2025` badge early; on `"selected"` → `pop-in` SFX + introduce `HQC (Hamming Quasi-Cyclic)` amber/cyan badge; on `"repeating"` → `magnetic-snap` SFX + animate circulant diagonal shift pattern compressing the big matrix into compact structured blocks; on `"kilobytes"` → `scale-down` SFX + shrink key bar from `261 KB` down to `2.2 KB`; on `"diversity"` → `chime-positive` SFX + lock `ML-KEM` (Lattice) + `HQC` (Code) together as dual KEM shields.

---

## Chapter 06 — When Post-Quantum Breaks: The SIKE Story (`06-isogenies-cautionary`, paragraphs: 18–20)

**Goal:** Deliver the narrative plot twist and emotional climax of the algorithm story: **isogeny-based cryptography (`SIDH` / `SIKE`)**. Show why everyone fell in love with its ECC-sized keys, how a devastating *classical* attack shattered it in an hour on a single laptop in 2022, and why that cautionary tale proves NIST's multi-family strategy is essential.

- **Paragraph 18 — Isogeny Graphs and the Dream of Tiny Keys *(Full-Canvas Graph Illustration Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Wait, if lattices, hashes, and codes all push keys into the kilobyte range, could we ever keep the tiny keys we loved from elliptic curves? For years, the brightest hope was a fourth family called isogeny-based cryptography, led by a NIST finalist named SIKE. Picture a colossal, tangled graph where every single node is an entire supersingular elliptic curve, and every edge is a mathematical map called an isogeny. Alice and Bob each take a secret random walk across this labyrinth of curves, publishing their landing spots to converge on the same hidden curve."*
  - **Beat:** Gorgeous bespoke open-canvas SVG graph network — dozens of luminous cyan and amber nodes (mini elliptic curve glyphs inside key nodes) woven into an expander-graph labyrinth. Alice's cyan path hops across 4 secret edges; Bob's amber path hops across 4 different secret edges; both converge on a shared emerald curve, paired with a jaw-dropping `330 B Public Key` badge (smaller than every other PQC candidate!).
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |    SUPERSINGULAR ISOGENY GRAPH              [ SIKE Key: 330 B! ]   |
    |                                                                    |
    |       (E0) ------> (E1) ------> (E2)       Alice's secret walk     |
    |         \            \            \                                |
    |          v            v            v                               |
    |         (E3) ------> (E4) ====> ((E_AB))   Shared secret curve     |
    |                                                                    |
    |   Tiny keys like ECC  +  Huge expander labyrinth  =  "Too good?"   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal full-canvas supersingular graph nodes early; on `"finalist"` → `pop-in` SFX + illuminate `SIKE · 330 B Key` gleaming badge; on `"node"` → `click-subtle` SFX + zoom-glow mini elliptic curve glyph inside origin node `E₀`; on `"walk"` → `data-blip` SFX + trace Alice's cyan hops and Bob's amber hops across graph edges; on `"converge"` → `chime-positive` SFX + both paths meet at glowing shared curve `E_AB`.

- **Paragraph 19 — One Hour on a Laptop: The Castryck-Decru Break *(Full-Canvas Dramatic Collapse Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"SIKE made it all the way to NIST's fourth round, with tiny three hundred thirty byte keys that looked like a drop-in miracle. Then, in July twenty twenty two, everything collapsed overnight. Mathematicians Wouter Castryck and Thomas Decru published a stunning attack using a twenty five year old theorem from pure algebraic geometry. To help Alice and Bob land on the same curve, SIKE had to share extra coordinate hints called auxiliary torsion points. Those extra points quietly gave away a shortcut through higher dimensional geometry, cracking SIKE in roughly one hour on a single ordinary laptop."*
  - **Beat:** Dramatic tension-and-shatter sequence! The gleaming SIKE graph from Beat 18 sits on canvas; suddenly, glowing rose `Auxiliary Torsion Points` highlight along the published edges, a sweeping rose higher-dimensional arc (`Kani's Theorem · 1997`) cuts straight across the entire labyrinth from start to finish, and a sleek monochrome laptop icon displays a crisp ticking timer (`00:58:14 — SECRET RECOVERED`), shattering the SIKE badge into rose fragments.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  JULY 2022 — CLASSICAL ATTACK (NO QUANTUM COMPUTER NEEDED!)        |
    |                                                                    |
    |  (E0) ~~~~ higher-dimensional glue shortcut (rose) ~~~~> ((E_AB))  |
    |    \                                                      ^        |
    |     [Auxiliary Torsion Points] ---> leaked path geometry -+        |
    |                                                                    |
    |  +---------------------------------+                               |
    |  |  1 STANDARD CPU CORE · ~1 HOUR  |   [ SIKE: BROKEN ] (rose)     |
    |  +---------------------------------+                               |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Start with SIKE graph intact and calm; on `"collapsed"` → `tape-stop` (trimmed `durationInFrames={36}`, `volume={0.32}`) + `thud-low` SFX as graph freezes and shifts rose; on `"theorem"` → `marker-draw` SFX + highlight `Kani's Theorem (1997)` annotation; on `"auxiliary"` → `glitch-short` SFX + pulse leaked rose torsion-point markers; on `"shortcut"` → `whoosh-fast` SFX + fire bright rose higher-dimensional bridge bypassing the entire graph; on `"laptop"` → `error-buzz` SFX + stamp `~1 HOUR · 1 CPU CORE · BROKEN` badge.

- **Paragraph 20 — Why Mathematical Diversity Is the Whole Point *(Spacious Insight Beat — Single-Line `SectionTitle`)*:**
  - **Voiceover:** *"Notice the twist in that story. Nobody needed a futuristic quantum computer to kill SIKE. Plain classical math running on consumer hardware tore it apart because post-quantum assumptions are still young compared to half a century of classical study. Newer isogeny designs without those auxiliary points still exist in research, yet SIKE taught the industry an unforgettable lesson. Never bet the entire internet on a single mathematical problem. Having lattices for daily speed, codes as a backup for key exchange, and hashes as a fortress for signatures is how we survive the unknown."*
  - **Beat:** Clean single-line title: *"The Real Defense: Mathematical Diversity"*. Open 3-pillar architectural foundation on the canvas (no cluttered boxes): three glowing pillars supporting an `INTERNET SECURITY` beam — Pillar 1 **Lattices** (`Cyan · Speed & Balance`), Pillar 2 **Error Codes** (`Amber · KEM Backup`), Pillar 3 **Hashes** (`Emerald · Signature Fortress`) — with a dimmed fractured 4th ghost marker (`SIKE · Lesson Learned`) to the side showing why multiple independent pillars prevent single-point collapse.
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal single-line title and three foundation pillars immediately; on `"classical"` → `click-subtle` SFX + briefly dim the ghost SIKE marker on far right; on `"young"` → `pop-in` SFX + show subtle maturity timeline dots; on `"lattices"` → `magnetic-snap` SFX + illuminate Cyan Lattice pillar; on `"codes"` → `magnetic-snap` SFX + illuminate Amber Code pillar; on `"hashes"` → `chime-positive` SFX + illuminate Emerald Hash pillar locking the top security beam solid.

---

## Chapter 07 — Trade-Offs & The Quiet Rollout (`07-tradeoffs-rollout`, paragraphs: 21–23)

**Goal:** Bring all four mathematical families together in one crystal-clear visual comparison matrix (key size, ciphertext/signature size, speed, maturity), then deliver a concise, grounded wrap-up on how hybrid post-quantum cryptography is already quietly rolling out across real-world protocols today.

- **Paragraph 21 — The Four-Family Trade-Off Matrix *(Full-Canvas Data Visualization Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"Put all of these families side by side, and you immediately see why no single algorithm wins every category. Classical elliptic curves sit off in their own corner with thirty two byte keys, gorgeous until a quantum computer erases them. ML-KEM and ML-DSA sit right in the sweet spot, around one to three kilobytes and blazingly fast. HQC trades slightly larger payloads for non-lattice independence. Classic McEliece offers fifty years of confidence at the cost of massive public keys. And SLH-DSA flips the script completely with tiny keys and hefty, rock-solid signatures."*
  - **Beat:** Full-canvas bespoke SVG proportional horizontal bar matrix (logarithmic scale clearly marked so 32 B and 261 KB both read cleanly!). Rows compare `X25519 / Ed25519 (Rose · Broken)`, `ML-KEM-768 (Cyan)`, `ML-DSA-65 (Cyan)`, `HQC-128 (Amber)`, `Classic McEliece (Amber)`, and `SLH-DSA-128s (Emerald/Amber)` across two paired bar columns (**Public Key** vs. **Ciphertext / Signature**) plus a clean **Speed** dot indicator on the right.
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |  ALGORITHM           PUBLIC KEY (log)     ARTIFACT (CT / SIG)  SPD |
    |  ----------------------------------------------------------------  |
    |  X25519 / Ed25519    [|] 32 B             [|] 64 B        [BROKEN] |
    |  ML-KEM-768 (FIPS)   [======] 1.2 KB      [=====] 1.1 KB     ●●●●● |
    |  ML-DSA-65  (FIPS)   [=======] 2.0 KB     [========] 3.3 KB  ●●●●○ |
    |  HQC-128    (Backup) [========] 2.2 KB    [=========] 4.5 KB ●●●○○ |
    |  McEliece   (1978)   [=================] 261KB [||] 96 B     ●●●●○ |
    |  SLH-DSA-128s (FIPS) [|] 32 B             [===========] 7.9K ●●○○○ |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal clean table grid lines and algorithm labels at beat start; on `"erases"` → `error-buzz` SFX + strike through X25519/Ed25519 row with rose `QUANTUM BROKEN` pill; on `"sweet"` → `scale-up` SFX + animate ML-KEM and ML-DSA cyan bars; on `"payloads"` → `pop-in` SFX + animate HQC amber bars; on `"confidence"` → `thud-low` SFX + sweep McEliece's massive key bar next to its tiny ciphertext bar; on `"flips"` → `chime-positive` SFX + reveal SLH-DSA's tiny 32 B key paired with its 7.9 KB signature bar.

- **Paragraph 22 — Hybrid Mode: Belt and Suspenders in Production *(Full-Canvas Handshake Beat — No `SectionTitle`)*:**
  - **Voiceover:** *"So how do engineers actually roll out these bigger algorithms without risking a SIKE style surprise? The answer is hybrid mode, a belt and suspenders approach already running across the web today. Instead of trusting a brand new lattice algorithm alone, protocols combine classical elliptic curves with ML-KEM inside a single handshake. Both secrets get mixed together into the final session key. Even if a clever classical attack somehow cracked ML-KEM tomorrow, the classical curve still protects you. And if a quantum computer arrives later, the lattice lock holds the door."*
  - **Beat:** Crisp open-canvas TLS 1.3 hybrid handshake schematic. Two parallel key-exchange tracks flow side by side: Top track **X25519** (`Classical ECC`) + Bottom track **ML-KEM-768** (`Post-Quantum Lattice`), feeding into a central glowing `KDF Mixer` diamond that outputs one unified emerald `Session Key`. Animated fault-test icons briefly test breaking *either* upper or lower padlock — and the emerald `Session Key` remains securely locked both times!
  - **ASCII Wireframe (16:9):**
    ```text
    +--------------------------------------------------------------------+
    |                HYBRID KEY EXCHANGE (X25519MLKEM768)                |
    |                                                                    |
    |   [ X25519 Secret ] -----\                                         |
    |    (Classical ECC)        \     +-------+                          |
    |                            +--> |  KDF  | ====> [ SESSION KEY ]    |
    |   [ ML-KEM Secret ] ------/     +-------+       (Safe if EITHER    |
    |    (PQ Lattice)                                  lock survives!)   |
    +--------------------------------------------------------------------+
    ```
  - **Motion & `cueFrame` cues:** Reveal dual X25519 and ML-KEM tracks feeding KDF diamond early; on `"hybrid"` → `magnetic-snap` SFX + pulse both tracks simultaneously; on `"mixed"` → `data-blip` SFX + merge both cyan/amber secrets into emerald Session Key; on `"cracked"` → `click-subtle` SFX + briefly show ML-KEM padlock dimmed while X25519 keeps session emerald; on `"holds"` → `success-ding` SFX + swap so X25519 dims (quantum arrival) while ML-KEM keeps session emerald!

- **Paragraph 23 — Already Shipping & Crypto-Agility *(Spacious Rollout Beat — Single-Line `SectionTitle`)*:**
  - **Voiceover:** *"In fact, you are probably already using post-quantum cryptography without noticing. Chrome and Cloudflare already negotiate hybrid ML-KEM over TLS for a massive share of global web traffic, while Apple's iMessage and Signal protect private chats with post-quantum protocols of their own. Larger keys and signatures still create real headaches for certificate chains and older network gear, which is why modern teams focus on crypto-agility, designing systems so algorithms can be swapped cleanly whenever the math shifts. The harvest clock is ticking, yet the mathematical replacement is already live."*
  - **Beat:** Crisp single-line title: *"Already Shipping Across the Internet"*. Clean horizontal strip of real-world deployment badges using curated logos (`<BrandChip name="cloudflare" />`, `<BrandChip name="apple" />` alongside clean `Chrome TLS` and `Signal PQXDH` vector pills — keeping visual density airy!), leading down to a modular plug-and-play `Crypto-Agility` socket graphic where cipher cartridges (`RSA` → `ML-KEM` → `HQC`) slide smoothly in and out without breaking the application layer above.
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** Reveal title and four live-deployment badges at beat start; on `"negotiate"` → `pop-in` SFX + highlight Chrome & Cloudflare `X25519MLKEM768` pills; on `"Signal"` → `pop-in` SFX + highlight Apple `PQ3` and Signal `PQXDH` pills; on `"agility"` → `magnetic-snap` SFX + animate modular cipher cartridge smoothly swapping inside the protocol socket; on `"live"` → `chime-positive` SFX + illuminate emerald `POST-QUANTUM READY` status line.

---

## Chapter 08 — Recap & Outro (`08-outro`, paragraphs: 24–25)

**Goal:** Cement the three core mental models viewers should walk away with, then close cleanly with the reusable Spokio Studio `<OutroScene />` while leaving YouTube's right-hand end-screen card zone completely unobstructed.

- **Paragraph 24 — Three-Pillar Recap *(Spacious Checklist Beat — Single-Line `SectionTitle`)*:**
  - **Voiceover:** *"Let's pull the big picture together. First, quantum computers do not destroy all cryptography equally. Shor's algorithm breaks public-key math like RSA and elliptic curves, while AES two fifty six and modern hashes hold strong. Second, post-quantum security is a portfolio, not a single winner. Lattices bring everyday speed, error-correcting codes provide an independent key exchange backup, and hash trees give us ultra-conservative signatures. Third, as the collapse of SIKE reminded us, hybrid deployments and mathematical diversity are what keep our data safe long before quantum hardware catches up."*
  - **Beat:** Clean single-line title: *"Three Takeaways to Keep"*. Three spacious, wide horizontal checklist rows (`CheckRow` / bespoke numbered badges on open canvas, generous vertical breathing room) lighting up one by one:
    1. **Asymmetric Threat** — *Shor breaks RSA/ECC; AES-256 & SHA survive Grover* (Rose/Emerald)
    2. **Multi-Family Portfolio** — *Lattices (speed) + Codes (KEM backup) + Hashes (signature fortress)* (Cyan/Amber)
    3. **Diversity & Hybrids** — *SIKE proved math can surprise us; hybrid mode protects today* (Emerald)
  - **Motion & `cueFrame` cues:** Reveal title and all three rows in calm/dimmed state at beat start; on `"First"` → `pop-in` SFX + activate Row 1; on `"Second"` → `pop-in` SFX + activate Row 2; on `"Third"` → `success-ding` SFX + activate Row 3; on `"diversity"` → `chime-positive` SFX + subtle emerald glow across all three checkmarks.

- **Paragraph 25 — Spokio Studio Outro *(Reusable `<OutroScene />`)*:**
  - **Voiceover:** *"If this breakdown made post-quantum cryptography click, hit like, subscribe to Spokio Studio, and drop a comment on which algorithm family fascinates you most. Thanks for watching, and see you in the next one."*
  - **Beat:** `<OutroScene />` (`src/ui/OutroScene.tsx`, applies `{ keepAtEnd: true }` internally) with Spokio Studio lockup + animated YouTube-style cursor clicking `Like`, `Subscribe → Subscribed` (with ringing bell), and `Comment` on the left half, keeping the right half clean open space for YouTube's two end-screen cards.
  - **Motion & `cueFrame` cues (`{ keepAtEnd: true }`):** On `"like"` → `mouse-click` + `pop-in` + Like ripple; on `"subscribe"` → `mouse-click` + `success-ding` + Subscribed flip & bell wiggle; on `"comment"` → `mouse-click` + `bubble-pop` + comment toast; on `"next"` → `chime-positive` + brighten handwritten sign-off.
