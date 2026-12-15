import React from "react";
import { Check, X } from "lucide-react";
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
import { SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { Latex } from "../../ui/math";
import { Card, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;
const CANVAS_H = 972;

const SENTENCE = ["The", "cat", "sat", "on", "the", "mat"];
const TOKEN_X = SENTENCE.map((_, i) => 370 + i * 204);
const NEXT_PROBS = [
  { target: "cat", pct: 64 },
  { target: "sat", pct: 71 },
  { target: "on", pct: 58 },
  { target: "the", pct: 77 },
  { target: "mat", pct: 62 },
];

const PAIRS = [
  { input: "The cat", output: "sat" },
  { input: "cat sat", output: "on" },
  { input: "sat on", output: "the" },
  { input: "on the", output: "mat" },
];

const EMBED_PATTERN = [30, 48, 22, 56, 38, 62, 28, 50, 18, 44, 58, 34, 26, 52];
const EMBED_PATTERN_2 = [44, 24, 52, 34, 60, 22, 48, 30, 56, 38, 26, 54, 32, 46];
const EMBED_PATTERN_3 = [26, 54, 36, 20, 46, 58, 30, 50, 24, 40, 62, 28, 48, 34];
const EMBED_ROWS = [
  { token: "The", y: 306, heights: EMBED_PATTERN },
  { token: "cat", y: 406, heights: EMBED_PATTERN_2 },
  { token: "sat", y: 506, heights: EMBED_PATTERN_3 },
];

const LOGIT_ROWS = [
  { token: "mat", pct: 62 },
  { token: "floor", pct: 14 },
  { token: "sofa", pct: 9 },
  { token: "sleep", pct: 6 },
];

const SKILLS = [
  { label: "Grammar", center: 640 },
  { label: "Facts", center: 796 },
  { label: "Style", center: 940 },
  { label: "Reasoning", center: 1108 },
];

export const ObjectiveChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const secondClip = clips[1];

  // ---------- Paragraph 2: One sentence, many training examples ----------
  const beatOne = clipRange(firstClip, chapter.startFrame, 0, 747);
  const sequenceCue = cueFrame(firstClip, "sequence", 71, chapter.startFrame);
  const entropyCue = cueFrame(firstClip, "entropy", 417, chapter.startFrame);
  const labelsCue = cueFrame(firstClip, "labels", 611, chapter.startFrame, 0);

  const windowOne = sceneWindow(frame, beatOne.start, beatOne.end, { fadeInFrames: 8 });
  const seqP = springAt(frame, fps, sequenceCue, { damping: 16, stiffness: 140, mass: 0.9 });
  const entropyP = springAt(frame, fps, entropyCue, { damping: 18, stiffness: 145 });
  const labelsP = springAt(frame, fps, labelsCue, { damping: 15, stiffness: 160, mass: 0.8 });
  const labelsFade = progressBetween(frame, labelsCue, labelsCue + 10);

  const sweepU = Math.max(0, frame - sequenceCue - 4) / 42;
  const sweepCycle = sweepU % 10;
  const sweepFloat =
    frame >= sequenceCue ? Math.max(0, Math.min(4, sweepCycle <= 5 ? sweepCycle : 10 - sweepCycle)) : 0;
  const highlightLeft = 272 + 204 * sweepFloat;

  const lossProgress = progressBetween(frame, entropyCue + 10, entropyCue + 90);
  const lossValue = interpolate(lossProgress, [0, 1], [3.42, 1.87]);

  // ---------- Paragraph 3: Inside the Transformer ----------
  const beatTwo = clipRange(secondClip, chapter.startFrame, 747, 915);
  const embeddingsCue = cueFrame(secondClip, "embeddings", 113, chapter.startFrame);
  const attentionCue = cueFrame(secondClip, "attention", 221, chapter.startFrame);
  const logitsCue = cueFrame(secondClip, "logits", 436, chapter.startFrame);
  const backpropCue = cueFrame(secondClip, "Backpropagation", 495, chapter.startFrame);
  const compressionCue = cueFrame(secondClip, "compression", 727, chapter.startFrame);
  const internalizeCue = cueFrame(secondClip, "internalize", 799, chapter.startFrame);

  const windowTwo = sceneWindow(frame, beatTwo.start, beatTwo.end, { keepAtEnd: true });
  const embedP = springAt(frame, fps, embeddingsCue, { damping: 17, stiffness: 140, mass: 0.9 });
  const attentionP = springAt(frame, fps, attentionCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const logitsP = springAt(frame, fps, logitsCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const backpropP = progressBetween(frame, backpropCue, backpropCue + 34);
  const compressionP = springAt(frame, fps, compressionCue, {
    damping: 15,
    stiffness: 150,
    mass: 0.85,
  });
  const pipelineFade = progressBetween(frame, compressionCue, compressionCue + 12);

  const tokenFlow = frame >= embeddingsCue ? ((frame - embeddingsCue) % 64) / 64 : 0;
  const lossTickProgress = progressBetween(frame, backpropCue, backpropCue + 86);
  const lossDisplay = interpolate(lossTickProgress, [0, 1], [3.4, 1.9]);

  const blockLeft = interpolate(embedP, [0, 1], [560, 580]);
  const blockTop = interpolate(embedP, [0, 1], [236, 206]);
  const blockWidth = interpolate(embedP, [0, 1], [640, 460]);
  const blockHeight = interpolate(embedP, [0, 1], [450, 492]);

  const backpropPath =
    "M 1598 544 L 1598 742 Q 1598 778 1562 778 L 846 778 Q 810 778 810 742 L 810 704";

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* Paragraph 2 SFX */}
      <Sfx name="slide" from={sequenceCue} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={entropyCue} volume={0.28} />
      <Sfx name="data-blip" from={labelsCue} volume={0.26} />

      {/* Paragraph 3 SFX */}
      <Sfx name="pop-in" from={embeddingsCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={attentionCue} volume={0.27} />
      <Sfx name="data-blip" from={logitsCue} volume={0.26} />
      <Sfx name="chime-positive" from={compressionCue} durationInFrames={38} volume={0.22} />

      {/* ===================== Beat 1: Objective ===================== */}
      <SceneBeat window={windowOne}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${interpolate(entropyP, [0, 1], [0, -64])}px) scale(${interpolate(
                entropyP,
                [0, 1],
                [1, 0.93]
              )})`,
              transformOrigin: "880px 360px",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                transform: `translateY(${interpolate(labelsP, [0, 1], [0, -230])}px) scale(${interpolate(
                  labelsP,
                  [0, 1],
                  [1, 0.8]
                )})`,
                transformOrigin: "880px 360px",
              }}
            >
              {/* Prediction probability bars */}
              {frame >= sequenceCue ? (
                <div style={{ opacity: 1 - labelsFade }}>
                  {NEXT_PROBS.map((item, i) => {
                    const tokenIdx = i + 1;
                    const barStart = sequenceCue + 20 + i * 38;
                    const barP = progressBetween(frame, barStart, barStart + 26);
                    const tone = TONE_STYLES.cyan;
                    const barHeight = (item.pct / 100) * 112 * barP;
                    return (
                      <React.Fragment key={`${item.target}-bar`}>
                        <div
                          style={{
                            position: "absolute",
                            top: 162,
                            left: TOKEN_X[tokenIdx] - 50,
                            width: 100,
                            textAlign: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: barP > 0.05 ? tone.main : TOKENS.colors.textMuted,
                          }}
                        >
                          {Math.round(item.pct * barP)}%
                        </div>
                        <div
                          style={{
                            position: "absolute",
                            top: 196,
                            left: TOKEN_X[tokenIdx] - 16,
                            width: 32,
                            height: 112,
                            borderRadius: 10,
                            backgroundColor: "rgba(255,255,255,0.06)",
                            border: `1px solid ${TOKENS.colors.border}`,
                            display: "flex",
                            alignItems: "flex-end",
                            padding: 3,
                            boxSizing: "border-box",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: "100%",
                              height: Math.max(0, barHeight),
                              borderRadius: 6,
                              backgroundColor: tone.main,
                              boxShadow: `0 0 14px ${tone.glow}`,
                            }}
                          />
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : null}

              {/* Sliding context window */}
              {frame >= sequenceCue ? (
                <div
                  style={{
                    position: "absolute",
                    top: 352,
                    left: highlightLeft,
                    width: 196,
                    height: 112,
                    borderRadius: 22,
                    border: `2px solid ${TONE_STYLES.cyan.main}`,
                    boxShadow: `0 0 24px ${TONE_STYLES.cyan.glow}`,
                    opacity: seqP * (1 - labelsFade),
                  }}
                />
              ) : null}

              {/* Sentence token chips */}
              {SENTENCE.map((token, i) => {
                const jitterX = [0, -18, 22, -12, 16, 0][i];
                const jitterY = [-10, 12, -6, 10, -12, 0][i];
                const jitterRot = [-3, 2.5, -2, 2, -2.5, 0][i];
                const p = springAt(frame, fps, sequenceCue + i * 3, {
                  damping: 16,
                  stiffness: 145,
                  mass: 0.85,
                });
                const isTarget = i === 5;
                return (
                  <div
                    key={`${token}-${i}`}
                    style={{
                      position: "absolute",
                      left: TOKEN_X[i] - 90,
                      top: 360,
                      width: 180,
                      height: 96,
                      borderRadius: 20,
                      backgroundColor: isTarget
                        ? TONE_STYLES.emerald.bg
                        : TOKENS.colors.surfaceElevated,
                      border: `1.5px solid ${
                        isTarget ? TONE_STYLES.emerald.border : TOKENS.colors.borderStrong
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 34,
                      fontWeight: 800,
                      color: isTarget ? TONE_STYLES.emerald.main : TOKENS.colors.textPrimary,
                      transform: `translate(${interpolate(p, [0, 1], [jitterX, 0])}px, ${interpolate(
                        p,
                        [0, 1],
                        [jitterY, 0]
                      )}px) rotate(${interpolate(p, [0, 1], [jitterRot, 0])}deg)`,
                    }}
                  >
                    {token}
                  </div>
                );
              })}

              {/* Position indices */}
              {SENTENCE.map((_, i) => (
                <div
                  key={`idx-${i}`}
                  style={{
                    position: "absolute",
                    top: 470,
                    left: TOKEN_X[i] - 40,
                    width: 80,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                    opacity: seqP * (1 - labelsFade),
                  }}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          {/* Cross-entropy equation + live loss */}
          {frame >= entropyCue && labelsFade < 1 ? (
            <div
              style={{
                position: "absolute",
                top: 516,
                left: 0,
                width: CANVAS_W,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 12,
                opacity: entropyP * (1 - labelsFade),
                transform: `translateY(${interpolate(entropyP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                CROSS-ENTROPY LOSS
              </div>
              <Latex
                tex={String.raw`L = -\frac{1}{T}\sum_{t=1}^{T}\log\, p(x_t \mid x_{<t})`}
                display
                size={56}
                color={TOKENS.colors.textPrimary}
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  marginTop: 4,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    color: TONE_STYLES.cyan.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                  }}
                >
                  CROSS-ENTROPY
                </span>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  <span>loss</span>
                  <span
                    style={{
                      color: TONE_STYLES.emerald.main,
                      fontVariantNumeric: "tabular-nums",
                      fontSize: 30,
                      fontWeight: 800,
                    }}
                  >
                    {lossValue.toFixed(2)}
                  </span>
                  <span style={{ color: TONE_STYLES.emerald.main }}>↓</span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Stacked input → target pairs + self-supervised label panel */}
          {frame >= labelsCue ? (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 250,
                  left: 270,
                  width: 600,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                {PAIRS.map((pair, idx) => {
                  const rowStart = labelsCue + idx * 8;
                  const p = springAt(frame, fps, rowStart, {
                    damping: 15,
                    stiffness: 170,
                    mass: 0.8,
                  });
                  return (
                    <div
                      key={`${pair.input}-${pair.output}`}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        height: 74,
                        opacity: p,
                        transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)`,
                      }}
                    >
                      <div
                        style={{
                          flex: 1,
                          height: 74,
                          borderRadius: 16,
                          backgroundColor: TOKENS.colors.surface,
                          border: `1.5px solid ${TOKENS.colors.border}`,
                          display: "flex",
                          alignItems: "center",
                          paddingLeft: 22,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 27,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {pair.input}
                      </div>
                      <div
                        style={{
                          width: 40,
                          textAlign: "center",
                          fontSize: 28,
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        →
                      </div>
                      <div
                        style={{
                          width: 168,
                          height: 74,
                          borderRadius: 16,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 27,
                          fontWeight: 800,
                          color: TONE_STYLES.emerald.main,
                        }}
                      >
                        {pair.output}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 252,
                  left: 980,
                  width: 540,
                  opacity: labelsP,
                  transform: `translateY(${interpolate(labelsP, [0, 1], [18, 0])}px)`,
                }}
              >
                <Card tone="emerald" glow padding={30}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    SELF-SUPERVISED SIGNAL
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 20px",
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 34,
                      fontWeight: 800,
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    <Check size={28} strokeWidth={3} />
                    labels = next token
                  </div>
                  <div
                    style={{
                      marginTop: 24,
                      paddingTop: 20,
                      borderTop: `1px solid ${TOKENS.colors.border}`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <span
                        style={{
                          padding: "6px 14px",
                          borderRadius: 999,
                          border: `1.5px dashed ${TONE_STYLES.rose.border}`,
                          backgroundColor: TONE_STYLES.rose.bg,
                          color: TONE_STYLES.rose.main,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 700,
                          textDecoration: "line-through",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <X size={18} />
                        human annotators
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 21,
                        lineHeight: 1.35,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      No hand-written answers — the next token in the text is the label.
                    </div>
                  </div>
                </Card>
              </div>
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== Beat 2: Transformer pipeline ===================== */}
      <SceneBeat window={windowTwo}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* Pipeline stage (fades/shrinks away into the compression view) */}
          {pipelineFade < 1 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: 1 - pipelineFade,
                transform: `scale(${interpolate(pipelineFade, [0, 1], [1, 0.96])})`,
                transformOrigin: "880px 450px",
              }}
            >
              <svg
                width={CANVAS_W}
                height={CANVAS_H}
                viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
                style={{ position: "absolute", inset: 0, overflow: "visible" }}
              >
                {/* tokens → embeddings → blocks */}
                <SvgLink
                  x1={236}
                  y1={440}
                  x2={290}
                  y2={440}
                  progress={embedP}
                  tone="cyan"
                  strokeWidth={3}
                  arrow
                />
                <SvgLink
                  x1={504}
                  y1={440}
                  x2={566}
                  y2={440}
                  progress={embedP}
                  tone="cyan"
                  strokeWidth={3}
                  arrow
                />
                <SvgPacket
                  x1={238}
                  y1={440}
                  x2={288}
                  y2={440}
                  progress={tokenFlow}
                  tone="cyan"
                  radius={6}
                />
                <SvgPacket
                  x1={506}
                  y1={440}
                  x2={564}
                  y2={440}
                  progress={tokenFlow}
                  tone="cyan"
                  radius={6}
                />
                {/* blocks → logits → loss */}
                <SvgLink
                  x1={1044}
                  y1={440}
                  x2={1112}
                  y2={440}
                  progress={logitsP}
                  tone="cyan"
                  strokeWidth={3}
                  arrow
                />
                <SvgLink
                  x1={1452}
                  y1={440}
                  x2={1490}
                  y2={440}
                  progress={logitsP}
                  tone="cyan"
                  strokeWidth={3}
                  arrow
                />
                {/* backpropagation return lane */}
                <SvgPathDraw
                  d={backpropPath}
                  progress={backpropP}
                  tone="amber"
                  strokeWidth={3}
                />
                {backpropP > 0.9 ? (
                  <polygon
                    points="810,696 800,716 820,716"
                    fill={TONE_STYLES.amber.main}
                  />
                ) : null}
              </svg>

              {/* Tokens column */}
              {frame >= embeddingsCue
                ? EMBED_ROWS.map((row, idx) => {
                    const p = springAt(frame, fps, embeddingsCue + idx * 5, {
                      damping: 16,
                      stiffness: 170,
                      mass: 0.8,
                    });
                    return (
                      <div
                        key={row.token}
                        style={{
                          position: "absolute",
                          left: 82,
                          top: row.y,
                          width: 150,
                          height: 68,
                          borderRadius: 16,
                          backgroundColor: TOKENS.colors.surfaceElevated,
                          border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 26,
                          fontWeight: 800,
                          color: TOKENS.colors.textPrimary,
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [-16, 0])}px)`,
                        }}
                      >
                        {row.token}
                      </div>
                    );
                  })
                : null}

              {/* Embedding vectors */}
              {frame >= embeddingsCue
                ? EMBED_ROWS.map((row, rowIdx) => {
                    const p = springAt(frame, fps, embeddingsCue + 4 + rowIdx * 5, {
                      damping: 16,
                      stiffness: 160,
                      mass: 0.85,
                    });
                    return (
                      <div
                        key={`${row.token}-embed`}
                        style={{
                          position: "absolute",
                          left: 302,
                          top: row.y,
                          width: 200,
                          height: 68,
                          borderRadius: 16,
                          backgroundColor: "rgba(56, 189, 248, 0.08)",
                          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 4,
                          opacity: p,
                        }}
                      >
                        {row.heights.map((h, i) => (
                          <div
                            key={i}
                            style={{
                              width: 7,
                              height: h * p,
                              borderRadius: 3,
                              backgroundColor:
                                i % 4 === 0
                                  ? TONE_STYLES.cyan.main
                                  : "rgba(56, 189, 248, 0.6)",
                            }}
                          />
                        ))}
                      </div>
                    );
                  })
                : null}

              {/* Transformer block */}
              <div
                style={{
                  position: "absolute",
                  left: blockLeft,
                  top: blockTop,
                  width: blockWidth,
                  height: blockHeight,
                }}
              >
                <Card
                  tone="cyan"
                  glow={attentionP > 0.05}
                  padding={24}
                  style={{
                    width: "100%",
                    height: "100%",
                    boxSizing: "border-box",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      DECODER-ONLY TRANSFORMER
                    </div>
                    {frame >= attentionCue ? (
                      <span
                        style={{
                          padding: "4px 12px",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.amber.bg,
                          border: `1px solid ${TONE_STYLES.amber.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          color: TONE_STYLES.amber.main,
                          whiteSpace: "nowrap",
                          opacity: attentionP,
                        }}
                      >
                        ×80–126 layers
                      </span>
                    ) : null}
                  </div>

                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: interpolate(embedP, [0, 1], [36, 29]),
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    Transformer blocks
                  </div>

                  {frame < attentionCue ? (
                    <div
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                        width: "100%",
                      }}
                    >
                      {[0, 1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          style={{
                            width: 220 - i * 14,
                            height: 14,
                            borderRadius: 999,
                            backgroundColor: "rgba(56, 189, 248, 0.22)",
                            border: `1px solid ${TONE_STYLES.cyan.border}`,
                          }}
                        />
                      ))}
                      <div
                        style={{
                          marginTop: 10,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 600,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        next-token predictor
                      </div>
                    </div>
                  ) : null}

                  {frame >= attentionCue ? (
                    <div
                      style={{
                        marginTop: 14,
                        flex: 1,
                        display: "flex",
                        gap: 16,
                        width: "100%",
                        alignItems: "stretch",
                        justifyContent: "center",
                      }}
                    >
                      {/* Attention panel */}
                      <div
                        style={{
                          width: 198,
                          borderRadius: 16,
                          backgroundColor: TOKENS.colors.surfaceMuted,
                          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                          padding: "14px 12px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          opacity: attentionP,
                          transform: `translateY(${interpolate(attentionP, [0, 1], [14, 0])}px)`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 800,
                            letterSpacing: "0.06em",
                            color: TONE_STYLES.cyan.main,
                          }}
                        >
                          ATTENTION
                        </div>
                        <svg width={174} height={172} viewBox="0 0 174 172">
                          <path
                            d="M 138 126 Q 114 40 90 126"
                            fill="none"
                            stroke={TONE_STYLES.cyan.main}
                            strokeWidth={2.5}
                          />
                          <path
                            d="M 138 126 Q 84 24 28 126"
                            fill="none"
                            stroke={TONE_STYLES.emerald.main}
                            strokeWidth={2.5}
                            strokeDasharray="6 6"
                          />
                          {[28, 90, 138].map((cx, idx) => (
                            <g key={cx}>
                              <circle
                                cx={cx}
                                cy={130}
                                r={12}
                                fill={idx === 2 ? TONE_STYLES.cyan.main : TOKENS.colors.surfaceElevated}
                                stroke={TOKENS.colors.borderStrong}
                                strokeWidth={1.5}
                              />
                              <text
                                x={cx}
                                y={160}
                                textAnchor="middle"
                                fill={TOKENS.colors.textSecondary}
                                fontFamily={TOKENS.fonts.mono}
                                fontSize={13}
                                fontWeight={700}
                              >
                                {SENTENCE[idx]}
                              </text>
                            </g>
                          ))}
                        </svg>
                        <div
                          style={{
                            marginTop: 4,
                            fontSize: 15,
                            lineHeight: 1.3,
                            textAlign: "center",
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          mixes information from earlier tokens
                        </div>
                      </div>

                      {/* Feed-forward panel */}
                      <div
                        style={{
                          width: 198,
                          borderRadius: 16,
                          backgroundColor: TOKENS.colors.surfaceMuted,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                          padding: "14px 12px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          opacity: attentionP,
                          transform: `translateY(${interpolate(attentionP, [0, 1], [14, 0])}px)`,
                        }}
                      >
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 800,
                            letterSpacing: "0.06em",
                            color: TONE_STYLES.emerald.main,
                          }}
                        >
                          FEED-FORWARD
                        </div>
                        <div
                          style={{
                            marginTop: 22,
                            display: "flex",
                            flexDirection: "column",
                            gap: 16,
                            width: 150,
                          }}
                        >
                          {[
                            [36, 118, 64],
                            [52, 132, 48],
                            [28, 104, 72],
                          ].map((row, rIdx) => (
                            <div
                              key={rIdx}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 8,
                              }}
                            >
                              <div
                                style={{
                                  width: row[0],
                                  height: 18,
                                  borderRadius: 999,
                                  backgroundColor: "rgba(255,255,255,0.12)",
                                }}
                              />
                              <div
                                style={{
                                  width: row[1],
                                  height: 26,
                                  borderRadius: 8,
                                  backgroundColor: TONE_STYLES.emerald.bg,
                                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                                }}
                              />
                              <div
                                style={{
                                  width: row[2],
                                  height: 18,
                                  borderRadius: 999,
                                  backgroundColor: TONE_STYLES.cyan.main,
                                }}
                              />
                            </div>
                          ))}
                        </div>
                        <div
                          style={{
                            marginTop: 22,
                            fontSize: 15,
                            lineHeight: 1.3,
                            textAlign: "center",
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          transforms each representation
                        </div>
                      </div>
                    </div>
                  ) : null}
                </Card>
              </div>

              {/* Logits panel */}
              {frame >= logitsCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 1120,
                    top: 256,
                    width: 336,
                    opacity: logitsP,
                    transform: `translateY(${interpolate(logitsP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <Card tone="cyan" padding={22} style={{ height: 372, boxSizing: "border-box" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        marginBottom: 18,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        LOGITS · VOCAB
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          color: TOKENS.colors.textMuted,
                        }}
                      >
                        p(next)
                      </span>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                      {LOGIT_ROWS.map((row, idx) => {
                        const barP = progressBetween(frame, logitsCue + 6 + idx * 4, logitsCue + 34 + idx * 4);
                        return (
                          <div key={row.token}>
                            <div
                              style={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "baseline",
                                marginBottom: 7,
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 21,
                                  fontWeight: 700,
                                  color:
                                    idx === 0
                                      ? TONE_STYLES.cyan.main
                                      : TOKENS.colors.textSecondary,
                                }}
                              >
                                {row.token}
                              </span>
                              <span
                                style={{
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 19,
                                  fontWeight: 700,
                                  color:
                                    idx === 0
                                      ? TONE_STYLES.cyan.main
                                      : TOKENS.colors.textMuted,
                                }}
                              >
                                {Math.round(row.pct * barP)}%
                              </span>
                            </div>
                            <div
                              style={{
                                height: 12,
                                borderRadius: 999,
                                backgroundColor: "rgba(255,255,255,0.07)",
                                overflow: "hidden",
                              }}
                            >
                              <div
                                style={{
                                  width: `${row.pct * barP}%`,
                                  height: "100%",
                                  borderRadius: 999,
                                  backgroundColor:
                                    idx === 0 ? TONE_STYLES.cyan.main : "rgba(168,184,206,0.55)",
                                }}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </Card>
                </div>
              ) : null}

              {/* Loss panel */}
              {frame >= logitsCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 1494,
                    top: 300,
                    width: 204,
                    opacity: logitsP,
                    transform: `translateY(${interpolate(logitsP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <Card tone="amber" padding={20} style={{ height: 220, boxSizing: "border-box" }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      LOSS
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 44,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {lossDisplay.toFixed(2)}
                    </div>
                    <svg width={160} height={64} viewBox="0 0 160 64" style={{ marginTop: 6 }}>
                      <SvgPathDraw
                        d="M 4 12 C 42 14, 64 34, 86 36 S 132 48, 156 54"
                        progress={backpropP}
                        tone="emerald"
                        strokeWidth={4}
                      />
                    </svg>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      lower is better
                    </div>
                  </Card>
                </div>
              ) : null}

              {/* Backprop label */}
              {backpropP > 0.05 ? (
                <div
                  style={{
                    position: "absolute",
                    top: 792,
                    left: 860,
                    width: 720,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: TONE_STYLES.amber.main,
                    opacity: backpropP,
                  }}
                >
                  ↺ backpropagation · nudges billions of parameters
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Compression engine reveal */}
          {frame >= compressionCue ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                opacity: compressionP,
                transform: `translateY(${interpolate(compressionP, [0, 1], [18, 0])}px)`,
              }}
            >
              <svg width={340} height={290} viewBox="0 0 340 290" style={{ marginTop: 120 }}>
                <circle
                  cx={170}
                  cy={145}
                  r={126}
                  fill="rgba(56, 189, 248, 0.06)"
                  stroke={TONE_STYLES.cyan.border}
                  strokeWidth={2}
                />
                <circle
                  cx={170}
                  cy={145}
                  r={106}
                  fill="none"
                  stroke={TONE_STYLES.cyan.main}
                  strokeWidth={4}
                  strokeDasharray="18 14"
                  strokeLinecap="round"
                  transform={`rotate(${(frame - compressionCue) * 0.35} 170 145)`}
                />
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect
                    key={i}
                    x={128 + i * 12 - (i % 2) * 40}
                    y={112 + i * 14}
                    width={84 + (i === 2 ? 34 : 0)}
                    height={8}
                    rx={4}
                    fill={i === 2 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}
                    opacity={0.9 - i * 0.12}
                  />
                ))}
                <path
                  d="M 40 145 L 88 145 M 300 145 L 252 145"
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <polygon points="92,145 74,134 74,156" fill={TONE_STYLES.amber.main} />
                <polygon points="248,145 266,134 266,156" fill={TONE_STYLES.amber.main} />
              </svg>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                COMPRESSION ENGINE
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 600,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                next-token prediction
              </div>
            </div>
          ) : null}

          {/* Four learned capabilities — emerald chips */}
          {frame >= internalizeCue
            ? SKILLS.map((skill, idx) => {
                const start = internalizeCue + idx * 8;
                const p = springAt(frame, fps, start, {
                  damping: 15,
                  stiffness: 170,
                  mass: 0.8,
                });
                if (p <= 0.01) {
                  return null;
                }
                return (
                  <div
                    key={skill.label}
                    style={{
                      position: "absolute",
                      top: 676,
                      left: skill.center,
                      transform: `translateX(-50%) translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                      opacity: p,
                    }}
                  >
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "10px 20px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                        color: TONE_STYLES.emerald.main,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 21,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}
                    >
                      ✓ {skill.label}
                    </span>
                  </div>
                );
              })
            : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
