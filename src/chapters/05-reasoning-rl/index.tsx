import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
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

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const CHAIN_NODES = [
  { label: "Plan", detail: "break it down" },
  { label: "Compute", detail: "run the steps" },
  { label: "Check", detail: "verify the answer" },
];

const CANDIDATES = [
  { route: "plan → multiply → add", answer: "417", reward: "1.00", adv: 1.0, ok: true },
  { route: "plan → factor → check", answer: "417", reward: "0.70", adv: 0.62, ok: true },
  { route: "guess → skip steps", answer: "409", reward: "0.10", adv: -0.42, ok: false },
  { route: "pattern match only", answer: "425", reward: "0.00", adv: -1.0, ok: false },
];

const PASS = { r1Zero: 77.9, r1: 79.8, start: 15.6 };
const CHART_POINTS: Array<[number, number]> = [
  [140, PASS.start],
  [300, 31.5],
  [460, 48.8],
  [610, 64.2],
  [760, PASS.r1Zero],
];
const chartY = (pct: number) => 330 - (pct / 100) * 270;
const CHART_LINE = CHART_POINTS.map(
  ([x, pct], idx) => `${idx === 0 ? "M" : "L"} ${x} ${chartY(pct).toFixed(1)}`
).join(" ");

const cardStyle = (border: string, extra?: React.CSSProperties): React.CSSProperties => ({
  position: "absolute",
  borderRadius: 22,
  backgroundColor: "rgba(28, 40, 66, 0.92)",
  border: `1.5px solid ${border}`,
  boxShadow: "0 14px 32px rgba(0, 0, 0, 0.3)",
  ...extra,
});

const tagStyle = (color: string): React.CSSProperties => ({
  fontFamily: TOKENS.fonts.mono,
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: "0.12em",
  color,
});

/**
 * Chapter 05 — Reasoning RL.
 *
 * Paragraph 8: hard problem + one-shot guess → unfolding chain of thought →
 * imitation-cost panel + broken trace → verifiable-reward loop with GRPO.
 * Paragraph 9: base model → pure RL loop → AIME 2024 climb (15.6 → 77.9, R1 79.8)
 * → verifier shields vs. open-ended tasks → reward-hacking detour + practical blend.
 */
export const ReasoningRLChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0];
  const clip2 = clips[1];
  const beat8 = clipRange(clip1, chapter.startFrame, 0, 1133);
  const beat9 = clipRange(clip2, chapter.startFrame, 1133, 1224);

  // Paragraph 8 cues
  const guessCue = cueFrame(clip1, "guess", 61, chapter.startFrame);
  const chainCue = cueFrame(clip1, "chain", 158, chapter.startFrame);
  const limitCue = cueFrame(clip1, "limit", 311, chapter.startFrame);
  const expensiveCue = cueFrame(clip1, "expensive", 365, chapter.startFrame);
  const convincingCue = cueFrame(clip1, "convincing", 406, chapter.startFrame);
  const wrongCue = cueFrame(clip1, "wrong", 457, chapter.startFrame);
  const offersCue = cueFrame(clip1, "offers", 551, chapter.startFrame);
  const checkableCue = cueFrame(clip1, "checkable", 619, chapter.startFrame);
  const mathCue = cueFrame(clip1, "math", 652, chapter.startFrame);
  const codingCue = cueFrame(clip1, "coding", 676, chapter.startFrame);
  const testCue = cueFrame(clip1, "test", 683, chapter.startFrame);
  const rewardCue = cueFrame(clip1, "reward", 757, chapter.startFrame, 0);
  const relativeCue = cueFrame(clip1, "relative", 871, chapter.startFrame);
  const samplesCue = cueFrame(clip1, "samples", 959, chapter.startFrame);
  const comparesCue = cueFrame(clip1, "compares", 1014, chapter.startFrame);

  // Paragraph 9 cues
  const baseCue = cueFrame(clip2, "base", 127, chapter.startFrame);
  const climbedCue = cueFrame(clip2, "climbed", 401, chapter.startFrame);
  const finalCue = cueFrame(clip2, "final", 512, chapter.startFrame);
  const stageCue = cueFrame(clip2, "stage", 681, chapter.startFrame);
  const checkedCue = cueFrame(clip2, "checked", 839, chapter.startFrame);
  const shortcutsCue = cueFrame(clip2, "shortcuts", 1047, chapter.startFrame);

  const window8 = sceneWindow(frame, beat8.start, beat8.end, {
    fadeInFrames: 0,
    fadeOutFrames: 10,
  });
  const window9 = sceneWindow(frame, beat9.start - 10, beat9.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  /* ------------------------- P8 motion values ------------------------ */
  const guessSpring = clamp01(springAt(frame, fps, guessCue, { damping: 15, stiffness: 170 }));
  const chainSpring = clamp01(springAt(frame, fps, chainCue, { damping: 17, stiffness: 145 }));
  const limitSpring = clamp01(springAt(frame, fps, limitCue, { damping: 17, stiffness: 140 }));
  const rewardSpring = clamp01(springAt(frame, fps, rewardCue, { damping: 17, stiffness: 145 }));
  const chainPathP = progressBetween(frame, chainCue, chainCue + 48);
  const preOut =
    frame >= rewardCue
      ? interpolate(frame, [rewardCue, rewardCue + 10], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const loopIn = progressBetween(frame, rewardCue, rewardCue + 10);
  const updatePathP = progressBetween(frame, rewardCue + 58, rewardCue + 104);
  const pulseGlow = 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.07));
  const expensiveSpring = clamp01(
    springAt(frame, fps, expensiveCue, { damping: 16, stiffness: 160 })
  );
  const convincingSpring = clamp01(
    springAt(frame, fps, convincingCue, { damping: 16, stiffness: 160 })
  );
  const wrongSpring = clamp01(
    springAt(frame, fps, wrongCue, { damping: 15, stiffness: 170 })
  );
  const offersSpring = clamp01(
    springAt(frame, fps, offersCue, { damping: 16, stiffness: 155 })
  );
  const checkableSpring = clamp01(
    springAt(frame, fps, checkableCue, { damping: 16, stiffness: 160 })
  );
  const mathSpring = clamp01(springAt(frame, fps, mathCue, { damping: 16, stiffness: 170 }));
  const codingSpring = clamp01(springAt(frame, fps, codingCue, { damping: 16, stiffness: 170 }));
  const testSpring = clamp01(springAt(frame, fps, testCue, { damping: 16, stiffness: 170 }));
  const relativeSpring = clamp01(
    springAt(frame, fps, relativeCue, { damping: 15, stiffness: 170 })
  );
  const samplesSpring = clamp01(
    springAt(frame, fps, samplesCue, { damping: 16, stiffness: 160 })
  );
  const updatesSpring = clamp01(
    springAt(frame, fps, relativeCue, { damping: 15, stiffness: 170 })
  );
  const strongerSpring = clamp01(
    springAt(frame, fps, samplesCue, { damping: 15, stiffness: 170 })
  );
  const emeraldBreath = 0.5 + 0.5 * Math.sin(frame * 0.09);
  const roseBreath = 0.5 + 0.5 * Math.sin(frame * 0.11);
  const amberBreath = 0.5 + 0.5 * Math.sin(frame * 0.1);
  const sampleGlowIdx =
    frame >= samplesCue && frame < comparesCue
      ? Math.floor((frame - samplesCue) / 26) % CANDIDATES.length
      : -1;
  const compareGlowIdx =
    frame >= comparesCue ? Math.floor((frame - comparesCue) / 26) % CANDIDATES.length : -1;
  const wrongShake =
    frame >= wrongCue
      ? Math.sin((frame - wrongCue) * 0.75) *
        3.5 *
        Math.max(0, 1 - (frame - wrongCue) / 42)
      : 0;

  /* ------------------------- P9 motion values ------------------------ */
  const baseSpring = clamp01(springAt(frame, fps, baseCue, { damping: 16, stiffness: 155 }));
  const climbP = progressBetween(frame, climbedCue + 4, climbedCue + 86);
  const finalSpring = clamp01(springAt(frame, fps, finalCue, { damping: 16, stiffness: 155 }));
  const stageSpring = clamp01(springAt(frame, fps, stageCue, { damping: 17, stiffness: 145 }));
  const checkedSpring = clamp01(springAt(frame, fps, checkedCue, { damping: 16, stiffness: 155 }));
  const openP = progressBetween(frame, checkedCue + 34, checkedCue + 64);
  const shortcutsSpring = clamp01(
    springAt(frame, fps, shortcutsCue, { damping: 16, stiffness: 155 })
  );
  const hackingSpring = clamp01(
    springAt(frame, fps, shortcutsCue + 46, { damping: 15, stiffness: 170 })
  );
  const blendSpring = clamp01(
    springAt(frame, fps, shortcutsCue + 74, { damping: 17, stiffness: 145 })
  );
  const passProgress =
    frame < baseCue
      ? 0
      : frame < climbedCue
      ? progressBetween(frame, baseCue, baseCue + 24) * (PASS.start / PASS.r1Zero)
      : interpolate(climbP, [0, 1], [PASS.start / PASS.r1Zero, 1]);
  const gaugeNeedle = -58 + 92 * shortcutsSpring + 10 * Math.abs(Math.sin(frame * 0.14)) * hackingSpring;

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="emerald">
      {/* ==================== Paragraph 8 SFX ==================== */}
      <Sfx name="pop-in" from={guessCue} volume={0.27} />
      <Sfx name="slide" from={chainCue} volume={0.24} durationInFrames={28} />
      <Sfx name="glitch-short" from={limitCue} volume={0.15} durationInFrames={22} />
      <Sfx name="success-ding" from={rewardCue} volume={0.27} />

      {/* ==================== Paragraph 9 SFX ==================== */}
      <Sfx name="slide" from={baseCue} volume={0.24} durationInFrames={28} />
      <Sfx name="scale-up" from={climbedCue} volume={0.27} />
      <Sfx name="success-ding" from={checkedCue} volume={0.26} />
      <Sfx name="thud-low" from={shortcutsCue} volume={0.26} durationInFrames={26} />

      {/* ==================== PARAGRAPH 8: REASONING LAB ==================== */}
      <SceneBeat window={window8}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ---------- Pre-reward reasoning workspace ---------- */}
          {preOut > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: preOut }}>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: `translateY(${-270 * limitSpring}px)`,
                }}
              >
                {/* Question card */}
                <div
                  style={cardStyle("rgba(56, 189, 248, 0.45)", {
                    left: 88,
                    top: 330,
                    width: 420,
                    height: 210,
                    padding: "22px 24px",
                  })}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={tagStyle(TONE_STYLES.cyan.main)}>HARD PROBLEM</span>
                    <Pill tone="cyan" size="sm">
                      math · code
                    </Pill>
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 38,
                      fontWeight: 700,
                      color: C.textPrimary,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    17 × 24 + 9 = ?
                  </div>
                  <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        backgroundColor: TONE_STYLES.emerald.main,
                        boxShadow: `0 0 12px ${TONE_STYLES.emerald.glow}`,
                      }}
                    />
                    <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                      a checkable result is waiting downstream
                    </span>
                  </div>
                </div>

                {/* Direct arrow (dims once chain unfolds) */}
                <svg
                  width={1760}
                  height={972}
                  viewBox="0 0 1760 972"
                  style={{ position: "absolute", inset: 0, overflow: "visible" }}
                >
                  <g opacity={1 - 0.84 * chainSpring}>
                    <SvgPathDraw
                      d="M 518 435 L 1262 435"
                      progress={1}
                      tone="cyan"
                      strokeWidth={3.5}
                    />
                    <polygon points="1276,435 1256,425 1256,445" fill={TONE_STYLES.cyan.main} />
                  </g>
                  <text
                    x={890}
                    y={412}
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={700}
                    letterSpacing="0.1em"
                    opacity={1 - 0.85 * chainSpring}
                  >
                    ONE DIRECT GUESS
                  </text>
                </svg>

                {/* Intermediate thought nodes appearing on `chain` */}
                {frame >= chainCue - 2
                  ? CHAIN_NODES.map((node, idx) => {
                      const p = clamp01(
                        springAt(frame, fps, chainCue + idx * 9, {
                          damping: 16,
                          stiffness: 155,
                        })
                      );
                      const x = 556 + idx * 244;
                      return (
                        <div
                          key={node.label}
                          style={{
                            position: "absolute",
                            left: x,
                            top: 378,
                            width: 192,
                            height: 114,
                            borderRadius: 20,
                            backgroundColor: "rgba(28, 40, 66, 0.94)",
                            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                            boxShadow: `0 0 ${16 + 10 * p}px ${TONE_STYLES.cyan.glow}, 0 12px 26px rgba(0,0,0,0.3)`,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 5,
                            ...reveal(p, 16, 0.9),
                          }}
                        >
                          <span
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: "50%",
                              backgroundColor: TONE_STYLES.cyan.bg,
                              border: `1px solid ${TONE_STYLES.cyan.border}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 13,
                              fontWeight: 800,
                              color: TONE_STYLES.cyan.main,
                            }}
                          >
                            {idx + 1}
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 25,
                              fontWeight: 700,
                              color: C.textPrimary,
                            }}
                          >
                            {node.label}
                          </span>
                          <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>
                            {node.detail}
                          </span>
                        </div>
                      );
                    })
                  : null}

                {/* Chain connector path */}
                {frame >= chainCue ? (
                  <svg
                    width={1760}
                    height={972}
                    viewBox="0 0 1760 972"
                    style={{ position: "absolute", inset: 0, overflow: "visible" }}
                  >
                    <SvgPathDraw
                      d="M 508 435 C 524 435, 532 435, 548 435 M 752 435 L 792 435 M 992 435 L 1032 435 M 1236 435 L 1266 435"
                      progress={chainPathP}
                      tone="cyan"
                      strokeWidth={3}
                    />
                  </svg>
                ) : null}

                {/* Answer bubble */}
                <div
                  style={{
                    position: "absolute",
                    left: 1290,
                    top: 342,
                    width: 350,
                    height: 186,
                    borderRadius: 26,
                    backgroundColor: "rgba(28, 40, 66, 0.94)",
                    border: `1.5px solid ${
                      frame >= chainCue + 30
                        ? TONE_STYLES.emerald.border
                        : frame >= guessCue
                        ? TONE_STYLES.amber.border
                        : "rgba(56, 189, 248, 0.42)"
                    }`,
                    boxShadow:
                      frame >= chainCue + 30
                        ? `0 0 26px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.3)`
                        : "0 14px 30px rgba(0, 0, 0, 0.3)",
                    padding: "20px 24px",
                    transform:
                      frame >= chainCue
                        ? `scale(${0.96 + 0.04 * chainSpring})`
                        : `scale(${1 + 0.05 * guessSpring})`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={tagStyle(TONE_STYLES.amber.main)}>ANSWER</span>
                    {frame >= guessCue ? (
                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: "50%",
                          backgroundColor: TONE_STYLES.amber.bg,
                          border: `1.5px solid ${TONE_STYLES.amber.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: TONE_STYLES.amber.main,
                          transform: `scale(${0.7 + 0.3 * guessSpring}) rotate(${Math.sin(
                            frame * 0.09
                          ) * 6}deg)`,
                        }}
                      >
                        ?
                      </span>
                    ) : null}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 56,
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      color: frame >= chainCue + 30 ? TONE_STYLES.emerald.main : C.textPrimary,
                    }}
                  >
                    417
                  </div>
                  <div style={{ marginTop: 6, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    {frame >= chainCue + 30
                      ? "reasoned step by step · checked"
                      : frame >= guessCue
                      ? "one shot · uncertain · no check"
                      : "a single guess"}
                  </div>
                </div>
              </div>

              {/* Limit panel on `limit` */}
              {frame >= limitCue - 2 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 88,
                    top: 318,
                    width: 1584,
                    height: 600,
                    borderRadius: 26,
                    backgroundColor: "rgba(22, 33, 56, 0.88)",
                    border: "1.5px solid rgba(251, 113, 133, 0.34)",
                    boxShadow: "0 18px 42px rgba(0, 0, 0, 0.34)",
                    padding: "22px 28px",
                    ...reveal(limitSpring, 22, 0.97),
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={tagStyle(TONE_STYLES.rose.main)}>IMITATION HAS A CEILING</span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.handwritten,
                        fontSize: 27,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      good explanations are scarce — and plausibility isn't correctness
                    </span>
                  </div>

                  {/* Three columns */}
                  <div
                    style={{
                      marginTop: 22,
                      display: "grid",
                      gridTemplateColumns: "520px 1fr 440px",
                      gap: 26,
                      height: 478,
                    }}
                  >
                    {/* Col 1: expensive human explanation cards + cost counter */}
                    <div
                      style={{
                        borderRadius: 20,
                        backgroundColor: "rgba(28, 40, 66, 0.74)",
                        border: "1.5px solid rgba(255,255,255,0.1)",
                        padding: "18px 20px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={tagStyle(TOKENS.colors.textSecondary)}>HUMAN TRACES</span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 700,
                            color: TOKENS.colors.textMuted,
                          }}
                        >
                          expensive to collect
                        </span>
                      </div>
                      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                        {[0, 1, 2].map((idx) => {
                          const p = clamp01(
                            springAt(frame, fps, limitCue + 4 + idx * 8, {
                              damping: 16,
                              stiffness: 155,
                            })
                          );
                          return (
                            <div
                              key={idx}
                              style={{
                                height: 68,
                                borderRadius: 14,
                                backgroundColor: "rgba(56, 189, 248, 0.08)",
                                border: "1px solid rgba(56, 189, 248, 0.3)",
                                padding: "10px 14px",
                                display: "flex",
                                alignItems: "center",
                                gap: 12,
                                ...reveal(p, 14, 0.96),
                              }}
                            >
                              <span
                                style={{
                                  width: 34,
                                  height: 34,
                                  borderRadius: 10,
                                  backgroundColor: TONE_STYLES.cyan.bg,
                                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 14,
                                  fontWeight: 800,
                                  color: TONE_STYLES.cyan.main,
                                  flexShrink: 0,
                                }}
                              >
                                {idx + 1}
                              </span>
                              <div>
                                <div style={{ fontSize: 18, fontWeight: 700, color: C.textPrimary }}>
                                  Expert-written solution
                                </div>
                                <div style={{ fontSize: 14, color: TOKENS.colors.textSecondary }}>
                                  step-by-step reasoning trace
                                </div>
                              </div>
                              <span
                                style={{
                                  marginLeft: "auto",
                                  display: "inline-block",
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 15,
                                  fontWeight: 800,
                                  color: TONE_STYLES.amber.main,
                                  textShadow:
                                    frame >= expensiveCue
                                      ? `0 0 ${8 + 6 * amberBreath}px ${TONE_STYLES.amber.glow}`
                                      : "none",
                                  transform: `scale(${
                                    1 +
                                    (frame >= expensiveCue
                                      ? 0.16 * expensiveSpring * (0.75 + 0.25 * amberBreath)
                                      : 0)
                                  })`,
                                }}
                              >
                                $$$
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div
                        style={{
                          marginTop: 16,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          paddingTop: 14,
                          borderTop: "1px solid rgba(255,255,255,0.1)",
                          ...reveal(expensiveSpring, 10, 0.97),
                        }}
                      >
                        <span
                          style={{
                            fontSize: 18,
                            color:
                              frame >= expensiveCue
                                ? TONE_STYLES.amber.main
                                : TOKENS.colors.textSecondary,
                            fontWeight: frame >= expensiveCue ? 700 : 400,
                          }}
                        >
                          cost to scale high-quality traces
                        </span>
                        <span
                          style={{
                            display: "inline-block",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 24,
                            fontWeight: 800,
                            color: TONE_STYLES.amber.main,
                            transform: `translateY(${
                              frame >= expensiveCue ? -3 * Math.abs(Math.sin(frame * 0.14)) : 0
                            }px) scale(${1 + 0.14 * expensiveSpring * (0.7 + 0.3 * amberBreath)})`,
                          }}
                        >
                          ↑↑↑
                        </span>
                      </div>
                    </div>

                    {/* Col 2: convincing but wrong card + broken chain */}
                    <div
                      style={{
                        borderRadius: 20,
                        backgroundColor: "rgba(28, 40, 66, 0.74)",
                        border: `1.5px solid rgba(251, 113, 133, ${(
                          0.36 +
                          0.34 * convincingSpring
                        ).toFixed(3)})`,
                        boxShadow:
                          frame >= convincingCue
                            ? `0 0 ${8 + 18 * convincingSpring * (0.65 + 0.35 * roseBreath)}px ${
                                TONE_STYLES.rose.glow
                              }`
                            : "none",
                        padding: "20px 24px",
                        display: "flex",
                        flexDirection: "column",
                        ...reveal(
                          springAt(frame, fps, limitCue + 18, { damping: 16, stiffness: 155 }),
                          18,
                          0.96
                        ),
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={tagStyle(TONE_STYLES.rose.main)}>PLAUSIBLE TRACE</span>
                        <span
                          style={{
                            display: "inline-block",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 800,
                            color: TONE_STYLES.rose.main,
                            backgroundColor: TONE_STYLES.rose.bg,
                            border: `1.5px solid ${TONE_STYLES.rose.border}`,
                            borderRadius: 999,
                            padding: "5px 12px",
                            boxShadow:
                              frame >= convincingCue
                                ? `0 0 ${8 + 10 * convincingSpring * (0.6 + 0.4 * roseBreath)}px ${
                                    TONE_STYLES.rose.glow
                                  }`
                                : "none",
                            transform: `scale(${
                              0.85 +
                              0.15 * limitSpring +
                              (frame >= convincingCue ? 0.07 * convincingSpring : 0)
                            })`,
                          }}
                        >
                          convincing but wrong
                        </span>
                      </div>
                      <div
                        style={{
                          marginTop: 16,
                          padding: "14px 16px",
                          borderRadius: 14,
                          backgroundColor: "rgba(255,255,255,0.03)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                        }}
                      >
                        {["Step 1: simplify the expression", "Step 2: apply the identity", "Step 3: conclude 409"].map(
                          (line, idx) => (
                            <div
                              key={line}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 10,
                                fontSize: 18,
                                color: idx === 2 ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
                                fontWeight: idx === 2 ? 700 : 500,
                                transform: idx === 2 ? `translateX(${wrongShake}px)` : undefined,
                              }}
                            >
                              <span
                                style={{
                                  width: 22,
                                  height: 22,
                                  borderRadius: "50%",
                                  backgroundColor:
                                    idx === 2 ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.06)",
                                  border: `1px solid ${
                                    idx === 2 ? TONE_STYLES.rose.border : "rgba(255,255,255,0.12)"
                                  }`,
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontSize: 12,
                                  fontWeight: 800,
                                  color: idx === 2 ? TONE_STYLES.rose.main : TOKENS.colors.textMuted,
                                  flexShrink: 0,
                                }}
                              >
                                {idx === 2 ? "✕" : idx + 1}
                              </span>
                              {line}
                            </div>
                          )
                        )}
                      </div>

                      {/* Broken chain visualization */}
                      <div style={{ marginTop: 18, flex: 1 }}>
                        <svg width={420} height={140} viewBox="0 0 420 140" style={{ overflow: "visible" }}>
                          {[0, 1, 2].map((node) => {
                            const cx = 62 + node * 148;
                            const broken = node === 1;
                            return (
                              <g key={node}>
                                {node < 2 ? (
                                  broken ? (
                                    <>
                                      <line
                                        x1={cx + 34}
                                        y1={70}
                                        x2={cx + 62}
                                        y2={70}
                                        stroke={TONE_STYLES.rose.main}
                                        strokeOpacity={
                                          frame >= wrongCue ? 0.55 + 0.45 * roseBreath : 1
                                        }
                                        strokeWidth={4}
                                        strokeLinecap="round"
                                      />
                                      <line
                                        x1={cx + 80}
                                        y1={70}
                                        x2={cx + 100}
                                        y2={70}
                                        stroke={TONE_STYLES.rose.main}
                                        strokeOpacity={
                                          frame >= wrongCue ? 0.55 + 0.45 * roseBreath : 1
                                        }
                                        strokeWidth={4}
                                        strokeLinecap="round"
                                      />
                                    </>
                                  ) : (
                                    <line
                                      x1={cx + 34}
                                      y1={70}
                                      x2={cx + 114}
                                      y2={70}
                                      stroke="rgba(56,189,248,0.5)"
                                      strokeWidth={3}
                                    />
                                  )
                                ) : null}
                                <rect
                                  x={cx - 32}
                                  y={44}
                                  width={64}
                                  height={52}
                                  rx={13}
                                  fill={
                                    broken
                                      ? "rgba(251, 113, 133, 0.1)"
                                      : "rgba(56, 189, 248, 0.1)"
                                  }
                                  stroke={
                                    broken ? TONE_STYLES.rose.border : "rgba(56, 189, 248, 0.45)"
                                  }
                                  strokeWidth={1.5}
                                  strokeDasharray={broken ? "5 5" : undefined}
                                />
                                {broken && frame >= wrongCue - 2 ? (
                                  <circle
                                    cx={cx}
                                    cy={70}
                                    r={34 + 6 * wrongSpring + 4 * roseBreath}
                                    fill="none"
                                    stroke={TONE_STYLES.rose.main}
                                    strokeOpacity={0.25 + 0.55 * wrongSpring * (0.6 + 0.4 * roseBreath)}
                                    strokeWidth={2.5}
                                  />
                                ) : null}
                                <text
                                  x={cx}
                                  y={76}
                                  textAnchor="middle"
                                  fill={broken ? TONE_STYLES.rose.main : TONE_STYLES.cyan.main}
                                  fontFamily={TOKENS.fonts.mono}
                                  fontSize={13}
                                  fontWeight={800}
                                >
                                  {broken ? "gap" : ["plan", "check"][node === 0 ? 0 : 1]}
                                </text>
                              </g>
                            );
                          })}
                          <text
                            x={210}
                            y={128}
                            textAnchor="middle"
                            fill={TOKENS.colors.textMuted}
                            fontFamily={TOKENS.fonts.mono}
                            fontSize={13}
                            fontWeight={700}
                          >
                            a broken step can still sound convincing
                          </text>
                        </svg>
                      </div>
                    </div>

                    {/* Col 3: takeaway */}
                    <div
                      style={{
                        borderRadius: 20,
                        backgroundColor: "rgba(28, 40, 66, 0.74)",
                        border: "1.5px solid rgba(56, 189, 248, 0.28)",
                        padding: "20px 24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        ...reveal(
                          springAt(frame, fps, limitCue + 28, { damping: 16, stiffness: 150 }),
                          18,
                          0.96
                        ),
                      }}
                    >
                      <div>
                        <span style={tagStyle(TONE_STYLES.cyan.main)}>THE LIMIT</span>
                        <div
                          style={{
                            marginTop: 10,
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 30,
                            fontWeight: 700,
                            lineHeight: 1.2,
                            color: C.textPrimary,
                          }}
                        >
                          Imitating explanations can't guarantee the right answer
                        </div>
                        <div
                          style={{
                            marginTop: 14,
                            fontFamily: TOKENS.fonts.handwritten,
                            fontSize: 27,
                            fontWeight: 700,
                            lineHeight: 1.3,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          traces are expensive, and confidence is not correctness
                        </div>
                      </div>
                      <div
                        style={{
                          borderRadius: 14,
                          backgroundColor: "rgba(52, 211, 153, 0.08)",
                          border: `1px solid rgba(52, 211, 153, ${(
                            0.36 +
                            0.38 * offersSpring
                          ).toFixed(3)})`,
                          boxShadow:
                            frame >= offersCue
                              ? `0 0 ${8 + 14 * offersSpring * (0.6 + 0.4 * emeraldBreath)}px ${
                                  TONE_STYLES.emerald.glow
                                }`
                              : "none",
                          padding: "14px 16px",
                          ...reveal(offersSpring, 14, 0.95),
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <span
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: "50%",
                              backgroundColor: TONE_STYLES.emerald.main,
                              boxShadow: `0 0 ${8 + 8 * emeraldBreath}px ${TONE_STYLES.emerald.glow}`,
                            }}
                          />
                          <span style={{ fontSize: 18, fontWeight: 700, color: TONE_STYLES.emerald.main }}>
                            What if the outcome can be checked?
                          </span>
                        </div>
                        <div
                          style={{
                            marginTop: 6,
                            fontSize: 17,
                            lineHeight: 1.35,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          Then the model can learn from trial and error instead of imitation.
                        </div>
                        <div
                          style={{
                            marginTop: 10,
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            flexWrap: "wrap",
                          }}
                        >
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 12,
                              fontWeight: 800,
                              letterSpacing: "0.04em",
                              color: TONE_STYLES.emerald.main,
                              ...reveal(checkableSpring, 8, 0.9),
                            }}
                          >
                            checkable result:
                          </span>
                          {[
                            { label: "∑ math", cue: mathCue, p: mathSpring },
                            { label: "{ } coding", cue: codingCue, p: codingSpring },
                            { label: "✓ unit test", cue: testCue, p: testSpring },
                          ].map((chip) => (
                            <span
                              key={chip.label}
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 13,
                                fontWeight: 800,
                                color: C.textPrimary,
                                backgroundColor: "rgba(52, 211, 153, 0.14)",
                                border: "1px solid rgba(52, 211, 153, 0.5)",
                                borderRadius: 999,
                                padding: "4px 10px",
                                whiteSpace: "nowrap",
                                ...reveal(chip.p, 8, 0.88),
                              }}
                            >
                              {chip.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* ---------- Reward loop (on `reward`) ---------- */}
          {frame >= rewardCue ? (
            <div style={{ position: "absolute", inset: 0, opacity: loopIn }}>
              <div style={{ position: "absolute", left: 80, top: 36, ...reveal(rewardSpring, 12, 0.97) }}>
                <span style={tagStyle(TONE_STYLES.emerald.main)}>RL WITH VERIFIABLE REWARDS</span>
              </div>

              {/* Question card */}
              <div
                style={cardStyle("rgba(56, 189, 248, 0.44)", {
                  left: 76,
                  top: 72,
                  width: 380,
                  height: 128,
                  padding: "16px 20px",
                  ...reveal(rewardSpring, 18, 0.97),
                })}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.cyan.main)}>QUESTION</span>
                  <Pill tone="emerald" size="sm">
                    checkable
                  </Pill>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 29,
                    fontWeight: 700,
                    color: C.textPrimary,
                  }}
                >
                  17 × 24 + 9 = ?
                </div>
              </div>

              {/* Policy card */}
              <div
                style={cardStyle("rgba(56, 189, 248, 0.55)", {
                  left: 76,
                  top: 318,
                  width: 380,
                  height: 196,
                  padding: "18px 22px",
                  ...reveal(
                    springAt(frame, fps, rewardCue + 4, { damping: 17, stiffness: 145 }),
                    18,
                    0.96
                  ),
                })}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.cyan.main)}>POLICY</span>
                  <Pill tone="cyan" size="sm">
                    being trained
                  </Pill>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    color: C.textPrimary,
                  }}
                >
                  Model
                </div>
                <div style={{ marginTop: 6, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  tries many reasoning routes for the same question
                </div>
                <div
                  style={{
                    marginTop: 12,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1px solid ${TONE_STYLES.emerald.border}`,
                    borderRadius: 999,
                    padding: "5px 12px",
                    boxShadow:
                      frame >= relativeCue
                        ? `0 0 ${8 + 10 * updatesSpring * (0.5 + 0.5 * emeraldBreath)}px ${
                            TONE_STYLES.emerald.glow
                          }`
                        : "none",
                    transform: `scale(${
                      1 +
                      (frame >= relativeCue
                        ? 0.04 * updatesSpring * (0.65 + 0.35 * emeraldBreath)
                        : 0) +
                      (frame >= samplesCue ? 0.05 * strongerSpring : 0)
                    })`,
                    transformOrigin: "left center",
                  }}
                >
                  ✓ updated toward stronger routes
                </div>
              </div>

              {/* Fan paths question → candidates */}
              <svg
                width={1760}
                height={972}
                viewBox="0 0 1760 972"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                {CANDIDATES.map((cand, idx) => {
                  const rowCenter = 221 + idx * 110;
                  const p = progressBetween(frame, rewardCue + 8 + idx * 6, rewardCue + 40 + idx * 6);
                  return (
                    <SvgPathDraw
                      key={`fan-${cand.route}`}
                      d={`M 456 128 C 492 128, 486 ${rowCenter}, 520 ${rowCenter}`}
                      progress={p}
                      tone="cyan"
                      strokeWidth={2.6}
                      opacity={0.75}
                    />
                  );
                })}
              </svg>

              {/* Group sampling annotation on `samples` */}
              {frame >= samplesCue - 2 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 520,
                    top: 130,
                    width: 380,
                    display: "flex",
                    justifyContent: "center",
                    ...reveal(samplesSpring, 10, 0.97),
                  }}
                >
                  <Pill tone="cyan" size="sm">
                    sample a group · one question
                  </Pill>
                </div>
              ) : null}

              {/* Candidate cards */}
              {CANDIDATES.map((cand, idx) => {
                const top = 176 + idx * 110;
                const p = clamp01(
                  springAt(frame, fps, rewardCue + 6 + idx * 6, {
                    damping: 17,
                    stiffness: 150,
                  })
                );
                const rewardP = clamp01(
                  springAt(frame, fps, rewardCue + 26 + idx * 6, {
                    damping: 15,
                    stiffness: 175,
                  })
                );
                const isSampleHighlight = idx === sampleGlowIdx;
                const strongerGlow =
                  cand.ok && frame >= samplesCue
                    ? strongerSpring * (0.6 + 0.4 * emeraldBreath)
                    : 0;
                return (
                  <div
                    key={cand.route}
                    style={cardStyle(
                      cand.ok ? "rgba(56, 189, 248, 0.32)" : "rgba(251, 113, 133, 0.28)",
                      {
                        left: 520,
                        top,
                        width: 380,
                        height: 90,
                        padding: "13px 16px",
                        ...reveal(p, 16, 0.96),
                        ...(isSampleHighlight
                          ? {
                              border: `1.5px solid ${TONE_STYLES.cyan.main}`,
                              boxShadow: `0 0 22px ${TONE_STYLES.cyan.glow}, 0 14px 32px rgba(0,0,0,0.3)`,
                            }
                          : {}),
                        ...(strongerGlow > 0.01
                          ? {
                              border: `1.5px solid ${TONE_STYLES.emerald.main}`,
                              boxShadow: `0 0 ${10 + 18 * strongerGlow}px ${
                                TONE_STYLES.emerald.glow
                              }, 0 14px 32px rgba(0,0,0,0.3)`,
                            }
                          : {}),
                      }
                    )}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        route {idx + 1} · {cand.route}
                      </span>
                      {frame >= rewardCue + 26 + idx * 6 ? (
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 12,
                            fontWeight: 800,
                            color: cand.ok ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main,
                            backgroundColor: cand.ok
                              ? TONE_STYLES.emerald.bg
                              : TONE_STYLES.rose.bg,
                            border: `1px solid ${
                              cand.ok ? TONE_STYLES.emerald.border : TONE_STYLES.rose.border
                            }`,
                            borderRadius: 999,
                            padding: "3px 9px",
                            transform: `scale(${0.85 + 0.15 * rewardP})`,
                          }}
                        >
                          r = {cand.reward}
                        </span>
                      ) : null}
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 30,
                          fontWeight: 800,
                          color: C.textPrimary,
                        }}
                      >
                        answer {cand.answer}
                      </span>
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 6,
                          fontSize: 16,
                          fontWeight: 700,
                          color: cand.ok ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main,
                        }}
                      >
                        {cand.ok ? "✓ correct" : "✕ wrong"}
                      </span>
                    </div>
                  </div>
                );
              })}

              {/* Verifier block */}
              <div
                style={cardStyle(TONE_STYLES.emerald.border, {
                  left: 990,
                  top: 186,
                  width: 240,
                  height: 430,
                  backgroundColor: "rgba(18, 42, 46, 0.92)",
                  boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}, 0 16px 36px rgba(0,0,0,0.32)`,
                  padding: "22px 18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  ...reveal(
                    springAt(frame, fps, rewardCue + 10, { damping: 16, stiffness: 155 }),
                    18,
                    0.94
                  ),
                })}
              >
                <div style={tagStyle(TONE_STYLES.emerald.main)}>VERIFIER</div>
                <div
                  style={{
                    width: 92,
                    height: 92,
                    borderRadius: "50%",
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TONE_STYLES.emerald.main}`,
                    boxShadow: `0 0 ${16 + 14 * pulseGlow}px ${TONE_STYLES.emerald.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 40,
                    fontWeight: 800,
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  ✓
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
                  {[
                    { label: "Math checker", glyph: "∑" },
                    { label: "Unit tests", glyph: "{ }" },
                  ].map((tool, idx) => (
                    <div
                      key={tool.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "10px 12px",
                        borderRadius: 12,
                        backgroundColor: "rgba(52, 211, 153, 0.08)",
                        border: "1px solid rgba(52, 211, 153, 0.34)",
                        ...reveal(
                          springAt(frame, fps, rewardCue + 18 + idx * 8, {
                            damping: 16,
                            stiffness: 160,
                          }),
                          10,
                          0.95
                        ),
                      }}
                    >
                      <span
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          color: TONE_STYLES.emerald.main,
                          flexShrink: 0,
                        }}
                      >
                        {tool.glyph}
                      </span>
                      <span style={{ fontSize: 17, fontWeight: 600, color: C.textPrimary }}>
                        {tool.label}
                      </span>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                    textAlign: "center",
                  }}
                >
                  checks every candidate
                </div>
              </div>

              {/* Verifier → scores arrows */}
              <svg
                width={1760}
                height={972}
                viewBox="0 0 1760 972"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                {CANDIDATES.map((cand, idx) => {
                  const rowCenter = 221 + idx * 110;
                  const p = progressBetween(frame, rewardCue + 28 + idx * 6, rewardCue + 50 + idx * 6);
                  return (
                    <g key={`to-score-${cand.route}`}>
                      <SvgPathDraw
                        d={`M 1234 ${rowCenter} L 1284 ${rowCenter}`}
                        progress={p}
                        tone={cand.ok ? "emerald" : "rose"}
                        strokeWidth={2.4}
                      />
                      {p > 0.9 ? (
                        <polygon
                          points={`1288,${rowCenter} 1276,${rowCenter - 6} 1276,${rowCenter + 6}`}
                          fill={
                            cand.ok ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main
                          }
                        />
                      ) : null}
                    </g>
                  );
                })}
              </svg>

              {/* Score bars */}
              <div
                style={{
                  position: "absolute",
                  left: 1294,
                  top: 124,
                  width: 400,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  ...reveal(
                    springAt(frame, fps, rewardCue + 30, { damping: 17, stiffness: 150 }),
                    12,
                    0.98
                  ),
                }}
              >
                <span style={tagStyle(TONE_STYLES.amber.main)}>GROUP RELATIVE SCORE</span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  reward − group mean
                </span>
              </div>
              {CANDIDATES.map((cand, idx) => {
                const top = 170 + idx * 110;
                const p = progressBetween(frame, rewardCue + 36 + idx * 8, rewardCue + 82 + idx * 8);
                const positive = cand.adv >= 0;
                const barW = Math.abs(cand.adv) * 118;
                const isCompareHighlight = idx === compareGlowIdx;
                return (
                  <div
                    key={`score-${cand.route}`}
                    style={cardStyle("rgba(255, 255, 255, 0.12)", {
                      left: 1294,
                      top,
                      width: 400,
                      height: 96,
                      backgroundColor: "rgba(22, 33, 56, 0.86)",
                      padding: "14px 18px",
                      ...reveal(
                        springAt(frame, fps, rewardCue + 32 + idx * 6, {
                          damping: 17,
                          stiffness: 150,
                        }),
                        14,
                        0.97
                      ),
                      ...(isCompareHighlight
                        ? {
                            border: `1.5px solid ${TONE_STYLES.amber.main}`,
                            boxShadow: `0 0 ${14 + 12 * amberBreath}px ${
                              TONE_STYLES.amber.glow
                            }, 0 14px 32px rgba(0,0,0,0.3)`,
                          }
                        : {}),
                    })}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 17, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                        route {idx + 1}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 22,
                          fontWeight: 800,
                          color: positive ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main,
                        }}
                      >
                        {positive ? "+" : "−"}
                        {Math.abs(cand.adv).toFixed(2)}
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        position: "relative",
                        height: 22,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      <div
                        style={{
                          position: "absolute",
                          left: "50%",
                          top: 0,
                          bottom: 0,
                          width: 2,
                          backgroundColor: "rgba(255,255,255,0.24)",
                        }}
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 3,
                          bottom: 3,
                          left: positive ? "50%" : `${50 - (barW / 400) * 100 * p}%`,
                          width: `${(barW / 400) * 100 * p}%`,
                          borderRadius: 999,
                          backgroundColor: positive
                            ? TONE_STYLES.emerald.main
                            : TONE_STYLES.rose.main,
                          boxShadow: positive
                            ? `0 0 ${14 + 7 * emeraldBreath}px ${TONE_STYLES.emerald.glow}`
                            : `0 0 ${6 + 5 * roseBreath}px ${TONE_STYLES.rose.glow}`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}

              {/* GRPO update arrow back to policy */}
              <svg
                width={1760}
                height={972}
                viewBox="0 0 1760 972"
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                <SvgPathDraw
                  d="M 1180 668 C 1180 748, 900 782, 640 744 C 512 724, 458 612, 446 518"
                  progress={updatePathP}
                  tone="amber"
                  strokeWidth={4}
                />
                {updatePathP > 0.94 ? (
                  <polygon points="446,504 436,526 456,526" fill={TONE_STYLES.amber.main} />
                ) : null}
                {frame >= relativeCue - 2 ? (
                  <circle
                    cx={446}
                    cy={504}
                    r={10 + 18 * updatesSpring * (0.45 + 0.55 * amberBreath)}
                    fill="none"
                    stroke={TONE_STYLES.amber.main}
                    strokeWidth={3}
                    opacity={0.65 * updatesSpring * (0.35 + 0.65 * amberBreath)}
                  />
                ) : null}
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 742,
                  top: 712,
                  ...reveal(relativeSpring, 12, 0.85),
                }}
              >
                <div
                  style={{
                    transform: `scale(${
                      1 +
                      0.05 * updatesSpring * (0.65 + 0.35 * amberBreath) +
                      0.05 * strongerSpring
                    })`,
                  }}
                >
                  <Pill tone="amber" size="lg">
                    GRPO · update toward stronger solutions
                  </Pill>
                </div>
              </div>

              {/* Bottom reinforcement strip */}
              <div
                style={{
                  position: "absolute",
                  left: 76,
                  top: 836,
                  width: 1618,
                  height: 86,
                  borderRadius: 20,
                  backgroundColor: "rgba(22, 33, 56, 0.86)",
                  border: "1.5px solid rgba(52, 211, 153, 0.32)",
                  padding: "16px 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  ...reveal(
                    springAt(frame, fps, rewardCue + 92, { damping: 17, stiffness: 145 }),
                    16,
                    0.98
                  ),
                }}
              >
                <span style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
                  Sample a group of answers for each question → compare rewards → reinforce the
                  above-average routes
                </span>
                <Pill tone="emerald" size="sm">
                  verifiable reward loop
                </Pill>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ==================== PARAGRAPH 9: DEEPSEEK R1 + LIMITS ==================== */}
      <SceneBeat window={window9}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ---------- Top strip: base model → pure RL loop ---------- */}
          <div
            style={cardStyle("rgba(56, 189, 248, 0.45)", {
              left: 70,
              top: 60,
              width: 310,
              height: 136,
              padding: "16px 20px",
            })}
          >
            <span style={tagStyle(TONE_STYLES.cyan.main)}>STARTING POINT</span>
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.display,
                fontSize: 30,
                fontWeight: 700,
                color: C.textPrimary,
              }}
            >
              Base model
            </div>
            <div style={{ marginTop: 4, fontSize: 16, color: TOKENS.colors.textSecondary }}>
              no instruction tuning yet
            </div>
          </div>

          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <SvgPathDraw d="M 386 128 L 434 128" progress={1} tone="cyan" strokeWidth={3} />
            <polygon points="444,128 432,122 432,134" fill={TONE_STYLES.cyan.main} />
          </svg>

          <div
            style={cardStyle("rgba(52, 211, 153, 0.45)", {
              left: 446,
              top: 60,
              width: 420,
              height: 136,
              padding: "16px 20px",
            })}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={tagStyle(TONE_STYLES.emerald.main)}>PURE RL LOOP</span>
              {frame >= baseCue - 2 ? (
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    color: TONE_STYLES.emerald.main,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    borderRadius: 999,
                    padding: "4px 11px",
                    ...reveal(baseSpring, 8, 0.85),
                  }}
                >
                  R1-Zero
                </span>
              ) : null}
            </div>
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.display,
                fontSize: 28,
                fontWeight: 700,
                color: C.textPrimary,
              }}
            >
              GRPO on verifiable tasks
            </div>
            <div style={{ marginTop: 4, fontSize: 16, color: TOKENS.colors.textSecondary }}>
              tries answers → checks them → updates weights
            </div>
          </div>

          {frame >= baseCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 446,
                top: 206,
                ...reveal(baseSpring, 10, 0.97),
              }}
            >
              <Pill tone="emerald" size="sm">
                pure RL · no supervised fine-tuning (SFT) cold start
              </Pill>
            </div>
          ) : null}

          {/* ---------- Chart card: AIME 2024 pass rate ---------- */}
          <div
            style={cardStyle("rgba(56, 189, 248, 0.32)", {
              left: 70,
              top: 280,
              width: 1010,
              height: 510,
              padding: "20px 24px",
            })}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={tagStyle(TONE_STYLES.cyan.main)}>AIME 2024 · PASS RATE</span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 26,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                RL makes reasoning climb
              </span>
            </div>

            <svg
              width={950}
              height={368}
              viewBox="0 0 950 368"
              style={{ marginTop: 8, overflow: "visible" }}
            >
              {/* Grid + y labels */}
              {[0, 25, 50, 75, 100].map((pct) => (
                <g key={`grid-${pct}`}>
                  <line
                    x1={70}
                    y1={chartY(pct)}
                    x2={920}
                    y2={chartY(pct)}
                    stroke="rgba(255,255,255,0.07)"
                    strokeWidth={1}
                  />
                  <text
                    x={58}
                    y={chartY(pct) + 4}
                    textAnchor="end"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={13}
                    fontWeight={600}
                  >
                    {pct}%
                  </text>
                </g>
              ))}
              <line x1={70} y1={44} x2={70} y2={330} stroke="rgba(255,255,255,0.26)" strokeWidth={2} />
              <line x1={70} y1={330} x2={920} y2={330} stroke="rgba(255,255,255,0.26)" strokeWidth={2} />
              <text
                x={495}
                y={360}
                textAnchor="middle"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={13}
                fontWeight={700}
                letterSpacing="0.1em"
              >
                TRAINING STEPS →
              </text>

              {/* 79.8% R1 reference line */}
              <g opacity={finalSpring}>
                <line
                  x1={70}
                  y1={chartY(PASS.r1)}
                  x2={880}
                  y2={chartY(PASS.r1)}
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={1.8}
                  strokeDasharray="7 7"
                  opacity={0.75}
                />
                <circle cx={880} cy={chartY(PASS.r1)} r={16} fill={TONE_STYLES.amber.glow} />
                <circle
                  cx={880}
                  cy={chartY(PASS.r1)}
                  r={8}
                  fill={TONE_STYLES.amber.main}
                  stroke={C.textPrimary}
                  strokeWidth={2}
                />
                <text
                  x={880}
                  y={chartY(PASS.r1) + 34}
                  textAnchor="middle"
                  fill={TONE_STYLES.amber.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={16}
                  fontWeight={800}
                >
                  R1 · 79.8%
                </text>
              </g>

              {/* Start point on `base` */}
              {frame >= baseCue ? (
                <g opacity={baseSpring}>
                  <circle
                    cx={140}
                    cy={chartY(PASS.start)}
                    r={15}
                    fill={TONE_STYLES.emerald.glow}
                    opacity={0.6}
                  />
                  <circle
                    cx={140}
                    cy={chartY(PASS.start)}
                    r={7}
                    fill={TONE_STYLES.emerald.main}
                    stroke={C.textPrimary}
                    strokeWidth={2}
                  />
                  <text
                    x={140}
                    y={chartY(PASS.start) + 32}
                    textAnchor="middle"
                    fill={TONE_STYLES.emerald.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={800}
                  >
                    15.6%
                  </text>
                </g>
              ) : null}

              {/* Climbing RL line */}
              <SvgPathDraw
                d={CHART_LINE}
                progress={climbP}
                tone="emerald"
                strokeWidth={4.5}
              />
              {climbP > 0.96 ? (
                <g>
                  <circle
                    cx={760}
                    cy={chartY(PASS.r1Zero)}
                    r={15}
                    fill={TONE_STYLES.emerald.glow}
                    opacity={0.6}
                  />
                  <circle
                    cx={760}
                    cy={chartY(PASS.r1Zero)}
                    r={7}
                    fill={TONE_STYLES.emerald.main}
                    stroke={C.textPrimary}
                    strokeWidth={2}
                  />
                  <text
                    x={752}
                    y={chartY(PASS.r1Zero) - 18}
                    textAnchor="middle"
                    fill={TONE_STYLES.emerald.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                    fontWeight={800}
                  >
                    77.9%
                  </text>
                </g>
              ) : null}
            </svg>

            <div
              style={{
                position: "absolute",
                left: 24,
                right: 24,
                bottom: 14,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                AIME 2024 · pass@1 from 15.6% → 77.9% during RL training
              </span>
              {frame >= stageCue - 2 ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TONE_STYLES.amber.main,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    borderRadius: 999,
                    padding: "5px 12px",
                    ...reveal(stageSpring, 10, 0.94),
                  }}
                >
                  ✦ R1 adds a small cold-start SFT stage for cleaner outputs
                </span>
              ) : null}
            </div>
          </div>

          {/* ---------- Right card A: scoreboard ---------- */}
          <div
            style={cardStyle("rgba(245, 158, 11, 0.38)", {
              left: 1130,
              top: 280,
              width: 560,
              height: 220,
              padding: "18px 24px",
            })}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={tagStyle(TONE_STYLES.amber.main)}>AIME 2024 SCOREBOARD</span>
              <Pill tone="emerald" size="sm">
                pass@1
              </Pill>
            </div>
            <div
              style={{
                marginTop: 8,
                display: "flex",
                alignItems: "baseline",
                gap: 16,
              }}
            >
              {frame < baseCue ? (
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 62,
                    fontWeight: 800,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  —
                </span>
              ) : (
                <AnimatedNumber
                  to={PASS.r1Zero}
                  decimals={1}
                  suffix="%"
                  progress={passProgress}
                  tone="emerald"
                  size={68}
                />
              )}
              <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                {frame < baseCue ? "waiting for first evaluation" : "R1-Zero during RL"}
              </span>
            </div>
            <div
              style={{
                marginTop: 12,
                display: "flex",
                alignItems: "center",
                gap: 12,
                flexWrap: "wrap",
              }}
            >
              {frame >= finalCue - 2 ? (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TONE_STYLES.amber.main,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    borderRadius: 999,
                    padding: "6px 13px",
                    ...reveal(finalSpring, 10, 0.9),
                  }}
                >
                  R1 final · 79.8%
                </span>
              ) : null}
              <span style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                {frame >= finalCue ? "final model reaches ~80% on the same contest" : "starting near 16%"}
              </span>
            </div>
          </div>

          {/* ---------- Right card B: reward hacking trap ---------- */}
          <div
            style={cardStyle("rgba(251, 113, 133, 0.34)", {
              left: 1130,
              top: 520,
              width: 560,
              height: 270,
              padding: "16px 22px",
            })}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={tagStyle(TONE_STYLES.rose.main)}>GAMING THE REWARD</span>
              {frame >= shortcutsCue + 46 ? (
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    color: TONE_STYLES.rose.main,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    borderRadius: 999,
                    padding: "4px 11px",
                    ...reveal(hackingSpring, 8, 0.8),
                  }}
                >
                  reward hacking
                </span>
              ) : (
                <Pill tone="neutral" size="sm">
                  open-ended tasks
                </Pill>
              )}
            </div>

            <svg
              width={516}
              height={198}
              viewBox="0 0 516 198"
              style={{ marginTop: 8, overflow: "visible" }}
            >
              {/* Warning gauge */}
              <path
                d="M 386 66 A 38 38 0 0 1 462 66"
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={7}
                strokeLinecap="round"
              />
              <path
                d="M 386 66 A 38 38 0 0 1 462 66"
                fill="none"
                stroke={TONE_STYLES.rose.main}
                strokeWidth={7}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - shortcutsSpring}
              />
              <g transform={`rotate(${gaugeNeedle} 424 66)`}>
                <line
                  x1={424}
                  y1={66}
                  x2={424}
                  y2={36}
                  stroke={shortcutsSpring > 0.25 ? TONE_STYLES.rose.main : TOKENS.colors.textMuted}
                  strokeWidth={3}
                  strokeLinecap="round"
                />
              </g>
              <circle cx={424} cy={66} r={5} fill={TONE_STYLES.rose.main} opacity={0.5 + 0.5 * shortcutsSpring} />
              <text
                x={424}
                y={16}
                textAnchor="middle"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={12}
                fontWeight={700}
              >
                WARNING
              </text>

              {/* Policy */}
              <rect
                x={0}
                y={88}
                width={98}
                height={54}
                rx={12}
                fill="rgba(56, 189, 248, 0.12)"
                stroke="rgba(56, 189, 248, 0.5)"
                strokeWidth={1.5}
              />
              <text
                x={49}
                y={121}
                textAnchor="middle"
                fill={TONE_STYLES.cyan.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
              >
                policy
              </text>

              {/* Verifier */}
              <rect
                x={198}
                y={22}
                width={132}
                height={54}
                rx={12}
                fill="rgba(52, 211, 153, 0.12)"
                stroke="rgba(52, 211, 153, 0.5)"
                strokeWidth={1.5}
              />
              <text
                x={264}
                y={55}
                textAnchor="middle"
                fill={TONE_STYLES.emerald.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
              >
                verifier ✓
              </text>

              {/* Honest path policy → verifier */}
              <SvgPathDraw
                d="M 98 106 C 136 96, 164 58, 192 52"
                progress={1}
                tone="emerald"
                strokeWidth={2.6}
                opacity={0.55}
              />

              {/* Loophole node */}
              <rect
                x={384}
                y={116}
                width={128}
                height={54}
                rx={12}
                fill="rgba(251, 113, 133, 0.12)"
                stroke="rgba(251, 113, 133, 0.55)"
                strokeWidth={1.5}
                opacity={shortcutsSpring}
              />
              <text
                x={448}
                y={149}
                textAnchor="middle"
                fill={TONE_STYLES.rose.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
                opacity={shortcutsSpring}
              >
                loophole
              </text>

              {/* Detour path around the verifier */}
              <SvgPathDraw
                d="M 68 142 C 150 190, 300 190, 400 138"
                progress={shortcutsSpring}
                tone="rose"
                strokeWidth={4.5}
              />
              {shortcutsSpring > 0.86 ? (
                <polygon points="404,132 386,136 396,152" fill={TONE_STYLES.rose.main} />
              ) : null}
              <text
                x={236}
                y={190}
                textAnchor="middle"
                fill={TONE_STYLES.rose.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={13}
                fontWeight={700}
                opacity={hackingSpring * 0.9}
              >
                exploit shortcuts in the reward
              </text>
            </svg>
          </div>

          {/* ---------- Verifier strip under chart ---------- */}
          <div
            style={cardStyle("rgba(52, 211, 153, 0.3)", {
              left: 70,
              top: 810,
              width: 1010,
              height: 130,
              padding: "14px 20px",
            })}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={tagStyle(TONE_STYLES.emerald.main)}>VERIFIABLE REWARDS</span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                checks only work when answers can be auto-graded
              </span>
            </div>
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 14 }}>
              {[
                { label: "Math", detail: "exact answer check", glyph: "∑" },
                { label: "Code", detail: "unit tests pass", glyph: "{ }" },
              ].map((shield, idx) => {
                const sealed = frame >= checkedCue + idx * 8;
                const p = clamp01(
                  springAt(frame, fps, checkedCue + idx * 8, {
                    damping: 15,
                    stiffness: 170,
                  })
                );
                return (
                  <div
                    key={shield.label}
                    style={{
                      width: 224,
                      height: 62,
                      borderRadius: 16,
                      backgroundColor: sealed
                        ? "rgba(52, 211, 153, 0.1)"
                        : "rgba(255,255,255,0.03)",
                      border: `1.5px ${
                        sealed ? "solid" : "dashed"
                      } ${sealed ? TONE_STYLES.emerald.border : "rgba(255,255,255,0.16)"}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "0 14px",
                    }}
                  >
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 10,
                        backgroundColor: sealed
                          ? TONE_STYLES.emerald.bg
                          : "rgba(255,255,255,0.05)",
                        border: `1px solid ${
                          sealed ? TONE_STYLES.emerald.border : "rgba(255,255,255,0.12)"
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        color: sealed ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                        flexShrink: 0,
                      }}
                    >
                      {shield.glyph}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 18,
                          fontWeight: 700,
                          color: sealed ? C.textPrimary : TOKENS.colors.textMuted,
                        }}
                      >
                        {shield.label}
                      </div>
                      <div style={{ fontSize: 13, color: TOKENS.colors.textSecondary }}>
                        {sealed ? shield.detail : "verifier pending"}
                      </div>
                    </div>
                    {sealed ? (
                      <span
                        style={{
                          fontSize: 20,
                          fontWeight: 800,
                          color: TONE_STYLES.emerald.main,
                          transform: `scale(${0.6 + 0.4 * p})`,
                        }}
                      >
                        ✓
                      </span>
                    ) : null}
                  </div>
                );
              })}

              <div
                style={{
                  flex: 1,
                  height: 62,
                  borderRadius: 16,
                  border: "1.5px dashed rgba(251, 113, 133, 0.42)",
                  backgroundColor: "rgba(251, 113, 133, 0.04)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 16px",
                  opacity: openP,
                }}
              >
                <div>
                  <div style={{ fontSize: 17, fontWeight: 700, color: TONE_STYLES.rose.main }}>
                    Open-ended tasks
                  </div>
                  <div style={{ fontSize: 13, color: TOKENS.colors.textSecondary }}>
                    writing · policy → grading unreliable
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TONE_STYLES.rose.main,
                    opacity: openP,
                  }}
                >
                  ? checks fade
                </span>
              </div>
            </div>
          </div>

          {/* ---------- Practical blend strip ---------- */}
          {frame >= shortcutsCue + 72 ? (
            <div
              style={cardStyle("rgba(52, 211, 153, 0.38)", {
                left: 1130,
                top: 810,
                width: 560,
                height: 130,
                backgroundColor: "rgba(22, 33, 56, 0.9)",
                padding: "14px 18px",
                ...reveal(blendSpring, 18, 0.96),
              })}
            >
              <span style={tagStyle(TONE_STYLES.emerald.main)}>WHAT ACTUALLY SHIPS</span>
              <div style={{ marginTop: 10, display: "flex", gap: 8, flexWrap: "wrap" }}>
                <Pill tone="amber" size="sm">
                  human preferences
                </Pill>
                <Pill tone="emerald" size="sm">
                  safety checks
                </Pill>
                <Pill tone="cyan" size="sm">
                  evaluations
                </Pill>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 15,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                blend reasoning RL with guardrails to stabilize the loop
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
