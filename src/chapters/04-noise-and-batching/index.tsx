import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { Arrow2D, ParamDot } from "../../ui/gdViz";
import { CheckRow, NodeBox } from "../../ui/diagrams";
import { Latex } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import {
  AnimatedNumber,
  Card,
  GaugeRing,
  Pill,
  SceneBeat,
} from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

// ---------- P6 geometry: valley contours + gradient arrows (SVG viewBox 1020×780) ----------
const ROT = (-24 * Math.PI) / 180;
const AXIS_U = { x: Math.cos(ROT), y: Math.sin(ROT) };
const AXIS_V = { x: -Math.sin(ROT), y: Math.cos(ROT) };
const PLOT_C = { x: 560, y: 430 };
const toWorld = (u: number, v: number): [number, number] => [
  PLOT_C.x + u * AXIS_U.x + v * AXIS_V.x,
  PLOT_C.y + u * AXIS_U.y + v * AXIS_V.y,
];
const CONTOUR_RINGS = [
  { scale: 1, sw: 3 },
  { scale: 0.8, sw: 2.6 },
  { scale: 0.6, sw: 2.2 },
  { scale: 0.4, sw: 1.9 },
  { scale: 0.2, sw: 1.8 },
];
const START_DOT = toWorld(-280, -150);
const TRUE_DIR = AXIS_V;
const TRUE_END = {
  x: START_DOT[0] + TRUE_DIR.x * 196,
  y: START_DOT[1] + TRUE_DIR.y * 196,
};
const GRAD_PERP = { x: -TRUE_DIR.y, y: TRUE_DIR.x };

// Slightly tilted stochastic arrow direction (+14°)
const STOCH_ANGLE = (14 * Math.PI) / 180;
const STOCH_DIR = {
  x: TRUE_DIR.x * Math.cos(STOCH_ANGLE) - TRUE_DIR.y * Math.sin(STOCH_ANGLE),
  y: TRUE_DIR.x * Math.sin(STOCH_ANGLE) + TRUE_DIR.y * Math.cos(STOCH_ANGLE),
};

// 14 deterministic candidate gradients fanning around the true gradient
const CLOUD_ANGLES = [-34, -27, -20, -14, -9, -4, 4, 9, 14, 20, 26, 31, 38, 45];
const CLOUD_ARROWS = CLOUD_ANGLES.map((deg, idx) => {
  const a = (deg * Math.PI) / 180;
  const dir = {
    x: TRUE_DIR.x * Math.cos(a) - TRUE_DIR.y * Math.sin(a),
    y: TRUE_DIR.x * Math.sin(a) + TRUE_DIR.y * Math.cos(a),
  };
  const len = 128 + ((idx * 37) % 78);
  return {
    x2: START_DOT[0] + dir.x * len,
    y2: START_DOT[1] + dir.y * len,
    tone: (idx % 3 === 0 ? "rose" : idx % 2 === 0 ? "amber" : "amber") as SemanticTone,
    delay: idx * 2,
  };
});

// Noisy 9-step walk from the start dot across the valley floor
const WALK_POINTS: Array<[number, number]> = Array.from({ length: 10 }, (_, i) => {
  const t = i / 9;
  const baseX = START_DOT[0] + (655 - START_DOT[0]) * t;
  const baseY = START_DOT[1] + (392 - START_DOT[1]) * t;
  const jitter = [0, 52, -48, 40, -34, 27, -20, 14, -8, 0][i];
  return [baseX + jitter * 0.52, baseY + jitter * 0.86];
});
const WALK_D = WALK_POINTS.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
).join(" ");
const pointOnPolyline = (points: Array<[number, number]>, t: number): [number, number] => {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (points.length - 1);
  const idx = Math.min(points.length - 2, Math.floor(scaled));
  const local = scaled - idx;
  const a = points[idx];
  const b = points[idx + 1];
  return [a[0] + (b[0] - a[0]) * local, a[1] + (b[1] - a[1]) * local];
};

// ---------- P7 geometry: noise vs batch size curve ----------
const NOISE_T = (x: number): number => (x - 80) / 390;
const NOISE_Y = (x: number): number => {
  const t = Math.max(0, Math.min(1, NOISE_T(x)));
  return 450 - (320 / Math.sqrt(1 + 8 * t));
};
const NOISE_CURVE = Array.from({ length: 64 }, (_, i) => {
  const x = 80 + (390 * i) / 63;
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${NOISE_Y(x).toFixed(1)}`;
}).join(" ");
const B_X = 127;
const B100_X = 384;
const B_Y = NOISE_Y(B_X);
const B100_Y = NOISE_Y(B100_X);
const SCALE_LINE_D = "M 96 292 L 446 72";

// dataset grid (10 × 4 = 40 tiles)
const GRID_COLS = 10;
const GRID_ROWS = 4;
const SLICE_COLS = [3, 4, 5, 6];

export const NoiseAndBatchingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipP6 = clips[0];
  const clipP7 = clips[1];
  const beatP6 = clipRange(clipP6, chapter.startFrame, 0, chapter.durationInFrames);
  const beatP7 = clipRange(clipP7, chapter.startFrame, 0, chapter.durationInFrames);

  // P6 cues
  const p6Window = sceneWindow(frame, beatP6.start, beatP6.end, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });
  const sampleFallback = Math.round(beatP6.duration * 0.15);
  const cueSample = cueFrame(clipP6, "sample", sampleFallback, chapter.startFrame, 0);
  const cueUnbiased = cueFrame(clipP6, "unbiased", Math.round(beatP6.duration * 0.38), chapter.startFrame);
  const cueCloud = cueFrame(clipP6, "cloud", Math.round(beatP6.duration * 0.58), chapter.startFrame);
  const cueSpread = cueFrame(clipP6, "spread", Math.round(beatP6.duration * 0.69), chapter.startFrame);
  const cueResult = cueFrame(clipP6, "result", Math.round(beatP6.duration * 0.9), chapter.startFrame);

  const sampleP = springAt(frame, fps, cueSample, { damping: 18, stiffness: 140 });
  const unbiasedP = springAt(frame, fps, cueUnbiased, { damping: 17, stiffness: 150 });
  const cloudP = springAt(frame, fps, cueCloud, { damping: 18, stiffness: 130 });
  const spreadP = springAt(frame, fps, cueSpread, { damping: 17, stiffness: 140 });
  const resultP = springAt(frame, fps, cueResult, { damping: 18, stiffness: 140 });

  const stochDraw = progressBetween(frame, cueSample + 8, cueSample + 46);
  const unbiasedDraw = progressBetween(frame, cueUnbiased + 4, cueUnbiased + 30);
  const walkProgress = progressBetween(frame, cueResult + 4, cueResult + 50);
  const [walkX, walkY] = pointOnPolyline(WALK_POINTS, walkProgress);

  // P7 cues
  const p7Window = sceneWindow(frame, beatP7.start, beatP7.end, { keepAtEnd: true });
  const cueDiminishing = cueFrame(clipP7, "diminishing", Math.round(beatP7.duration * 0.2), chapter.startFrame);
  const cueProportion = cueFrame(clipP7, "proportion", Math.round(beatP7.duration * 0.47), chapter.startFrame);
  const cueGradual = cueFrame(clipP7, "gradual", Math.round(beatP7.duration * 0.56), chapter.startFrame);
  const cueLandmark = cueFrame(clipP7, "landmark", Math.round(beatP7.duration * 0.65), chapter.startFrame);
  const cueMatched = cueFrame(clipP7, "matched", Math.round(beatP7.duration * 0.83), chapter.startFrame);

  const diminishingP = springAt(frame, fps, cueDiminishing, { damping: 17, stiffness: 150 });
  const diminishingClamped = Math.max(0, Math.min(1, diminishingP));
  const proportionP = springAt(frame, fps, cueProportion, { damping: 17, stiffness: 140 });
  const proportionClamped = Math.max(0, Math.min(1, proportionP));
  const gradualP = springAt(frame, fps, cueGradual, { damping: 17, stiffness: 150 });
  const landmarkP = springAt(frame, fps, cueLandmark, { damping: 16, stiffness: 130 });
  const matchedP = springAt(frame, fps, cueMatched, { damping: 16, stiffness: 150 });

  const scaleLineProgress = progressBetween(frame, cueProportion + 6, cueProportion + 46);
  const warmupRamp = progressBetween(frame, cueGradual + 6, cueGradual + 40);
  const gpuLit = Math.round(
    progressBetween(frame, cueLandmark + 12, cueLandmark + 76) * 256
  );

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      {/* P6 SFX */}
      <Sfx name="slide" from={cueSample} volume={0.22} durationInFrames={30} />
      <Sfx name="magnetic-snap" from={cueUnbiased} volume={0.24} />
      <Sfx name="data-blip" from={cueCloud} volume={0.24} />
      <Sfx name="click-subtle" from={cueSpread} volume={0.18} durationInFrames={18} />
      <Sfx name="click-subtle" from={cueResult} volume={0.18} durationInFrames={18} />

      {/* P7 SFX */}
      <Sfx name="slide" from={cueDiminishing} volume={0.22} durationInFrames={30} />
      <Sfx name="data-blip" from={cueProportion} volume={0.24} />
      <Sfx name="swish" from={cueGradual} volume={0.22} />
      <Sfx name="pop-in" from={cueLandmark} volume={0.26} />
      <Sfx name="success-ding" from={cueMatched} volume={0.22} durationInFrames={30} />

      {/* ================= PARAGRAPH 6: Minibatch noise & unbiased gradients ================= */}
      <SceneBeat window={p6Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* LEFT: contour valley + arrows */}
          <div style={{ position: "absolute", left: 6, top: 78, width: 1020, height: 780 }}>
            <svg viewBox="0 0 1020 780" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              {/* Valley axis + contours */}
              <line
                x1={PLOT_C.x - AXIS_U.x * 450}
                y1={PLOT_C.y - AXIS_U.y * 450}
                x2={PLOT_C.x + AXIS_U.x * 450}
                y2={PLOT_C.y + AXIS_U.y * 450}
                stroke="rgba(168, 184, 206, 0.28)"
                strokeWidth="2"
                strokeDasharray="9 9"
              />
              <g transform={`rotate(-24 ${PLOT_C.x} ${PLOT_C.y})`} fill="none">
                {CONTOUR_RINGS.map((ring, idx) => (
                  <ellipse
                    key={idx}
                    cx={PLOT_C.x}
                    cy={PLOT_C.y}
                    rx={430 * ring.scale}
                    ry={152 * ring.scale}
                    stroke={idx % 2 === 0 ? "rgba(56, 189, 248, 0.5)" : "rgba(245, 158, 11, 0.36)"}
                    strokeWidth={ring.sw}
                  />
                ))}
              </g>
              <circle cx={PLOT_C.x} cy={PLOT_C.y} r="7" fill={TOKENS.colors.accentEmerald} />
              <text x={PLOT_C.x + 14} y={PLOT_C.y + 28} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                θ*
              </text>
              <text x="822" y="188" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700}>
                valley floor
              </text>

              {/* Fan of candidate minibatch gradients (mounts on "cloud") */}
              {cloudP > 0.01
                ? CLOUD_ARROWS.map((arrow, idx) => {
                    const p = springAt(frame, fps, cueCloud + arrow.delay);
                    if (p <= 0.01) {
                      return null;
                    }
                    return (
                      <Arrow2D
                        key={idx}
                        x1={START_DOT[0]}
                        y1={START_DOT[1]}
                        x2={interpolate(p, [0, 1], [START_DOT[0], arrow.x2])}
                        y2={interpolate(p, [0, 1], [START_DOT[1], arrow.y2])}
                        color={TONE_STYLES[arrow.tone].main}
                        strokeWidth={3}
                        headSize={12}
                        opacity={0.72 * p}
                      />
                    );
                  })
                : null}

              {/* True gradient arrow (frame 0 alive) */}
              <Arrow2D
                x1={START_DOT[0]}
                y1={START_DOT[1]}
                x2={TRUE_END.x}
                y2={TRUE_END.y}
                color={TOKENS.colors.accent}
                strokeWidth={7}
                headSize={20}
              />
              <text x={TRUE_END.x + 16} y={TRUE_END.y + 10} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800}>
                −∇L true
              </text>

              {/* Unbiased expectation snaps onto true gradient (mounts on "unbiased") */}
              {unbiasedP > 0.01 ? (
                <g>
                  <Arrow2D
                    x1={START_DOT[0] + GRAD_PERP.x * 6}
                    y1={START_DOT[1] + GRAD_PERP.y * 6}
                    x2={interpolate(unbiasedDraw, [0, 1], [START_DOT[0] + GRAD_PERP.x * 6, TRUE_END.x + GRAD_PERP.x * 6])}
                    y2={interpolate(unbiasedDraw, [0, 1], [START_DOT[1] + GRAD_PERP.y * 6, TRUE_END.y + GRAD_PERP.y * 6])}
                    color={TOKENS.colors.accentEmerald}
                    strokeWidth={4}
                    headSize={17}
                    opacity={unbiasedP}
                  />
                  <text x={TRUE_END.x - 12} y={TRUE_END.y + 42} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800} opacity={unbiasedP}>
                    E[−g] = −∇L
                  </text>
                </g>
              ) : null}

              {/* Single minibatch stochastic arrow (mounts on "sample") */}
              {sampleP > 0.01 ? (
                <g>
                  <Arrow2D
                    x1={START_DOT[0]}
                    y1={START_DOT[1]}
                    x2={interpolate(stochDraw, [0, 1], [START_DOT[0], START_DOT[0] + STOCH_DIR.x * 182])}
                    y2={interpolate(stochDraw, [0, 1], [START_DOT[1], START_DOT[1] + STOCH_DIR.y * 182])}
                    color={TOKENS.colors.accentWarm}
                    strokeWidth={4.5}
                    headSize={16}
                    dashed
                    opacity={sampleP}
                  />
                  <text x={START_DOT[0] + STOCH_DIR.x * 188 + 14} y={START_DOT[1] + STOCH_DIR.y * 188 + 6} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="19" fontWeight={800} opacity={sampleP}>
                    −g_B
                  </text>
                </g>
              ) : null}

              {/* Noisy walk trail (mounts on "result") */}
              {resultP > 0.01 ? (
                <g>
                  <path
                    d={WALK_D}
                    fill="none"
                    stroke={TOKENS.colors.accentWarm}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="1 13"
                    pathLength={1}
                    strokeDashoffset={0}
                    opacity={Math.min(1, resultP)}
                  />
                  {WALK_POINTS.slice(1, -1).map(([x, y], idx) => {
                    const threshold = (idx + 1) / (WALK_POINTS.length - 1);
                    return (
                      <circle
                        key={idx}
                        cx={x}
                        cy={y}
                        r="4.2"
                        fill={TOKENS.colors.accentWarm}
                        stroke="#0F172A"
                        strokeWidth="1.5"
                        opacity={walkProgress >= threshold ? 0.95 : 0}
                      />
                    );
                  })}
                  <ParamDot
                    cx={walkX}
                    cy={walkY}
                    r={9}
                    color={TOKENS.colors.textPrimary}
                    glow="rgba(245, 158, 11, 0.28)"
                    opacity={Math.min(1, resultP * 2)}
                  />
                </g>
              ) : null}

              {/* Parameter dot */}
              <ParamDot
                cx={START_DOT[0]}
                cy={START_DOT[1]}
                r={9.5}
                color={TOKENS.colors.textPrimary}
                glow="rgba(56, 189, 248, 0.24)"
              />
              <text x={START_DOT[0] - 30} y={START_DOT[1] - 22} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700} textAnchor="end">
                θt
              </text>

              {/* Noise-cloud pill (mounts on "cloud") */}
              {cloudP > 0.01 ? (
                <g opacity={cloudP}>
                  <rect x="36" y="704" width="302" height="44" rx="22" fill="rgba(245, 158, 11, 0.12)" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.6" />
                  <text x="187" y="733" textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                    one step = one minibatch
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* RIGHT: dataset sampler + stat card */}
          <div style={{ position: "absolute", left: 1066, top: 86, width: 652 }}>
            <Card tone="cyan" padding={22} style={{ width: 652, height: 330, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accent }}>
                  DATASET · FULL BATCH
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                  40 examples
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: `repeat(${GRID_COLS}, 44px)`,
                  gridTemplateRows: `repeat(${GRID_ROWS}, 44px)`,
                  gap: 8,
                  justifyContent: "center",
                }}
              >
                {Array.from({ length: GRID_COLS * GRID_ROWS }, (_, idx) => {
                  const col = idx % GRID_COLS;
                  const row = Math.floor(idx / GRID_COLS);
                  const inSlice = SLICE_COLS.includes(col);
                  const hot = inSlice ? sampleP : 0;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 10,
                        backgroundColor:
                          inSlice && hot > 0.01
                            ? `rgba(245, 158, 11, ${0.08 + 0.2 * hot})`
                            : "rgba(255, 255, 255, 0.055)",
                        border: `1.5px solid ${
                          inSlice && hot > 0.01
                            ? `rgba(245, 158, 11, ${0.35 + 0.45 * hot})`
                            : "rgba(255, 255, 255, 0.11)"
                        }`,
                        transform: `scale(${inSlice ? 1 + 0.06 * Math.sin(Math.min(1, hot) * Math.PI) : 1})`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        color: inSlice && hot > 0.01 ? TOKENS.colors.accentWarm : "rgba(168, 184, 206, 0.45)",
                      }}
                    >
                      {inSlice ? "B" : row * GRID_COLS + col + 1}
                    </div>
                  );
                })}
              </div>
              <div style={{ height: 30, marginTop: 12, position: "relative" }}>
                {sampleP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 0,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      ...slideUpStyle(frame, fps, cueSample + 6, 10),
                    }}
                  >
                    amber slice = 16 examples sampled for this step
                  </div>
                ) : (
                  <div style={{ textAlign: "center", fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    every step sees only a slice of the data
                  </div>
                )}
              </div>
            </Card>

            {/* Mid pills: unbiased + one-step */}
            <div style={{ position: "relative", width: 652, height: 96, marginTop: 14 }}>
              {unbiasedP > 0.01 ? (
                <div style={{ position: "absolute", left: 0, top: 0, ...slideUpStyle(frame, fps, cueUnbiased, 12) }}>
                  <Pill tone="emerald" size="md">
                    unbiased · E[g] = ∇L
                  </Pill>
                </div>
              ) : null}
              {cloudP > 0.01 ? (
                <div style={{ position: "absolute", right: 0, top: 44, ...slideUpStyle(frame, fps, cueCloud, 12) }}>
                  <Pill tone="amber" size="sm">
                    noise cloud · one step = one minibatch
                  </Pill>
                </div>
              ) : null}
            </div>

            {/* √n noise-scaling stat card (mounts on "spread") */}
            {spreadP > 0.01 ? (
              <div
                style={{
                  marginTop: 12,
                  opacity: spreadP,
                  transform: `translateY(${interpolate(spreadP, [0, 1], [26, 0])}px)`,
                }}
              >
                <Card tone="amber" padding={22} style={{ width: 652, height: 282, boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentWarm }}>
                      NOISE SCALING · STANDARD ERROR
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      σ / √n
                    </span>
                  </div>
                  <svg viewBox="0 0 600 132" style={{ width: 600, height: 132, display: "block" }}>
                    <Arrow2D x1={44} y1={112} x2={588} y2={112} color="rgba(168, 184, 206, 0.65)" strokeWidth={2} headSize={10} />
                    <Arrow2D x1={44} y1={112} x2={44} y2={10} color="rgba(168, 184, 206, 0.65)" strokeWidth={2} headSize={10} />
                    <path
                      d={Array.from({ length: 50 }, (_, i) => {
                        const x = 64 + (500 * i) / 49;
                        const t = i / 49;
                        const y = 108 - 88 / Math.sqrt(1 + 10 * t);
                        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      }).join(" ")}
                      fill="none"
                      stroke={TOKENS.colors.accent}
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <line x1="64" y1="23" x2="86" y2="45" stroke="rgba(245, 158, 11, 0.45)" strokeWidth="1.5" strokeDasharray="4 5" />
                    <line x1="536" y1="67" x2="536" y2="108" stroke={TOKENS.colors.accentEmerald} strokeWidth="2.5" strokeDasharray="5 5" />
                    <circle cx="536" cy="67" r="6" fill={TOKENS.colors.accentEmerald} stroke="#0F172A" strokeWidth="2" />
                    <text x="470" y="54" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={800} textAnchor="end">
                      noise ÷ 10
                    </text>
                    <text x="66" y="18" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                      more samples → smaller spread
                    </text>
                    <text x="586" y="128" textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                      batch size →
                    </text>
                  </svg>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 10 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                      100× examples → 10× less noise
                    </span>
                    <Latex tex={String.raw`\mathrm{SE} \propto \frac{\sigma}{\sqrt{n}}`} display={false} size={25} color={TOKENS.colors.accentWarm} />
                  </div>
                </Card>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* ================= PARAGRAPH 7: Batching, scaling rule, warmup & landmark run ================= */}
      <SceneBeat window={p7Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* LEFT column: noise vs batch size (alive from frame 0; centered until center/right columns arrive) */}
          <div
            style={{
              position: "absolute",
              left: 16,
              top: 92,
              width: 548,
              height: 760,
              transform: `translate(${interpolate(proportionClamped, [0, 1], [590, 0])}px, ${interpolate(proportionClamped, [0, 1], [78, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accent }}>
              01 · NOISE PER STEP
            </div>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary, marginTop: 6 }}>
              Noise falls slowly
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
              doubling the batch cuts noise by ≈40%
            </div>
            <svg viewBox="0 0 540 470" style={{ width: 540, height: 470, marginTop: 10, overflow: "visible", display: "block" }}>
              <Arrow2D x1={64} y1={406} x2={514} y2={406} color="rgba(168, 184, 206, 0.65)" strokeWidth={2.2} headSize={11} />
              <Arrow2D x1={64} y1={406} x2={64} y2={30} color="rgba(168, 184, 206, 0.65)" strokeWidth={2.2} headSize={11} />
              <text x="52" y="34" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                noise
              </text>
              <text x="510" y="458" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                batch size →
              </text>

              {/* Curve shifted from chart coords to SVG */}
              <g transform="translate(0 -44)">
                <path d={NOISE_CURVE} fill="none" stroke={TOKENS.colors.accent} strokeWidth="5.5" strokeLinecap="round" />
              </g>

              {/* Batch marks: dots on the curve, guides down to the dimension lane, ticks below the axis */}
              <line x1={B_X} y1={B_Y - 44 + 12} x2={B_X} y2={352} stroke="rgba(245, 158, 11, 0.38)" strokeWidth="2" strokeDasharray="4 6" />
              <line x1={B100_X} y1={B100_Y - 44 + 13} x2={B100_X} y2={352} stroke="rgba(52, 211, 153, 0.42)" strokeWidth="2" strokeDasharray="4 6" />
              <circle cx={B_X} cy={B_Y - 44} r="7" fill={TOKENS.colors.accentWarm} stroke="#0F172A" strokeWidth="2" />
              <circle
                cx={B100_X}
                cy={B100_Y - 44}
                r="9.5"
                fill={diminishingP > 0.5 ? TOKENS.colors.accentEmerald : "rgba(15, 23, 42, 0.8)"}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth="2.5"
              />
              <line x1={B_X} y1={399} x2={B_X} y2={413} stroke={TOKENS.colors.accentWarm} strokeWidth="2.5" />
              <line x1={B100_X} y1={399} x2={B100_X} y2={413} stroke={TOKENS.colors.accentEmerald} strokeWidth="2.5" />
              <text x={B_X} y="435" textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={800}>
                B
              </text>
              <text x={B100_X} y="435" textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={800}>
                100B
              </text>

              {/* Batch-size dimension arrow laid in the clear band between the curve and the axis */}
              {diminishingP > 0.01 ? (
                <g>
                  <Arrow2D
                    x1={B_X + 12}
                    y1={352}
                    x2={interpolate(diminishingClamped, [0, 1], [B_X + 12, B100_X - 12])}
                    y2={352}
                    color={TOKENS.colors.accentWarm}
                    strokeWidth={2.8}
                    headSize={12}
                    opacity={diminishingClamped}
                  />
                  <text
                    x={(B_X + B100_X) / 2}
                    y="385"
                    textAnchor="middle"
                    fill={TOKENS.colors.accentWarm}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="16"
                    fontWeight={800}
                    opacity={diminishingClamped}
                  >
                    100× batch → only 10× less noise
                  </text>
                </g>
              ) : null}
            </svg>

            {diminishingP > 0.01 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 584, display: "flex", justifyContent: "center" }}>
                <div style={slideUpStyle(frame, fps, cueDiminishing + 10, 16)}>
                  <Pill tone="amber" size="md">
                    2× batch ≈ only −40% noise
                  </Pill>
                </div>
              </div>
            ) : null}
          </div>

          {/* CENTER column: linear scaling rule + warmup (mounts on "proportion") */}
          {proportionP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 608,
                top: 92,
                width: 548,
                height: 760,
                opacity: proportionP,
                transform: `translateY(${interpolate(proportionP, [0, 1], [26, 0])}px)`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accent }}>
                02 · LINEAR SCALING RULE
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary, marginTop: 6 }}>
                Scale the learning rate
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                lr ∝ batch size · add gradual warmup
              </div>
              <svg viewBox="0 0 540 330" style={{ width: 540, height: 330, marginTop: 8, overflow: "visible", display: "block" }}>
                <Arrow2D x1={64} y1={286} x2={514} y2={286} color="rgba(168, 184, 206, 0.65)" strokeWidth={2.2} headSize={11} />
                <Arrow2D x1={64} y1={286} x2={64} y2={24} color="rgba(168, 184, 206, 0.65)" strokeWidth={2.2} headSize={11} />
                <text x="52" y="30" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                  lr
                </text>
                <text x="510" y="316" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                  batch size (log) →
                </text>
                <path
                  d={SCALE_LINE_D}
                  fill="none"
                  stroke={TOKENS.colors.accent}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - scaleLineProgress}
                />
                <circle cx="96" cy="292" r="7" fill={TOKENS.colors.accent} stroke="#0F172A" strokeWidth="2" />
                <circle cx="446" cy="72" r="8" fill={TOKENS.colors.accentEmerald} stroke="#0F172A" strokeWidth="2" opacity={scaleLineProgress > 0.9 ? 1 : 0} />
                <text x="300" y="128" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize="19" fontWeight={800}>
                  lr ∝ batch
                </text>
                <text x="108" y="278" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700}>
                  small batch · small lr
                </text>
                <text x="446" y="52" textAnchor="end" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={800}>
                  large batch · large lr
                </text>
              </svg>

              <div style={{ marginTop: 14 }}>
                <NodeBox
                  compact
                  tone="cyan"
                  tag="LINEAR SCALING"
                  title="Linear scaling rule"
                  subtitle="2× batch → 2× learning rate"
                  style={{ width: 540 }}
                />
              </div>

              {/* Warmup sparkline (mounts on "gradual") */}
              {gradualP > 0.01 ? (
                <div style={{ marginTop: 16 }}>
                  <div style={{ ...slideUpStyle(frame, fps, cueGradual, 18), width: 540 }}>
                    <Card tone="amber" padding={16} style={{ width: 540, height: 178, boxSizing: "border-box" }}>
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.accentWarm }}>
                          GRADUAL WARMUP · FIRST FEW EPOCHS
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                          lr vs steps
                        </span>
                      </div>
                      <svg viewBox="0 0 500 112" style={{ width: 500, height: 112, display: "block" }}>
                        <line x1="24" y1="92" x2="486" y2="92" stroke="rgba(168, 184, 206, 0.5)" strokeWidth="2" />
                        <line
                          x1="32"
                          y1="90"
                          x2={interpolate(warmupRamp, [0, 1], [32, 178])}
                          y2={interpolate(warmupRamp, [0, 1], [90, 22])}
                          stroke={TOKENS.colors.accentWarm}
                          strokeWidth="5.5"
                          strokeLinecap="round"
                        />
                        <line
                          x1="178"
                          y1="22"
                          x2={interpolate(warmupRamp, [0, 1], [178, 474])}
                          y2="22"
                          stroke={TOKENS.colors.accent}
                          strokeWidth="5.5"
                          strokeLinecap="round"
                          opacity={warmupRamp > 0.85 ? 1 : 0}
                        />
                        <circle cx="178" cy="22" r="7" fill={TOKENS.colors.accentWarm} stroke="#0F172A" strokeWidth="2" />
                        <text x="178" y="74" textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={800}>
                          ramp up from near zero
                        </text>
                        <text x="470" y="78" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                          avoids early instability
                        </text>
                      </svg>
                    </Card>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* RIGHT column: landmark benchmark card (mounts on "landmark") */}
          {landmarkP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1200,
                top: 92,
                width: 544,
                opacity: landmarkP,
                transform: `translateY(${interpolate(landmarkP, [0, 1], [30, 0])}px) scale(${interpolate(landmarkP, [0, 1], [0.96, 1])})`,
                transformOrigin: "center top",
              }}
            >
              <Card tone="emerald" glow padding={24} style={{ width: 544, height: 700, boxSizing: "border-box" }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentEmerald }}>
                  03 · LANDMARK RUN · 2017
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.textPrimary, marginTop: 6 }}>
                  ResNet-50 · ImageNet
                </div>
                <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                  Large-batch SGD trained in about one hour
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr 1fr", gap: 12, marginTop: 18 }}>
                  <div style={{ padding: "10px 12px", borderRadius: 14, backgroundColor: "rgba(255,255,255,0.04)", border: `1px solid ${TOKENS.colors.border}` }}>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textMuted }}>
                      BATCH SIZE
                    </div>
                    <AnimatedNumber to={8192} progress={landmarkP} tone="emerald" size={34} />
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: 14, backgroundColor: "rgba(255,255,255,0.04)", border: `1px solid ${TOKENS.colors.border}` }}>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textMuted }}>
                      GPUS
                    </div>
                    <AnimatedNumber to={256} progress={landmarkP} tone="emerald" size={34} />
                  </div>
                  <div style={{ padding: "10px 12px", borderRadius: 14, backgroundColor: "rgba(255,255,255,0.04)", border: `1px solid ${TOKENS.colors.border}` }}>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textMuted }}>
                      TIME
                    </div>
                    <AnimatedNumber to={1} progress={landmarkP} prefix="~" suffix=" h" tone="emerald" size={34} />
                  </div>
                </div>

                {/* 256-GPU grid icon */}
                <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 16 }}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(16, 9px)",
                      gridTemplateRows: "repeat(16, 9px)",
                      gap: 3,
                      padding: 8,
                      borderRadius: 12,
                      backgroundColor: "rgba(15, 23, 42, 0.45)",
                      border: `1px solid ${TOKENS.colors.border}`,
                    }}
                  >
                    {Array.from({ length: 256 }, (_, idx) => (
                      <div
                        key={idx}
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: 2,
                          backgroundColor:
                            idx < gpuLit
                              ? idx % 17 === 0
                                ? TOKENS.colors.accentWarm
                                : TOKENS.colors.accentEmerald
                              : "rgba(255, 255, 255, 0.07)",
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                      256 GPUs
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      8,192 images per batch
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 15, color: TOKENS.colors.textMuted }}>
                      linear scaling + gradual warmup
                    </span>
                  </div>
                </div>

                {/* Efficiency slot (mounts on "matched") */}
                <div style={{ position: "relative", height: 172, marginTop: 12 }}>
                  {matchedP > 0.01 ? (
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                      }}
                    >
                      <div style={{ ...slideUpStyle(frame, fps, cueMatched, 14), flexShrink: 0 }}>
                        <GaugeRing
                          percent={90}
                          progress={Math.min(1, matchedP)}
                          tone="emerald"
                          size={140}
                          valueLabel="~90%"
                          label="scaling efficiency"
                        />
                      </div>
                      <div style={{ flex: 1, ...slideUpStyle(frame, fps, cueMatched + 8, 14) }}>
                        <CheckRow
                          label="Matches small-batch accuracy"
                          detail="ResNet-50 · 8k batch vs small-batch baseline"
                          status="verified"
                          tone="emerald"
                          active
                          style={{ width: "100%" }}
                        />
                      </div>
                    </div>
                  ) : null}
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
