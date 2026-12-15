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
import { SvgLink } from "../../ui/diagrams";
import { Card, SceneBeat, StackedBar } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;
const CANVAS_H = 972;

const MIX_SEGMENTS = [
  {
    label: "50%",
    pct: 50,
    tone: "cyan" as const,
    title: "General knowledge",
    detail: "web text and reference prose",
    cueKey: "fifty",
  },
  {
    label: "25%",
    pct: 25,
    tone: "amber" as const,
    title: "Math & reasoning",
    detail: "worked solutions and proofs",
    cueKey: "twenty-five",
  },
  {
    label: "17%",
    pct: 17,
    tone: "emerald" as const,
    title: "Code",
    detail: "repositories and technical docs",
    cueKey: "seventeen",
  },
  {
    label: "8%",
    pct: 8,
    tone: "rose" as const,
    title: "Multilingual",
    detail: "non-English web text",
    cueKey: "eight",
  },
];

const TOKEN_SAMPLE_A = ["The", "cat", "sat", "down"];
const TOKEN_SAMPLE_B = ["Un", "believ", "ably", "compli", "cat", "ed", "things"];

export const DataChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const secondClip = clips[1];

  // ===================== Paragraph 4: Data pipeline + Llama 3 mix =====================
  const beatOne = clipRange(firstClip, chapter.startFrame, 0, 988);
  const noisyCue = cueFrame(firstClip, "noisy", 105, chapter.startFrame);
  const duplicatedCue = cueFrame(firstClip, "duplicated", 122, chapter.startFrame);
  const boilerplateCue = cueFrame(firstClip, "boilerplate", 161, chapter.startFrame);
  const extractCue = cueFrame(firstClip, "extracts", 322, chapter.startFrame);
  const dedupCue = cueFrame(firstClip, "duplicates", 391, chapter.startFrame);
  const minhashCue = cueFrame(firstClip, "MinHash", 428, chapter.startFrame);
  const stripsCue = cueFrame(firstClip, "strips", 446, chapter.startFrame);
  const qualityCue = cueFrame(firstClip, "quality", 508, chapter.startFrame);
  const heuristicCue = cueFrame(firstClip, "heuristics", 529, chapter.startFrame);
  const classifierCue = cueFrame(firstClip, "classifiers", 558, chapter.startFrame);
  const decontamCue = cueFrame(firstClip, "decontaminate", 626, chapter.startFrame);
  const tuneCue = cueFrame(firstClip, "tune", 668, chapter.startFrame);
  const llamaCue = cueFrame(firstClip, "Llama", 716, chapter.startFrame);
  const fiftyCue = cueFrame(firstClip, "fifty", 778, chapter.startFrame);
  const twentyFiveCue = cueFrame(firstClip, "twenty", 819, chapter.startFrame);
  const seventeenCue = cueFrame(firstClip, "seventeen", 877, chapter.startFrame);
  const eightCue = cueFrame(firstClip, "eight", 921, chapter.startFrame);

  const windowOne = sceneWindow(frame, beatOne.start, beatOne.end, { fadeInFrames: 0 });
  const pipelineFade = progressBetween(frame, llamaCue, llamaCue + 16);
  const mixP = progressBetween(frame, llamaCue, llamaCue + 14);
  const reframeP = progressBetween(frame, extractCue - 10, extractCue + 10);

  const extractP = springAt(frame, fps, extractCue + 8, { damping: 16, stiffness: 160, mass: 0.85 });
  const dedupP = springAt(frame, fps, dedupCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const stripsP = springAt(frame, fps, stripsCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const decontamP = springAt(frame, fps, decontamCue, {
    damping: 16,
    stiffness: 160,
    mass: 0.85,
  });
  const noisyP = progressBetween(frame, noisyCue, noisyCue + 14);
  const duplicatedP = progressBetween(frame, duplicatedCue, duplicatedCue + 14);
  const boilerplateP = progressBetween(frame, boilerplateCue, boilerplateCue + 14);
  const minhashP = progressBetween(frame, minhashCue, minhashCue + 14);
  const heuristicP = progressBetween(frame, heuristicCue, heuristicCue + 14);
  const classifierP = progressBetween(frame, classifierCue, classifierCue + 14);
  const qualityP = progressBetween(frame, qualityCue + 8, qualityCue + 46);
  const tuneP = progressBetween(frame, tuneCue, tuneCue + 14);
  const stripDim = progressBetween(frame, stripsCue, stripsCue + 18);
  const dedupDim = progressBetween(frame, dedupCue, dedupCue + 20);

  const strongMix = progressBetween(frame, llamaCue, llamaCue + 18);
  const mixCues = [fiftyCue, twentyFiveCue, seventeenCue, eightCue];
  const segWidths = [
    50 * progressBetween(frame, fiftyCue, fiftyCue + 22),
    25 * progressBetween(frame, twentyFiveCue, twentyFiveCue + 20),
    17 * progressBetween(frame, seventeenCue, seventeenCue + 18),
    8 * progressBetween(frame, eightCue, eightCue + 16),
  ];
  const mixSegments = MIX_SEGMENTS.map((seg, idx) => ({
    label: segWidths[idx] >= 6 ? seg.label : "",
    widthPct: segWidths[idx],
    tone: seg.tone,
  }));

  // ===================== Paragraph 5: FineWeb, tokenizer, takeaway =====================
  const beatTwo = clipRange(secondClip, chapter.startFrame, 988, 843);
  const finewebCue = cueFrame(secondClip, "FineWeb", 1070 - 988, chapter.startFrame, 0);
  const snapshotsCue = cueFrame(secondClip, "snapshots", 1136 - 988, chapter.startFrame);
  const trillionFifteenCue = cueFrame(secondClip, "15", 1158 - 988, chapter.startFrame);
  const eduCue = cueFrame(secondClip, "educational", 1253 - 988, chapter.startFrame);
  const eduNameCue = cueFrame(secondClip, "FineWeb", 1291 - 988, chapter.startFrame, 1);
  const producedCue = cueFrame(secondClip, "produced", 1322 - 988, chapter.startFrame);
  const knowledgeCue = cueFrame(secondClip, "knowledge", 1382 - 988, chapter.startFrame);
  const reasoningCue = cueFrame(secondClip, "reasoning", 1395 - 988, chapter.startFrame);
  const tokenizerCue = cueFrame(secondClip, "tokenizer", 1434 - 988, chapter.startFrame);
  const splitCue = cueFrame(secondClip, "split", 1496 - 988, chapter.startFrame);
  const vocabCue = cueFrame(secondClip, "100,000", 1527 - 988, chapter.startFrame);
  const wordCue = cueFrame(secondClip, "word", 1602 - 988, chapter.startFrame);
  const differentCue = cueFrame(secondClip, "different", 1627 - 988, chapter.startFrame);
  const computeCue = cueFrame(secondClip, "compute", 1636 - 988, chapter.startFrame);
  const costsCue = cueFrame(secondClip, "costs", 1644 - 988, chapter.startFrame);
  const betterCue = cueFrame(secondClip, "better", 1697 - 988, chapter.startFrame, 1);
  const cheapestCue = cueFrame(secondClip, "cheapest", 1771 - 988, chapter.startFrame);

  const windowTwo = sceneWindow(frame, beatTwo.start, beatTwo.end, { keepAtEnd: true });

  const finewebP = springAt(frame, fps, finewebCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const eduP = springAt(frame, fps, eduCue, { damping: 15, stiffness: 165, mass: 0.8 });
  const producedP = springAt(frame, fps, producedCue, { damping: 15, stiffness: 165, mass: 0.8 });
  const tokenizerP = springAt(frame, fps, tokenizerCue, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });
  const splitP = springAt(frame, fps, splitCue, { damping: 14, stiffness: 175, mass: 0.75 });
  const vocabP = springAt(frame, fps, vocabCue, { damping: 13, stiffness: 180, mass: 0.75 });
  const sampleAP = progressBetween(frame, wordCue, wordCue + 14);
  const sampleBP = progressBetween(frame, differentCue, differentCue + 14);
  const costP = progressBetween(frame, computeCue, costsCue + 10);
  const takeawayP = springAt(frame, fps, betterCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const cheapestP = progressBetween(frame, cheapestCue, cheapestCue + 14);
  const snapshotsLit =
    frame >= snapshotsCue
      ? Math.min(96, Math.floor(progressBetween(frame, snapshotsCue, snapshotsCue + 34) * 96) + 1)
      : 0;
  const tokensCount = Math.round(15 * progressBetween(frame, trillionFifteenCue, trillionFifteenCue + 30));
  const eduBarsP = progressBetween(frame, producedCue, producedCue + 20);
  const knowledgeBar = progressBetween(frame, knowledgeCue, knowledgeCue + 26);
  const reasoningBar = progressBetween(frame, reasoningCue, reasoningCue + 26);
  const vocabCount = Math.round(100 * progressBetween(frame, vocabCue, vocabCue + 24));

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      {/* Paragraph 4 SFX */}
      <Sfx name="slide" from={extractCue} durationInFrames={24} volume={0.2} />
      <Sfx name="pop-in" from={dedupCue} volume={0.24} />
      <Sfx name="pop-in" from={stripsCue} volume={0.22} />
      <Sfx name="pop-in" from={decontamCue} volume={0.24} />
      <Sfx name="data-blip" from={tuneCue} volume={0.2} />
      <Sfx name="slide" from={llamaCue} durationInFrames={28} volume={0.22} />
      <Sfx name="tick-digital" from={fiftyCue} volume={0.15} />
      <Sfx name="tick-digital" from={twentyFiveCue} volume={0.15} />
      <Sfx name="tick-digital" from={seventeenCue} volume={0.15} />
      <Sfx name="tick-digital" from={eightCue} volume={0.15} />

      {/* Paragraph 5 SFX */}
      <Sfx name="pop-in" from={finewebCue} volume={0.24} />
      <Sfx name="data-blip" from={snapshotsCue} volume={0.2} />
      <Sfx name="scale-up" from={trillionFifteenCue} durationInFrames={32} volume={0.2} />
      <Sfx name="pop-in" from={eduCue} volume={0.24} />
      <Sfx name="chime-positive" from={knowledgeCue} durationInFrames={34} volume={0.18} />
      <Sfx name="pop-in" from={tokenizerCue} volume={0.22} />
      <Sfx name="pop-in" from={splitCue} volume={0.22} />
      <Sfx name="data-blip" from={costsCue} volume={0.18} />
      <Sfx name="chime-positive" from={betterCue} durationInFrames={40} volume={0.2} />
      <Sfx name="pop-in" from={cheapestCue} volume={0.2} />

      {/* ===================== Beat 1: Pipeline and mix ===================== */}
      <SceneBeat window={windowOne}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* Raw web page card — alive at frame 0 */}
          <div
            style={{
              position: "absolute",
              left: interpolate(reframeP, [0, 1], [600, 36]),
              top: interpolate(reframeP, [0, 1], [181, 104]),
              width: 560,
              height: 610,
              opacity: 1 - pipelineFade,
              transform: `translateY(${interpolate(pipelineFade, [0, 1], [0, -14])}px)`,
            }}
          >
            <Card padding={0} style={{ width: "100%", height: "100%", overflow: "hidden" }}>
              <div
                style={{
                  height: 54,
                  padding: "0 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  borderBottom: `1px solid ${TOKENS.colors.border}`,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                }}
              >
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: 999,
                      backgroundColor: dot === 0 ? TONE_STYLES.rose.main : TOKENS.colors.borderStrong,
                    }}
                  />
                ))}
                <span
                  style={{
                    marginLeft: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  raw-web/crawl.html
                </span>
                <span
                  style={{
                    marginLeft: "auto",
                    padding: "3px 10px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1px solid ${TONE_STYLES.rose.border}`,
                    color: TONE_STYLES.rose.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                  }}
                >
                  RAW
                </span>
              </div>

              <div style={{ padding: "22px 24px", display: "flex", flexDirection: "column", gap: 18 }}>
                {/* Navigation / boilerplate strip */}
                <div
                  style={{
                    position: "relative",
                    padding: "11px 12px",
                    borderRadius: 14,
                    border: `1.5px solid ${
                      boilerplateP > 0.1 ? TONE_STYLES.amber.main : TOKENS.colors.border
                    }`,
                    backgroundColor:
                      boilerplateP > 0.1 ? TONE_STYLES.amber.bg : TOKENS.colors.surfaceMuted,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  {["HOME", "ABOUT", "LOGIN", "SUBSCRIBE"].map((item) => (
                    <span
                      key={item}
                      style={{
                        padding: "4px 9px",
                        borderRadius: 6,
                        backgroundColor: "rgba(255,255,255,0.07)",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                  {stripsCue <= frame ? (
                    <span
                      style={{
                        marginLeft: "auto",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: TONE_STYLES.emerald.main,
                        opacity: stripDim,
                      }}
                    >
                      stripped ✓
                    </span>
                  ) : null}
                </div>

                {/* Article body with noise highlights */}
                <div
                  style={{
                    padding: 18,
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1.5px solid ${TOKENS.colors.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TONE_STYLES.cyan.main,
                      letterSpacing: "0.06em",
                    }}
                  >
                    ARTICLE TEXT
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: 21,
                      lineHeight: 1.5,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    The river rose slowly through the valley while residents moved to higher
                    ground.
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {["BUY NOW!!!", "lorem ipsum ~~~~", "share on social"].map((junk) => (
                      <span
                        key={junk}
                        style={{
                          padding: "5px 10px",
                          borderRadius: 8,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          color: TONE_STYLES.rose.main,
                          backgroundColor:
                            noisyP > 0.1 ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.05)",
                          border: `1px solid ${
                            noisyP > 0.1 ? TONE_STYLES.rose.border : TOKENS.colors.border
                          }`,
                          transform: noisyP > 0.1 ? "rotate(-1.2deg)" : "none",
                        }}
                      >
                        {junk}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Duplicated paragraphs */}
                <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 8 }}>
                  {[0, 1].map((copy) => (
                    <div
                      key={copy}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 14,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1.5px solid ${
                          copy === 1 && duplicatedP > 0.1
                            ? dedupDim > 0.4
                              ? TONE_STYLES.emerald.main
                              : TONE_STYLES.rose.main
                            : TOKENS.colors.border
                        }`,
                        fontSize: 18,
                        lineHeight: 1.45,
                        color: TOKENS.colors.textSecondary,
                        textDecoration: copy === 1 && dedupDim > 0.4 ? "line-through" : "none",
                      }}
                    >
                      Flood warning issued for low-lying neighborhoods along the river.
                    </div>
                  ))}
                  {duplicatedP > 0.1 && dedupDim <= 0.05 ? (
                    <span
                      style={{
                        position: "absolute",
                        right: 12,
                        top: -10,
                        padding: "2px 10px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `1px solid ${TONE_STYLES.rose.border}`,
                        color: TONE_STYLES.rose.main,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        opacity: duplicatedP,
                      }}
                    >
                      duplicate
                    </span>
                  ) : null}
                  {dedupDim > 0.05 ? (
                    <span
                      style={{
                        position: "absolute",
                        right: 12,
                        top: "50%",
                        padding: "3px 10px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                        color: TONE_STYLES.emerald.main,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        opacity: dedupDim,
                      }}
                    >
                      MinHash → kept 1
                    </span>
                  ) : null}
                </div>

                {/* Footer boilerplate */}
                <div
                  style={{
                    padding: "13px 14px",
                    borderRadius: 14,
                    border: `1.5px dashed ${
                      boilerplateP > 0.1 ? TONE_STYLES.amber.main : TOKENS.colors.border
                    }`,
                    backgroundColor:
                      boilerplateP > 0.1 ? TONE_STYLES.amber.bg : TOKENS.colors.surfaceMuted,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  <span>cookies · privacy · sitemap</span>
                  <span style={{ color: TONE_STYLES.amber.main, opacity: boilerplateP }}>
                    boilerplate
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Pipeline grid heading */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 44,
              width: CANVAS_W,
              textAlign: "center",
              opacity: 1 - pipelineFade,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TONE_STYLES.amber.main,
            }}
          >
            CURATING PRETRAINING DATA · BEFORE ANY GPU TURNS ON
          </div>

          {/* Step 1: Extract */}
          <div
            style={{
              position: "absolute",
              left: 632,
              top: 96,
              width: 530,
              height: 300,
              opacity: extractP * (1 - pipelineFade),
              transform: `translateY(${interpolate(extractP, [0, 1], [18, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <StepHeader index="01" title="EXTRACT TEXT" tone="amber" />
              <div style={{ marginTop: 8, fontSize: 23, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                Pull article text from raw crawls
              </div>
              <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 7, width: 150 }}>
                  {[92, 74, 100, 60, 86].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        width: `${w}%`,
                        height: 9,
                        borderRadius: 999,
                        backgroundColor: i === 1 ? TONE_STYLES.rose.main : "rgba(168,184,206,0.5)",
                      }}
                    />
                  ))}
                </div>
                <span style={{ fontSize: 26, color: TONE_STYLES.amber.main }}>→</span>
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 7,
                    padding: "12px 14px",
                    borderRadius: 12,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1px solid ${TOKENS.colors.border}`,
                  }}
                >
                  {[100, 88, 96, 70].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        width: `${w}%`,
                        height: 9,
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.amber.main,
                        opacity: 0.85,
                      }}
                    />
                  ))}
                  <span
                    style={{
                      marginTop: 2,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    clean text ✓
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Step 2: Near-dedup */}
          <div
            style={{
              position: "absolute",
              left: 1190,
              top: 96,
              width: 530,
              height: 300,
              opacity: dedupP * (1 - pipelineFade),
              transform: `translateY(${interpolate(dedupP, [0, 1], [18, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <StepHeader index="02" title="NEAR-DEDUP" tone="amber" />
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    color: TONE_STYLES.cyan.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    opacity: minhashP,
                    transform: `scale(${interpolate(minhashP, [0, 1], [0.85, 1])})`,
                  }}
                >
                  MinHash
                </span>
              </div>
              <div style={{ marginTop: 8, fontSize: 23, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                Remove near-identical copies
              </div>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 10 }}>
                {[0, 1].map((row) => (
                  <div
                    key={row}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 12px",
                      borderRadius: 12,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${
                        row === 1 && minhashP > 0.3 ? TONE_STYLES.rose.border : TOKENS.colors.border
                      }`,
                    }}
                  >
                    {["flood", "warning", "issued", "river"].map((word, i) => (
                      <span
                        key={word}
                        style={{
                          padding: "4px 9px",
                          borderRadius: 7,
                          backgroundColor: i < 3 ? "rgba(56,189,248,0.14)" : "rgba(168,184,206,0.14)",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          color: i < 3 ? TONE_STYLES.cyan.main : TOKENS.colors.textSecondary,
                        }}
                      >
                        {word}
                      </span>
                    ))}
                    <span
                      style={{
                        marginLeft: "auto",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        color: row === 0 ? TONE_STYLES.emerald.main : TONE_STYLES.amber.main,
                      }}
                    >
                      {row === 0 ? "keep" : "drop"}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Step 3: Strip junk + quality filter */}
          <div
            style={{
              position: "absolute",
              left: 632,
              top: 414,
              width: 530,
              height: 300,
              opacity: stripsP * (1 - pipelineFade),
              transform: `translateY(${interpolate(stripsP, [0, 1], [18, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <StepHeader index="03" title="FILTER QUALITY" tone="amber" />
              <div style={{ marginTop: 8, fontSize: 23, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                Strip junk, score every page
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    color: TONE_STYLES.amber.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    opacity: heuristicP,
                  }}
                >
                  heuristics
                </span>
                <span
                  style={{
                    padding: "5px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    color: TONE_STYLES.cyan.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    opacity: classifierP,
                  }}
                >
                  trained classifiers
                </span>
              </div>
              <div style={{ marginTop: 18 }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                    marginBottom: 7,
                  }}
                >
                  <span>quality score</span>
                  <span style={{ color: TONE_STYLES.emerald.main }}>
                    {Math.round(20 + qualityP * 66)}
                  </span>
                </div>
                <div
                  style={{
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.07)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${20 + qualityP * 66}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${TONE_STYLES.amber.main}, ${TONE_STYLES.emerald.main})`,
                    }}
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Step 4: Decontaminate + tune mix */}
          <div
            style={{
              position: "absolute",
              left: 1190,
              top: 414,
              width: 530,
              height: 300,
              opacity: decontamP * (1 - pipelineFade),
              transform: `translateY(${interpolate(decontamP, [0, 1], [18, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <StepHeader index="04" title="DECONTAMINATE + MIX" tone="amber" />
              <div style={{ marginTop: 8, fontSize: 23, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                Protect benchmarks and tune the recipe
              </div>
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1px solid ${TONE_STYLES.emerald.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  <Check size={18} strokeWidth={3} />
                  benchmarks · remove test overlap
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 12px",
                    borderRadius: 12,
                    backgroundColor: tuneP > 0.35 ? TONE_STYLES.cyan.bg : TOKENS.colors.surfaceMuted,
                    border: `1px solid ${
                      tuneP > 0.35 ? TONE_STYLES.cyan.border : TOKENS.colors.border
                    }`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: tuneP > 0.35 ? TONE_STYLES.cyan.main : TOKENS.colors.textMuted,
                    opacity: tuneP,
                  }}
                >
                  data mix · deliberate ratios
                </div>
              </div>
            </Card>
          </div>

          {/* Llama 3 data mix */}
          {mixP > 0 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: mixP,
                transform: `translateY(${interpolate(mixP, [0, 1], [16, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: 128,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                META · LLAMA 3 PRETRAINING MIX
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  opacity: strongMix,
                }}
              >
                A deliberately tuned recipe
              </div>
              <div style={{ width: 1560, marginTop: 40 }}>
                <StackedBar
                  segments={mixSegments}
                  height={118}
                  borderTone="amber"
                  headerLeft="DATA MIX"
                  headerRight="~15.6T TOKENS"
                />
              </div>
              <div
                style={{
                  marginTop: 34,
                  display: "flex",
                  gap: 22,
                  width: 1560,
                  justifyContent: "center",
                }}
              >
                {MIX_SEGMENTS.map((seg, idx) => {
                  const cue = mixCues[idx];
                  const p = springAt(frame, fps, cue, {
                    damping: 15,
                    stiffness: 165,
                    mass: 0.8,
                  });
                  const tone = TONE_STYLES[seg.tone];
                  return (
                    <div
                      key={seg.title}
                      style={{
                        flex: 1,
                        height: 164,
                        borderRadius: 20,
                        padding: "20px 22px",
                        boxSizing: "border-box",
                        backgroundColor: TOKENS.colors.surface,
                        border: `1.5px solid ${tone.border}`,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 34,
                          fontWeight: 800,
                          color: tone.main,
                        }}
                      >
                        {seg.label}
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 24,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {seg.title}
                      </div>
                      <div
                        style={{
                          marginTop: 4,
                          fontSize: 17,
                          lineHeight: 1.3,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {seg.detail}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 40,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: strongMix,
                  transform: "rotate(-1deg)",
                }}
              >
                not just more tokens — the right tokens
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== Beat 2: FineWeb payoff, tokenizer, takeaway ===================== */}
      <SceneBeat window={windowTwo}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* Header */}
          <div
            style={{
              position: "absolute",
              top: 26,
              left: 0,
              width: CANVAS_W,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TONE_STYLES.amber.main,
            }}
          >
            ONE DATASET · MEASURABLE PAYOFF
          </div>

          {/* Arrows */}
          <svg
            width={CANVAS_W}
            height={CANVAS_H}
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <SvgLink
              x1={398}
              y1={238}
              x2={442}
              y2={238}
              progress={finewebP}
              tone="amber"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={988}
              y1={238}
              x2={1028}
              y2={238}
              progress={eduP}
              tone="emerald"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={1394}
              y1={238}
              x2={1434}
              y2={238}
              progress={producedP}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
          </svg>

          {/* Card A: 96 snapshots */}
          <div style={{ position: "absolute", left: 38, top: 106, width: 360, height: 264 }}>
            <Card padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                COMMON CRAWL
              </div>
              <div
                style={{
                  marginTop: 4,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 58,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1,
                  }}
                >
                  96
                </span>
                <span style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>snapshots</span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  display: "grid",
                  gridTemplateColumns: "repeat(12, 1fr)",
                  gap: 4,
                }}
              >
                {Array.from({ length: 96 }).map((_, i) => {
                  const lit = i < snapshotsLit;
                  return (
                    <span
                      key={i}
                      style={{
                        height: 11,
                        borderRadius: 3,
                        backgroundColor: lit ? TONE_STYLES.amber.main : "rgba(255,255,255,0.09)",
                        opacity: lit ? 0.45 + ((i * 7) % 5) * 0.13 : 1,
                      }}
                    />
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Card B: FineWeb 15T */}
          <div
            style={{
              position: "absolute",
              left: 446,
              top: 98,
              width: 538,
              height: 280,
              opacity: finewebP,
              transform: `translateY(${interpolate(finewebP, [0, 1], [16, 0])}px)`,
            }}
          >
            <Card tone="amber" glow padding={24} style={{ height: "100%", boxSizing: "border-box" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                HUGGING FACE · FINEWEB
              </div>
              <div style={{ marginTop: 10, display: "flex", alignItems: "baseline", gap: 12 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 74,
                    fontWeight: 800,
                    lineHeight: 1,
                    color: TOKENS.colors.textPrimary,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {tokensCount}T
                </span>
                <span style={{ fontSize: 28, color: TOKENS.colors.textSecondary }}>tokens</span>
              </div>
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  gap: 10,
                  flexWrap: "wrap",
                }}
              >
                {["extracted", "deduplicated", "quality-filtered"].map((tag, i) => (
                  <span
                    key={tag}
                    style={{
                      padding: "6px 12px",
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                      opacity: progressBetween(frame, snapshotsCue + i * 5, snapshotsCue + 14 + i * 5),
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                web-scale corpus built for open pretraining
              </div>
            </Card>
          </div>

          {/* Card C: FineWeb-Edu */}
          <div
            style={{
              position: "absolute",
              left: 1030,
              top: 98,
              width: 350,
              height: 280,
              opacity: eduP,
              transform: `translateY(${interpolate(eduP, [0, 1], [16, 0])}px)`,
            }}
          >
            <Card tone="emerald" padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                FINEWEB-EDU
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 56,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: TOKENS.colors.textPrimary,
                  transform: `scale(${interpolate(
                    progressBetween(frame, eduNameCue, eduNameCue + 10),
                    [0, 1],
                    [1, 1.04]
                  )})`,
                  transformOrigin: "left center",
                }}
              >
                1.3T
              </div>
              <div style={{ marginTop: 8, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                tokens · educational subset
              </div>
              <div
                style={{
                  marginTop: 18,
                  padding: "10px 12px",
                  borderRadius: 12,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${TOKENS.colors.border}`,
                  fontSize: 16,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                scored for textbook-like clarity, not just filtered for junk
              </div>
            </Card>
          </div>

          {/* Card D: better scores */}
          <div
            style={{
              position: "absolute",
              left: 1440,
              top: 98,
              width: 282,
              height: 280,
              opacity: producedP * eduBarsP,
              transform: `translateY(${interpolate(producedP, [0, 1], [16, 0])}px)`,
            }}
          >
            <Card tone="cyan" padding={20} style={{ height: "100%", boxSizing: "border-box" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                MODELS TRAINED ON IT
              </div>
              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { label: "Knowledge", p: knowledgeBar },
                  { label: "Reasoning", p: reasoningBar },
                ].map((item) => (
                  <div key={item.label}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                        marginBottom: 7,
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ color: TONE_STYLES.emerald.main }}>↑ better</span>
                    </div>
                    <div
                      style={{
                        height: 14,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.07)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${30 + item.p * 62}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.cyan.main,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontSize: 15,
                  lineHeight: 1.3,
                  color: TOKENS.colors.textMuted,
                }}
              >
                on knowledge and reasoning tests
              </div>
            </Card>
          </div>

          {/* Tokenizer panel */}
          {frame >= tokenizerCue ? (
            <div
              style={{
                position: "absolute",
                left: 38,
                top: 422,
                width: 1684,
                height: 330,
                opacity: tokenizerP,
                transform: `translateY(${interpolate(tokenizerP, [0, 1], [16, 0])}px)`,
              }}
            >
              <Card tone="cyan" padding={24} style={{ height: "100%", boxSizing: "border-box" }}>
                <div style={{ display: "flex", height: "100%", gap: 32 }}>
                  {/* Left: vocab */}
                  <div style={{ width: 404, flexShrink: 0 }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      TOKENIZER MATTERS
                    </div>
                    <div
                      style={{
                        marginTop: 10,
                        display: "flex",
                        alignItems: "baseline",
                        gap: 8,
                        transform: `scale(${interpolate(vocabP, [0, 1], [0.9, 1])})`,
                        transformOrigin: "left center",
                        opacity: vocabP,
                      }}
                    >
                      <span style={{ fontSize: 30, color: TOKENS.colors.textMuted }}>≈</span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 58,
                          fontWeight: 800,
                          lineHeight: 1,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {vocabCount}K
                      </span>
                    </div>
                    <div style={{ marginTop: 6, fontSize: 22, color: TOKENS.colors.textSecondary }}>
                      subword tokens in the vocabulary
                    </div>
                    <div
                      style={{
                        marginTop: 16,
                        padding: "10px 12px",
                        borderRadius: 12,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1px solid ${TONE_STYLES.amber.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        lineHeight: 1.35,
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      Same word count can mean a very different compute bill.
                    </div>
                  </div>

                  {/* Right: tokenization examples */}
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 18 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 16,
                        padding: "14px 18px",
                        borderRadius: 16,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1px solid ${TOKENS.colors.border}`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 30,
                          fontWeight: 800,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        unbelievable
                      </span>
                      <span style={{ fontSize: 28, color: TONE_STYLES.cyan.main }}>→</span>
                      <div style={{ display: "flex", gap: 8 }}>
                        {["un", "believ", "able"].map((piece, idx) => (
                          <span
                            key={piece}
                            style={{
                              padding: "6px 14px",
                              borderRadius: 10,
                              backgroundColor: TONE_STYLES.cyan.bg,
                              border: `1px solid ${TONE_STYLES.cyan.border}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 26,
                              fontWeight: 800,
                              color: TONE_STYLES.cyan.main,
                              opacity: progressBetween(
                                frame,
                                splitCue + idx * 5,
                                splitCue + 10 + idx * 5
                              ),
                              transform: `translateX(${interpolate(
                                progressBetween(frame, splitCue + idx * 5, splitCue + 12 + idx * 5),
                                [0, 1],
                                [-8, 0]
                              )}px)`,
                            }}
                          >
                            {piece}
                          </span>
                        ))}
                      </div>
                      <span
                        style={{
                          marginLeft: "auto",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: TOKENS.colors.textMuted,
                          opacity: splitP,
                        }}
                      >
                        one word → 3 tokens
                      </span>
                    </div>

                    <div style={{ display: "flex", gap: 18, flex: 1 }}>
                      {[
                        {
                          label: "SAMPLE A",
                          tokens: TOKEN_SAMPLE_A,
                          p: sampleAP,
                          cost: 32,
                          tone: "cyan" as const,
                        },
                        {
                          label: "SAMPLE B",
                          tokens: TOKEN_SAMPLE_B,
                          p: sampleBP,
                          cost: 84,
                          tone: "rose" as const,
                        },
                      ].map((sample) => {
                        const tone = TONE_STYLES[sample.tone];
                        return (
                          <div
                            key={sample.label}
                            style={{
                              flex: 1,
                              opacity: sample.p,
                              transform: `translateY(${interpolate(sample.p, [0, 1], [10, 0])}px)`,
                              padding: "14px 16px",
                              borderRadius: 16,
                              backgroundColor: TOKENS.colors.surfaceMuted,
                              border: `1px solid ${TOKENS.colors.border}`,
                              display: "flex",
                              flexDirection: "column",
                              gap: 8,
                            }}
                          >
                            <div
                              style={{
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 14,
                                fontWeight: 800,
                                color: tone.main,
                              }}
                            >
                              <span>{sample.label}</span>
                              <span>{sample.tokens.length} tokens</span>
                            </div>
                            <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                              {sample.tokens.map((tk, i) => (
                                <span
                                  key={`${sample.label}-${i}`}
                                  style={{
                                    padding: "3px 8px",
                                    borderRadius: 6,
                                    backgroundColor: "rgba(255,255,255,0.07)",
                                    border: `1px solid ${TOKENS.colors.border}`,
                                    fontFamily: TOKENS.fonts.mono,
                                    fontSize: 14,
                                    fontWeight: 700,
                                    color: TOKENS.colors.textSecondary,
                                  }}
                                >
                                  {tk}
                                </span>
                              ))}
                            </div>
                            <div style={{ marginTop: "auto" }}>
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 13,
                                  fontWeight: 700,
                                  color: TOKENS.colors.textMuted,
                                  marginBottom: 5,
                                }}
                              >
                                <span>compute cost</span>
                                <span style={{ color: tone.main }}>
                                  {Math.round(sample.cost * costP)} units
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
                                    width: `${sample.cost * costP}%`,
                                    height: "100%",
                                    borderRadius: 999,
                                    backgroundColor: tone.main,
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Takeaway strip */}
          {frame >= betterCue ? (
            <div
              style={{
                position: "absolute",
                top: 810,
                left: 0,
                width: CANVAS_W,
                display: "flex",
                justifyContent: "center",
                opacity: takeawayP,
                transform: `translateY(${interpolate(takeawayP, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "18px 36px",
                  borderRadius: 999,
                  backgroundColor: "rgba(28, 40, 66, 0.94)",
                  border: `1.5px solid ${
                    cheapestP > 0.05 ? TONE_STYLES.amber.main : TONE_STYLES.amber.border
                  }`,
                  boxShadow:
                    cheapestP > 0.05
                      ? `0 0 36px ${TONE_STYLES.amber.glow}`
                      : "0 12px 28px rgba(0,0,0,0.25)",
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  whiteSpace: "nowrap",
                }}
              >
                <span>In pretraining, better data is often the</span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 44,
                    fontWeight: 700,
                    color: TONE_STYLES.amber.main,
                    transform: `scale(${interpolate(cheapestP, [0, 1], [1, 1.08])})`,
                    display: "inline-block",
                  }}
                >
                  cheapest
                </span>
                <span>performance gain.</span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};

const StepHeader: React.FC<{
  index: string;
  title: string;
  tone: "amber" | "cyan" | "emerald";
}> = ({ index, title, tone }) => {
  const t = TONE_STYLES[tone];
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span
        style={{
          padding: "3px 10px",
          borderRadius: 999,
          backgroundColor: t.bg,
          border: `1px solid ${t.border}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          color: t.main,
        }}
      >
        {index}
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: t.main,
        }}
      >
        {title}
      </span>
    </div>
  );
};
