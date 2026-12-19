import React from "react";
import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { SvgPathDraw } from "../../ui/diagrams";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import {
  BeatCanvas,
  Caret,
  HandNote,
  MonoLabel,
  OverlaySvg,
  Panel,
  StepNode,
  appear,
  pop,
} from "../kit";
import type { ChapterComponentProps } from "../index";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const INNER_STEPS = ["Read", "Plan", "Solve", "Check"];

const RING_PATH =
  "M 154 40 H 966 Q 1030 40 1030 104 V 516 Q 1030 580 966 580 H 154 Q 90 580 90 516 V 104 Q 90 40 154 40 Z";

const RING_NODES = [
  { label: "prompt", left: 20, top: 288 },
  { label: "model", left: 490, top: 18 },
  { label: "reward", left: 960, top: 288 },
  { label: "update", left: 490, top: 558 },
];

const HUMAN_EXAMPLES = [
  { tag: "Example 1", body: "Q: …  →  Step 1 · Step 2  →  Answer" },
  { tag: "Example 2", body: "Q: …  →  Step 1 · Step 2 · Step 3  →  Answer" },
  { tag: "Example 3", body: "Q: …  →  Step 1 · Step 2  →  Answer" },
];

const TRACE_LINE = "Wait, let me double-check that step.";

/**
 * Chapter 04 — Training Models to Think.
 * P6: RL loop around the chain + o1 AIME 2024 9% → 74%.
 * P7: DeepSeek-R1 pure RL (skip human examples) + 15.6% → 77.9% → 86.7% vote + "Wait" aha moment.
 * P8: s1 budget forcing: 1,000 questions → 32B model, stop gate + "Wait", +27% vs o1-preview, 50% → 57%.
 */
export const ReasoningModelsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clipA = clips[0];
  const clipB = clips[1];
  const clipC = clips[2];

  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, 880);
  const beatC = clipRange(
    clipC,
    chapter.startFrame,
    beatB.end,
    Math.max(1, chapter.durationInFrames - beatB.end)
  );

  // ---- Beat A cues (P6: RL training + o1) ----
  const trainingCue = cueFrame(clipA, "training", 110, chapter.startFrame);
  const reinforcementCue = cueFrame(clipA, "reinforcement", 225, chapter.startFrame);
  const solvedCue = cueFrame(clipA, "solved", 539, chapter.startFrame);
  const scratchpadCue = cueFrame(clipA, "model", 704, chapter.startFrame, 2);

  const windowA = sceneWindow(frame, beatA.start, beatB.start, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });

  const ringDraw = progressBetween(frame, trainingCue + 2, trainingCue + 30);
  const loopLit = fadeIn(frame, reinforcementCue, 12);
  const layoutP = clamp01(
    springAt(frame, fps, solvedCue, { damping: 20, stiffness: 110, mass: 0.9 })
  );
  const groupLeft = interpolate(layoutP, [0, 1], [320, 56]);
  const groupTop = interpolate(layoutP, [0, 1], [176, 86]);
  const groupScale = interpolate(layoutP, [0, 1], [1, 0.72]);
  const classicOpacity = 1 - fadeIn(frame, reinforcementCue, 8);
  const innerOpacity = fadeIn(frame, reinforcementCue, 10);
  const count74 = progressBetween(frame, solvedCue + 8, solvedCue + 42);
  const scratchOpacity = fadeIn(frame, scratchpadCue, 10);
  const scratchSpring = clamp01(
    springAt(frame, fps, scratchpadCue, { damping: 16, stiffness: 150, mass: 0.85 })
  );
  const noteAppear = appear(frame, fps, scratchpadCue + 6, { x: 16 });
  const rewardPulse =
    frame >= reinforcementCue
      ? 1 + 0.06 * Math.sin((frame - reinforcementCue) / 7)
      : 1;

  // ---- Beat B cues (P7: DeepSeek-R1 pure RL) ----
  const skipCue = cueFrame(clipB, "skip", 123, chapter.startFrame);
  const rewardCue = cueFrame(clipB, "reward", 292, chapter.startFrame);
  const climbedCue = cueFrame(clipB, "climbed", 516, chapter.startFrame);
  const majorityCue = cueFrame(clipB, "majority", 638, chapter.startFrame);
  const pauseCue = cueFrame(clipB, "pause", 775, chapter.startFrame);
  const waitCue = cueFrame(clipB, "wait", 818, chapter.startFrame);

  const windowB = sceneWindow(frame, beatB.start, beatC.start, {
    fadeInFrames: 10,
    keepAtEnd: false,
  });

  const skipLeave = progressBetween(frame, skipCue + 10, skipCue + 34);
  const skipStrike = progressBetween(frame, skipCue + 2, skipCue + 16);
  const stackX = interpolate(skipLeave, [0, 1], [0, -1240]);
  const stackOpacity = 1 - fadeIn(frame, skipCue + 24, 10);
  const stubOpacity = fadeIn(frame, skipCue + 12, 10) * (1 - fadeIn(frame, rewardCue, 8));

  const glideP = clamp01(
    springAt(frame, fps, rewardCue, { damping: 20, stiffness: 110, mass: 0.9 })
  );
  const baseLeft = interpolate(glideP, [0, 1], [670, 100]);
  const baseTop = interpolate(glideP, [0, 1], [610, 360]);
  const loopP = progressBetween(frame, rewardCue + 4, rewardCue + 36);
  const rewardChip1 = appear(frame, fps, rewardCue, { y: 12 });
  const rewardChip2 = appear(frame, fps, rewardCue + 5, { y: 12 });

  const chartOpacity = fadeIn(frame, climbedCue, 10);
  const countR1 = progressBetween(frame, climbedCue + 8, climbedCue + 42);
  const voteP = progressBetween(frame, majorityCue, majorityCue + 18);
  const compactP = clamp01(
    springAt(frame, fps, pauseCue, { damping: 20, stiffness: 120, mass: 0.9 })
  );
  const chartScale = interpolate(compactP, [0, 1], [1, 0.8]);
  const chartTy = interpolate(compactP, [0, 1], [0, -42]);
  const chartTx = interpolate(compactP, [0, 1], [0, 26]);

  const traceAppear = appear(frame, fps, pauseCue, { y: 22 });
  const typedP = progressBetween(frame, waitCue - 6, waitCue + 44);
  const typedCount = Math.floor(typedP * TRACE_LINE.length);
  const typedText = TRACE_LINE.slice(0, typedCount);
  const waitGlow = fadeIn(frame, waitCue, 8);
  const noteReveal = fadeIn(frame, pauseCue + 14, 12);
  const noteSlide = interpolate(
    springAt(frame, fps, pauseCue + 14, { damping: 18, stiffness: 130 }),
    [0, 1],
    [16, 0]
  );

  // ---- Beat C cues (P8: s1 budget forcing) ----
  const thousandCue = cueFrame(clipC, "thousand", 140, chapter.startFrame);
  const trainedCue = cueFrame(clipC, "trained", 198, chapter.startFrame);
  const forcingCue = cueFrame(clipC, "forcing", 346, chapter.startFrame);
  const stopCue = cueFrame(clipC, "stop", 403, chapter.startFrame);
  const waitCueC = cueFrame(clipC, "wait", 452, chapter.startFrame);
  const mistakesCue = cueFrame(clipC, "mistakes", 514, chapter.startFrame);
  const fixCue = mistakesCue + 26;
  const rivalCue = cueFrame(clipC, "rival", 629, chapter.startFrame);
  const longerCue = cueFrame(clipC, "longer", 699, chapter.startFrame);

  const windowC = sceneWindow(frame, beatC.start, chapter.durationInFrames, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const recipeLeaveP = clamp01(
    springAt(frame, fps, forcingCue, { damping: 20, stiffness: 120, mass: 0.9 })
  );
  const recipeLeft = interpolate(recipeLeaveP, [0, 1], [420, 120]);
  const recipeTop = interpolate(recipeLeaveP, [0, 1], [300, 40]);
  const recipeScale = interpolate(recipeLeaveP, [0, 1], [1, 0.48]);
  const recipeOpacity = 1 - fadeIn(frame, forcingCue + 10, 12);
  const compactRowAppear = appear(frame, fps, forcingCue + 18, { y: -8 });

  const thousandPulse = Math.max(0, frame - thousandCue);
  const thousandScale = 1 + 0.06 * Math.sin(thousandPulse * 0.34) * Math.exp(-thousandPulse / 26);
  const thousandNote = appear(frame, fps, thousandCue, { y: 12 });
  const packetP = progressBetween(frame, trainedCue + 2, trainedCue + 28);
  const packetOpacity = packetP > 0 && packetP < 1 ? 1 : 0;
  const trainedPill = pop(frame, fps, trainedCue + 8, 0.8);

  const traceIn = clamp01(
    springAt(frame, fps, forcingCue + 2, { damping: 20, stiffness: 120, mass: 0.9 })
  );
  const traceInOpacity = fadeIn(frame, forcingCue, 10);
  const rivalP = clamp01(
    springAt(frame, fps, rivalCue, { damping: 20, stiffness: 110, mass: 0.9 })
  );
  const traceLeft = interpolate(rivalP, [0, 1], [130, 90]);
  const traceTop = interpolate(rivalP, [0, 1], [236, 132]);
  const traceScale = interpolate(rivalP, [0, 1], [1, 0.68]);

  const stopPop = pop(frame, fps, stopCue, 0.8);
  const gateSpring = clamp01(
    springAt(frame, fps, waitCueC + 2, { damping: 14, stiffness: 180, mass: 0.8 })
  );
  const waitPop = pop(frame, fps, waitCueC + 6, 0.78);

  const wrongMix = fadeIn(frame, mistakesCue, 8) * (1 - fadeIn(frame, fixCue, 10));
  const fixedMix = fadeIn(frame, fixCue, 10);
  const step3Color = interpolateColors(
    fadeIn(frame, fixCue, 10),
    [0, 1],
    [TOKENS.colors.accentRose, TOKENS.colors.accentEmerald]
  );
  const step3Bg = interpolateColors(
    fadeIn(frame, fixCue, 10),
    [0, 1],
    ["rgba(251, 113, 133, 0.16)", "rgba(52, 211, 153, 0.16)"]
  );
  const step3Border = interpolateColors(
    fadeIn(frame, fixCue, 10),
    [0, 1],
    ["rgba(251, 113, 133, 0.65)", "rgba(52, 211, 153, 0.65)"]
  );
  const step3Pulse = frame >= mistakesCue && frame < fixCue ? 1 : 0;
  const loopBackP = progressBetween(frame, mistakesCue + 6, mistakesCue + 24);
  const caughtPill = pop(frame, fps, fixCue + 6, 0.82);

  const rivalAppear = appear(frame, fps, rivalCue, { y: 20 });
  const rivalPop = pop(frame, fps, rivalCue + 8, 0.78);
  const scoreAppear = appear(frame, fps, longerCue, { y: 20 });
  const scoreP1 = clamp01(
    springAt(frame, fps, longerCue + 4, { damping: 16, stiffness: 130, mass: 0.85 })
  );
  const scoreP2 = progressBetween(frame, longerCue + 10, longerCue + 38);
  const longerPill = pop(frame, fps, longerCue + 6, 0.82);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {/* Beat A SFX */}
      <Sfx name="data-blip" from={trainingCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={reinforcementCue} volume={0.28} />
      <Sfx name="scale-up" from={solvedCue} volume={0.3} />
      <Sfx name="marker-draw" from={scratchpadCue} durationInFrames={26} volume={0.26} />
      {/* Beat B SFX */}
      <Sfx name="pop-out" from={skipCue} volume={0.22} />
      <Sfx name="magnetic-snap" from={rewardCue} volume={0.28} />
      <Sfx name="scale-up" from={climbedCue} volume={0.3} />
      <Sfx name="marker-draw" from={pauseCue} durationInFrames={26} volume={0.26} />
      {/* Beat C SFX */}
      <Sfx name="click-subtle" from={thousandCue} volume={0.24} />
      <Sfx name="data-blip" from={trainedCue} volume={0.24} />
      <Sfx name="slide" from={forcingCue} durationInFrames={24} volume={0.22} />
      <Sfx name="pop-in" from={stopCue} volume={0.2} />
      <Sfx name="toggle-on" from={waitCueC} volume={0.28} />
      <Sfx name="success-ding" from={fixCue} durationInFrames={30} volume={0.28} />
      <Sfx name="scale-up" from={rivalCue} volume={0.3} />
      <Sfx name="scale-up" from={longerCue} volume={0.3} />

      {/* ================= Beat A: RL training around the chain + o1 ================= */}
      <SceneBeat window={windowA}>
        <BeatCanvas>
          {/* Training-loop group (centered, then glides left & scales on "single") */}
          <div
            style={{
              position: "absolute",
              left: groupLeft,
              top: groupTop,
              width: 1120,
              height: 620,
              transform: `scale(${groupScale})`,
              transformOrigin: "left top",
            }}
          >
            {/* Amber RL ring (draws on "training") + cyan lit overlay (on "reinforcement") */}
            <svg
              width={1120}
              height={620}
              viewBox="0 0 1120 620"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
            >
              <SvgPathDraw
                d={RING_PATH}
                progress={ringDraw}
                tone="amber"
                strokeWidth={6}
              />
              <SvgPathDraw
                d={RING_PATH}
                progress={1}
                tone="cyan"
                strokeWidth={4}
                opacity={loopLit * 0.85}
              />
            </svg>

            {/* Ring nodes: prompt → model → reward → update */}
            {RING_NODES.map((node, idx) => {
              const isReward = node.label === "reward";
              const nodeAppear = appear(frame, fps, trainingCue + 20 + idx * 3, { y: 8 });
              return (
                <div
                  key={node.label}
                  style={{
                    position: "absolute",
                    left: node.left,
                    top: node.top,
                    width: 140,
                    height: 44,
                    borderRadius: 999,
                    backgroundColor: "rgba(245, 158, 11, 0.14)",
                    border: "1.5px solid rgba(245, 158, 11, 0.6)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                    color: TOKENS.colors.accentWarm,
                    boxShadow: isReward
                      ? `0 0 ${20 + 18 * loopLit}px rgba(245, 158, 11, ${0.28 + 0.3 * loopLit})`
                      : "none",
                    ...nodeAppear,
                    transform: `${nodeAppear.transform} scale(${isReward ? rewardPulse : 1})`,
                  }}
                >
                  {node.label}
                </div>
              );
            })}

            {/* RL training label inside the ring */}
            <div
              style={{
                position: "absolute",
                left: 360,
                top: 80,
                width: 400,
                textAlign: "center",
                ...appear(frame, fps, trainingCue + 24, { y: 8 }),
              }}
            >
              <Pill tone="amber" size="md">
                RL training
              </Pill>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 600,
                  color: TOKENS.colors.textMuted,
                }}
              >
                prompt → model → reward → update
              </div>
            </div>

            {/* Classic prompting row (alive at frame 0, fades on "reinforcement") */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: classicOpacity,
                pointerEvents: "none",
              }}
            >
              <div style={{ position: "absolute", left: 310, top: 252, width: 280 }}>
                <Panel tone="neutral" padding={16} style={{ height: 116, boxSizing: "border-box" }}>
                  <MonoLabel tone="cyan" size={13}>
                    Prompt
                  </MonoLabel>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 18,
                      lineHeight: 1.25,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    Q: competition math problem
                  </div>
                </Panel>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 590,
                  top: 290,
                  width: 70,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 36,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                }}
              >
                →
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 660,
                  top: 276,
                  width: 150,
                  height: 68,
                  borderRadius: 18,
                  backgroundColor: "rgba(56, 189, 248, 0.12)",
                  border: "1.5px solid rgba(56, 189, 248, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                }}
              >
                Answer
              </div>
            </div>

            {/* Inner reasoning chain grows to 4 cyan step nodes (on "reinforcement") */}
            <div style={{ position: "absolute", inset: 0, opacity: innerOpacity }}>
              {INNER_STEPS.map((title, idx) => (
                <div
                  key={title}
                  style={{
                    position: "absolute",
                    left: 187 + idx * 154,
                    top: 268,
                    width: 140,
                    ...appear(frame, fps, reinforcementCue + idx * 7, { y: 12 }),
                  }}
                >
                  <StepNode
                    index={idx + 1}
                    title={title}
                    tone="cyan"
                    width={140}
                    compact
                    style={{ height: 84, boxSizing: "border-box" }}
                  />
                </div>
              ))}
              <div
                style={{
                  position: "absolute",
                  left: 792,
                  top: 292,
                  width: 36,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 26,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  opacity: fadeIn(frame, reinforcementCue + 24, 8),
                }}
              >
                →
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 830,
                  top: 276,
                  width: 108,
                  height: 68,
                  borderRadius: 18,
                  backgroundColor: "rgba(52, 211, 153, 0.16)",
                  border: "1.5px solid rgba(52, 211, 153, 0.65)",
                  boxShadow: "0 0 22px rgba(52, 211, 153, 0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  ...pop(frame, fps, reinforcementCue + 26, 0.82),
                }}
              >
                Answer
              </div>

              {/* Scratchpad frame around the inner chain (on "model" / scratchpad line) */}
              <div
                style={{
                  position: "absolute",
                  left: 166,
                  top: 232,
                  width: 790,
                  height: 156,
                  borderRadius: 26,
                  border: "2.5px dashed rgba(52, 211, 153, 0.8)",
                  backgroundColor: "rgba(52, 211, 153, 0.06)",
                  boxShadow: "0 0 34px rgba(52, 211, 153, 0.22)",
                  opacity: scratchOpacity,
                  transform: `scale(${interpolate(scratchSpring, [0, 1], [1.04, 1])})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 176,
                  top: 202,
                  opacity: scratchOpacity,
                }}
              >
                <MonoLabel tone="emerald" size={14}>
                  its own scratchpad
                </MonoLabel>
              </div>
            </div>
          </div>

          {/* AIME 2024 chart (on "solved" / 74%) */}
          <div
            style={{
              position: "absolute",
              left: 918,
              top: 138,
              width: 790,
              ...appear(frame, fps, solvedCue, { y: 20 }),
            }}
          >
            <Panel tone="neutral" padding={26}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="emerald" size={15}>
                  AIME 2024 · pass@1
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 600,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  national high school math competition
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 32,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                o1 solves it on a single pass
              </div>

              <div style={{ marginTop: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    previous model
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    9%
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 30,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${9 * clamp01(springAt(frame, fps, solvedCue + 4, { damping: 16, stiffness: 130 }))}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(245, 158, 11, 0.7)",
                      border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    o1 · RL-trained reasoning
                  </span>
                  <AnimatedNumber
                    from={0}
                    to={74}
                    progress={count74}
                    decimals={0}
                    suffix="%"
                    tone="emerald"
                    size={34}
                  />
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 34,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${74 * count74}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(52, 211, 153, 0.78)",
                      border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                      boxShadow: "0 0 22px rgba(52, 211, 153, 0.32)",
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 12 }}>
                <Pill tone="emerald" size="sm">
                  single pass
                </Pill>
                <Pill tone="amber" size="sm">
                  RL-trained reasoning
                </Pill>
                <span
                  style={{
                    marginLeft: "auto",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  9% → 74%
                </span>
              </div>
            </Panel>
          </div>

          {/* Handwritten scratchpad note (on "model" / scratchpad line) */}
          <div style={{ position: "absolute", left: 100, top: 628, ...noteAppear }}>
            <HandNote tone="amber" size={58}>
              write, check, retry
            </HandNote>
          </div>
        </BeatCanvas>
      </SceneBeat>

      {/* ================= Beat B: DeepSeek-R1 pure RL + aha moment ================= */}
      <SceneBeat window={windowB}>
        <BeatCanvas>
          {/* Human-written examples stack (slid away on "skip") */}
          <div
            style={{
              position: "absolute",
              left: 550,
              top: 190,
              width: 660,
              opacity: stackOpacity,
              transform: `translateX(${stackX}px)`,
            }}
          >
            <div style={{ position: "relative", display: "inline-block" }}>
              <MonoLabel tone="amber" size={15}>
                Human-written reasoning examples
              </MonoLabel>
              <span
                style={{
                  position: "absolute",
                  left: -6,
                  right: -6,
                  top: "52%",
                  height: 3,
                  borderRadius: 2,
                  backgroundColor: TOKENS.colors.accentRose,
                  transform: `scaleX(${skipStrike})`,
                  transformOrigin: "left center",
                }}
              />
            </div>
            <div style={{ marginTop: 12 }}>
              {HUMAN_EXAMPLES.map((ex) => (
                <div key={ex.tag} style={{ marginBottom: 12 }}>
                  <Panel tone="neutral" padding={16} style={{ height: 84, boxSizing: "border-box" }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <MonoLabel tone="cyan" size={12}>
                        {ex.tag}
                      </MonoLabel>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textMuted }}>
                        human-written
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 8,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 600,
                        color: TOKENS.colors.textSecondary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {ex.body}
                    </div>
                  </Panel>
                </div>
              ))}
            </div>
            {/* SKIPPED stamp */}
            <div
              style={{
                position: "absolute",
                left: 190,
                top: 154,
                width: 280,
                height: 74,
                borderRadius: 16,
                border: `3px solid ${TOKENS.colors.accentRose}`,
                backgroundColor: "rgba(251, 113, 133, 0.1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accentRose,
                opacity: fadeIn(frame, skipCue + 6, 8),
                transform: "rotate(-8deg)",
              }}
            >
              SKIPPED
            </div>
          </div>

          {/* Simple reward stub next to the base model after "skip" */}
          <div
            style={{
              position: "absolute",
              left: 1106,
              top: 626,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
              opacity: stubOpacity,
            }}
          >
            <MonoLabel tone="amber" size={12}>
              simple reward
            </MonoLabel>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                { mark: "✓", tone: "emerald" as const },
                { mark: "✗", tone: "rose" as const },
              ].map((item) => (
                <div
                  key={item.mark}
                  style={{
                    width: 62,
                    height: 54,
                    borderRadius: 14,
                    backgroundColor:
                      item.tone === "emerald"
                        ? "rgba(52, 211, 153, 0.14)"
                        : "rgba(251, 113, 133, 0.14)",
                    border: `1.5px solid ${
                      item.tone === "emerald"
                        ? "rgba(52, 211, 153, 0.6)"
                        : "rgba(251, 113, 133, 0.6)"
                    }`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color:
                      item.tone === "emerald"
                        ? TOKENS.colors.accentEmerald
                        : TOKENS.colors.accentRose,
                  }}
                >
                  {item.mark}
                </div>
              ))}
            </div>
          </div>

          {/* Base model node (glides left on "reward") */}
          <div style={{ position: "absolute", left: baseLeft, top: baseTop, width: 420 }}>
            <Panel tone="cyan" glow padding={20} style={{ height: 104, boxSizing: "border-box" }}>
              <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <MonoLabel tone="cyan" size={14}>
                    Starting point
                  </MonoLabel>
                  <div
                    style={{
                      marginTop: 2,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 30,
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Base model
                  </div>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  pretrained weights
                </span>
              </div>
            </Panel>
          </div>

          {/* RL loop curves around the base model and reward chips (on "reward") */}
          <OverlaySvg>
            <g opacity={fadeIn(frame, rewardCue + 4, 8)}>
              <SvgPathDraw
                d="M 520 386 C 566 348, 592 312, 628 312"
                progress={progressBetween(frame, rewardCue + 4, rewardCue + 16)}
                tone="emerald"
                strokeWidth={4.5}
              />
              <SvgPathDraw
                d="M 520 438 C 566 476, 592 532, 628 532"
                progress={progressBetween(frame, rewardCue + 8, rewardCue + 20)}
                tone="rose"
                strokeWidth={4.5}
              />
              <SvgPathDraw
                d="M 750 266 C 750 164, 330 164, 330 350"
                progress={progressBetween(frame, rewardCue + 14, rewardCue + 30)}
                tone="emerald"
                strokeWidth={4.5}
              />
              <SvgPathDraw
                d="M 750 578 C 750 626, 330 626, 330 474"
                progress={progressBetween(frame, rewardCue + 18, rewardCue + 34)}
                tone="rose"
                strokeWidth={4.5}
              />
              <polygon
                points="330,362 318,342 342,342"
                fill={TOKENS.colors.accentEmerald}
                opacity={fadeIn(frame, rewardCue + 28, 6)}
              />
              <polygon
                points="330,462 318,482 342,482"
                fill={TOKENS.colors.accentRose}
                opacity={fadeIn(frame, rewardCue + 32, 6)}
              />
            </g>
          </OverlaySvg>

          {/* Reward chips ✓ correct / ✗ wrong (on "reward") */}
          <div style={{ position: "absolute", left: 640, top: 270, width: 220, ...rewardChip1 }}>
            <Panel tone="emerald" padding={16} style={{ height: 84, boxSizing: "border-box" }}>
              <div style={{ height: "100%", display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    backgroundColor: "rgba(52, 211, 153, 0.18)",
                    border: "1.5px solid rgba(52, 211, 153, 0.65)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    flexShrink: 0,
                  }}
                >
                  ✓
                </span>
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    correct
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textMuted }}>
                    reward signal
                  </div>
                </div>
              </div>
            </Panel>
          </div>
          <div style={{ position: "absolute", left: 640, top: 490, width: 220, ...rewardChip2 }}>
            <Panel tone="rose" padding={16} style={{ height: 84, boxSizing: "border-box" }}>
              <div style={{ height: "100%", display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: "50%",
                    backgroundColor: "rgba(251, 113, 133, 0.18)",
                    border: "1.5px solid rgba(251, 113, 133, 0.65)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    flexShrink: 0,
                  }}
                >
                  ✗
                </span>
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    wrong
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textMuted }}>
                    reward signal
                  </div>
                </div>
              </div>
            </Panel>
          </div>

          {/* "pure RL" label above the loop */}
          <div
            style={{
              position: "absolute",
              left: 330,
              top: 104,
              width: 300,
              textAlign: "center",
              opacity: fadeIn(frame, rewardCue + 18, 10),
            }}
          >
            <Pill tone="amber" size="md">
              pure RL
            </Pill>
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 600,
                color: TOKENS.colors.textMuted,
              }}
            >
              simple reward checks
            </div>
          </div>

          {/* AIME 2024 chart (on "climbed"; vote row on "majority"; compacts on "pause") */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 130,
              width: 800,
              opacity: chartOpacity,
              transform: `translate(${chartTx}px, ${chartTy}px) scale(${chartScale})`,
              transformOrigin: "top right",
            }}
          >
            <Panel tone="neutral" padding={24}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="emerald" size={15}>
                  AIME 2024 · pass@1
                </MonoLabel>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  DeepSeek-R1 · pure RL
                </span>
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 29,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Pure RL lifts reasoning
              </div>

              {/* Row 1: base model 15.6% */}
              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    base model
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    15.6%
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 6,
                    height: 24,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: "15.6%",
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(245, 158, 11, 0.6)",
                      border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                    }}
                  />
                </div>
              </div>

              {/* Row 2: pure RL 77.9% (counts up) */}
              <div style={{ marginTop: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    + pure reinforcement learning
                  </span>
                  <AnimatedNumber
                    from={15.6}
                    to={77.9}
                    progress={countR1}
                    decimals={1}
                    suffix="%"
                    tone="emerald"
                    size={28}
                  />
                </div>
                <div
                  style={{
                    marginTop: 6,
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${interpolate(countR1, [0, 1], [15.6, 77.9])}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(52, 211, 153, 0.78)",
                      border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                      boxShadow: "0 0 20px rgba(52, 211, 153, 0.3)",
                    }}
                  />
                </div>
              </div>

              {/* Row 3: majority voting 86.7% (on "majority") */}
              <div style={{ marginTop: 14, ...appear(frame, fps, majorityCue, { y: 10 }) }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    + majority voting
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    86.7%
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 6,
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    border: "2px dashed rgba(52, 211, 153, 0.7)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${interpolate(voteP, [0, 1], [0, 86.7])}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(52, 211, 153, 0.24)",
                    }}
                  />
                </div>
              </div>
            </Panel>
          </div>

          {/* Zoomed "Wait" reasoning trace (on "pause", types through "wait") */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: 624,
              width: 1500,
              ...traceAppear,
            }}
          >
            <Panel tone="cyan" glow padding={24} style={{ height: 176, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="cyan" size={15}>
                  DeepSeek-R1 · reasoning trace (zoomed)
                </MonoLabel>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                  learned behavior
                </span>
              </div>
              <div
                style={{
                  marginTop: 20,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 33,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  color: TOKENS.colors.textPrimary,
                  whiteSpace: "nowrap",
                }}
              >
                {typedCount > 0 ? (
                  <span
                    style={{
                      color: TOKENS.colors.accent,
                      textShadow: `0 0 ${20 * waitGlow}px rgba(56, 189, 248, ${0.65 * waitGlow})`,
                    }}
                  >
                    {typedText.slice(0, 4)}
                  </span>
                ) : null}
                {typedCount > 4 ? <span>{typedText.slice(4)}</span> : null}
                <Caret frame={frame} color={TOKENS.colors.accent} />
              </div>
            </Panel>
          </div>

          {/* Handwritten "the aha moment" note (on "pause", brightens on "wait") */}
          <div
            style={{
              position: "absolute",
              left: 136,
              top: 812,
              opacity: noteReveal,
              transform: `translateY(${noteSlide}px)`,
            }}
          >
            <HandNote tone="amber" size={48}>
              the aha moment
            </HandNote>
          </div>
        </BeatCanvas>
      </SceneBeat>

      {/* ================= Beat C: s1 budget forcing ================= */}
      <SceneBeat window={windowC}>
        <BeatCanvas>
          {/* Recipe: 1,000 curated questions → 32B model (glides away on "forcing") */}
          <div
            style={{
              position: "absolute",
              left: recipeLeft,
              top: recipeTop,
              width: 920,
              height: 360,
              transform: `scale(${recipeScale})`,
              transformOrigin: "left top",
              opacity: recipeOpacity,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                textAlign: "center",
                fontFamily: TOKENS.fonts.display,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              A small open recipe
            </div>

            <div style={{ position: "absolute", left: 0, top: 96, width: 420 }}>
              <Panel tone="neutral" padding={22} style={{ height: 190, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <MonoLabel tone="cyan" size={14}>
                    Dataset
                  </MonoLabel>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                    curated
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 74,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                    color: TOKENS.colors.textPrimary,
                    transform: `scale(${thousandScale})`,
                    transformOrigin: "left center",
                  }}
                >
                  1,000
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.sans,
                    fontSize: 18,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  carefully chosen questions
                </div>
              </Panel>
            </div>

            <div style={{ position: "absolute", left: 430, top: 150, width: 100, height: 80 }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 8,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 40,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: TOKENS.colors.accent,
                  opacity: 0.55,
                }}
              >
                →
              </div>
              <div
                style={{
                  position: "absolute",
                  left: interpolate(packetP, [0, 1], [6, 76]),
                  top: 34,
                  width: 14,
                  height: 14,
                  borderRadius: "50%",
                  backgroundColor: TOKENS.colors.accent,
                  boxShadow: "0 0 14px rgba(56, 189, 248, 0.85)",
                  opacity: packetOpacity,
                }}
              />
            </div>

            <div style={{ position: "absolute", left: 540, top: 116, width: 380 }}>
              <Panel tone="cyan" glow padding={18} style={{ height: 150, boxSizing: "border-box" }}>
                <MonoLabel tone="cyan" size={14}>
                  Model
                </MonoLabel>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 40,
                    fontWeight: 700,
                    lineHeight: 1.1,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  32B model
                </div>
                <div style={{ marginTop: 8, ...trainedPill }}>
                  <Pill tone="emerald" size="sm">
                    s1-32B · trained
                  </Pill>
                </div>
              </Panel>
            </div>

            <div style={{ position: "absolute", left: 0, top: 296, ...thousandNote }}>
              <HandNote tone="amber" size={38}>
                just 1,000, carefully picked
              </HandNote>
            </div>
          </div>

          {/* Compact recipe strip (on "forcing") */}
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 58,
              display: "flex",
              alignItems: "center",
              gap: 12,
              ...compactRowAppear,
            }}
          >
            <Pill tone="neutral" size="sm">
              1,000 curated questions
            </Pill>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              →
            </span>
            <Pill tone="cyan" size="sm">
              32B model · s1-32B
            </Pill>
          </div>

          {/* Thinking-trace panel with budget-forcing gate (compacts on "rival") */}
          <div
            style={{
              position: "absolute",
              left: traceLeft,
              top: traceTop,
              width: 1500,
              opacity: traceInOpacity,
              transform: `translateY(${(1 - traceIn) * 26}px) scale(${traceScale})`,
              transformOrigin: "left top",
            }}
          >
            <Panel tone="neutral" padding={24} style={{ height: 350, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="cyan" size={16}>
                  Budget forcing · reasoning trace
                </MonoLabel>
                <div style={pop(frame, fps, forcingCue + 8, 0.85)}>
                  <Pill tone="amber" size="sm">
                    budget forcing
                  </Pill>
                </div>
              </div>

              <div style={{ position: "relative", width: 1448, height: 250, marginTop: 12 }}>
                {/* Loop-back "Wait → re-check" curve (on "mistakes") */}
                <svg
                  width={1448}
                  height={250}
                  viewBox="0 0 1448 250"
                  style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
                >
                  <SvgPathDraw
                    d="M 795 100 C 795 226, 450 226, 450 104"
                    progress={loopBackP}
                    tone="cyan"
                    strokeWidth={4}
                  />
                  <polygon
                    points="450,94 438,114 462,114"
                    fill={TOKENS.colors.accent}
                    opacity={fadeIn(frame, mistakesCue + 22, 6)}
                  />
                  <text
                    x={622}
                    y={226}
                    textAnchor="middle"
                    fill={TOKENS.colors.accent}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={700}
                    opacity={fadeIn(frame, mistakesCue + 16, 8)}
                  >
                    Wait → re-check the step
                  </text>
                </svg>

                {/* Three step chips */}
                {[0, 1, 2].map((idx) => {
                  const left = idx * 188;
                  const isStep3 = idx === 2;
                  const step3Mark = frame >= fixCue ? "✓" : frame >= mistakesCue ? "✗" : "";
                  return (
                    <div
                      key={`trace-step-${idx}`}
                      style={{
                        position: "absolute",
                        left,
                        top: 36,
                        width: 148,
                        height: 60,
                        borderRadius: 16,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 800,
                        backgroundColor: isStep3 ? step3Bg : "rgba(56, 189, 248, 0.1)",
                        border: isStep3
                          ? `1.5px solid ${step3Border}`
                          : "1.5px solid rgba(56, 189, 248, 0.45)",
                        color: isStep3 ? step3Color : TOKENS.colors.accent,
                        boxShadow: isStep3 && fixedMix > 0
                          ? `0 0 ${26 * fixedMix}px rgba(52, 211, 153, 0.4)`
                          : "none",
                        transform: isStep3
                          ? `translateX(${step3Pulse * Math.sin((frame - mistakesCue) * 1.1) * 4}px)`
                          : undefined,
                      }}
                    >
                      {`Step ${idx + 1}`}
                      {isStep3 && step3Mark ? <span style={{ fontSize: 18 }}>{step3Mark}</span> : null}
                    </div>
                  );
                })}

                {/* Arrows between step chips and stop */}
                {[152, 340, 528].map((left) => (
                  <div
                    key={`trace-arrow-${left}`}
                    style={{
                      position: "absolute",
                      left,
                      top: 36,
                      width: 32,
                      height: 60,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      color: TOKENS.colors.textMuted,
                      opacity: 0.75,
                    }}
                  >
                    →
                  </div>
                ))}

                {/* "stop" token (on "stop") */}
                <div
                  style={{
                    position: "absolute",
                    left: 564,
                    top: 36,
                    width: 112,
                    height: 60,
                    borderRadius: 16,
                    border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    color: TOKENS.colors.textSecondary,
                    ...stopPop,
                  }}
                >
                  stop
                </div>

                {/* Amber budget gate (slams on "wait") */}
                <div
                  style={{
                    position: "absolute",
                    left: 692,
                    top: 8,
                    width: 16,
                    height: 116,
                    borderRadius: 8,
                    background:
                      "linear-gradient(180deg, rgba(245, 158, 11, 0.95), rgba(245, 158, 11, 0.65))",
                    boxShadow: "0 0 24px rgba(245, 158, 11, 0.5)",
                    transform: `scaleY(${gateSpring})`,
                    transformOrigin: "center top",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 660,
                    top: 132,
                    width: 80,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.accentWarm,
                    opacity: gateSpring,
                  }}
                >
                  gate
                </div>

                {/* Appended "+ Wait" chip (on "wait") */}
                <div
                  style={{
                    position: "absolute",
                    left: 720,
                    top: 36,
                    width: 150,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: "rgba(56, 189, 248, 0.16)",
                    border: "2px solid rgba(56, 189, 248, 0.75)",
                    boxShadow: "0 0 26px rgba(56, 189, 248, 0.32)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    ...waitPop,
                  }}
                >
                  + Wait
                </div>

                {/* "keeps going" continuation */}
                <div
                  style={{
                    position: "absolute",
                    left: 886,
                    top: 36,
                    height: 60,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: fadeIn(frame, waitCueC + 10, 10),
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 26,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    →
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    keeps going
                  </span>
                </div>

                {/* "catches the mistake" pill (on fix) */}
                <div style={{ position: "absolute", left: 1090, top: 36, height: 60, display: "flex", alignItems: "center", ...caughtPill }}>
                  <Pill tone="emerald" size="sm">
                    ✓ catches its own mistake
                  </Pill>
                </div>
              </div>
            </Panel>
          </div>

          {/* Rival comparison: s1-32B vs o1-preview, +27% (on "rival") */}
          <div
            style={{
              position: "absolute",
              left: 1150,
              top: 132,
              width: 560,
              ...rivalAppear,
            }}
          >
            <Panel tone="neutral" padding={24} style={{ height: 300, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="emerald" size={14}>
                  Competition math
                </MonoLabel>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  beats a larger rival
                </span>
              </div>
              <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 12 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 44,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  s1-32B
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                  vs
                </span>
              </div>
              <div
                style={{
                  marginTop: 2,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 28,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                o1-preview
              </div>
              <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 18 }}>
                <div style={rivalPop}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 68,
                      fontWeight: 800,
                      lineHeight: 1,
                      letterSpacing: "-0.04em",
                      color: TOKENS.colors.accentEmerald,
                      textShadow: "0 0 26px rgba(52, 211, 153, 0.4)",
                    }}
                  >
                    +27%
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    up to
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 17, lineHeight: 1.25, color: TOKENS.colors.textSecondary }}>
                    on competition math
                  </span>
                </div>
              </div>
            </Panel>
          </div>

          {/* Score bars 50% → 57% with longer thinking (on "longer") */}
          <div
            style={{
              position: "absolute",
              left: 200,
              top: 560,
              width: 1360,
              ...scoreAppear,
            }}
          >
            <Panel tone="cyan" padding={26} style={{ height: 270, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="cyan" size={16}>
                  AIME 2024 · with budget forcing
                </MonoLabel>
                <div style={longerPill}>
                  <Pill tone="emerald" size="sm">
                    letting it write longer ↑
                  </Pill>
                </div>
              </div>

              <div style={{ marginTop: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    standard budget
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    50%
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 26,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${50 * scoreP1}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(245, 158, 11, 0.62)",
                      border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                    }}
                  />
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 19, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                    let it write longer
                  </span>
                  <AnimatedNumber
                    from={50}
                    to={57}
                    progress={scoreP2}
                    decimals={0}
                    suffix="%"
                    tone="emerald"
                    size={32}
                  />
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 28,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${interpolate(scoreP2, [0, 1], [50, 57])}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: "rgba(52, 211, 153, 0.78)",
                      border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                      boxShadow: "0 0 20px rgba(52, 211, 153, 0.32)",
                    }}
                  />
                </div>
              </div>
            </Panel>
          </div>
        </BeatCanvas>
      </SceneBeat>
    </Stage>
  );
};
