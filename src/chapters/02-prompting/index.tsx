import React from "react";
import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { SvgLink } from "../../ui/diagrams";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import {
  BeatCanvas,
  Caret,
  MonoLabel,
  OverlaySvg,
  Panel,
  appear,
  pop,
} from "../kit";
import type { ChapterComponentProps } from "../index";

const EXEMPLARS = [
  {
    q: "Q: 4 pens cost $6. What do 10 pens cost?",
    steps: ["1 pen = $6 ÷ 4 = $1.50", "10 pens = 10 × $1.50 = $15.00"],
    answer: "Answer: $15",
  },
  {
    q: "Q: 48 cookies are packed in boxes of 6. How many boxes?",
    steps: ["48 ÷ 6 = 8 boxes"],
    answer: "Answer: 8 boxes",
  },
  {
    q: "Q: An $18 shirt is 25% off. What is the new price?",
    steps: ["25% of $18 = $4.50", "$18 − $4.50 = $13.50"],
    answer: "Answer: $13.50",
  },
];

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

/**
 * Chapter 02 — The Prompting Trick.
 * P2: few-shot exemplars + scale emergence (Wei et al.).
 * P3: zero-shot "Let's think step by step" + why intermediate tokens help (Kojima et al.).
 */
export const PromptingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clipA = clips[0];
  const clipB = clips[1];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(
    clipB,
    chapter.startFrame,
    beatA.end + 30,
    Math.max(1, chapter.durationInFrames - beatA.end - 30)
  );

  // ---- Beat A cues (few-shot + scale) ----
  const examplesCue = cueFrame(clipA, "examples", 131, chapter.startFrame);
  const formatCue = cueFrame(clipA, "format", 244, chapter.startFrame);
  const benchmarkCue = cueFrame(clipA, "benchmark", 305, chapter.startFrame);
  const scaleCue = cueFrame(clipA, "scale", 551, chapter.startFrame);
  const worseCue = cueFrame(clipA, "worse", 626, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatB.start, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });

  const glideP = clamp01(springAt(frame, fps, formatCue, { damping: 20, stiffness: 110, mass: 0.9 }));
  const panelOffset = interpolate(glideP, [0, 1], [515, 0]);
  const patternOpacity = fadeIn(frame, formatCue, 10);
  const strikeProgress = progressBetween(frame, worseCue, worseCue + 10);
  const worseMix = fadeIn(frame, worseCue, 10);

  // Right-side chart geometry (bars anchored to baseline y = 800, 7px per percentage point)
  const BASELINE = 800;
  const PX_PER_PCT = 7;
  const chartVisible = fadeIn(frame, benchmarkCue, 8);
  const refOpacity = fadeIn(frame, benchmarkCue + 6, 10);

  const barSpring = (start: number) =>
    clamp01(springAt(frame, fps, start, { damping: 16, stiffness: 130, mass: 0.85 }));
  const p540Std = barSpring(benchmarkCue);
  const p540Cot = barSpring(benchmarkCue + 8);
  const p8Std = barSpring(scaleCue + 4);
  const p8Cot = barSpring(scaleCue + 9);
  const p62Std = barSpring(scaleCue + 8);
  const p62Cot = barSpring(scaleCue + 13);
  const group8Opacity = fadeIn(frame, scaleCue, 8);
  const group62Opacity = fadeIn(frame, scaleCue + 5, 8);

  const bar8CotColor = interpolateColors(worseMix, [0, 1], [
    TOKENS.colors.accentEmerald,
    TOKENS.colors.accentRose,
  ]);
  const bar8CotBg = interpolateColors(worseMix, [0, 1], [
    "rgba(52, 211, 153, 0.14)",
    "rgba(251, 113, 133, 0.22)",
  ]);
  const bar8CotGlow = interpolateColors(worseMix, [0, 1], [
    "rgba(52, 211, 153, 0.24)",
    "rgba(251, 113, 133, 0.3)",
  ]);

  // ---- Beat B cues (zero-shot + mechanism) ----
  const surpriseCue = cueFrame(clipB, "surprise", 30, chapter.startFrame);
  const examplesCueB = cueFrame(clipB, "examples", 78, chapter.startFrame);
  const climbedCue = cueFrame(clipB, "climbed", 342, chapter.startFrame);
  const mechanismCue = cueFrame(clipB, "mechanism", 593, chapter.startFrame);
  const leapCue = cueFrame(clipB, "leap", 742, chapter.startFrame);

  const windowB = sceneWindow(frame, beatB.start, chapter.durationInFrames, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const climbP = clamp01(springAt(frame, fps, climbedCue, { damping: 20, stiffness: 110, mass: 0.9 }));
  const cardTx = interpolate(climbP, [0, 1], [490, 0]);
  const cardTy = interpolate(climbP, [0, 1], [58, 0]);

  const exStrike = progressBetween(frame, examplesCueB, examplesCueB + 10);
  const exLeave = progressBetween(frame, examplesCueB, examplesCueB + 24);

  const MAGIC_LINE = "Let's think step by step.";
  const typedProgress = progressBetween(frame, climbedCue + 2, climbedCue + 40);
  const typedText = MAGIC_LINE.slice(0, Math.floor(typedProgress * MAGIC_LINE.length));

  const bars1P = barSpring(climbedCue + 16);
  const bars2P = barSpring(climbedCue + 22);

  const chainOpacity = 1 - fadeIn(frame, leapCue, 8);
  const mechanismOpacity = fadeIn(frame, mechanismCue, 10);
  const activeStep =
    frame >= mechanismCue + 16 && frame < leapCue
      ? Math.floor((frame - (mechanismCue + 16)) / 36) % 3
      : -1;
  const leapOpacity = fadeIn(frame, leapCue, 10);
  const leapSpring = clamp01(springAt(frame, fps, leapCue, { damping: 16, stiffness: 150 }));

  const tokenTiles = [
    { label: "STEP 1", body: "fresh text" },
    { label: "STEP 2", body: "fresh text" },
    { label: "STEP 3", body: "fresh text" },
  ];

  const stairSteps = [
    { n: "1", left: 800, top: 762 },
    { n: "2", left: 1040, top: 644 },
    { n: "3", left: 1280, top: 526 },
  ];

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* Beat A SFX */}
      <Sfx name="slide" from={examplesCue} volume={0.24} />
      <Sfx name="marker-draw" from={formatCue} durationInFrames={24} volume={0.24} />
      <Sfx name="pop-in" from={benchmarkCue} volume={0.28} />
      <Sfx name="scale-up" from={scaleCue} volume={0.3} />
      <Sfx name="error-buzz" from={worseCue} volume={0.16} />
      {/* Beat B SFX */}
      <Sfx name="pop-in" from={surpriseCue} volume={0.26} />
      <Sfx name="pop-out" from={examplesCueB} volume={0.2} />
      <Sfx name="click-subtle" from={climbedCue} volume={0.26} />
      <Sfx name="scale-up" from={climbedCue + 8} volume={0.26} />
      <Sfx name="data-blip" from={mechanismCue} volume={0.26} />
      <Sfx name="chime-positive" from={leapCue} durationInFrames={36} volume={0.26} />

      {/* ================= Beat A: Few-shot exemplars & scale ================= */}
      <SceneBeat window={windowA}>
        <BeatCanvas>
          {/* Left: worked exemplar stack (glides to the left on "format") */}
          <div
            style={{
              position: "absolute",
              left: 70,
              top: 136,
              width: 590,
              transform: `translateX(${panelOffset}px)`,
            }}
          >
            <Panel tone="neutral" padding={22} style={{ height: 648, boxSizing: "border-box" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <MonoLabel tone="cyan" size={14}>
                  Few-shot chain of thought
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: patternOpacity,
                  }}
                >
                  steps → answer
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  marginBottom: 14,
                }}
              >
                Worked exemplars
              </div>

              <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
                {/* Pattern bracket tracing repeated steps → answer shape (on "format") */}
                <div
                  style={{
                    position: "absolute",
                    left: -8,
                    right: -8,
                    top: -8,
                    bottom: -8,
                    borderRadius: 18,
                    border: "2px dashed rgba(245, 158, 11, 0.8)",
                    boxShadow: "0 0 26px rgba(245, 158, 11, 0.16)",
                    opacity: patternOpacity,
                    pointerEvents: "none",
                  }}
                />
                {EXEMPLARS.map((row, idx) => {
                  const rowStart = idx === 0 ? 0 : examplesCue + (idx - 1) * 6;
                  const rowStyle =
                    idx === 0
                      ? { opacity: 1, transform: "none" }
                      : appear(frame, fps, rowStart, { y: 22 });
                  return (
                    <div
                      key={row.q}
                      style={{
                        position: "relative",
                        borderRadius: 16,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1.5px solid ${TOKENS.colors.border}`,
                        padding: "12px 14px",
                        display: "flex",
                        flexDirection: "column",
                        gap: 6,
                        minHeight: 150,
                        boxSizing: "border-box",
                        justifyContent: "center",
                        ...rowStyle,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.sans,
                          fontSize: 17,
                          fontWeight: 600,
                          color: TOKENS.colors.textPrimary,
                          lineHeight: 1.3,
                        }}
                      >
                        {row.q}
                      </div>
                      {row.steps.map((line) => (
                        <div
                          key={line}
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 600,
                            color: TOKENS.colors.accent,
                            backgroundColor: "rgba(56, 189, 248, 0.1)",
                            borderLeft: "3px solid rgba(56, 189, 248, 0.55)",
                            borderRadius: 8,
                            padding: "4px 8px",
                          }}
                        >
                          {line}
                        </div>
                      ))}
                      <div
                        style={{
                          alignSelf: "flex-end",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          color: TOKENS.colors.accentEmerald,
                          backgroundColor: "rgba(52, 211, 153, 0.12)",
                          border: "1px solid rgba(52, 211, 153, 0.45)",
                          borderRadius: 999,
                          padding: "3px 10px",
                        }}
                      >
                        {row.answer}
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </div>

          {/* Right: PaLM scale chart */}
          <div
            style={{
              position: "absolute",
              left: 720,
              top: 116,
              width: 960,
              display: "flex",
              alignItems: "baseline",
              justifyContent: "space-between",
              opacity: chartVisible,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 36,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
                letterSpacing: "-0.02em",
              }}
            >
              PaLM on GSM8K
            </div>
            <div style={{ position: "relative", width: 270, height: 28, textAlign: "right" }}>
              <span
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  opacity: 1 - fadeIn(frame, scaleCue, 8),
                }}
              >
                540 billion parameters
              </span>
              <span
                style={{
                  position: "absolute",
                  right: 0,
                  top: 0,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: fadeIn(frame, scaleCue + 6, 10),
                }}
              >
                emergent with scale
              </span>
            </div>
          </div>

          {/* Legend */}
          <div
            style={{
              position: "absolute",
              left: 760,
              top: 174,
              display: "flex",
              alignItems: "center",
              gap: 26,
              opacity: chartVisible,
            }}
          >
            {[
              { label: "Standard prompt", color: TOKENS.colors.accentWarm },
              { label: "Chain of thought", color: TOKENS.colors.accentEmerald },
            ].map((item) => (
              <span
                key={item.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 600,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 3,
                    backgroundColor: item.color,
                    display: "inline-block",
                  }}
                />
                {item.label}
              </span>
            ))}
          </div>

          {/* Chart gridlines & baseline */}
          <div style={{ position: "absolute", inset: 0, opacity: chartVisible, pointerEvents: "none" }}>
            {[
              { pct: 60, label: "60%" },
              { pct: 30, label: "30%" },
              { pct: 0, label: "0%" },
            ].map((g) => {
              const y = BASELINE - g.pct * PX_PER_PCT;
              return (
                <React.Fragment key={g.label}>
                  <div
                    style={{
                      position: "absolute",
                      left: 760,
                      top: y,
                      width: 900,
                      height: g.pct === 0 ? 2 : 1,
                      backgroundColor:
                        g.pct === 0 ? TOKENS.colors.borderStrong : "rgba(255, 255, 255, 0.08)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 706,
                      top: y - 9,
                      width: 44,
                      textAlign: "right",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 600,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    {g.label}
                  </div>
                </React.Fragment>
              );
            })}
          </div>

          {/* Dashed prior-best reference line at 55% */}
          <div style={{ position: "absolute", inset: 0, opacity: refOpacity, pointerEvents: "none" }}>
            <div
              style={{
                position: "absolute",
                left: 760,
                top: BASELINE - 55 * PX_PER_PCT,
                width: 900,
                borderTop: "2px dashed rgba(245, 158, 11, 0.65)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 774,
                top: BASELINE - 55 * PX_PER_PCT - 30,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                letterSpacing: "0.02em",
              }}
            >
              prior best 55% · fine-tuned GPT-3 + verifier
            </div>
          </div>

          {/* 540B bars (on "benchmark") */}
          {[
            {
              x: 1400,
              pct: 17.9,
              p: p540Std,
              tone: "amber" as const,
              color: TOKENS.colors.accentWarm,
              bg: "rgba(245, 158, 11, 0.16)",
              label: "17.9%",
              visible: chartVisible,
            },
            {
              x: 1492,
              pct: 56.9,
              p: p540Cot,
              tone: "emerald" as const,
              color: TOKENS.colors.accentEmerald,
              bg: "rgba(52, 211, 153, 0.16)",
              label: "56.9%",
              visible: chartVisible,
            },
          ].map((bar) => {
            const h = bar.pct * PX_PER_PCT;
            const top = BASELINE - h;
            return (
              <React.Fragment key={bar.label}>
                <div
                  style={{
                    position: "absolute",
                    left: bar.x,
                    top,
                    width: 76,
                    height: h,
                    borderRadius: "12px 12px 4px 4px",
                    backgroundColor: bar.bg,
                    border: `1.5px solid ${bar.color}`,
                    borderBottom: "none",
                    boxShadow: `0 0 22px ${bar.color}33`,
                    transform: `scaleY(${bar.p})`,
                    transformOrigin: "bottom center",
                    opacity: bar.visible,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: bar.x - 24,
                    top: top - 38,
                    width: 124,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: bar.color,
                    opacity: bar.visible * fadeIn(frame, benchmarkCue + 6, 10),
                  }}
                >
                  {bar.label}
                </div>
              </React.Fragment>
            );
          })}

          {/* 8B bars (on "scale") */}
          {[
            {
              x: 810,
              pct: 4.9,
              p: p8Std,
              color: TOKENS.colors.accentWarm,
              bg: "rgba(245, 158, 11, 0.16)",
              label: "4.9%",
            },
            {
              x: 902,
              pct: 4.1,
              p: p8Cot,
              color: bar8CotColor,
              bg: bar8CotBg,
              label: "4.1%",
            },
          ].map((bar) => {
            const h = bar.pct * PX_PER_PCT;
            const top = BASELINE - h;
            return (
              <React.Fragment key={`8b-${bar.label}`}>
                <div
                  style={{
                    position: "absolute",
                    left: bar.x,
                    top,
                    width: 76,
                    height: Math.max(8, h),
                    borderRadius: "10px 10px 4px 4px",
                    backgroundColor: bar.bg,
                    border: `1.5px solid ${bar.color}`,
                    borderBottom: "none",
                    boxShadow: `0 0 18px ${bar8CotGlow}`,
                    transform: `scaleY(${bar.p})`,
                    transformOrigin: "bottom center",
                    opacity: group8Opacity,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: bar.x - 24,
                    top: top - 36,
                    width: 124,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: bar.color,
                    opacity: group8Opacity,
                  }}
                >
                  {bar.label}
                </div>
              </React.Fragment>
            );
          })}

          {/* 62B bars (on "scale") */}
          {[
            {
              x: 1110,
              pct: 9.6,
              p: p62Std,
              color: TOKENS.colors.accentWarm,
              bg: "rgba(245, 158, 11, 0.16)",
              label: "9.6%",
            },
            {
              x: 1202,
              pct: 29.9,
              p: p62Cot,
              color: TOKENS.colors.accentEmerald,
              bg: "rgba(52, 211, 153, 0.16)",
              label: "29.9%",
            },
          ].map((bar) => {
            const h = bar.pct * PX_PER_PCT;
            const top = BASELINE - h;
            return (
              <React.Fragment key={`62b-${bar.label}`}>
                <div
                  style={{
                    position: "absolute",
                    left: bar.x,
                    top,
                    width: 76,
                    height: h,
                    borderRadius: "10px 10px 4px 4px",
                    backgroundColor: bar.bg,
                    border: `1.5px solid ${bar.color}`,
                    borderBottom: "none",
                    boxShadow: `0 0 18px ${bar.color}33`,
                    transform: `scaleY(${bar.p})`,
                    transformOrigin: "bottom center",
                    opacity: group62Opacity,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: bar.x - 24,
                    top: top - 36,
                    width: 124,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: bar.color,
                    opacity: group62Opacity,
                  }}
                >
                  {bar.label}
                </div>
              </React.Fragment>
            );
          })}

          {/* X-axis group labels */}
          {[
            { left: 794, label: "8B", opacity: group8Opacity },
            { left: 1094, label: "62B", opacity: group62Opacity },
            { left: 1384, label: "540B", opacity: chartVisible },
          ].map((g) => (
            <div
              key={g.label}
              style={{
                position: "absolute",
                left: g.left,
                top: BASELINE + 14,
                width: 200,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                color: g.label === "540B" ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                opacity: g.opacity,
              }}
            >
              {g.label}
            </div>
          ))}

          {/* 8B "no lift" callout (on "worse") */}
          <div
            style={{
              position: "absolute",
              left: 772,
              top: 686,
              display: "flex",
              alignItems: "center",
              gap: 8,
              opacity: fadeIn(frame, worseCue + 4, 10),
              ...appear(frame, fps, worseCue + 4, { y: 10 }),
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 800,
                color: TOKENS.colors.accentRose,
              }}
            >
              ↓
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                color: TOKENS.colors.accentRose,
              }}
            >
              no lift at small scale
              <span
                style={{
                  display: "block",
                  height: 3,
                  marginTop: 2,
                  width: `${strikeProgress * 100}%`,
                  backgroundColor: TOKENS.colors.accentRose,
                  borderRadius: 2,
                }}
              />
            </span>
          </div>
        </BeatCanvas>
      </SceneBeat>

      {/* ================= Beat B: Zero-shot sentence & mechanism ================= */}
      <SceneBeat window={windowB}>
        <BeatCanvas>
          {/* Prompt card: centered first, glides to top-left on "climbed" */}
          <div
            style={{
              position: "absolute",
              left: 80,
              top: 150,
              width: 620,
              transform: `translate(${cardTx}px, ${cardTy}px)`,
            }}
          >
            <Panel tone="cyan" glow padding={24}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <MonoLabel tone="cyan" size={14}>
                  Zero-shot prompt
                </MonoLabel>
                <div
                  style={{
                    ...pop(frame, fps, surpriseCue, 0.7),
                  }}
                >
                  <Pill tone="amber" size="sm">
                    Zero-shot
                  </Pill>
                </div>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 21,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                  marginBottom: 14,
                }}
              >
                Q: A baker packs 48 cookies into boxes of 6. How many boxes does she fill?
              </div>
              <div
                style={{
                  borderTop: `1px dashed ${TOKENS.colors.border}`,
                  paddingTop: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  minHeight: 42,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  A:
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                  }}
                >
                  {typedText}
                </span>
                <Caret frame={frame} color={TOKENS.colors.accent} />
              </div>
            </Panel>
          </div>

          {/* Few-shot example tiles struck away on "examples" */}
          <div
            style={{
              position: "absolute",
              left: 258,
              top: 296,
              width: 272,
              opacity: 1 - exLeave,
              transform: `translateX(${interpolate(exLeave, [0, 1], [0, -340])}px)`,
              pointerEvents: "none",
            }}
          >
            <MonoLabel tone="amber" size={14} style={{ marginBottom: 10 }}>
              Few-shot examples
            </MonoLabel>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {["Example 1", "Example 2", "Example 3"].map((label) => (
                <div
                  key={label}
                  style={{
                    position: "relative",
                    height: 58,
                    borderRadius: 14,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TOKENS.colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 16px",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  {label}
                  <span
                    style={{
                      marginLeft: "auto",
                      fontSize: 13,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    worked steps
                  </span>
                  <span
                    style={{
                      position: "absolute",
                      left: 10,
                      right: 10,
                      top: "50%",
                      height: 3,
                      borderRadius: 2,
                      backgroundColor: TOKENS.colors.accentRose,
                      transform: `scaleX(${exStrike})`,
                      transformOrigin: "left center",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right: paired before/after bars (on "climbed") */}
          <div
            style={{
              position: "absolute",
              left: 760,
              top: 122,
              width: 930,
              ...appear(frame, fps, climbedCue + 12, { y: 18 }),
            }}
          >
            <Panel tone="neutral" padding={24} style={{ height: 330, boxSizing: "border-box" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <MonoLabel tone="emerald" size={14}>
                  Accuracy · same benchmark
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  one added sentence
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 26,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  marginTop: 4,
                  marginBottom: 14,
                }}
              >
                No examples required
              </div>

              {[
                {
                  label: "text-davinci-002 · instruction tuned",
                  before: "10.4%",
                  after: "40.7%",
                  beforeW: 58,
                  afterW: 226,
                  p: bars1P,
                },
                {
                  label: "PaLM 540B",
                  before: "12.5%",
                  after: "43.0%",
                  beforeW: 66,
                  afterW: 226,
                  p: bars2P,
                },
              ].map((row) => (
                <div key={row.label} style={{ marginTop: 14 }}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                      marginBottom: 6,
                    }}
                  >
                    {row.label}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        width: 78,
                        textAlign: "right",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 24,
                        fontWeight: 800,
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      {row.before}
                    </span>
                    <div
                      style={{
                        width: interpolate(row.p, [0, 1], [0, row.beforeW]),
                        height: 20,
                        borderRadius: 8,
                        backgroundColor: "rgba(245, 158, 11, 0.18)",
                        border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 24,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      →
                    </span>
                    <span
                      style={{
                        width: 86,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 30,
                        fontWeight: 800,
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      {row.after}
                    </span>
                    <div
                      style={{
                        width: interpolate(row.p, [0, 1], [0, row.afterW]),
                        height: 26,
                        borderRadius: 8,
                        backgroundColor: "rgba(52, 211, 153, 0.18)",
                        border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                        boxShadow: "0 0 18px rgba(52, 211, 153, 0.22)",
                      }}
                    />
                  </div>
                </div>
              ))}
            </Panel>
          </div>

          {/* Mechanism token chain (on "mechanism", fades out on "leap") */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: chainOpacity,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 90,
                top: 510,
                ...appear(frame, fps, mechanismCue, { y: 12 }),
              }}
            >
              <MonoLabel tone="cyan" size={16}>
                Mechanism · each step is fresh text the model can read
              </MonoLabel>
            </div>
            <OverlaySvg>
              <SvgLink
                x1={540}
                y1={636}
                x2={630}
                y2={636}
                tone="cyan"
                strokeWidth={3}
                arrow
                progress={mechanismOpacity}
              />
              <SvgLink
                x1={1090}
                y1={636}
                x2={1180}
                y2={636}
                tone="cyan"
                strokeWidth={3}
                arrow
                progress={mechanismOpacity}
              />
            </OverlaySvg>
            {tokenTiles.map((tile, idx) => {
              const left = 90 + idx * 550;
              const isActive = activeStep === idx;
              return (
                <div
                  key={tile.label}
                  style={{
                    position: "absolute",
                    left,
                    top: 560,
                    width: 440,
                    ...appear(frame, fps, mechanismCue + idx * 5, { y: 20 }),
                  }}
                >
                  <Panel
                    tone="cyan"
                    glow={isActive}
                    padding={20}
                    style={{
                      height: 152,
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 14,
                      borderColor: isActive ? TOKENS.colors.accent : undefined,
                      borderWidth: isActive ? 2.5 : 1.5,
                    }}
                  >
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <MonoLabel tone="cyan" size={14}>
                        {tile.label}
                      </MonoLabel>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 30,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {tile.body}
                      </div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.sans,
                          fontSize: 16,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        written, then read back in
                      </div>
                    </div>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                        padding: "10px 12px",
                        borderRadius: 14,
                        backgroundColor: isActive
                          ? "rgba(56, 189, 248, 0.16)"
                          : "rgba(255, 255, 255, 0.03)",
                        border: `1.5px solid ${
                          isActive ? TOKENS.colors.accent : TOKENS.colors.border
                        }`,
                        opacity: isActive ? 1 : 0.45,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 24,
                          fontWeight: 800,
                          color: TOKENS.colors.accent,
                        }}
                      >
                        →
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 700,
                          color: TOKENS.colors.accent,
                          whiteSpace: "nowrap",
                        }}
                      >
                        next token
                      </span>
                    </div>
                  </Panel>
                </div>
              );
            })}
          </div>

          {/* Leap staircase reframe (on "leap") */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: leapOpacity,
              pointerEvents: "none",
              transform: `translateY(${interpolate(leapSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            {/* One tall rose leap */}
            <div
              style={{
                position: "absolute",
                left: 200,
                top: 520,
                width: 260,
                height: 360,
                borderRadius: 24,
                backgroundColor: "rgba(251, 113, 133, 0.12)",
                border: `2px solid rgba(251, 113, 133, 0.55)`,
                boxShadow: "0 0 34px rgba(251, 113, 133, 0.16)",
                padding: 22,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                textAlign: "center",
                gap: 10,
                ...pop(frame, fps, leapCue, 0.9),
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                }}
              >
                ↑
              </span>
              <MonoLabel tone="rose" size={15}>
                One hard leap
              </MonoLabel>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 32,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  lineHeight: 1.15,
                }}
              >
                Answer in one shot
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 17,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                all the difficulty in a single jump
              </div>
            </div>

            {/* "becomes" arrow */}
            <div
              style={{
                position: "absolute",
                left: 500,
                top: 644,
                width: 220,
                textAlign: "center",
                opacity: leapOpacity,
              }}
            >
              <MonoLabel tone="amber" size={16} style={{ marginBottom: 4 }}>
                becomes
              </MonoLabel>
              <div
                style={{
                  fontSize: 64,
                  lineHeight: 1,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                →
              </div>
            </div>

            {/* Three short emerald steps */}
            <div style={{ position: "absolute", left: 1280, top: 488, width: 244, textAlign: "right" }}>
              <MonoLabel tone="emerald" size={16}>
                Several easier ones
              </MonoLabel>
            </div>
            {stairSteps.map((step, idx) => (
              <div
                key={step.n}
                style={{
                  position: "absolute",
                  left: step.left,
                  top: step.top,
                  width: 230,
                  ...appear(frame, fps, leapCue + idx * 6, { y: 18 }),
                }}
              >
                <Panel
                  tone="emerald"
                  glow={idx === 2}
                  padding={16}
                  style={{ height: 118, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 2 }}
                >
                  <MonoLabel tone="emerald" size={13}>
                    Step {step.n}
                  </MonoLabel>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 23,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    fresh text
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 14,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    read before the next token
                  </div>
                </Panel>
              </div>
            ))}
          </div>
        </BeatCanvas>
      </SceneBeat>
    </Stage>
  );
};
