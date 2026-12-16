import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bug, FileSearch } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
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

const CASE_TITLE = "Halden v. Merrick Systems";
const CASE_CITE = "412 F.3d 88 (11th Cir. 2019)";

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const inventCue = cueFrame(clip, "invent", 100, chapter.startFrame);
  const callCue = cueFrame(clip, "call", 340, chapter.startFrame);
  const strangerCue = cueFrame(clip, "stranger", 520, chapter.startFrame);
  const glitchCue = cueFrame(clip, "glitch", 590, chapter.startFrame);
  const rewardedCue = cueFrame(clip, "rewarded", 690, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const underline = progressBetween(frame, beat.start + 4, beat.start + 28);
  const stamp = springAt(frame, fps, inventCue, { damping: 14, stiffness: 210 });
  const reframe = springAt(frame, fps, callCue, { damping: 18, stiffness: 120 });
  const termIn = springAt(frame, fps, callCue + 2, { damping: 16, stiffness: 150 });
  const researchIn = springAt(frame, fps, strangerCue, { damping: 18, stiffness: 130 });
  const cross = progressBetween(frame, glitchCue, glitchCue + 20);
  const thesis = springAt(frame, fps, rewardedCue, { damping: 17, stiffness: 130 });
  const noteIn = springAt(frame, fps, rewardedCue + 12, { damping: 15, stiffness: 160 });

  const cardLeft = interpolate(reframe, [0, 1], [50, 24]);
  const cardTop = interpolate(reframe, [0, 1], [130, 56]);
  const cardScale = interpolate(reframe, [0, 1], [1, 0.52]);
  const termOpacity = Math.max(0, 1 - researchIn) * termIn;
  const promptOpacity = Math.max(0, 1 - reframe * 1.4);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="thud-low" from={inventCue} volume={0.3} />
      <Sfx name="glitch-short" from={callCue} volume={0.24} />
      <Sfx name="page-turn" from={strangerCue} volume={0.22} />
      <Sfx name="error-buzz" from={glitchCue} volume={0.18} />
      <Sfx name="chime-positive" from={rewardedCue} volume={0.24} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Prompt pill */}
          <div
            style={{
              position: "absolute",
              top: 40,
              left: "50%",
              transform: "translateX(-50%)",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(28, 40, 66, 0.9)",
              border: `1.5px solid ${TOKENS.colors.border}`,
              opacity: promptOpacity,
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 9,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: TONE_STYLES.cyan.bg,
                color: TOKENS.colors.accent,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              ?
            </span>
            <span style={{ fontSize: 23, color: TOKENS.colors.textSecondary }}>
              Find a court case on AI liability.
            </span>
          </div>

          {/* Fabricated case citation document */}
          <div
            style={{
              position: "absolute",
              top: cardTop,
              left: `${cardLeft}%`,
              width: 820,
              height: 330,
              transform: `translateX(-50%) scale(${cardScale})`,
              transformOrigin: "top center",
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              borderRadius: 18,
              padding: "28px 34px",
              boxShadow: "0 28px 60px rgba(0, 0, 0, 0.42)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accent,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  padding: "5px 12px",
                  borderRadius: 999,
                }}
              >
                CASE LAW
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  color: TOKENS.colors.textMuted,
                }}
              >
                No. 23-1147
              </span>
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 40,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              {CASE_TITLE}
            </div>

            <div style={{ position: "relative", marginTop: 10, display: "inline-block" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                {CASE_CITE}
              </span>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: -4,
                  height: 3,
                  width: `${underline * 100}%`,
                  backgroundColor: TOKENS.colors.accentWarm,
                  borderRadius: 999,
                }}
              />
            </div>

            <div
              style={{
                marginTop: 22,
                paddingTop: 16,
                borderTop: `1px solid ${TOKENS.colors.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 7,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                HOLDING
              </span>
              <span style={{ fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                The court held that automated systems owe a duty of care when their outputs are
                relied upon in professional settings.
              </span>
              <span style={{ fontSize: 17, color: TOKENS.colors.textMuted }}>
                Judge M. Ellison · Decided March 14, 2019
              </span>
            </div>

            {/* Fabricated stamp */}
            {stamp > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  right: 34,
                  top: 92,
                  padding: "10px 24px",
                  border: `4px solid ${TOKENS.colors.accentRose}`,
                  borderRadius: 10,
                  color: TOKENS.colors.accentRose,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 40,
                  fontWeight: 900,
                  letterSpacing: "0.14em",
                  opacity: stamp,
                  transform: `scale(${interpolate(stamp, [0, 1], [1.7, 1])}) rotate(-8deg)`,
                  backgroundColor: "rgba(251, 113, 133, 0.08)",
                }}
              >
                FABRICATED
              </div>
            ) : null}
          </div>

          {/* Giant term reveal */}
          {termIn > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 150,
                right: 90,
                width: 940,
                opacity: termOpacity,
                transform: `translateY(${interpolate(termIn, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: TOKENS.colors.accentRose,
                  marginBottom: 14,
                }}
              >
                THE PHENOMENON
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 96,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.045em",
                  color: TOKENS.colors.textPrimary,
                  whiteSpace: "nowrap",
                }}
              >
                HALLUCINATION
              </div>
              <div
                style={{
                  marginTop: 20,
                  width: 620,
                  height: 4,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accentRose,
                  opacity: 0.8,
                }}
              />
              <div
                style={{
                  marginTop: 20,
                  fontSize: 30,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                  maxWidth: 720,
                }}
              >
                confident text that is not grounded in fact
              </div>
            </div>
          ) : null}

          {/* Two audit cards */}
          {researchIn > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 250,
                left: "50%",
                width: 1540,
                transform: `translateX(-50%) translateY(${interpolate(researchIn, [0, 1], [26, 0])}px)`,
                opacity: researchIn,
                display: "flex",
                gap: 36,
              }}
            >
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  height: 270,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 22,
                  padding: "28px 32px",
                  overflow: "hidden",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Bug size={26} color={TOKENS.colors.accentWarm} strokeWidth={2.2} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    THE USUAL STORY
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 16,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  A bug waiting for a bigger model.
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 20,
                    lineHeight: 1.4,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  The assumption: scale fixes it, so we just need more parameters and more data.
                </div>

                {cross > 0.01 ? (
                  <>
                    <svg
                      width="100%"
                      height="100%"
                      viewBox="0 0 754 270"
                      preserveAspectRatio="none"
                      style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
                    >
                      <SvgPathDraw
                        d="M 30 28 L 724 242"
                        progress={cross}
                        tone="rose"
                        strokeWidth={5}
                      />
                      <SvgPathDraw
                        d="M 724 28 L 30 242"
                        progress={cross}
                        tone="rose"
                        strokeWidth={5}
                      />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        left: 32,
                        bottom: 24,
                        padding: "7px 14px",
                        borderRadius: 999,
                        border: `1.5px solid ${TOKENS.colors.accentRose}`,
                        backgroundColor: "rgba(19, 27, 46, 0.9)",
                        color: TOKENS.colors.accentRose,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        opacity: cross,
                      }}
                    >
                      NOT A RANDOM GLITCH
                    </div>
                  </>
                ) : null}
              </div>

              <div
                style={{
                  flex: 1,
                  height: 270,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 22,
                  padding: "28px 32px",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <FileSearch size={26} color={TOKENS.colors.accent} strokeWidth={2.2} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TOKENS.colors.accent,
                    }}
                  >
                    WHAT THE RESEARCH SAYS
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 16,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  The training and grading pipeline.
                </div>
                <div
                  style={{
                    marginTop: 12,
                    fontSize: 20,
                    lineHeight: 1.4,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  The objective rewards plausible text and confident answers, not verified truth.
                </div>
              </div>
            </div>
          ) : null}

          {/* Thesis banner */}
          {thesis > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 600,
                left: "50%",
                width: 1500,
                transform: `translateX(-50%) translateY(${interpolate(thesis, [0, 1], [22, 0])}px)`,
                opacity: thesis,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 26,
                }}
              >
                <div
                  style={{
                    width: 560,
                    padding: "22px 28px",
                    borderRadius: 18,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.cyan.main,
                      marginBottom: 8,
                    }}
                  >
                    TRAINED TO
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 46,
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    sound right
                  </div>
                </div>

                <div
                  style={{
                    width: 90,
                    height: 90,
                    borderRadius: "50%",
                    border: `2px solid ${TOKENS.colors.borderStrong}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 38,
                    color: TOKENS.colors.textSecondary,
                    backgroundColor: "rgba(28, 40, 66, 0.7)",
                  }}
                >
                  →
                </div>

                <div
                  style={{
                    width: 560,
                    padding: "22px 28px",
                    borderRadius: 18,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.amber.main,
                      marginBottom: 8,
                    }}
                  >
                    REWARDED FOR
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 46,
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    answering anyway
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 16,
                  textAlign: "right",
                  paddingRight: 90,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 42,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  opacity: noteIn,
                  transform: `rotate(-2deg) translateY(${interpolate(noteIn, [0, 1], [10, 0])}px)`,
                }}
              >
                even when it doesn&apos;t know
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
