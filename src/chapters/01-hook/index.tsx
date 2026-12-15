import React from "react";
import { CheckCircle2 } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { timeline } from "../../lib/timeline";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Card, SceneBeat, SectionTitle, StatCallout } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;
const CANVAS_H = 972;

const SENTENCE_TOKENS = ["The", "cat", "sat", "on", "the"];
const RIBBON_TOKENS = [
  "The",
  "cat",
  "sat",
  "on",
  "the",
  "mat",
  "so",
  "the",
  "cat",
  "slept",
  "and",
  "then",
  "woke",
  "up",
  "again",
  "today",
];

const PROBABILITIES = [
  { token: "mat", value: 62, tone: "cyan" as const, animated: true },
  { token: "floor", value: 14, tone: "neutral" as const, animated: false },
  { token: "sofa", value: 9, tone: "neutral" as const, animated: false },
];

const CAPABILITIES = [
  { label: "knowledge", center: 610, fallback: 499, tone: "cyan" as const },
  { label: "fluency", center: 870, fallback: 519, tone: "cyan" as const },
  { label: "reasoning", center: 1130, fallback: 544, tone: "emerald" as const },
];

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const beat = clipRange(firstClip, chapter.startFrame, 0, chapter.durationInFrames);
  const predictCue = cueFrame(firstClip, "predict", 109, chapter.startFrame, 0);
  const pretrainingCue = cueFrame(firstClip, "pretraining", 422, chapter.startFrame);
  const engineeringCue = cueFrame(firstClip, "engineering", 659, chapter.startFrame);
  const keepingCue = cueFrame(firstClip, "keeping", 696, chapter.startFrame);

  const knowledgeCue = cueFrame(firstClip, "knowledge", 499, chapter.startFrame);
  const fluencyCue = cueFrame(firstClip, "fluency", 519, chapter.startFrame);
  const reasoningCue = cueFrame(firstClip, "reasoning", 544, chapter.startFrame);
  const capabilityCues = [knowledgeCue, fluencyCue, reasoningCue];

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const predictP = springAt(frame, fps, predictCue, { damping: 14, stiffness: 180, mass: 0.8 });
  const promptP = springAt(frame, fps, pretrainingCue, {
    damping: 18,
    stiffness: 140,
    mass: 0.9,
  });
  const engineerP = springAt(frame, fps, engineeringCue, {
    damping: 15,
    stiffness: 170,
    mass: 0.8,
  });
  const scaleP = springAt(frame, fps, keepingCue, {
    damping: 12,
    stiffness: 190,
    mass: 0.75,
  });

  const matFill = Math.max(0, Math.min(1, predictP)) * 62;
  const matPercent = Math.round(matFill);
  const ribbonShift = -((Math.max(0, frame - pretrainingCue) * 1.4) % 620);
  const cursorBlink = 0.25 + 0.75 * (Math.sin(frame * 0.22) * 0.5 + 0.5);
  const cardScale = interpolate(promptP, [0, 1], [1, 0.86]);
  const cardShiftY = interpolate(promptP, [0, 1], [0, -318]);
  const titleOpacity = fadeTitle(frame, pretrainingCue);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={predictCue} volume={0.3} />
      <Sfx name="slide" from={pretrainingCue} durationInFrames={28} volume={0.22} />
      <Sfx name="tick-digital" from={knowledgeCue} volume={0.14} />
      <Sfx name="tick-digital" from={fluencyCue} volume={0.14} />
      <Sfx name="tick-digital" from={reasoningCue} volume={0.14} />
      <Sfx name="data-blip" from={engineeringCue} volume={0.26} />
      <Sfx name="chime-positive" from={keepingCue} durationInFrames={42} volume={0.22} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* Hero title — fades away once the prediction card compacts upward */}
          <div
            style={{
              position: "absolute",
              top: 242,
              left: 0,
              width: CANVAS_W,
              display: "flex",
              justifyContent: "center",
              opacity: 1 - titleOpacity,
              transform: `translateY(${interpolate(titleOpacity, [0, 1], [0, -16])}px)`,
            }}
          >
            <SectionTitle
              eyebrow="PRETRAINING"
              title={timeline.title}
              tone="cyan"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Next-token prediction card: centered at frame 0, compacts upward on "pretraining" */}
          <div
            style={{
              position: "absolute",
              left: 380,
              top: 360,
              width: 1000,
              transform: `translateY(${cardShiftY}px) scale(${cardScale})`,
              transformOrigin: "center top",
            }}
          >
            <Card
              tone="cyan"
              glow
              padding={32}
              style={{
                width: 1000,
                height: 372,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                <span>NEXT-TOKEN PREDICTION</span>
                <span style={{ color: TOKENS.colors.textMuted }}>position 6 / 6</span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 9,
                }}
              >
                {SENTENCE_TOKENS.map((token) => (
                  <div
                    key={token}
                    style={{
                      width: 132,
                      height: 72,
                      borderRadius: 16,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `1.5px solid ${TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 28,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {token}
                  </div>
                ))}
                <div
                  style={{
                    width: 150,
                    height: 72,
                    borderRadius: 16,
                    backgroundColor:
                      predictP > 0.02 ? TONE_STYLES.emerald.bg : "rgba(56, 189, 248, 0.08)",
                    border: `2px solid ${
                      predictP > 0.02 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border
                    }`,
                    boxShadow:
                      predictP > 0.02
                        ? `0 0 26px ${TONE_STYLES.emerald.glow}`
                        : `0 0 18px ${TONE_STYLES.cyan.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 28,
                    fontWeight: 800,
                    color:
                      predictP > 0.02 ? TONE_STYLES.emerald.main : TOKENS.colors.textPrimary,
                  }}
                >
                  {predictP > 0.02 ? (
                    "mat"
                  ) : (
                    <>
                      <span style={{ opacity: cursorBlink }}>▌</span>
                    </>
                  )}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 26,
                }}
              >
                {PROBABILITIES.map((item) => {
                  const tone = TONE_STYLES[item.tone];
                  const fillWidth = item.animated
                    ? matFill
                    : item.value;
                  const pctLabel = item.animated ? `${matPercent}%` : `${item.value}%`;
                  return (
                    <div key={item.token} style={{ width: 280 }}>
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
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 21,
                            fontWeight: 700,
                            color:
                              item.animated && predictP > 0.02
                                ? TONE_STYLES.cyan.main
                                : TOKENS.colors.textSecondary,
                          }}
                        >
                          {item.token}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 22,
                            fontWeight: 800,
                            color:
                              item.animated && predictP > 0.02
                                ? TONE_STYLES.cyan.main
                                : TOKENS.colors.textMuted,
                          }}
                        >
                          {pctLabel}
                        </span>
                      </div>
                      <div
                        style={{
                          width: "100%",
                          height: 18,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.07)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${fillWidth}%`,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: item.animated && predictP > 0.02 ? TONE_STYLES.cyan.main : tone.main,
                            opacity: item.animated && predictP <= 0.02 ? 0.25 : 0.9,
                            boxShadow:
                              item.animated && predictP > 0.02
                                ? `0 0 18px ${TONE_STYLES.cyan.glow}`
                                : "none",
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Definition strip — appears on "pretraining" */}
          {frame >= pretrainingCue ? (
            <div
              style={{
                position: "absolute",
                top: 394,
                left: 0,
                width: CANVAS_W,
                display: "flex",
                justifyContent: "center",
                ...slideUpStyle(frame, fps, pretrainingCue, 18),
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "16px 32px",
                  borderRadius: 999,
                  backgroundColor: "rgba(28, 40, 66, 0.92)",
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  PRETRAINING
                </span>
                <span style={{ fontSize: 26, color: TOKENS.colors.textMuted }}>=</span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  next-token prediction at scale
                </span>
              </div>
            </div>
          ) : null}

          {/* Continuous token ribbon — keeps the beat alive between cues */}
          {frame >= pretrainingCue ? (
            <div
              style={{
                position: "absolute",
                top: 486,
                left: 250,
                width: 1260,
                height: 34,
                overflow: "hidden",
                WebkitMaskImage:
                  "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  gap: 10,
                  transform: `translateX(${ribbonShift}px)`,
                  whiteSpace: "nowrap",
                }}
              >
                {RIBBON_TOKENS.concat(RIBBON_TOKENS).map((token, idx) => (
                  <span
                    key={`${token}-${idx}`}
                    style={{
                      padding: "4px 12px",
                      borderRadius: 8,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 600,
                      color:
                        idx % 4 === 0
                          ? TONE_STYLES.cyan.main
                          : TOKENS.colors.textSecondary,
                    }}
                  >
                    {token}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {/* Capability pills — knowledge, fluency, reasoning */}
          {CAPABILITIES.map((item, idx) => {
            const cue = capabilityCues[idx];
            const p = springAt(frame, fps, cue, { damping: 16, stiffness: 170, mass: 0.8 });
            if (p <= 0.01) {
              return null;
            }
            const tone = TONE_STYLES[item.tone];
            return (
              <div
                key={item.label}
                style={{
                  position: "absolute",
                  top: 544,
                  left: item.center,
                  transform: `translateX(-50%) translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                  opacity: p,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: tone.bg,
                    border: `1.5px solid ${tone.border}`,
                    color: tone.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: "0.03em",
                  }}
                >
                  <CheckCircle2 size={19} />
                  {item.label}
                </span>
              </div>
            );
          })}

          {/* Three scale stats — spring in on "engineering" */}
          {frame >= engineeringCue ? (
            <div
              style={{
                position: "absolute",
                top: 628,
                left: 0,
                width: CANVAS_W,
                display: "flex",
                justifyContent: "center",
                gap: 32,
                opacity: engineerP,
                transform: `translateY(${interpolate(engineerP, [0, 1], [22, 0])}px)`,
              }}
            >
              <StatCallout
                label="LLAMA 3 · DATA SCALE"
                value="15.6T"
                detail="tokens · 405B flagship"
                tone="amber"
                style={{
                  width: 440,
                  height: 154,
                  justifyContent: "center",
                  border: `2px solid ${
                    scaleP > 0.02 ? TONE_STYLES.rose.main : TONE_STYLES.amber.border
                  }`,
                  boxShadow:
                    scaleP > 0.02
                      ? `0 0 36px ${TONE_STYLES.rose.glow}, 0 14px 32px rgba(0,0,0,0.28)`
                      : undefined,
                }}
              />
              <StatCallout
                label="COMPUTE CLUSTER"
                value="16K H100s"
                detail="GPUs · one pretraining run"
                tone="cyan"
                style={{
                  width: 440,
                  height: 154,
                  justifyContent: "center",
                  border: `2px solid ${
                    scaleP > 0.02 ? TONE_STYLES.rose.main : TONE_STYLES.cyan.border
                  }`,
                  boxShadow:
                    scaleP > 0.02
                      ? `0 0 36px ${TONE_STYLES.rose.glow}, 0 14px 32px rgba(0,0,0,0.28)`
                      : undefined,
                }}
              />
              <StatCallout
                label="RELIABILITY SNAPSHOT"
                value="54 days"
                detail="frontier run · Llama 3"
                tone="emerald"
                style={{
                  width: 440,
                  height: 154,
                  justifyContent: "center",
                  border: `2px solid ${
                    scaleP > 0.02 ? TONE_STYLES.rose.main : TONE_STYLES.emerald.border
                  }`,
                  boxShadow:
                    scaleP > 0.02
                      ? `0 0 36px ${TONE_STYLES.rose.glow}, 0 14px 32px rgba(0,0,0,0.28)`
                      : undefined,
                }}
              />
            </div>
          ) : null}

          {/* Handwritten scale warning — lands early enough to settle before the sting */}
          {frame >= keepingCue ? (
            <div
              style={{
                position: "absolute",
                top: 802,
                left: 0,
                width: CANVAS_W,
                textAlign: "center",
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 44,
                fontWeight: 700,
                color: TONE_STYLES.amber.main,
                opacity: scaleP,
                transform: `translateY(${interpolate(scaleP, [0, 1], [10, 0])}px) rotate(-1.5deg)`,
              }}
            >
              simple loop, brutal scale
            </div>
          ) : null}

        </div>
      </SceneBeat>
    </Stage>
  );
};

const fadeTitle = (frame: number, cue: number): number => {
  return interpolate(frame, [cue - 6, cue + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};
