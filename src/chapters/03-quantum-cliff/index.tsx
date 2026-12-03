import React from "react";
import { Database, KeyRound, Lock, ShieldCheck, ShieldOff } from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  stagger,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const QuantumCliffChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();

  // Paragraph 5 — RSA One-Way Padlock
  const clip5 = clips[0];
  const b5 = clipRange(clip5, chapter.startFrame, 0, 920);
  const c5Handshake = cueFrame(clip5, "handshake", Math.round(b5.duration * 0.14), chapter.startFrame);
  const c5Padlock = cueFrame(clip5, "padlock", Math.round(b5.duration * 0.36), chapter.startFrame);
  const c5Micro = cueFrame(clip5, "microseconds", Math.round(b5.duration * 0.56), chapter.startFrame);
  const c5Univ = cueFrame(clip5, "universe", Math.round(b5.duration * 0.86), chapter.startFrame);
  const w5 = sceneWindow(frame, b5.start, b5.end);

  // Paragraph 6 — Shor's Algorithm Wave Interference
  const clip6 = clips[1];
  const b6 = clipRange(clip6, chapter.startFrame, b5.end, 930);
  const c6Myth = cueFrame(clip6, "myth", Math.round(b6.duration * 0.30), chapter.startFrame);
  const c6Rhythm = cueFrame(clip6, "rhythm", Math.round(b6.duration * 0.45), chapter.startFrame);
  const c6Waves = cueFrame(clip6, "waves", Math.round(b6.duration * 0.60), chapter.startFrame);
  const c6Cancel = cueFrame(clip6, "guesses", Math.round(b6.duration * 0.72), chapter.startFrame);
  const c6Spikes = cueFrame(clip6, "spikes", Math.round(b6.duration * 0.87), chapter.startFrame);
  const w6 = sceneWindow(frame, b6.start, b6.end);

  // Paragraph 7 — Symmetric vs Asymmetric Misconception
  const clip7 = clips[2];
  const b7 = clipRange(clip7, chapter.startFrame, b6.end, 920);
  const c7Misc = cueFrame(clip7, "misconception", Math.round(b7.duration * 0.12), chapter.startFrame);
  const c7Half = cueFrame(clip7, "half", Math.round(b7.duration * 0.50), chapter.startFrame);
  const c7Unbreak = cueFrame(clip7, "unbreakable", Math.round(b7.duration * 0.72), chapter.startFrame);
  const c7Bullseye = cueFrame(clip7, "bullseye", Math.round(b7.duration * 0.86), chapter.startFrame);
  const w7 = sceneWindow(frame, b7.start, b7.end);

  // Paragraph 8 — Harvest Now Decrypt Later + Mosca's Inequality
  const clip8 = clips[3];
  const b8 = clipRange(clip8, chapter.startFrame, b7.end, 930);
  const c8Harvest = cueFrame(clip8, "Harvest", Math.round(b8.duration * 0.22), chapter.startFrame);
  const c8Mosca = cueFrame(clip8, "Mosca", Math.round(b8.duration * 0.50), chapter.startFrame);
  const c8Private = cueFrame(clip8, "private", Math.round(b8.duration * 0.64), chapter.startFrame);
  const c8Upgrade = cueFrame(clip8, "upgrade", Math.round(b8.duration * 0.76), chapter.startFrame);
  const c8Late = cueFrame(clip8, "arrival", Math.round(b8.duration * 0.84), chapter.startFrame);
  const w8 = sceneWindow(frame, b8.start, b8.end, { keepAtEnd: true });

  // Beat 5 animations
  const forwardPacket = progressBetween(frame, c5Micro - 10, c5Micro + 26);
  const reverseSearch = progressBetween(frame, c5Micro + 34, c5Univ);
  const wallHit = frame >= c5Univ;

  // Beat 6 wave SVG path generation
  const mythStrike = progressBetween(frame, c6Myth, c6Myth + 14);
  const waveReveal = progressBetween(frame, c6Waves, c6Waves + 24);
  const cancelProgress = progressBetween(frame, c6Cancel, c6Cancel + 26);
  const spikeProgress = progressBetween(frame, c6Spikes, c6Spikes + 24);
  const phaseShift = (frame - b6.start) * 0.08;

  const buildInterferencePath = (width: number, height: number): string => {
    const pts: string[] = [];
    const steps = 140;
    const midY = height * 0.66;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps; // 0..1
      const x = u * width;
      // Multiple sine waves before cancellation
      const w1 = Math.sin(u * Math.PI * 10 + phaseShift) * 34;
      const w2 = Math.sin(u * Math.PI * 16 - phaseShift * 0.7) * 26;
      const w3 = Math.cos(u * Math.PI * 22 + phaseShift * 0.4) * 18;
      const rawNoise = (w1 + w2 + w3) * (1 - cancelProgress * 0.92);

      // Constructive interference peak at u = 0.5 (and smaller harmonics at 0.25, 0.75)
      const distCenter = Math.abs(u - 0.5);
      const peak = Math.exp(-Math.pow(distCenter / 0.036, 2)) * 185 * spikeProgress;
      const sideHarmonic =
        (Math.exp(-Math.pow(Math.abs(u - 0.25) / 0.025, 2)) +
          Math.exp(-Math.pow(Math.abs(u - 0.75) / 0.025, 2))) *
        38 *
        spikeProgress;

      const y = midY - rawNoise * waveReveal - peak - sideHarmonic;
      pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  };

  // Beat 7 meters
  const groverDrop = progressBetween(frame, c7Half, c7Half + 30);
  const shorDrop = progressBetween(frame, c7Bullseye, c7Bullseye + 26);
  const aesBits = Math.round(interpolate(groverDrop, [0, 1], [256, 128]));
  const rsaBits = Math.round(interpolate(shorDrop, [0, 1], [112, 0]));
  const eccBits = Math.round(interpolate(shorDrop, [0, 1], [128, 0]));

  // Beat 8 Harvest & Mosca animations
  const hndlLoop = ((Math.max(0, frame - b8.start) % 60) / 60);
  const siphonLoop = frame >= c8Harvest ? ((frame - c8Harvest) % 48) / 48 : 0;
  const xBar = progressBetween(frame, c8Private, c8Private + 24);
  const yBar = progressBetween(frame, c8Upgrade, c8Upgrade + 24);
  const zLine = progressBetween(frame, c8Late, c8Late + 18);

  return (
    <Stage chapterIndex="03" chapterTitle="The Quantum Cliff" tone="rose">
      {/* Beat 5 SFX */}
      <Sfx name="pop-in" from={c5Handshake} volume={0.26} />
      <Sfx name="magnetic-snap" from={c5Padlock} volume={0.28} />
      <Sfx name="data-blip" from={c5Micro} volume={0.28} />
      <Sfx name="thud-low" from={c5Univ} volume={0.30} />

      {/* Beat 6 SFX */}
      <Sfx name="error-buzz" from={c6Myth} volume={0.24} />
      <Sfx name="ping-radar" from={c6Rhythm} durationInFrames={36} volume={0.24} />
      <Sfx name="slide" from={c6Waves} durationInFrames={28} volume={0.24} />
      <Sfx name="scale-down" from={c6Cancel} volume={0.26} />
      <Sfx name="chime-positive" from={c6Spikes} durationInFrames={42} volume={0.28} />

      {/* Beat 7 SFX */}
      <Sfx name="pop-in" from={c7Misc} volume={0.26} />
      <Sfx name="scale-down" from={c7Half} volume={0.26} />
      <Sfx name="success-ding" from={c7Unbreak} durationInFrames={30} volume={0.24} />
      <Sfx name="thud-low" from={c7Bullseye} volume={0.30} />

      {/* Beat 8 SFX */}
      <Sfx name="data-blip" from={c8Harvest} volume={0.28} />
      <Sfx name="slide" from={c8Mosca} durationInFrames={26} volume={0.26} />
      <Sfx name="scale-up" from={c8Private} volume={0.24} />
      <Sfx name="scale-up" from={c8Upgrade} volume={0.24} />
      <Sfx name="thud-low" from={c8Late} volume={0.30} />

      {/* BEAT 5 — RSA / ECC One-Way Padlock (Full-Canvas Bespoke SVG, No SectionTitle) */}
      <SceneBeat window={w5}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "16px 0",
          }}
        >
          {/* Top protocol pills */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 42,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              The Mathematical One-Way Padlock
            </div>
            <div style={{ display: "flex", gap: 12 }}>
              {["HTTPS / TLS", "SSH", "Code Signing", "PKI"].map((proto, idx) => {
                const shown = frame >= stagger(c5Handshake, idx, 5);
                return (
                  <Pill
                    key={proto}
                    tone={shown ? "cyan" : "neutral"}
                    size="sm"
                    style={{ opacity: shown ? 1 : 0.3 }}
                  >
                    {proto}
                  </Pill>
                );
              })}
            </div>
          </div>

          {/* Open-Canvas Asymmetry Flow SVG */}
          <svg width={1760} height={620} viewBox="0 0 1760 620" style={{ overflow: "visible" }}>
            {/* Top lane: Fast Multiplication */}
            <rect
              x={60}
              y={64}
              width={250}
              height={96}
              rx={20}
              fill={TONE_STYLES.emerald.bg}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2}
            />
            <text
              x={185}
              y={104}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
              fontWeight={800}
            >
              PRIME A (309 digits)
            </text>
            <text
              x={185}
              y={136}
              textAnchor="middle"
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={24}
              fontWeight={700}
            >
              p = 10938...71
            </text>

            <rect
              x={60}
              y={200}
              width={250}
              height={96}
              rx={20}
              fill={TONE_STYLES.emerald.bg}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2}
            />
            <text
              x={185}
              y={240}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
              fontWeight={800}
            >
              PRIME B (309 digits)
            </text>
            <text
              x={185}
              y={272}
              textAnchor="middle"
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={24}
              fontWeight={700}
            >
              q = 84729...19
            </text>

            {/* Multiply Node */}
            <circle
              cx={560}
              cy={180}
              r={46}
              fill={TOKENS.colors.surface}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2.5}
            />
            <text
              x={560}
              y={194}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={44}
              fontWeight={800}
            >
              ×
            </text>

            <SvgLink x1={310} y1={112} x2={514} y2={166} progress={1} tone="emerald" arrow />
            <SvgLink x1={310} y1={248} x2={514} y2={194} progress={1} tone="emerald" arrow />
            <SvgLink x1={606} y1={180} x2={1160} y2={180} progress={1} tone="emerald" strokeWidth={3.5} arrow />

            <SvgPacket
              x1={606}
              y1={180}
              x2={1160}
              y2={180}
              progress={forwardPacket}
              tone="emerald"
              radius={11}
              label="0.0001s (EASY)"
            />

            <text
              x={880}
              y={148}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
            >
              MULTIPLY → MICROSECONDS
            </text>

            {/* Right: Public Key N (617 digits) */}
            <rect
              x={1174}
              y={88}
              width={520}
              height={196}
              rx={26}
              fill={TOKENS.colors.surface}
              stroke={frame >= c5Padlock ? TOKENS.colors.accent : TOKENS.colors.border}
              strokeWidth={2.5}
            />
            <text
              x={1434}
              y={136}
              textAnchor="middle"
              fill={TOKENS.colors.accent}
              fontFamily={TOKENS.fonts.mono}
              fontSize={18}
              fontWeight={800}
              letterSpacing="0.08em"
            >
              PUBLIC KEY N (RSA-2048)
            </text>
            <text
              x={1434}
              y={184}
              textAnchor="middle"
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={28}
              fontWeight={700}
            >
              926815349012...4849
            </text>
            <text
              x={1434}
              y={228}
              textAnchor="middle"
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.sans}
              fontSize={21}
            >
              617 decimal digits — safe to publish openly
            </text>

            {/* Bottom lane: Reverse Factoring Wall */}
            <SvgLink
              x1={1434}
              y1={284}
              x2={1434}
              y2={470}
              progress={Math.min(1, reverseSearch * 2.5)}
              tone="rose"
              dashed
              strokeWidth={3}
            />
            <SvgLink
              x1={1434}
              y1={470}
              x2={640}
              y2={470}
              progress={Math.max(0, Math.min(1, (reverseSearch - 0.3) * 1.45))}
              tone="rose"
              dashed
              strokeWidth={3.5}
              arrow
            />

            {/* Classical Wall Block */}
            <rect
              x={440}
              y={390}
              width={184}
              height={160}
              rx={20}
              fill={wallHit ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted}
              stroke={wallHit ? TOKENS.colors.accentRose : TOKENS.colors.border}
              strokeWidth={wallHit ? 3 : 1.5}
            />
            <text
              x={532}
              y={458}
              textAnchor="middle"
              fill={wallHit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={900}
            >
              CLASSICAL
            </text>
            <text
              x={532}
              y={488}
              textAnchor="middle"
              fill={wallHit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={900}
            >
              WALL
            </text>

            <text
              x={1040}
              y={442}
              textAnchor="middle"
              fill={TOKENS.colors.accentRose}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
            >
              REVERSE FACTORING (FIND p &amp; q)
            </text>
            <text
              x={1040}
              y={520}
              textAnchor="middle"
              fill={wallHit ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={26}
              fontWeight={800}
            >
              {wallHit ? "> 13.8 BILLION YEARS (AGE OF THE UNIVERSE)" : "Brute-force divisor search..."}
            </text>
          </svg>
        </div>
      </SceneBeat>

      {/* BEAT 6 — Shor's Algorithm Wave Interference (Full-Canvas SVG, No SectionTitle) */}
      <SceneBeat window={w6}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "10px 0",
          }}
        >
          {/* Top Myth vs Reality bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
              <Pill tone="rose" size="lg">
                MYTH: “Tries every key at once”
              </Pill>
              {mythStrike > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    left: -6,
                    top: "50%",
                    height: 4,
                    width: `${mythStrike * 103}%`,
                    backgroundColor: TOKENS.colors.accentRose,
                    borderRadius: 99,
                  }}
                />
              ) : null}
            </div>

            <Pill tone="cyan" size="lg">
              SHOR&apos;S ALGORITHM (1994) · QUANTUM PERIOD FINDING
            </Pill>
          </div>

          {/* Center Hero Wave Interference Canvas */}
          <div style={{ position: "relative", width: 1760, height: 540 }}>
            <svg width={1760} height={540} viewBox="0 0 1760 540" style={{ overflow: "visible" }}>
              {/* Baseline axis */}
              <line
                x1={40}
                y1={360}
                x2={1720}
                y2={360}
                stroke={TOKENS.colors.borderStrong}
                strokeWidth={1.5}
                strokeDasharray="6 6"
              />

              {/* Modular rhythm dots before QFT */}
              {Array.from({ length: 19 }).map((_, idx) => {
                const isPeriod = idx % 4 === 2;
                const cx = 100 + idx * 86;
                const showDots = frame >= c6Rhythm;
                return (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={430}
                    r={isPeriod && showDots ? 9 : 4.5}
                    fill={
                      isPeriod && showDots
                        ? TOKENS.colors.accentWarm
                        : TOKENS.colors.textMuted
                    }
                    opacity={showDots ? (isPeriod ? 0.95 : 0.35) : 0.18}
                  />
                );
              })}

              <text
                x={880}
                y={476}
                textAnchor="middle"
                fill={frame >= c6Rhythm ? TOKENS.colors.accentWarm : TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
                fontWeight={700}
              >
                f(x) = a^x mod N → Hidden Repeating Period (r)
              </text>

              {/* Ghost superposition background wave */}
              <path
                d={buildInterferencePath(1680, 540)}
                transform="translate(40, 0)"
                fill="none"
                stroke={spikeProgress > 0.2 ? TOKENS.colors.accentEmerald : TOKENS.colors.accent}
                strokeWidth={5}
                strokeLinecap="round"
                style={{
                  filter:
                    spikeProgress > 0.2
                      ? `drop-shadow(0 0 18px ${TOKENS.colors.accentEmerald})`
                      : `drop-shadow(0 0 12px ${TOKENS.colors.accent})`,
                }}
              />

              {/* Cancel annotations on left & right */}
              <text
                x={270}
                y={316}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
                opacity={cancelProgress}
              >
                DESTRUCTIVE CANCEL (→ 0)
              </text>
              <text
                x={1490}
                y={316}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
                opacity={cancelProgress}
              >
                DESTRUCTIVE CANCEL (→ 0)
              </text>

              {/* Spike callout */}
              {spikeProgress > 0.15 ? (
                <g opacity={spikeProgress}>
                  <line
                    x1={880}
                    y1={170}
                    x2={880}
                    y2={96}
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth={2.5}
                    strokeDasharray="5 5"
                  />
                  <rect
                    x={665}
                    y={24}
                    width={430}
                    height={66}
                    rx={16}
                    fill={TONE_STYLES.emerald.bg}
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth={2.5}
                  />
                  <text
                    x={880}
                    y={65}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={24}
                    fontWeight={800}
                  >
                    PERIOD r SPIKES → SECRET KEYS
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* Bottom concise caption strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 28px",
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.accent }}>
              Quantum Fourier Transform = Noise-Cancelling Headphones for Math
            </span>
            <Pill tone={frame >= c6Spikes ? "rose" : "neutral"} size="md">
              <KeyRound size={18} /> Breaks RSA &amp; ECC Exponentially
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 7 — What Quantum Does NOT Break (Spacious 2-Column Beat) */}
      <SceneBeat window={w7}>
        <SectionTitle
          title="Not All Encryption Breaks Equally"
          tone="cyan"
          style={{ marginBottom: 42 }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56 }}>
          {/* Left: Symmetric & Hashing (SAFE) */}
          <div
            style={{
              padding: 36,
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                frame >= c7Unbreak ? TOKENS.colors.accentEmerald : TOKENS.colors.border
              }`,
              boxShadow:
                frame >= c7Unbreak ? `0 0 42px ${TOKENS.colors.accentEmeraldGlow}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <ShieldCheck size={36} color={TOKENS.colors.accentEmerald} />
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    SYMMETRIC &amp; HASHING
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                    }}
                  >
                    AES-256 &amp; SHA-256
                  </div>
                </div>
              </div>
              <Pill tone="emerald" size="md">
                STILL SAFE
              </Pill>
            </div>

            <div style={{ position: "relative" }}>
              <MeterBar
                label="Effective Post-Quantum Strength (Grover's ÷ 2)"
                percent={(aesBits / 256) * 100}
                valueLabel={`${aesBits}-bit`}
                tone="emerald"
                height={34}
              />
              {/* 128-bit Safe Threshold line */}
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 40,
                  height: 44,
                  borderLeft: `2.5px dashed ${TOKENS.colors.accentEmerald}`,
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  color: TOKENS.colors.accentEmerald,
                  textAlign: "center",
                }}
              >
                ↑ 128-bit Safe Threshold (Billions of Years)
              </div>
            </div>

            <div style={{ fontSize: 21, lineHeight: 1.45, color: TOKENS.colors.textSecondary }}>
              No hidden periodic structure for Shor&apos;s algorithm. Simply using 256-bit keys
              keeps symmetric data safe.
            </div>
          </div>

          {/* Right: Public-Key & Signatures (BULLSEYE) */}
          <div
            style={{
              padding: 36,
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                frame >= c7Bullseye ? TOKENS.colors.accentRose : TOKENS.colors.border
              }`,
              boxShadow:
                frame >= c7Bullseye ? `0 0 42px ${TOKENS.colors.accentRoseGlow}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <ShieldOff size={36} color={TOKENS.colors.accentRose} />
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    PUBLIC-KEY &amp; SIGNATURES
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                    }}
                  >
                    RSA-2048 &amp; ECC
                  </div>
                </div>
              </div>
              <Pill tone="rose" size="md">
                {frame >= c7Bullseye ? "THE BULLSEYE" : "EXPOSED"}
              </Pill>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <MeterBar
                label="RSA-2048 (Factoring → Shor's)"
                percent={(rsaBits / 256) * 100}
                valueLabel={rsaBits === 0 ? "0-bit (BROKEN)" : `${rsaBits}-bit`}
                tone="rose"
                height={26}
              />
              <MeterBar
                label="ECC / ECDSA (Discrete Log → Shor's)"
                percent={(eccBits / 256) * 100}
                valueLabel={eccBits === 0 ? "0-bit (BROKEN)" : `${eccBits}-bit`}
                tone="rose"
                height={26}
              />
            </div>

            <div style={{ fontSize: 21, lineHeight: 1.45, color: TOKENS.colors.textSecondary }}>
              Key exchange and digital signatures collapse completely once a fault-tolerant quantum
              machine arrives.
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 8 — Harvest Now, Decrypt Later + Mosca's Inequality (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w8}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            gap: 28,
          }}
        >
          {/* Top Half: Harvest Now, Decrypt Later SVG Pipeline */}
          <div style={{ position: "relative", width: 1760, height: 340 }}>
            <svg width={1760} height={340} viewBox="0 0 1760 340" style={{ overflow: "visible" }}>
              {/* Client -> Server TLS line */}
              <rect
                x={80}
                y={36}
                width={250}
                height={96}
                rx={20}
                fill={TOKENS.colors.surface}
                stroke={TOKENS.colors.accent}
                strokeWidth={2}
              />
              <text
                x={205}
                y={78}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
              >
                CLIENT / ORG
              </text>
              <text
                x={205}
                y={108}
                textAnchor="middle"
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={24}
                fontWeight={700}
              >
                Sensitive Traffic
              </text>

              <rect
                x={1430}
                y={36}
                width={250}
                height={96}
                rx={20}
                fill={TOKENS.colors.surface}
                stroke={TOKENS.colors.accent}
                strokeWidth={2}
              />
              <text
                x={1555}
                y={78}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
              >
                CLOUD / SERVER
              </text>
              <text
                x={1555}
                y={108}
                textAnchor="middle"
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={24}
                fontWeight={700}
              >
                Encrypted TLS
              </text>

              <SvgLink x1={330} y1={84} x2={1430} y2={84} progress={1} tone="cyan" strokeWidth={3} arrow />
              <SvgPacket x1={330} y1={84} x2={1430} y2={84} progress={hndlLoop} tone="cyan" label="TLS (RSA/ECC)" />

              {/* Tap siphon down into Adversary Vault */}
              <circle cx={880} cy={84} r={10} fill={TOKENS.colors.accentRose} />
              <SvgLink
                x1={880}
                y1={94}
                x2={880}
                y2={206}
                progress={frame >= c8Harvest ? 1 : 0.35}
                tone="rose"
                dashed
                strokeWidth={3}
                arrow
              />
              {frame >= c8Harvest ? (
                <SvgPacket
                  x1={880}
                  y1={94}
                  x2={880}
                  y2={206}
                  progress={siphonLoop}
                  tone="rose"
                  radius={9}
                  label="COPY TODAY"
                />
              ) : null}

              {/* Adversary Storage Vault */}
              <rect
                x={610}
                y={214}
                width={540}
                height={102}
                rx={20}
                fill={TONE_STYLES.rose.bg}
                stroke={TOKENS.colors.accentRose}
                strokeWidth={2.2}
              />
              <text
                x={880}
                y={256}
                textAnchor="middle"
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={20}
                fontWeight={900}
              >
                HARVEST NOW, DECRYPT LATER VAULT
              </text>
              <text
                x={880}
                y={290}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.sans}
                fontSize={20}
              >
                Cheap storage today → decrypted years from now
              </text>
            </svg>
          </div>

          {/* Hairline divider */}
          <div style={{ height: 1.5, backgroundColor: TOKENS.colors.border }} />

          {/* Bottom Half: Mosca's Inequality X + Y > Z */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 38,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Mosca&apos;s Inequality:
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 38,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  X + Y &gt; Z
                </span>
              </div>
              <Pill tone={frame >= c8Late ? "rose" : "neutral"} size="lg">
                {frame >= c8Late ? "YOU ARE ALREADY TOO LATE" : "MIGRATION DEADLINE MATH"}
              </Pill>
            </div>

            {/* Horizontal Bar Chart directly on open canvas */}
            <div style={{ position: "relative", padding: "12px 0 28px" }}>
              {/* Row 1: X + Y */}
              <div style={{ display: "flex", gap: 12, height: 84, alignItems: "center" }}>
                <div
                  style={{
                    width: `${Math.max(8, 52 * xBar)}%`,
                    height: "100%",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                    overflow: "hidden",
                    opacity: 0.25 + xBar * 0.75,
                  }}
                >
                  <Lock size={24} color={TOKENS.colors.accent} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                      whiteSpace: "nowrap",
                    }}
                  >
                    X: Secret Shelf Life (e.g. 10 yrs)
                  </span>
                </div>

                <div
                  style={{
                    width: `${Math.max(4, 34 * yBar)}%`,
                    height: "100%",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2px solid ${TOKENS.colors.accentWarm}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    overflow: "hidden",
                    opacity: 0.2 + yBar * 0.8,
                  }}
                >
                  <Database size={22} color={TOKENS.colors.accentWarm} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Y: Upgrade Time (5+ yrs)
                  </span>
                </div>
              </div>

              {/* Row 2: Z Threat Horizon */}
              <div style={{ marginTop: 18, height: 64, display: "flex", alignItems: "center" }}>
                <div
                  style={{
                    width: "68%",
                    height: "100%",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2px solid ${TOKENS.colors.accentRose}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  Z: Time Until Code-Breaking Quantum / AI Arrival
                </div>
              </div>

              {/* Vertical Z threshold drop line */}
              {zLine > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    left: "68%",
                    top: 0,
                    bottom: 18,
                    borderLeft: `4px dashed ${TOKENS.colors.accentRose}`,
                    opacity: zLine,
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      bottom: 14,
                      left: 18,
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 34,
                      fontWeight: 700,
                      color: TOKENS.colors.accentRose,
                      whiteSpace: "nowrap",
                    }}
                  >
                    ← Overshoot = Exposed!
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
