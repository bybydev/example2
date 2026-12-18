import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { Latex } from "../../ui/math";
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
import type { ChapterComponentProps } from "../index";

const C = TOKENS.colors;

const reveal = (p: number, dy = 18, scaleFrom = 0.97): React.CSSProperties => {
  const q = Math.max(0, Math.min(1, p));
  return {
    opacity: q,
    transform: `translateY(${interpolate(q, [0, 1], [dy, 0])}px) scale(${interpolate(
      q,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (value: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, value));

const CANDIDATES = [
  { token: "blue", p: 0.72 },
  { token: "dark", p: 0.14 },
  { token: "clear", p: 0.07 },
  { token: "cold", p: 0.04 },
  { token: "warm", p: 0.03 },
];

const STEERING = [
  {
    title: "Demonstrations",
    detail: "Prompt → helpful response pairs",
    tone: "amber" as const,
    icon: "▤",
  },
  {
    title: "Human preferences",
    detail: "People rank A vs. B answers",
    tone: "amber" as const,
    icon: "⚖",
  },
  {
    title: "Verifiable rewards",
    detail: "Checkable answers score the trace",
    tone: "emerald" as const,
    icon: "✓",
  },
];

const STAGES = [
  {
    num: "01",
    title: "Pretraining",
    detail: "Predict the next token across trillions of words.",
    tag: "BASE MODEL",
    tone: "cyan" as const,
  },
  {
    num: "02",
    title: "Post-Training",
    detail: "Shape behavior with demos and human preferences.",
    tag: "ASSISTANT",
    tone: "amber" as const,
  },
  {
    num: "03",
    title: "Reasoning RL",
    detail: "Reward traces that verifiably reach correct answers.",
    tag: "REASONER",
    tone: "emerald" as const,
  },
];

/**
 * Full-canvas hook: opens on an alive next-token prediction console, then reframes through
 * loss → base model → steering signals → the three-stage training pipeline.
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const beat = clipRange(firstClip, chapter.startFrame, 0, chapter.durationInFrames);
  const tokenCue = cueFrame(firstClip, "token", 118, chapter.startFrame);
  const objectiveCue = cueFrame(firstClip, "objective", 318, chapter.startFrame);
  const preferencesCue = cueFrame(firstClip, "preferences", 445, chapter.startFrame);
  const pipelineCue = cueFrame(firstClip, "pipeline", 680, chapter.startFrame);

  // Frame 0 is visibly alive (no fade-in), and the final frame stays calm under the brand-sting wipe.
  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const tokenSpring = springAt(frame, fps, tokenCue, { damping: 16, stiffness: 150 });
  const objectiveReveal = springAt(frame, fps, objectiveCue, { damping: 18, stiffness: 140 });
  const pipelineReveal = springAt(frame, fps, pipelineCue, { damping: 18, stiffness: 135 });

  const consoleFade = interpolate(frame, [objectiveCue, objectiveCue + 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lossFade = interpolate(frame, [preferencesCue, preferencesCue + 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const modelFade = interpolate(frame, [pipelineCue, pipelineCue + 12], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showConsole = frame < objectiveCue + 14;
  const showLoss = frame >= objectiveCue && frame < preferencesCue + 14;
  const showModelPhase = frame >= objectiveCue && frame < pipelineCue + 14;
  const showPipeline = frame >= pipelineCue;

  const barScale = 0.66 + 0.34 * tokenSpring;
  const slotFilled = frame >= tokenCue;
  const lossCurve = progressBetween(frame, objectiveCue + 6, objectiveCue + 54);
  const caretPulse = 0.35 + 0.65 * Math.abs(Math.sin(frame * 0.14));
  const slotPulse = 0.5 + 0.5 * Math.sin(frame * 0.11);
  const sheenT = (frame % 84) / 84;
  const steeringPulse = 0.5 + 0.5 * Math.sin(frame * 0.1);
  const tokenChipStyle: React.CSSProperties = {
    height: 74,
    padding: "0 26px",
    borderRadius: 18,
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: TOKENS.fonts.mono,
    fontSize: 30,
    fontWeight: 700,
    color: C.textPrimary,
    backgroundColor: "rgba(56, 189, 248, 0.11)",
    border: "1.5px solid rgba(56, 189, 248, 0.38)",
    boxShadow: "0 10px 24px rgba(0, 0, 0, 0.24)",
  };

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="data-blip" from={tokenCue} volume={0.28} />
      <Sfx name="slide" from={objectiveCue} volume={0.24} durationInFrames={30} />
      <Sfx name="pop-in" from={preferencesCue} volume={0.28} />
      <Sfx name="chime-positive" from={pipelineCue} volume={0.26} durationInFrames={36} />

      <SceneBeat
        window={window}
        style={{ alignItems: "stretch", justifyContent: "flex-start" }}
      >
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ============ OPENING CONSOLE (frame 0 alive) ============ */}
          {showConsole ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: consoleFade,
                transform: `translateY(${interpolate(consoleFade, [0, 1], [-18, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 44,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                NEXT-TOKEN PREDICTION
              </div>

              {/* Sentence strip + prediction slot */}
              <div
                style={{
                  position: "absolute",
                  top: 126,
                  left: 0,
                  width: 1760,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                {["The", "sky", "is"].map((word) => (
                  <div key={word} style={tokenChipStyle}>
                    {word}
                  </div>
                ))}
                <div
                  style={{
                    ...tokenChipStyle,
                    minWidth: 150,
                    color: slotFilled ? C.textPrimary : TOKENS.colors.textMuted,
                    border: slotFilled
                      ? `2px solid ${TONE_STYLES.cyan.main}`
                      : `2px dashed rgba(56, 189, 248, ${(0.35 + 0.35 * slotPulse).toFixed(3)})`,
                    backgroundColor: slotFilled
                      ? "rgba(56, 189, 248, 0.2)"
                      : "rgba(15, 23, 42, 0.5)",
                    boxShadow: slotFilled
                      ? `0 0 ${26 + tokenSpring * 20}px ${TONE_STYLES.cyan.glow}`
                      : `0 0 ${8 + 12 * slotPulse}px rgba(56, 189, 248, 0.28)`,
                    transform: `scale(${1 + (slotFilled ? 0.04 * tokenSpring : 0)})`,
                  }}
                >
                  {slotFilled ? (
                    "blue"
                  ) : (
                    <>
                      <span>?</span>
                      <span
                        style={{
                          marginLeft: 8,
                          opacity: caretPulse,
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        ▍
                      </span>
                    </>
                  )}
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 224,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: 0.9,
                }}
              >
                one token at a time
              </div>

              {/* Probability bars */}
              <div
                style={{
                  position: "absolute",
                  left: 450,
                  top: 306,
                  width: 860,
                  padding: "26px 34px 28px",
                  borderRadius: 28,
                  backgroundColor: "rgba(28, 40, 66, 0.86)",
                  border: "1.5px solid rgba(56, 189, 248, 0.28)",
                  boxShadow: "0 24px 56px rgba(0, 0, 0, 0.34)",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: 20,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    NEXT TOKEN CANDIDATES
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      color: TONE_STYLES.cyan.main,
                      opacity: fadeIn(frame, tokenCue, 12),
                    }}
                  >
                    p(next | context)
                  </span>
                </div>

                {CANDIDATES.map((item, idx) => {
                  const isTop = idx === 0;
                  const targetWidth = 580 * (item.p / CANDIDATES[0].p);
                  const width = Math.max(10, targetWidth * (isTop ? barScale : 0.92));
                  const rowTone = isTop ? TONE_STYLES.cyan : TONE_STYLES.neutral;
                  return (
                    <div
                      key={item.token}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        height: 58,
                        marginTop: idx === 0 ? 0 : 8,
                      }}
                    >
                      <div
                        style={{
                          width: 112,
                          textAlign: "right",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 25,
                          fontWeight: 700,
                          color: isTop ? C.textPrimary : TOKENS.colors.textSecondary,
                        }}
                      >
                        {item.token}
                      </div>
                      <div
                        style={{
                          position: "relative",
                          flex: 1,
                          height: 28,
                          borderRadius: 999,
                          backgroundColor: "rgba(255, 255, 255, 0.055)",
                          border: "1px solid rgba(255, 255, 255, 0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            width,
                            height: "100%",
                            borderRadius: 999,
                            overflow: "hidden",
                            background: isTop
                              ? `linear-gradient(90deg, ${C.accent}, #7DD3FC)`
                              : "rgba(148, 163, 184, 0.42)",
                            boxShadow: isTop
                              ? `0 0 ${18 + tokenSpring * 18}px ${TONE_STYLES.cyan.glow}`
                              : "none",
                          }}
                        >
                          {isTop ? (
                            <div
                              style={{
                                position: "absolute",
                                top: 0,
                                bottom: 0,
                                width: "34%",
                                left: `${-40 + sheenT * 140}%`,
                                background:
                                  "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.42), rgba(255,255,255,0))",
                              }}
                            />
                          ) : null}
                        </div>
                      </div>
                      <div
                        style={{
                          width: 76,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 21,
                          fontWeight: 700,
                          color: isTop ? rowTone.main : TOKENS.colors.textMuted,
                        }}
                      >
                        {Math.round(item.p * 100)}%
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* ============ LOSS + BASE MODEL ============ */}
          {showModelPhase ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: modelFade,
                transform: `translateY(${interpolate(modelFade, [0, 1], [-16, 0])}px)`,
              }}
            >
              {showLoss ? (
                <div
                  style={{
                    position: "absolute",
                    left: 110,
                    top: 156,
                    width: 1030,
                    opacity: lossFade,
                    transform: `translateY(${interpolate(lossFade, [0, 1], [-12, 0])}px)`,
                    ...reveal(objectiveReveal, 26, 0.98),
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      OBJECTIVE
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 34,
                        fontWeight: 700,
                        color: C.textPrimary,
                      }}
                    >
                      Make the right token more likely
                    </span>
                  </div>

                  <div
                    style={{
                      marginTop: 18,
                      marginBottom: 4,
                      paddingLeft: 8,
                    }}
                  >
                    <Latex
                      tex={String.raw`L = -\log p(\text{correct token})`}
                      display
                      size={46}
                      tone="cyan"
                      align="left"
                    />
                  </div>

                  <svg
                    width={1010}
                    height={330}
                    viewBox="0 0 1010 330"
                    style={{ overflow: "visible", marginTop: 10 }}
                  >
                    <defs>
                      <linearGradient id="hookLossFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={C.accent} stopOpacity={0.22} />
                        <stop offset="100%" stopColor={C.accent} stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <line
                      x1={78}
                      y1={22}
                      x2={78}
                      y2={276}
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth={2}
                    />
                    <line
                      x1={78}
                      y1={276}
                      x2={952}
                      y2={276}
                      stroke="rgba(255,255,255,0.18)"
                      strokeWidth={2}
                    />
                    {[0, 1, 2, 3].map((g) => (
                      <line
                        key={g}
                        x1={78}
                        y1={64 + g * 58}
                        x2={952}
                        y2={64 + g * 58}
                        stroke="rgba(255,255,255,0.055)"
                        strokeWidth={1}
                      />
                    ))}
                    <SvgPathDraw
                      d="M 96 56 C 246 70, 360 98, 488 158 C 612 216, 760 246, 930 252"
                      progress={lossCurve}
                      tone="cyan"
                      strokeWidth={5}
                    />
                    <circle
                      cx={930}
                      cy={252}
                      r={8 + 1.5 * Math.abs(Math.sin(frame * 0.1))}
                      fill={C.accent}
                      opacity={lossCurve > 0.94 ? 1 : 0}
                    />
                    <circle
                      cx={96}
                      cy={56}
                      r={7}
                      fill={C.accent}
                      opacity={lossCurve > 0.04 ? 1 : 0}
                    />
                    <text
                      x={26}
                      y={156}
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={700}
                      transform="rotate(-90 26 156)"
                      textAnchor="middle"
                    >
                      LOSS
                    </text>
                    <text
                      x={940}
                      y={314}
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={700}
                      textAnchor="end"
                    >
                      TRAINING STEPS
                    </text>
                    <text
                      x={112}
                      y={42}
                      fill={C.textSecondary}
                      fontFamily={TOKENS.fonts.handwritten}
                      fontSize={30}
                      fontWeight={700}
                    >
                      wrong answers get cheaper
                    </text>
                  </svg>
                </div>
              ) : null}

              {/* Base model block (persists through steering phase) */}
              <div
                style={{
                  position: "absolute",
                  left: 1270,
                  top: 322,
                  width: 370,
                  ...reveal(objectiveReveal, 24, 0.94),
                }}
              >
                <NodeBox
                  tone="cyan"
                  tag="PRETRAINED WEIGHTS"
                  title="Base Model"
                  subtitle={
                    frame >= preferencesCue
                      ? "Raw predictor ready for steering"
                      : "A next-token probability engine"
                  }
                  glow
                  style={{
                    height: 286,
                    padding: "24px 28px",
                    backgroundColor: "rgba(28, 40, 66, 0.94)",
                  }}
                >
                  <svg
                    width={306}
                    height={120}
                    viewBox="0 0 306 120"
                    style={{ marginTop: 18, overflow: "visible" }}
                  >
                    {[0, 1, 2].map((layer) => {
                      const xs = [36, 112, 188, 262];
                      return xs.map((x, idx) => {
                        const y = 24 + ((idx + layer) % 3) * 32;
                        const nextX = xs[(idx + 1) % xs.length];
                        const nextY = 24 + (((idx + 1) % xs.length) + layer + 1) % 3 * 32;
                        return idx < xs.length - 1 ? (
                          <line
                            key={`l-${layer}-${idx}`}
                            x1={x}
                            y1={y}
                            x2={nextX}
                            y2={nextY}
                            stroke="rgba(56,189,248,0.24)"
                            strokeWidth={1.5}
                          />
                        ) : null;
                      });
                    })}
                    {[0, 1, 2].map((layer) =>
                      [0, 1, 2, 3].map((idx) => (
                        <circle
                          key={`n-${layer}-${idx}`}
                          cx={36 + idx * 76}
                          cy={24 + ((idx + layer) % 3) * 32}
                          r={
                            7 +
                            1.6 *
                              Math.abs(Math.sin(frame * 0.09 + layer * 1.1 + idx * 0.65))
                          }
                          fill={layer === 1 ? C.accent : "rgba(56,189,248,0.5)"}
                          stroke={C.background}
                          strokeWidth={2}
                        />
                      ))
                    )}
                  </svg>
                </NodeBox>
              </div>
            </div>
          ) : null}

          {/* ============ STEERING LANES ============ */}
          {showModelPhase && frame >= preferencesCue ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: modelFade,
              }}
            >
              <svg
                width={1760}
                height={972}
                viewBox="0 0 1760 972"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                {STEERING.map((item, idx) => {
                  const start = preferencesCue + idx * 9;
                  const p = progressBetween(frame, start + 8, start + 34);
                  const y = 228 + idx * 204;
                  const pulseT =
                    frame >= start + 34
                      ? (((frame - (start + 34)) / 56 + idx * 0.33) % 1 + 1) % 1
                      : 0;
                  const px = 774 + (1258 - 774) * pulseT;
                  const py = y + 68 + (466 - (y + 68)) * pulseT;
                  const pulseAlpha =
                    frame >= start + 34 ? Math.sin(pulseT * Math.PI) : 0;
                  return (
                    <React.Fragment key={`steer-link-${item.title}`}>
                      <SvgLink
                        x1={774}
                        y1={y + 68}
                        x2={1258}
                        y2={466}
                        progress={p}
                        tone={item.tone}
                        strokeWidth={3.2}
                        arrow
                      />
                      {pulseAlpha > 0.02 ? (
                        <g opacity={pulseAlpha}>
                          <circle
                            cx={px}
                            cy={py}
                            r={15}
                            fill={TONE_STYLES[item.tone].glow}
                            opacity={0.55}
                          />
                          <circle cx={px} cy={py} r={7} fill={TONE_STYLES[item.tone].main} />
                        </g>
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </svg>

              <div
                style={{
                  position: "absolute",
                  left: 112,
                  top: 122,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.amber.main,
                  ...reveal(springAt(frame, fps, preferencesCue), 12, 0.99),
                }}
              >
                STEERING SIGNALS
              </div>

              {STEERING.map((item, idx) => {
                const start = preferencesCue + idx * 9;
                const p = springAt(frame, fps, start, { damping: 17, stiffness: 150 });
                const tone = TONE_STYLES[item.tone];
                return (
                  <div
                    key={item.title}
                    style={{
                      position: "absolute",
                      left: 112,
                      top: 164 + idx * 204,
                      width: 660,
                      height: 136,
                      borderRadius: 24,
                      backgroundColor: "rgba(28, 40, 66, 0.9)",
                      border: `1.5px solid ${tone.border}`,
                      boxShadow: `0 14px 34px rgba(0,0,0,0.28), 0 0 ${
                        22 + 14 * steeringPulse
                      }px ${tone.glow}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 22,
                      padding: "0 28px",
                      ...reveal(p, 20, 0.95),
                    }}
                  >
                    <div
                      style={{
                        width: 68,
                        height: 68,
                        borderRadius: 18,
                        backgroundColor: tone.bg,
                        border: `1.5px solid ${tone.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 32,
                        fontWeight: 800,
                        color: tone.main,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 31,
                          fontWeight: 700,
                          color: C.textPrimary,
                        }}
                      >
                        {item.title}
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontSize: 20,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {item.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}

          {/* ============ FINAL THREE-STAGE PIPELINE (calm end frame) ============ */}
          {showPipeline ? (
            <div style={{ position: "absolute", inset: 0, opacity: pipelineReveal }}>
              <div
                style={{
                  position: "absolute",
                  top: 174,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                THE TRAINING PIPELINE
              </div>

              <svg
                width={1760}
                height={972}
                viewBox="0 0 1760 972"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                <SvgLink
                  x1={596}
                  y1={462}
                  x2={666}
                  y2={462}
                  progress={progressBetween(frame, pipelineCue + 14, pipelineCue + 32)}
                  tone="cyan"
                  strokeWidth={4}
                  arrow
                />
                <SvgLink
                  x1={1156}
                  y1={462}
                  x2={1226}
                  y2={462}
                  progress={progressBetween(frame, pipelineCue + 22, pipelineCue + 40)}
                  tone="amber"
                  strokeWidth={4}
                  arrow
                />
              </svg>

              {STAGES.map((stage, idx) => {
                const start = pipelineCue + idx * 8;
                const p = springAt(frame, fps, start, { damping: 18, stiffness: 135 });
                const tone = TONE_STYLES[stage.tone];
                return (
                  <div
                    key={stage.title}
                    style={{
                      position: "absolute",
                      left: 112 + idx * 560,
                      top: 254,
                      width: 472,
                      height: 408,
                      borderRadius: 30,
                      backgroundColor: "rgba(28, 40, 66, 0.9)",
                      border: `1.5px solid ${tone.border}`,
                      boxShadow: `0 22px 48px rgba(0, 0, 0, 0.32), 0 0 34px ${tone.glow}`,
                      padding: "34px 34px 30px",
                      ...reveal(p, 26, 0.95),
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 800,
                          letterSpacing: "0.1em",
                          color: tone.main,
                        }}
                      >
                        {stage.num}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: tone.main,
                          backgroundColor: tone.bg,
                          border: `1px solid ${tone.border}`,
                          borderRadius: 999,
                          padding: "5px 12px",
                        }}
                      >
                        {stage.tag}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 34,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 47,
                        fontWeight: 700,
                        letterSpacing: "-0.02em",
                        lineHeight: 1.08,
                        color: C.textPrimary,
                      }}
                    >
                      {stage.title}
                    </div>
                    <div
                      style={{
                        marginTop: 22,
                        fontSize: 25,
                        lineHeight: 1.36,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {stage.detail}
                    </div>
                    <div
                      style={{
                        marginTop: 30,
                        height: 6,
                        width: 110,
                        borderRadius: 999,
                        backgroundColor: tone.main,
                        boxShadow: `0 0 18px ${tone.glow}`,
                      }}
                    />
                  </div>
                );
              })}

              <div
                style={{
                  position: "absolute",
                  top: 712,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  ...reveal(springAt(frame, fps, pipelineCue + 26), 14, 0.99),
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 35,
                    fontWeight: 700,
                    color: C.textPrimary,
                  }}
                >
                  Next-token prediction is the engine.{" "}
                  <span style={{ color: C.accentWarm }}>
                    Demonstrations, preferences, and rewards
                  </span>{" "}
                  are the steering wheel.
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 31,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                    opacity: clamp01(pipelineReveal),
                  }}
                >
                  from raw text to a model that reasons before it answers
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
