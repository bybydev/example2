import React from "react";
import { Bot, Clock, DollarSign, X } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { Card, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const TOKENS_PREVIEW: Array<[string, number]> = [
  ["The", 38],
  ["Because", 27],
  ["Why", 17],
  ["It", 11],
];

const CONT_CHIPS = ["Why", "is", "the", "sky", "blue", "?"];

const DEMOS = [
  "“Unplug it, wait 30s, plug back in.”",
  "“Plants turn sunlight into food.”",
  "“Topic sentence first, then evidence.”",
];

export const PretrainingGapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip1 = clips[0];
  const clip2 = clips[1];
  const beat1 = clipRange(clip1, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(clip2, chapter.startFrame, 700, chapter.durationInFrames);

  // Paragraph 2 cues
  const oceanCue = cueFrame(clip1, "ocean", 98, chapter.startFrame);
  const tokenCue = cueFrame(clip1, "token", 172, chapter.startFrame);
  const questionCue = cueFrame(clip1, "question", 266, chapter.startFrame);
  const predictingCue = cueFrame(clip1, "predicting", 401, chapter.startFrame);
  const helpfulCue = cueFrame(clip1, "helpful", 496, chapter.startFrame);
  const optimizesCue = cueFrame(clip1, "optimizes", 572, chapter.startFrame);
  const plausibleCue = cueFrame(clip1, "plausible", 593, chapter.startFrame);
  const notCue = cueFrame(clip1, "not", 619, chapter.startFrame, 2);

  // Paragraph 3 cues
  const supervisedCue = cueFrame(clip2, "supervised", 747, chapter.startFrame);
  const worksCue = cueFrame(clip2, "works", 942, chapter.startFrame);
  const ceilingCue = cueFrame(clip2, "ceiling", 1108, chapter.startFrame);
  const slowCue = cueFrame(clip2, "slow", 1209, chapter.startFrame);
  const expensiveCue = cueFrame(clip2, "expensive", 1223, chapter.startFrame);
  const openCue = cueFrame(clip2, "open", 1254, chapter.startFrame);
  const noCue = cueFrame(clip2, "no", 1341, chapter.startFrame);
  const comparingCue = cueFrame(clip2, "comparing", 1428, chapter.startFrame);
  const writingCue = cueFrame(clip2, "writing", 1462, chapter.startFrame, 1);

  const window1 = sceneWindow(frame, beat1.start, beat1.end + 2, {
    fadeInFrames: 0,
    fadeOutFrames: 12,
  });
  const window2 = sceneWindow(frame, beat2.start - 5, beat2.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const rise = (start: number, distance = 18) => {
    const p = springAt(frame, fps, start);
    return {
      opacity: Math.min(1, p),
      transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px)`,
    };
  };
  const pop = (start: number) => {
    const p = springAt(frame, fps, start, { damping: 14, stiffness: 200, mass: 0.7 });
    return {
      display: "inline-block",
      opacity: Math.min(1, p),
      transform: `scale(${interpolate(p, [0, 1], [0.84, 1])})`,
    };
  };

  // ---------- Beat 1 state ----------
  const pRef = springAt(frame, fps, helpfulCue, { damping: 17, stiffness: 120, mass: 0.9 });
  const exit1 = Math.max(0, 1 - pRef * 1.9);
  const pCont = springAt(frame, fps, questionCue, { damping: 15, stiffness: 180, mass: 0.75 });
  const pPredict = springAt(frame, fps, predictingCue, { damping: 15, stiffness: 180, mass: 0.75 });
  const pHelpful = springAt(frame, fps, helpfulCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const pOptLabel = springAt(frame, fps, optimizesCue, { damping: 16, stiffness: 165, mass: 0.85 });
  const pMismatch = springAt(frame, fps, plausibleCue, { damping: 16, stiffness: 170, mass: 0.8 });
  const arrowRow = Math.max(0.35, interpolate(frame, [0, 14], [0.35, 1], { extrapolateRight: "clamp" }));

  // ---------- Beat 2 state ----------
  const pB = springAt(frame, fps, comparingCue, { damping: 17, stiffness: 125, mass: 0.9 });
  const exitRight = Math.max(0, 1 - pB * 1.6);
  const pBeam = springAt(frame, fps, ceilingCue, { damping: 13, stiffness: 180, mass: 0.75 });
  const pCover = progressBetween(frame, ceilingCue + 4, ceilingCue + 52);
  const pCeilPanel = springAt(frame, fps, ceilingCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const pWorks = springAt(frame, fps, worksCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const pOpen = springAt(frame, fps, openCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const pScratch = springAt(frame, fps, writingCue, { damping: 15, stiffness: 180, mass: 0.8 });
  const clickFrame = comparingCue + 14;
  const clickBounce =
    frame >= clickFrame
      ? interpolate(frame - clickFrame, [0, 4, 10, 16], [1, 0.86, 1.06, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const cursorProgress = progressBetween(frame, comparingCue, clickFrame);
  const cursorX = interpolate(cursorProgress, [0, 1], [1470, 742]);
  const cursorY = interpolate(cursorProgress, [0, 1], [640, 524]) - Math.sin(cursorProgress * Math.PI) * 26;
  const cursorOpacity = Math.min(
    interpolate(frame, [comparingCue, comparingCue + 5], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
    interpolate(frame, [clickFrame + 12, clickFrame + 22], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* ---------- Beat 1 SFX ---------- */}
      <Sfx name="click-subtle" from={tokenCue} volume={0.18} durationInFrames={24} />
      <Sfx name="slide" from={questionCue} volume={0.22} durationInFrames={30} />
      <Sfx name="data-blip" from={predictingCue} volume={0.26} />
      <Sfx name="slide" from={helpfulCue} volume={0.2} durationInFrames={28} />
      <Sfx name="pop-in" from={plausibleCue} volume={0.26} />
      <Sfx name="thud-low" from={notCue} volume={0.18} durationInFrames={18} />
      {/* ---------- Beat 2 SFX ---------- */}
      <Sfx name="slide" from={supervisedCue} volume={0.22} durationInFrames={30} />
      <Sfx name="pop-in" from={worksCue} volume={0.22} />
      <Sfx name="thud-low" from={ceilingCue} volume={0.26} durationInFrames={30} />
      <Sfx name="tick-digital" from={slowCue} volume={0.22} />
      <Sfx name="tick-digital" from={expensiveCue} volume={0.22} />
      <Sfx name="slide" from={openCue} volume={0.2} durationInFrames={26} />
      <Sfx name="error-buzz" from={noCue} volume={0.18} durationInFrames={22} />
      <Sfx name="magnetic-snap" from={comparingCue} volume={0.3} />
      <Sfx name="mouse-click" from={clickFrame} volume={0.3} />
      <Sfx name="pop-in" from={writingCue} volume={0.24} />

      {/* ===================== BEAT 1 — Predicting, not answering ===================== */}
      <SceneBeat window={window1}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Connector arrows (phase 1) */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, opacity: exit1 }}
          >
            <SvgLink x1={496} y1={350} x2={562} y2={350} tone="cyan" arrow progress={arrowRow} />
            <SvgLink x1={956} y1={350} x2={1048} y2={350} tone="amber" arrow progress={1} />
          </svg>

          {/* Prompt card */}
          <div style={{ position: "absolute", left: 70, top: 280, width: 420, height: 140, opacity: exit1 }}>
            <Card
              tone="cyan"
              padding={0}
              style={{
                width: 420,
                height: 140,
                padding: "20px 26px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                PROMPT
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 28,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Explain why the sky is blue.
              </span>
            </Card>
          </div>

          {/* Base model node */}
          <div style={{ position: "absolute", left: 570, top: 280, width: 380, height: 140, opacity: exit1 }}>
            <div
              style={{
                width: 380,
                height: 140,
                boxSizing: "border-box",
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 32px ${TOKENS.colors.accentGlow}, 0 14px 32px rgba(0,0,0,0.3)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accent,
                }}
              >
                PRETRAINED
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 32,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Base model
              </span>
              <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>next-token predictor</span>
            </div>
            {frame >= oceanCue ? (
              <div style={{ position: "absolute", left: 0, top: -42, width: 380, display: "flex", justifyContent: "center", ...pop(oceanCue) }}>
                <Pill tone="cyan" size="sm" style={{ fontSize: 15 }}>
                  trained on an ocean of text
                </Pill>
              </div>
            ) : null}
          </div>

          {/* Token probability panel */}
          <div style={{ position: "absolute", left: 1060, top: 250, width: 630, height: 250, opacity: exit1 }}>
            <Card
              tone="cyan"
              glow={frame >= tokenCue}
              padding={0}
              style={{
                width: 630,
                height: 250,
                padding: "20px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  NEXT-TOKEN SAMPLE
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textMuted }}>
                  after the prompt
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 16 }}>
                {TOKENS_PREVIEW.map(([tok, pct], idx) => {
                  const live = pct * (0.95 + 0.05 * Math.sin(frame * 0.11 + idx * 1.4));
                  const isTopPick = idx === 0 && frame >= tokenCue;
                  return (
                    <div key={tok} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span
                        style={{
                          width: 104,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 21,
                          fontWeight: 700,
                          color: isTopPick ? TOKENS.colors.accent : TOKENS.colors.textPrimary,
                        }}
                      >
                        {tok}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 18,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.07)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${live}%`,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: TOKENS.colors.accent,
                            boxShadow: `0 0 14px ${TOKENS.colors.accentGlow}`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          width: 56,
                          textAlign: "right",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {pct}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Continuation card */}
          {frame >= questionCue ? (
            <div
              style={{
                position: "absolute",
                left: 70,
                top: 480,
                width: 900,
                height: 210,
                opacity: Math.min(1, pCont) * exit1,
                transform: `translateY(${interpolate(pCont, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card
                tone="amber"
                padding={0}
                style={{
                  width: 900,
                  height: 210,
                  padding: "18px 26px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  MODEL CONTINUES
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  “Why is the sky blue?”
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 26,
                    fontWeight: 600,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  …and other questions?
                </span>
                <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                  {CONT_CHIPS.map((chip, idx) => {
                    const s = springAt(frame, fps, questionCue + idx * 5, {
                      damping: 13,
                      stiffness: 210,
                      mass: 0.65,
                    });
                    return (
                      <span
                        key={chip}
                        style={{
                          opacity: Math.min(1, s),
                          transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})`,
                          padding: "4px 11px",
                          borderRadius: 8,
                          backgroundColor: TONE_STYLES.cyan.bg,
                          border: `1px solid ${TONE_STYLES.cyan.border}`,
                          color: TONE_STYLES.cyan.main,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                        }}
                      >
                        {chip}
                      </span>
                    );
                  })}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Likelihood meter — glides left on reframe (lands centered at y = 420) */}
          {frame >= predictingCue ? (
            <div
              style={{
                position: "absolute",
                left: 1060,
                top: 530,
                width: 630,
                height: 136,
                opacity: Math.min(1, pPredict),
                transform: `translate(${interpolate(pRef, [0, 1], [0, -990])}px, ${interpolate(
                  pRef,
                  [0, 1],
                  [0, -178]
                )}px)`,
              }}
            >
              <Card
                tone="cyan"
                padding={0}
                style={{
                  width: 630,
                  height: 136,
                  padding: "18px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <MeterBar label="Next-token likelihood" percent={92} tone="cyan" valueLabel="92%" />
              </Card>
            </div>
          ) : null}

          {/* Phase 2 labels */}
          {frame >= optimizesCue ? (
            <div
              style={{
                position: "absolute",
                left: 88,
                top: 304,
                opacity: Math.min(1, pOptLabel),
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accent,
              }}
            >
              PRETRAINING OPTIMIZES
            </div>
          ) : null}
          {frame >= plausibleCue ? (
            <div style={{ position: "absolute", left: 88, top: 516, ...pop(plausibleCue) }}>
              <Pill tone="cyan" size="lg" style={{ fontSize: 26 }}>
                for plausible text
              </Pill>
            </div>
          ) : null}

          {/* Human target card */}
          {frame >= helpfulCue ? (
            <div
              style={{
                position: "absolute",
                left: 830,
                top: 250,
                width: 850,
                height: 340,
                opacity: Math.min(1, pHelpful),
                transform: `translateY(${interpolate(pHelpful, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card
                tone="amber"
                padding={0}
                style={{
                  width: 850,
                  height: 340,
                  padding: "26px 32px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  justifyContent: "center",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  WHAT A HUMAN WANTS
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 38,
                    fontWeight: 700,
                    lineHeight: 1.16,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  A helpful answer a human would prefer
                </span>
                <div
                  style={{
                    borderRadius: 16,
                    backgroundColor: "rgba(245,158,11,0.06)",
                    border: "1px solid rgba(245,158,11,0.3)",
                    padding: "14px 18px",
                    fontSize: 21,
                    lineHeight: 1.4,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  “The sky looks blue because air scatters shorter wavelengths of sunlight.”
                </div>
                {frame >= notCue ? (
                  <div style={{ ...pop(notCue), alignSelf: "flex-start" }}>
                    <Pill tone="amber" size="sm" style={{ fontSize: 18 }}>
                      ✓ a good answer
                    </Pill>
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}

          {/* Objective mismatch connector */}
          {frame >= plausibleCue ? (
            <>
              <svg
                width={1760}
                height={972}
                viewBox="0 0 1760 972"
                style={{ position: "absolute", inset: 0 }}
              >
                <SvgLink x1={700} y1={420} x2={832} y2={420} tone="rose" dashed progress={pMismatch} />
                <SvgLink x1={766} y1={252} x2={766} y2={396} tone="rose" dashed progress={pMismatch} />
                <circle
                  cx={766}
                  cy={420}
                  r={26}
                  fill={TOKENS.colors.surface}
                  stroke={TONE_STYLES.rose.main}
                  strokeWidth={2.5}
                  opacity={Math.min(1, pMismatch)}
                />
                <text
                  x={766}
                  y={429}
                  textAnchor="middle"
                  fill={TONE_STYLES.rose.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={26}
                  fontWeight={800}
                  opacity={Math.min(1, pMismatch)}
                >
                  ≠
                </text>
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 630,
                  top: 186,
                  width: 272,
                  display: "flex",
                  justifyContent: "center",
                  opacity: Math.min(1, pMismatch),
                }}
              >
                <Pill tone="rose" size="sm" style={{ fontSize: 17 }}>
                  objective mismatch
                </Pill>
              </div>
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== BEAT 2 — Demonstrations & the ceiling ===================== */}
      <SceneBeat window={window2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Left group (glides compactly to the left when A/B cards arrive) */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "115px 172px",
              transform: `translate(${interpolate(pB, [0, 1], [0, -40])}px, ${interpolate(
                pB,
                [0, 1],
                [0, 40]
              )}px) scale(${interpolate(pB, [0, 1], [1, 0.62])})`,
            }}
          >
            {/* Step badge + title (immediately visible from beat2 start — zero blank lead-in) */}
            <div
              style={{
                position: "absolute",
                left: 115,
                top: 172,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <Pill tone="cyan" size="sm" style={{ fontSize: 18 }}>
                STEP 1 · SFT
              </Pill>
              {frame >= supervisedCue ? (
                <span
                  style={{
                    ...rise(supervisedCue, 12),
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 31,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Imitate demonstrations
                </span>
              ) : null}
            </div>

            {/* Demonstration cards */}
            {DEMOS.map((text, i) => {
              if (frame < supervisedCue + i * 6) {
                return null;
              }
              const top = 262 + i * 106;
              const left = 115 + (i === 1 ? 14 : 0);
              const rot = [-0.7, 0.6, -0.4][i];
              const pDemo = springAt(frame, fps, supervisedCue + i * 6);
              return (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    left,
                    top,
                    width: 470,
                    height: 88,
                    boxSizing: "border-box",
                    padding: "11px 18px",
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    boxShadow: "0 12px 26px rgba(0,0,0,0.26)",
                    opacity: Math.min(1, pDemo),
                    transform: `rotate(${rot}deg) translateY(${interpolate(pDemo, [0, 1], [22, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    DEMONSTRATION 0{i + 1}
                  </div>
                  <div
                    style={{
                      marginTop: 2,
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 28,
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: TOKENS.colors.textPrimary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {text}
                  </div>
                </div>
              );
            })}

            {/* Arrows to model and output */}
            <svg width={1760} height={972} viewBox="0 0 1760 972" style={{ position: "absolute", inset: 0 }}>
              <SvgLink x1={350} y1={566} x2={350} y2={644} tone="cyan" arrow progress={progressBetween(frame, supervisedCue + 14, supervisedCue + 34)} />
              <SvgLink x1={504} y1={700} x2={606} y2={700} tone="cyan" arrow progress={progressBetween(frame, supervisedCue + 22, supervisedCue + 40)} />
            </svg>
            <div
              style={{
                position: "absolute",
                left: 362,
                top: 594,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TOKENS.colors.accent,
                opacity: progressBetween(frame, supervisedCue + 16, supervisedCue + 30),
              }}
            >
              imitate
            </div>

            {/* Model node */}
            <div
              style={{
                position: "absolute",
                left: 200,
                top: 648,
                width: 300,
                height: 104,
                boxSizing: "border-box",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 30px ${TOKENS.colors.accentGlow}, 0 14px 30px rgba(0,0,0,0.3)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                ...rise(supervisedCue + 10, 16),
              }}
            >
              <Bot size={32} color={TOKENS.colors.accent} strokeWidth={2.2} />
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Model
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  SUPERVISED
                </span>
              </div>
            </div>

            {/* Output card */}
            <div
              style={{
                position: "absolute",
                left: 612,
                top: 648,
                width: 260,
                height: 104,
                boxSizing: "border-box",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
                ...rise(supervisedCue + 24, 16),
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 28,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                imitates ✦
              </span>
              <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>copies the pattern</span>
            </div>
          </div>

          {/* "Works well" card (brief, before ceiling) */}
          {frame >= worksCue && pB < 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 300,
                width: 720,
                height: 200,
                opacity: Math.min(1, pWorks) * Math.max(0, 1 - pCeilPanel * 1.4),
                transform: `translateY(${interpolate(pWorks, [0, 1], [22, 0]) - pCeilPanel * 18}px)`,
              }}
            >
              <Card
                tone="cyan"
                padding={0}
                style={{
                  width: 720,
                  height: 200,
                  padding: "24px 28px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  STEP 1 · WORKS WELL
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Imitate curated gold answers
                </span>
                <span style={{ fontSize: 21, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                  Stable and fast — the first stage of the InstructGPT pipeline.
                </span>
              </Card>
            </div>
          ) : null}

          {/* Ceiling panel */}
          {frame >= ceilingCue ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 230,
                width: 720,
                height: 400,
                opacity: Math.min(1, pCeilPanel) * exitRight,
                transform: `translateY(${interpolate(pCeilPanel, [0, 1], [20, 0]) - pB * 16}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 24,
                  backgroundColor: "rgba(23,33,56,0.55)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              />
              {/* Ceiling beam */}
              <div
                style={{
                  position: "absolute",
                  left: 20,
                  top: 78,
                  width: 680,
                  height: 14,
                  borderRadius: 7,
                  backgroundColor: TOKENS.colors.accentRose,
                  boxShadow: `0 0 26px ${TOKENS.colors.accentRoseGlow}`,
                  transform: `translateY(${interpolate(pBeam, [0, 1], [-130, 0])}px)`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 24,
                  top: 44,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentRose,
                  opacity: Math.min(1, pBeam),
                }}
              >
                CEILING · EVERY POSSIBLE PROMPT?
              </div>
              {/* Coverage meter */}
              <div
                style={{
                  position: "absolute",
                  left: 70,
                  top: 122,
                  width: 80,
                  height: 232,
                  borderRadius: 14,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: `${pCover * 100}%`,
                    background: `linear-gradient(0deg, ${TONE_STYLES.cyan.main}, #7DD3FC)`,
                    boxShadow: `0 0 22px ${TOKENS.colors.accentGlow}`,
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 44,
                  top: 362,
                  width: 132,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                coverage
              </div>
              {/* Quote + support text */}
              <div
                style={{
                  position: "absolute",
                  left: 210,
                  top: 106,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 29,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  opacity: Math.min(1, pBeam),
                }}
              >
                “every possible prompt?”
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 210,
                  top: 150,
                  width: 470,
                  fontSize: 19,
                  lineHeight: 1.4,
                  color: TOKENS.colors.textSecondary,
                  opacity: progressBetween(frame, ceilingCue + 14, ceilingCue + 28),
                }}
              >
                One hand-written gold answer for every prompt? The meter stalls at the beam.
              </div>
              {/* Slow / expensive chips */}
              <div style={{ position: "absolute", left: 210, top: 246, display: "flex", gap: 12 }}>
                {frame >= slowCue ? (
                  <span
                    style={{
                      ...pop(slowCue),
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 18px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1px solid ${TONE_STYLES.rose.border}`,
                      color: TOKENS.colors.textPrimary,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                    }}
                  >
                    <Clock size={20} color={TOKENS.colors.accentRose} strokeWidth={2.3} />
                    SLOW
                  </span>
                ) : null}
                {frame >= expensiveCue ? (
                  <span
                    style={{
                      ...pop(expensiveCue),
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 18px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1px solid ${TONE_STYLES.rose.border}`,
                      color: TOKENS.colors.textPrimary,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                    }}
                  >
                    <DollarSign size={20} color={TOKENS.colors.accentRose} strokeWidth={2.3} />
                    EXPENSIVE
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Counter-example card */}
          {frame >= openCue ? (
            <div
              style={{
                position: "absolute",
                left: 980,
                top: 660,
                width: 700,
                height: 130,
                opacity: Math.min(1, pOpen) * exitRight,
                transform: `translateY(${interpolate(pOpen, [0, 1], [20, 0]) - pB * 16}px)`,
              }}
            >
              <div
                style={{
                  width: 700,
                  height: 130,
                  boxSizing: "border-box",
                  borderRadius: 20,
                  padding: "18px 22px",
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    OPEN-ENDED REQUEST
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 28,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    “Write a friendly reply.”
                  </span>
                </div>
                {frame >= noCue ? (
                  <span
                    style={{
                      ...pop(noCue),
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 16px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      color: TOKENS.colors.accentRose,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      whiteSpace: "nowrap",
                    }}
                  >
                    <X size={18} color={TOKENS.colors.accentRose} strokeWidth={2.8} />
                    no single gold answer
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* A/B comparison (phase B) */}
          {frame >= comparingCue ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 660,
                  top: 190,
                  width: 960,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 16,
                  ...rise(comparingCue, 12),
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  HUMAN PREFERENCE
                </span>
                <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  pick the better reply — no gold answer needed
                </span>
              </div>

              {[
                {
                  label: "A",
                  text: "“Totally get the frustration — let's fix this together. Try restarting the router and tell me what you see.”",
                  tone: "cyan" as const,
                },
                {
                  label: "B",
                  text: "“Router troubleshooting steps: 1. Power cycle. 2. Check cables. 3. Contact support.”",
                  tone: "amber" as const,
                },
              ].map((card, idx) => {
                const start = comparingCue + 4 + idx * 6;
                const p = springAt(frame, fps, start, { damping: 15, stiffness: 180, mass: 0.8 });
                if (frame < start) {
                  return null;
                }
                const left = 660 + idx * 500;
                const t = TONE_STYLES[card.tone];
                const isA = idx === 0;
                return (
                  <div
                    key={card.label}
                    style={{
                      position: "absolute",
                      left,
                      top: 246,
                      width: 460,
                      height: 330,
                      opacity: Math.min(1, p),
                      transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        width: 460,
                        height: 330,
                        boxSizing: "border-box",
                        borderRadius: 22,
                        padding: "22px 26px",
                        backgroundColor: TOKENS.colors.surface,
                        border: `1.5px solid ${
                          isA && frame >= clickFrame ? TONE_STYLES.amber.main : t.border
                        }`,
                        boxShadow:
                          isA && frame >= clickFrame
                            ? `0 0 34px ${TOKENS.colors.accentWarmGlow}, 0 16px 34px rgba(0,0,0,0.3)`
                            : "0 16px 34px rgba(0,0,0,0.28)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <span
                          style={{
                            width: 40,
                            height: 40,
                            borderRadius: 12,
                            backgroundColor: t.bg,
                            border: `1.5px solid ${t.border}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 22,
                            fontWeight: 800,
                            color: t.main,
                          }}
                        >
                          {card.label}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 25,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          Answer {card.label}
                        </span>
                      </div>
                      <div
                        style={{
                          fontSize: 21,
                          lineHeight: 1.45,
                          color: TOKENS.colors.textPrimary,
                          flex: 1,
                        }}
                      >
                        {card.text}
                      </div>
                      {isA && frame >= clickFrame ? (
                        <div style={{ ...pop(clickFrame + 2), alignSelf: "flex-start" }}>
                          <Pill tone="amber" size="sm" style={{ fontSize: 18 }}>
                            ✓ PREFERRED
                          </Pill>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}

              {/* Cursor */}
              {cursorOpacity > 0.01 ? (
                <svg
                  width={42}
                  height={42}
                  viewBox="0 0 36 36"
                  style={{
                    position: "absolute",
                    left: cursorX,
                    top: cursorY,
                    opacity: cursorOpacity,
                    transform: `scale(${clickBounce})`,
                    transformOrigin: "4px 4px",
                    filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.45))",
                  }}
                >
                  <path
                    d="M5 3 L5 28 L12 21 L17 31 L21 29 L16 19 L26 19 Z"
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth={2.4}
                    strokeLinejoin="round"
                  />
                </svg>
              ) : null}

              {/* Handwritten takeaway */}
              {frame >= writingCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 660,
                    top: 636,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 42,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: Math.min(1, pScratch),
                    transform: `rotate(-1.5deg) translateY(${interpolate(pScratch, [0, 1], [12, 0])}px)`,
                  }}
                >
                  no perfect answer needed — just compare.
                </div>
              ) : null}
            </>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
