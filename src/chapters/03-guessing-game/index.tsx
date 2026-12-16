import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FileText, Scale } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import { SvgPathDraw } from "../../ui/diagrams";
import type { ChapterComponentProps } from "../index";

type BoardRow = {
  name: string;
  score: number;
  tone: SemanticTone;
  note: string;
};

const BOARD_ROWS: BoardRow[] = [
  { name: "Model A", score: 82, tone: "emerald", note: "confident" },
  { name: "Model B", score: 80, tone: "cyan", note: "confident" },
  { name: "Abstain", score: 0, tone: "rose", note: "honest · zero" },
];

const EPIDEMIC_ANSWERS = [
  "1919",
  "42%",
  "Article 7",
  "Yes",
  "3.2M",
  "Never",
  "10 days",
  "§ 12",
  "Probably",
];

const AnswerRow: React.FC<{
  answer: string;
  points: string;
  tag: string;
  tone: SemanticTone;
  glow?: number;
}> = ({ answer, points, tag, tone, glow = 0 }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        height: 92,
        padding: "0 18px",
        borderRadius: 14,
        backgroundColor: glow > 0.01 ? `rgba(245, 158, 11, ${0.06 + glow * 0.08})` : t.bg,
        border: `1.5px solid ${t.border}`,
        boxShadow: glow > 0.01 ? `0 0 26px ${t.glow}` : "none",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 25,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
          }}
        >
          {answer}
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: t.main,
          }}
        >
          {tag}
        </span>
      </div>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 800,
          color: t.main,
          whiteSpace: "nowrap",
        }}
      >
        {points}
      </span>
    </div>
  );
};

export const GuessingGameChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const researchersCue = cueFrame(clip, "researchers", 109, chapter.startFrame);
  const binaryCue = cueFrame(clip, "binary", 306, chapter.startFrame);
  const pushesCue = cueFrame(clip, "pushes", 441, chapter.startFrame);
  const benchmarksCue = cueFrame(clip, "benchmarks", 566, chapter.startFrame);
  const confidentCue = cueFrame(clip, "confident", 881, chapter.startFrame);
  const epidemicCue = cueFrame(clip, "epidemic", 995, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const researchP = springAt(frame, fps, researchersCue, { damping: 18, stiffness: 140 });
  const moveP = springAt(frame, fps, binaryCue, { damping: 18, stiffness: 110 });
  const mapP = springAt(frame, fps, binaryCue + 3, { damping: 18, stiffness: 130 });
  const curveP = progressBetween(frame, binaryCue + 4, binaryCue + 40);
  const coinFlipP = progressBetween(frame, pushesCue, pushesCue + 16);
  const guessP = springAt(frame, fps, pushesCue + 6, { damping: 17, stiffness: 160 });
  const boardP = springAt(frame, fps, benchmarksCue, { damping: 18, stiffness: 130 });
  const gaugeP = springAt(frame, fps, confidentCue, { damping: 16, stiffness: 140 });
  const rowGlow = progressBetween(frame, confidentCue, confidentCue + 14);
  const gridP = springAt(frame, fps, confidentCue + 8, { damping: 18, stiffness: 160 });
  const quoteP = springAt(frame, fps, epidemicCue + 10, { damping: 17, stiffness: 130 });

  const sheetLeft = interpolate(moveP, [0, 1], [600, 20]);
  const sheetTop = interpolate(moveP, [0, 1], [190, 90]);
  const sheetScale = interpolate(moveP, [0, 1], [1, 0.82]);
  const tabLeft = interpolate(moveP, [0, 1], [600, 20]);
  const tabTop = interpolate(moveP, [0, 1], [110, 0]);
  const tabScale = interpolate(moveP, [0, 1], [1, 0.9]);

  const coinScaleY = Math.max(0.08, Math.abs(Math.cos(coinFlipP * Math.PI)));
  const showGuess = coinFlipP >= 0.5;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      <Sfx name="page-turn" from={researchersCue} volume={0.22} />
      <Sfx name="magnetic-snap" from={binaryCue} volume={0.24} />
      <Sfx name="tick-digital" from={pushesCue} volume={0.24} />
      <Sfx name="slide" from={benchmarksCue} volume={0.18} />
      <Sfx name="scale-up" from={confidentCue} durationInFrames={28} volume={0.24} />
      <Sfx name="riser-short" from={confidentCue + 8} durationInFrames={36} volume={0.18} />
      <Sfx name="thud-low" from={epidemicCue} volume={0.2} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Source tab */}
          {researchP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: tabLeft,
                top: tabTop,
                width: 560,
                height: 64,
                transform: `scale(${tabScale})`,
                transformOrigin: "top left",
                opacity: researchP,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "0 20px",
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
              }}
            >
              <FileText size={24} color={TOKENS.colors.accent} strokeWidth={2} />
              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Why Language Models Hallucinate
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  OpenAI · 2025 · arXiv:2509.04664
                </span>
              </div>
            </div>
          ) : null}

          {/* Exam sheet */}
          <div
            style={{
              position: "absolute",
              left: sheetLeft,
              top: sheetTop,
              width: 560,
              height: 540,
              transform: `scale(${sheetScale})`,
              transformOrigin: "top left",
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.amber.border}`,
              borderRadius: 18,
              padding: "24px 28px",
              boxShadow: "0 26px 56px rgba(0, 0, 0, 0.42)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 22,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                EXAM 04
              </span>
              <span
                style={{
                  padding: "5px 12px",
                  borderRadius: 999,
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  backgroundColor: TONE_STYLES.rose.bg,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                BINARY GRADING
              </span>
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOKENS.colors.textMuted,
              }}
            >
              QUESTION
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 31,
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              When did the treaty take effect?
            </div>

            <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 12 }}>
              <AnswerRow
                answer="I don't know"
                points="0 points"
                tag="honest"
                tone="neutral"
              />
              <AnswerRow
                answer="Confident guess"
                points="0 or 1 point"
                tag="gamble"
                tone="amber"
                glow={rowGlow}
              />
            </div>

            <div
              style={{
                marginTop: 20,
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontSize: 17,
                color: TOKENS.colors.textSecondary,
              }}
            >
              <Scale size={18} color={TOKENS.colors.accentRose} strokeWidth={2.2} />
              Only the final answer is scored.
            </div>

            <div
              style={{
                position: "absolute",
                right: 26,
                bottom: 22,
                transform: "rotate(-7deg)",
                padding: "6px 16px",
                border: `3px solid ${TOKENS.colors.accentRose}`,
                borderRadius: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 900,
                letterSpacing: "0.14em",
                color: TOKENS.colors.accentRose,
                opacity: researchP,
                backgroundColor: "rgba(251, 113, 133, 0.08)",
              }}
            >
              GRADER
            </div>
          </div>

          {/* Binary decision map */}
          {mapP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 540,
                top: 90,
                width: 540,
                height: 430,
                opacity: mapP,
                transform: `translateY(${interpolate(mapP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                BINARY CLASSIFICATION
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
                Is it fact or falsehood?
              </div>

              <div style={{ position: "relative", marginTop: 8, width: 540, height: 280 }}>
                <svg
                  width={540}
                  height={280}
                  viewBox="0 0 540 280"
                  style={{ position: "absolute", inset: 0, overflow: "visible" }}
                >
                  <SvgPathDraw
                    d="M 20 240 C 70 240 90 90 190 90 C 290 90 310 240 360 240"
                    progress={curveP}
                    tone="cyan"
                    strokeWidth={4}
                  />
                  <SvgPathDraw
                    d="M 180 240 C 230 240 250 90 350 90 C 450 90 470 240 520 240"
                    progress={curveP}
                    tone="rose"
                    strokeWidth={4}
                  />
                  <line
                    x1={270}
                    y1={70}
                    x2={270}
                    y2={250}
                    stroke={TOKENS.colors.borderStrong}
                    strokeWidth={2}
                    strokeDasharray="7 8"
                    opacity={curveP * 0.8}
                  />
                  <ellipse
                    cx={270}
                    cy={158}
                    rx={64}
                    ry={84}
                    fill="rgba(245, 158, 11, 0.12)"
                    stroke={TONE_STYLES.amber.main}
                    strokeWidth={1.5}
                    strokeDasharray="6 7"
                    opacity={curveP}
                  />
                </svg>

                <span
                  style={{
                    position: "absolute",
                    left: 58,
                    top: 38,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accent,
                    opacity: curveP,
                  }}
                >
                  FACT
                </span>
                <span
                  style={{
                    position: "absolute",
                    right: 58,
                    top: 38,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentRose,
                    opacity: curveP,
                  }}
                >
                  FALSEHOOD
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: 192,
                    top: 244,
                    width: 156,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentWarm,
                    opacity: curveP,
                  }}
                >
                  can&apos;t tell the difference
                </span>

                {/* Coin */}
                <div
                  style={{
                    position: "absolute",
                    left: 228,
                    top: 92,
                    width: 84,
                    height: 84,
                    borderRadius: "50%",
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `3px solid ${TOKENS.colors.accentWarm}`,
                    boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `scaleY(${coinScaleY})`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: showGuess ? 13 : 32,
                      fontWeight: 900,
                      letterSpacing: showGuess ? "0.08em" : "0",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    {showGuess ? "GUESS" : "?"}
                  </span>
                </div>
              </div>

              {guessP > 0.01 ? (
                <div
                  style={{
                    marginTop: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 18px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    opacity: guessP,
                    transform: `translateY(${interpolate(guessP, [0, 1], [10, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    GUESS
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    answer anyway →
                  </span>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Benchmark leaderboard */}
          {boardP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1120,
                top: 90,
                width: 600,
                height: 430,
                padding: "22px 24px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TOKENS.colors.border}`,
                boxShadow: "0 20px 44px rgba(0, 0, 0, 0.34)",
                opacity: boardP,
                transform: `translateY(${interpolate(boardP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  BENCHMARK SCORE
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  final answer only
                </span>
              </div>

              <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
                {BOARD_ROWS.map((row, i) => {
                  const t = TONE_STYLES[row.tone];
                  const local = progressBetween(
                    frame,
                    benchmarksCue + 4 + i * 6,
                    benchmarksCue + 34 + i * 6
                  );
                  return (
                    <div
                      key={row.name}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        height: 82,
                        padding: "0 14px",
                        borderRadius: 12,
                        backgroundColor: row.score === 0 ? "rgba(255,255,255,0.03)" : t.bg,
                        border: `1.5px solid ${t.border}`,
                        opacity: row.score === 0 ? 0.85 : 1,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          color: TOKENS.colors.textMuted,
                          width: 20,
                        }}
                      >
                        {i + 1}
                      </span>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "baseline",
                            justifyContent: "space-between",
                            marginBottom: 8,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 22,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                            }}
                          >
                            {row.name}
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 19,
                              fontWeight: 800,
                              color: t.main,
                            }}
                          >
                            {Math.round(row.score * local)}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: 10,
                            borderRadius: 999,
                            backgroundColor: "rgba(255, 255, 255, 0.07)",
                            border: `1px solid ${TOKENS.colors.border}`,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${row.score * local}%`,
                              height: "100%",
                              backgroundColor: t.main,
                              boxShadow: `0 0 14px ${t.glow}`,
                            }}
                          />
                        </div>
                      </div>
                      <span
                        style={{
                          width: 96,
                          textAlign: "right",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 12,
                          fontWeight: 700,
                          color: t.main,
                        }}
                      >
                        {row.note}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 16,
                  fontSize: 16,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Saying &quot;I don&apos;t know&quot; earns nothing. A guess at least has a chance.
              </div>
            </div>
          ) : null}

          {/* Stated-confidence gauge */}
          {gaugeP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 540,
                top: 560,
                width: 540,
                height: 210,
                padding: "18px 24px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                gap: 22,
                opacity: gaugeP,
                transform: `translateY(${interpolate(gaugeP, [0, 1], [14, 0])}px)`,
              }}
            >
              <div style={{ flexShrink: 0 }}>
                <Gauge percent={95} reveal={gaugeP} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Confidence is graded
                </span>
                <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  Calibration is not.
                </span>
                <span
                  style={{
                    marginTop: 4,
                    alignSelf: "flex-start",
                    padding: "5px 10px",
                    borderRadius: 999,
                    border: `1px solid ${TONE_STYLES.rose.border}`,
                    backgroundColor: TONE_STYLES.rose.bg,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  ABSTENTION SCORES 0
                </span>
              </div>
            </div>
          ) : null}

          {/* Epidemic grid */}
          {gridP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1120,
                top: 560,
                width: 600,
                height: 210,
                opacity: gridP,
                transform: `translateY(${interpolate(gridP, [0, 1], [14, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  EVERY QUESTION, AN ANSWER
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  guesses spread
                </span>
              </div>

              <div
                style={{
                  marginTop: 12,
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 8,
                }}
              >
                {EPIDEMIC_ANSWERS.map((answer, i) => {
                  const local = springAt(frame, fps, confidentCue + 12 + i * 2, {
                    damping: 16,
                    stiffness: 200,
                  });
                  return (
                    <div
                      key={`${answer}-${i}`}
                      style={{
                        height: 48,
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: `rgba(251, 113, 133, ${0.05 + local * (0.05 + i * 0.012)})`,
                        border: `1px solid ${TONE_STYLES.rose.border}`,
                        opacity: 0.35 + local * 0.65,
                        transform: `scale(${0.94 + local * 0.06})`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          color: local > 0.45 ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                        }}
                      >
                        {local > 0.45 ? answer : "?"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Bottom quote */}
          {quoteP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 815,
                width: 1720,
                minHeight: 108,
                boxSizing: "border-box",
                padding: "20px 34px",
                borderRadius: 14,
                backgroundColor: "rgba(251, 113, 133, 0.08)",
                borderLeft: `6px solid ${TOKENS.colors.accentRose}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 30,
                opacity: quoteP,
                transform: `translateY(${interpolate(quoteP, [0, 1], [12, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 600,
                  lineHeight: 1.3,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                “An epidemic of penalizing uncertainty.”
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  whiteSpace: "nowrap",
                }}
              >
                OpenAI, 2025
              </span>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};

const Gauge: React.FC<{ percent: number; reveal: number }> = ({ percent, reveal }) => {
  const size = 150;
  const strokeWidth = 13;
  const radius = (size - strokeWidth) / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const shown = percent * Math.max(0, Math.min(1, reveal));
  const dashOffset = circumference * (1 - shown / 100);
  const center = size / 2;

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke="rgba(255, 255, 255, 0.08)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={center}
        cy={center}
        r={radius}
        fill="none"
        stroke={TOKENS.colors.accentWarm}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={dashOffset}
        transform={`rotate(-90 ${center} ${center})`}
      />
      <text
        x={center}
        y={center + 10}
        textAnchor="middle"
        fill={TOKENS.colors.accentWarm}
        fontFamily={TOKENS.fonts.mono}
        fontSize={34}
        fontWeight={800}
      >
        {Math.round(shown)}%
      </text>
      <text
        x={center}
        y={center + 34}
        textAnchor="middle"
        fill={TOKENS.colors.textMuted}
        fontFamily={TOKENS.fonts.mono}
        fontSize={11}
        fontWeight={700}
      >
        STATED
      </text>
    </svg>
  );
};
