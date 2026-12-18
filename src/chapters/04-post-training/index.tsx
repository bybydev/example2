import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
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

const quadPoint = (
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  t: number
): [number, number] => {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
};

const DEMO_CARDS = [
  { prompt: "Summarize in 3 bullets", response: "3 tidy bullets ✓" },
  { prompt: "Respect the length limit", response: "stops on time ✓" },
  { prompt: "Answer the question", response: "helpful + direct ✓" },
];

const TIDY_BULLETS = [
  "Faster onboarding for new hires",
  "Clearer handoffs between teams",
  "Fewer repeated questions each week",
];

const RAMBLE_LINES = [
  "Sure! Here is a summary of the whole article,",
  "starting with some background and history,",
  "then a few extra details that keep going",
  "and going without ever stopping...",
];

const RECIPE_CHIPS = [
  "Supervised fine-tuning",
  "Rejection sampling",
  "Preference optimization",
];

/**
 * Chapter 04 — Post-Training.
 *
 * Paragraph 6: Base model rambling output → format mismatch → SFT demo collar → tidy bullets
 * → A/B human comparisons → preference tally → Reward Model score bar.
 * Paragraph 7: RLHF/PPO loop with frozen reward model → direct DPO lane → Llama 3 recipe strip
 * → InstructGPT 1.3B vs GPT-3 175B payoff card.
 */
export const PostTrainingChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0];
  const clip2 = clips[1];
  const beat6 = clipRange(clip1, chapter.startFrame, 0, 995);
  const beat7 = clipRange(clip2, chapter.startFrame, 995, 1224);

  // Paragraph 6 cues
  const instructionsCue = cueFrame(clip1, "instructions", 178, chapter.startFrame);
  const examplesCue = cueFrame(clip1, "examples", 287, chapter.startFrame);
  const shapeCue = cueFrame(clip1, "shape", 412, chapter.startFrame);
  const questionCue = cueFrame(clip1, "question", 470, chapter.startFrame);
  const constraintCue = cueFrame(clip1, "constraint", 500, chapter.startFrame);
  const finishedCue = cueFrame(clip1, "finished", 534, chapter.startFrame);
  const goalCue = cueFrame(clip1, "goal", 563, chapter.startFrame);
  const factsCue = cueFrame(clip1, "facts", 604, chapter.startFrame);
  const drawCue = cueFrame(clip1, "draw", 625, chapter.startFrame);
  const skillsCue = cueFrame(clip1, "skills", 635, chapter.startFrame);
  const signalCue = cueFrame(clip1, "signal", 779, chapter.startFrame);
  const compareCue = cueFrame(clip1, "compare", 807, chapter.startFrame);
  const pairsCue = cueFrame(clip1, "pairs", 821, chapter.startFrame);
  const rewardCue = cueFrame(clip1, "reward", 900, chapter.startFrame);

  // Paragraph 7 cues
  const scoresCue = cueFrame(clip2, "scores", 430, chapter.startFrame);
  const routeCue = cueFrame(clip2, "route", 609, chapter.startFrame);
  const separateCue = cueFrame(clip2, "separate", 658, chapter.startFrame);
  const pairsDpoCue = cueFrame(clip2, "pairs", 777, chapter.startFrame);
  const preferredCue = cueFrame(clip2, "preferred", 791, chapter.startFrame, 0);
  const rejectedCue = cueFrame(clip2, "rejected", 808, chapter.startFrame);
  const llamaCue = cueFrame(clip2, "llama", 851, chapter.startFrame);
  const supervisedCue = cueFrame(clip2, "supervised", 889, chapter.startFrame);
  const rejectionCue = cueFrame(clip2, "rejection", 928, chapter.startFrame);
  const samplingCue = cueFrame(clip2, "sampling", 938, chapter.startFrame);
  const preferenceCue = cueFrame(clip2, "preference", 965, chapter.startFrame, 1);
  const payoffCue = cueFrame(clip2, "payoff", 1015, chapter.startFrame);

  const window6 = sceneWindow(frame, beat6.start, beat6.end, {
    fadeInFrames: 0,
    fadeOutFrames: 8,
  });
  const window7 = sceneWindow(frame, beat7.start - 8, beat7.end, {
    fadeInFrames: 8,
    keepAtEnd: true,
  });

  /* ------------------------- P6 motion values ------------------------ */
  const instructionsSpring = clamp01(
    springAt(frame, fps, instructionsCue, { damping: 17, stiffness: 150 })
  );
  const examplesSpring = clamp01(
    springAt(frame, fps, examplesCue, { damping: 17, stiffness: 150 })
  );
  const compareSpring = clamp01(
    springAt(frame, fps, compareCue, { damping: 18, stiffness: 140 })
  );
  const rewardSpring = clamp01(
    springAt(frame, fps, rewardCue, { damping: 17, stiffness: 165 })
  );
  const shapeSpring = clamp01(
    springAt(frame, fps, shapeCue, { damping: 16, stiffness: 155 })
  );
  const questionSpring = clamp01(
    springAt(frame, fps, questionCue, { damping: 16, stiffness: 165 })
  );
  const constraintSpring = clamp01(
    springAt(frame, fps, constraintCue, { damping: 16, stiffness: 165 })
  );
  const finishedSpring = clamp01(
    springAt(frame, fps, finishedCue, { damping: 16, stiffness: 165 })
  );
  const goalSpring = clamp01(
    springAt(frame, fps, goalCue, { damping: 16, stiffness: 160 })
  );
  const factsSpring = clamp01(
    springAt(frame, fps, factsCue, { damping: 16, stiffness: 160 })
  );
  const drawSpring = clamp01(
    springAt(frame, fps, drawCue, { damping: 16, stiffness: 155 })
  );
  const skillsSpring = clamp01(
    springAt(frame, fps, skillsCue, { damping: 16, stiffness: 160 })
  );
  const signalSpring = clamp01(
    springAt(frame, fps, signalCue, { damping: 16, stiffness: 160 })
  );
  const pairsSpring = clamp01(
    springAt(frame, fps, pairsCue, { damping: 16, stiffness: 165 })
  );
  const skillMix = progressBetween(frame, skillsCue, skillsCue + 18);
  const checklistFade = 1 - progressBetween(frame, signalCue - 18, signalCue - 4);
  const checkCycle = Math.floor(Math.max(0, frame - shapeCue) / 52) % 3;
  const p6Breath = 0.5 + 0.5 * Math.sin(frame * 0.08);
  const tidyMix = progressBetween(frame, examplesCue + 2, examplesCue + 18);
  const flagOpacity =
    frame >= instructionsCue
      ? instructionsSpring *
        (1 - progressBetween(frame, examplesCue, examplesCue + 10))
      : 0;
  const panelWidth = 1220 - 540 * compareSpring;
  const rewardBarP = progressBetween(frame, rewardCue + 2, rewardCue + 46);

  /* ------------------------- P7 motion values ------------------------ */
  const scoresProgress = progressBetween(frame, scoresCue, scoresCue + 92);
  const routeSpring = clamp01(
    springAt(frame, fps, routeCue, { damping: 18, stiffness: 135 })
  );
  const separateSpring = clamp01(
    springAt(frame, fps, separateCue, { damping: 16, stiffness: 165 })
  );
  const pairsDpoSpring = clamp01(
    springAt(frame, fps, pairsDpoCue, { damping: 16, stiffness: 160 })
  );
  const preferredSpring = clamp01(
    springAt(frame, fps, preferredCue, { damping: 16, stiffness: 165 })
  );
  const rejectedSpring = clamp01(
    springAt(frame, fps, rejectedCue, { damping: 16, stiffness: 165 })
  );
  const llamaSpring = clamp01(
    springAt(frame, fps, llamaCue, { damping: 17, stiffness: 145 })
  );
  const payoffSheenT = (((frame - payoffCue) % 70) / 70 + 1) % 1;
  const winnerPopSpring = clamp01(
    springAt(frame, fps, payoffCue + 46, { damping: 13, stiffness: 180 })
  );
  const winnerGlow = 0.5 + 0.5 * Math.sin(frame * 0.09);
  const p7Breath = 0.5 + 0.5 * Math.sin(frame * 0.075);
  const dpoPulseT = frame < routeCue + 36 ? 0 : ((frame - (routeCue + 36)) % 90) / 90;
  const dpoPulseAlpha = frame >= routeCue + 36 ? Math.sin(dpoPulseT * Math.PI) : 0;
  const recipeTickFrames = [supervisedCue, samplingCue, preferenceCue];
  const recipePulseFrames = [supervisedCue, rejectionCue, preferenceCue];
  const payoffSpring = clamp01(
    springAt(frame, fps, payoffCue, { damping: 18, stiffness: 140 })
  );
  const payoffBarsP = progressBetween(frame, payoffCue + 6, payoffCue + 54);
  const ringYOffset = 132 * (1 - routeSpring);
  const lanesOpacity =
    frame >= payoffCue
      ? interpolate(frame, [payoffCue, payoffCue + 12], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  const lap =
    frame < scoresCue
      ? (((frame - beat7.start) / 240) % 1 + 1) % 1
      : frame < scoresCue + 92
      ? scoresProgress
      : 1 + ((((frame - (scoresCue + 92)) / 420) % 1 + 1) % 1);
  const orbitTheta = -Math.PI + lap * Math.PI * 2;
  const packetX = 600 + 332 * Math.cos(orbitTheta);
  const packetY = 290 + 140 * Math.sin(orbitTheta);
  const ppoPulse =
    frame >= scoresCue && frame < scoresCue + 92
      ? 1 + 0.06 * Math.abs(Math.sin((frame - scoresCue) * 0.2))
      : 1;

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {/* ==================== Paragraph 6 SFX ==================== */}
      <Sfx name="error-buzz" from={instructionsCue} volume={0.17} durationInFrames={22} />
      <Sfx name="slide" from={examplesCue} volume={0.24} durationInFrames={28} />
      <Sfx name="click-subtle" from={compareCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={rewardCue} volume={0.3} />

      {/* ==================== Paragraph 7 SFX ==================== */}
      <Sfx name="tick-digital" from={scoresCue} volume={0.26} durationInFrames={24} />
      <Sfx name="slide" from={routeCue} volume={0.24} durationInFrames={28} />
      <Sfx name="magnetic-snap" from={samplingCue} volume={0.28} />
      <Sfx name="success-ding" from={payoffCue} volume={0.28} durationInFrames={30} />

      {/* ==================== PARAGRAPH 6: DEMOS + REWARD MODEL ==================== */}
      <SceneBeat window={window6}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Prompt card */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 96,
              width: 520,
              height: 170,
              borderRadius: 24,
              backgroundColor: "rgba(28, 40, 66, 0.92)",
              border: `1.5px solid ${
                frame >= instructionsCue ? TONE_STYLES.rose.border : "rgba(56, 189, 248, 0.34)"
              }`,
              boxShadow:
                frame >= instructionsCue
                  ? `0 0 24px ${TONE_STYLES.rose.glow}, 0 14px 30px rgba(0,0,0,0.28)`
                  : "0 14px 30px rgba(0, 0, 0, 0.28)",
              padding: "20px 24px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                PROMPT
              </span>
              <Pill tone={frame >= examplesCue ? "emerald" : "cyan"} size="sm">
                {frame >= examplesCue ? "demo format ✓" : "user request"}
              </Pill>
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: TOKENS.fonts.display,
                fontSize: 31,
                fontWeight: 700,
                color: C.textPrimary,
              }}
            >
              Summarize this in three bullets
            </div>
            <div
              style={{
                marginTop: 10,
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                color: TOKENS.colors.textSecondary,
              }}
            >
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: "rgba(245, 158, 11, 0.14)",
                  border: "1px solid rgba(245, 158, 11, 0.45)",
                  color: TONE_STYLES.amber.main,
                  fontWeight: 700,
                }}
              >
                • • • exactly 3 bullets
              </span>
              <span>constraint</span>
            </div>
          </div>

          {/* Prompt → Base model connector */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <SvgLink
              x1={300}
              y1={268}
              x2={244}
              y2={414}
              progress={1}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={400}
              y1={590}
              x2={464}
              y2={590}
              progress={1}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
          </svg>

          {/* SFT collar around Base Model (appears on `examples`) */}
          {frame >= examplesCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 38,
                top: 398,
                width: 384,
                height: 384,
                borderRadius: 34,
                border: `2px solid ${TONE_STYLES.amber.main}`,
                boxShadow: `0 0 ${18 + 18 * examplesSpring}px ${TONE_STYLES.amber.glow}`,
                opacity: examplesSpring,
                transform: `scale(${0.94 + 0.06 * examplesSpring})`,
                pointerEvents: "none",
              }}
            />
          ) : null}

          {/* Base Model block */}
          <div style={{ position: "absolute", left: 60, top: 420, width: 340 }}>
            <NodeBox
              tone="cyan"
              tag="RAW PREDICTOR"
              title="Base Model"
              subtitle={
                frame >= examplesCue
                  ? "Learning the shape of a helpful assistant"
                  : "Extends text — not yet an instruction follower"
              }
              glow
              style={{
                height: 340,
                padding: "24px 26px",
                backgroundColor: "rgba(28, 40, 66, 0.94)",
              }}
            >
              <svg
                width={286}
                height={112}
                viewBox="0 0 286 112"
                style={{ marginTop: 18, overflow: "visible" }}
              >
                {[0, 1, 2].map((layer) =>
                  [0, 1, 2, 3].map((idx) => {
                    const x = 32 + idx * 72;
                    const y = 22 + ((idx + layer) % 3) * 30;
                    const nextX = 32 + (idx + 1) * 72;
                    const nextY = 22 + (((idx + 1) % 4 + layer) % 3) * 30;
                    return idx < 3 ? (
                      <line
                        key={`bl-${layer}-${idx}`}
                        x1={x}
                        y1={y}
                        x2={nextX}
                        y2={nextY}
                        stroke="rgba(56,189,248,0.22)"
                        strokeWidth={1.5}
                      />
                    ) : null;
                  })
                )}
                {[0, 1, 2].map((layer) =>
                  [0, 1, 2, 3].map((idx) => {
                    const pulse =
                      7.5 + 1.3 * Math.abs(Math.sin(frame * 0.085 + layer * 1.1 + idx * 0.65));
                    const rr = Math.round(56 + (52 - 56) * skillMix);
                    const gg = Math.round(189 + (211 - 189) * skillMix);
                    const bb = Math.round(248 + (153 - 248) * skillMix);
                    const alpha = layer === 1 ? 1 : 0.48 + 0.24 * skillMix;
                    return (
                      <circle
                        key={`bn-${layer}-${idx}`}
                        cx={32 + idx * 72}
                        cy={22 + ((idx + layer) % 3) * 30}
                        r={pulse + (layer === 1 ? 1.5 * skillMix : 0)}
                        fill={`rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`}
                        stroke={C.background}
                        strokeWidth={2}
                      />
                    );
                  })
                )}
              </svg>
              {frame >= skillsCue - 2 ? (
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 22,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                    ...reveal(skillsSpring, 8, 0.96),
                  }}
                >
                  skills already in the network
                </div>
              ) : null}
            </NodeBox>
          </div>

          {frame >= examplesCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 784,
                width: 340,
                display: "flex",
                justifyContent: "center",
                ...reveal(examplesSpring, 12, 0.97),
              }}
            >
              <Pill tone="amber" size="sm">
                supervised fine-tuning · demo pairs
              </Pill>
            </div>
          ) : null}

          {/* Streaming demo cards into the SFT collar */}
          {frame >= examplesCue
            ? DEMO_CARDS.map((card, idx) => {
                const start = examplesCue + idx * 8;
                const p = progressBetween(frame, start, start + 44);
                if (p <= 0 || p >= 1) {
                  return null;
                }
                const [dx, dy] = quadPoint(
                  [430, 300 + idx * 26],
                  [230 - idx * 26, 250],
                  [40 + idx * 18, 470 + idx * 62],
                  p
                );
                return (
                  <div
                    key={card.prompt}
                    style={{
                      position: "absolute",
                      left: dx,
                      top: dy,
                      width: 214,
                      borderRadius: 14,
                      backgroundColor: "rgba(28, 40, 66, 0.95)",
                      border: "1.5px solid rgba(245, 158, 11, 0.6)",
                      boxShadow: "0 10px 24px rgba(0, 0, 0, 0.3)",
                      padding: "10px 14px",
                      opacity: Math.min(1, p * 5) * Math.min(1, (1 - p) * 4),
                      transform: `scale(${0.86 + 0.14 * Math.min(1, p * 3)})`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      prompt → response
                    </div>
                    <div style={{ marginTop: 4, fontSize: 15, color: C.textPrimary }}>
                      {card.prompt}
                    </div>
                    <div style={{ marginTop: 2, fontSize: 14, color: TONE_STYLES.emerald.main }}>
                      {card.response}
                    </div>
                  </div>
                );
              })
            : null}

          {/* Mismatch bracket above output panel */}
          {flagOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 470,
                top: 276,
                width: 650,
                opacity: flagOpacity,
                transform: `translateY(${interpolate(instructionsSpring, [0, 1], [10, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: TONE_STYLES.rose.main,
                  }}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TONE_STYLES.rose.main,
                  }}
                >
                  FORMAT MISMATCH — asked for 3 bullets, got a paragraph
                </span>
              </div>
              <svg width={650} height={22} viewBox="0 0 650 22" style={{ marginTop: 4 }}>
                <path
                  d="M 4 16 L 4 6 L 646 6 L 646 16"
                  fill="none"
                  stroke={TONE_STYLES.rose.main}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              </svg>
            </div>
          ) : null}

          {/* Output panel (narrows on `compare` to make room for human feedback) */}
          <div
            style={{
              position: "absolute",
              left: 470,
              top: 330,
              width: panelWidth,
              height: 500,
              borderRadius: 24,
              backgroundColor: "rgba(22, 33, 56, 0.86)",
              border: `1.5px solid ${
                frame >= examplesCue ? "rgba(52, 211, 153, 0.42)" : "rgba(255, 255, 255, 0.14)"
              }`,
              boxShadow:
                frame >= examplesCue
                  ? `0 0 26px ${TONE_STYLES.emerald.glow}, 0 16px 36px rgba(0,0,0,0.3)`
                  : "0 16px 36px rgba(0, 0, 0, 0.3)",
              padding: "22px 26px",
              overflow: "hidden",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: frame >= examplesCue ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
                }}
              >
                MODEL OUTPUT
              </span>
              {frame >= examplesCue ? (
                <div style={{ ...reveal(examplesSpring, 8, 0.96) }}>
                  <Pill tone="emerald" size="sm">
                    ✓ follows format
                  </Pill>
                </div>
              ) : (
                <Pill tone="neutral" size="sm">
                  base completion
                </Pill>
              )}
            </div>

            {/* Raw rambling completion */}
            {tidyMix < 1 ? (
              <div style={{ marginTop: 26, opacity: 1 - tidyMix }}>
                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: 16,
                    backgroundColor: "rgba(245, 158, 11, 0.08)",
                    border: "1.5px solid rgba(245, 158, 11, 0.35)",
                  }}
                >
                  {RAMBLE_LINES.map((line, idx) => (
                    <div
                      key={line}
                      style={{
                        fontFamily: TOKENS.fonts.sans,
                        fontSize: 25,
                        lineHeight: 1.55,
                        color:
                          idx === RAMBLE_LINES.length - 1
                            ? TOKENS.colors.textSecondary
                            : C.textPrimary,
                        transform: `translateY(${Math.sin(frame * 0.06 + idx * 0.8) * 1.8}px)`,
                      }}
                    >
                      {line}
                    </div>
                  ))}
                  <span
                    style={{
                      display: "inline-block",
                      width: 12,
                      height: 26,
                      marginTop: 6,
                      backgroundColor: TONE_STYLES.amber.main,
                      opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.12)),
                      verticalAlign: "middle",
                    }}
                  />
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  fluent, but it ignores the format and keeps going
                </div>
              </div>
            ) : null}

            {/* Tidy SFT-style answer */}
            {tidyMix > 0 ? (
              <div style={{ marginTop: 26, opacity: tidyMix }}>
                <div
                  style={{
                    padding: "22px 24px",
                    borderRadius: 18,
                    backgroundColor: "rgba(52, 211, 153, 0.09)",
                    border: "1.5px solid rgba(52, 211, 153, 0.42)",
                  }}
                >
                  {TIDY_BULLETS.map((bullet, idx) => {
                    const p = clamp01(
                      springAt(frame, fps, examplesCue + 10 + idx * 8, {
                        damping: 16,
                        stiffness: 155,
                      })
                    );
                    return (
                      <div
                        key={bullet}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          padding: "10px 0",
                          ...reveal(p, 10, 0.97),
                        }}
                      >
                        <span
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: TONE_STYLES.emerald.main,
                            fontSize: 16,
                            fontWeight: 800,
                            flexShrink: 0,
                          }}
                        >
                          ✓
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.sans,
                            fontSize: 25,
                            fontWeight: 600,
                            color: C.textPrimary,
                          }}
                        >
                          {bullet}
                        </span>
                      </div>
                    );
                  })}
                </div>
                <div
                  style={{
                    marginTop: 20,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 29,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                    ...reveal(drawSpring, 12, 0.97),
                  }}
                >
                  draw out skills the network already contains
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontSize: 20,
                    color: TOKENS.colors.textSecondary,
                    ...reveal(factsSpring, 10, 0.97),
                  }}
                >
                  SFT teaches the shape of an assistant — not new facts.
                </div>
              </div>
            ) : null}
          </div>

          {/* Assistant checklist card (shape → question → constraint → finished) */}
          {frame >= shapeCue - 2 && frame < signalCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 1160,
                top: 84,
                width: 556,
                borderRadius: 24,
                backgroundColor: "rgba(22, 33, 56, 0.9)",
                border: `1.5px solid ${
                  frame >= finishedCue ? TONE_STYLES.emerald.border : "rgba(245, 158, 11, 0.36)"
                }`,
                boxShadow: `0 0 ${18 + 8 * p6Breath}px ${
                  frame >= finishedCue ? TONE_STYLES.emerald.glow : TONE_STYLES.amber.glow
                }, 0 16px 36px rgba(0, 0, 0, 0.3)`,
                padding: "22px 26px 24px",
                ...reveal(shapeSpring, 18, 0.97),
                opacity: shapeSpring * checklistFade,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.amber.main,
                  }}
                >
                  ASSISTANT CHECKLIST
                </span>
                <Pill tone="amber" size="sm">
                  SFT · shape of behavior
                </Pill>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 27,
                  fontWeight: 700,
                  color: C.textPrimary,
                }}
              >
                What a good assistant does
              </div>
              <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
                {[
                  { label: "Answers the question", cue: questionCue, p: questionSpring },
                  { label: "Respects the constraint", cue: constraintCue, p: constraintSpring },
                  { label: "Knows when it is finished", cue: finishedCue, p: finishedSpring },
                ].map((row, idx) => {
                  const ticked = frame >= row.cue;
                  const active = ticked && checkCycle === idx;
                  return (
                    <div
                      key={row.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "10px 14px",
                        borderRadius: 14,
                        backgroundColor: active
                          ? "rgba(52, 211, 153, 0.14)"
                          : ticked
                          ? "rgba(52, 211, 153, 0.06)"
                          : "rgba(255, 255, 255, 0.03)",
                        border: `1.5px solid ${
                          ticked ? "rgba(52, 211, 153, 0.42)" : "rgba(255, 255, 255, 0.1)"
                        }`,
                        transform: `translateX(${interpolate(clamp01(row.p), [0, 1], [10, 0])}px)`,
                        opacity: frame >= row.cue - 2 ? clamp01(row.p) : 1,
                      }}
                    >
                      <span
                        style={{
                          width: 30,
                          height: 30,
                          borderRadius: "50%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 17,
                          fontWeight: 800,
                          flexShrink: 0,
                          color: ticked ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                          backgroundColor: ticked ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                          border: `1.5px solid ${
                            ticked ? TONE_STYLES.emerald.border : "rgba(255, 255, 255, 0.16)"
                          }`,
                          boxShadow: active ? `0 0 ${10 + 8 * p6Breath}px ${TONE_STYLES.emerald.glow}` : "none",
                        }}
                      >
                        {ticked ? "✓" : "•"}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 22,
                          fontWeight: 700,
                          color: ticked ? C.textPrimary : TOKENS.colors.textSecondary,
                        }}
                      >
                        {row.label}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 25,
                  fontWeight: 700,
                  color: TONE_STYLES.emerald.main,
                  ...reveal(goalSpring, 10, 0.97),
                }}
              >
                goal: shape behavior — not add new facts
              </div>
            </div>
          ) : null}

          {/* Human feedback header (early on `signal`) */}
          {frame >= signalCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 1200,
                top: 84,
                display: "flex",
                alignItems: "center",
                gap: 14,
                ...reveal(signalSpring, 10, 0.98),
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                HUMAN FEEDBACK
              </span>
              <Pill tone="amber" size="sm">
                RLHF · second signal
              </Pill>
            </div>
          ) : null}

          {/* Human feedback column (appears on `compare`) */}
          {frame >= compareCue - 2 ? (
            <>
              {/* Answer A */}
              <div
                style={{
                  position: "absolute",
                  left: 1200,
                  top: 126,
                  width: 236,
                  height: 300,
                  borderRadius: 20,
                  backgroundColor: "rgba(28, 40, 66, 0.92)",
                  border: "1.5px solid rgba(255, 255, 255, 0.16)",
                  padding: "16px 16px",
                  ...reveal(
                    springAt(frame, fps, compareCue, { damping: 17, stiffness: 150 }),
                    22,
                    0.95
                  ),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    Answer A
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                      border: "1px solid rgba(255,255,255,0.16)",
                      borderRadius: 999,
                      padding: "3px 8px",
                    }}
                  >
                    rejected
                  </span>
                </div>
                <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 9 }}>
                  {[92, 78, 86, 64, 74].map((w, idx) => (
                    <span
                      key={idx}
                      style={{
                        height: 7,
                        width: `${w}%`,
                        borderRadius: 999,
                        backgroundColor: "rgba(168, 184, 206, 0.28)",
                      }}
                    />
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 22,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 24,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  rambling, no bullets
                </div>
              </div>

              {/* Answer B */}
              <div
                style={{
                  position: "absolute",
                  left: 1456,
                  top: 126,
                  width: 236,
                  height: 300,
                  borderRadius: 20,
                  backgroundColor: "rgba(28, 40, 66, 0.94)",
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  boxShadow: `0 0 24px ${TONE_STYLES.emerald.glow}`,
                  padding: "16px 16px",
                  ...reveal(
                    springAt(frame, fps, compareCue + 8, { damping: 17, stiffness: 150 }),
                    22,
                    0.95
                  ),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: C.textPrimary,
                    }}
                  >
                    Answer B
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      color: TONE_STYLES.emerald.main,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1px solid ${TONE_STYLES.emerald.border}`,
                      borderRadius: 999,
                      padding: "3px 8px",
                    }}
                  >
                    ✓ preferred
                  </span>
                </div>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 13 }}>
                  {[0, 1, 2].map((idx) => (
                    <div key={idx} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: TONE_STYLES.emerald.main, fontSize: 15 }}>✓</span>
                      <span
                        style={{
                          height: 8,
                          width: `${[88, 72, 82][idx]}%`,
                          borderRadius: 999,
                          backgroundColor: "rgba(52, 211, 153, 0.48)",
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 28,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 24,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  clean 3-bullet answer
                </div>
              </div>

              {/* Preference tally */}
              <div
                style={{
                  position: "absolute",
                  left: 1200,
                  top: 448,
                  width: 492,
                  height: 108,
                  borderRadius: 20,
                  backgroundColor: "rgba(22, 33, 56, 0.82)",
                  border: "1.5px solid rgba(245, 158, 11, 0.3)",
                  padding: "16px 20px",
                  ...reveal(pairsSpring, 16, 0.96),
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TONE_STYLES.amber.main,
                  }}
                >
                  HUMAN COMPARISONS
                </div>
                <div
                  style={{
                    marginTop: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {[0, 1, 2, 3, 4].map((idx) => {
                      const dotP = clamp01(
                        springAt(frame, fps, pairsCue + 4 + idx * 7, {
                          damping: 15,
                          stiffness: 170,
                        })
                      );
                      return (
                        <span
                          key={idx}
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: "50%",
                            backgroundColor:
                              idx < 4 ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.06)",
                            border: `1.5px solid ${
                              idx < 4
                                ? TONE_STYLES.emerald.border
                                : "rgba(255,255,255,0.12)"
                            }`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 800,
                            color: idx < 4 ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                            opacity: dotP,
                            transform: `scale(${0.6 + 0.4 * dotP})`,
                          }}
                        >
                          {idx < 4 ? "B" : "A"}
                        </span>
                      );
                    })}
                  </div>
                  <Pill tone="emerald" size="sm">
                    B wins → preference pair
                  </Pill>
                </div>
              </div>

              {/* Reward Model head */}
              {frame >= rewardCue - 2 ? (
                <>
                  <svg
                    width={1760}
                    height={972}
                    viewBox="0 0 1760 972"
                    style={{ position: "absolute", inset: 0, overflow: "visible" }}
                  >
                    <SvgLink
                      x1={1446}
                      y1={558}
                      x2={1446}
                      y2={596}
                      progress={progressBetween(frame, rewardCue, rewardCue + 14)}
                      tone="amber"
                      strokeWidth={3.5}
                      arrow
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      left: 1200,
                      top: 602,
                      width: 492,
                      height: 282,
                      borderRadius: 24,
                      backgroundColor: "rgba(28, 40, 66, 0.94)",
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      boxShadow: `0 0 ${28 * rewardSpring}px ${TONE_STYLES.amber.glow}, 0 18px 40px rgba(0,0,0,0.32)`,
                      padding: "22px 24px",
                      ...reveal(rewardSpring, 20, 0.95),
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.12em",
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        REWARD MODEL
                      </span>
                      <Pill tone="amber" size="sm">
                        learned judge
                      </Pill>
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 27,
                        fontWeight: 700,
                        color: C.textPrimary,
                      }}
                    >
                      Predicts which response a person would prefer
                    </div>
                    <div
                      style={{
                        marginTop: 22,
                        height: 30,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${82 * rewardBarP}%`,
                          height: "100%",
                          borderRadius: 999,
                          background: `linear-gradient(90deg, ${C.accentWarm}, #FBBF24)`,
                          boxShadow: `0 0 18px ${TONE_STYLES.amber.glow}`,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          color: TOKENS.colors.textMuted,
                        }}
                      >
                        preference score
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 26,
                          fontWeight: 800,
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        {(0.12 + 0.7 * rewardBarP).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </>
              ) : null}
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* ==================== PARAGRAPH 7: PPO vs DPO + PAYOFF ==================== */}
      <SceneBeat window={window7}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ---------- Lanes (fade/compress on `payoff`) ---------- */}
          {lanesOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: lanesOpacity,
                transform: `translateY(${interpolate(lanesOpacity, [0, 1], [-36, 0])}px) scale(${interpolate(
                  lanesOpacity,
                  [0, 1],
                  [0.94, 1]
                )})`,
                transformOrigin: "50% 40%",
              }}
            >
              {/* ---------- Top lane: RLHF / PPO loop ---------- */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  transform: `translateY(${ringYOffset}px)`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 120,
                    top: 34,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    RLHF · PPO LOOP
                  </span>
                  <Pill tone="amber" size="sm">
                    policy = model being trained
                  </Pill>
                </div>

                {/* Loop paths */}
                <svg
                  width={1220}
                  height={560}
                  viewBox="0 0 1220 560"
                  style={{ position: "absolute", left: 60, top: 12, overflow: "visible" }}
                >
                  <SvgPathDraw
                    d="M 410 270 L 452 270 L 452 148 L 474 148"
                    progress={1}
                    tone="cyan"
                    strokeWidth={3.2}
                  />
                  <polygon points="480,148 468,142 468,154" fill={TONE_STYLES.cyan.main} />
                  <SvgPathDraw
                    d="M 760 148 L 970 148 L 970 214"
                    progress={1}
                    tone="cyan"
                    strokeWidth={3.2}
                  />
                  <polygon points="970,220 964,208 976,208" fill={TONE_STYLES.cyan.main} />
                  <SvgPathDraw
                    d="M 970 350 L 970 435 L 771 435"
                    progress={1}
                    tone="amber"
                    strokeWidth={3.2}
                  />
                  <polygon points="765,435 777,429 777,441" fill={TONE_STYLES.amber.main} />
                  <SvgPathDraw
                    d="M 475 435 L 280 435 L 280 356"
                    progress={1}
                    tone="amber"
                    strokeWidth={3.2}
                  />
                  <polygon points="280,350 274,362 286,362" fill={TONE_STYLES.amber.main} />
                </svg>

                {/* Policy */}
                <div
                  style={{
                    position: "absolute",
                    left: 150,
                    top: 220,
                    width: 260,
                    height: 130,
                    borderRadius: 20,
                    backgroundColor: "rgba(28, 40, 66, 0.94)",
                    border: "1.5px solid rgba(56, 189, 248, 0.55)",
                    boxShadow: `0 0 ${8 + 7 * p7Breath}px ${TONE_STYLES.cyan.glow}, 0 14px 30px rgba(0,0,0,0.3)`,
                    padding: "16px 20px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    POLICY
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 27,
                      fontWeight: 700,
                      color: C.textPrimary,
                    }}
                  >
                    Model
                  </div>
                  <div style={{ marginTop: 4, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    generates candidate answers
                  </div>
                  {frame >= scoresCue + 64 ? (
                    <div
                      style={{
                        position: "absolute",
                        right: -22,
                        top: -26,
                        ...reveal(
                          springAt(frame, fps, scoresCue + 64, {
                            damping: 15,
                            stiffness: 175,
                          }),
                          10,
                          0.9
                        ),
                      }}
                    >
                      <Pill tone="emerald" size="sm">
                        +Δ weights
                      </Pill>
                    </div>
                  ) : null}
                </div>

                {/* Generate */}
                <div
                  style={{
                    position: "absolute",
                    left: 480,
                    top: 90,
                    width: 280,
                    height: 116,
                    borderRadius: 20,
                    backgroundColor: "rgba(28, 40, 66, 0.94)",
                    border: "1.5px solid rgba(56, 189, 248, 0.4)",
                    boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
                    padding: "14px 20px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    GENERATE
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 700,
                      color: C.textPrimary,
                    }}
                  >
                    Sample an answer
                  </div>
                  <div style={{ marginTop: 4, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    then score it with the reward model
                  </div>
                </div>

                {/* Reward Model (frozen) */}
                <div
                  style={{
                    position: "absolute",
                    left: 830,
                    top: 220,
                    width: 280,
                    height: 130,
                    borderRadius: 20,
                    backgroundColor: "rgba(28, 40, 66, 0.94)",
                    border: "1.5px solid rgba(245, 158, 11, 0.55)",
                    boxShadow:
                      frame >= scoresCue && scoresProgress < 0.7
                        ? `0 0 ${18 + 14 * Math.sin(scoresProgress * Math.PI)}px ${TONE_STYLES.amber.glow}, 0 14px 30px rgba(0,0,0,0.3)`
                        : "0 14px 30px rgba(0,0,0,0.3)",
                    padding: "16px 20px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      REWARD MODEL
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                        border: "1px solid rgba(255,255,255,0.18)",
                        borderRadius: 999,
                        padding: "3px 8px",
                      }}
                    >
                      ❄ FROZEN
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 700,
                      color: C.textPrimary,
                    }}
                  >
                    Learned judge
                  </div>
                  <div style={{ marginTop: 4, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    scores how much a person would prefer it
                  </div>
                </div>

                {/* Update (PPO) */}
                <div
                  style={{
                    position: "absolute",
                    left: 475,
                    top: 380,
                    width: 290,
                    height: 110,
                    borderRadius: 20,
                    backgroundColor: "rgba(28, 40, 66, 0.94)",
                    border: "1.5px solid rgba(245, 158, 11, 0.5)",
                    boxShadow: `0 0 ${8 + 7 * p7Breath}px ${TONE_STYLES.amber.glow}, 0 14px 30px rgba(0,0,0,0.3)`,
                    padding: "14px 20px",
                    transform: `scale(${ppoPulse})`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    UPDATE
                  </div>
                  <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 25,
                        fontWeight: 700,
                        color: C.textPrimary,
                      }}
                    >
                      Raise the policy's reward
                    </span>
                    <Pill tone="amber" size="sm">
                      PPO
                    </Pill>
                  </div>
                </div>

                {/* Orbiting response packet */}
                <svg
                  width={1220}
                  height={560}
                  viewBox="0 0 1220 560"
                  style={{
                    position: "absolute",
                    left: 60,
                    top: 12,
                    overflow: "visible",
                    pointerEvents: "none",
                  }}
                >
                  <circle
                    cx={packetX - 60}
                    cy={packetY - 12}
                    r={18}
                    fill={TONE_STYLES.cyan.glow}
                  />
                  <circle
                    cx={packetX - 60}
                    cy={packetY - 12}
                    r={8}
                    fill={TONE_STYLES.cyan.main}
                    stroke={C.textPrimary}
                    strokeWidth={2}
                  />
                </svg>

                {/* Reward gauge card */}
                <div
                  style={{
                    position: "absolute",
                    left: 1170,
                    top: 124,
                    width: 520,
                    height: 330,
                    borderRadius: 24,
                    backgroundColor: "rgba(28, 40, 66, 0.92)",
                    border: "1.5px solid rgba(245, 158, 11, 0.4)",
                    boxShadow: `0 0 ${10 + 8 * p7Breath}px rgba(245, 158, 11, 0.2), 0 16px 36px rgba(0, 0, 0, 0.3)`,
                    padding: "22px 26px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      REWARD SIGNAL
                    </span>
                    <Pill tone="neutral" size="sm">
                      frozen judge ❄
                    </Pill>
                  </div>
                  <div style={{ marginTop: 18 }}>
                    <AnimatedNumber
                      from={0.12}
                      to={0.82}
                      decimals={2}
                      progress={scoresProgress}
                      tone="amber"
                      size={72}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 20,
                      height: 26,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${12 + 70 * scoresProgress}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: `linear-gradient(90deg, rgba(245,158,11,0.55), ${C.accentWarm})`,
                        boxShadow: `0 0 16px ${TONE_STYLES.amber.glow}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 27,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    higher reward → nudge the policy in that direction
                  </div>
                </div>
              </div>

              {/* ---------- Bottom lane: DPO direct shortcut ---------- */}
              {frame >= routeCue - 2 ? (
                <>
                  <div
                    style={{
                      position: "absolute",
                      left: 90,
                      top: 566,
                      width: 450,
                      height: 278,
                      borderRadius: 22,
                      backgroundColor: "rgba(28, 40, 66, 0.92)",
                      border: `1.5px solid rgba(245, 158, 11, ${(0.42 + 0.3 * pairsDpoSpring).toFixed(3)})`,
                      boxShadow: `0 0 ${14 * pairsDpoSpring + 6 * p7Breath}px ${TONE_STYLES.amber.glow}, 0 14px 32px rgba(0, 0, 0, 0.3)`,
                      padding: "18px 22px",
                      ...reveal(
                        springAt(frame, fps, routeCue, { damping: 17, stiffness: 145 }),
                        22,
                        0.95
                      ),
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      <span>PREFERENCE PAIR</span>
                      <span
                        style={{
                          fontSize: 12,
                          letterSpacing: "0.04em",
                          color: TONE_STYLES.emerald.main,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1px solid ${TONE_STYLES.emerald.border}`,
                          borderRadius: 999,
                          padding: "3px 9px",
                          ...reveal(pairsDpoSpring, 6, 0.9),
                        }}
                      >
                        chosen vs rejected
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        padding: "14px 16px",
                        borderRadius: 14,
                        backgroundColor: "rgba(52, 211, 153, 0.1)",
                        border: `1.5px solid rgba(52, 211, 153, ${(0.48 + 0.4 * preferredSpring).toFixed(3)})`,
                        boxShadow: `0 0 ${12 * preferredSpring}px ${TONE_STYLES.emerald.glow}`,
                        transform: `scale(${1 + 0.015 * preferredSpring})`,
                        transformOrigin: "left center",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span style={{ color: TONE_STYLES.emerald.main, fontSize: 24, fontWeight: 800 }}>✓</span>
                      <div>
                        <div style={{ fontSize: 20, fontWeight: 700, color: C.textPrimary }}>
                          Chosen answer
                        </div>
                        <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                          clean, follows the format
                        </div>
                      </div>
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        padding: "14px 16px",
                        borderRadius: 14,
                        backgroundColor: "rgba(251, 113, 133, 0.08)",
                        border: `1.5px solid rgba(251, 113, 133, ${(0.42 + 0.4 * rejectedSpring).toFixed(3)})`,
                        boxShadow: `0 0 ${12 * rejectedSpring}px ${TONE_STYLES.rose.glow}`,
                        transform: `scale(${1 + 0.015 * rejectedSpring})`,
                        transformOrigin: "left center",
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span style={{ color: TONE_STYLES.rose.main, fontSize: 24, fontWeight: 800 }}>✕</span>
                      <div>
                        <div style={{ fontSize: 20, fontWeight: 700, color: C.textPrimary }}>
                          Rejected answer
                        </div>
                        <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                          rambling, off-format
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Ghost loop bypassed note */}
                  <div
                    style={{
                      position: "absolute",
                      left: 604,
                      top: 566,
                      width: 560,
                      display: "flex",
                      justifyContent: "center",
                      ...reveal(separateSpring, 12, 0.97),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: frame >= separateCue ? TONE_STYLES.amber.main : TOKENS.colors.textMuted,
                        border: `1.5px dashed rgba(245, 158, 11, ${(0.3 + 0.4 * separateSpring).toFixed(3)})`,
                        boxShadow: `0 0 ${10 * separateSpring}px ${TONE_STYLES.amber.glow}`,
                        borderRadius: 999,
                        padding: "7px 16px",
                      }}
                    >
                      skips separate reward model + full RL loop
                    </span>
                  </div>

                  {/* Thick DPO shortcut arrow */}
                  <svg
                    width={1760}
                    height={972}
                    viewBox="0 0 1760 972"
                    style={{ position: "absolute", inset: 0, overflow: "visible" }}
                  >
                    <SvgPathDraw
                      d="M 548 706 L 1184 706"
                      progress={progressBetween(frame, routeCue + 4, routeCue + 36)}
                      tone="amber"
                      strokeWidth={8}
                    />
                    {progressBetween(frame, routeCue + 4, routeCue + 36) > 0.94 ? (
                      <>
                        <polygon
                          points="1204,706 1178,692 1178,720"
                          fill={TONE_STYLES.amber.main}
                        />
                        <circle
                          cx={548 + 636 * dpoPulseT}
                          cy={706}
                          r={18}
                          fill={TONE_STYLES.amber.glow}
                          opacity={dpoPulseAlpha * 0.7}
                        />
                        <circle
                          cx={548 + 636 * dpoPulseT}
                          cy={706}
                          r={7}
                          fill={TONE_STYLES.amber.main}
                          opacity={dpoPulseAlpha}
                        />
                      </>
                    ) : null}
                  </svg>

                  <div
                    style={{
                      position: "absolute",
                      left: 760,
                      top: 666,
                      ...reveal(
                        springAt(frame, fps, routeCue + 22, {
                          damping: 15,
                          stiffness: 175,
                        }),
                        10,
                        0.8
                      ),
                    }}
                  >
                    <Pill tone="amber" size="lg">
                      DPO · direct preference optimization
                    </Pill>
                  </div>

                  <div
                    style={{
                      position: "absolute",
                      left: 604,
                      top: 754,
                      width: 580,
                      textAlign: "center",
                      fontSize: 18,
                      lineHeight: 1.35,
                      color: TOKENS.colors.textSecondary,
                      ...reveal(
                        springAt(frame, fps, routeCue + 34, {
                          damping: 17,
                          stiffness: 140,
                        }),
                        12,
                        0.98
                      ),
                    }}
                  >
                    Optimize the model directly on preferred vs. rejected pairs — no separate
                    reward model to train.
                  </div>

                  {/* Policy target card */}
                  <div
                    style={{
                      position: "absolute",
                      left: 1220,
                      top: 586,
                      width: 470,
                      height: 232,
                      borderRadius: 24,
                      backgroundColor: "rgba(28, 40, 66, 0.94)",
                      border: "1.5px solid rgba(56, 189, 248, 0.55)",
                      boxShadow: `0 0 ${10 + 8 * p7Breath}px rgba(56, 189, 248, 0.18), 0 16px 36px rgba(0, 0, 0, 0.3)`,
                      padding: "22px 26px",
                      ...reveal(
                        springAt(frame, fps, routeCue + 12, {
                          damping: 17,
                          stiffness: 145,
                        }),
                        20,
                        0.95
                      ),
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      POLICY · UPDATED DIRECTLY
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 34,
                        fontWeight: 700,
                        color: C.textPrimary,
                      }}
                    >
                      Same model, simpler route
                    </div>
                    <div style={{ marginTop: 10, fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                      Moves toward chosen answers and away from rejected ones in one
                      preference-optimization step.
                    </div>
                  </div>
                </>
              ) : null}

              {/* Llama 3 recipe strip */}
              {frame >= llamaCue - 2 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 90,
                    top: 860,
                    width: 1600,
                    height: 74,
                    borderRadius: 18,
                    backgroundColor: "rgba(22, 33, 56, 0.88)",
                    border: `1.5px solid rgba(245, 158, 11, ${(0.32 + 0.24 * llamaSpring).toFixed(3)})`,
                    boxShadow: `0 0 ${12 * llamaSpring + 6 * p7Breath}px ${TONE_STYLES.amber.glow}`,
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    ...reveal(llamaSpring, 16, 0.98),
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.amber.main,
                      padding: "0 10px 0 12px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    LLAMA 3 RECIPE
                  </span>
                  {RECIPE_CHIPS.map((chip, idx) => {
                    const ticked = frame >= recipeTickFrames[idx];
                    const p = clamp01(
                      springAt(frame, fps, recipePulseFrames[idx], {
                        damping: 16,
                        stiffness: 165,
                      })
                    );
                    return (
                      <div
                        key={chip}
                        style={{
                          flex: 1,
                          height: 50,
                          borderRadius: 12,
                          backgroundColor: ticked
                            ? "rgba(52, 211, 153, 0.12)"
                            : "rgba(255,255,255,0.04)",
                          border: `1.5px solid ${
                            ticked ? "rgba(52, 211, 153, 0.5)" : "rgba(255,255,255,0.12)"
                          }`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: ticked ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
                          boxShadow: ticked ? `0 0 ${8 + 6 * p7Breath}px ${TONE_STYLES.emerald.glow}` : "none",
                          opacity: frame >= recipePulseFrames[idx] - 2 ? 0.55 + 0.45 * p : 0.55,
                          transform: `scale(${0.94 + 0.06 * p})`,
                        }}
                      >
                        <span>{ticked ? "✓" : "•"}</span>
                        <span>{chip}</span>
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* ---------- Payoff result card ---------- */}
          {frame >= payoffCue ? (
            <div
              style={{
                position: "absolute",
                left: 250,
                top: 168,
                width: 1260,
                height: 636,
                borderRadius: 32,
                backgroundColor: "rgba(28, 40, 66, 0.96)",
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 ${36 * payoffSpring}px ${TONE_STYLES.emerald.glow}, 0 24px 54px rgba(0,0,0,0.4)`,
                padding: "34px 44px",
                ...reveal(payoffSpring, 26, 0.95),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  INSTRUCTGPT PAYOFF
                </span>
                <Pill tone="emerald" size="sm">
                  human preference
                </Pill>
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 52,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  letterSpacing: "-0.02em",
                  color: C.textPrimary,
                }}
              >
                A 1.3B aligned model beat 175B GPT-3
              </div>
              <div style={{ marginTop: 12, fontSize: 23, color: TOKENS.colors.textSecondary }}>
                Human raters preferred the smaller InstructGPT response over the much larger base
                model.
              </div>

              <div style={{ marginTop: 34, display: "flex", flexDirection: "column", gap: 24 }}>
                {[
                  {
                    name: "InstructGPT · 1.3B",
                    detail: "aligned with human preferences",
                    barPct: 88,
                    tone: "emerald" as const,
                    badge: "✓ preferred by raters",
                  },
                  {
                    name: "GPT-3 · 175B",
                    detail: "100×+ more parameters, base model",
                    barPct: 42,
                    tone: "neutral" as const,
                    badge: "less preferred",
                  },
                ].map((row, idx) => {
                  const t = TONE_STYLES[row.tone];
                  const p = progressBetween(frame, payoffCue + 12 + idx * 10, payoffCue + 54 + idx * 10);
                  return (
                    <div
                      key={row.name}
                      style={
                        idx === 0
                          ? {
                              transform: `scale(${1 + 0.025 * winnerPopSpring})`,
                              transformOrigin: "left center",
                            }
                          : undefined
                      }
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: 10,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 24,
                              fontWeight: 800,
                              color: idx === 0 ? TONE_STYLES.emerald.main : C.textSecondary,
                            }}
                          >
                            {row.name}
                          </span>
                          <span style={{ fontSize: 17, color: TOKENS.colors.textMuted }}>
                            {row.detail}
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 700,
                            color: idx === 0 ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                            backgroundColor: idx === 0 ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                            border: `1px solid ${
                              idx === 0 ? TONE_STYLES.emerald.border : "rgba(255,255,255,0.12)"
                            }`,
                            borderRadius: 999,
                            padding: "5px 12px",
                            boxShadow:
                              idx === 0
                                ? `0 0 ${8 + 8 * winnerGlow}px ${TONE_STYLES.emerald.glow}`
                                : "none",
                          }}
                        >
                          {row.badge}
                        </span>
                      </div>
                      <div
                        style={{
                          height: 34,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            position: "relative",
                            width: `${row.barPct * p}%`,
                            height: "100%",
                            borderRadius: 999,
                            overflow: "hidden",
                            backgroundColor: idx === 0 ? C.accentEmerald : "rgba(168, 184, 206, 0.46)",
                            boxShadow: idx === 0 ? `0 0 ${14 + 8 * winnerGlow}px ${TONE_STYLES.emerald.glow}` : "none",
                          }}
                        >
                          {idx === 0 && p >= 1 ? (
                            <div
                              style={{
                                position: "absolute",
                                top: 0,
                                bottom: 0,
                                left: `${-30 + payoffSheenT * 130}%`,
                                width: "26%",
                                background:
                                  "linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.42), rgba(255,255,255,0))",
                              }}
                            />
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 26,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 32,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  the training objective can beat raw scale
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  InstructGPT (2022)
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
