import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const MSG_BITS = [1, 0, 1, 1];
const CODEWORD_BITS = [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 1];
const ERROR_INDICES = [2, 6, 10];

export const CodeBasedChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p14, p15, p16, p17] = clips;
  const r14 = clipRange(p14, c0, 0, 860);
  const r15 = clipRange(p15, c0, r14.end, 860);
  const r16 = clipRange(p16, c0, r15.end, 860);
  const r17 = clipRange(p17, c0, r16.end, 860);

  // P14 cues
  const probesCue = cueFrame(p14, "probes", 360, c0);
  const upsideCue = cueFrame(p14, "upside", 540, c0);
  const matrixCue = cueFrame(p14, "matrix", 680, c0);
  const deliberatelyCue = cueFrame(p14, "deliberately", 760, c0);

  // P15 cues
  const syndromeCue = cueFrame(p15, "syndrome", 180, c0);
  const gibberishCue = cueFrame(p15, "gibberish", 420, c0);
  const scramblingCue = cueFrame(p15, "scrambling", 590, c0);
  const snapsCue = cueFrame(p15, "snaps", 770, c0);

  // P16 cues
  const decadesCue = cueFrame(p16, "decades", 320, c0);
  const tinyCue = cueFrame(p16, "tiny", 540, c0);
  const megabyteCue = cueFrame(p16, "megabyte", 770, c0);

  // P17 cues
  const selectedCue = cueFrame(p17, "selected", 240, c0);
  const repeatingCue = cueFrame(p17, "repeating", 530, c0);
  const kilobytesCue = cueFrame(p17, "kilobytes", 680, c0);
  const diversityCue = cueFrame(p17, "diversity", 810, c0);

  const win14 = sceneWindow(frame, r14.start, r14.end);
  const win15 = sceneWindow(frame, r15.start, r15.end);
  const win16 = sceneWindow(frame, r16.start, r16.end);
  const win17 = sceneWindow(frame, r17.start, r17.end, { keepAtEnd: true });

  // Beat 14 states
  const repairPulse = fadeIn(frame, probesCue, 14);
  const flippedMode = frame >= upsideCue;
  const encodeDraw = progressBetween(frame, matrixCue, matrixCue + 24);
  const noiseInject = springAt(frame, fps, deliberatelyCue);

  // Beat 15 states
  const syndromeSpring = springAt(frame, fps, syndromeCue);
  const gibProg = fadeIn(frame, gibberishCue, 16);
  const unscrambleSpring = springAt(frame, fps, scramblingCue);
  const snapBack = springAt(frame, fps, snapsCue);

  // Beat 16 states
  const durabilityProg = progressBetween(frame, decadesCue, decadesCue + 36);
  const tinySpring = springAt(frame, fps, tinyCue);
  const megaProg = progressBetween(frame, megabyteCue - 8, megabyteCue + 28);

  // Beat 17 states
  const hqcSpring = springAt(frame, fps, selectedCue);
  const foldProg = progressBetween(frame, repeatingCue, repeatingCue + 30);
  const shrinkProg = progressBetween(frame, kilobytesCue, kilobytesCue + 28);
  const dualShields = springAt(frame, fps, diversityCue);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="amber">
      {/* Beat 14 SFX */}
      <Sfx name="data-blip" from={probesCue} volume={0.28} />
      <Sfx name="swish" from={upsideCue} volume={0.3} />
      <Sfx name="slide" from={matrixCue} durationInFrames={28} volume={0.26} />
      <Sfx name="glitch-short" from={deliberatelyCue} volume={0.32} />

      {/* Beat 15 SFX */}
      <Sfx name="pop-in" from={syndromeCue} volume={0.3} />
      <Sfx name="glitch-short" from={gibberishCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={scramblingCue} volume={0.32} />
      <Sfx name="success-ding" from={snapsCue} durationInFrames={32} volume={0.32} />

      {/* Beat 16 SFX */}
      <Sfx name="tick-digital" from={decadesCue} volume={0.3} />
      <Sfx name="pop-in" from={tinyCue} volume={0.3} />
      <Sfx name="thud-low" from={megabyteCue} volume={0.36} />

      {/* Beat 17 SFX */}
      <Sfx name="pop-in" from={selectedCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={repeatingCue} volume={0.32} />
      <Sfx name="scale-down" from={kilobytesCue} volume={0.3} />
      <Sfx name="chime-positive" from={diversityCue} durationInFrames={38} volume={0.3} />

      {/* BEAT 14 (P14): Error-Correcting Codes Flipped Upside Down */}
      <SceneBeat window={win14}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Mode Pill flipping from Repair Static -> Inject Static */}
          <rect
            x={70}
            y={36}
            width={560}
            height={50}
            rx={25}
            fill={flippedMode ? TONE_STYLES.amber.bg : TONE_STYLES.cyan.bg}
            stroke={flippedMode ? TOKENS.colors.accentWarm : TONE_STYLES.cyan.border}
            strokeWidth={2}
          />
          <text
            x={350}
            y={68}
            textAnchor="middle"
            fill={flippedMode ? TOKENS.colors.accentWarm : TOKENS.colors.accent}
            fontFamily={TOKENS.fonts.mono}
            fontSize={20}
            fontWeight={800}
            letterSpacing="0.06em"
          >
            {flippedMode
              ? "CRYPTO MODE: INJECT DELIBERATE STATIC"
              : "WI-FI / SPACE PROBE: REPAIR RADIO STATIC"}
          </text>

          {/* ROW 1: Message Bits -> Generator Matrix G -> Encoded Codeword */}
          <g transform="translate(70, 155)">
            <text x={0} y={0} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
              SECRET MESSAGE m
            </text>
            {MSG_BITS.map((b, i) => (
              <g key={i} transform={`translate(${i * 78}, 22)`}>
                <rect x={0} y={0} width={66} height={76} rx={14} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
                <text x={33} y={48} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={32} fontWeight={800}>
                  {b}
                </text>
              </g>
            ))}

            {/* Encode arrow */}
            <SvgLink x1={328} y1={60} x2={526} y2={60} progress={Math.max(0.4, encodeDraw)} tone="cyan" strokeWidth={4} arrow />
            <text x={427} y={40} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
              × Matrix G
            </text>

            {/* Encoded 12-bit codeword with redundant parity bits */}
            <text x={550} y={0} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
              ENCODED CODEWORD (DATA + PARITY BITS)
            </text>
            {CODEWORD_BITS.map((b, i) => {
              const isParity = i >= 4;
              return (
                <g key={i} transform={`translate(${550 + i * 88}, 22)`} opacity={0.35 + Math.max(repairPulse, encodeDraw) * 0.65}>
                  <rect
                    x={0}
                    y={0}
                    width={76}
                    height={76}
                    rx={14}
                    fill={isParity ? TONE_STYLES.cyan.bg : TONE_STYLES.emerald.bg}
                    stroke={isParity ? TONE_STYLES.cyan.border : TONE_STYLES.emerald.border}
                    strokeWidth={2}
                  />
                  <text
                    x={38}
                    y={48}
                    textAnchor="middle"
                    fill={isParity ? TOKENS.colors.accent : TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={30}
                    fontWeight={800}
                  >
                    {b}
                  </text>
                </g>
              );
            })}
          </g>

          {/* ROW 2: Deliberate Error Vector e */}
          <g transform="translate(70, 390)" opacity={0.22 + noiseInject * 0.78}>
            <text x={550} y={0} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
              + DELIBERATE RANDOM BIT FLIPS (ERROR VECTOR e)
            </text>
            {CODEWORD_BITS.map((_, i) => {
              const isErr = ERROR_INDICES.includes(i);
              return (
                <g key={i} transform={`translate(${550 + i * 88}, 22)`}>
                  <rect
                    x={0}
                    y={0}
                    width={76}
                    height={68}
                    rx={14}
                    fill={isErr ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.03)"}
                    stroke={isErr ? TOKENS.colors.accentRose : "rgba(255,255,255,0.1)"}
                    strokeWidth={isErr ? 2.5 : 1.2}
                  />
                  <text
                    x={38}
                    y={44}
                    textAnchor="middle"
                    fill={isErr ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={28}
                    fontWeight={800}
                  >
                    {isErr ? "1" : "0"}
                  </text>
                </g>
              );
            })}
          </g>

          {/* ROW 3: Final Noisy Ciphertext c = m·G + e */}
          <g transform="translate(70, 610)" opacity={0.28 + noiseInject * 0.72}>
            <text x={550} y={0} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              = NOISY CIPHERTEXT (c = m · G + e)
            </text>
            {CODEWORD_BITS.map((b, i) => {
              const isErr = ERROR_INDICES.includes(i);
              const val = isErr && noiseInject > 0.35 ? 1 - b : b;
              return (
                <g key={i} transform={`translate(${550 + i * 88}, 22)`}>
                  <rect
                    x={0}
                    y={0}
                    width={76}
                    height={82}
                    rx={14}
                    fill={isErr && noiseInject > 0.35 ? TONE_STYLES.amber.bg : TOKENS.colors.surface}
                    stroke={isErr && noiseInject > 0.35 ? TOKENS.colors.accentWarm : TOKENS.colors.border}
                    strokeWidth={isErr && noiseInject > 0.35 ? 2.8 : 1.6}
                  />
                  <text
                    x={38}
                    y={52}
                    textAnchor="middle"
                    fill={isErr && noiseInject > 0.35 ? TOKENS.colors.accentWarm : TOKENS.colors.textPrimary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={32}
                    fontWeight={800}
                  >
                    {val}
                  </text>
                  {isErr && noiseInject > 0.35 ? (
                    <text x={38} y={108} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>
                      FLIP!
                    </text>
                  ) : null}
                </g>
              );
            })}
          </g>

          {/* Bottom formula takeaway */}
          <text x={880} y={860} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={700}>
            FINDING WHICH BITS WERE FLIPPED WITHOUT THE SECRET CODE STRUCTURE = HARD PROBLEM
          </text>
        </svg>
      </SceneBeat>

      {/* BEAT 15 (P15): Syndrome Decoding Trapdoor (Attacker vs Receiver) */}
      <SceneBeat window={win15}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* TOP LANE: ATTACKER (No Trapdoor) */}
          <g transform="translate(70, 74)">
            <text x={0} y={32} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800} letterSpacing="0.08em">
              ATTACKER · PUBLIC SCRAMBLED MATRIX ONLY
            </text>

            {/* Noisy input chip */}
            <rect x={0} y={66} width={280} height={190} rx={22} fill={TOKENS.colors.surface} stroke={TONE_STYLES.amber.border} strokeWidth={2} />
            <text x={140} y={136} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
              c = m · G + e
            </text>
            <text x={140} y={178} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
              Noisy Bitstream
            </text>

            <SvgLink x1={290} y1={160} x2={460} y2={160} progress={1} tone="rose" strokeWidth={3.5} arrow />

            {/* Scrambled random-looking matrix maze */}
            <rect
              x={470}
              y={66}
              width={520}
              height={190}
              rx={22}
              fill={TONE_STYLES.rose.bg}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={2.2}
            />
            <text x={730} y={118} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              GENERAL SYNDROME DECODING
            </text>
            <text x={730} y={162} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={18} opacity={0.4 + gibProg * 0.6}>
              1 0 1 1 0 0 1 0 · 0 1 1 0 1 1 0 1
            </text>
            <text x={730} y={194} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18} opacity={0.4 + gibProg * 0.6}>
              0 1 0 0 1 1 0 1 · 1 1 0 1 0 0 1 0
            </text>
            <text x={730} y={232} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
              LOOKS LIKE UNSTRUCTURED GIBBERISH
            </text>

            <SvgLink x1={1000} y1={160} x2={1160} y2={160} progress={syndromeSpring} tone="rose" strokeWidth={3.5} dashed arrow />

            {/* Stall badge */}
            <g opacity={0.25 + syndromeSpring * 0.75}>
              <rect x={1170} y={88} width={440} height={146} rx={22} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
              <text x={1390} y={148} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
                ✕ NP-HARD STALL
              </text>
              <text x={1390} y={190} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={20}>
                No known quantum speedup breaks it
              </text>
            </g>
          </g>

          {/* Center horizontal hairline */}
          <line x1={70} y1={454} x2={1690} y2={454} stroke="rgba(255,255,255,0.12)" strokeWidth={2} />

          {/* BOTTOM LANE: RECEIVER (Secret Permutation Trapdoor) */}
          <g transform="translate(70, 520)" opacity={0.28 + unscrambleSpring * 0.72}>
            <text x={0} y={32} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800} letterSpacing="0.08em">
              RECEIVER · SECRET UNSCRAMBLE TRAPDOOR
            </text>

            {/* Same noisy input */}
            <rect x={0} y={66} width={280} height={190} rx={22} fill={TOKENS.colors.surface} stroke={TONE_STYLES.amber.border} strokeWidth={2} />
            <text x={140} y={136} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
              c = m · G + e
            </text>
            <text x={140} y={178} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
              Same Ciphertext
            </text>

            <SvgLink x1={290} y1={160} x2={460} y2={160} progress={unscrambleSpring} tone="emerald" strokeWidth={4} arrow />

            {/* Secret Permutation Lens + Fast Decoder */}
            <rect x={470} y={66} width={520} height={190} rx={22} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
            <text x={730} y={118} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              UNDO SCRAMBLE → GOPPA DECODER
            </text>
            <text x={730} y={162} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={19}>
              Apply secret matrices (S⁻¹, P⁻¹)
            </text>
            <text x={730} y={204} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
              Fast algebraic error correction unlocks!
            </text>

            <SvgLink x1={1000} y1={160} x2={1160} y2={160} progress={snapBack} tone="emerald" strokeWidth={4} arrow />

            {/* Clean recovered plaintext bits */}
            <g opacity={0.25 + snapBack * 0.75}>
              <rect x={1170} y={88} width={440} height={146} rx={22} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
              <text x={1390} y={148} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={28} fontWeight={800}>
                ✓ [ 1  0  1  1 ] CLEAN!
              </text>
              <text x={1390} y={190} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={20}>
                Every flipped bit snapped right back
              </text>
            </g>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 16 (P16): Classic McEliece (1978 Fortress vs Giant Megabyte Keys) */}
      <SceneBeat window={win16}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Top Heritage Timeline: 1977 RSA -> 1978 McEliece -> Today */}
          <g transform="translate(80, 62)">
            <text x={0} y={32} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={44} fontWeight={700}>
              Classic McEliece: The 1978 Fortress
            </text>
            <line x1={0} y1={132} x2={1600} y2={132} stroke="rgba(255,255,255,0.14)" strokeWidth={4} />
            <line
              x1={190}
              y1={132}
              x2={190 + 1410 * durabilityProg}
              y2={132}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={6}
              strokeLinecap="round"
            />
            {[
              { x: 0, yr: "1977", label: "RSA Published", tone: "rose" as const },
              { x: 190, yr: "1978", label: "McEliece Proposed", tone: "amber" as const },
              { x: 1580, yr: "TODAY", label: "~50 Years Unbroken", tone: "emerald" as const },
            ].map((m) => (
              <g key={m.yr} transform={`translate(${m.x}, 132)`}>
                <circle cx={0} cy={0} r={11} fill={TONE_STYLES[m.tone].main} />
                <text
                  x={m.x > 1400 ? -10 : 0}
                  y={-22}
                  textAnchor={m.x > 1400 ? "end" : "start"}
                  fill={TONE_STYLES[m.tone].main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={22}
                  fontWeight={800}
                >
                  {m.yr}
                </text>
                <text
                  x={m.x > 1400 ? -10 : 0}
                  y={36}
                  textAnchor={m.x > 1400 ? "end" : "start"}
                  fill={TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.sans}
                  fontSize={19}
                >
                  {m.label}
                </text>
              </g>
            ))}
          </g>

          {/* Lower Proportional Visual Contrast: Tiny 96 B Ciphertext vs Giant 261 KB–1.3 MB Key */}
          <g transform="translate(80, 320)">
            {/* Tiny Ciphertext Postcard */}
            <g opacity={0.3 + tinySpring * 0.7}>
              <text x={0} y={32} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                CIPHERTEXT
              </text>
              <rect x={0} y={56} width={220} height={110} rx={18} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2.5} />
              <text x={110} y={108} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={32} fontWeight={800}>
                ~96 B
              </text>
              <text x={110} y={142} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16}>
                Blazingly fast!
              </text>
            </g>

            {/* Giant Public Key Shipping Container */}
            <g transform="translate(300, 0)" opacity={0.22 + megaProg * 0.78}>
              <text x={0} y={32} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                PUBLIC KEY MATRIX (BINARY GOPPA CODE)
              </text>
              <rect
                x={0}
                y={56}
                width={Math.max(120, 1300 * megaProg)}
                height={470}
                rx={24}
                fill={TONE_STYLES.amber.bg}
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={3}
              />
              {/* Subtle binary matrix grid texture inside container */}
              {megaProg > 0.4 ? (
                <g opacity={megaProg}>
                  {[0, 1, 2, 3, 4, 5].map((r) => (
                    <line
                      key={r}
                      x1={24}
                      y1={120 + r * 66}
                      x2={1276 * megaProg}
                      y2={120 + r * 66}
                      stroke="rgba(245, 158, 11, 0.16)"
                      strokeWidth={1.5}
                    />
                  ))}
                  <text x={650} y={268} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={68} fontWeight={800}>
                    261 KB – 1.3 MB
                  </text>
                  <text x={650} y={334} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={32} fontWeight={600}>
                    Over 200× larger than ML-KEM&apos;s public key!
                  </text>
                  <text
                    x={650}
                    y={430}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.handwritten}
                    fontSize={48}
                    fontWeight={700}
                  >
                    Too huge for fast TLS handshakes!
                  </text>
                </g>
              ) : null}
            </g>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 17 (P17): HQC — NIST's 2025 Non-Lattice Backup KEM */}
      <SceneBeat window={win17}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Top Badge */}
          <rect x={70} y={34} width={540} height={48} rx={24} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />
          <text x={340} y={65} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
            NIST MARCH 2025 · NON-LATTICE BACKUP KEM
          </text>

          {/* Left: Giant Random Matrix (Classic McEliece) */}
          <g transform="translate(70, 150)">
            <text x={0} y={0} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
              UNSTRUCTURED MATRIX (McELIECE)
            </text>
            <rect x={0} y={24} width={430} height={360} rx={22} fill={TOKENS.colors.surfaceMuted} stroke={TOKENS.colors.border} strokeWidth={2} />
            {/* Random cells texture */}
            {[0, 1, 2, 3, 4, 5].map((r) =>
              [0, 1, 2, 3, 4, 5, 6].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={28 + c * 54}
                  y={52 + r * 48}
                  width={42}
                  height={36}
                  rx={6}
                  fill={(r * 7 + c * 3) % 3 === 0 ? "rgba(245, 158, 11, 0.28)" : "rgba(255,255,255,0.05)"}
                />
              ))
            )}
            <text x={215} y={428} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
              261+ KB Public Key
            </text>
          </g>

          {/* Center Compression Arrow */}
          <SvgLink x1={520} y1={354} x2={720} y2={354} progress={Math.max(0.3, foldProg)} tone="amber" strokeWidth={4.5} arrow />
          <text x={620} y={322} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
            QUASI-CYCLIC
          </text>
          <text x={620} y={392} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16}>
            Repeating shifts
          </text>

          {/* Right: Compact HQC Circulant Block Matrix */}
          <g transform="translate(740, 150)" opacity={0.28 + hqcSpring * 0.72}>
            <text x={0} y={0} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              HQC-128 (HAMMING QUASI-CYCLIC)
            </text>
            <rect
              x={0}
              y={24}
              width={interpolate(foldProg, [0, 1], [430, 320])}
              height={interpolate(foldProg, [0, 1], [360, 270])}
              rx={22}
              fill={TONE_STYLES.amber.bg}
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={2.8}
            />
            {/* Repeating diagonal circulant stripes! */}
            {[0, 1, 2, 3, 4].map((r) =>
              [0, 1, 2, 3, 4].map((c) => {
                const diag = (c - r + 5) % 5;
                const colors = [
                  TOKENS.colors.accentWarm,
                  TOKENS.colors.accent,
                  "rgba(255,255,255,0.12)",
                  TOKENS.colors.accentEmerald,
                  "rgba(255,255,255,0.06)",
                ];
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={26 + c * 54}
                    y={48 + r * 46}
                    width={44}
                    height={36}
                    rx={7}
                    fill={colors[diag]}
                    opacity={0.75}
                  />
                );
              })
            )}

            {/* HQC Byte Readouts beside matrix */}
            <g transform="translate(360, 44)" opacity={0.3 + shrinkProg * 0.7}>
              <rect x={0} y={0} width={560} height={114} rx={18} fill={TOKENS.colors.surface} stroke={TONE_STYLES.amber.border} strokeWidth={2} />
              <text x={28} y={44} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                PUBLIC KEY (SHRUNK ~115×)
              </text>
              <text x={28} y={90} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={36} fontWeight={800}>
                2,249 Bytes (~2.2 KB)
              </text>

              <rect x={0} y={136} width={560} height={114} rx={18} fill={TOKENS.colors.surface} stroke={TONE_STYLES.cyan.border} strokeWidth={2} />
              <text x={28} y={180} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                CIPHERTEXT SIZE
              </text>
              <text x={28} y={226} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={36} fontWeight={800}>
                4,481 Bytes (~4.5 KB)
              </text>
            </g>
          </g>

          {/* Bottom Dual KEM Shield Bar (ML-KEM + HQC) */}
          <g transform="translate(70, 690)" opacity={0.22 + dualShields * 0.78}>
            <line x1={0} y1={0} x2={1620} y2={0} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
            <text x={810} y={54} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800} letterSpacing="0.1em">
              TRUE MATHEMATICAL DIVERSITY FOR KEY ENCAPSULATION
            </text>

            <rect x={160} y={84} width={560} height={110} rx={20} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2.5} />
            <text x={440} y={132} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.display} fontSize={30} fontWeight={700}>
              ML-KEM (Primary · Lattices)
            </text>
            <text x={440} y={168} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
              Fastest &amp; smallest daily workhorse
            </text>

            <text x={810} y={150} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={34} fontWeight={800}>
              +
            </text>

            <rect x={900} y={84} width={560} height={110} rx={20} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2.5} />
            <text x={1180} y={132} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.display} fontSize={30} fontWeight={700}>
              HQC (Backup · Error Codes)
            </text>
            <text x={1180} y={168} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
              Zero lattice math — independent insurance
            </text>
          </g>
        </svg>
      </SceneBeat>
    </Stage>
  );
};
