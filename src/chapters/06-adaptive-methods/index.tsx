import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { Arrow2D, ParamDot } from "../../ui/gdViz";
import { Latex } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type TrackDef = {
  name: string;
  raw: number;
  rawW: number;
  base: number;
  ada: number;
  rms: number;
  adam: number;
};

const TRACKS: TrackDef[] = [
  { name: "sparse feature", raw: 3, rawW: 96, base: 190, ada: 470, rms: 390, adam: 405 },
  { name: "dense feature", raw: 48, rawW: 470, base: 190, ada: 92, rms: 214, adam: 236 },
  { name: "bias term", raw: 1, rawW: 40, base: 190, ada: 68, rms: 156, adam: 172 },
];

// P10 decay sparkline (AdaGrad effective step shrinks as accumulator grows)
const DECAY_POINTS = Array.from({ length: 40 }, (_, i) => {
  const t = i / 39;
  const x = 8 + t * 204;
  const y = 12 + 44 * (1 - 1 / Math.sqrt(1 + 9 * t));
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

// P10 bias-correction inset: uncorrected vs corrected estimate magnitude over steps 1..20
const BIAS_W = 232;
const BIAS_H = 118;
const BIAS_X0 = 30;
const BIAS_X1 = 224;
const BIAS_Y0 = 102;
const BIAS_Y1 = 16;
const biasCorrected = Array.from({ length: 20 }, (_, i) => {
  const t = i + 1;
  const x = BIAS_X0 + ((t - 1) / 19) * (BIAS_X1 - BIAS_X0);
  const y = BIAS_Y0 - (BIAS_Y0 - BIAS_Y1) * (1 - Math.pow(0.25, t));
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");
const biasUncorrected = Array.from({ length: 20 }, (_, i) => {
  const t = i + 1;
  const x = BIAS_X0 + ((t - 1) / 19) * (BIAS_X1 - BIAS_X0);
  const y = BIAS_Y0 - (BIAS_Y0 - BIAS_Y1) * (1 - Math.pow(0.88, t));
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

// P11 chart axis helpers
const CHART_X0 = 140;
const CHART_SPAN = 480;
const errorX = (v: number): number => CHART_X0 + (v / 0.6) * CHART_SPAN;

export const AdaptiveMethodsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipP10 = clips[0];
  const clipP11 = clips[1];
  const beatP10 = clipRange(clipP10, chapter.startFrame, 0, chapter.durationInFrames);
  const beatP11 = clipRange(clipP11, chapter.startFrame, 0, chapter.durationInFrames);

  // ---------- P10 cues ----------
  const p10Window = sceneWindow(frame, beatP10.start, beatP10.end, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });
  const cueSparse = cueFrame(clipP10, "sparse", Math.round(beatP10.duration * 0.34), chapter.startFrame);
  const cueMoving = cueFrame(clipP10, "moving", Math.round(beatP10.duration * 0.52), chapter.startFrame);
  const cueCorrects = cueFrame(clipP10, "corrects", Math.round(beatP10.duration * 0.74), chapter.startFrame);
  const cueDefault = cueFrame(clipP10, "default", Math.round(beatP10.duration * 0.8), chapter.startFrame);

  const sparseP = springAt(frame, fps, cueSparse, { damping: 17, stiffness: 130 });
  const sparseClamped = Math.max(0, Math.min(1, sparseP));
  const movingP = springAt(frame, fps, cueMoving, { damping: 17, stiffness: 130 });
  const correctsP = springAt(frame, fps, cueCorrects, { damping: 16, stiffness: 130 });
  const defaultP = springAt(frame, fps, cueDefault, { damping: 16, stiffness: 150 });

  // Gentle repeated sheen on the uniform SGD bars while the opening problem is framed.
  const uniformSweep = (((frame - beatP10.start) % 84) + 84) % 84 / 84;
  const windowSlide = progressBetween(frame, cueMoving + 6, cueMoving + 70);
  const windowStart = Math.round(windowSlide * 4);

  // ---------- P11 cues ----------
  const p11Window = sceneWindow(frame, beatP11.start, beatP11.end, { keepAtEnd: true });
  const cueDenominator = cueFrame(clipP11, "denominator", Math.round(beatP11.duration * 0.4), chapter.startFrame);
  const cueDecouples = cueFrame(clipP11, "decouples", Math.round(beatP11.duration * 0.51), chapter.startFrame);
  const trapFallback = Math.round(beatP11.duration * 0.62);
  const cueTrap = cueFrame(clipP11, "trap", trapFallback, chapter.startFrame, 1);
  const cueChoosing = cueFrame(clipP11, "choosing", Math.round(beatP11.duration * 0.9), chapter.startFrame);

  const denominatorP = springAt(frame, fps, cueDenominator, { damping: 17, stiffness: 130 });
  const decouplesP = springAt(frame, fps, cueDecouples, { damping: 17, stiffness: 130 });
  const trapP = springAt(frame, fps, cueTrap, { damping: 17, stiffness: 120 });
  const choosingP = springAt(frame, fps, cueChoosing, { damping: 16, stiffness: 160 });

  const driftProgress = progressBetween(frame, beatP11.start, beatP11.start + 420);
  const driftX = interpolate(driftProgress, [0, 1], [200, 104]);
  // Center the Trap 1 block while it is alone, then glide up as the Trap 2 band enters.
  const trapShift = interpolate(trapP, [0, 1], [167, 0]);
  const adamFill = (errorX(0.5) - CHART_X0) * Math.min(1, trapP);
  const gdFill = Math.max(5, (errorX(0.012) - CHART_X0) * Math.min(1, trapP));

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      {/* P10 SFX */}
      <Sfx name="slide" from={cueSparse} volume={0.22} durationInFrames={30} />
      <Sfx name="pop-in" from={cueMoving} volume={0.26} />
      <Sfx name="data-blip" from={cueCorrects} volume={0.24} />
      <Sfx name="magnetic-snap" from={cueDefault} volume={0.24} />

      {/* P11 SFX */}
      <Sfx name="slide" from={cueDenominator} volume={0.22} durationInFrames={30} />
      <Sfx name="magnetic-snap" from={cueDecouples} volume={0.24} />
      <Sfx name="data-blip" from={cueTrap} volume={0.24} />
      <Sfx name="chime-positive" from={cueChoosing} volume={0.2} durationInFrames={30} />

      {/* ================= PARAGRAPH 10: Per-parameter scaling, adaptivity & defaults ================= */}
      <SceneBeat window={p10Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* LEFT: per-parameter step tracks (alive from frame 0; centered until optimizer cards arrive) */}
          <div
            style={{
              position: "absolute",
              left: 24,
              top: 82,
              width: 820,
              height: 838,
              display: "flex",
              flexDirection: "column",
              transform: `translate(${interpolate(sparseClamped, [0, 1], [446, 0])}px, ${interpolate(sparseClamped, [0, 1], [61, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.12em", color: TOKENS.colors.accent }}>
              PER-PARAMETER STEP SIZES
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1.12,
                color: TOKENS.colors.textPrimary,
                marginTop: 8,
              }}
            >
              One step size doesn&apos;t fit every weight
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
              raw gradients differ wildly — the step should too
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 20, marginTop: 24 }}>
              {TRACKS.map((track, idx) => {
                const width =
                  track.base +
                  (track.ada - track.base) * sparseP +
                  (track.rms - track.ada) * movingP +
                  (track.adam - track.rms) * correctsP;
                const clampedWidth = Math.max(18, Math.min(480, width));
                const stepColor =
                  correctsP > 0.01
                    ? TOKENS.colors.accentEmerald
                    : movingP > 0.01
                      ? TOKENS.colors.accentEmerald
                      : sparseP > 0.01
                        ? idx === 0
                          ? TOKENS.colors.accentEmerald
                          : TOKENS.colors.accentWarm
                        : TOKENS.colors.accent;
                return (
                  <div
                    key={track.name}
                    style={{
                      padding: "22px 24px",
                      borderRadius: 18,
                      backgroundColor: "rgba(28, 40, 66, 0.62)",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                    }}
                  >
                    <div style={{ width: 168, flexShrink: 0, display: "flex", flexDirection: "column", gap: 6 }}>
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        {track.name}
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                        raw g = {track.raw}
                      </span>
                    </div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ width: 90, fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: TOKENS.colors.textMuted }}>
                          RAW GRAD
                        </span>
                        <div style={{ flex: 1, height: 14, borderRadius: 7, backgroundColor: "rgba(255, 255, 255, 0.05)", overflow: "hidden" }}>
                          <div style={{ width: track.rawW, height: 14, borderRadius: 7, backgroundColor: TOKENS.colors.accentWarm }} />
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span style={{ width: 90, fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", color: TOKENS.colors.textMuted }}>
                          ACTUAL STEP
                        </span>
                        <div style={{ flex: 1, height: 32, borderRadius: 16, backgroundColor: "rgba(255, 255, 255, 0.06)" }}>
                          <div
                            style={{
                              position: "relative",
                              width: clampedWidth,
                              height: 32,
                              borderRadius: 16,
                              backgroundColor: stepColor,
                              boxShadow: `0 0 18px ${stepColor}55`,
                              overflow: "hidden",
                            }}
                          >
                            {sparseP <= 0.01 ? (
                              <div
                                style={{
                                  position: "absolute",
                                  top: 0,
                                  bottom: 0,
                                  width: 54,
                                  left: -54 + uniformSweep * (clampedWidth + 54),
                                  background:
                                    "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))",
                                }}
                              />
                            ) : null}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Status slot */}
            <div style={{ position: "relative", height: 160, marginTop: 56 }}>
              <div style={{ position: "absolute", left: 0, top: 6, right: 286 }}>
                {correctsP > 0.01 ? (
                  <div style={slideUpStyle(frame, fps, cueCorrects, 14)}>
                    <Pill tone="emerald" size="md">
                      Adam: momentum + per-parameter scale
                    </Pill>
                    <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 12 }}>
                      First and second moments are bias-corrected, so each weight gets a well-scaled step from the start.
                    </div>
                  </div>
                ) : movingP > 0.01 ? (
                  <div style={slideUpStyle(frame, fps, cueMoving, 14)}>
                    <Pill tone="emerald" size="md">
                      RMSProp: moving window stabilizes steps
                    </Pill>
                    <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 12 }}>
                      Old squared gradients expire, so the per-weight scale stops collapsing.
                    </div>
                  </div>
                ) : sparseP > 0.01 ? (
                  <div style={slideUpStyle(frame, fps, cueSparse, 14)}>
                    <Pill tone="amber" size="md">
                      AdaGrad: accumulates forever → stalls
                    </Pill>
                    <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 12 }}>
                      Sparse features get large normalized steps at first, but the growing sum eventually freezes everyone.
                    </div>
                  </div>
                ) : (
                  <div>
                    <Pill tone="cyan" size="md">
                      plain SGD: one step size η for every weight
                    </Pill>
                    <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 12 }}>
                      A single learning rate ignores how each parameter&apos;s gradient behaves.
                    </div>
                  </div>
                )}
              </div>

              {/* Moving-window glyph (mounts on "moving") */}
              {movingP > 0.01 ? (
                <div style={{ position: "absolute", right: 0, top: 2, width: 266, ...slideUpStyle(frame, fps, cueMoving + 8, 12) }}>
                  <svg viewBox="0 0 266 96" style={{ width: 266, height: 96, display: "block", overflow: "visible" }}>
                    {[46, 28, 52, 22, 40, 34, 48, 30].map((h, i) => (
                      <rect
                        key={i}
                        x={10 + i * 24}
                        y={80 - h}
                        width="13"
                        height={h}
                        rx="4"
                        fill={i >= windowStart && i < windowStart + 3 ? TOKENS.colors.accentEmerald : "rgba(255, 255, 255, 0.16)"}
                      />
                    ))}
                    <rect
                      x={5 + windowStart * 24}
                      y="18"
                      width="70"
                      height="72"
                      rx="10"
                      fill="rgba(52, 211, 153, 0.07)"
                      stroke={TOKENS.colors.accentEmerald}
                      strokeWidth="2.4"
                    />
                  </svg>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.accentEmerald, marginTop: 4 }}>
                    moving window of recent g²
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* RIGHT: stacked optimizer cards */}
          <div style={{ position: "absolute", left: 880, top: 82, width: 856, height: 838 }}>
            {/* AdaGrad card (mounts on "sparse") */}
            {sparseP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 856,
                  height: 172,
                  opacity: sparseP,
                  transform: `translateY(${interpolate(sparseP, [0, 1], [24, 0])}px)`,
                }}
              >
                <Card tone="amber" padding={20} style={{ width: 856, height: 172, boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 18, height: "100%" }}>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                          AdaGrad
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                          accumulate all squared gradients
                        </span>
                      </div>
                      <Latex tex={String.raw`\frac{g}{\sqrt{\sum g^2}}`} display={false} size={38} color={TOKENS.colors.accentWarm} />
                    </div>
                    <div style={{ width: 236, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <svg viewBox="0 0 220 64" style={{ width: 220, height: 64, display: "block", overflow: "visible" }}>
                        <line x1="8" y1="56" x2="214" y2="56" stroke="rgba(168, 184, 206, 0.4)" strokeWidth="1.6" />
                        <path d={DECAY_POINTS} fill="none" stroke={TOKENS.colors.accentRose} strokeWidth="4" strokeLinecap="round" />
                        <text x="10" y="12" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="12" fontWeight={700}>
                          effective step over time
                        </text>
                      </svg>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                        accumulates forever → stalls
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            ) : null}

            {/* RMSProp card (mounts on "moving") */}
            {movingP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 184,
                  width: 856,
                  height: 172,
                  opacity: movingP,
                  transform: `translateY(${interpolate(movingP, [0, 1], [24, 0])}px)`,
                }}
              >
                <Card tone="emerald" padding={20} style={{ width: 856, height: 172, boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 18, height: "100%" }}>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                          RMSProp
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                          moving average of recent squares
                        </span>
                      </div>
                      <Latex tex={String.raw`\frac{g}{\sqrt{E[g^2]}}`} display={false} size={38} color={TOKENS.colors.accentEmerald} />
                    </div>
                    <div style={{ width: 236, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                      <svg viewBox="0 0 220 64" style={{ width: 220, height: 64, display: "block", overflow: "visible" }}>
                        {[30, 18, 34, 14, 26, 22, 32, 20].map((h, i) => (
                          <rect
                            key={i}
                            x={10 + i * 25}
                            y={58 - h}
                            width="14"
                            height={h}
                            rx="4"
                            fill="rgba(52, 211, 153, 0.32)"
                          />
                        ))}
                        <rect
                          x={5 + windowStart * 25}
                          y="8"
                          width="84"
                          height="54"
                          rx="10"
                          fill="rgba(52, 211, 153, 0.08)"
                          stroke={TOKENS.colors.accentEmerald}
                          strokeWidth="2.4"
                        />
                      </svg>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                        recent window → stays responsive
                      </span>
                    </div>
                  </div>
                </Card>
              </div>
            ) : null}

            {/* Adam card (mounts on "corrects") */}
            {correctsP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 368,
                  width: 856,
                  height: 350,
                  opacity: correctsP,
                  transform: `translateY(${interpolate(correctsP, [0, 1], [24, 0])}px) scale(${interpolate(correctsP, [0, 1], [0.97, 1])})`,
                  transformOrigin: "center center",
                }}
              >
                <Card tone="cyan" glow padding={20} style={{ width: 856, height: 350, boxSizing: "border-box" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      Adam
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.accent }}>
                      MOMENTUM + ADAPTIVE SCALING + BIAS CORRECTION
                    </span>
                  </div>
                  <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                      <Latex
                        tex={String.raw`m_t = \beta_1 m_{t-1} + (1 - \beta_1)\,g_t`}
                        display={false}
                        size={26}
                        color={TOKENS.colors.accent}
                      />
                      <Latex
                        tex={String.raw`v_t = \beta_2 v_{t-1} + (1 - \beta_2)\,g_t^2`}
                        display={false}
                        size={26}
                        color={TOKENS.colors.accent}
                      />
                      <div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.12)", margin: "4px 0" }} />
                      <Latex
                        tex={String.raw`\hat{m}_t = \frac{m_t}{1 - \beta_1^t} \qquad \hat{v}_t = \frac{v_t}{1 - \beta_2^t}`}
                        display={false}
                        size={27}
                        color={TOKENS.colors.accentEmerald}
                      />
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                        both moments start at zero → bias-corrected early
                      </span>
                    </div>
                    <div
                      style={{
                        width: 268,
                        padding: "8px 12px 10px",
                        borderRadius: 14,
                        backgroundColor: "rgba(15, 23, 42, 0.45)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        flexShrink: 0,
                      }}
                    >
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 800, color: TOKENS.colors.textSecondary, marginBottom: 2 }}>
                        BIAS CORRECTION · FIRST STEPS
                      </div>
                      <svg viewBox={`0 0 ${BIAS_W} ${BIAS_H}`} style={{ width: BIAS_W, height: BIAS_H, display: "block", overflow: "visible" }}>
                        <line x1={BIAS_X0} y1={BIAS_Y0} x2={BIAS_X1 + 6} y2={BIAS_Y0} stroke="rgba(168, 184, 206, 0.45)" strokeWidth="1.6" />
                        <line x1={BIAS_X0} y1={BIAS_Y0} x2={BIAS_X0} y2={BIAS_Y1 - 4} stroke="rgba(168, 184, 206, 0.45)" strokeWidth="1.6" />
                        <line x1={BIAS_X0} y1={BIAS_Y1} x2={BIAS_X1} y2={BIAS_Y1} stroke="rgba(168, 184, 206, 0.22)" strokeWidth="1.4" strokeDasharray="4 5" />
                        <path
                          d={biasUncorrected}
                          fill="none"
                          stroke={TOKENS.colors.accentRose}
                          strokeWidth="3"
                          strokeDasharray="6 5"
                          strokeLinecap="round"
                        />
                        <path
                          d={biasCorrected}
                          fill="none"
                          stroke={TOKENS.colors.accentEmerald}
                          strokeWidth="3.6"
                          strokeLinecap="round"
                        />
                        <text x={BIAS_X1} y={BIAS_Y1 - 6} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="11" fontWeight={700}>
                          target
                        </text>
                        <text x={BIAS_X0} y={BIAS_H + 2} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="11" fontWeight={700}>
                          1
                        </text>
                        <text x={BIAS_X1} y={BIAS_H + 2} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="11" fontWeight={700}>
                          steps
                        </text>
                      </svg>
                      <div style={{ display: "flex", justifyContent: "space-between", gap: 8, marginTop: 10 }}>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, color: TOKENS.colors.accentRose }}>
                          uncorrected
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                          corrected
                        </span>
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                        bias correction warms up early steps
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ) : null}

            {/* Defaults strip (mounts on "default") */}
            {defaultP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 732,
                  width: 856,
                  height: 88,
                  opacity: defaultP,
                  transform: `translateY(${interpolate(defaultP, [0, 1], [18, 0])}px)`,
                }}
              >
                <Card tone="neutral" padding={14} style={{ width: 856, height: 88, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.textSecondary, marginRight: 4 }}>
                    DEFAULTS
                  </span>
                  {[
                    { label: "α = 0.001", tone: "cyan" as SemanticTone },
                    { label: "β1 = 0.9", tone: "amber" as SemanticTone },
                    { label: "β2 = 0.999", tone: "amber" as SemanticTone },
                    { label: "ε = 1e-8", tone: "emerald" as SemanticTone },
                  ].map((item) => (
                    <Pill key={item.label} tone={item.tone} size="sm">
                      <span style={{ fontFamily: TOKENS.fonts.mono }}>{item.label}</span>
                    </Pill>
                  ))}
                  <span style={{ marginLeft: "auto", fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    Kingma &amp; Ba
                  </span>
                </Card>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* ================= PARAGRAPH 11: AdamW decoupling and the generalization catch ================= */}
      <SceneBeat window={p11Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${trapShift}px)` }}>
          {/* Header */}
          <div style={{ position: "absolute", left: 30, top: 62, display: "flex", alignItems: "baseline", gap: 18 }}>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, letterSpacing: "0.12em", color: TOKENS.colors.accentRose }}>
              TRAP 1 · WEIGHT DECAY VS L2
            </span>
            <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 36, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
              Adam looks safe — until you check the decay
            </span>
          </div>

          {/* LEFT: SGD/L2 + Adam distorted decay */}
          <div style={{ position: "absolute", left: 28, top: 132, width: 876, height: 444 }}>
            <Card tone="amber" padding={22} style={{ width: 876, height: 444, boxSizing: "border-box" }}>
              {/* Row A: SGD + L2 combined update */}
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.accentWarm }}>
                    SGD + L2 · ONE COMBINED UPDATE
                  </span>
                  <Latex
                    tex={String.raw`\theta \leftarrow \theta - \eta\,(g + \lambda\theta)`}
                    display={false}
                    size={36}
                    color={TOKENS.colors.accentWarm}
                  />
                  <Pill tone="cyan" size="sm">
                    SGD: L2 ≡ decay (LR-scaled)
                  </Pill>
                </div>
                <div style={{ width: 248, flexShrink: 0 }}>
                  <svg viewBox="0 0 248 116" style={{ width: 248, height: 116, display: "block", overflow: "visible" }}>
                    <line x1="216" y1="46" x2="36" y2="46" stroke="rgba(168, 184, 206, 0.3)" strokeWidth="2" />
                    <line x1="36" y1="22" x2="36" y2="70" stroke="rgba(168, 184, 206, 0.55)" strokeWidth="2.5" strokeDasharray="4 4" />
                    <text x="36" y="88" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                      0
                    </text>
                    <Arrow2D
                      x1={driftX - 22}
                      y1={46}
                      x2={Math.max(44, driftX - 76)}
                      y2={46}
                      color={TOKENS.colors.accentRose}
                      strokeWidth={3.2}
                      headSize={11}
                    />
                    <ParamDot cx={driftX} cy={46} r={8.5} color={TOKENS.colors.accentWarm} glow="rgba(245, 158, 11, 0.28)" />
                    <text x="126" y="40" textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                      −ηλθ pull
                    </text>
                    <text x="126" y="110" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                      weights drift toward zero
                    </text>
                  </svg>
                </div>
              </div>

              <div style={{ height: 1, backgroundColor: "rgba(255, 255, 255, 0.12)", margin: "16px 0" }} />

              {/* Row B: Adam + L2 distorted decay (mounts on "denominator") */}
              {denominatorP > 0.01 ? (
                <div style={{ display: "flex", alignItems: "center", gap: 22, ...slideUpStyle(frame, fps, cueDenominator, 14) }}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      padding: "8px 22px 10px",
                      borderRadius: 18,
                      border: `2px solid rgba(251, 113, 133, ${0.35 + 0.55 * denominatorP})`,
                      backgroundColor: "rgba(251, 113, 133, 0.08)",
                      boxShadow: `0 0 ${Math.round(32 * denominatorP)}px rgba(251, 113, 133, ${0.3 * denominatorP})`,
                      flexShrink: 0,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.accentRose, marginBottom: 2 }}>
                      ADAM + L2
                    </span>
                    <Latex
                      tex={String.raw`\frac{g + \lambda\theta}{\sqrt{\hat v}}`}
                      display={false}
                      size={40}
                      color={TOKENS.colors.accentRose}
                    />
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700, lineHeight: 1.15, color: TOKENS.colors.accentRose }}>
                      Adam: adaptive scaling distorts the decay
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                      The L2 pull sits inside the adaptive denominator, so each weight&apos;s decay depends on its gradient history.
                    </span>
                    <div>
                      <Pill tone="rose" size="sm">
                        λθ is rescaled per parameter
                      </Pill>
                    </div>
                  </div>
                </div>
              ) : null}
            </Card>
          </div>

          {/* RIGHT: classic weight decay vs L2 (alive from beat start; hands off to AdamW on "decouples") */}
          <div
            style={{
              position: "absolute",
              left: 928,
              top: 132,
              width: 804,
              height: 444,
              opacity: Math.max(0, 1 - decouplesP * 1.45),
              transform: `scale(${1 + Math.min(0.6, decouplesP) * 0.03})`,
              transformOrigin: "center center",
            }}
          >
            <Card tone="amber" padding={22} style={{ width: 804, height: 444, boxSizing: "border-box" }}>
              <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: 14 }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentWarm }}>
                  WEIGHT DECAY ≡ L2 · CLASSIC VIEW
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 31, fontWeight: 700, lineHeight: 1.1, color: TOKENS.colors.textPrimary }}>
                  Plain SGD sees one nudge, two ways
                </div>

                <div style={{ display: "flex", alignItems: "stretch", gap: 14, marginTop: 6 }}>
                  <div
                    style={{
                      flex: 1,
                      padding: "14px 16px",
                      borderRadius: 16,
                      backgroundColor: "rgba(245, 158, 11, 0.07)",
                      border: "1px solid rgba(245, 158, 11, 0.32)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.07em", color: TOKENS.colors.accentWarm }}>
                      WEIGHT DECAY · DIRECT SHRINK
                    </span>
                    <Latex
                      tex={String.raw`\theta \leftarrow (1 - \eta\lambda)\,\theta`}
                      display={false}
                      size={33}
                      color={TOKENS.colors.accentWarm}
                    />
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, lineHeight: 1.3, color: TOKENS.colors.textSecondary }}>
                      Every update shrinks the weights toward zero.
                    </span>
                  </div>
                  <div
                    style={{
                      width: 40,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 46,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    ≡
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "14px 16px",
                      borderRadius: 16,
                      backgroundColor: "rgba(56, 189, 248, 0.06)",
                      border: "1px solid rgba(56, 189, 248, 0.28)",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, letterSpacing: "0.07em", color: TOKENS.colors.accent }}>
                      L2 PENALTY · GRADIENT PULL
                    </span>
                    <Latex
                      tex={String.raw`g + \lambda\theta`}
                      display={false}
                      size={33}
                      color={TOKENS.colors.accent}
                    />
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, lineHeight: 1.3, color: TOKENS.colors.textSecondary }}>
                      Adding λθ to the gradient pulls weights toward zero too.
                    </span>
                  </div>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: "auto" }}>
                  <Pill tone="emerald" size="md">
                    same update for plain SGD
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    Decay strength is scaled by the learning rate η.
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* RIGHT: AdamW split update (mounts on "decouples") */}
          {decouplesP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 928,
                top: 132,
                width: 804,
                height: 444,
                opacity: decouplesP,
                transform: `translateY(${interpolate(decouplesP, [0, 1], [26, 0])}px) scale(${interpolate(decouplesP, [0, 1], [0.96, 1])})`,
                transformOrigin: "center center",
              }}
            >
              <Card tone="emerald" glow padding={22} style={{ width: 804, height: 444, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentEmerald }}>
                    ADAMW · SPLIT THE UPDATE
                  </span>
                  <Pill tone="emerald" size="sm">
                    decoupled
                  </Pill>
                </div>

                <div style={{ display: "flex", alignItems: "stretch", gap: 12, marginTop: 12 }}>
                  <div
                    style={{
                      width: 340,
                      padding: "10px 14px",
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 2,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.accent }}>
                      ADAPTIVE GRADIENT STEP
                    </span>
                    <Latex
                      tex={String.raw`-\eta\,\frac{\hat m}{\sqrt{\hat v} + \epsilon}`}
                      display={false}
                      size={30}
                      color={TOKENS.colors.accent}
                    />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                    +
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "10px 14px",
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 2,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.accentEmerald }}>
                      DIRECT WEIGHT DECAY
                    </span>
                    <Latex tex={String.raw`-\eta\,\lambda\,\theta`} display={false} size={32} color={TOKENS.colors.accentEmerald} />
                  </div>
                </div>

                {/* Split diagram */}
                <svg viewBox="0 0 760 136" style={{ width: 760, height: 136, display: "block", marginTop: 10, overflow: "visible" }}>
                  <rect x="8" y="14" width="246" height="42" rx="12" fill={TONE_STYLES.cyan.bg} stroke={TONE_STYLES.cyan.border} strokeWidth="1.5" />
                  <text x="131" y="41" textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={800}>
                    adaptive step · no decay
                  </text>
                  <rect x="8" y="82" width="246" height="42" rx="12" fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.border} strokeWidth="1.5" />
                  <text x="131" y="109" textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={800}>
                    −η λ θ · straight to θ
                  </text>

                  <Arrow2D x1={262} y1={35} x2={578} y2={60} color={TOKENS.colors.accent} strokeWidth={3.6} headSize={13} />
                  <Arrow2D x1={262} y1={103} x2={578} y2={80} color={TOKENS.colors.accentEmerald} strokeWidth={3.6} headSize={13} />

                  <circle cx="616" cy="68" r="38" fill={TOKENS.colors.surfaceElevated} stroke="rgba(255,255,255,0.42)" strokeWidth="2.5" />
                  <text x="616" y="78" textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize="34" fontWeight={700}>
                    θ
                  </text>
                  <text x="616" y="126" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                    weights
                  </text>
                </svg>

                <div style={{ marginTop: 6, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    decoupled weight decay — no denominator
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    Weight decay acts directly on the weights, independent of the adaptive gradient scale.
                  </span>
                </div>
              </Card>
            </div>
          ) : null}

          </div>

          {/* BOTTOM: Trap 2 generalization band (mounts on second "trap") */}
          {trapP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 614,
                width: 1700,
                height: 304,
                opacity: trapP,
                transform: `translateY(${interpolate(trapP, [0, 1], [26, 0])}px)`,
              }}
            >
              <Card tone="rose" padding={22} style={{ width: 1700, height: 304, boxSizing: "border-box" }}>
                <div style={{ display: "flex", gap: 22, height: "100%", alignItems: "center" }}>
                  <div style={{ width: 330, flexShrink: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, letterSpacing: "0.1em", color: TOKENS.colors.accentRose }}>
                      TRAP 2 · GENERALIZATION
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 31, fontWeight: 700, lineHeight: 1.12, color: TOKENS.colors.textPrimary }}>
                      Where training ends up
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                      Adaptive methods can converge faster yet land in a worse minimum.
                    </span>
                  </div>

                  <div style={{ width: 690, flexShrink: 0 }}>
                    <svg viewBox="0 0 680 180" style={{ width: 680, height: 180, display: "block", overflow: "visible" }}>
                      {/* Axis ticks */}
                      {[0, 0.2, 0.4, 0.6].map((tick) => (
                        <g key={tick}>
                          <line x1={errorX(tick)} y1="148" x2={errorX(tick)} y2="158" stroke="rgba(168, 184, 206, 0.55)" strokeWidth="2" />
                          <text x={errorX(tick)} y="176" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="14" fontWeight={700}>
                            {tick.toFixed(1)}
                          </text>
                        </g>
                      ))}
                      <line x1={CHART_X0} y1="148" x2={errorX(0.6) + 8} y2="148" stroke="rgba(168, 184, 206, 0.45)" strokeWidth="2" />
                      <text x="668" y="176" textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="13" fontWeight={700}>
                        test error
                      </text>

                      {/* Adam bar */}
                      <text x={CHART_X0 - 14} y="54" textAnchor="end" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="19" fontWeight={800}>
                        Adam
                      </text>
                      <rect x={CHART_X0} y="26" width={adamFill} height="42" rx="8" fill={TOKENS.colors.accentRose} />
                      <text x={CHART_X0 + adamFill + 10} y="54" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                        ≈ 0.50
                      </text>

                      {/* GD / SGD bar */}
                      <text x={CHART_X0 - 14} y="122" textAnchor="end" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="19" fontWeight={800}>
                        GD / SGD
                      </text>
                      <rect x={CHART_X0} y="94" width={gdFill} height="42" rx="8" fill={TOKENS.colors.accentEmerald} />
                      <text x={CHART_X0 + gdFill + 12} y="122" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                        ≈ 0.01
                      </text>
                    </svg>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textMuted, marginTop: -4 }}>
                      Wilson et al., 2017 · representative separable problem
                    </div>
                  </div>

                  <div style={{ flex: 1, height: "100%", display: "flex", flexDirection: "column", alignItems: "flex-end", justifyContent: "space-between" }}>
                    <div style={slideUpStyle(frame, fps, cueTrap + 6, 12)}>
                      <Pill tone="rose" size="md">
                        faster convergence ≠ better solution
                      </Pill>
                    </div>
                    {/* Rule strip mounts on "choosing" */}
                    <div style={{ height: 78, display: "flex", alignItems: "flex-end" }}>
                      {choosingP > 0.01 ? (
                        <div style={{ display: "flex", alignItems: "center", gap: 14, ...slideUpStyle(frame, fps, cueChoosing, 16) }}>
                          <div
                            style={{
                              width: 44,
                              height: 44,
                              borderRadius: 22,
                              backgroundColor: TOKENS.colors.accentEmerald,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              boxShadow: "0 0 24px rgba(52, 211, 153, 0.35)",
                              flexShrink: 0,
                            }}
                          >
                            <svg viewBox="0 0 24 24" width="24" height="24">
                              <path d="M5 12.5 L10 17.5 L19 7" fill="none" stroke="#0F172A" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          </div>
                          <Pill tone="emerald" size="md">
                            optimizer choice = empirical question
                          </Pill>
                        </div>
                      ) : null}
                    </div>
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
