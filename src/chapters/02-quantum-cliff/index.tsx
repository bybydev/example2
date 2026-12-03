import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const buildWavePath = (
  width: number,
  baseY: number,
  phase: number,
  focus: number
): string => {
  const pts: string[] = [];
  const samples = 160;
  for (let i = 0; i <= samples; i++) {
    const t = i / samples;
    const x = t * width;
    // Period spikes at t = 0.2, 0.5, 0.8
    const d1 = Math.exp(-Math.pow((t - 0.2) / 0.022, 2));
    const d2 = Math.exp(-Math.pow((t - 0.5) / 0.022, 2));
    const d3 = Math.exp(-Math.pow((t - 0.8) / 0.022, 2));
    const spikes = (d1 + d2 + d3) * 195 * focus;

    // Background chaotic ripples cancel out as focus -> 1
    const noiseAmp = 58 * (1 - focus * 0.88);
    const ripple =
      (Math.sin(t * 28 + phase) * 0.5 +
        Math.sin(t * 47 - phase * 1.4) * 0.35 +
        Math.cos(t * 71 + phase * 0.7) * 0.25) *
      noiseAmp;

    const y = baseY - spikes + ripple;
    pts.push(`${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

export const QuantumCliffChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p2, p3, p4] = clips;
  const r2 = clipRange(p2, c0, 0, 840);
  const r3 = clipRange(p3, c0, r2.end, 860);
  const r4 = clipRange(p4, c0, r3.end, 780);

  // Beat 2 (P2) cues
  const discoveredCue = cueFrame(p2, "discovered", 160, c0);
  const periodCue = cueFrame(p2, "period", 420, c0);
  const cancelCue = cueFrame(p2, "cancel", 560, c0);
  const recoverCue = cueFrame(p2, "recover", 710, c0);

  // Beat 3 (P3) cues
  const unstructuredCue = cueFrame(p3, "unstructured", 250, c0);
  const halfCue = cueFrame(p3, "half", 420, c0);
  const doubleCue = cueFrame(p3, "Double", 680, c0);
  const wallCue = cueFrame(p3, "wall", 810, c0);

  // Beat 4 (P4) cues
  const encapCue = cueFrame(p4, "encapsulation", 210, c0);
  const sigCue = cueFrame(p4, "signatures", 420, c0);
  const exploreCue = cueFrame(p4, "explore", 600, c0);

  const win2 = sceneWindow(frame, r2.start, r2.end);
  const win3 = sceneWindow(frame, r3.start, r3.end);
  const win4 = sceneWindow(frame, r4.start, r4.end, { keepAtEnd: true });

  // Beat 2 wave math
  const waveFocus = progressBetween(frame, periodCue, cancelCue + 40);
  const shorBroken = frame >= recoverCue;
  const shorSpring = springAt(frame, fps, recoverCue, { damping: 14, stiffness: 170 });
  const shorBadge = springAt(frame, fps, discoveredCue);
  const wavePath = buildWavePath(960, 290, frame * 0.14, waveFocus);

  // Beat 3 Grover bars
  const groverSweep = progressBetween(frame, unstructuredCue, unstructuredCue + 28);
  const halfProgress = progressBetween(frame, halfCue, halfCue + 30);
  const doubleProgress = progressBetween(frame, doubleCue, doubleCue + 28);
  const wallSpring = springAt(frame, fps, wallCue);

  const aes128Bits = interpolate(halfProgress, [0, 1], [128, 64]);
  const aes256Bits = interpolate(doubleProgress, [0, 1], [128, 256]);
  const aes256Effective = interpolate(doubleProgress, [0, 1], [64, 128]);

  // Beat 4 two pillars
  const encapActive = fadeIn(frame, encapCue, 14);
  const sigActive = fadeIn(frame, sigCue, 14);
  const exploreActive = fadeIn(frame, exploreCue, 16);
  const kemPkt = pulse(frame, encapCue, 44);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="rose">
      {/* Beat 2 SFX — intentionally no entry whoosh (flows straight out of brand sting) */}
      <Sfx name="pop-in" from={discoveredCue} volume={0.3} />
      <Sfx name="ping-radar" from={periodCue} durationInFrames={36} volume={0.26} />
      <Sfx name="scale-up" from={cancelCue} volume={0.28} />
      <Sfx name="error-buzz" from={recoverCue} volume={0.32} />

      {/* Beat 3 SFX */}
      <Sfx name="slide" from={unstructuredCue} durationInFrames={28} volume={0.26} />
      <Sfx name="scale-down" from={halfCue} volume={0.3} />
      <Sfx name="toggle-on" from={doubleCue} durationInFrames={32} volume={0.28} />
      <Sfx name="success-ding" from={wallCue} durationInFrames={32} volume={0.3} />

      {/* Beat 4 SFX */}
      <Sfx name="magnetic-snap" from={encapCue} volume={0.3} />
      <Sfx name="pop-in" from={sigCue} volume={0.3} />
      <Sfx name="chime-positive" from={exploreCue} durationInFrames={38} volume={0.28} />

      {/* BEAT 2 (P2): Shor's Algorithm & Quantum Wave Interference (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={win2}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Left Column: Classical Public-Key Trapdoors */}
          <text
            x={80}
            y={84}
            fill={TOKENS.colors.textSecondary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={18}
            fontWeight={700}
            letterSpacing="0.1em"
          >
            CLASSICAL PUBLIC-KEY TRAPS
          </text>

          {[
            {
              y: 130,
              name: "RSA",
              math: "N = p × q",
              desc: "Integer Factorization",
            },
            {
              y: 350,
              name: "ECC",
              math: "Q = k · G",
              desc: "Elliptic Curve Discrete Log",
            },
          ].map((trap) => (
            <g key={trap.name} transform={`translate(80, ${trap.y})`}>
              <rect
                x={0}
                y={0}
                width={470}
                height={180}
                rx={24}
                fill={TOKENS.colors.surface}
                stroke={shorBroken ? TOKENS.colors.accentRose : TONE_STYLES.cyan.border}
                strokeWidth={2.5}
              />
              {/* Padlock glyph */}
              <g transform="translate(32, 48)">
                <path
                  d="M 10 28 V 14 A 14 14 0 0 1 38 14 V 28"
                  fill="none"
                  stroke={shorBroken ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                  strokeWidth={5}
                  strokeLinecap="round"
                  transform={`translate(${shorSpring * 7}, ${-shorSpring * 10}) rotate(${
                    shorSpring * 26
                  } 38 28)`}
                />
                <rect
                  x={4}
                  y={28}
                  width={40}
                  height={34}
                  rx={8}
                  fill={TOKENS.colors.surfaceMuted}
                  stroke={shorBroken ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                  strokeWidth={2.5}
                />
              </g>
              <text
                x={108}
                y={66}
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={36}
                fontWeight={700}
              >
                {trap.name}
              </text>
              <text
                x={108}
                y={108}
                fill={shorBroken ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={25}
                fontWeight={700}
              >
                {trap.math}
              </text>
              <text
                x={108}
                y={144}
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.sans}
                fontSize={19}
              >
                {trap.desc}
              </text>

              {shorBroken ? (
                <g opacity={shorSpring}>
                  <rect
                    x={314}
                    y={24}
                    width={132}
                    height={34}
                    rx={17}
                    fill={TONE_STYLES.rose.bg}
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth={1.5}
                  />
                  <text
                    x={380}
                    y={47}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={800}
                  >
                    BROKEN
                  </text>
                </g>
              ) : null}
            </g>
          ))}

          {/* Connectors from traps into QFT Interference box */}
          <SvgLink x1={556} y1={220} x2={686} y2={290} progress={1} tone={shorBroken ? "rose" : "cyan"} strokeWidth={3} arrow />
          <SvgLink x1={556} y1={440} x2={686} y2={360} progress={1} tone={shorBroken ? "rose" : "cyan"} strokeWidth={3} arrow />

          {/* Right Open Canvas: Quantum Fourier Wave Interference Visualizer */}
          <g transform="translate(700, 74)">
            <g opacity={0.3 + shorBadge * 0.7}>
              <rect
                x={0}
                y={0}
                width={390}
                height={46}
                rx={23}
                fill={TONE_STYLES.rose.bg}
                stroke={TONE_STYLES.rose.border}
                strokeWidth={1.8}
              />
              <text
                x={195}
                y={30}
                textAnchor="middle"
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={20}
                fontWeight={800}
                letterSpacing="0.06em"
              >
                SHOR&apos;S ALGORITHM (1994)
              </text>
            </g>

            {/* Open wave stage (subtle baseline & gridlines, no heavy card box) */}
            <g transform="translate(0, 86)">
              <line x1={0} y1={290} x2={960} y2={290} stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
              {[0.2, 0.5, 0.8].map((pos, idx) => (
                <g key={pos} opacity={waveFocus}>
                  <line
                    x1={pos * 960}
                    y1={70}
                    x2={pos * 960}
                    y2={290}
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth={1.5}
                    strokeDasharray="6 6"
                    opacity={0.55}
                  />
                  <text
                    x={pos * 960}
                    y={324}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                    fontWeight={700}
                  >
                    {idx === 0 ? "r" : idx === 1 ? "2r" : "3r"}
                  </text>
                </g>
              ))}

              {/* Glow underlay */}
              <path
                d={wavePath}
                fill="none"
                stroke={waveFocus > 0.35 ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                strokeWidth={10}
                opacity={0.18}
              />
              {/* Crisp signal curve */}
              <path
                d={wavePath}
                fill="none"
                stroke={waveFocus > 0.35 ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                strokeWidth={4}
                strokeLinecap="round"
              />

              <text
                x={480}
                y={40}
                textAnchor="middle"
                fill={waveFocus > 0.35 ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
                fontWeight={700}
              >
                {waveFocus > 0.5
                  ? "WRONG ANSWERS CANCEL → HIDDEN PERIOD r AMPLIFIES"
                  : "QUANTUM FOURIER TRANSFORM · PERIOD FINDING"}
              </text>
            </g>
          </g>

          {/* Bottom Complexity Collapse Strip */}
          <g transform="translate(80, 650)">
            <line x1={0} y1={0} x2={1600} y2={0} stroke="rgba(255,255,255,0.1)" strokeWidth={1.5} />

            {/* Classical row */}
            <text
              x={0}
              y={76}
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={700}
            >
              CLASSICAL (GNFS)
            </text>
            <rect x={310} y={48} width={980} height={40} rx={20} fill={TONE_STYLES.cyan.bg} stroke={TONE_STYLES.cyan.border} strokeWidth={1.8} />
            <text
              x={1320}
              y={76}
              fill={TOKENS.colors.accent}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
            >
              BILLIONS OF YEARS
            </text>

            {/* Shor row */}
            <text
              x={0}
              y={166}
              fill={TOKENS.colors.accentRose}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
            >
              SHOR&apos;S QUANTUM
            </text>
            <rect
              x={310}
              y={138}
              width={interpolate(waveFocus, [0, 1], [600, 140])}
              height={40}
              rx={20}
              fill={TONE_STYLES.rose.bg}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={2}
            />
            <text
              x={interpolate(waveFocus, [0, 1], [940, 480])}
              y={166}
              fill={TOKENS.colors.accentRose}
              fontFamily={TOKENS.fonts.mono}
              fontSize={24}
              fontWeight={800}
            >
              O(n³) → HOURS · EXPONENTIAL COLLAPSE
            </text>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 3 (P3): Grover's Algorithm — Why AES & SHA Survive (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={win3}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Top header badges directly on canvas */}
          <text
            x={90}
            y={84}
            fill={TOKENS.colors.textPrimary}
            fontFamily={TOKENS.fonts.display}
            fontSize={44}
            fontWeight={700}
          >
            Grover&apos;s Algorithm: Square-Root Dent Only
          </text>
          <text
            x={90}
            y={124}
            fill={TOKENS.colors.textSecondary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={20}
          >
            SYMMETRIC CIPHERS (AES) &amp; HASHES (SHA-256) HAVE NO PERIOD SHORTCUT
          </text>

          {/* Scale axis reference */}
          <g transform="translate(90, 195)">
            {[0, 64, 128, 192, 256].map((b) => {
              const x = (b / 256) * 1440;
              return (
                <g key={b}>
                  <line
                    x1={x}
                    y1={0}
                    x2={x}
                    y2={540}
                    stroke={b === 128 ? "rgba(52, 211, 153, 0.35)" : "rgba(255,255,255,0.08)"}
                    strokeWidth={b === 128 ? 2.5 : 1.5}
                    strokeDasharray={b === 128 ? "10 8" : undefined}
                  />
                  <text
                    x={x}
                    y={-16}
                    textAnchor="middle"
                    fill={b === 128 ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={18}
                    fontWeight={700}
                  >
                    {`${b}-bit`}
                  </text>
                </g>
              );
            })}

            {/* Safe Threshold Label at 128-bit */}
            <text
              x={720}
              y={576}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={18}
              fontWeight={800}
            >
              ▲ 128-BIT SECURITY FLOOR (2¹²⁸ OPS = COSMICALLY SAFE)
            </text>

            {/* ROW 1: AES-128 shrinking to 64-bit */}
            <g transform="translate(0, 68)">
              <text
                x={0}
                y={-18}
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={30}
                fontWeight={700}
              >
                AES-128
              </text>
              <text
                x={160}
                y={-18}
                fill={halfProgress > 0.4 ? TOKENS.colors.accentWarm : TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={700}
              >
                {halfProgress > 0.4
                  ? "→ ~64-bit effective under Grover (Too close!)"
                  : "128-bit classical strength"}
              </text>

              {/* Ghost original 128-bit outline */}
              <rect
                x={0}
                y={0}
                width={720}
                height={96}
                rx={18}
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth={2}
                strokeDasharray="8 6"
              />
              {/* Active effective strength bar */}
              <rect
                x={0}
                y={0}
                width={(aes128Bits / 256) * 1440}
                height={96}
                rx={18}
                fill={halfProgress > 0.4 ? TONE_STYLES.amber.bg : TONE_STYLES.cyan.bg}
                stroke={halfProgress > 0.4 ? TOKENS.colors.accentWarm : TOKENS.colors.accent}
                strokeWidth={3}
              />
              <text
                x={28}
                y={58}
                fill={halfProgress > 0.4 ? TOKENS.colors.accentWarm : TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={32}
                fontWeight={800}
              >
                {`${Math.round(aes128Bits)}-bit`}
              </text>
            </g>

            {/* ROW 2: AES-256 doubling to 256-bit -> 128-bit effective SAFE */}
            <g transform="translate(0, 290)">
              <text
                x={0}
                y={-18}
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={30}
                fontWeight={700}
              >
                AES-256
              </text>
              <text
                x={160}
                y={-18}
                fill={doubleProgress > 0.4 ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={700}
              >
                {doubleProgress > 0.4
                  ? "Double key size → 128-bit effective even against Grover!"
                  : "Upgrade target: 256-bit key"}
              </text>

              {/* Full 256-bit classical envelope */}
              <rect
                x={0}
                y={0}
                width={(aes256Bits / 256) * 1440}
                height={106}
                rx={20}
                fill="rgba(52, 211, 153, 0.06)"
                stroke="rgba(52, 211, 153, 0.35)"
                strokeWidth={2}
                strokeDasharray="8 6"
              />
              {/* Effective quantum-safe bar (128-bit solid emerald) */}
              <rect
                x={0}
                y={0}
                width={(aes256Effective / 256) * 1440}
                height={106}
                rx={20}
                fill={TONE_STYLES.emerald.bg}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={3.5}
              />
              <text
                x={28}
                y={64}
                fill={TOKENS.colors.accentEmerald}
                fontFamily={TOKENS.fonts.mono}
                fontSize={34}
                fontWeight={800}
              >
                {`${Math.round(aes256Effective)}-bit QUANTUM SAFE`}
              </text>

              {/* Emerald Fortress Wall at 128-bit on wallCue */}
              {wallSpring > 0.05 ? (
                <g opacity={wallSpring} transform={`translate(736, 12)`}>
                  <rect
                    x={0}
                    y={0}
                    width={310}
                    height={82}
                    rx={16}
                    fill={TOKENS.colors.surface}
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth={2.5}
                  />
                  <text
                    x={155}
                    y={38}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={22}
                    fontWeight={800}
                  >
                    ✓ HITS A WALL
                  </text>
                  <text
                    x={155}
                    y={66}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                  >
                    2¹²⁸ quantum steps
                  </text>
                </g>
              ) : null}
            </g>

            {/* Sweeping Grover √N lens line */}
            {groverSweep > 0.02 ? (
              <g
                opacity={groverSweep}
                transform={`translate(${interpolate(groverSweep, [0, 1], [1400, 720])}, 20)`}
              >
                <line
                  x1={0}
                  y1={0}
                  x2={0}
                  y2={450}
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={3.5}
                />
                <rect
                  x={-84}
                  y={192}
                  width={168}
                  height={46}
                  rx={23}
                  fill={TOKENS.colors.surface}
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={2}
                />
                <text
                  x={0}
                  y={222}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentWarm}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={21}
                  fontWeight={800}
                >
                  GROVER √N
                </text>
              </g>
            ) : null}
          </g>

          {/* Handwritten Caveat annotation */}
          <text
            x={1240}
            y={860}
            fill={TOKENS.colors.accentWarm}
            fontFamily={TOKENS.fonts.handwritten}
            fontSize={44}
            fontWeight={700}
            opacity={wallSpring}
            transform="rotate(-2 1240 860)"
          >
            √N hurts, but 2¹²⁸ is still cosmic!
          </text>
        </svg>
      </SceneBeat>

      {/* BEAT 4 (P4): The Two Primitives We Must Replace (Spacious Thesis Beat, Single-Line Title) */}
      <SceneBeat window={win4}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <SectionTitle title="What Actually Needs Replacing" tone="cyan" />

          {/* Open two-pillar architectural split (no heavy boxes) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2px 1fr",
              gap: 56,
              alignItems: "center",
              flex: 1,
            }}
          >
            {/* Pillar 1: KEM */}
            <div style={{ opacity: 0.35 + encapActive * 0.65 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <Pill tone="cyan" size="md">
                  JOB 01 · KEM
                </Pill>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  REPLACES RSA / ECDH
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 42,
                  fontWeight: 700,
                  marginBottom: 24,
                }}
              >
                Key Encapsulation
              </div>

              <svg viewBox="0 0 740 240" width="100%" height={240}>
                <rect x={10} y={40} width={180} height={110} rx={20} fill={TOKENS.colors.surface} stroke={TONE_STYLES.cyan.border} strokeWidth={2} />
                <text x={100} y={88} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={26} fontWeight={700}>Alice</text>
                <text x={100} y={120} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>Shared Key</text>

                <rect x={550} y={40} width={180} height={110} rx={20} fill={TOKENS.colors.surface} stroke={TONE_STYLES.cyan.border} strokeWidth={2} />
                <text x={640} y={88} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={26} fontWeight={700}>Bob</text>
                <text x={640} y={120} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>Shared Key</text>

                <SvgLink x1={196} y1={95} x2={544} y2={95} progress={1} tone="cyan" strokeWidth={3.5} dashed />
                <SvgPacket x1={202} y1={95} x2={538} y2={95} progress={kemPkt} tone="emerald" radius={10} label="CIPHERTEXT" />

                <text x={370} y={195} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={22}>
                  Agree on a shared secret over an untrusted wire
                </text>
              </svg>
            </div>

            {/* Clean vertical hairline divider */}
            <div style={{ width: 2, height: "72%", backgroundColor: "rgba(255,255,255,0.12)" }} />

            {/* Pillar 2: Digital Signatures */}
            <div style={{ opacity: 0.35 + sigActive * 0.65 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                <Pill tone="emerald" size="md">
                  JOB 02 · SIGNATURES
                </Pill>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  REPLACES ECDSA / ED25519
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 42,
                  fontWeight: 700,
                  marginBottom: 24,
                }}
              >
                Digital Signatures
              </div>

              <svg viewBox="0 0 740 240" width="100%" height={240}>
                <rect x={20} y={24} width={440} height={140} rx={20} fill={TOKENS.colors.surface} stroke={TONE_STYLES.emerald.border} strokeWidth={2} />
                <text x={52} y={70} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={700}>
                  TLS Cert · OS Update · Package
                </text>
                <line x1={52} y1={92} x2={410} y2={92} stroke="rgba(255,255,255,0.12)" strokeWidth={2} />
                <text x={52} y={128} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                  sig: 0x7A9C4F...VERIFIED
                </text>

                {/* Verified emerald seal */}
                <g transform={`translate(565, 94) scale(${0.7 + sigActive * 0.3})`}>
                  <circle cx={0} cy={0} r={58} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={3.5} />
                  <path
                    d="M -22 2 L -6 18 L 24 -16"
                    fill="none"
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth={7}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>

                <text x={370} y={208} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={22}>
                  Prove authenticity without leaking the signing key
                </text>
              </svg>
            </div>
          </div>

          {/* Bottom teaser pills for the 4 PQC families */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 24,
              paddingTop: 24,
              borderTop: "1px solid rgba(255,255,255,0.1)",
              opacity: 0.25 + exploreActive * 0.75,
            }}
          >
            {[
              { label: "01 · LATTICES", tone: "cyan" as const },
              { label: "02 · HASH TREES", tone: "emerald" as const },
              { label: "03 · ERROR CODES", tone: "amber" as const },
              { label: "04 · ISOGENIES", tone: "rose" as const },
            ].map((item, idx) => {
              const s = springAt(frame, fps, stagger(exploreCue, idx, 5));
              return (
                <div key={item.label} style={{ opacity: 0.4 + s * 0.6 }}>
                  <Pill tone={item.tone} size="md">
                    {item.label}
                  </Pill>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
