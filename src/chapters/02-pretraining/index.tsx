import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { Latex } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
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

/* ------------------------------------------------------------------ */
/* Paragraph 2 data                                                    */
/* ------------------------------------------------------------------ */

const CHIPS = [
  { label: "Pre", width: 104 },
  { label: "training", width: 164 },
  { label: " is", width: 96 },
  { label: " fun", width: 104 },
];

const CHIP_STARTS: number[] = [];
{
  let cursor = 0;
  for (const chip of CHIPS) {
    CHIP_STARTS.push(cursor);
    cursor += chip.width + 12;
  }
}
const CHIPS_TOTAL = CHIP_STARTS[CHIP_STARTS.length - 1] + CHIPS[CHIPS.length - 1].width;
const CHIP_CENTERS = CHIPS.map((chip, idx) => 330 + CHIP_STARTS[idx] + chip.width / 2);
const FUN_CENTER = CHIP_CENTERS[3];
const FUN_RIGHT = 330 + CHIPS_TOTAL;

const CANDIDATES = [
  { token: "fun", p: 0.62 },
  { token: "game", p: 0.14 },
  { token: "test", p: 0.09 },
  { token: "day", p: 0.06 },
  { token: "cat", p: 0.04 },
];

/* ------------------------------------------------------------------ */
/* Paragraph 3 data                                                    */
/* ------------------------------------------------------------------ */

const LAYERS = [1, 2, 3, 4, 5];
const SLIDER_BASES = [
  [0.32, 0.64, 0.48, 0.74],
  [0.58, 0.28, 0.7, 0.4],
  [0.44, 0.72, 0.34, 0.6],
  [0.66, 0.42, 0.56, 0.26],
  [0.38, 0.58, 0.76, 0.46],
];

/**
 * Chapter 02 — Pretraining.
 *
 * Paragraph 2: raw text → subword tokens → vectors → attention → probability bars.
 * Paragraph 3: cross-entropy loss → backpropagation → optimizer updates → trillions of tokens.
 */
export const PretrainingChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p2 = clips[0];
  const p3 = clips[1];
  const beat2 = clipRange(p2, chapter.startFrame, 0, 1120);
  const beat3 = clipRange(p3, chapter.startFrame, 1120, 1000);

  // Paragraph 2 cues
  const rawCue = cueFrame(p2, "raw", 40, chapter.startFrame);
  const vocabularyCue = cueFrame(p2, "vocabulary", 260, chapter.startFrame);
  const attentionCue = cueFrame(p2, "attention", 330, chapter.startFrame);
  const scoresCue = cueFrame(p2, "scores", 700, chapter.startFrame);
  const autocompleteCue = cueFrame(p2, "autocomplete", 646, chapter.startFrame);
  const randomCue = cueFrame(p2, "random", 767, chapter.startFrame);
  const targetCue = cueFrame(p2, "target", 880, chapter.startFrame);
  const scalesCue = cueFrame(p2, "scales", 998, chapter.startFrame);

  // Paragraph 3 cues
  const truthCue = cueFrame(p3, "truth", 60, chapter.startFrame);
  const entropyCue = cueFrame(p3, "entropy", 133, chapter.startFrame);
  const gapCue = cueFrame(p3, "gap", 159, chapter.startFrame);
  const singleCue = cueFrame(p3, "single", 179, chapter.startFrame);
  const confidentCue = cueFrame(p3, "confident", 266, chapter.startFrame);
  const wrongCue = cueFrame(p3, "wrong", 290, chapter.startFrame);
  const backwardCue = cueFrame(p3, "backward", 356, chapter.startFrame);
  const errorCue = cueFrame(p3, "error", 340, chapter.startFrame);
  const gradientCue = cueFrame(p3, "gradient", 502, chapter.startFrame);
  const optimizerCue = cueFrame(p3, "optimizer", 610, chapter.startFrame);
  const batchCue = cueFrame(p3, "batch", 860, chapter.startFrame);
  const trillionsCue = cueFrame(p3, "trillions", 879, chapter.startFrame);

  const window2 = sceneWindow(frame, beat2.start, beat2.end, {
    fadeInFrames: 10,
    fadeOutFrames: 10,
  });
  const window3 = sceneWindow(frame, beat3.start - 10, beat3.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  /* ------------------------- P2 motion values ------------------------ */
  const rawSpring = springAt(frame, fps, rawCue, { damping: 17, stiffness: 150 });
  const attnSpring = springAt(frame, fps, attentionCue, {
    damping: 19,
    stiffness: 130,
  });
  const scoresSpring = springAt(frame, fps, scoresCue, {
    damping: 18,
    stiffness: 140,
  });
  const targetSpring = springAt(frame, fps, targetCue, {
    damping: 15,
    stiffness: 170,
  });
  const wrapperX = -10 + 300 * (1 - clamp01(attnSpring));
  const combTop = interpolate(clamp01(rawSpring), [0, 1], [164, 206]);
  const markerChipScale = 1 + 0.04 * clamp01(rawSpring);
  const vocabSpring = clamp01(
    springAt(frame, fps, vocabularyCue, { damping: 16, stiffness: 160 })
  );
  const autoSpring = clamp01(
    springAt(frame, fps, autocompleteCue, { damping: 16, stiffness: 155 })
  );
  const randomSpring = clamp01(
    springAt(frame, fps, randomCue, { damping: 16, stiffness: 155 })
  );
  const scalesSpring = clamp01(
    springAt(frame, fps, scalesCue, { damping: 16, stiffness: 150 })
  );
  const combScanT = ((frame % 110) / 110 + 1) % 1;
  const scanChip = Math.floor(Math.max(0, frame + 6) / 22) % CHIPS.length;
  const chartBreath = 0.5 + 0.5 * Math.sin(frame * 0.08);

  /* ------------------------- P3 motion values ------------------------ */
  const truthSpring = springAt(frame, fps, truthCue, {
    damping: 15,
    stiffness: 175,
  });
  const entropySpring = clamp01(
    springAt(frame, fps, entropyCue, { damping: 16, stiffness: 155 })
  );
  const gapSpring = clamp01(springAt(frame, fps, gapCue, { damping: 16, stiffness: 160 }));
  const singleSpring = clamp01(
    springAt(frame, fps, singleCue, { damping: 15, stiffness: 170 })
  );
  const confidentSpring = clamp01(
    springAt(frame, fps, confidentCue, { damping: 16, stiffness: 160 })
  );
  const gradientSpring = clamp01(
    springAt(frame, fps, gradientCue, { damping: 16, stiffness: 150 })
  );
  const optSpring = springAt(frame, fps, optimizerCue, {
    damping: 17,
    stiffness: 130,
  });
  const optProgress = progressBetween(frame, optimizerCue, optimizerCue + 100);
  const billSpring = clamp01(
    springAt(frame, fps, trillionsCue, { damping: 17, stiffness: 145 })
  );
  const batchProgress = progressBetween(frame, batchCue, batchCue + 150);
  const bpProgress = progressBetween(frame, backwardCue, backwardCue + 94);
  const socketPulse = 0.5 + 0.5 * Math.sin(frame * 0.12);
  const liveLossBreath = 0.5 + 0.5 * Math.sin(frame * 0.08);
  const errorPulse =
    frame >= errorCue
      ? interpolate(frame, [errorCue, errorCue + 6, errorCue + 28], [0, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  const pBlue = interpolate(optProgress, [0, 1], [0.02, 0.29]);
  const pDark = interpolate(optProgress, [0, 1], [0.62, 0.42]);
  const lossValue =
    interpolate(optProgress, [0, 1], [3.91, 1.24]) - batchProgress * 0.53;
  const curveProgress =
    0.25 + 0.17 * clamp01(optSpring) + 0.58 * batchProgress;

  const tokenLeft = 470 + (408 - 470) * clamp01(truthSpring);
  const tokenTop = 206 + (110 - 206) * clamp01(truthSpring);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* ==================== Paragraph 2 SFX ==================== */}
      <Sfx name="slide" from={rawCue} volume={0.24} durationInFrames={26} />
      <Sfx name="data-blip" from={attentionCue} volume={0.28} />
      <Sfx name="pop-in" from={scoresCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={targetCue} volume={0.3} />

      {/* ==================== Paragraph 3 SFX ==================== */}
      <Sfx name="click-subtle" from={truthCue} volume={0.3} />
      <Sfx name="slide" from={errorCue} volume={0.24} durationInFrames={28} />
      <Sfx name="scale-down" from={optimizerCue} volume={0.26} />
      <Sfx name="data-blip" from={batchCue} volume={0.28} />

      {/* ==================== PARAGRAPH 2: TOKENS → PROBABILITIES ==================== */}
      <SceneBeat window={window2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Shifting text → tokens → vectors group */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateX(${wrapperX}px)`,
            }}
          >
            {/* RAW TEXT label + card */}
            <div
              style={{
                position: "absolute",
                left: 30,
                top: 310,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              RAW TEXT
            </div>
            <div
              style={{
                position: "absolute",
                left: 30,
                top: 342,
                width: 220,
                height: 180,
                borderRadius: 18,
                backgroundColor: "rgba(28, 40, 66, 0.9)",
                border: "1.5px solid rgba(56, 189, 248, 0.32)",
                boxShadow: "0 14px 32px rgba(0, 0, 0, 0.28)",
                padding: "22px 20px",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 700,
                lineHeight: 1.55,
                color: C.textPrimary,
              }}
            >
              <div>Pretraining</div>
              <div>is fun</div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                raw corpus text
              </div>
            </div>

            {/* Dashed raw → tokens connector */}
            <svg
              width={84}
              height={60}
              viewBox="0 0 84 60"
              style={{ position: "absolute", left: 254, top: 402, overflow: "visible" }}
            >
              <line
                x1={2}
                y1={30}
                x2={80}
                y2={30}
                stroke="rgba(56, 189, 248, 0.55)"
                strokeWidth={2.5}
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              <circle cx={80} cy={30} r={5} fill={C.accent} />
            </svg>

            {/* TOKENS label + comb */}
            <div
              style={{
                position: "absolute",
                left: 330,
                top: 128,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              TOKENS + VECTORS
            </div>
            <svg
              width={CHIPS_TOTAL}
              height={46}
              viewBox={`0 0 ${CHIPS_TOTAL} 46`}
              style={{
                position: "absolute",
                left: 330,
                top: combTop,
                overflow: "visible",
                filter: `drop-shadow(0 0 10px ${TONE_STYLES.cyan.glow})`,
              }}
            >
              <rect
                x={0}
                y={0}
                width={CHIPS_TOTAL}
                height={12}
                rx={6}
                fill={TONE_STYLES.cyan.main}
              />
              {[0, 110, 286, 394, CHIPS_TOTAL - 6].map((x) => (
                <rect
                  key={x}
                  x={x}
                  y={10}
                  width={6}
                  height={30}
                  rx={3}
                  fill="rgba(56, 189, 248, 0.85)"
                />
              ))}
            </svg>

            {/* Vocabulary pill on `vocabulary` */}
            {frame >= vocabularyCue - 2 ? (
              <div
                style={{
                  position: "absolute",
                  left: 612,
                  top: 120,
                  padding: "7px 15px",
                  borderRadius: 999,
                  backgroundColor: "rgba(56, 189, 248, 0.12)",
                  border: "1px solid rgba(56, 189, 248, 0.45)",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: TONE_STYLES.cyan.main,
                  whiteSpace: "nowrap",
                  ...reveal(vocabSpring, 10, 0.88),
                }}
              >
                shared subword vocabulary
              </div>
            ) : null}

            {/* Tokenizer scan beam sweeping the chips */}
            <div
              style={{
                position: "absolute",
                left: 330 + combScanT * CHIPS_TOTAL - 2,
                top: 246,
                width: 4,
                height: 104,
                borderRadius: 2,
                background:
                  "linear-gradient(180deg, rgba(56,189,248,0), rgba(56,189,248,0.75), rgba(56,189,248,0))",
                boxShadow: `0 0 14px ${TONE_STYLES.cyan.glow}`,
                opacity: 0.75,
                pointerEvents: "none",
              }}
            />

            {/* Token chips + vector columns */}
            {CHIPS.map((chip, idx) => {
              const left = 330 + CHIP_STARTS[idx];
              const vecLeft = CHIP_CENTERS[idx] - 28;
              const isScanning = idx === scanChip;
              return (
                <React.Fragment key={chip.label}>
                  <div
                    style={{
                      position: "absolute",
                      left,
                      top: 270,
                      width: chip.width,
                      height: 60,
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 26,
                      fontWeight: 800,
                      color: C.textPrimary,
                      backgroundColor:
                        idx === CHIPS.length - 1
                          ? "rgba(56, 189, 248, 0.2)"
                          : isScanning
                          ? "rgba(56, 189, 248, 0.14)"
                          : "rgba(37, 52, 86, 0.95)",
                      border: `1.5px solid ${
                        idx === CHIPS.length - 1
                          ? "rgba(56, 189, 248, 0.7)"
                          : isScanning
                          ? "rgba(56, 189, 248, 0.65)"
                          : "rgba(255, 255, 255, 0.18)"
                      }`,
                      boxShadow:
                        idx === CHIPS.length - 1
                          ? `0 0 ${18 + 12 * clamp01(rawSpring)}px ${TONE_STYLES.cyan.glow}`
                          : isScanning
                          ? `0 0 18px ${TONE_STYLES.cyan.glow}, 0 10px 24px rgba(0, 0, 0, 0.24)`
                          : "0 10px 24px rgba(0, 0, 0, 0.24)",
                      transform: `scale(${markerChipScale})`,
                      whiteSpace: "pre",
                    }}
                  >
                    {chip.label}
                  </div>

                  {/* Vector column */}
                  <div
                    style={{
                      position: "absolute",
                      left: vecLeft,
                      top: 440,
                      width: 56,
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {[0, 1, 2, 3, 4].map((row) => {
                      const shimmer =
                        0.55 + 0.35 * Math.sin(frame * 0.16 + idx * 1.1 + row * 0.7);
                      return (
                        <div
                          key={row}
                          style={{
                            height: 30,
                            borderRadius: 8,
                            backgroundColor: `rgba(56, 189, 248, ${(
                              0.08 +
                              0.26 * shimmer
                            ).toFixed(3)})`,
                            border: `1px solid rgba(56, 189, 248, ${(
                              0.22 +
                              0.34 * shimmer
                            ).toFixed(3)})`,
                            boxShadow: `0 0 12px rgba(56, 189, 248, ${(
                              0.06 +
                              0.16 * shimmer
                            ).toFixed(3)})`,
                          }}
                        />
                      );
                    })}
                  </div>
                </React.Fragment>
              );
            })}

            {/* Attention threads between earlier chips and the current position */}
            {[0, 1, 2].map((idx) => {
              const fromX = CHIP_CENTERS[idx];
              const start = attentionCue + idx * 5;
              const p = progressBetween(frame, start, start + 20);
              const midY = 366 + (2 - idx) * 10;
              const d = `M ${fromX} 332 C ${fromX} ${midY + 26}, ${FUN_CENTER} ${
                midY + 26
              }, ${FUN_CENTER} 332`;
              return (
                <svg
                  key={idx}
                  width={1760}
                  height={972}
                  viewBox="0 0 1760 972"
                  style={{ position: "absolute", inset: 0, overflow: "visible" }}
                >
                  <SvgPathDraw
                    d={d}
                    progress={p}
                    tone="cyan"
                    strokeWidth={2.5}
                    opacity={0.85}
                  />
                </svg>
              );
            })}
          </div>

          {/* Global feed curves from the current chip to the three transformer layers */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            {[0, 1, 2].map((idx) => {
              const layerY = 305 + idx * 110;
              const start = attentionCue + 12 + idx * 4;
              const p = progressBetween(frame, start, start + 20);
              const startX = FUN_RIGHT + wrapperX + 6;
              const d = `M ${startX} 300 C ${startX + 26} 300, ${850 + wrapperX} ${
                layerY
              }, ${886} ${layerY}`;
              return (
                <SvgPathDraw
                  key={idx}
                  d={d}
                  progress={p}
                  tone={idx === 1 ? "cyan" : "neutral"}
                  strokeWidth={2.5}
                  opacity={0.8}
                />
              );
            })}
          </svg>

          {/* Three stacked transformer layers */}
          {frame >= attentionCue - 2
            ? [0, 1, 2].map((idx) => {
                const p = springAt(frame, fps, attentionCue + idx * 6, {
                  damping: 18,
                  stiffness: 140,
                });
                const activeGlow = frame >= attentionCue + 14 + idx * 8;
                return (
                  <div
                    key={idx}
                    style={{
                      position: "absolute",
                      left: 890,
                      top: 260 + idx * 110,
                      width: 290,
                      height: 90,
                      borderRadius: 18,
                      backgroundColor: "rgba(28, 40, 66, 0.94)",
                      border: `1.5px solid ${
                        activeGlow
                          ? "rgba(56, 189, 248, 0.72)"
                          : "rgba(56, 189, 248, 0.34)"
                      }`,
                      boxShadow: activeGlow
                        ? `0 0 26px ${TONE_STYLES.cyan.glow}, 0 12px 26px rgba(0,0,0,0.3)`
                        : "0 12px 26px rgba(0,0,0,0.3)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 22px",
                      ...reveal(p, 16, 0.95),
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        LAYER {idx + 1}
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 23,
                          fontWeight: 700,
                          color: C.textPrimary,
                        }}
                      >
                        {idx === 1 ? "attention + MLP" : "transformer block"}
                      </div>
                    </div>
                    <svg
                      width={92}
                      height={40}
                      viewBox="0 0 92 40"
                      style={{ overflow: "visible", flexShrink: 0 }}
                    >
                      {[14, 46, 78].map((x, n) => (
                        <React.Fragment key={x}>
                          {n < 2 ? (
                            <line
                              x1={x + 6}
                              y1={20}
                              x2={x + 26}
                              y2={20}
                              stroke="rgba(56, 189, 248, 0.55)"
                              strokeWidth={2}
                            />
                          ) : null}
                          <circle
                            cx={x}
                            cy={20}
                            r={
                              activeGlow
                                ? 7 + 1.6 * Math.abs(Math.sin(frame * 0.1 + idx * 0.9 + n * 0.7))
                                : 7
                            }
                            fill={
                              activeGlow
                                ? C.accent
                                : "rgba(56, 189, 248, 0.45)"
                            }
                          />
                        </React.Fragment>
                      ))}
                    </svg>
                  </div>
                );
              })
            : null}

          {/* Probability chart */}
          {frame >= scoresCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 1220,
                top: 170,
                width: 500,
                height: 520,
                borderRadius: 24,
                backgroundColor: "rgba(28, 40, 66, 0.92)",
                border: "1.5px solid rgba(56, 189, 248, 0.34)",
                boxShadow: `0 0 ${30 * clamp01(scoresSpring) + 7 * chartBreath}px ${
                  TONE_STYLES.cyan.glow
                }, 0 18px 40px rgba(0, 0, 0, 0.32)`,
                padding: "24px 24px 20px",
                ...reveal(clamp01(scoresSpring), 20, 0.96),
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  NEXT-TOKEN PROBABILITIES
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  p(next | context)
                </span>
              </div>

              <div
                style={{
                  position: "relative",
                  marginTop: 26,
                  height: 330,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  gap: 34,
                }}
              >
                {CANDIDATES.map((item, idx) => {
                  const grow = springAt(frame, fps, scoresCue + idx * 5, {
                    damping: 16,
                    stiffness: 150,
                  });
                  const barHeight = 270 * (item.p / CANDIDATES[0].p) * grow;
                  const isTop = idx === 0;
                  return (
                    <div
                      key={item.token}
                      style={{
                        position: "relative",
                        width: 56,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        height: "100%",
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: isTop ? C.accent : TOKENS.colors.textSecondary,
                          opacity: clamp01(grow),
                          marginBottom: 8,
                        }}
                      >
                        {Math.round(item.p * 100)}%
                      </div>
                      <div
                        style={{
                          width: 56,
                          height: barHeight,
                          borderRadius: 12,
                          background: isTop
                            ? `linear-gradient(180deg, #7DD3FC, ${C.accent})`
                            : "rgba(148, 163, 184, 0.42)",
                          boxShadow: isTop
                            ? `0 0 ${18 + 16 * clamp01(targetSpring)}px ${
                                TONE_STYLES.cyan.glow
                              }`
                            : "none",
                          border: isTop
                            ? "1.5px solid rgba(125, 211, 252, 0.8)"
                            : "1px solid rgba(255,255,255,0.1)",
                        }}
                      />
                      <div
                        style={{
                          marginTop: 10,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: isTop ? C.textPrimary : TOKENS.colors.textSecondary,
                          opacity: clamp01(grow),
                        }}
                      >
                        {item.token}
                      </div>

                      {isTop && frame >= targetCue - 2 ? (
                        <>
                          <div
                            style={{
                              position: "absolute",
                              top: 20 - barHeight - 26,
                              left: "50%",
                              width: 78,
                              height: 78,
                              borderRadius: "50%",
                              border: `3px solid ${C.accent}`,
                              boxShadow: `0 0 22px ${TONE_STYLES.cyan.glow}`,
                              transform: `translateX(-50%) scale(${clamp01(
                                targetSpring
                              )})`,
                              opacity: clamp01(targetSpring),
                              pointerEvents: "none",
                            }}
                          />
                          <div
                            style={{
                              position: "absolute",
                              top: -4,
                              left: "50%",
                              transform: `translateX(-50%) translateY(${interpolate(
                                clamp01(targetSpring),
                                [0, 1],
                                [10, 0]
                              )}px)`,
                              opacity: clamp01(targetSpring),
                              padding: "4px 10px",
                              borderRadius: 999,
                              backgroundColor: "rgba(56, 189, 248, 0.18)",
                              border: `1px solid rgba(56, 189, 248, 0.65)`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 13,
                              fontWeight: 700,
                              color: TONE_STYLES.cyan.main,
                              whiteSpace: "nowrap",
                            }}
                          >
                            corpus target
                          </div>
                        </>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 8,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 28,
                  fontWeight: 700,
                  color: frame >= autocompleteCue ? TONE_STYLES.cyan.main : TOKENS.colors.textSecondary,
                  ...reveal(autoSpring, 12, 0.96),
                }}
              >
                a massive autocomplete engine
              </div>
            </div>
          ) : null}

          {/* random → trained contrast note */}
          {frame >= randomCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 1220,
                top: 716,
                width: 500,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                  ...reveal(randomSpring, 12, 0.96),
                }}
              >
                random
              </span>
              <span
                style={{
                  color: TONE_STYLES.cyan.main,
                  fontSize: 24,
                  ...reveal(clamp01(targetSpring), 12, 0.96),
                }}
              >
                →
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: TONE_STYLES.cyan.main,
                  ...reveal(clamp01(targetSpring), 12, 0.96),
                }}
              >
                trained probabilities
              </span>
            </div>
          ) : null}

          {/* Same recipe scales from tiny experiments to frontier systems */}
          {frame >= scalesCue - 2 ? (
            <div style={{ position: "absolute", left: 330, top: 664, width: 860 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.cyan.main,
                  ...reveal(scalesSpring, 10, 0.97),
                }}
              >
                SAME RECIPE · EVERY SCALE
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                {[
                  { label: "tiny experiments", size: 16, pad: "9px 16px" },
                  { label: "research models", size: 19, pad: "11px 22px" },
                  { label: "frontier systems", size: 22, pad: "13px 28px" },
                ].map((step, idx) => {
                  const p = clamp01(
                    springAt(frame, fps, scalesCue + idx * 14, {
                      damping: 16,
                      stiffness: 160,
                    })
                  );
                  return (
                    <React.Fragment key={step.label}>
                      {idx > 0 ? (
                        <span
                          style={{
                            color: TONE_STYLES.cyan.main,
                            fontSize: 22,
                            fontWeight: 800,
                            ...reveal(p, 8, 0.9),
                          }}
                        >
                          →
                        </span>
                      ) : null}
                      <div
                        style={{
                          padding: step.pad,
                          borderRadius: 14,
                          backgroundColor: "rgba(56, 189, 248, 0.1)",
                          border: "1.5px solid rgba(56, 189, 248, 0.42)",
                          boxShadow: `0 0 ${8 + 6 * chartBreath}px ${TONE_STYLES.cyan.glow}`,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: step.size,
                          fontWeight: 700,
                          color: C.textPrimary,
                          whiteSpace: "nowrap",
                          ...reveal(p, 12, 0.94),
                        }}
                      >
                        {step.label}
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ==================== PARAGRAPH 3: TRAINING LOOP ==================== */}
      <SceneBeat window={window3}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Prediction strip */}
          <div
            style={{
              position: "absolute",
              left: 44,
              top: 62,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: TONE_STYLES.cyan.main,
            }}
          >
            NEXT-TOKEN PREDICTION
          </div>
          {["The", "sky", "is"].map((word, idx) => (
            <div
              key={word}
              style={{
                position: "absolute",
                left: 44 + idx * 100,
                top: 110,
                width: 88,
                height: 64,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 700,
                color: C.textPrimary,
                backgroundColor: "rgba(37, 52, 86, 0.95)",
                border: "1.5px solid rgba(255, 255, 255, 0.18)",
              }}
            >
              {word}
            </div>
          ))}
          <svg
            width={60}
            height={40}
            viewBox="0 0 60 40"
            style={{ position: "absolute", left: 338, top: 122, overflow: "visible" }}
          >
            <SvgLink
              x1={4}
              y1={20}
              x2={52}
              y2={20}
              progress={1}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
          </svg>

          {/* Target socket */}
          <div
            style={{
              position: "absolute",
              left: 408,
              top: 110,
              width: 150,
              height: 64,
              borderRadius: 16,
              border: `2px solid ${
                frame >= truthCue
                  ? C.accent
                  : `rgba(56, 189, 248, ${(0.32 + 0.3 * socketPulse).toFixed(3)})`
              }`,
              borderStyle: frame >= truthCue ? "solid" : "dashed",
              backgroundColor:
                frame >= truthCue
                  ? "rgba(56, 189, 248, 0.16)"
                  : "rgba(15, 23, 42, 0.45)",
              boxShadow:
                frame >= truthCue
                  ? `0 0 24px ${TONE_STYLES.cyan.glow}`
                  : `0 0 ${6 + 10 * socketPulse}px rgba(56, 189, 248, 0.16)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textMuted,
            }}
          >
            {frame >= truthCue ? null : "TARGET"}
          </div>

          {/* Cyan target token waiting → snaps into socket */}
          <div
            style={{
              position: "absolute",
              left: tokenLeft,
              top: tokenTop,
              width: 150,
              height: 64,
              borderRadius: 16,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 26,
              fontWeight: 800,
              color: C.textPrimary,
              backgroundColor: "rgba(56, 189, 248, 0.2)",
              border: `2px solid ${C.accent}`,
              boxShadow: `0 0 22px ${TONE_STYLES.cyan.glow}`,
              zIndex: 2,
            }}
          >
            blue
          </div>

          {/* Mini predicted distribution panel */}
          <div
            style={{
              position: "absolute",
              left: 640,
              top: 74,
              width: 340,
              height: 206,
              borderRadius: 20,
              backgroundColor: "rgba(28, 40, 66, 0.92)",
              border: "1.5px solid rgba(255, 255, 255, 0.14)",
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.28)",
              padding: "18px 18px 10px",
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              PREDICTED DISTRIBUTION
            </div>
            {[
              {
                token: "dark",
                p: pDark,
                tone: "rose" as const,
                glow: frame >= errorCue && errorPulse > 0.1,
              },
              { token: "gray", p: 0.16, tone: "neutral" as const, glow: false },
              {
                token: "blue",
                p: pBlue,
                tone: "cyan" as const,
                glow: frame >= truthCue && frame < optimizerCue,
              },
            ].map((row, idx) => {
              const t = TONE_STYLES[row.tone];
              const trackWidth = 186;
              return (
                <div
                  key={row.token}
                  style={{
                    position: "relative",
                    marginTop: idx === 0 ? 16 : 14,
                    height: 40,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      width: 56,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color:
                        row.tone === "rose"
                          ? TONE_STYLES.rose.main
                          : row.tone === "cyan"
                          ? C.textPrimary
                          : TOKENS.colors.textSecondary,
                      textAlign: "right",
                    }}
                  >
                    {row.token}
                  </span>
                  <div
                    style={{
                      position: "relative",
                      width: trackWidth,
                      height: 22,
                      borderRadius: 999,
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      overflow: "hidden",
                      boxShadow: row.glow ? `0 0 16px ${t.glow}` : "none",
                    }}
                  >
                    <div
                      style={{
                        width: Math.max(5, trackWidth * row.p),
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: t.main,
                        boxShadow: row.glow ? `0 0 14px ${t.glow}` : "none",
                      }}
                    />
                  </div>
                  <span
                    style={{
                      width: 44,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: row.tone === "neutral" ? TOKENS.colors.textMuted : t.main,
                      textAlign: "right",
                    }}
                  >
                    {Math.round(row.p * 100)}%
                  </span>
                  {row.token === "blue" && frame >= gapCue - 2 ? (
                    <svg
                      width={trackWidth}
                      height={12}
                      viewBox={`0 0 ${trackWidth} 12`}
                      style={{
                        position: "absolute",
                        left: 66,
                        top: 36,
                        overflow: "visible",
                        opacity: clamp01(gapSpring),
                      }}
                    >
                      <line
                        x1={0}
                        y1={4}
                        x2={trackWidth * pBlue + 3}
                        y2={4}
                        stroke={TONE_STYLES.cyan.main}
                        strokeWidth={2}
                      />
                      <line
                        x1={0}
                        y1={0}
                        x2={0}
                        y2={9}
                        stroke={TONE_STYLES.cyan.main}
                        strokeWidth={2}
                      />
                      <line
                        x1={trackWidth * pBlue + 3}
                        y1={0}
                        x2={trackWidth * pBlue + 3}
                        y2={9}
                        stroke={TONE_STYLES.cyan.main}
                        strokeWidth={2}
                      />
                      <text
                        x={trackWidth * pBlue + 12}
                        y={10}
                        fill={TONE_STYLES.cyan.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={12}
                        fontWeight={700}
                      >
                        gap
                      </text>
                    </svg>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Live loss readout */}
          <div
            style={{
              position: "absolute",
              left: 1360,
              top: 64,
              width: 360,
              height: 156,
              borderRadius: 22,
              backgroundColor: "rgba(28, 40, 66, 0.94)",
              border: `1.5px solid ${
                errorPulse > 0.1
                  ? TONE_STYLES.rose.border
                  : "rgba(56, 189, 248, 0.34)"
              }`,
              boxShadow:
                errorPulse > 0.1
                  ? `0 0 34px ${TONE_STYLES.rose.glow}, 0 16px 34px rgba(0,0,0,0.34)`
                  : `0 0 ${20 + 10 * liveLossBreath}px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.34)`,
              padding: "20px 24px",
              transform: `scale(${1 + 0.035 * errorPulse})`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color:
                  errorPulse > 0.1 ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
              }}
            >
              LIVE LOSS
            </div>
            <div
              style={{
                marginTop: 4,
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  display: "inline-block",
                  fontFamily: TOKENS.fonts.mono,
                  fontVariantNumeric: "tabular-nums",
                  fontSize: 64,
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  opacity: frame >= singleCue - 2 ? clamp01(singleSpring) : 1,
                  transform:
                    frame >= singleCue - 2
                      ? `translateY(${interpolate(clamp01(singleSpring), [0, 1], [12, 0])}px) scale(${interpolate(
                          clamp01(singleSpring),
                          [0, 1],
                          [0.86, 1]
                        )})`
                      : "none",
                  color:
                    frame < singleCue - 2
                      ? TOKENS.colors.textMuted
                      : errorPulse > 0.1
                      ? TONE_STYLES.rose.main
                      : frame >= optimizerCue
                      ? TONE_STYLES.emerald.main
                      : TONE_STYLES.cyan.main,
                }}
              >
                {frame >= singleCue - 2 ? lossValue.toFixed(2) : "—"}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  color: TOKENS.colors.textMuted,
                }}
              >
                step 12,480
              </span>
            </div>
          </div>

          {/* Cross-entropy equation panel */}
          {frame >= entropyCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 44,
                top: 310,
                width: 390,
                height: 270,
                borderRadius: 22,
                backgroundColor: "rgba(28, 40, 66, 0.92)",
                border: `1.5px solid ${
                  frame >= wrongCue ? TONE_STYLES.rose.border : "rgba(56, 189, 248, 0.34)"
                }`,
                boxShadow: `0 0 ${22 + 6 * liveLossBreath}px ${
                  frame >= wrongCue ? TONE_STYLES.rose.glow : TONE_STYLES.cyan.glow
                }, 0 16px 34px rgba(0,0,0,0.3)`,
                padding: "24px 24px 20px",
                ...reveal(entropySpring, 18, 0.96),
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
                CROSS-ENTROPY LOSS
              </div>
              <div style={{ marginTop: 18, paddingLeft: 4 }}>
                <Latex
                  tex={String.raw`L = -\log p(\text{target})`}
                  display
                  size={40}
                  tone="cyan"
                  align="left"
                />
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: "flex",
                  ...reveal(confidentSpring, 10, 0.96),
                }}
              >
                <div
                  style={{
                    padding: "5px 12px",
                    borderRadius: 12,
                    backgroundColor:
                      frame >= wrongCue ? TONE_STYLES.rose.bg : "rgba(56, 189, 248, 0.12)",
                    border: `1px solid ${
                      frame >= wrongCue ? TONE_STYLES.rose.border : "rgba(56, 189, 248, 0.35)"
                    }`,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 25,
                    fontWeight: 700,
                    color: frame >= wrongCue ? TONE_STYLES.rose.main : C.textPrimary,
                  }}
                >
                  confident &amp; wrong = high loss
                </div>
              </div>
            </div>
          ) : null}

          {/* Gradient signal callout on `gradient` */}
          {frame >= gradientCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 1218,
                top: 300,
                width: 470,
                height: 232,
                borderRadius: 22,
                backgroundColor: "rgba(28, 40, 66, 0.92)",
                border: "1.5px solid rgba(56, 189, 248, 0.34)",
                boxShadow: `0 0 ${22 + 8 * liveLossBreath}px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                padding: "22px 24px",
                ...reveal(gradientSpring, 18, 0.96),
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
                GRADIENT SIGNAL
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 36,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  color: C.textPrimary,
                }}
              >
                ∂L / ∂w
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontSize: 20,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                For every weight: how much it contributed to the error, and which way to nudge it.
              </div>
              <div style={{ marginTop: 14 }}>
                <Pill tone="cyan" size="sm">
                  ready for the optimizer
                </Pill>
              </div>
            </div>
          ) : null}

          {/* Weight-layer stack */}
          <div style={{ position: "absolute", left: 486, top: 306, width: 700 }}>
            {/* Backprop arrows (distinct lane above the stack) */}
            {frame >= backwardCue - 2 ? (
              <svg
                width={700}
                height={40}
                viewBox="0 0 700 40"
                style={{ position: "absolute", left: 0, top: -44, overflow: "visible" }}
              >
                {[0, 1, 2, 3].map((gapIdx) => {
                  const centerX = 132 + (3 - gapIdx) * 144;
                  const start = backwardCue + gapIdx * 5;
                  return (
                    <SvgLink
                      key={gapIdx}
                      x1={centerX + 18}
                      y1={20}
                      x2={centerX - 18}
                      y2={20}
                      progress={progressBetween(frame, start, start + 14)}
                      tone="rose"
                      strokeWidth={4}
                      arrow
                    />
                  );
                })}
              </svg>
            ) : null}

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 24,
                height: 300,
              }}
            >
              {LAYERS.map((layerNum, colIdx) => {
                const wavePos = 4 * (1 - bpProgress);
                const waveGlow =
                  frame >= backwardCue && bpProgress > 0 && bpProgress < 1
                    ? Math.max(0, 1 - Math.abs(wavePos - colIdx) * 0.95)
                    : 0;
                const optimized = frame >= optimizerCue;
                const optLocal = springAt(frame, fps, optimizerCue + colIdx * 3, {
                  damping: 16,
                  stiffness: 150,
                });
                return (
                  <div
                    key={layerNum}
                    style={{
                      width: 120,
                      height: 300,
                      borderRadius: 16,
                      backgroundColor: "rgba(28, 40, 66, 0.92)",
                      border: `1.5px solid ${
                        waveGlow > 0.25
                          ? TONE_STYLES.rose.border
                          : optimized
                          ? TONE_STYLES.amber.border
                          : "rgba(56, 189, 248, 0.3)"
                      }`,
                      boxShadow:
                        waveGlow > 0.25
                          ? `0 0 ${24 * waveGlow}px ${TONE_STYLES.rose.glow}, 0 12px 24px rgba(0,0,0,0.28)`
                          : optimized
                          ? `0 0 18px ${TONE_STYLES.amber.glow}, 0 12px 24px rgba(0,0,0,0.28)`
                          : "0 12px 24px rgba(0,0,0,0.28)",
                      padding: "14px 16px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color:
                          waveGlow > 0.25
                            ? TONE_STYLES.rose.main
                            : optimized
                            ? TONE_STYLES.amber.main
                            : TONE_STYLES.cyan.main,
                      }}
                    >
                      L{layerNum}
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        display: "flex",
                        flexDirection: "column",
                        gap: 20,
                      }}
                    >
                      {SLIDER_BASES[colIdx].map((base, rowIdx) => {
                        const delta =
                          (rowIdx % 2 === 0 ? 1 : -1) * 0.14 * clamp01(optLocal);
                        const pct = Math.max(0.08, Math.min(0.92, base + delta));
                        const trackW = 84;
                        return (
                          <div
                            key={rowIdx}
                            style={{
                              position: "relative",
                              height: 22,
                              display: "flex",
                              alignItems: "center",
                            }}
                          >
                            <div
                              style={{
                                width: trackW,
                                height: 6,
                                borderRadius: 999,
                                backgroundColor: "rgba(255, 255, 255, 0.09)",
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                left: pct * trackW - 8,
                                top: 3,
                                width: 16,
                                height: 16,
                                borderRadius: "50%",
                                backgroundColor: optimized
                                  ? TONE_STYLES.amber.main
                                  : TONE_STYLES.cyan.main,
                                border: `2px solid ${C.background}`,
                                boxShadow: optimized
                                  ? `0 0 12px ${TONE_STYLES.amber.glow}`
                                  : `0 0 8px ${TONE_STYLES.cyan.glow}`,
                              }}
                            />
                            <div
                              style={{
                                position: "absolute",
                                left: pct * trackW - 12,
                                top: -16,
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 10,
                                color: TOKENS.colors.textMuted,
                                opacity: 0.85,
                              }}
                            >
                              w
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Optimizer counter pill */}
            {frame >= optimizerCue - 2 ? (
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  justifyContent: "center",
                  ...reveal(
                    springAt(frame, fps, optimizerCue, {
                      damping: 16,
                      stiffness: 155,
                    }),
                    14,
                    0.98
                  ),
                }}
              >
                <Pill tone="amber" size="md">
                  millions → billions of weights
                </Pill>
              </div>
            ) : null}
          </div>

          {/* Loss curve */}
          <div
            style={{
              position: "absolute",
              left: 486,
              top: 692,
              width: 700,
              height: 208,
              borderRadius: 20,
              backgroundColor: "rgba(22, 33, 56, 0.82)",
              border: "1.5px solid rgba(255, 255, 255, 0.12)",
              padding: "10px 14px",
            }}
          >
            <svg
              width={672}
              height={188}
              viewBox="0 0 672 188"
              style={{ overflow: "visible" }}
            >
              {[44, 88, 132].map((y) => (
                <line
                  key={y}
                  x1={54}
                  y1={y}
                  x2={650}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                />
              ))}
              <line
                x1={54}
                y1={22}
                x2={54}
                y2={158}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth={2}
              />
              <line
                x1={54}
                y1={158}
                x2={658}
                y2={158}
                stroke="rgba(255,255,255,0.2)"
                strokeWidth={2}
              />
              <SvgPathDraw
                d="M 54 40 C 114 58, 164 90, 224 102 C 334 120, 474 136, 650 144"
                progress={curveProgress}
                tone={frame >= optimizerCue ? "emerald" : "cyan"}
                strokeWidth={4.5}
              />
              <circle cx={54} cy={40} r={6} fill={C.accent} />
              <circle
                cx={650}
                cy={144}
                r={7}
                fill={C.accentEmerald}
                opacity={curveProgress > 0.96 ? 1 : 0}
              />
              <text
                x={54}
                y={180}
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={14}
                fontWeight={700}
              >
                start
              </text>
              <text
                x={654}
                y={180}
                fill={
                  frame >= batchCue
                    ? TONE_STYLES.emerald.main
                    : TOKENS.colors.textMuted
                }
                fontFamily={TOKENS.fonts.mono}
                fontSize={14}
                fontWeight={700}
                textAnchor="end"
              >
                trillions of tokens
              </text>
              <text
                x={12}
                y={94}
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={13}
                fontWeight={700}
                transform="rotate(-90 12 94)"
                textAnchor="middle"
              >
                LOSS
              </text>
            </svg>
          </div>

          {/* Batch conveyor */}
          {frame >= batchCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 44,
                top: 686,
                width: 390,
                height: 206,
                borderRadius: 20,
                backgroundColor: "rgba(22, 33, 56, 0.82)",
                border: "1.5px solid rgba(255, 255, 255, 0.12)",
                overflow: "hidden",
                padding: "16px 18px",
                ...reveal(
                  springAt(frame, fps, batchCue, { damping: 18, stiffness: 145 }),
                  16,
                  0.97
                ),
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
                FRESH TEXT BATCHES
              </div>
              <div
                style={{
                  position: "relative",
                  marginTop: 24,
                  height: 84,
                  overflow: "hidden",
                }}
              >
                {[0, 1, 2].map((idx) => {
                  const cycle = (((frame - batchCue) / 90 + idx / 3) % 1 + 1) % 1;
                  const left = -70 + cycle * 470;
                  const edgeFade = Math.min(1, Math.sin(Math.max(0, Math.min(1, cycle)) * Math.PI) * 2.4);
                  return (
                    <div
                      key={idx}
                      style={{
                        position: "absolute",
                        left,
                        top: 12,
                        width: 96,
                        height: 56,
                        borderRadius: 12,
                        backgroundColor: "rgba(245, 158, 11, 0.12)",
                        border: "1.5px solid rgba(245, 158, 11, 0.5)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 4,
                        opacity: edgeFade,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        batch
                      </span>
                      <span
                        style={{
                          width: 54,
                          height: 4,
                          borderRadius: 999,
                          backgroundColor: "rgba(245, 158, 11, 0.45)",
                        }}
                      />
                      <span
                        style={{
                          width: 38,
                          height: 4,
                          borderRadius: 999,
                          backgroundColor: "rgba(245, 158, 11, 0.3)",
                        }}
                      />
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
              />
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 26,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                repeat the loop, trillions of times
              </div>
            </div>
          ) : null}

          {/* Compute bill callout */}
          {frame >= trillionsCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 1260,
                top: 686,
                width: 460,
                height: 206,
                borderRadius: 22,
                backgroundColor: "rgba(28, 40, 66, 0.92)",
                border: `1.5px solid rgba(245, 158, 11, ${(0.42 + 0.3 * billSpring).toFixed(3)})`,
                boxShadow: `0 0 ${26 * billSpring + 7 * liveLossBreath}px ${
                  TONE_STYLES.amber.glow
                }, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                padding: "22px 26px",
                ...reveal(billSpring, 18, 0.96),
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                COMPUTE BILL
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 54,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  lineHeight: 1,
                  color: TONE_STYLES.amber.main,
                }}
              >
                $$$
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 22,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Trillions of tokens per run — the compute bill is enormous.
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
