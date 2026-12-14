import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgLink } from "../../ui/diagrams";
import { EquationBlock, texTone } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const hashCell = (x: number, y: number, s: number): number => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 53.3) * 43758.5453;
  return n - Math.floor(n);
};

const MiniNoiseTile: React.FC<{
  size: number;
  noise: number;
  seed: number;
  accent: string;
}> = ({ size, noise, seed, accent }) => {
  const cells = 10;
  const cw = size / cells;
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      style={{
        borderRadius: 16,
        border: `2px solid ${accent}`,
        backgroundColor: "#0B1325",
        display: "block",
      }}
    >
      <g opacity={1 - noise * 0.92}>
        <rect width={size} height={size} fill="#163558" />
        <circle cx={size * 0.7} cy={size * 0.3} r={size * 0.14} fill="#F59E0B" />
        <path
          d={`M 0 ${size * 0.82} L ${size * 0.34} ${size * 0.44} L ${size * 0.62} ${size * 0.72} L ${size * 0.85} ${size * 0.52} L ${size} ${size * 0.74} L ${size} ${size} L 0 ${size} Z`}
          fill="#0E1E38"
        />
      </g>
      {noise > 0.02
        ? Array.from({ length: cells }).map((_, r) =>
            Array.from({ length: cells }).map((__, c) => {
              const v = hashCell(c, r, seed);
              const col = v > 0.72 ? "#38BDF8" : v > 0.45 ? "#E2E8F0" : "#1E293B";
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * cw}
                  y={r * cw}
                  width={cw + 0.5}
                  height={cw + 0.5}
                  fill={col}
                  opacity={noise * (0.35 + v * 0.65)}
                />
              );
            })
          )
        : null}
    </svg>
  );
};

export const ForwardAndReverseChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P4
  const c2 = clips[1]; // P5
  const c3 = clips[2]; // P6

  const b1 = clipRange(c1, chapter.startFrame, 0, 946);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 888);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, chapter.durationInFrames - b2.end);

  // Beat 1 (P4) cues
  const photoCue = cueFrame(c1, "photo", 95, chapter.startFrame);
  const scheduledCue = cueFrame(c1, "scheduled", 281, chapter.startFrame);
  const trickCue = cueFrame(c1, "trick", 558, chapter.startFrame);
  const formulaCue = cueFrame(c1, "formula", 715, chapter.startFrame);
  const pairsCue = cueFrame(c1, "pairs", 893, chapter.startFrame);

  // Beat 2 (P5) cues
  const timestepCue = cueFrame(c2, "timestep", 193, chapter.startFrame);
  const directlyCue = cueFrame(c2, "directly", 472, chapter.startFrame);
  const subtractingCue = cueFrame(c2, "Subtracting", 610, chapter.startFrame);
  const actualCue = cueFrame(c2, "actual", 757, chapter.startFrame);
  const squaredCue = cueFrame(c2, "squared", 819, chapter.startFrame);

  // Beat 3 (P6) cues
  const startNoiseCue = cueFrame(c3, "Start", 110, chapter.startFrame);
  const fractionCue = cueFrame(c3, "fraction", 298, chapter.startFrame);
  const compassCue = cueFrame(c3, "compass", 418, chapter.startFrame);
  const valleysCue = cueFrame(c3, "valleys", 568, chapter.startFrame);
  const peaksCue = cueFrame(c3, "peaks", 640, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end);
  const win2 = sceneWindow(frame, b2.start, b2.end);
  const win3 = sceneWindow(frame, b3.start, b3.end, { keepAtEnd: true });

  // Beat 1 animation states
  const stageReveal = progressBetween(frame, photoCue, scheduledCue + 30);
  const bypassDraw = progressBetween(frame, trickCue, trickCue + 34);
  const sFormula = springAt(frame, fps, formulaCue);
  const sPairs = springAt(frame, fps, pairsCue);

  // Beat 2 animation states
  const sTimestep = springAt(frame, fps, timestepCue);
  const sDirectly = springAt(frame, fps, directlyCue);
  const sSub = springAt(frame, fps, subtractingCue);
  const sActual = springAt(frame, fps, actualCue);
  const sSquared = springAt(frame, fps, squaredCue);

  // Beat 3 vector field particle climbing uphill from outer valley -> mountain peak
  const sStartDot = springAt(frame, fps, startNoiseCue);
  const climbT = progressBetween(frame, fractionCue, peaksCue + 18);
  const sCompass = springAt(frame, fps, compassCue);
  const sValleys = springAt(frame, fps, valleysCue);
  const sPeaks = springAt(frame, fps, peaksCue);

  // Curved path points in 1600×760 contour space: starts in dark valley (260, 560) -> climbs to peak (1120, 290)
  const px =
    260 +
    climbT * 860 +
    Math.sin(climbT * Math.PI * 2.5) * 42 * (1 - climbT);
  const py =
    560 -
    climbT * 270 -
    Math.sin(climbT * Math.PI) * 58;

  const forwardTex = String.raw`x_t \;=\; ${texTone("emerald", String.raw`\sqrt{\bar{\alpha}_t}`)}\,${texTone("cyan", "x_0")} \;+\; ${texTone("emerald", String.raw`\sqrt{1 - \bar{\alpha}_t}`)}\,${texTone("amber", String.raw`\epsilon`)}`;
  const lossTex = String.raw`\mathcal{L}_{\text{simple}} \;=\; \mathbb{E}_{t, x_0, \epsilon}\!\left[\;\left\|\;${texTone("amber", String.raw`\epsilon`)} \;-\; ${texTone("cyan", String.raw`\epsilon_\theta(x_t, t)`)}\;\right\|^2\;\right]`;

  return (
    <Stage chapterIndex="03" chapterTitle="Forward & Reverse Noise" tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="tick-digital" from={scheduledCue} volume={0.28} />
      <Sfx name="swish" from={trickCue} volume={0.3} />
      <Sfx name="pop-in" from={formulaCue} volume={0.28} />
      <Sfx name="chime-positive" from={pairsCue} durationInFrames={30} volume={0.24} />

      {/* Beat 2 SFX */}
      <Sfx name="pop-in" from={timestepCue} volume={0.26} />
      <Sfx name="click-subtle" from={directlyCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={actualCue} volume={0.28} />
      <Sfx name="success-ding" from={squaredCue} durationInFrames={32} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="data-blip" from={fractionCue} volume={0.28} />
      <Sfx name="marker-draw" from={compassCue} volume={0.26} />
      <Sfx name="click-subtle" from={valleysCue} volume={0.24} />
      <Sfx name="chime-positive" from={peaksCue} durationInFrames={38} volume={0.28} />

      {/* BEAT 1 (P4): Forward Noise Strip + Closed-Form Jump Equation */}
      <SceneBeat window={win1}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            transform: `translateY(${interpolate(sFormula, [0, 1], [110, 16])}px)`,
          }}
        >
          {/* Bypass Arching Arrow SVG above the 5-stage strip */}
          <div style={{ position: "relative", width: 1580, height: 420 }}>
            <svg
              width={1580}
              height={130}
              viewBox="0 0 1580 130"
              style={{ position: "absolute", top: 0, left: 0 }}
            >
              {bypassDraw > 0.01 ? (
                <>
                  <path
                    d="M 110 120 Q 590 -18 1070 120"
                    fill="none"
                    stroke={TONE_STYLES.emerald.main}
                    strokeWidth={6}
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - bypassDraw}
                  />
                  {bypassDraw > 0.88 ? (
                    <polygon
                      points="1084,124 1058,108 1063,128"
                      fill={TONE_STYLES.emerald.main}
                    />
                  ) : null}
                  <text
                    x={590}
                    y={32}
                    textAnchor="middle"
                    fill={TONE_STYLES.emerald.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={22}
                    fontWeight={800}
                    opacity={bypassDraw}
                  >
                    CLOSED-FORM JUMP · 1 CALCULATION (NO 1,000-STEP LOOP)
                  </text>
                </>
              ) : null}
            </svg>

            {/* 5-stage horizontal corruption strip */}
            <div
              style={{
                position: "absolute",
                top: 132,
                left: 0,
                right: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              {[
                { id: "x₀", label: "t = 0 (Clean)", noise: 0.0, tone: "cyan" as const },
                { id: "x₂₅₀", label: "t = 250", noise: 0.28, tone: "cyan" as const },
                { id: "x₅₀₀", label: "t = 500", noise: 0.56, tone: "amber" as const },
                { id: "x_t", label: "t = 750", noise: 0.8, tone: "emerald" as const },
                { id: "x₁₀₀₀", label: "t = 1,000 (Static)", noise: 1.0, tone: "rose" as const },
              ].map((st, idx) => {
                const visibleP =
                  idx === 0
                    ? 1
                    : Math.max(0, Math.min(1, stageReveal * 4 - (idx - 1)));
                return (
                  <div
                    key={st.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                      opacity: visibleP,
                      transform: `translateY(${interpolate(visibleP, [0, 1], [16, 0])}px)`,
                    }}
                  >
                    <MiniNoiseTile
                      size={212}
                      noise={st.noise}
                      seed={idx * 17 + 3}
                      accent={TONE_STYLES[st.tone].main}
                    />
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 800,
                        color: TONE_STYLES[st.tone].main,
                      }}
                    >
                      {st.id}
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {st.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Color-coded KaTeX Closed-Form Equation */}
          {sFormula > 0.01 ? (
            <div style={{ marginTop: 28, display: "flex", flexDirection: "column", alignItems: "center", gap: 20 }}>
              <EquationBlock
                tex={forwardTex}
                size={54}
                tone="emerald"
                framed
                glow={sPairs > 0.2}
                startFrame={formulaCue}
                caption="Signal (cyan) + Random Gaussian Noise (amber) mixed in one shot via schedule ᾱ_t"
              />
              {sPairs > 0.01 ? (
                <div
                  style={{
                    opacity: sPairs,
                    transform: `translateY(${interpolate(sPairs, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <Pill tone="emerald" size="md">
                    Endless (x_t, ε) Training Pairs On Demand
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 2 (P5): Predicting Noise Instead of Pixels + KaTeX MSE Loss */}
      <SceneBeat window={win2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            transform: `translateY(${interpolate(sActual, [0, 1], [90, 12])}px)`,
          }}
        >
          {/* Main left-to-right training network canvas (1620×440 locked coordinates) */}
          <div style={{ position: "relative", width: 1620, height: 440 }}>
            <svg
              width={1620}
              height={440}
              viewBox="0 0 1620 440"
              style={{ position: "absolute", inset: 0 }}
            >
              {/* Input x_t -> Network */}
              <SvgLink x1={248} y1={196} x2={492} y2={196} tone="cyan" arrow strokeWidth={4} />
              {/* Timestep t -> Network */}
              {sTimestep > 0.05 ? (
                <SvgLink
                  x1={630}
                  y1={74}
                  x2={630}
                  y2={122}
                  progress={sTimestep}
                  tone="amber"
                  arrow
                  strokeWidth={3.5}
                />
              ) : null}
              {/* Network -> Crossed-out "Predict x_0" upper branch */}
              {sDirectly > 0.05 ? (
                <SvgLink
                  x1={768}
                  y1={164}
                  x2={980}
                  y2={94}
                  progress={sDirectly}
                  tone="rose"
                  dashed
                  strokeWidth={3}
                  opacity={0.75}
                />
              ) : null}
              {/* Network -> Main "Predict Noise ε_θ" lower/straight branch */}
              <SvgLink
                x1={768}
                y1={212}
                x2={980}
                y2={252}
                progress={1}
                tone={sDirectly > 0.2 ? "emerald" : "cyan"}
                arrow
                strokeWidth={4.5}
              />
              {/* Predicted noise & True noise -> MSE Diff */}
              {sActual > 0.05 ? (
                <>
                  <SvgLink x1={1220} y1={252} x2={1354} y2={252} progress={sActual} tone="cyan" arrow strokeWidth={3.5} />
                  <SvgLink x1={1470} y1={134} x2={1470} y2={196} progress={sActual} tone="amber" arrow strokeWidth={3.5} />
                </>
              ) : null}
              {/* Backprop feedback loop returning from MSE to Network */}
              {sSquared > 0.05 ? (
                <path
                  d="M 1470 308 L 1470 402 L 630 402 L 630 280"
                  fill="none"
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={4}
                  strokeDasharray="10 8"
                  pathLength={1}
                  strokeDashoffset={1 - sSquared}
                />
              ) : null}
            </svg>

            {/* Input Tile: Noisy x_t */}
            <div
              style={{
                position: "absolute",
                left: 36,
                top: 84,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <MiniNoiseTile size={204} noise={0.68} seed={41} accent={TONE_STYLES.cyan.main} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TONE_STYLES.cyan.main }}>
                Noisy Input x_t
              </span>
            </div>

            {/* Timestep badge */}
            {sTimestep > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 534,
                  top: 16,
                  width: 192,
                  textAlign: "center",
                  opacity: sTimestep,
                  transform: `translateY(${interpolate(sTimestep, [0, 1], [-16, 0])}px)`,
                }}
              >
                <Pill tone="amber" size="md">
                  Timestep t = 620
                </Pill>
              </div>
            ) : null}

            {/* Neural Network Node */}
            <div
              style={{
                position: "absolute",
                left: 496,
                top: 126,
                width: 272,
                height: 148,
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `2.5px solid ${TONE_STYLES.cyan.main}`,
                boxShadow: `0 0 36px ${TONE_STYLES.cyan.glow}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TONE_STYLES.cyan.main, fontWeight: 700 }}>
                DENOISER
              </span>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                Network ε_θ
              </span>
            </div>

            {/* Crossed-out "Predict Clean Image x_0" branch */}
            {sDirectly > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 988,
                  top: 52,
                  width: 256,
                  height: 76,
                  borderRadius: 16,
                  backgroundColor: "rgba(251, 113, 133, 0.1)",
                  border: `1.5px dashed ${TONE_STYLES.rose.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: TONE_STYLES.rose.main,
                  textDecoration: "line-through",
                  opacity: sDirectly * 0.85,
                }}
              >
                ✕ Predict Image x₀
              </div>
            ) : null}

            {/* Highlighted "Predict Noise ε_θ" output */}
            <div
              style={{
                position: "absolute",
                left: 988,
                top: 174,
                width: 230,
                height: 154,
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surface,
                border: `2.5px solid ${sDirectly > 0.2 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
                boxShadow: sDirectly > 0.2 ? `0 0 32px ${TONE_STYLES.emerald.glow}` : "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TONE_STYLES.emerald.main }}>
                PREDICTED NOISE
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800, color: TONE_STYLES.cyan.main }}>
                ε_θ(x_t, t)
              </span>
              {sSub > 0.01 ? (
                <span style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 24, color: TONE_STYLES.emerald.main, opacity: sSub }}>
                  Cleaner to learn!
                </span>
              ) : null}
            </div>

            {/* Ground-truth Actual Noise ε */}
            {sActual > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 1360,
                  top: 32,
                  width: 220,
                  height: 100,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.main}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: sActual,
                  transform: `translateY(${interpolate(sActual, [0, 1], [-14, 0])}px)`,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TONE_STYLES.amber.main, fontWeight: 700 }}>
                  ACTUAL NOISE
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 800, color: TONE_STYLES.amber.main }}>
                  ε
                </span>
              </div>
            ) : null}

            {/* MSE Loss Box */}
            {sActual > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 1360,
                  top: 202,
                  width: 220,
                  height: 104,
                  borderRadius: 18,
                  backgroundColor: sSquared > 0.2 ? TONE_STYLES.emerald.bg : TOKENS.colors.surface,
                  border: `2.5px solid ${sSquared > 0.2 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: sActual,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, fontWeight: 700 }}>
                  SQUARED ERROR
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800, color: TONE_STYLES.emerald.main }}>
                  MSE Loss
                </span>
              </div>
            ) : null}
          </div>

          {/* KaTeX Simplified DDPM Loss Equation */}
          {sActual > 0.01 ? (
            <div style={{ marginTop: 18 }}>
              <EquationBlock
                tex={lossTex}
                size={48}
                tone="emerald"
                framed
                glow={sSquared > 0.2}
                startFrame={actualCue}
                caption="Ho et al. (DDPM, 2020) — Update network weights with simple Mean Squared Error"
              />
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 3 (P6): Climbing the Probability Landscape (2D Vector Field) */}
      <SceneBeat window={win3}>
        <div
          style={{
            position: "relative",
            width: 1640,
            height: 820,
            margin: "0 auto",
          }}
        >
          <svg width={1640} height={820} viewBox="0 0 1640 820">
            <defs>
              <radialGradient id="peakGlow1" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor={TONE_STYLES.emerald.main} stopOpacity="0.34" />
                <stop offset="65%" stopColor={TONE_STYLES.cyan.main} stopOpacity="0.1" />
                <stop offset="100%" stopColor="#0F172A" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Primary Data Probability Peak Contours */}
            <circle cx={1120} cy={290} r={340} fill="url(#peakGlow1)" />
            {[300, 235, 175, 118, 66].map((r, i) => (
              <circle
                key={r}
                cx={1120}
                cy={290}
                r={r}
                fill="none"
                stroke={i >= 3 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}
                strokeWidth={i === 4 ? 2.5 : 1.5}
                opacity={0.22 + i * 0.14}
              />
            ))}

            {/* Secondary smaller mode peak */}
            {[150, 100, 54].map((r, i) => (
              <circle
                key={`sec-${r}`}
                cx={520}
                cy={220}
                r={r}
                fill="none"
                stroke={TONE_STYLES.cyan.main}
                strokeWidth={1.3}
                opacity={0.14 + i * 0.08}
              />
            ))}

            {/* Vector field arrows pointing uphill toward peak (1120, 290) */}
            {Array.from({ length: 11 }).map((_, gx) =>
              Array.from({ length: 6 }).map((__, gy) => {
                const vx = 140 + gx * 138;
                const vy = 110 + gy * 124;
                const dx = 1120 - vx;
                const dy = 290 - vy;
                const dist = Math.hypot(dx, dy);
                if (dist < 65) return null;
                const ux = dx / dist;
                const uy = dy / dist;
                const len = Math.min(34, 16 + dist * 0.025);
                const nearDot = Math.hypot(vx - px, vy - py) < 220;
                const highlight = nearDot && sCompass > 0.2;
                return (
                  <g
                    key={`vf-${gx}-${gy}`}
                    opacity={highlight ? 0.95 : 0.32}
                  >
                    <line
                      x1={vx}
                      y1={vy}
                      x2={vx + ux * len}
                      y2={vy + uy * len}
                      stroke={highlight ? TONE_STYLES.amber.main : TONE_STYLES.cyan.main}
                      strokeWidth={highlight ? 3.2 : 1.8}
                      strokeLinecap="round"
                    />
                    <circle
                      cx={vx + ux * len}
                      cy={vy + uy * len}
                      r={highlight ? 3.8 : 2.2}
                      fill={highlight ? TONE_STYLES.amber.main : TONE_STYLES.cyan.main}
                    />
                  </g>
                );
              })
            )}

            {/* Dashed traveled uphill trajectory */}
            {climbT > 0.02 ? (
              <path
                d={`M 260 560 ${Array.from({ length: 24 })
                  .map((_, i) => {
                    const t = ((i + 1) / 24) * climbT;
                    const tx = 260 + t * 860 + Math.sin(t * Math.PI * 2.5) * 42 * (1 - t);
                    const ty = 560 - t * 270 - Math.sin(t * Math.PI) * 58;
                    return `L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
                  })
                  .join(" ")}`}
                fill="none"
                stroke={TONE_STYLES.cyan.main}
                strokeWidth={5}
                strokeLinecap="round"
              />
            ) : null}

            {/* Moving denoised sample particle + glowing local compass arrow */}
            {sStartDot > 0.01 ? (
              <g opacity={sStartDot}>
                {sCompass > 0.1 && climbT < 0.96 ? (
                  <line
                    x1={px}
                    y1={py}
                    x2={px + ((1120 - px) / Math.max(1, Math.hypot(1120 - px, 290 - py))) * 88}
                    y2={py + ((290 - py) / Math.max(1, Math.hypot(1120 - px, 290 - py))) * 88}
                    stroke={TONE_STYLES.amber.main}
                    strokeWidth={5}
                    strokeLinecap="round"
                  />
                ) : null}
                <circle cx={px} cy={py} r={24} fill={TONE_STYLES.cyan.glow} />
                <circle
                  cx={px}
                  cy={py}
                  r={12}
                  fill={TONE_STYLES.cyan.main}
                  stroke="#F8FAFC"
                  strokeWidth={3}
                />
              </g>
            ) : null}

            {/* Valley label */}
            <g opacity={Math.max(sStartDot, sValleys)}>
              <rect
                x={124}
                y={612}
                width={310}
                height={68}
                rx={16}
                fill="rgba(19,27,46,0.9)"
                stroke={sValleys > 0.2 ? TONE_STYLES.rose.main : TONE_STYLES.cyan.border}
                strokeWidth={2}
              />
              <text
                x={279}
                y={654}
                textAnchor="middle"
                fill={sValleys > 0.2 ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={20}
                fontWeight={800}
              >
                FLAT VALLEYS · NOISE
              </text>
            </g>

            {/* Score compass annotation */}
            {sCompass > 0.01 ? (
              <g opacity={sCompass}>
                <text
                  x={690}
                  y={520}
                  textAnchor="middle"
                  fill={TONE_STYLES.amber.main}
                  fontFamily={TOKENS.fonts.handwritten}
                  fontSize={40}
                  fontWeight={700}
                >
                  Score Vector ∇ log p(x) points uphill!
                </text>
              </g>
            ) : null}
          </svg>

          {/* Summit Crisp Result Badge on "peaks" */}
          {sPeaks > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1215,
                top: 158,
                opacity: sPeaks,
                transform: `scale(${interpolate(sPeaks, [0, 1], [0.85, 1])})`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                padding: 18,
                borderRadius: 22,
                backgroundColor: "rgba(19,27,46,0.94)",
                border: `2.5px solid ${TONE_STYLES.emerald.main}`,
                boxShadow: `0 0 42px ${TONE_STYLES.emerald.glow}`,
              }}
            >
              <MiniNoiseTile size={172} noise={0} seed={7} accent={TONE_STYLES.emerald.main} />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                }}
              >
                HIGH PEAKS · REAL IMAGE
              </span>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
