import React from "react";
import { Check } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SvgPathDraw } from "../../ui/diagrams";
import { Latex } from "../../ui/math";
import { Card, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;
const CANVAS_H = 972;

const scaleX = (value: number): number => 70 + (Math.log10(value) / 4) * 1450;

export const ScalingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const secondClip = clips[1];

  // ===================== Paragraph 6: Scaling laws + Chinchilla =====================
  const beatOne = clipRange(firstClip, chapter.startFrame, 0, 1001);
  const mapCue = cueFrame(firstClip, "map", 227, chapter.startFrame);
  const sizeCue = cueFrame(firstClip, "size", 102, chapter.startFrame, 0);
  const needDataCue = cueFrame(firstClip, "data", 152, chapter.startFrame, 0);
  const openaiCue = cueFrame(firstClip, "OpenAI", 304, chapter.startFrame);
  const powerCue = cueFrame(firstClip, "smooth", 328, chapter.startFrame);
  const paramsCue = cueFrame(firstClip, "parameters", 417, chapter.startFrame, 0);
  const dataCue = cueFrame(firstClip, "data", 439, chapter.startFrame, 1);
  const computeCue = cueFrame(firstClip, "compute", 458, chapter.startFrame, 0);
  const chinchillaCue = cueFrame(firstClip, "Chinchilla", 536, chapter.startFrame, 0);
  const recipeCue = cueFrame(firstClip, "recipe", 574, chapter.startFrame);
  const fixedBudgetCue = cueFrame(firstClip, "compute", 616, chapter.startFrame, 1);
  const budgetCue = cueFrame(firstClip, "budget", 624, chapter.startFrame, 0);
  const togetherCue = cueFrame(firstClip, "together", 711, chapter.startFrame);
  const compareCue = cueFrame(firstClip, "Chinchilla", 720, chapter.startFrame, 1);
  const seventyCue = cueFrame(firstClip, "70", 763, chapter.startFrame);
  const billionCue = cueFrame(firstClip, "billion", 772, chapter.startFrame, 0);
  const trillionCue = cueFrame(firstClip, "trillion", 826, chapter.startFrame);
  const tokensChinchillaCue = cueFrame(firstClip, "tokens", 845, chapter.startFrame, 1);
  const beatCue = cueFrame(firstClip, "beat", 864, chapter.startFrame);
  const largerCue = cueFrame(firstClip, "larger", 877, chapter.startFrame);
  const twoEightyCue = cueFrame(firstClip, "280", 887, chapter.startFrame);
  const gopherCue = cueFrame(firstClip, "Gopher", 926, chapter.startFrame);
  const sameCue = cueFrame(firstClip, "same", 955, chapter.startFrame);
  const sameComputeCue = cueFrame(firstClip, "compute", 961, chapter.startFrame, 2);

  const windowOne = sceneWindow(frame, beatOne.start, beatOne.end, { fadeInFrames: 0 });

  const viewAFade = progressBetween(frame, chinchillaCue, chinchillaCue + 12);
  const curveP = progressBetween(frame, powerCue, powerCue + 66);
  const mapP = progressBetween(frame, mapCue, mapCue + 16);
  const shellIn = progressBetween(frame, 0, 36);
  const axisP = progressBetween(frame, 0, 46);
  const headerLift = interpolate(progressBetween(frame, 0, 20), [0, 1], [10, 0]);
  const promptA = springAt(frame, fps, sizeCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const promptB = springAt(frame, fps, needDataCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const promptFade = 1 - progressBetween(frame, mapCue, mapCue + 14);
  const mapBadgeIn = progressBetween(frame, mapCue + 4, mapCue + 20);
  const mapBadgeFade = 1 - progressBetween(frame, powerCue - 2, powerCue + 12);
  const openaiP = progressBetween(frame, openaiCue, openaiCue + 14);
  const paramsP = progressBetween(frame, paramsCue, paramsCue + 14);
  const dataP = progressBetween(frame, dataCue, dataCue + 14);
  const computeP = progressBetween(frame, computeCue, computeCue + 14);

  const viewBIn = progressBetween(frame, chinchillaCue, chinchillaCue + 12);
  const viewBOut = progressBetween(frame, compareCue, compareCue + 12);
  const recipeP = progressBetween(frame, recipeCue, recipeCue + 14);
  const budgetP = progressBetween(frame, fixedBudgetCue, fixedBudgetCue + 14);
  const growP = progressBetween(frame, budgetCue, budgetCue + 72);
  const togetherP = progressBetween(frame, togetherCue, togetherCue + 16);

  const viewCP = progressBetween(frame, compareCue, compareCue + 14);
  const params70P = progressBetween(frame, seventyCue, billionCue + 8);
  const chinTokensP = progressBetween(frame, trillionCue, tokensChinchillaCue + 10);
  const beatP = progressBetween(frame, beatCue, beatCue + 16);
  const largerP = progressBetween(frame, largerCue, twoEightyCue + 10);
  const gopherP = progressBetween(frame, gopherCue, gopherCue + 14);
  const sameComputeP = progressBetween(frame, sameCue, sameComputeCue + 10);

  // ===================== Paragraph 7: Beyond Chinchilla + cost + prediction =====================
  const beatTwo = clipRange(secondClip, chapter.startFrame, 1001, 946);
  const twentyCue = cueFrame(secondClip, "20", 1054 - 1001, chapter.startFrame);
  const deliberateCue = cueFrame(secondClip, "deliberately", 1134 - 1001, chapter.startFrame);
  const fifteenSixCue = cueFrame(secondClip, "15.6", 1251 - 1001, chapter.startFrame);
  const eightBCue = cueFrame(secondClip, "8", 1339 - 1001, chapter.startFrame);
  const wastefulCue = cueFrame(secondClip, "wasteful", 1451 - 1001, chapter.startFrame);
  const butCue = cueFrame(secondClip, "but", 1511 - 1001, chapter.startFrame);
  const trainingOnceCue = cueFrame(secondClip, "once", 1536 - 1001, chapter.startFrame);
  const inferenceCue = cueFrame(secondClip, "inference", 1553 - 1001, chapter.startFrame);
  const billionsCue = cueFrame(secondClip, "billions", 1575 - 1001, chapter.startFrame);
  const smallerCue = cueFrame(secondClip, "smaller", 1616 - 1001, chapter.startFrame);
  const cheaperCue = cueFrame(secondClip, "cheaper", 1673 - 1001, chapter.startFrame);
  const scalingLawCue = cueFrame(secondClip, "Scaling", 1717 - 1001, chapter.startFrame);
  const predictCue = cueFrame(secondClip, "predict", 1755 - 1001, chapter.startFrame);
  const clusterCue = cueFrame(secondClip, "cluster", 1816 - 1001, chapter.startFrame);
  const decideCue = cueFrame(secondClip, "decide", 1840 - 1001, chapter.startFrame);
  const moreDataCue = cueFrame(secondClip, "data", 1864 - 1001, chapter.startFrame);
  const moreParamsCue = cueFrame(secondClip, "parameters", 1883 - 1001, chapter.startFrame);
  const betterBuyCue = cueFrame(secondClip, "better", 1909 - 1001, chapter.startFrame);
  const buyCue = cueFrame(secondClip, "buy", 1915 - 1001, chapter.startFrame);

  const windowTwo = sceneWindow(frame, beatTwo.start, beatTwo.end, { keepAtEnd: true });

  const ch20P = springAt(frame, fps, twentyCue, { damping: 14, stiffness: 170, mass: 0.8 });
  const l405P = springAt(frame, fps, fifteenSixCue, { damping: 14, stiffness: 170, mass: 0.8 });
  const l8P = springAt(frame, fps, eightBCue, { damping: 14, stiffness: 170, mass: 0.8 });
  const deliberateP = progressBetween(frame, deliberateCue, deliberateCue + 14);
  const wastefulP = progressBetween(frame, wastefulCue, wastefulCue + 14);

  const act1Fade = progressBetween(frame, butCue, butCue + 12);
  const act2In = progressBetween(frame, butCue, butCue + 12);
  const act2Out = progressBetween(frame, scalingLawCue, scalingLawCue + 12);
  const trainingP = springAt(frame, fps, trainingOnceCue, {
    damping: 15,
    stiffness: 160,
    mass: 0.85,
  });
  const inferenceP = springAt(frame, fps, inferenceCue, {
    damping: 15,
    stiffness: 160,
    mass: 0.85,
  });
  const billionsP = progressBetween(frame, billionsCue, billionsCue + 18);
  const smallerP = springAt(frame, fps, smallerCue, { damping: 15, stiffness: 160, mass: 0.85 });
  const cheaperP = progressBetween(frame, cheaperCue, cheaperCue + 14);

  const act3In = progressBetween(frame, scalingLawCue, scalingLawCue + 14);
  const observedP = progressBetween(frame, scalingLawCue + 4, scalingLawCue + 38);
  const predictedP = progressBetween(frame, predictCue, predictCue + 42);
  const clusterP = progressBetween(frame, clusterCue, clusterCue + 14);
  const decideP = springAt(frame, fps, decideCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const dataActive = progressBetween(frame, moreDataCue, moreDataCue + 12);
  const paramsActive = progressBetween(frame, moreParamsCue, moreParamsCue + 12);
  const betterBuyP = progressBetween(frame, betterBuyCue, buyCue + 8);
  const flowShift = frame >= inferenceCue ? -((frame - inferenceCue) * 1.7) % 64 : 0;

  const markers = [
    { x: scaleX(20), label: "CHINCHILLA", value: "≈20 tokens / param", p: ch20P, top: 146, left: 360, w: 246, tone: "emerald" as const },
    { x: scaleX(38.5), label: "LLAMA 3 · 405B", value: "≈38 tokens / param", p: l405P, top: 76, left: 500, w: 286, tone: "cyan" as const },
    { x: scaleX(1875), label: "LLAMA 3 · 8B", value: "≈1,875 tokens / param", p: l8P, top: 46, left: 1110, w: 292, tone: "amber" as const },
  ];

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      {/* Paragraph 6 SFX */}
      <Sfx name="pop-in" from={sizeCue} volume={0.18} />
      <Sfx name="pop-in" from={needDataCue} volume={0.18} />
      <Sfx name="slide" from={mapCue} durationInFrames={24} volume={0.2} />
      <Sfx name="pop-in" from={openaiCue} volume={0.22} />
      <Sfx name="data-blip" from={powerCue} volume={0.22} />
      <Sfx name="tick-digital" from={paramsCue} volume={0.14} />
      <Sfx name="tick-digital" from={dataCue} volume={0.14} />
      <Sfx name="tick-digital" from={computeCue} volume={0.14} />
      <Sfx name="pop-in" from={chinchillaCue} volume={0.24} />
      <Sfx name="magnetic-snap" from={budgetCue} volume={0.2} />
      <Sfx name="pop-in" from={compareCue} volume={0.24} />
      <Sfx name="data-blip" from={billionCue} volume={0.2} />
      <Sfx name="tick-digital" from={trillionCue} volume={0.15} />
      <Sfx name="chime-positive" from={beatCue} durationInFrames={34} volume={0.2} />
      <Sfx name="pop-in" from={gopherCue} volume={0.22} />
      <Sfx name="data-blip" from={sameComputeCue} volume={0.18} />

      {/* Paragraph 7 SFX */}
      <Sfx name="pop-in" from={twentyCue} volume={0.24} />
      <Sfx name="slide" from={deliberateCue} durationInFrames={22} volume={0.18} />
      <Sfx name="pop-in" from={fifteenSixCue} volume={0.22} />
      <Sfx name="pop-in" from={eightBCue} volume={0.22} />
      <Sfx name="thud-low" from={wastefulCue} durationInFrames={24} volume={0.18} />
      <Sfx name="slide" from={butCue} durationInFrames={26} volume={0.2} />
      <Sfx name="pop-in" from={trainingOnceCue} volume={0.22} />
      <Sfx name="data-blip" from={inferenceCue} volume={0.2} />
      <Sfx name="tick-digital" from={billionsCue} volume={0.14} />
      <Sfx name="pop-in" from={smallerCue} volume={0.22} />
      <Sfx name="chime-positive" from={cheaperCue} durationInFrames={34} volume={0.18} />
      <Sfx name="slide" from={scalingLawCue} durationInFrames={26} volume={0.2} />
      <Sfx name="data-blip" from={predictCue} volume={0.2} />
      <Sfx name="pop-in" from={decideCue} volume={0.22} />
      <Sfx name="tick-digital" from={moreDataCue} volume={0.14} />
      <Sfx name="tick-digital" from={moreParamsCue} volume={0.14} />
      <Sfx name="pop-in" from={betterBuyCue} volume={0.16} />

      {/* ===================== Beat 1: Scaling laws and Chinchilla ===================== */}
      <SceneBeat window={windowOne}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* View A: Power-law chart */}
          {viewAFade < 1 ? (
            <div style={{ position: "absolute", inset: 0, opacity: 1 - viewAFade }}>
              <div
                style={{
                  position: "absolute",
                  top: 40,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                  transform: `translateY(${headerLift}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  SCALING LAWS
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 44,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Predicting loss before spending millions
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 120,
                  top: 186,
                  width: 1520,
                  height: 636,
                  borderRadius: 26,
                  backgroundColor: "rgba(28, 40, 66, 0.72)",
                  border: `1.5px solid ${mapP > 0.05 ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                  boxShadow: mapP > 0.05 ? `0 0 42px ${TONE_STYLES.cyan.glow}` : undefined,
                  overflow: "hidden",
                  transform: `scale(${interpolate(shellIn, [0, 1], [0.985, 1])})`,
                }}
              >
                <svg width={1520} height={636} viewBox="0 0 1520 636" style={{ position: "absolute", inset: 0 }}>
                  {/* Grid */}
                  {[90, 202, 315, 427, 540].map((y, i) => (
                    <line
                      key={`h-${y}`}
                      x1={130}
                      y1={y}
                      x2={1380}
                      y2={y}
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth={1.5}
                      opacity={progressBetween(frame, 6 + i * 6, 28 + i * 6)}
                    />
                  ))}
                  {[130, 380, 630, 880, 1130, 1380].map((x, i) => (
                    <line
                      key={`v-${x}`}
                      x1={x}
                      y1={90}
                      x2={x}
                      y2={540}
                      stroke="rgba(255,255,255,0.07)"
                      strokeWidth={1.5}
                      opacity={progressBetween(frame, 24 + i * 4, 46 + i * 4)}
                    />
                  ))}
                  {/* Axes */}
                  <line
                    x1={130}
                    y1={90}
                    x2={130}
                    y2={540}
                    stroke={TOKENS.colors.borderStrong}
                    strokeWidth={2}
                    strokeDasharray="450"
                    strokeDashoffset={450 * (1 - axisP)}
                  />
                  <line
                    x1={130}
                    y1={540}
                    x2={1380}
                    y2={540}
                    stroke={TOKENS.colors.borderStrong}
                    strokeWidth={2}
                    strokeDasharray="1250"
                    strokeDashoffset={1250 * (1 - axisP)}
                  />
                  <text
                    x={48}
                    y={315}
                    textAnchor="middle"
                    transform="rotate(-90 48 315)"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={700}
                    letterSpacing="0.12em"
                  >
                    LOSS ↓ · LOG SCALE
                  </text>
                  <text
                    x={755}
                    y={600}
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={15}
                    fontWeight={700}
                    letterSpacing="0.12em"
                  >
                    SCALE: PARAMETERS · DATA · COMPUTE → (LOG)
                  </text>
                  {/* Smooth power-law curve */}
                  <SvgPathDraw
                    d="M 170 140 C 420 180, 780 290, 1330 470"
                    progress={curveP}
                    tone="cyan"
                    strokeWidth={5}
                  />
                  {/* Markers on curve */}
                  {[
                    { x: 427, y: 195, p: paramsP },
                    { x: 695, y: 269, p: dataP },
                    { x: 1022, y: 370, p: computeP },
                  ].map((dot, i) => (
                    <g key={i} opacity={dot.p}>
                      <circle cx={dot.x} cy={dot.y} r={13} fill="rgba(56, 189, 248, 0.25)" />
                      <circle cx={dot.x} cy={dot.y} r={7} fill={TOKENS.colors.textPrimary} />
                    </g>
                  ))}
                </svg>

                {/* Opening prompts before the map arrives */}
                {frame < mapCue + 16 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 236,
                      width: 1520,
                      display: "flex",
                      justifyContent: "center",
                      gap: 48,
                      opacity: promptFade,
                    }}
                  >
                    <div
                      style={{
                        width: 386,
                        padding: "24px 28px",
                        borderRadius: 24,
                        backgroundColor: TOKENS.colors.surface,
                        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                        opacity: promptA,
                        transform: `translateY(${interpolate(promptA, [0, 1], [16, 0])}px)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 17,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        MODEL SIZE · N
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 62,
                          fontWeight: 800,
                          lineHeight: 1,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        = ?
                      </div>
                      <div style={{ marginTop: 8, fontSize: 21, color: TOKENS.colors.textSecondary }}>
                        how big should it be?
                      </div>
                    </div>
                    <div
                      style={{
                        width: 386,
                        padding: "24px 28px",
                        borderRadius: 24,
                        backgroundColor: TOKENS.colors.surface,
                        border: `1.5px solid ${TONE_STYLES.amber.border}`,
                        opacity: promptB,
                        transform: `translateY(${interpolate(promptB, [0, 1], [16, 0])}px)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 17,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        TRAINING DATA · D
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 62,
                          fontWeight: 800,
                          lineHeight: 1,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        = ?
                      </div>
                      <div style={{ marginTop: 8, fontSize: 21, color: TOKENS.colors.textSecondary }}>
                        how much should we feed it?
                      </div>
                    </div>
                  </div>
                ) : null}

                {/* The map arrives */}
                {frame >= mapCue && frame < powerCue + 14 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 264,
                      width: 1520,
                      display: "flex",
                      justifyContent: "center",
                      opacity: mapBadgeIn * mapBadgeFade,
                      transform: `translateY(${interpolate(mapBadgeIn, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    <span
                      style={{
                        padding: "18px 36px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                        boxShadow: `0 0 32px ${TONE_STYLES.cyan.glow}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 26,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      SCALING LAWS → A MAP OF LOSS VS. SCALE
                    </span>
                  </div>
                ) : null}

                {/* OpenAI 2020 chip */}
                <div
                  style={{
                    position: "absolute",
                    right: 34,
                    top: 28,
                    padding: "7px 16px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TONE_STYLES.cyan.main,
                    opacity: openaiP,
                  }}
                >
                  OpenAI · 2020 · fitted power laws
                </div>

                {/* Marker labels */}
                {[
                  { x: 427, y: 195, text: "add parameters", p: paramsP, tone: TONE_STYLES.cyan },
                  { x: 695, y: 269, text: "add data", p: dataP, tone: TONE_STYLES.amber },
                  { x: 1022, y: 370, text: "add compute", p: computeP, tone: TONE_STYLES.emerald },
                ].map((label) => (
                  <div
                    key={label.text}
                    style={{
                      position: "absolute",
                      left: label.x + 18,
                      top: label.y - 48,
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: "rgba(19, 27, 46, 0.92)",
                      border: `1px solid ${label.tone.border}`,
                      color: label.tone.main,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      opacity: label.p,
                      transform: `translateY(${interpolate(label.p, [0, 1], [8, 0])}px)`,
                    }}
                  >
                    {label.text}
                  </div>
                ))}

                {/* Power-law badge */}
                <div
                  style={{
                    position: "absolute",
                    left: 168,
                    top: 322,
                    padding: "8px 16px",
                    borderRadius: 12,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1px solid ${TOKENS.colors.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                    opacity: curveP,
                  }}
                >
                  loss falls smoothly as scale grows
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 842,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                  fontSize: 22,
                  color: TOKENS.colors.textSecondary,
                  opacity: curveP,
                }}
              >
                More parameters, more data, more compute — the loss curve becomes predictable.
              </div>
            </div>
          ) : null}

          {/* View B: Chinchilla corrected recipe */}
          {frame >= chinchillaCue && frame < compareCue + 12 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: viewBIn * (1 - viewBOut),
                transform: `translateY(${interpolate(viewBOut, [0, 1], [0, -12])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 44,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  DEEPMIND · CHINCHILLA · 2022
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 42,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Corrected recipe:{" "}
                  <span style={{ color: TONE_STYLES.emerald.main, opacity: recipeP }}>
                    balance model and data
                  </span>
                </div>
              </div>

              <div style={{ position: "absolute", left: 260, top: 156, width: 1240 }}>
                <Card tone="emerald" glow padding={24}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                    }}
                  >
                    <span style={{ color: TONE_STYLES.emerald.main }}>FITTED SCALING LAW</span>
                    <span style={{ color: TOKENS.colors.textMuted }}>Hoffmann et al. · 2022</span>
                  </div>
                  <Latex
                    tex={String.raw`L(N, D) = E + \frac{A}{N^{0.34}} + \frac{B}{D^{0.28}}`}
                    display
                    size={46}
                    color={TOKENS.colors.textPrimary}
                    style={{ marginTop: 12 }}
                  />
                  <div
                    style={{
                      marginTop: 8,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    N = parameters · D = training tokens · fitted exponents 0.34 and 0.28
                  </div>
                </Card>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 410,
                  left: 0,
                  width: CANVAS_W,
                  display: "flex",
                  justifyContent: "center",
                  opacity: budgetP,
                  transform: `translateY(${interpolate(budgetP, [0, 1], [10, 0])}px)`,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "10px 26px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  FIXED COMPUTE BUDGET
                </span>
              </div>

              <div style={{ position: "absolute", left: 320, top: 474, width: 1120 }}>
                <Card padding={26}>
                  <div style={{ display: "flex", gap: 36 }}>
                    <GrowBar
                      label="MODEL SIZE · N"
                      detail="parameters"
                      tone="cyan"
                      progress={growP}
                    />
                    <GrowBar
                      label="TRAINING TOKENS · D"
                      detail="tokens"
                      tone="amber"
                      progress={growP}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 36,
                      fontWeight: 700,
                      color: TONE_STYLES.emerald.main,
                      opacity: togetherP,
                    }}
                  >
                    scale both together — that is the recipe
                  </div>
                </Card>
              </div>
            </div>
          ) : null}

          {/* View C: Chinchilla vs Gopher */}
          {frame >= compareCue ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: viewCP,
                transform: `translateY(${interpolate(viewCP, [0, 1], [14, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 38,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  SAME COMPUTE BUDGET
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 42,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Chinchilla vs Gopher
                </div>
              </div>

              {/* Chinchilla card */}
              <div style={{ position: "absolute", left: 140, top: 164, width: 640, height: 524 }}>
                <Card
                  tone="emerald"
                  glow
                  padding={30}
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 38,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      CHINCHILLA
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      DeepMind · 2022
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <StatRow
                      label="PARAMETERS"
                      value="70B"
                      p={params70P}
                      tone="emerald"
                      sub="compact model"
                    />
                    <StatRow
                      label="TRAINING TOKENS"
                      value="1.4T"
                      p={chinTokensP}
                      tone="cyan"
                      sub="4.7× more data than Gopher"
                    />
                    <div
                      style={{
                        paddingTop: 18,
                        borderTop: `1px solid ${TOKENS.colors.border}`,
                        opacity: beatP,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: 8,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 700,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          MMLU · 5-shot
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 40,
                            fontWeight: 800,
                            color: TONE_STYLES.emerald.main,
                          }}
                        >
                          67.5%
                        </span>
                      </div>
                      <div
                        style={{
                          height: 16,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${67.5 * beatP}%`,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: TONE_STYLES.emerald.main,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Gopher card */}
              <div style={{ position: "absolute", left: 980, top: 164, width: 640, height: 524 }}>
                <Card
                  padding={30}
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 38,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      GOPHER
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      DeepMind · 2021
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <StatRow
                      label="PARAMETERS"
                      value="280B"
                      p={largerP}
                      tone="rose"
                      sub="4× larger model"
                    />
                    <StatRow
                      label="TRAINING TOKENS"
                      value="300B"
                      p={gopherP}
                      tone="neutral"
                      sub="far fewer tokens"
                    />
                    <div
                      style={{
                        paddingTop: 18,
                        borderTop: `1px solid ${TOKENS.colors.border}`,
                        opacity: beatP,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          marginBottom: 8,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 700,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          MMLU · 5-shot
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 40,
                            fontWeight: 800,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          60.0%
                        </span>
                      </div>
                      <div
                        style={{
                          height: 16,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${60 * beatP}%`,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: "rgba(168, 184, 206, 0.65)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Center VS + win badge */}
              <div
                style={{
                  position: "absolute",
                  left: 844,
                  top: 292,
                  width: 72,
                  height: 72,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `2px solid ${TOKENS.colors.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                VS
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 880,
                  top: 392,
                  transform: `translateX(-50%) translateY(${interpolate(beatP, [0, 1], [10, 0])}px)`,
                  opacity: beatP,
                  width: 184,
                  padding: "10px 12px",
                  borderRadius: 18,
                  textAlign: "center",
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.main}`,
                  boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  beats
                </div>
                <div
                  style={{
                    marginTop: 2,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  +7.5 MMLU pts
                </div>
              </div>

              {/* Same compute pill */}
              <div
                style={{
                  position: "absolute",
                  top: 724,
                  left: 0,
                  width: CANVAS_W,
                  display: "flex",
                  justifyContent: "center",
                  opacity: sameComputeP,
                  transform: `translateY(${interpolate(sameComputeP, [0, 1], [10, 0])}px)`,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 26px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  <Check size={19} strokeWidth={3} />
                  same compute budget · smaller model wins
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== Beat 2: Beyond Chinchilla, inference cost, prediction ===================== */}
      <SceneBeat window={windowTwo}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* Act 1: Tokens per parameter */}
          {act1Fade < 1 ? (
            <div style={{ position: "absolute", inset: 0, opacity: 1 - act1Fade }}>
              <div
                style={{
                  position: "absolute",
                  top: 36,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  BEYOND CHINCHILLA
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 40,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Tokens per parameter: the recipe moved
                </div>
              </div>

              <div style={{ position: "absolute", left: 60, top: 136, width: 1640, height: 364 }}>
                <Card padding={24} style={{ height: "100%", boxSizing: "border-box" }}>
                  <div style={{ position: "relative", width: "100%", height: "100%" }}>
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
                          fontSize: 16,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        TOKENS PER PARAMETER · LOG SCALE
                      </span>
                      <span
                        style={{
                          padding: "4px 14px",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.amber.bg,
                          border: `1px solid ${TONE_STYLES.amber.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: TONE_STYLES.amber.main,
                          opacity: deliberateP,
                        }}
                      >
                        deliberately far beyond
                      </span>
                    </div>

                    <svg
                      width={1592}
                      height={316}
                      viewBox="0 0 1592 316"
                      style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
                    >
                      <line
                        x1={70}
                        y1={238}
                        x2={1520}
                        y2={238}
                        stroke={TOKENS.colors.borderStrong}
                        strokeWidth={2}
                      />
                      {[1, 10, 100, 1000, 10000].map((tick) => (
                        <g key={tick}>
                          <line
                            x1={scaleX(tick)}
                            y1={228}
                            x2={scaleX(tick)}
                            y2={248}
                            stroke={TOKENS.colors.borderStrong}
                            strokeWidth={2}
                          />
                          <text
                            x={scaleX(tick)}
                            y={270}
                            textAnchor="middle"
                            fill={TOKENS.colors.textMuted}
                            fontFamily={TOKENS.fonts.mono}
                            fontSize={15}
                            fontWeight={700}
                          >
                            {tick.toLocaleString("en-US")}
                          </text>
                        </g>
                      ))}
                      {/* compute-optimal zone */}
                      <rect
                        x={scaleX(12)}
                        y={222}
                        width={scaleX(30) - scaleX(12)}
                        height={16}
                        rx={8}
                        fill={TONE_STYLES.emerald.bg}
                        stroke={TONE_STYLES.emerald.border}
                        strokeWidth={1.5}
                        opacity={ch20P}
                      />
                      <text
                        x={(scaleX(12) + scaleX(30)) / 2}
                        y={294}
                        textAnchor="middle"
                        fill={TONE_STYLES.emerald.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={14}
                        fontWeight={700}
                        opacity={ch20P}
                      >
                        compute-optimal ≈ 20
                      </text>
                      {/* markers */}
                      {markers.map((m) => (
                        <g key={m.label} opacity={Math.max(0, Math.min(1, m.p))}>
                          <line
                            x1={m.x}
                            y1={m.top + 56}
                            x2={m.x}
                            y2={238}
                            stroke={TONE_STYLES[m.tone].main}
                            strokeWidth={2}
                            strokeDasharray="5 5"
                          />
                          <circle cx={m.x} cy={238} r={9} fill={TONE_STYLES[m.tone].main} />
                          <circle cx={m.x} cy={238} r={17} fill={TONE_STYLES[m.tone].glow} />
                        </g>
                      ))}
                    </svg>

                    {/* marker labels */}
                    {markers.map((m) => (
                      <div
                        key={`label-${m.label}`}
                        style={{
                          position: "absolute",
                          left: m.left,
                          top: m.top,
                          width: m.w,
                          height: 56,
                          boxSizing: "border-box",
                          padding: "6px 14px",
                          borderRadius: 14,
                          backgroundColor: "rgba(19, 27, 46, 0.94)",
                          border: `1.5px solid ${TONE_STYLES[m.tone].border}`,
                          opacity: m.p,
                          transform: `translateY(${interpolate(m.p, [0, 1], [8, 0])}px)`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 800,
                            letterSpacing: "0.05em",
                            color: TONE_STYLES[m.tone].main,
                          }}
                        >
                          {m.label}
                        </div>
                        <div
                          style={{
                            marginTop: 1,
                            fontSize: 18,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              {/* Three comparison cards */}
              <div style={{ position: "absolute", left: 60, top: 522, width: 1640 }}>
                <div style={{ display: "flex", gap: 30 }}>
                  <RatioCard
                    p={ch20P}
                    tone="emerald"
                    name="CHINCHILLA"
                    org="DeepMind · 70B"
                    ratio="≈20"
                    facts={["70B params", "1.4T tokens"]}
                    footer="compute-optimal ratio"
                    stamp={null}
                  />
                  <RatioCard
                    p={l405P}
                    tone="cyan"
                    name="LLAMA 3 · 405B"
                    org="Meta · flagship"
                    ratio="≈38"
                    facts={["405B params", "15.6T tokens"]}
                    footer="deliberately over-trained"
                    stamp={wastefulP > 0.05 ? "looks wasteful?" : null}
                  />
                  <RatioCard
                    p={l8P}
                    tone="amber"
                    name="LLAMA 3 · 8B"
                    org="Meta · small model"
                    ratio="≈1,875"
                    facts={["8B params", "~15T tokens"]}
                    footer="long-trained · small to serve"
                    stamp={null}
                  />
                </div>
              </div>
            </div>
          ) : null}

          {/* Act 2: Training vs inference cost */}
          {frame >= butCue && frame < scalingLawCue + 12 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: act2In * (1 - act2Out),
                transform: `translateY(${interpolate(act2Out, [0, 1], [0, -12])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 44,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  THE INFERENCE LENS
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 40,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Why train smaller models for longer?
                </div>
              </div>

              <div style={{ position: "absolute", left: 90, top: 150, width: 740, height: 440 }}>
                <Card
                  tone="cyan"
                  glow
                  padding={28}
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    opacity: trainingP,
                    transform: `translateY(${interpolate(trainingP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    TRAINING · PAID ONCE
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      display: "flex",
                      alignItems: "baseline",
                      gap: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 86,
                        fontWeight: 800,
                        lineHeight: 1,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      1×
                    </span>
                    <span style={{ fontSize: 24, color: TOKENS.colors.textSecondary }}>
                      one-off cost
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 30,
                      height: 30,
                      borderRadius: 12,
                      backgroundColor: "rgba(255,255,255,0.08)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      padding: 4,
                      boxSizing: "border-box",
                    }}
                  >
                    <div
                      style={{
                        width: `${72 * trainingP}%`,
                        height: "100%",
                        borderRadius: 8,
                        backgroundColor: TONE_STYLES.cyan.main,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    one training run · weeks to months · thousands of GPUs
                  </div>
                  <div style={{ marginTop: 30, display: "flex", gap: 12 }}>
                    {["paid before launch", "does not grow with users"].map((chip) => (
                      <span
                        key={chip}
                        style={{
                          padding: "8px 16px",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.cyan.bg,
                          border: `1px solid ${TONE_STYLES.cyan.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </Card>
              </div>

              <div style={{ position: "absolute", left: 930, top: 150, width: 740, height: 440 }}>
                <Card
                  tone="amber"
                  glow
                  padding={28}
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    opacity: inferenceP,
                    transform: `translateY(${interpolate(inferenceP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    INFERENCE · PAID BILLIONS OF TIMES
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      display: "flex",
                      alignItems: "baseline",
                      gap: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 76,
                        fontWeight: 800,
                        lineHeight: 1,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      × billions
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 20,
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                      overflow: "hidden",
                    }}
                  >
                    {[0, 1, 2].map((row) => (
                      <div
                        key={row}
                        style={{
                          display: "flex",
                          gap: 8,
                          transform: `translateX(${flowShift - row * 18}px)`,
                        }}
                      >
                        {Array.from({ length: 14 }).map((_, i) => (
                          <span
                            key={i}
                            style={{
                              flexShrink: 0,
                              width: 44,
                              height: 22,
                              borderRadius: 7,
                              backgroundColor:
                                (i + row) % 3 === 0
                                  ? TONE_STYLES.amber.bg
                                  : "rgba(255,255,255,0.07)",
                              border: `1px solid ${
                                (i + row) % 3 === 0
                                  ? TONE_STYLES.amber.border
                                  : TOKENS.colors.border
                              }`,
                            }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    <span>every request · every day</span>
                    <span style={{ color: TONE_STYLES.amber.main, fontSize: 22 }}>
                      traffic × {Math.round(1 + billionsP * 999)}B
                    </span>
                  </div>
                </Card>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 616,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                  opacity: trainingP,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 31,
                    fontWeight: 700,
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  Training is paid once.
                </span>{" "}
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 31,
                    fontWeight: 700,
                    color: TONE_STYLES.amber.main,
                  }}
                >
                  Inference is paid billions of times.
                </span>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 180,
                  top: 686,
                  width: 1400,
                  opacity: smallerP,
                  transform: `translateY(${interpolate(smallerP, [0, 1], [14, 0])}px)`,
                }}
              >
                <Card
                  tone="emerald"
                  glow
                  padding={0}
                  style={{
                    height: 96,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 29,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    A smaller, longer-trained model is often{" "}
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.handwritten,
                        fontSize: 42,
                        color: TONE_STYLES.emerald.main,
                        display: "inline-block",
                        transform: `scale(${interpolate(cheaperP, [0, 1], [1, 1.1])})`,
                      }}
                    >
                      cheaper to serve.
                    </span>
                  </div>
                </Card>
              </div>
            </div>
          ) : null}

          {/* Act 3: Predict before renting the cluster */}
          {frame >= scalingLawCue ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: act3In,
                transform: `translateY(${interpolate(act3In, [0, 1], [14, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 62,
                  left: 0,
                  width: CANVAS_W,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  SCALING LAWS · PLAN AHEAD
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 38,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Predict the loss before renting the cluster
                </div>
              </div>

              <div style={{ position: "absolute", left: 80, top: 164, width: 820, height: 620 }}>
                <Card padding={26} style={{ height: "100%", boxSizing: "border-box" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      LOSS VS SCALE · EXTRAPOLATE THE CURVE
                    </span>
                    <span
                      style={{
                        padding: "4px 12px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TONE_STYLES.emerald.main,
                        opacity: predictedP,
                      }}
                    >
                      before the run
                    </span>
                  </div>
                  <svg width={768} height={356} viewBox="0 0 768 356" style={{ marginTop: 14 }}>
                    {[70, 140, 210, 280].map((y) => (
                      <line
                        key={y}
                        x1={44}
                        y1={y}
                        x2={728}
                        y2={y}
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth={1.5}
                      />
                    ))}
                    {[200, 380, 560].map((x) => (
                      <line
                        key={x}
                        x1={x}
                        y1={24}
                        x2={x}
                        y2={302}
                        stroke="rgba(255,255,255,0.07)"
                        strokeWidth={1.5}
                      />
                    ))}
                    <line x1={44} y1={24} x2={44} y2={302} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                    <line x1={44} y1={302} x2={728} y2={302} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                    <text x={22} y={165} textAnchor="middle" transform="rotate(-90 22 165)" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700} letterSpacing="0.1em">
                      LOSS
                    </text>
                    <text x={386} y={338} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700} letterSpacing="0.1em">
                      TRAINING SCALE → (LOG)
                    </text>
                    <SvgPathDraw
                      d="M 70 86 C 190 118, 290 172, 390 216"
                      progress={observedP}
                      tone="cyan"
                      strokeWidth={5}
                    />
                    <path
                      d="M 390 216 C 480 252, 590 296, 690 322"
                      fill="none"
                      stroke={TONE_STYLES.emerald.main}
                      strokeWidth={4}
                      strokeDasharray="12 10"
                      strokeLinecap="round"
                      opacity={predictedP}
                    />
                    <g opacity={observedP}>
                      <circle cx={390} cy={216} r={11} fill={TONE_STYLES.cyan.main} />
                      <circle cx={390} cy={216} r={22} fill={TONE_STYLES.cyan.bg} />
                    </g>
                    <g opacity={predictedP}>
                      <circle cx={690} cy={322} r={11} fill={TONE_STYLES.emerald.main} />
                      <circle cx={690} cy={322} r={24} fill={TONE_STYLES.emerald.glow} />
                    </g>
                  </svg>
                  <div
                    style={{
                      marginTop: 22,
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "16px 20px",
                      borderRadius: 16,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TOKENS.colors.border}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      measured small runs
                    </span>
                    <span style={{ fontSize: 24, color: TOKENS.colors.textMuted }}>→</span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: TONE_STYLES.emerald.main,
                        opacity: predictedP,
                      }}
                    >
                      predicted loss of the next run
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 16,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 34,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                      opacity: clusterP,
                    }}
                  >
                    know the loss before renting the cluster
                  </div>
                </Card>
              </div>

              <div style={{ position: "absolute", left: 940, top: 164, width: 740, height: 620 }}>
                <Card
                  tone="cyan"
                  padding={26}
                  style={{
                    height: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    DECIDE BEFORE YOU TRAIN
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    More data or more parameters?
                  </div>
                  <div style={{ marginTop: 8, fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    Compare the predicted loss per dollar before committing a run.
                  </div>

                  <div
                    style={{
                      marginTop: 24,
                      display: "flex",
                      flexDirection: "column",
                      gap: 18,
                      opacity: decideP,
                      transform: `translateY(${interpolate(decideP, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <OptionRow
                      title="MORE DATA"
                      detail="scale D · feed more tokens"
                      tone="amber"
                      active={dataActive}
                    />
                    <OptionRow
                      title="MORE PARAMETERS"
                      detail="scale N · grow the model"
                      tone="cyan"
                      active={paramsActive}
                    />
                  </div>

                  <div
                    style={{
                      marginTop: "auto",
                      padding: "16px 20px",
                      borderRadius: 16,
                      backgroundColor: "rgba(28, 40, 66, 0.9)",
                      border: `1.5px solid ${
                        betterBuyP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.border
                      }`,
                      boxShadow:
                        betterBuyP > 0.05 ? `0 0 24px ${TONE_STYLES.emerald.glow}` : undefined,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 24,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      opacity: decideP,
                    }}
                  >
                    <span>Compare predicted loss → pick the</span>
                    <span style={{ color: TONE_STYLES.emerald.main }}>better buy</span>
                  </div>
                </Card>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};

const GrowBar: React.FC<{
  label: string;
  detail: string;
  tone: "cyan" | "amber";
  progress: number;
}> = ({ label, detail, tone, progress }) => {
  const t = TONE_STYLES[tone];
  return (
    <div style={{ flex: 1 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 10,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: t.main,
          }}
        >
          {label}
        </span>
        <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>{detail}</span>
      </div>
      <div
        style={{
          height: 34,
          borderRadius: 14,
          backgroundColor: "rgba(255,255,255,0.07)",
          border: `1px solid ${TOKENS.colors.border}`,
          padding: 4,
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: `${20 + progress * 66}%`,
            height: "100%",
            borderRadius: 10,
            backgroundColor: t.main,
            boxShadow: `0 0 18px ${t.glow}`,
          }}
        />
      </div>
    </div>
  );
};

const StatRow: React.FC<{
  label: string;
  value: string;
  p: number;
  tone: "emerald" | "cyan" | "rose" | "neutral";
  sub: string;
}> = ({ label, value, p, tone, sub }) => {
  const t = TONE_STYLES[tone];
  return (
    <div style={{ opacity: p }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 8,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: TOKENS.colors.textSecondary,
          }}
        >
          {label}
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 600,
            color: TOKENS.colors.textMuted,
          }}
        >
          {sub}
        </span>
      </div>
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 54,
          fontWeight: 800,
          lineHeight: 1,
          color: tone === "neutral" ? TOKENS.colors.textPrimary : t.main,
          transform: `translateY(${interpolate(p, [0, 1], [8, 0])}px)`,
        }}
      >
        {value}
      </div>
    </div>
  );
};

const RatioCard: React.FC<{
  p: number;
  tone: "emerald" | "cyan" | "amber";
  name: string;
  org: string;
  ratio: string;
  facts: [string, string];
  footer: string;
  stamp: string | null;
}> = ({ p, tone, name, org, ratio, facts, footer, stamp }) => {
  const t = TONE_STYLES[tone];
  return (
    <div style={{ flex: 1, height: 288 }}>
      <Card
        tone={tone}
        padding={24}
        style={{
          height: "100%",
          boxSizing: "border-box",
          opacity: p,
          transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 26,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
            }}
          >
            {name}
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              color: TOKENS.colors.textMuted,
            }}
          >
            {org}
          </span>
        </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 10 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 46,
              fontWeight: 800,
              lineHeight: 1,
              color: t.main,
            }}
          >
            {ratio}
          </span>
          <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
            tokens / param
          </span>
        </div>
        <div style={{ marginTop: 18, display: "flex", gap: 10, flexWrap: "wrap" }}>
          {facts.map((fact) => (
            <span
              key={fact}
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${TOKENS.colors.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              {fact}
            </span>
          ))}
        </div>
        <div
          style={{
            marginTop: 20,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: t.main,
            }}
          >
            {footer}
          </span>
          {stamp ? (
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 24,
                fontWeight: 700,
                color: TONE_STYLES.rose.main,
                transform: "rotate(-3deg)",
              }}
            >
              {stamp}
            </span>
          ) : null}
        </div>
      </Card>
    </div>
  );
};

const OptionRow: React.FC<{
  title: string;
  detail: string;
  tone: "amber" | "cyan";
  active: number;
}> = ({ title, detail, tone, active }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        padding: "18px 20px",
        borderRadius: 18,
        backgroundColor: active > 0.05 ? t.bg : TOKENS.colors.surfaceMuted,
        border: `2px solid ${active > 0.05 ? t.main : t.border}`,
        boxShadow: active > 0.05 ? `0 0 24px ${t.glow}` : undefined,
        transform: `scale(${1 + active * 0.02})`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: t.main,
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 4, fontSize: 17, color: TOKENS.colors.textSecondary }}>
          {detail}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 44 }}>
        {[16, 26, 38].map((h, i) => (
          <span
            key={i}
            style={{
              width: 12,
              height: h,
              borderRadius: 4,
              backgroundColor: t.main,
              opacity: 0.45 + active * 0.55,
            }}
          />
        ))}
      </div>
    </div>
  );
};
