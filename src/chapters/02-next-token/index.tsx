import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Database, Search, ShieldCheck } from "lucide-react";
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
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import type { ChapterComponentProps } from "../index";

type Candidate = { label: string; pct: number; tone: SemanticTone };

const CANDIDATES: Candidate[] = [
  { label: "Sydney", pct: 62, tone: "amber" },
  { label: "Canberra", pct: 31, tone: "emerald" },
  { label: "Melbourne", pct: 5, tone: "cyan" },
  { label: "Perth", pct: 2, tone: "neutral" },
];

const LoopNode: React.FC<{
  label: string;
  left: number;
  top: number;
  progress: number;
  tone: SemanticTone;
}> = ({ label, left, top, progress, tone }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        position: "absolute",
        left,
        top,
        width: 170,
        padding: "9px 0",
        borderRadius: 999,
        textAlign: "center",
        fontFamily: TOKENS.fonts.mono,
        fontSize: 17,
        fontWeight: 800,
        letterSpacing: "0.08em",
        color: t.main,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [14, 0])}px)`,
      }}
    >
      {label}
    </div>
  );
};

export const NextTokenChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clipA = clips[0];
  const clipB = clips[1];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, 0, chapter.durationInFrames);

  const predictorCue = cueFrame(clipA, "predictor", 30, chapter.startFrame);
  const probabilityCue = cueFrame(clipA, "probability", 130, chapter.startFrame);
  const databaseCue = cueFrame(clipA, "database", 250, chapter.startFrame);
  const signalCue = cueFrame(clipA, "signal", 370, chapter.startFrame);
  const objectiveCue = cueFrame(clipA, "objective", 560, chapter.startFrame);

  const rewardsCue = cueFrame(clipB, "rewards", 20, chapter.startFrame);
  const fluentCue = cueFrame(clipB, "fluent", 70, chapter.startFrame);
  const targetsCue = cueFrame(clipB, "targets", 150, chapter.startFrame);
  const wrongCue = cueFrame(clipB, "wrong", 421, chapter.startFrame);
  const soundingCue = cueFrame(clipB, "sounding", 697, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end, { fadeInFrames: 0 });
  const windowB = sceneWindow(frame, beatB.start, beatB.end, { keepAtEnd: true });

  const loopP = progressBetween(frame, predictorCue, predictorCue + 34);
  const distP = springAt(frame, fps, probabilityCue, { damping: 18, stiffness: 130 });
  const verifyP = springAt(frame, fps, databaseCue, { damping: 18, stiffness: 140 });
  const crossP = progressBetween(frame, databaseCue + 8, databaseCue + 26);
  const signalP = springAt(frame, fps, signalCue, { damping: 18, stiffness: 140 });
  const objectiveP = springAt(frame, fps, objectiveCue, { damping: 17, stiffness: 150 });

  const rewardsP = springAt(frame, fps, rewardsCue, { damping: 16, stiffness: 170 });
  const fluentP = progressBetween(frame, fluentCue, fluentCue + 26);
  const targetsP = springAt(frame, fps, targetsCue, { damping: 18, stiffness: 130 });
  const wrongP = springAt(frame, fps, wrongCue, { damping: 13, stiffness: 200 });
  const takeawayP = springAt(frame, fps, wrongCue + 8, { damping: 17, stiffness: 150 });
  const soundingP = springAt(frame, fps, soundingCue, { damping: 15, stiffness: 170 });
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="amber">
      <Sfx name="data-blip" from={predictorCue} volume={0.24} />
      <Sfx name="slide" from={probabilityCue} volume={0.2} />
      <Sfx name="error-buzz" from={databaseCue} volume={0.16} />
      <Sfx name="tick-digital" from={signalCue} volume={0.24} />
      <Sfx name="chime-positive" from={objectiveCue} volume={0.2} />
      <Sfx name="tick-digital" from={rewardsCue} volume={0.24} />
      <Sfx name="marker-draw" from={fluentCue} volume={0.2} />
      <Sfx name="slide" from={targetsCue} volume={0.18} />
      <Sfx name="glitch-short" from={wrongCue} volume={0.16} />
      <Sfx name="chime-positive" from={wrongCue + 8} volume={0.2} />
      <Sfx name="marker-draw" from={soundingCue} volume={0.16} />

      {/* Beat 1 — the prediction loop */}
      <SceneBeat window={windowA}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div
            style={{
              position: "absolute",
              top: 42,
              left: "50%",
              width: 1200,
              transform: "translateX(-50%)",
              opacity: objectiveP,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: TOKENS.colors.accent,
            }}
          >
            OBJECTIVE · MAKE THE OBSERVED TEXT MORE PROBABLE
          </div>

          {/* Loop connectors (behind the prompt card so the cycle passes underneath) */}
          <svg
            width={1000}
            height={700}
            viewBox="0 0 1000 700"
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
          >
            <SvgLink
              x1={530}
              y1={120}
              x2={800}
              y2={300}
              progress={loopP}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={810}
              y1={380}
              x2={560}
              y2={565}
              progress={loopP}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={430}
              y1={590}
              x2={200}
              y2={245}
              progress={loopP}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={255}
              y1={218}
              x2={405}
              y2={160}
              progress={loopP}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
          </svg>

          {/* Prompt card */}
          <div
            style={{
              position: "absolute",
              left: 160,
              top: 260,
              width: 560,
              height: 170,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              borderRadius: 20,
              padding: "22px 26px",
              boxShadow: `0 0 36px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0,0,0,0.35)`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOKENS.colors.textMuted,
                marginBottom: 12,
              }}
            >
              PROMPT
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 4,
                fontFamily: TOKENS.fonts.display,
                fontSize: 38,
                fontWeight: 600,
                lineHeight: 1.2,
                color: TOKENS.colors.textPrimary,
              }}
            >
              <span>The capital of Australia is</span>
              <span
                style={{
                  display: "inline-block",
                  width: 3,
                  height: 38,
                  backgroundColor: TOKENS.colors.accent,
                  opacity: caretOn ? 1 : 0.15,
                }}
              />
            </div>
          </div>

          {/* Loop nodes */}
          <LoopNode
            label="PREDICT"
            left={400}
            top={90}
            progress={springAt(frame, fps, predictorCue, { damping: 16, stiffness: 170 })}
            tone="cyan"
          />
          <LoopNode
            label="SAMPLE"
            left={790}
            top={310}
            progress={springAt(frame, fps, predictorCue + 5, { damping: 16, stiffness: 170 })}
            tone="cyan"
          />
          <LoopNode
            label="APPEND"
            left={400}
            top={570}
            progress={springAt(frame, fps, predictorCue + 10, { damping: 16, stiffness: 170 })}
            tone="cyan"
          />
          <LoopNode
            label="REPEAT"
            left={80}
            top={200}
            progress={springAt(frame, fps, predictorCue + 15, { damping: 16, stiffness: 170 })}
            tone="cyan"
          />

          {/* Probability panel */}
          {distP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1040,
                top: 130,
                width: 640,
                height: 600,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TOKENS.colors.border}`,
                borderRadius: 22,
                padding: "24px 28px",
                opacity: distP,
                transform: `translateY(${interpolate(distP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                NEXT-WORD PROBABILITY
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  color: TOKENS.colors.textMuted,
                }}
              >
                model&apos;s estimate (illustrative)
              </div>

              <div
                style={{
                  marginTop: 24,
                  height: 380,
                  display: "flex",
                  alignItems: "flex-end",
                  gap: 22,
                }}
              >
                {CANDIDATES.map((c, i) => {
                  const t = TONE_STYLES[c.tone];
                  const local = progressBetween(
                    frame,
                    probabilityCue + 4 + i * 3,
                    probabilityCue + 34 + i * 3
                  );
                  return (
                    <div
                      key={c.label}
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 21,
                          fontWeight: 800,
                          color: t.main,
                          opacity: local,
                        }}
                      >
                        {Math.round(c.pct * local)}%
                      </span>
                      <div
                        style={{
                          width: "100%",
                          height: 300,
                          display: "flex",
                          alignItems: "flex-end",
                          borderRadius: 12,
                          backgroundColor: "rgba(255,255,255,0.04)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: "100%",
                            height: `${(c.pct / 100) * 300 * local}px`,
                            backgroundColor: t.bg,
                            borderTop: `3px solid ${t.main}`,
                            boxShadow: `0 0 22px ${t.glow}`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 17,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {c.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 18,
                  fontSize: 19,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                  textAlign: "center",
                }}
              >
                picks the most likely, not the truest
              </div>
            </div>
          ) : null}

          {/* Verification strip */}
          {verifyP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 160,
                top: 760,
                width: 780,
                height: 140,
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                padding: "16px 22px",
                opacity: verifyP,
                transform: `translateY(${interpolate(verifyP, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accentRose,
                  marginBottom: 12,
                }}
              >
                NOT IN THE LOOP
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                {[
                  { label: "database", Icon: Database },
                  { label: "fact check", Icon: ShieldCheck },
                  { label: "source lookup", Icon: Search },
                ].map(({ label, Icon }) => (
                  <div
                    key={label}
                    style={{
                      position: "relative",
                      display: "flex",
                      alignItems: "center",
                      gap: 9,
                      padding: "8px 14px",
                      borderRadius: 12,
                      border: `1px solid ${TOKENS.colors.border}`,
                      backgroundColor: "rgba(255,255,255,0.03)",
                    }}
                  >
                    <Icon size={20} color={TOKENS.colors.textMuted} strokeWidth={2} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      {label}
                    </span>
                    <div
                      style={{
                        position: "absolute",
                        left: 6,
                        right: 6,
                        top: "50%",
                        height: 2,
                        borderRadius: 999,
                        backgroundColor: TOKENS.colors.accentRose,
                        transform: `scaleX(${crossP})`,
                        transformOrigin: "left center",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Training signal panel */}
          {signalP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 980,
                top: 760,
                width: 700,
                height: 140,
                borderRadius: 18,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                padding: "16px 22px",
                opacity: signalP,
                transform: `translateY(${interpolate(signalP, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accent,
                  marginBottom: 6,
                }}
              >
                TRAINING SIGNAL
              </div>
              <div style={{ fontSize: 20, color: TOKENS.colors.textPrimary }}>
                was the next word likely in the text it saw?
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                loss = −log p(next token)
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* Beat 2 — plausible is not true */}
      <SceneBeat window={windowB}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div
            style={{
              position: "absolute",
              top: 128,
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              style={{
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TONE_STYLES.emerald.main,
              }}
            >
              NEXT-WORD LIKELIHOOD: HIGH
            </div>
            {rewardsP > 0.01 ? (
              <div
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: TONE_STYLES.rose.main,
                  opacity: rewardsP,
                  transform: `translateX(${interpolate(rewardsP, [0, 1], [-12, 0])}px)`,
                }}
              >
                FACT CHECK: NOT RUN
              </div>
            ) : null}
          </div>

          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 200,
              width: 1280,
              height: 230,
              transform: "translateX(-50%)",
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              borderRadius: 24,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 60px",
              boxShadow: `0 0 40px ${TONE_STYLES.cyan.glow}, 0 20px 46px rgba(0,0,0,0.35)`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 56,
                fontWeight: 600,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              Sydney is the capital of Australia.
            </div>

            {wrongP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  right: 44,
                  top: 38,
                  padding: "9px 20px",
                  border: `4px solid ${TOKENS.colors.accentRose}`,
                  borderRadius: 10,
                  color: TOKENS.colors.accentRose,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  fontWeight: 900,
                  letterSpacing: "0.14em",
                  opacity: wrongP,
                  transform: `scale(${interpolate(wrongP, [0, 1], [1.6, 1])}) rotate(-7deg)`,
                  backgroundColor: "rgba(251, 113, 133, 0.08)",
                }}
              >
                WRONG
              </div>
            ) : null}
          </div>

          {fluentP > 0.01 ? (
            <>
                <svg
                  width={900}
                  height={24}
                  viewBox="0 0 900 24"
                  style={{ position: "absolute", left: "50%", top: 356, transform: "translateX(-50%)" }}
                >
                  <SvgPathDraw
                    d="M 8 12 Q 450 24 892 10"
                    progress={fluentP}
                    tone="cyan"
                    strokeWidth={4}
                  />
                </svg>
                <div
                  style={{
                    position: "absolute",
                    left: 300,
                    top: 358,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 40,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    opacity: fluentP,
                    transform: "rotate(-2deg)",
                  }}
                >
                  fluent
                </div>
            </>
          ) : null}

          {targetsP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 80,
                top: 460,
                width: 1600,
                display: "flex",
                gap: 100,
                opacity: targetsP,
                transform: `translateY(${interpolate(targetsP, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  flex: 1,
                  height: 300,
                  borderRadius: 20,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2px solid ${wrongP > 0.01 ? TOKENS.colors.accentRose : TONE_STYLES.cyan.border}`,
                  padding: "22px 28px",
                  boxShadow: wrongP > 0.01 ? `0 0 36px ${TONE_STYLES.rose.glow}` : "none",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  PLAUSIBLE
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  high likelihood,
                  <br />
                  fluent and well-formed
                </div>
                <div
                  style={{
                    marginTop: 20,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(255,255,255,0.05)",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  the loss is satisfied
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  height: 300,
                  borderRadius: 20,
                  backgroundColor: "rgba(52, 211, 153, 0.05)",
                  border: `2px dashed ${TONE_STYLES.emerald.border}`,
                  padding: "22px 28px",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  TRUE
                </div>
                <div
                  style={{
                    marginTop: 18,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    lineHeight: 1.2,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  requires evidence
                  <br />
                  and verification
                </div>
                <div
                  style={{
                    marginTop: 20,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 14px",
                    borderRadius: 10,
                    border: `1.5px dashed ${TONE_STYLES.emerald.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  no evidence attached
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  top: 110,
                  width: 64,
                  height: 64,
                  transform: "translateX(-50%)",
                  borderRadius: "50%",
                  backgroundColor: TOKENS.colors.background,
                  border: `2px solid ${TOKENS.colors.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                }}
              >
                ≠
              </div>
            </div>
          ) : null}

          {takeawayP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 800,
                width: 1200,
                height: 90,
                transform: "translateX(-50%)",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 22,
                opacity: Math.min(1, takeawayP),
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Sounding right
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  color: TOKENS.colors.accentRose,
                }}
              >
                ≠
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                being right
              </span>
            </div>
          ) : null}

          {soundingP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 898,
                transform: `translateX(-50%) rotate(-2deg) translateY(${interpolate(
                  Math.min(1, soundingP),
                  [0, 1],
                  [10, 0]
                )}px)`,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 34,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                opacity: Math.min(1, soundingP),
                whiteSpace: "nowrap",
              }}
            >
              not the same skill
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
