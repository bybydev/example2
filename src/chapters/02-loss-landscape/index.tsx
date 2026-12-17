import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { Arrow2D, ParamDot, RightAngleMark } from "../../ui/gdViz";
import { EquationBlock, Latex } from "../../ui/math";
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

// ---------- Beat P2 geometry: 1D quadratic loss curve (SVG viewBox 980×660) ----------
const lossY = (x: number): number => 520 - 0.00095 * Math.pow(x - 620, 2);
const CURVE_D = Array.from({ length: 82 }, (_, i) => {
  const x = 88 + i * 10;
  return `${i === 0 ? "M" : "L"} ${x} ${lossY(x).toFixed(1)}`;
}).join(" ");
const DOT1 = { x: 250, y: lossY(250) };
const SLOPE_AT_DOT1 = -2 * 0.00095 * (DOT1.x - 620); // dy/dx in SVG coords
const TAN_LEN = 166;
const TAN_UNIT = (() => {
  const l = Math.hypot(1, SLOPE_AT_DOT1);
  return { x: 1 / l, y: SLOPE_AT_DOT1 / l };
})();
const TAN_A = {
  x: DOT1.x - TAN_UNIT.x * TAN_LEN,
  y: DOT1.y - TAN_UNIT.y * TAN_LEN,
};
const TAN_B = {
  x: DOT1.x + TAN_UNIT.x * TAN_LEN,
  y: DOT1.y + TAN_UNIT.y * TAN_LEN,
};
const UPHILL_END = {
  x: DOT1.x - TAN_UNIT.x * 168,
  y: DOT1.y - TAN_UNIT.y * 168,
};
const DOWNHILL_END = {
  x: DOT1.x + TAN_UNIT.x * 168,
  y: DOT1.y + TAN_UNIT.y * 168,
};
const DOT2 = { x: 334, y: lossY(334) };
const WEDGE_END_X = 520;
const WEDGE_START_X = 334;
const WEDGE_CURVE_PTS = Array.from({ length: 20 }, (_, i) => {
  const x = WEDGE_START_X + ((WEDGE_END_X - WEDGE_START_X) * i) / 19;
  const y = lossY(x);
  return `${x.toFixed(1)},${y.toFixed(1)}`;
}).join(" ");
const WEDGE_TANGENT_END_Y = DOT2.y + SLOPE_AT_DOT1 * (WEDGE_END_X - DOT2.x);
const WEDGE_POLY = `${WEDGE_CURVE_PTS} ${WEDGE_END_X},${WEDGE_TANGENT_END_Y.toFixed(1)} ${
  WEDGE_START_X
},${DOT2.y.toFixed(1)}`;
const TANGENT_EXT_END = { x: 520, y: DOT2.y + SLOPE_AT_DOT1 * (520 - DOT2.x) };

// ---------- Beat P3 geometry: rotated elliptical contours (SVG viewBox 980×840) ----------
const ROT = (-28 * Math.PI) / 180;
const AXIS_U = { x: Math.cos(ROT), y: Math.sin(ROT) }; // major / floor axis
const AXIS_V = { x: -Math.sin(ROT), y: Math.cos(ROT) }; // minor / wall axis
const PLOT_C = { x: 470, y: 430 };
const toWorld = (u: number, v: number): [number, number] => [
  PLOT_C.x + u * AXIS_U.x + v * AXIS_V.x,
  PLOT_C.y + u * AXIS_U.y + v * AXIS_V.y,
];
const CONTOUR_RINGS = [
  { scale: 1, rx: 420, ry: 150, sw: 3 },
  { scale: 0.8, rx: 420, ry: 150, sw: 2.6 },
  { scale: 0.6, rx: 420, ry: 150, sw: 2.2 },
  { scale: 0.4, rx: 420, ry: 150, sw: 1.9 },
  { scale: 0.2, rx: 420, ry: 150, sw: 1.8 },
];
const [DOT3_X, DOT3_Y] = toWorld(-205, -82);
const GRAD_OUT = { x: -0.611, y: -0.791 };
const GRAD_DOWN = { x: 0.611, y: 0.791 };
const GD_PATH_POINTS: Array<[number, number]> = (() => {
  const pts: Array<[number, number]> = [];
  let u = -236;
  let v = -70;
  pts.push(toWorld(u, v));
  for (let i = 0; i < 14; i += 1) {
    u *= 0.935;
    v *= -0.58;
    pts.push(toWorld(u, v));
  }
  return pts;
})();
const GD_PATH_D = GD_PATH_POINTS.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
).join(" ");

export const LossLandscapeChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipP2 = clips[0];
  const clipP3 = clips[1];
  const beatP2 = clipRange(clipP2, chapter.startFrame, 0, chapter.durationInFrames);
  const beatP3 = clipRange(clipP3, chapter.startFrame, 0, chapter.durationInFrames);

  // P2 cue frames
  const p2Window = sceneWindow(frame, beatP2.start, beatP2.end, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });
  const cueParameter = cueFrame(clipP2, "parameter", Math.round(beatP2.duration * 0.06), chapter.startFrame);
  const cueUphill = cueFrame(clipP2, "uphill", Math.round(beatP2.duration * 0.14), chapter.startFrame);
  const cueSubtracts = cueFrame(clipP2, "subtracts", Math.round(beatP2.duration * 0.34), chapter.startFrame);
  const cueExpansion = cueFrame(clipP2, "expansion", Math.round(beatP2.duration * 0.58), chapter.startFrame);
  const cueBends = cueFrame(clipP2, "bends", Math.round(beatP2.duration * 0.84), chapter.startFrame);

  const parameterP = springAt(frame, fps, cueParameter);
  const uphillP = springAt(frame, fps, cueUphill);
  const subtractsP = springAt(frame, fps, cueSubtracts, { damping: 18, stiffness: 120 });
  const expansionP = springAt(frame, fps, cueExpansion);
  const bendsP = springAt(frame, fps, cueBends);

  const tangentDraw = progressBetween(frame, cueUphill, cueUphill + 22);
  const graphLeft = interpolate(subtractsP, [0, 1], [380, 18]);
  const dotPulse = 1 + 0.14 * Math.sin(Math.min(1, progressBetween(frame, cueParameter, cueParameter + 26)) * Math.PI);
  const wedgeProgress = progressBetween(frame, cueBends, cueBends + 24);
  const wedgeDraw = progressBetween(frame, cueBends + 6, cueBends + 36);

  // P3 cue frames
  const p3Window = sceneWindow(frame, beatP3.start, beatP3.end, { keepAtEnd: true });
  const cueBowl = cueFrame(clipP3, "bowl", Math.round(beatP3.duration * 0.06), chapter.startFrame);
  const cuePerpendicular = cueFrame(clipP3, "perpendicular", Math.round(beatP3.duration * 0.36), chapter.startFrame);
  const cueZigzags = cueFrame(clipP3, "zigzags", Math.round(beatP3.duration * 0.49), chapter.startFrame);
  const cueOscillator = cueFrame(clipP3, "oscillator", Math.round(beatP3.duration * 0.65), chapter.startFrame);

  const bowlP = springAt(frame, fps, cueBowl);
  const perpendicularP = springAt(frame, fps, cuePerpendicular);
  const oscillatorP = springAt(frame, fps, cueOscillator, { damping: 18, stiffness: 120 });
  const zigzagProgress = progressBetween(frame, cueZigzags, Math.max(cueZigzags + 70, beatP3.end - 90));
  const plotLeft = interpolate(oscillatorP, [0, 1], [390, 24]);
  const plotScale = interpolate(oscillatorP, [0, 1], [1, 0.97]);
  const introP3 = interpolate(frame - beatP3.start, [0, 22], [0.97, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* P2 SFX */}
      <Sfx name="slide" from={cueParameter} volume={0.2} durationInFrames={30} />
      <Sfx name="swish" from={cueUphill} volume={0.26} />
      <Sfx name="pop-in" from={cueSubtracts} volume={0.26} />
      <Sfx name="data-blip" from={cueExpansion} volume={0.2} />
      <Sfx name="thud-low" from={cueBends} volume={0.22} durationInFrames={24} />

      {/* P3 SFX */}
      <Sfx name="slide" from={cueBowl} volume={0.2} durationInFrames={30} />
      <Sfx name="swish" from={cuePerpendicular} volume={0.26} />
      <Sfx name="tick-digital" from={cueZigzags} volume={0.2} durationInFrames={24} />
      <Sfx name="data-blip" from={cueOscillator} volume={0.24} />

      {/* ============ PARAGRAPH 2: Why minus the gradient points downhill ============ */}
      <SceneBeat window={p2Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Graph panel (starts centered, reframes left on "subtracts") */}
          <div
            style={{
              position: "absolute",
              top: 78,
              left: graphLeft,
              width: 980,
              height: 660,
              transform: `scale(${interpolate(subtractsP, [0, 1], [1, 0.97])})`,
              transformOrigin: "center center",
            }}
          >
            <svg viewBox="0 0 980 660" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              {/* Axes */}
              <Arrow2D x1={82} y1={592} x2={936} y2={592} color="rgba(168, 184, 206, 0.65)" strokeWidth={2.4} headSize={12} />
              <Arrow2D x1={82} y1={592} x2={82} y2={76} color="rgba(168, 184, 206, 0.65)" strokeWidth={2.4} headSize={12} />
              <text x="928" y="628" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="22" fontWeight={700} textAnchor="end">
                θ
              </text>
              <text x="66" y="80" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="22" fontWeight={700} textAnchor="end">
                L(θ)
              </text>

              {/* Loss curve */}
              <path d={CURVE_D} fill="none" stroke={TOKENS.colors.accent} strokeWidth="5" strokeLinecap="round" />
              <text x="634" y="558" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700} textAnchor="middle">
                minimum
              </text>
              <line x1="620" y1="520" x2="620" y2="592" stroke="rgba(168, 184, 206, 0.3)" strokeWidth="2" strokeDasharray="5 6" />

              {/* Curvature wedge between tangent prediction and true curve (on "bends") */}
              {wedgeProgress > 0.01 ? (
                <g opacity={wedgeProgress}>
                  <polygon points={WEDGE_POLY} fill="rgba(251, 113, 133, 0.16)" />
                  <line
                    x1={DOT2.x}
                    y1={DOT2.y}
                    x2={TANGENT_EXT_END.x}
                    y2={TANGENT_EXT_END.y}
                    stroke={TOKENS.colors.accentWarm}
                    strokeWidth="3"
                    strokeDasharray="10 8"
                    strokeLinecap="round"
                    opacity={wedgeDraw}
                  />
                  <path
                    d={`M ${WEDGE_END_X - 6} ${(WEDGE_TANGENT_END_Y - 2).toFixed(1)} L ${WEDGE_END_X} ${WEDGE_TANGENT_END_Y.toFixed(1)} L ${WEDGE_END_X + 6} ${(WEDGE_TANGENT_END_Y - 2).toFixed(1)}`}
                    fill="none"
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth="3"
                    strokeLinecap="round"
                    opacity={wedgeDraw}
                  />
                  <text
                    x="548"
                    y={WEDGE_TANGENT_END_Y - 20}
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="18"
                    fontWeight={700}
                    textAnchor="start"
                    opacity={wedgeDraw}
                  >
                    higher-order drift
                  </text>
                  <text
                    x="418"
                    y={lossY(450) - 34}
                    fill={TOKENS.colors.accentWarm}
                    fontFamily={TOKENS.fonts.handwritten}
                    fontSize="32"
                    fontWeight={700}
                    textAnchor="start"
                    opacity={wedgeDraw}
                  >
                    linear prediction breaks
                  </text>
                </g>
              ) : null}

              {/* Tangent line through the initial dot */}
              {uphillP > 0.01 ? (
                <line
                  x1={TAN_A.x}
                  y1={TAN_A.y}
                  x2={TAN_A.x + (TAN_B.x - TAN_A.x) * tangentDraw}
                  y2={TAN_A.y + (TAN_B.y - TAN_A.y) * tangentDraw}
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity={uphillP}
                />
              ) : null}

              {/* +∇L and −∇L arrows */}
              {uphillP > 0.01 ? (
                <g>
                  <Arrow2D
                    x1={DOT1.x}
                    y1={DOT1.y}
                    x2={interpolate(uphillP, [0, 1], [DOT1.x, UPHILL_END.x])}
                    y2={interpolate(uphillP, [0, 1], [DOT1.y, UPHILL_END.y])}
                    color={TOKENS.colors.accentRose}
                    strokeWidth={5}
                    headSize={17}
                    opacity={uphillP}
                  />
                  <Arrow2D
                    x1={DOT1.x}
                    y1={DOT1.y}
                    x2={interpolate(uphillP, [0, 1], [DOT1.x, DOWNHILL_END.x])}
                    y2={interpolate(uphillP, [0, 1], [DOT1.y, DOWNHILL_END.y])}
                    color={TOKENS.colors.accent}
                    strokeWidth={5}
                    headSize={17}
                    opacity={uphillP}
                  />
                  <text x={UPHILL_END.x - 22} y={UPHILL_END.y - 14} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800} textAnchor="end" opacity={uphillP}>
                    +∇L uphill
                  </text>
                  <text x={DOWNHILL_END.x + 14} y={DOWNHILL_END.y + 34} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800} textAnchor="start" opacity={uphillP}>
                    −∇L descent
                  </text>
                </g>
              ) : null}

              {/* One gradient step taken on "subtracts" */}
              {subtractsP > 0.01 ? (
                <g opacity={subtractsP}>
                  <line
                    x1={DOT1.x}
                    y1={DOT1.y}
                    x2={DOT2.x}
                    y2={DOT2.y}
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="7 6"
                  />
                  <ParamDot cx={DOT2.x} cy={DOT2.y} r={8.5} color={TOKENS.colors.accentEmerald} glow="rgba(52, 211, 153, 0.24)" />
                  <text x={DOT2.x + 16} y={DOT2.y + 34} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                    θₜ₊₁
                  </text>
                  <text x={DOT2.x - 58} y={DOT2.y - 20} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700} textAnchor="end">
                    −η∇L
                  </text>
                </g>
              ) : null}

              {/* Initial parameter dot */}
              <ParamDot
                cx={DOT1.x}
                cy={DOT1.y}
                r={9.5 * dotPulse}
                color={TOKENS.colors.textPrimary}
                glow="rgba(56, 189, 248, 0.24)"
              />
              {parameterP > 0.01 ? (
                <text
                  x={DOT1.x - 2}
                  y={DOT1.y + 52}
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize="19"
                  fontWeight={800}
                  textAnchor="middle"
                  opacity={parameterP}
                >
                  θₜ
                </text>
              ) : null}
            </svg>
          </div>

          {/* Right analysis column (mounts on "subtracts") */}
          {subtractsP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1062,
                top: 150,
                width: 664,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                opacity: subtractsP,
                transform: `translateY(${interpolate(subtractsP, [0, 1], [22, 0])}px)`,
              }}
            >
              <EquationBlock
                tex={String.raw`\theta_{t+1} = \theta_t - \eta\,\nabla L(\theta_t)`}
                eyebrow="THE UPDATE RULE"
                tone="cyan"
                size={48}
                framed
                glow
                style={{ width: 664, alignItems: "center" }}
              />
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span style={{ color: TOKENS.colors.accent }}>step = η</span>
                <span>×</span>
                <span style={{ color: TOKENS.colors.accentRose }}>direction = −∇L</span>
              </div>

              <div
                style={{
                  width: 664,
                  minHeight: 236,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 16,
                  paddingTop: 6,
                }}
              >
                {expansionP > 0.01 ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                      ...slideUpStyle(frame, fps, cueExpansion, 14),
                    }}
                  >
                    <Pill tone="emerald" size="md">
                      1st order: drop guaranteed
                    </Pill>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 23,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                        backgroundColor: "rgba(56, 189, 248, 0.08)",
                        border: "1px solid rgba(56, 189, 248, 0.3)",
                        borderRadius: 12,
                        padding: "8px 20px",
                      }}
                    >
                      ΔL ≈ ∇L · Δθ
                    </div>
                  </div>
                ) : null}
                {bendsP > 0.01 ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      ...slideUpStyle(frame, fps, cueBends, 14),
                    }}
                  >
                    <Pill tone="rose" size="md">
                      higher order: not promised
                    </Pill>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.sans,
                        fontSize: 19,
                        color: TOKENS.colors.textSecondary,
                        textAlign: "center",
                      }}
                    >
                      strictly local: once the step is large or the curve bends, the guarantee fades
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ============ PARAGRAPH 3: Curvature and the condition number ============ */}
      <SceneBeat window={p3Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Contour plot (starts centered, reframes left on "oscillator") */}
          <div
            style={{
              position: "absolute",
              top: 62,
              left: plotLeft,
              width: 980,
              height: 840,
              transform: `scale(${plotScale * introP3})`,
              transformOrigin: "center center",
            }}
          >
            <svg viewBox="0 0 980 840" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              {/* Valley axis */}
              <line
                x1={PLOT_C.x - AXIS_U.x * 440}
                y1={PLOT_C.y - AXIS_U.y * 440}
                x2={PLOT_C.x + AXIS_U.x * 440}
                y2={PLOT_C.y + AXIS_U.y * 440}
                stroke="rgba(168, 184, 206, 0.32)"
                strokeWidth="2"
                strokeDasharray="9 9"
              />
              {/* Nested elliptical contours */}
              <g transform={`rotate(-28 ${PLOT_C.x} ${PLOT_C.y})`} fill="none">
                {CONTOUR_RINGS.map((ring, idx) => (
                  <ellipse
                    key={idx}
                    cx={PLOT_C.x}
                    cy={PLOT_C.y}
                    rx={ring.rx * ring.scale}
                    ry={ring.ry * ring.scale}
                    stroke={idx % 2 === 0 ? "rgba(56, 189, 248, 0.55)" : "rgba(245, 158, 11, 0.42)"}
                    strokeWidth={ring.sw}
                  />
                ))}
              </g>
              {/* Minimum marker */}
              <circle cx={PLOT_C.x} cy={PLOT_C.y} r="7" fill={TOKENS.colors.accentEmerald} />
              <text x={PLOT_C.x + 14} y={PLOT_C.y + 28} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                θ*
              </text>

              {/* Curvature labels on "bowl" */}
              {bowlP > 0.01 ? (
                <g opacity={bowlP}>
                  <text
                    x={PLOT_C.x - AXIS_V.x * 196 - 8}
                    y={PLOT_C.y - AXIS_V.y * 196 - 8}
                    fill={TOKENS.colors.accentWarm}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="19"
                    fontWeight={800}
                    textAnchor="middle"
                  >
                    steep walls · λmax
                  </text>
                  <text
                    x={PLOT_C.x - AXIS_U.x * 278}
                    y={PLOT_C.y - AXIS_U.y * 278 - 18}
                    fill={TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="19"
                    fontWeight={800}
                    textAnchor="middle"
                  >
                    flat floor · λmin
                  </text>
                  <g transform={`translate(${780}, ${74})`}>
                    <rect x="0" y="0" width="156" height="42" rx="21" fill="rgba(56, 189, 248, 0.1)" stroke="rgba(56, 189, 248, 0.4)" strokeWidth="1.5" />
                    <text x="78" y="28" textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={800}>
                      quadratic bowl
                    </text>
                  </g>
                </g>
              ) : null}

              {/* Zigzag gradient descent trajectory on "zigzags" */}
              {zigzagProgress > 0.001 ? (
                <g>
                  <path
                    d={GD_PATH_D}
                    fill="none"
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - zigzagProgress}
                  />
                  {GD_PATH_POINTS.map(([x, y], idx) => {
                    const dotT = idx / (GD_PATH_POINTS.length - 1);
                    const visible = zigzagProgress >= dotT - 0.001;
                    if (!visible || idx === 0) {
                      return null;
                    }
                    return (
                      <circle
                        key={idx}
                        cx={x}
                        cy={y}
                        r={idx === GD_PATH_POINTS.length - 1 ? 7 : 4.5}
                        fill={idx === GD_PATH_POINTS.length - 1 ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary}
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                    );
                  })}
                </g>
              ) : null}

              {/* Start dot */}
              <ParamDot cx={DOT3_X} cy={DOT3_Y} r={9} color={TOKENS.colors.textPrimary} glow="rgba(56, 189, 248, 0.22)" />
              <text x={DOT3_X - 34} y={DOT3_Y - 22} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700} textAnchor="end">
                start
              </text>

              {/* Gradient perpendicular to the valley on "perpendicular" */}
              {perpendicularP > 0.01 ? (
                <g>
                  <RightAngleMark
                    x={DOT3_X}
                    y={DOT3_Y}
                    dirX={-AXIS_V.x}
                    dirY={-AXIS_V.y}
                    size={18}
                    color={TOKENS.colors.accentWarm}
                    opacity={perpendicularP}
                  />
                  <Arrow2D
                    x1={DOT3_X}
                    y1={DOT3_Y}
                    x2={interpolate(perpendicularP, [0, 1], [DOT3_X, DOT3_X + GRAD_OUT.x * 165])}
                    y2={interpolate(perpendicularP, [0, 1], [DOT3_Y, DOT3_Y + GRAD_OUT.y * 165])}
                    color={TOKENS.colors.accentWarm}
                    strokeWidth={5}
                    headSize={17}
                    opacity={perpendicularP}
                  />
                  <Arrow2D
                    x1={DOT3_X}
                    y1={DOT3_Y}
                    x2={interpolate(perpendicularP, [0, 1], [DOT3_X, DOT3_X + GRAD_DOWN.x * 165])}
                    y2={interpolate(perpendicularP, [0, 1], [DOT3_Y, DOT3_Y + GRAD_DOWN.y * 165])}
                    color={TOKENS.colors.accent}
                    strokeWidth={5}
                    headSize={17}
                    opacity={perpendicularP}
                  />
                  <text
                    x={DOT3_X + GRAD_OUT.x * 190 - 20}
                    y={DOT3_Y + GRAD_OUT.y * 190}
                    fill={TOKENS.colors.accentWarm}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="19"
                    fontWeight={800}
                    textAnchor="end"
                    opacity={perpendicularP}
                  >
                    ∇L ⊥ valley
                  </text>
                  <text
                    x={DOT3_X + GRAD_DOWN.x * 182 + 12}
                    y={DOT3_Y + GRAD_DOWN.y * 182 + 8}
                    fill={TOKENS.colors.accent}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize="19"
                    fontWeight={800}
                    textAnchor="start"
                    opacity={perpendicularP}
                  >
                    −∇L
                  </text>
                </g>
              ) : null}

              {/* Axis helper labels */}
              <text x={PLOT_C.x + AXIS_U.x * 458} y={PLOT_C.y + AXIS_U.y * 458 - 10} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700} textAnchor="middle">
                valley floor
              </text>
              {/* Zigzag caption */}
              {zigzagProgress > 0.35 ? (
                <text
                  x={150}
                  y={752}
                  fill={TOKENS.colors.accentRose}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize="18"
                  fontWeight={700}
                  opacity={fadeIn(frame, cueZigzags + 18, 14)}
                >
                  zigzag: creep along the floor, waste motion on walls
                </text>
              ) : null}
            </svg>
          </div>

          {/* Right analysis stack (mounts on "oscillator", pushes plot left) */}
          {oscillatorP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1050,
                top: 150,
                width: 664,
                display: "flex",
                flexDirection: "column",
                gap: 20,
                opacity: oscillatorP,
                transform: `translateY(${interpolate(oscillatorP, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card tone="amber" padding={24} style={{ width: 664 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 22,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      Condition number
                    </span>
                    <Latex
                      tex={String.raw`\kappa = \frac{\lambda_{\max}}{\lambda_{\min}}`}
                      display
                      size={44}
                      color={TOKENS.colors.textPrimary}
                      align="left"
                    />
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 246 }}>
                    <div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentWarm, marginBottom: 5 }}>
                        λmax · steep wall
                      </div>
                      <div style={{ height: 15, width: "100%", borderRadius: 999, backgroundColor: TOKENS.colors.accentWarm }} />
                    </div>
                    <div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentEmerald, marginBottom: 5 }}>
                        λmin · flat floor
                      </div>
                      <div style={{ height: 15, width: "14%", borderRadius: 999, backgroundColor: TOKENS.colors.accentEmerald }} />
                    </div>
                  </div>
                </div>
              </Card>

              <EquationBlock
                tex={String.raw`\frac{\kappa - 1}{\kappa + 1} \;\to\; 1`}
                eyebrow="WORST-CASE CONTRACTION PER STEP"
                caption="large condition number ⇒ each step barely shrinks the error"
                tone="amber"
                size={58}
                framed
                style={{ width: 664, alignItems: "center" }}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 20,
                  width: 664,
                  padding: "0 4px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <svg width="150" height="72" viewBox="0 0 150 72">
                    <line x1="4" y1="36" x2="146" y2="36" stroke="rgba(168, 184, 206, 0.35)" strokeWidth="2" strokeDasharray="5 5" />
                    <path
                      d={Array.from({ length: 61 }, (_, i) => {
                        const x = 6 + i * 2.3;
                        const y = 36 - Math.sin((i / 60) * Math.PI * 4) * 24 * Math.exp(-(i / 60) * 1.1);
                        return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
                      }).join(" ")}
                      fill="none"
                      stroke={TOKENS.colors.accent}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      harmonic oscillator analogy
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      an exact 1D model of the zigzag
                    </span>
                  </div>
                </div>
                <Pill tone="rose" size="md">
                  slow crawl
                </Pill>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
