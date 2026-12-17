import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { CodePanel } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { EquationBlock } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CODE_LINES: CodeLine[] = [
  { text: "for step in range(steps):", tone: "cyan" },
  { text: "    g = grad(loss, theta)", tone: "cyan", highlight: true },
  { text: "    theta = theta - lr * g", tone: "cyan", highlight: true },
  { text: "    if step % log_every == 0:" },
  { text: "        log(loss, theta)" },
];

const LEVERS: Array<{ label: string; hint: string; tone: SemanticTone }> = [
  { label: "direction", hint: "−∇L", tone: "cyan" },
  { label: "step size", hint: "η", tone: "amber" },
  { label: "noise", hint: "minibatch", tone: "rose" },
  { label: "memory", hint: "velocity", tone: "emerald" },
];

// Deterministic zigzag descent path inside the ravine panel (SVG viewBox 800×520).
const ZIGZAG_POINTS: Array<[number, number]> = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10;
  const baseX = 128 + 268 * t;
  const baseY = 402 - 144 * t;
  const amp = i === 0 ? 0 : 82 * Math.pow(1 - t, 0.85) * (i % 2 === 0 ? 1 : -1);
  return [baseX + 0.407 * amp, baseY + 0.913 * amp];
});
const ZIGZAG_D = ZIGZAG_POINTS.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
).join(" ");

const pointOnZigzag = (t: number): [number, number] => {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (ZIGZAG_POINTS.length - 1);
  const idx = Math.min(ZIGZAG_POINTS.length - 2, Math.floor(scaled));
  const local = scaled - idx;
  const a = ZIGZAG_POINTS[idx];
  const b = ZIGZAG_POINTS[idx + 1];
  return [a[0] + (b[0] - a[0]) * local, a[1] + (b[1] - a[1]) * local];
};

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const cueStudent = cueFrame(clip, "student", Math.round(beat.duration * 0.12), chapter.startFrame);
  const cueSimple = cueFrame(clip, "simple", Math.round(beat.duration * 0.34), chapter.startFrame);
  const cueLandscape = cueFrame(clip, "landscape", Math.round(beat.duration * 0.53), chapter.startFrame);
  const cueGeometry = cueFrame(clip, "geometry", Math.round(beat.duration * 0.68), chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const studentP = springAt(frame, fps, cueStudent);
  const simpleP = springAt(frame, fps, cueSimple, { damping: 19, stiffness: 120 });
  const landscapeP = springAt(frame, fps, cueLandscape, { damping: 18, stiffness: 130 });
  const geometryP = springAt(frame, fps, cueGeometry);

  const heroTx = interpolate(simpleP, [0, 1], [0, -432]);
  const heroTy = interpolate(simpleP, [0, 1], [0, -42]) + interpolate(geometryP, [0, 1], [-8, 0]);
  const heroScale = interpolate(simpleP, [0, 1], [1, 0.82]);
  const introScale = interpolate(frame, [0, 20], [0.985, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const zigzagProgress = progressBetween(
    frame,
    cueLandscape + 14,
    Math.max(cueLandscape + 60, beat.end - 24)
  );
  const [particleX, particleY] = pointOnZigzag(zigzagProgress);
  const noteOpacity = fadeIn(frame, cueLandscape + 8, 16);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="slide" from={cueStudent} volume={0.22} durationInFrames={36} />
      <Sfx name="pop-in" from={cueSimple} volume={0.28} />
      <Sfx name="thud-low" from={cueLandscape} volume={0.24} durationInFrames={24} />
      <Sfx name="data-blip" from={cueGeometry} volume={0.26} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Ambient blueprint contour rings (frame-0 alive, decorative only) */}
          <svg
            viewBox="0 0 1760 972"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          >
            <g transform="rotate(-18 1300 450)" fill="none">
              <ellipse cx="1300" cy="450" rx="340" ry="170" stroke="rgba(56, 189, 248, 0.12)" strokeWidth="2" />
              <ellipse cx="1300" cy="450" rx="250" ry="122" stroke="rgba(245, 158, 11, 0.10)" strokeWidth="2" />
              <ellipse cx="1300" cy="450" rx="160" ry="76" stroke="rgba(56, 189, 248, 0.09)" strokeWidth="2" />
            </g>
          </svg>

          {/* Single-line thesis title */}
          <div
            style={{
              position: "absolute",
              top: 34,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SectionTitle
              eyebrow="GRADIENT DESCENT, EXPLAINED"
              title="The most expensive loop in AI"
              tone="cyan"
              align="center"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Centered hero: five-line loop + update rule */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              bottom: 74,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 32,
                transform: `translate(${heroTx}px, ${heroTy}px) scale(${heroScale * introScale})`,
                transformOrigin: "center center",
              }}
            >
              {/* Code plate */}
              <div
                style={{
                  position: "relative",
                  width: 566,
                  transform: `scale(${interpolate(studentP, [0, 1], [0.985, 1])})`,
                }}
              >
                <CodePanel
                  title="train.py"
                  badge="THE WHOLE LOOP"
                  tone="cyan"
                  lines={CODE_LINES}
                  revealProgress={1}
                  fontSize={22}
                />
                <div
                  style={{
                    position: "absolute",
                    top: -46,
                    right: 4,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    whiteSpace: "nowrap",
                    opacity: studentP,
                    transform: `translateY(${interpolate(studentP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  five lines. that&apos;s it.
                  <span style={{ color: TOKENS.colors.textSecondary, marginLeft: 10 }}>↘</span>
                </div>
              </div>

              {/* Update equation plate */}
              <div style={{ position: "relative", width: 536 }}>
                <EquationBlock
                  tex={String.raw`\theta \leftarrow \theta - \eta\,\nabla L(\theta)`}
                  eyebrow="THE UPDATE RULE"
                  caption="one gradient, one step size, repeat"
                  tone="cyan"
                  size={48}
                  framed
                  glow
                  style={{ width: 536, alignItems: "center" }}
                />
                {simpleP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: -62,
                      display: "flex",
                      justifyContent: "center",
                      ...slideUpStyle(frame, fps, cueSimple, 12),
                    }}
                  >
                    <Pill tone="cyan" size="md">
                      formula: easy
                    </Pill>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Ravine contour panel revealed on "landscape" */}
          {landscapeP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 934,
                top: 166,
                width: 790,
                height: 528,
                opacity: landscapeP,
                transform: `translateY(${interpolate(landscapeP, [0, 1], [22, 0])}px) scale(${interpolate(landscapeP, [0, 1], [0.94, 1])})`,
                transformOrigin: "center center",
              }}
            >
              <svg viewBox="0 0 800 520" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                <g transform="rotate(-24 410 258)" fill="none">
                  {[
                    { rx: 348, ry: 116, tone: "rose" as SemanticTone, sw: 2.6 },
                    { rx: 268, ry: 89, tone: "amber" as SemanticTone, sw: 2.4 },
                    { rx: 194, ry: 64, tone: "rose" as SemanticTone, sw: 2.2 },
                    { rx: 128, ry: 42, tone: "amber" as SemanticTone, sw: 2 },
                    { rx: 70, ry: 23, tone: "emerald" as SemanticTone, sw: 2 },
                  ].map((ring, idx) => (
                    <ellipse
                      key={idx}
                      cx="410"
                      cy="258"
                      rx={ring.rx}
                      ry={ring.ry}
                      stroke={TONE_STYLES[ring.tone].main}
                      strokeWidth={ring.sw}
                      opacity={0.62 - idx * 0.06}
                    />
                  ))}
                </g>
                {/* Valley axis */}
                <line
                  x1="68"
                  y1="438"
                  x2="742"
                  y2="138"
                  stroke="rgba(245, 158, 11, 0.45)"
                  strokeWidth="2"
                  strokeDasharray="8 8"
                />
                {/* Zigzagging descent path */}
                <path
                  d={ZIGZAG_D}
                  fill="none"
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - zigzagProgress}
                />
                {zigzagProgress > 0.005 ? (
                  <g>
                    <circle cx={particleX} cy={particleY} r="21" fill="rgba(52, 211, 153, 0.22)" />
                    <circle
                      cx={particleX}
                      cy={particleY}
                      r="8.5"
                      fill={TOKENS.colors.accentEmerald}
                      stroke="#0F172A"
                      strokeWidth="2.4"
                    />
                  </g>
                ) : null}
                <text
                  x="394"
                  y="266"
                  textAnchor="middle"
                  fill={TOKENS.colors.textMuted}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize="15"
                  fontWeight={700}
                  letterSpacing="0.08em"
                >
                  MINIMUM
                </text>
                {/* Axis labels */}
                <text
                  x="18"
                  y="470"
                  fill={TOKENS.colors.textMuted}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize="16"
                  fontWeight={700}
                >
                  θ₂
                </text>
                <text
                  x="748"
                  y="132"
                  fill={TOKENS.colors.textMuted}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize="16"
                  fontWeight={700}
                >
                  θ₁
                </text>
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 34,
                  bottom: -2,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  opacity: noteOpacity,
                  whiteSpace: "nowrap",
                }}
              >
                same loop, wild landscape
              </div>
            </div>
          ) : null}

          {/* Four levers revealed on "geometry" */}
          <div
            style={{
              position: "absolute",
              left: 150,
              right: 150,
              top: 760,
              display: "grid",
              gridTemplateColumns: "repeat(4, 1fr)",
              gap: 22,
            }}
          >
            {LEVERS.map((lever, idx) => {
              const p = springAt(frame, fps, cueGeometry + idx * 5);
              if (p <= 0.01) {
                return null;
              }
              const t = TONE_STYLES[lever.tone];
              return (
                <div
                  key={lever.label}
                  style={{
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 20px",
                    borderRadius: 18,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${t.border}`,
                    boxShadow: `0 0 26px ${t.glow}, 0 12px 26px rgba(0, 0, 0, 0.25)`,
                  }}
                >
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 11,
                      backgroundColor: t.bg,
                      border: `1px solid ${t.border}`,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: t.main,
                      flexShrink: 0,
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 24,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        lineHeight: 1.1,
                      }}
                    >
                      {lever.label}
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.05em",
                        color: t.main,
                      }}
                    >
                      {lever.hint}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
