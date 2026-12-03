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

const LATTICE_ROWS = [-3, -2, -1, 0, 1, 2, 3];
const LATTICE_COLS = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];

const LWE_EQS = [
  { eq: "3s₁ + 5s₂ + 2s₃", clean: "= 14", noise: "+ 1", noisy: "= 15" },
  { eq: "7s₁ + 1s₂ + 4s₃", clean: "= 19", noise: "- 1", noisy: "= 18" },
  { eq: "2s₁ + 6s₂ + 5s₃", clean: "= 23", noise: "+ 1", noisy: "= 24" },
  { eq: "4s₁ + 3s₂ + 1s₃", clean: "= 12", noise: "- 1", noisy: "= 11" },
];

const LATTICE_SPECS = [
  {
    name: "ML-KEM-768",
    aka: "Kyber · FIPS 203 (KEM)",
    sizeLabel: "1,088 B CT",
    pct: 36,
    tone: "cyan" as const,
  },
  {
    name: "ML-DSA-65",
    aka: "Dilithium · FIPS 204 (Sig)",
    sizeLabel: "3,309 B Sig",
    pct: 88,
    tone: "cyan" as const,
  },
  {
    name: "FN-DSA-512",
    aka: "Falcon · Draft FIPS 206 (Sig)",
    sizeLabel: "666 B Sig",
    pct: 22,
    tone: "emerald" as const,
  },
];

export const LatticesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const c0 = chapter.startFrame;

  const [p5, p6, p7, p8, p9] = clips;
  const r5 = clipRange(p5, c0, 0, 820);
  const r6 = clipRange(p6, c0, r5.end, 820);
  const r7 = clipRange(p7, c0, r6.end, 850);
  const r8 = clipRange(p8, c0, r7.end, 820);
  const r9 = clipRange(p9, c0, r8.end, 820);

  // P5 cues
  const closestCue = cueFrame(p5, "closest", 220, c0);
  const thousandCue = cueFrame(p5, "thousand", 450, c0);
  const goodCue = cueFrame(p5, "good", 580, c0);
  const badCue = cueFrame(p5, "bad", 700, c0);

  // P6 cues
  const microCue = cueFrame(p6, "microseconds", 150, c0);
  const errorsCue = cueFrame(p6, "Errors", 360, c0);
  const noiseCue = cueFrame(p6, "noise", 560, c0);
  const destroysCue = cueFrame(p6, "destroys", 680, c0);
  const fortressCue = cueFrame(p6, "fortress", 780, c0);

  // P7 cues
  const matrixCue = cueFrame(p7, "matrix", 250, c0);
  const wrapCue = cueFrame(p7, "wrap", 440, c0);
  const cancelCue = cueFrame(p7, "cancel", 640, c0);
  const roundCue = cueFrame(p7, "round", 740, c0);

  // P8 cues
  const leaksCue = cueFrame(p8, "leaks", 360, c0);
  const abortsCue = cueFrame(p8, "aborts", 470, c0);
  const edgeCue = cueFrame(p8, "edge", 660, c0);
  const retriesCue = cueFrame(p8, "retries", 740, c0);

  // P9 cues
  const fastCue = cueFrame(p9, "fast", 180, c0);
  const falconCue = cueFrame(p9, "Falcon", 420, c0);
  const delicateCue = cueFrame(p9, "delicate", 560, c0);
  const basketCue = cueFrame(p9, "basket", 720, c0);

  const win5 = sceneWindow(frame, r5.start, r5.end);
  const win6 = sceneWindow(frame, r6.start, r6.end);
  const win7 = sceneWindow(frame, r7.start, r7.end);
  const win8 = sceneWindow(frame, r8.start, r8.end);
  const win9 = sceneWindow(frame, r9.start, r9.end, { keepAtEnd: true });

  // Beat 5 lattice geometry
  const originX = 620;
  const originY = 560;
  const b1x = 136;
  const b1y = -18;
  const b2x = 34;
  const b2y = -124;
  // Bad basis: B1 = 3*b1 + 2*b2, B2 = 2*b1 + 1*b2 (same determinant!)
  const B1x = 3 * b1x + 2 * b2x;
  const B1y = 3 * b1y + 2 * b2y;
  const B2x = 2 * b1x + b2x;
  const B2y = 2 * b1y + b2y;

  const targetSpring = springAt(frame, fps, closestCue);
  const dimProg = progressBetween(frame, thousandCue, thousandCue + 36);
  const dimValue = Math.round(interpolate(dimProg, [0, 1], [2, 1024]));
  const goodProg = progressBetween(frame, goodCue, goodCue + 24);
  const badProg = progressBetween(frame, badCue, badCue + 28);

  // Beat 6 LWE math
  const snapProg = progressBetween(frame, microCue, microCue + 22);
  const lweReveal = fadeIn(frame, errorsCue, 16);
  const noiseProg = springAt(frame, fps, noiseCue);
  const scatterProg = progressBetween(frame, destroysCue, destroysCue + 26);
  const fortressSpring = springAt(frame, fps, fortressCue);

  // Beat 7 ML-KEM protocol
  const pkDraw = progressBetween(frame, matrixCue, matrixCue + 24);
  const pkPkt = pulse(frame, matrixCue, 46);
  const ctDraw = progressBetween(frame, wrapCue, wrapCue + 24);
  const ctPkt = pulse(frame, wrapCue, 46);
  const cancelProg = progressBetween(frame, cancelCue, cancelCue + 22);
  const roundProg = springAt(frame, fps, roundCue);

  // Beat 8 ML-DSA rejection sampling
  const leakAlpha = fadeIn(frame, leaksCue, 16);
  const attempt1Prog = progressBetween(frame, abortsCue, abortsCue + 22);
  const abortHit = springAt(frame, fps, edgeCue);
  const attempt2Prog = progressBetween(frame, retriesCue, retriesCue + 22);
  const publishSpring = springAt(frame, fps, retriesCue + 12);

  // Beat 9 lattice balance
  const nttPulse = progressBetween(frame, fastCue, fastCue + 30);
  const falconSpring = springAt(frame, fps, falconCue);
  const delicateSpring = springAt(frame, fps, delicateCue);
  const basketProg = progressBetween(frame, basketCue, basketCue + 26);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 5 SFX */}
      <Sfx name="pop-in" from={closestCue} volume={0.3} />
      <Sfx name="scale-up" from={thousandCue} volume={0.28} />
      <Sfx name="chime-positive" from={goodCue} durationInFrames={36} volume={0.26} />
      <Sfx name="thud-low" from={badCue} volume={0.34} />

      {/* Beat 6 SFX */}
      <Sfx name="data-blip" from={microCue} volume={0.28} />
      <Sfx name="slide" from={errorsCue} durationInFrames={28} volume={0.26} />
      <Sfx name="glitch-short" from={noiseCue} volume={0.32} />
      <Sfx name="error-buzz" from={destroysCue} volume={0.3} />
      <Sfx name="chime-positive" from={fortressCue} durationInFrames={36} volume={0.28} />

      {/* Beat 7 SFX */}
      <Sfx name="pop-in" from={matrixCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={wrapCue} volume={0.32} />
      <Sfx name="swish" from={cancelCue} volume={0.28} />
      <Sfx name="success-ding" from={roundCue} durationInFrames={32} volume={0.32} />

      {/* Beat 8 SFX */}
      <Sfx name="thud-low" from={leaksCue} volume={0.32} />
      <Sfx name="pop-in" from={abortsCue} volume={0.28} />
      <Sfx name="error-buzz" from={edgeCue} volume={0.32} />
      <Sfx name="success-ding" from={retriesCue} durationInFrames={34} volume={0.32} />

      {/* Beat 9 SFX */}
      <Sfx name="scale-up" from={fastCue} volume={0.28} />
      <Sfx name="pop-in" from={falconCue} volume={0.3} />
      <Sfx name="click-subtle" from={delicateCue} volume={0.3} />
      <Sfx name="marker-draw" from={basketCue} volume={0.32} />

      {/* BEAT 5 (P5): High-Dimensional Lattice & Good vs Bad Bases */}
      <SceneBeat window={win5}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Edge-to-edge oblique lattice grid lines & dots */}
          {LATTICE_ROWS.map((r) =>
            LATTICE_COLS.map((c) => {
              const x = originX + c * b1x + r * b2x;
              const y = originY + c * b1y + r * b2y;
              if (x < 40 || x > 1720 || y < 50 || y > 930) {
                return null;
              }
              const isOrigin = r === 0 && c === 0;
              const isTargetNeighbor = r === 1 && c === 1;
              return (
                <g key={`${r}-${c}`}>
                  <circle
                    cx={x}
                    cy={y}
                    r={isOrigin ? 10 : isTargetNeighbor && targetSpring > 0.2 ? 9 : 5.5}
                    fill={
                      isOrigin
                        ? TOKENS.colors.accent
                        : isTargetNeighbor && targetSpring > 0.2
                        ? TOKENS.colors.accentEmerald
                        : "rgba(168, 184, 206, 0.45)"
                    }
                  />
                </g>
              );
            })
          )}

          {/* Target point + nearest dot snap */}
          {targetSpring > 0.02 ? (
            <g opacity={targetSpring}>
              <line
                x1={originX + b1x + b2x + 36}
                y1={originY + b1y + b2y + 28}
                x2={originX + b1x + b2x}
                y2={originY + b1y + b2y}
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={2.5}
                strokeDasharray="6 6"
              />
              <circle
                cx={originX + b1x + b2x + 36}
                cy={originY + b1y + b2y + 28}
                r={18}
                fill={TONE_STYLES.amber.bg}
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={3}
              />
              <circle
                cx={originX + b1x + b2x + 36}
                cy={originY + b1y + b2y + 28}
                r={6}
                fill={TOKENS.colors.accentWarm}
              />
              <text
                x={originX + b1x + b2x + 64}
                y={originY + b1y + b2y + 34}
                fill={TOKENS.colors.accentWarm}
                fontFamily={TOKENS.fonts.mono}
                fontSize={20}
                fontWeight={800}
              >
                TARGET POINT
              </text>
            </g>
          ) : null}

          {/* Good Basis (short, nearly perpendicular cyan arrows) */}
          <SvgLink
            x1={originX}
            y1={originY}
            x2={originX + b1x}
            y2={originY + b1y}
            progress={goodProg}
            tone="cyan"
            strokeWidth={5}
            arrow
          />
          <SvgLink
            x1={originX}
            y1={originY}
            x2={originX + b2x}
            y2={originY + b2y}
            progress={goodProg}
            tone="cyan"
            strokeWidth={5}
            arrow
          />
          {goodProg > 0.5 ? (
            <g opacity={goodProg}>
              <text
                x={originX + b1x + 12}
                y={originY + b1y + 26}
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={800}
              >
                b₁
              </text>
              <text
                x={originX + b2x - 36}
                y={originY + b2y}
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={800}
              >
                b₂
              </text>
              <rect
                x={80}
                y={740}
                width={420}
                height={130}
                rx={20}
                fill="rgba(19, 27, 46, 0.9)"
                stroke={TONE_STYLES.cyan.border}
                strokeWidth={2}
              />
              <text x={112} y={788} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                GOOD BASIS (PRIVATE KEY)
              </text>
              <text x={112} y={828} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                Short, nearly perpendicular steps
              </text>
            </g>
          ) : null}

          {/* Bad Basis (long, sharply slanted rose arrows spanning same lattice!) */}
          <SvgLink
            x1={originX}
            y1={originY}
            x2={originX + B1x}
            y2={originY + B1y}
            progress={badProg}
            tone="rose"
            strokeWidth={5}
            arrow
          />
          <SvgLink
            x1={originX}
            y1={originY}
            x2={originX + B2x}
            y2={originY + B2y}
            progress={badProg}
            tone="rose"
            strokeWidth={5}
            arrow
          />
          {badProg > 0.5 ? (
            <g opacity={badProg}>
              <text
                x={originX + B1x + 16}
                y={originY + B1y}
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={24}
                fontWeight={800}
              >
                B₁
              </text>
              <text
                x={originX + B2x + 16}
                y={originY + B2y + 20}
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={24}
                fontWeight={800}
              >
                B₂
              </text>
              <rect
                x={1160}
                y={740}
                width={520}
                height={130}
                rx={20}
                fill="rgba(19, 27, 46, 0.9)"
                stroke={TONE_STYLES.rose.border}
                strokeWidth={2}
              />
              <text x={1192} y={788} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                BAD BASIS (PUBLIC KEY)
              </text>
              <text x={1192} y={828} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                Long, twisted vectors — exact same grid!
              </text>
            </g>
          ) : null}

          {/* Top-right dimension readout */}
          <g transform="translate(1330, 56)">
            <rect
              x={0}
              y={0}
              width={350}
              height={96}
              rx={20}
              fill="rgba(19, 27, 46, 0.9)"
              stroke={dimProg > 0.2 ? TOKENS.colors.accentWarm : TOKENS.colors.border}
              strokeWidth={2}
            />
            <text
              x={28}
              y={38}
              fill={TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
              fontWeight={700}
            >
              LATTICE DIMENSIONS
            </text>
            <text
              x={28}
              y={78}
              fill={dimProg > 0.2 ? TOKENS.colors.accentWarm : TOKENS.colors.accent}
              fontFamily={TOKENS.fonts.mono}
              fontSize={38}
              fontWeight={800}
            >
              {`${dimValue}D SPACE`}
            </text>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 6 (P6): SVP & Learning With Errors (Noisy Linear Equations) */}
      <SceneBeat window={win6}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Left Side: Clean Linear System A·s = b */}
          <g transform="translate(60, 80)">
            <text
              x={0}
              y={32}
              fill={TOKENS.colors.accent}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
              letterSpacing="0.08em"
            >
              WITHOUT NOISE (EASY ALGEBRA)
            </text>
            <text
              x={0}
              y={88}
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={44}
              fontWeight={800}
            >
              A · s = b
            </text>

            {/* 4 crisp linear equations */}
            {LWE_EQS.map((row, idx) => (
              <g key={row.eq} transform={`translate(0, ${145 + idx * 78})`}>
                <rect
                  x={0}
                  y={0}
                  width={680}
                  height={58}
                  rx={12}
                  fill="rgba(56, 189, 248, 0.07)"
                  stroke={TONE_STYLES.cyan.border}
                  strokeWidth={1.5}
                />
                <text
                  x={28}
                  y={38}
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={26}
                  fontWeight={600}
                >
                  {`${row.eq}   ${row.clean}`}
                </text>
              </g>
            ))}

            {/* Gaussian elimination badge */}
            <g transform="translate(0, 500)">
              <rect
                x={0}
                y={0}
                width={680}
                height={116}
                rx={20}
                fill={TONE_STYLES.emerald.bg}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={2}
              />
              <text x={32} y={48} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                ✓ GAUSSIAN ELIMINATION → EXACT s
              </text>
              <text x={32} y={86} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={20}>
                {snapProg > 0.3
                  ? "With private good basis: snaps in microseconds"
                  : "Trivial O(n³) row reduction"}
              </text>
            </g>
          </g>

          {/* Center divider */}
          <line x1={840} y1={90} x2={840} y2={840} stroke="rgba(255,255,255,0.12)" strokeWidth={2} />

          {/* Right Side: Learning With Errors A·s + e = b' */}
          <g transform="translate(910, 80)" opacity={0.28 + lweReveal * 0.72}>
            <text
              x={0}
              y={32}
              fill={TOKENS.colors.accentWarm}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
              letterSpacing="0.08em"
            >
              LEARNING WITH ERRORS (LWE)
            </text>
            <text
              x={0}
              y={88}
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={44}
              fontWeight={800}
            >
              A · s
            </text>
            <text
              x={152}
              y={88}
              fill={TOKENS.colors.accentWarm}
              fontFamily={TOKENS.fonts.mono}
              fontSize={44}
              fontWeight={800}
              opacity={0.25 + noiseProg * 0.75}
            >
              + e
            </text>
            <text
              x={262}
              y={88}
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={44}
              fontWeight={800}
            >
              = b&apos;
            </text>

            {LWE_EQS.map((row, idx) => {
              const jitterX =
                scatterProg > 0.1
                  ? Math.sin(frame * 0.28 + idx * 1.9) * 6 * scatterProg
                  : 0;
              return (
                <g key={row.eq} transform={`translate(${jitterX}, ${145 + idx * 78})`}>
                  <rect
                    x={0}
                    y={0}
                    width={760}
                    height={58}
                    rx={12}
                    fill={noiseProg > 0.3 ? "rgba(245, 158, 11, 0.08)" : "rgba(255,255,255,0.04)"}
                    stroke={noiseProg > 0.3 ? TONE_STYLES.amber.border : TOKENS.colors.border}
                    strokeWidth={1.6}
                  />
                  <text
                    x={28}
                    y={38}
                    fill={TOKENS.colors.textPrimary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={25}
                    fontWeight={600}
                  >
                    {row.eq}
                  </text>
                  {/* Glowing tiny error injection pill */}
                  <g opacity={noiseProg}>
                    <rect
                      x={418}
                      y={10}
                      width={92}
                      height={38}
                      rx={10}
                      fill={TONE_STYLES.amber.bg}
                      stroke={TOKENS.colors.accentWarm}
                      strokeWidth={1.8}
                    />
                    <text
                      x={464}
                      y={36}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentWarm}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={23}
                      fontWeight={800}
                    >
                      {row.noise}
                    </text>
                  </g>
                  <text
                    x={548}
                    y={38}
                    fill={noiseProg > 0.3 ? TOKENS.colors.accentWarm : TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={26}
                    fontWeight={800}
                  >
                    {noiseProg > 0.3 ? row.noisy : row.clean}
                  </text>
                </g>
              );
            })}

            {/* Row reduction explodes -> Fortress seal */}
            <g transform="translate(0, 500)">
              <rect
                x={0}
                y={0}
                width={760}
                height={116}
                rx={20}
                fill={
                  fortressSpring > 0.2
                    ? TONE_STYLES.emerald.bg
                    : scatterProg > 0.2
                    ? TONE_STYLES.rose.bg
                    : "rgba(255,255,255,0.03)"
                }
                stroke={
                  fortressSpring > 0.2
                    ? TOKENS.colors.accentEmerald
                    : scatterProg > 0.2
                    ? TOKENS.colors.accentRose
                    : TOKENS.colors.border
                }
                strokeWidth={2.5}
              />
              <text
                x={32}
                y={48}
                fill={
                  fortressSpring > 0.2
                    ? TOKENS.colors.accentEmerald
                    : scatterProg > 0.2
                    ? TOKENS.colors.accentRose
                    : TOKENS.colors.textMuted
                }
                fontFamily={TOKENS.fonts.mono}
                fontSize={24}
                fontWeight={800}
              >
                {fortressSpring > 0.2
                  ? "🛡 MODULE-LWE CRYPTOGRAPHIC FORTRESS"
                  : "✕ ROW REDUCTION EXPLODES — NOISE COMPOUNDS"}
              </text>
              <text x={32} y={86} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={20}>
                Tiny random errors compound exponentially across every elimination step
              </text>
            </g>
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 7 (P7): ML-KEM (Kyber · FIPS 203) Protocol Flow */}
      <SceneBeat window={win7}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          {/* Top Standard Pill */}
          <rect x={60} y={34} width={420} height={46} rx={23} fill={TONE_STYLES.cyan.bg} stroke={TONE_STYLES.cyan.border} strokeWidth={1.8} />
          <text x={270} y={64} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
            ML-KEM (KYBER) · FIPS 203
          </text>

          {/* Left Column: ALICE */}
          <g transform="translate(60, 124)">
            <rect x={0} y={0} width={480} height={540} rx={26} fill={TOKENS.colors.surface} stroke={TONE_STYLES.cyan.border} strokeWidth={2} />
            <text x={36} y={56} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={36} fontWeight={700}>
              Alice
            </text>
            <text x={36} y={92} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
              HOLDS SECRET VECTOR s
            </text>

            {/* Step 1: Build Public Key */}
            <rect x={30} y={124} width={420} height={110} rx={16} fill={TOKENS.colors.surfaceMuted} stroke={pkDraw > 0.2 ? TOKENS.colors.accent : TOKENS.colors.border} strokeWidth={1.8} />
            <text x={52} y={162} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
              1. PUBLIC KEY
            </text>
            <text x={52} y={204} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
              t = A · s + e
            </text>

            {/* Step 3: Decapsulate & Cancel */}
            <g opacity={0.25 + cancelProg * 0.75}>
              <rect x={30} y={266} width={420} height={238} rx={16} fill={TOKENS.colors.surfaceMuted} stroke={roundProg > 0.2 ? TOKENS.colors.accentEmerald : TONE_STYLES.amber.border} strokeWidth={2} />
              <text x={52} y={302} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                3. DECAPSULATE (v − s · u)
              </text>
              <text x={52} y={348} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={22}>
                (A·s·r − s·A·r) + m + fuzz
              </text>
              {/* Strikethrough cancellation line across (A·s·r - s·A·r) */}
              <line
                x1={50}
                y1={340}
                x2={50 + 220 * cancelProg}
                y2={340}
                stroke={TOKENS.colors.accentRose}
                strokeWidth={4}
              />
              <text x={52} y={396} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                = m + tiny noise
              </text>
              <text
                x={52}
                y={458}
                fill={TOKENS.colors.accentEmerald}
                fontFamily={TOKENS.fonts.mono}
                fontSize={28}
                fontWeight={800}
                opacity={roundProg}
              >
                ROUND → EXACT KEY ✓
              </text>
            </g>
          </g>

          {/* Right Column: BOB */}
          <g transform="translate(1220, 124)">
            <rect x={0} y={0} width={480} height={540} rx={26} fill={TOKENS.colors.surface} stroke={TONE_STYLES.amber.border} strokeWidth={2} />
            <text x={36} y={56} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={36} fontWeight={700}>
              Bob
            </text>
            <text x={36} y={92} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
              ENCAPSULATES SHARED SECRET m
            </text>

            {/* Step 2: Wrap m in noise */}
            <g opacity={0.3 + ctDraw * 0.7}>
              <rect x={30} y={160} width={420} height={240} rx={16} fill={TOKENS.colors.surfaceMuted} stroke={TONE_STYLES.amber.border} strokeWidth={2} />
              <text x={52} y={198} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                2. WRAP WITH SMALL SECRET r
              </text>
              <text x={52} y={248} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={700}>
                u = Aᵀ · r + e₁
              </text>
              <text x={52} y={298} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={700}>
                v = t · r + e₂ + m
              </text>
              <text x={52} y={358} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
                Ciphertext (u, v) → 1,088 B
              </text>
            </g>
          </g>

          {/* Center Channel Arrows */}
          <SvgLink x1={550} y1={285} x2={1208} y2={285} progress={pkDraw} tone="cyan" strokeWidth={4} arrow />
          {pkDraw > 0.3 ? (
            <>
              <text x={880} y={258} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                Public Key (A, t) · 1,184 B
              </text>
              <SvgPacket x1={560} y1={285} x2={1196} y2={285} progress={pkPkt} tone="cyan" radius={10} />
            </>
          ) : null}

          <SvgLink x1={1208} y1={450} x2={550} y2={450} progress={ctDraw} tone="amber" strokeWidth={4} arrow />
          {ctDraw > 0.3 ? (
            <>
              <text x={880} y={422} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                Noisy Ciphertext (u, v)
              </text>
              <SvgPacket x1={1196} y1={450} x2={560} y2={450} progress={ctPkt} tone="amber" radius={10} />
            </>
          ) : null}

          {/* Bottom Open-Canvas Rounding Visualizer: Noisy bits snapping to crisp 0/1 */}
          <g transform="translate(180, 730)" opacity={0.25 + roundProg * 0.75}>
            <text x={700} y={24} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
              NOISE ROUNDING THRESHOLD — TINY FUZZ SNAPS CLEANLY TO EXACT SHARED KEY BITS
            </text>
            <line x1={0} y1={115} x2={1400} y2={115} stroke="rgba(255,255,255,0.2)" strokeWidth={2} strokeDasharray="8 8" />
            {[1, 0, 1, 1, 0, 1, 0, 0].map((bit, idx) => {
              const bx = 95 + idx * 170;
              const rawY = bit === 1 ? 66 + (idx % 2 === 0 ? 12 : -8) : 158 + (idx % 2 === 0 ? -12 : 9);
              const snapY = bit === 1 ? 60 : 168;
              const cy = interpolate(roundProg, [0, 1], [rawY, snapY]);
              return (
                <g key={idx}>
                  <circle cx={bx} cy={cy} r={22} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
                  <text x={bx} y={cy + 8} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                    {bit}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 8 (P8): ML-DSA (Dilithium · FIPS 204) Rejection Sampling */}
      <SceneBeat window={win8}>
        <svg viewBox="0 0 1760 972" width="100%" height="100%" style={{ display: "block" }}>
          <rect x={60} y={36} width={480} height={46} rx={23} fill={TONE_STYLES.cyan.bg} stroke={TONE_STYLES.cyan.border} strokeWidth={1.8} />
          <text x={300} y={66} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
            ML-DSA (DILITHIUM) · FIPS 204
          </text>

          {/* Left explanation formula column */}
          <g transform="translate(60, 170)">
            <text x={0} y={40} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={44} fontWeight={700}>
              Fiat-Shamir
            </text>
            <text x={0} y={92} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.display} fontSize={44} fontWeight={700}>
              with Aborts
            </text>

            <text x={0} y={170} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={28} fontWeight={700}>
              z = y + c · s
            </text>
            <text x={0} y={214} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={19}>
              y = fresh random mask
            </text>
            <text x={0} y={248} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={19}>
              s = short secret key
            </text>

            {/* Leak trap callout */}
            <g transform="translate(0, 310)" opacity={0.25 + leakAlpha * 0.75}>
              <rect x={0} y={0} width={510} height={138} rx={20} fill={TONE_STYLES.rose.bg} stroke={TONE_STYLES.rose.border} strokeWidth={2} />
              <text x={28} y={44} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                THE SECRET LEAK TRAP
              </text>
              <text x={28} y={82} fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.sans} fontSize={21}>
                Edge vectors lean toward secret s.
              </text>
              <text x={28} y={114} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={20}>
                Discard edge hits so output looks uniform!
              </text>
            </g>
          </g>

          {/* Right Hero Centered-Box Geometry Diagram */}
          <g transform="translate(760, 100)">
            {/* Outer danger-margin box */}
            <rect
              x={0}
              y={0}
              width={780}
              height={740}
              rx={28}
              fill="rgba(251, 113, 133, 0.05)"
              stroke={TONE_STYLES.rose.border}
              strokeWidth={2.5}
              strokeDasharray="12 8"
            />
            <text x={390} y={46} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
              OUTER EDGE ZONE (LEAKS SECRET DIRECTION → ABORT)
            </text>

            {/* Inner Safe Centered Box */}
            <rect
              x={130}
              y={110}
              width={520}
              height={520}
              rx={22}
              fill="rgba(56, 189, 248, 0.07)"
              stroke={TOKENS.colors.accent}
              strokeWidth={3}
            />
            <text x={390} y={156} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              SAFE CENTERED BOX
            </text>

            {/* Origin axes */}
            <line x1={390} y1={180} x2={390} y2={600} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
            <line x1={160} y1={370} x2={620} y2={370} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
            <circle cx={390} cy={370} r={8} fill={TOKENS.colors.textPrimary} />

            {/* Attempt 1: Drifts outside safe box into rose margin -> ABORT */}
            <SvgLink
              x1={390}
              y1={370}
              x2={705}
              y2={195}
              progress={attempt1Prog}
              tone="rose"
              strokeWidth={5}
              arrow
            />
            {abortHit > 0.05 ? (
              <g opacity={abortHit} transform="translate(550, 96)">
                <rect x={0} y={0} width={215} height={68} rx={14} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
                <text x={108} y={32} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                  ✕ ATTEMPT 1
                </text>
                <text x={108} y={55} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={15}>
                  ABORT &amp; RETRY
                </text>
              </g>
            ) : null}

            {/* Attempt 2: Lands cleanly inside centered safe box -> PUBLISH */}
            <SvgLink
              x1={390}
              y1={370}
              x2={530}
              y2={455}
              progress={attempt2Prog}
              tone="emerald"
              strokeWidth={5.5}
              arrow
            />
            {publishSpring > 0.05 ? (
              <g opacity={publishSpring} transform="translate(360, 486)">
                <rect x={0} y={0} width={264} height={82} rx={16} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
                <text x={132} y={36} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                  ✓ ATTEMPT 2 (z₂)
                </text>
                <text x={132} y={64} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                  PUBLISH SIGNATURE
                </text>
              </g>
            ) : null}
          </g>
        </svg>
      </SceneBeat>

      {/* BEAT 9 (P9): Lattice Balance & FN-DSA / Falcon (Spacious Comparison, Single-Line Title) */}
      <SceneBeat window={win9}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <SectionTitle title="Why Lattices Lead — And Why We Need Backups" tone="cyan" />

          <div style={{ position: "relative", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: 38 }}>
            {/* NTT Fast Path indicator */}
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Pill tone="cyan" size="md">
                NUMBER THEORETIC TRANSFORM (NTT)
              </Pill>
              <div
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${25 + nttPulse * 75}%`,
                    height: "100%",
                    backgroundColor: TOKENS.colors.accent,
                    boxShadow: `0 0 18px ${TOKENS.colors.accentGlow}`,
                  }}
                />
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accent }}>
                CPU FAST PATH
              </span>
            </div>

            {/* 3 open horizontal comparison bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: 28, paddingRight: 360 }}>
              {LATTICE_SPECS.map((spec, idx) => {
                const t = TONE_STYLES[spec.tone];
                const highlight = idx === 2 ? falconSpring : 1;
                const s = springAt(frame, fps, stagger(r9.start + 6, idx, 6));
                return (
                  <div key={spec.name} style={{ opacity: 0.35 + s * 0.65 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                          {spec.name}
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                          {spec.aka}
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        {idx === 2 && delicateSpring > 0.1 ? (
                          <span style={{ opacity: delicateSpring }}>
                            <Pill tone="amber" size="sm">
                              DELICATE FP SAMPLING
                            </Pill>
                          </span>
                        ) : null}
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, color: t.main }}>
                          {spec.sizeLabel}
                        </span>
                      </div>
                    </div>
                    <div
                      style={{
                        height: 36,
                        width: "100%",
                        borderRadius: 18,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        border: `1.5px solid ${idx === 2 && highlight > 0.3 ? t.border : TOKENS.colors.border}`,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${spec.pct * (0.4 + 0.6 * (idx === 2 ? Math.max(0.4, highlight) : s))}%`,
                          height: "100%",
                          borderRadius: 18,
                          backgroundColor: t.bg,
                          borderRight: `4px solid ${t.main}`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right-side SVG bracket grouping all 3 under ONE LATTICE BASKET */}
            <svg
              viewBox="0 0 340 460"
              width={340}
              height={460}
              style={{ position: "absolute", right: 0, top: 90, overflow: "visible" }}
            >
              <path
                d="M 10 10 C 48 10 52 30 52 70 L 52 195 C 52 220 74 230 92 230 C 74 230 52 240 52 265 L 52 390 C 52 430 48 450 10 450"
                fill="none"
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={4}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - basketProg}
              />
              <g opacity={basketProg}>
                <text x={112} y={204} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                  ONE LATTICE
                </text>
                <text x={112} y={236} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                  BASKET!
                </text>
                <text
                  x={112}
                  y={300}
                  fill={TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.handwritten}
                  fontSize={34}
                  fontWeight={700}
                >
                  What if lattices
                </text>
                <text
                  x={112}
                  y={338}
                  fill={TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.handwritten}
                  fontSize={34}
                  fontWeight={700}
                >
                  ever stumble?
                </text>
              </g>
            </svg>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
