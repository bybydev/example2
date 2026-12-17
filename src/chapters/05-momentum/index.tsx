import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { Arrow2D, ParamDot } from "../../ui/gdViz";
import { CheckRow } from "../../ui/diagrams";
import { Latex } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

// ---------- P8 geometry: ravine contours + momentum roll (SVG viewBox 1040×820) ----------
const ROT = (27 * Math.PI) / 180;
const AXIS_U = { x: Math.cos(ROT), y: Math.sin(ROT) };
const AXIS_V = { x: -Math.sin(ROT), y: Math.cos(ROT) };
const PLOT_C = { x: 520, y: 430 };
const toWorld = (u: number, v: number): [number, number] => [
  PLOT_C.x + u * AXIS_U.x + v * AXIS_V.x,
  PLOT_C.y + u * AXIS_U.y + v * AXIS_V.y,
];

const RINGS = [
  { scale: 1, sw: 3 },
  { scale: 0.8, sw: 2.6 },
  { scale: 0.6, sw: 2.2 },
  { scale: 0.4, sw: 1.9 },
  { scale: 0.2, sw: 1.8 },
];

// Plain GD zigzag: creeps along the floor while bouncing across the walls
const ZIGZAG_POINTS: Array<[number, number]> = Array.from({ length: 8 }, (_, i) =>
  toWorld(-330 * Math.pow(0.9, i), -100 * Math.pow(-0.58, i))
);
const ZIGZAG_D = ZIGZAG_POINTS.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
).join(" ");

// Momentum path: accelerates smoothly down the valley floor with damped sway
const MOM_SAMPLES = 64;
const MOM_POINTS: Array<[number, number]> = Array.from({ length: MOM_SAMPLES + 1 }, (_, i) => {
  const t = i / MOM_SAMPLES;
  const u = -330 + 640 * Math.pow(t, 1.3);
  const v = -100 * Math.cos(t * Math.PI * 2.2) * Math.pow(1 - t, 1.6);
  return toWorld(u, v);
});
const MOM_D = MOM_POINTS.map(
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

// Low-pass gradient signal: jagged alternating input vs smooth filter output
const JAG_POINTS = Array.from({ length: 43 }, (_, i) => {
  const x = 24 + i * 12.8;
  const y = 92 + (i % 2 === 0 ? -1 : 1) * 46 * Math.pow(0.97, i);
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");
const SMOOTH_POINTS = Array.from({ length: 43 }, (_, i) => {
  const x = 24 + i * 12.8;
  const y = 92 - 34 * (i / 42) + 6 * Math.sin(i * 0.4);
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

// ---------- P9 network glyph geometry ----------
const NET_LAYERS = [
  { x: 44, ys: [46, 90, 134] },
  { x: 150, ys: [28, 73, 117, 162] },
  { x: 256, ys: [46, 90, 134] },
];
const NET_EDGES: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
for (let l = 0; l < NET_LAYERS.length - 1; l += 1) {
  for (const y1 of NET_LAYERS[l].ys) {
    for (const y2 of NET_LAYERS[l + 1].ys) {
      NET_EDGES.push({ x1: NET_LAYERS[l].x, y1, x2: NET_LAYERS[l + 1].x, y2 });
    }
  }
}

const STAB_X0 = 180;
const STAB_SCALE = 332;

export const MomentumChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipP8 = clips[0];
  const clipP9 = clips[1];
  const beatP8 = clipRange(clipP8, chapter.startFrame, 0, chapter.durationInFrames);
  const beatP9 = clipRange(clipP9, chapter.startFrame, 0, chapter.durationInFrames);

  // P8 cues
  const p8Window = sceneWindow(frame, beatP8.start, beatP8.end, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });
  const cueMemory = cueFrame(clipP8, "memory", Math.round(beatP8.duration * 0.05), chapter.startFrame);
  const cueRolling = cueFrame(clipP8, "rolling", Math.round(beatP8.duration * 0.5), chapter.startFrame);
  const cueSignal = cueFrame(clipP8, "signal", Math.round(beatP8.duration * 0.84), chapter.startFrame);
  const cueLookahead = cueFrame(clipP8, "lookahead", Math.round(beatP8.duration * 0.86), chapter.startFrame);

  const memoryP = springAt(frame, fps, cueMemory);
  const rollingP = springAt(frame, fps, cueRolling, { damping: 18, stiffness: 120 });
  const signalP = springAt(frame, fps, cueSignal);
  const lookaheadP = springAt(frame, fps, cueLookahead);

  const zigzagProgress = progressBetween(
    frame,
    cueMemory + 4,
    Math.max(cueMemory + 50, cueRolling - 20)
  );
  const ballProgress = progressBetween(frame, cueRolling + 6, Math.max(cueRolling + 180, beatP8.end - 30));
  const [ballX, ballY] = pointOnPolyline(MOM_POINTS, ballProgress);
  const [ballAheadX, ballAheadY] = pointOnPolyline(MOM_POINTS, Math.min(1, ballProgress + 0.025));
  const tanLen = Math.max(0.001, Math.hypot(ballAheadX - ballX, ballAheadY - ballY));
  const tanX = (ballAheadX - ballX) / tanLen;
  const tanY = (ballAheadY - ballY) / tanLen;
  const lookX = ballX + tanX * 78;
  const lookY = ballY + tanY * 78;
  const jagDraw = progressBetween(frame, cueSignal + 4, cueSignal + 36);
  const smoothDraw = progressBetween(frame, cueSignal + 12, cueSignal + 46);

  // P9 cues
  const p9Window = sceneWindow(frame, beatP9.start, beatP9.end, { keepAtEnd: true });
  const cueContracts = cueFrame(clipP9, "contracts", Math.round(beatP9.duration * 0.15), chapter.startFrame);
  const cueReplaces = cueFrame(clipP9, "replaces", Math.round(beatP9.duration * 0.36), chapter.startFrame);
  const cueWindow = cueFrame(clipP9, "window", Math.round(beatP9.duration * 0.7), chapter.startFrame);
  const cueHeadroom = cueFrame(clipP9, "headroom", Math.round(beatP9.duration * 0.84), chapter.startFrame);

  const contractsP = springAt(frame, fps, cueContracts);
  const replacesP = springAt(frame, fps, cueReplaces);
  const replacesClamped = Math.max(0, Math.min(1, replacesP));
  const windowP = springAt(frame, fps, cueWindow, { damping: 17, stiffness: 130 });
  const headroomP = springAt(frame, fps, cueHeadroom, { damping: 16, stiffness: 130 });

  const crawlProgress = progressBetween(
    frame,
    cueContracts,
    Math.max(cueContracts + 1, cueWindow - 20)
  );
  const momentumFill = progressBetween(
    frame,
    cueReplaces + 8,
    Math.max(cueReplaces + 9, cueWindow - 24)
  );
  const remainingPct = interpolate(crawlProgress, [0, 1], [100, 98]);
  const headroomGlow = 0.55 + 0.45 * Math.min(1, headroomP);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="amber">
      {/* P8 SFX */}
      <Sfx name="swish" from={cueMemory} volume={0.26} />
      <Sfx name="slide" from={cueRolling} volume={0.22} durationInFrames={30} />
      <Sfx name="pop-in" from={cueSignal} volume={0.26} />
      <Sfx name="magnetic-snap" from={cueLookahead} volume={0.24} />

      {/* P9 SFX */}
      <Sfx name="slide" from={cueContracts} volume={0.22} durationInFrames={30} />
      <Sfx name="pop-in" from={cueReplaces} volume={0.26} />
      <Sfx name="data-blip" from={cueWindow} volume={0.24} />
      <Sfx name="success-ding" from={cueHeadroom} volume={0.2} durationInFrames={30} />

      {/* ================= PARAGRAPH 8: Velocity, low-pass filter, lookahead ================= */}
      <SceneBeat window={p8Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* LEFT: ravine contour plot */}
          <div style={{ position: "absolute", left: 4, top: 68, width: 1040, height: 820 }}>
            <svg viewBox="0 0 1040 820" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              <defs>
                <linearGradient id="momTrailGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={TOKENS.colors.accentWarm} />
                  <stop offset="55%" stopColor={TOKENS.colors.accentWarm} />
                  <stop offset="100%" stopColor={TOKENS.colors.accentEmerald} />
                </linearGradient>
              </defs>

              {/* Valley axis */}
              <line
                x1={PLOT_C.x - AXIS_U.x * 420}
                y1={PLOT_C.y - AXIS_U.y * 420}
                x2={PLOT_C.x + AXIS_U.x * 420}
                y2={PLOT_C.y + AXIS_U.y * 420}
                stroke="rgba(168, 184, 206, 0.3)"
                strokeWidth="2"
                strokeDasharray="9 9"
              />

              {/* Ravine contours (alive from frame 0) */}
              <g transform={`rotate(27 ${PLOT_C.x} ${PLOT_C.y})`} fill="none">
                {RINGS.map((ring, idx) => (
                  <ellipse
                    key={idx}
                    cx={PLOT_C.x}
                    cy={PLOT_C.y}
                    rx={460 * ring.scale}
                    ry={160 * ring.scale}
                    stroke={idx % 2 === 0 ? "rgba(245, 158, 11, 0.5)" : "rgba(56, 189, 248, 0.45)"}
                    strokeWidth={ring.sw}
                  />
                ))}
              </g>
              <circle cx={PLOT_C.x} cy={PLOT_C.y} r="7" fill={TOKENS.colors.accentEmerald} />
              <text
                x={PLOT_C.x + 14}
                y={PLOT_C.y + 28}
                fill={TOKENS.colors.accentEmerald}
                fontFamily={TOKENS.fonts.mono}
                fontSize="16"
                fontWeight={700}
              >
                θ*
              </text>
              <text
                x={78}
                y={770}
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize="16"
                fontWeight={700}
              >
                steep walls · flat floor
              </text>

              {/* Plain GD zigzag (mounts on "memory") */}
              {memoryP > 0.01 ? (
                <g>
                  <path
                    d={ZIGZAG_D}
                    fill="none"
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - zigzagProgress}
                  />
                  {ZIGZAG_POINTS.map(([x, y], idx) => {
                    const show =
                      idx > 0 && zigzagProgress >= idx / (ZIGZAG_POINTS.length - 1) - 0.005;
                    return show ? (
                      <circle
                        key={idx}
                        cx={x}
                        cy={y}
                        r="4.8"
                        fill={TOKENS.colors.accentRose}
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                    ) : null;
                  })}
                </g>
              ) : null}

              {/* Momentum trail + ball (mounts on "rolling") */}
              {rollingP > 0.01 ? (
                <g>
                  <path
                    d={MOM_D}
                    fill="none"
                    stroke="url(#momTrailGrad)"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - ballProgress}
                  />
                  {ballProgress > 0.005 ? (
                    <g>
                      <circle cx={ballX} cy={ballY} r="22" fill="rgba(52, 211, 153, 0.2)" />
                      <ParamDot
                        cx={ballX}
                        cy={ballY}
                        r={10.5}
                        color={TOKENS.colors.accentEmerald}
                        glow="rgba(245, 158, 11, 0.34)"
                      />
                      <circle cx={ballX} cy={ballY} r="15" fill="none" stroke="rgba(245, 158, 11, 0.65)" strokeWidth="2" />
                    </g>
                  ) : null}
                  <text
                    x="690"
                    y="748"
                    fill={TOKENS.colors.accentWarm}
                    fontFamily={TOKENS.fonts.handwritten}
                    fontSize="38"
                    fontWeight={700}
                    opacity={fadeIn(frame, cueRolling + 10, 14)}
                  >
                    ball in a valley
                  </text>
                </g>
              ) : null}

              {/* Lookahead marker (mounts on "lookahead") */}
              {rollingP > 0.01 && lookaheadP > 0.01 ? (
                <g>
                  <line
                    x1={ballX}
                    y1={ballY}
                    x2={lookX}
                    y2={lookY}
                    stroke="rgba(52, 211, 153, 0.75)"
                    strokeWidth="2.5"
                    strokeDasharray="6 6"
                  />
                  <circle
                    cx={lookX}
                    cy={lookY}
                    r={interpolate(lookaheadP, [0, 1], [6, 12])}
                    fill="rgba(15, 23, 42, 0.85)"
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth="3.5"
                  />
                  <Arrow2D
                    x1={lookX}
                    y1={lookY}
                    x2={lookX + AXIS_U.x * 58}
                    y2={lookY + AXIS_U.y * 58}
                    color={TOKENS.colors.accentWarm}
                    strokeWidth={4}
                    headSize={13}
                    opacity={lookaheadP}
                  />
                  <text
                    x={lookX + 22}
                    y={lookY - 22}
                    fill={TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="18"
                    fontWeight={800}
                    opacity={lookaheadP}
                  >
                    lookahead point
                  </text>
                </g>
              ) : null}

              {/* Start dot */}
              <ParamDot
                cx={toWorld(-330, -100)[0]}
                cy={toWorld(-330, -100)[1]}
                r={9.5}
                color={TOKENS.colors.textPrimary}
                glow="rgba(56, 189, 248, 0.24)"
              />
              <text
                x={toWorld(-330, -100)[0] - 24}
                y={toWorld(-330, -100)[1] - 22}
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize="17"
                fontWeight={700}
                textAnchor="end"
              >
                start
              </text>
            </svg>
          </div>

          {/* RIGHT column: momentum equations + signal filter */}
          <div
            style={{
              position: "absolute",
              left: 1110,
              top: 96,
              width: 610,
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.12em", color: TOKENS.colors.accentWarm }}>
              MOMENTUM · REMEMBER THE PAST
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, height: 76 }}>
              <Latex tex={String.raw`v_t =`} display={false} size={46} color={TOKENS.colors.accentWarm} />
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "4px 12px 6px",
                  borderRadius: 14,
                  border: `2px solid rgba(245, 158, 11, ${0.2 + 0.7 * signalP})`,
                  backgroundColor: `rgba(245, 158, 11, ${0.03 + 0.14 * signalP})`,
                  boxShadow: `0 0 ${Math.round(30 * signalP)}px rgba(245, 158, 11, ${0.32 * signalP})`,
                  transform: `scale(${1 + 0.05 * signalP})`,
                }}
              >
                <Latex tex={String.raw`\beta\,v_{t-1}`} display={false} size={46} color={TOKENS.colors.accentWarm} />
              </span>
              <Latex tex={String.raw`+ g_t`} display={false} size={46} color={TOKENS.colors.accentWarm} />
            </div>
            <Latex tex={String.raw`\theta \leftarrow \theta - \eta\,v_t`} display={false} size={44} color={TOKENS.colors.accent} />
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textMuted }}>
              velocity mixes the new gradient with a decayed past
            </div>
          </div>

          {/* Memory pill (mounts on "memory") */}
          {memoryP > 0.01 ? (
            <div style={{ position: "absolute", left: 1110, top: 384, ...slideUpStyle(frame, fps, cueMemory, 14) }}>
              <Pill tone="rose" size="md">
                no memory: reacts to each gradient
              </Pill>
            </div>
          ) : null}

          {/* Low-pass filter mini panel (mounts on "signal") */}
          {signalP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1110,
                top: 466,
                width: 610,
                ...slideUpStyle(frame, fps, cueSignal, 18),
              }}
            >
              <Card tone="amber" padding={20} style={{ width: 610, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentWarm }}>
                    GRADIENT SIGNAL · LOW-PASS FILTER
                  </span>
                  <Pill tone="emerald" size="sm">
                    smoothed
                  </Pill>
                </div>
                <svg viewBox="0 0 570 176" style={{ width: 570, height: 176, display: "block", overflow: "visible" }}>
                  <line x1="20" y1="92" x2="556" y2="92" stroke="rgba(168, 184, 206, 0.25)" strokeWidth="1.5" strokeDasharray="5 6" />
                  <path
                    d={JAG_POINTS}
                    fill="none"
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth="3.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - jagDraw}
                  />
                  <path
                    d={SMOOTH_POINTS}
                    fill="none"
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth="5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - smoothDraw}
                  />
                  <Arrow2D
                    x1={530}
                    y1={66}
                    x2={560}
                    y2={62}
                    color={TOKENS.colors.accentEmerald}
                    strokeWidth={4}
                    headSize={12}
                    opacity={smoothDraw > 0.9 ? 1 : 0}
                  />
                  <text x="24" y="24" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                    steep walls → signs alternate &amp; cancel
                  </text>
                  <text x="24" y="162" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                    floor → same sign builds velocity
                  </text>
                </svg>
                <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                  The decayed running average filters rapid sign flips, leaving the persistent downhill direction.
                </div>
              </Card>
            </div>
          ) : null}

          {/* Lookahead note (mounts on "lookahead") */}
          {lookaheadP > 0.01 ? (
            <div style={{ position: "absolute", left: 1110, top: 786, ...slideUpStyle(frame, fps, cueLookahead, 12) }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                lookahead: gradient at θ + βv
              </span>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= PARAGRAPH 9: The √κ payoff and wider stability window ================= */}
      <SceneBeat window={p9Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* TOP-LEFT: plain GD rate plate (alive from frame 0; centered until momentum arrives) */}
          <div
            style={{
              position: "absolute",
              left: 28,
              top: 84,
              width: 800,
              height: 356,
              transform: `translate(${interpolate(replacesClamped, [0, 1], [452, 0])}px, ${interpolate(replacesClamped, [0, 1], [224, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={26} style={{ width: 800, height: 356, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.12em", color: TOKENS.colors.accentWarm }}>
                  PLAIN GRADIENT DESCENT
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                  exact quadratic rate
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 30, marginTop: 8 }}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 300 }}>
                  <Latex
                    tex={String.raw`\frac{\kappa - 1}{\kappa + 1}`}
                    display
                    size={58}
                    color={TOKENS.colors.accentWarm}
                  />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted, marginTop: 4 }}>
                    error left after one step
                  </span>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      κ = 100 →
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 42, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      {"0.98"}
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      per step
                    </span>
                  </div>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 5 }}>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                        error remaining
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                        {remainingPct.toFixed(1)}%
                      </span>
                    </div>
                    <div style={{ position: "relative", height: 22, borderRadius: 11, backgroundColor: "rgba(255, 255, 255, 0.06)", overflow: "hidden" }}>
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: `${remainingPct}%`,
                          borderRadius: 11,
                          background: `linear-gradient(90deg, rgba(245, 158, 11, 0.85), ${TOKENS.colors.accentRose})`,
                        }}
                      />
                    </div>
                  </div>
                  <div style={{ height: 48, position: "relative" }}>
                    {contractsP > 0.01 ? (
                      <div style={{ position: "absolute", left: 0, top: 4 }}>
                        <Pill tone="rose" size="md">
                          narrow valley: crawls
                        </Pill>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* TOP-RIGHT: momentum rate plate (mounts on "replaces") */}
          {replacesP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 856,
                top: 84,
                width: 876,
                height: 356,
                opacity: replacesP,
                transform: `translateY(${interpolate(replacesP, [0, 1], [26, 0])}px) scale(${interpolate(replacesP, [0, 1], [0.96, 1])})`,
                transformOrigin: "center center",
              }}
            >
              <Card tone="emerald" glow padding={26} style={{ width: 876, height: 356, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.12em", color: TOKENS.colors.accentEmerald }}>
                    MOMENTUM
                  </span>
                  <Pill tone="emerald" size="sm">
                    takes √κ
                  </Pill>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 4 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 300 }}>
                    <Latex
                      tex={String.raw`\frac{\sqrt{\kappa} - 1}{\sqrt{\kappa} + 1}`}
                      display
                      size={58}
                      color={TOKENS.colors.accentEmerald}
                    />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted, marginTop: 4 }}>
                      √κ replaces κ
                    </span>
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                        κ = 100 → √κ = 10 →
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 42, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                        0.82
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                        per step
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ width: 82, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                          GD
                        </span>
                        <div style={{ flex: 1, height: 18, borderRadius: 9, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                          <div style={{ width: "98%", height: "100%", borderRadius: 9, backgroundColor: TOKENS.colors.accentRose }} />
                        </div>
                        <span style={{ width: 54, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                          0.98
                        </span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ width: 82, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                          Momentum
                        </span>
                        <div style={{ flex: 1, height: 18, borderRadius: 9, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                          <div
                            style={{
                              width: `${interpolate(momentumFill, [0, 1], [0, 82])}%`,
                              height: "100%",
                              borderRadius: 9,
                              backgroundColor: TOKENS.colors.accentEmerald,
                            }}
                          />
                        </div>
                        <span style={{ width: 54, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                          0.82
                        </span>
                      </div>
                    </div>
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      Each step shrinks the error slightly more, and the gap compounds over hundreds of steps.
                    </span>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          {/* MIDDLE: stability window strip (mounts on "window") */}
          {windowP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 458,
                width: 1700,
                height: 196,
                ...slideUpStyle(frame, fps, cueWindow, 20),
              }}
            >
              <Card tone="neutral" padding={18} style={{ width: 1700, height: 196, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 2 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.textSecondary }}>
                    STABILITY WINDOW · STEP SIZE × CURVATURE
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    momentum weight β = 0.9
                  </span>
                </div>
                <svg viewBox="0 0 1660 136" style={{ width: 1660, height: 136, display: "block", overflow: "visible" }}>
                  {/* GD line */}
                  <text x={STAB_X0} y="20" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                    plain GD · 0 &lt; αλ &lt; 2
                  </text>
                  <line x1={STAB_X0} y1="38" x2={STAB_X0 + 4.1 * STAB_SCALE} y2="38" stroke="rgba(255,255,255,0.14)" strokeWidth="10" strokeLinecap="round" />
                  <line x1={STAB_X0} y1="38" x2={STAB_X0 + 2 * STAB_SCALE} y2="38" stroke={TOKENS.colors.accentWarm} strokeWidth="10" strokeLinecap="round" />
                  <circle cx={STAB_X0 + 2 * STAB_SCALE} cy="38" r="11" fill={TOKENS.colors.accentWarm} stroke="#0F172A" strokeWidth="3" />
                  <text x={STAB_X0 + 2 * STAB_SCALE + 16} y="20" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={800}>
                    edge = 2
                  </text>

                  {/* Momentum line */}
                  <text x={STAB_X0} y="76" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                    momentum · 0 &lt; αλ &lt; 2 + 2β
                  </text>
                  <line x1={STAB_X0} y1="94" x2={STAB_X0 + 4.1 * STAB_SCALE} y2="94" stroke="rgba(255,255,255,0.14)" strokeWidth="10" strokeLinecap="round" />
                  <line
                    x1={STAB_X0}
                    y1="94"
                    x2={interpolate(windowP, [0, 1], [STAB_X0, STAB_X0 + 3.8 * STAB_SCALE])}
                    y2="94"
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <circle cx={STAB_X0 + 3.8 * STAB_SCALE} cy="94" r="11" fill={TOKENS.colors.accentEmerald} stroke="#0F172A" strokeWidth="3" />
                  <text
                    x={STAB_X0 + 3.8 * STAB_SCALE - 8}
                    y="76"
                    textAnchor="end"
                    fill={TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="17"
                    fontWeight={800}
                  >
                    2 + 2β = 3.8
                  </text>

                  {/* Shared ticks */}
                  {[0, 1, 2, 3, 4].map((tick) => {
                    const tx = STAB_X0 + tick * STAB_SCALE;
                    return (
                      <g key={tick}>
                        <line x1={tx} y1="110" x2={tx} y2="120" stroke="rgba(168, 184, 206, 0.6)" strokeWidth="2" />
                        <text x={tx} y="134" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                          {tick}
                        </text>
                      </g>
                    );
                  })}
                  <text x={STAB_X0 + 4.1 * STAB_SCALE + 22} y="134" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                    αλ
                  </text>
                </svg>
              </Card>
            </div>
          ) : null}

          {/* BOTTOM: headroom card (mounts on "headroom") */}
          {headroomP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 668,
                width: 1700,
                height: 246,
                opacity: headroomP,
                transform: `translateY(${interpolate(headroomP, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card tone="emerald" padding={22} style={{ width: 1700, height: 246, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 22, height: "100%" }}>
                  <div style={{ width: 270, display: "flex", flexDirection: "column", gap: 8 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentEmerald }}>
                      WHY MOMENTUM TRAINS DEEP NETS
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, lineHeight: 1.15, color: TOKENS.colors.textPrimary }}>
                      Extra headroom, fewer steps
                    </span>
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <CheckRow
                      label="√κ faster contraction"
                      detail="error factor 0.82 vs 0.98 at κ = 100"
                      status="faster"
                      tone="emerald"
                      active
                      style={{ height: 92, boxSizing: "border-box" }}
                    />
                    <CheckRow
                      label="Wider stable step window"
                      detail="αλ < 2 + 2β instead of 2"
                      status="safer"
                      tone="emerald"
                      active
                      style={{ height: 92, boxSizing: "border-box" }}
                    />
                  </div>
                  <div style={{ width: 300, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
                    <svg viewBox="0 0 300 184" style={{ width: 300, height: 184, overflow: "visible" }}>
                      {NET_EDGES.map((edge, idx) => (
                        <line
                          key={idx}
                          x1={edge.x1}
                          y1={edge.y1}
                          x2={edge.x2}
                          y2={edge.y2}
                          stroke={`rgba(52, 211, 153, ${0.28 * headroomGlow})`}
                          strokeWidth="1.6"
                        />
                      ))}
                      {NET_LAYERS.map((layer, lIdx) =>
                        layer.ys.map((y, nIdx) => (
                          <g key={`${lIdx}-${nIdx}`}>
                            <circle cx={layer.x} cy={y} r={15} fill="rgba(52, 211, 153, 0.16)" />
                            <circle cx={layer.x} cy={y} r={9.5} fill={TOKENS.colors.accentEmerald} stroke="#0F172A" strokeWidth="2.4" />
                          </g>
                        ))
                      )}
                      <text x="150" y="182" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                        deep + recurrent nets
                      </text>
                    </svg>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
