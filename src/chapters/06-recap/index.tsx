import React from "react";
import { Check } from "lucide-react";
import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const FRAME_W = 1720;

const ROW_LEFT = 100;
const CARD_W = 480;
const CARD_H = 318;
const CARD_GAP = 40;
const CARD_TOPS = 286;

const STRIP_TOP = 660;
const STRIP_H = 96;
const STRIP_W = 1520;
const NODE_X = [240, 760, 1280];

type RecapCardDef = {
  key: string;
  index: string;
  title: string;
  subtitle: string;
  footer: string;
  tone: "cyan" | "emerald";
  litAt: "start" | "masks" | "validation";
};

const CARDS: RecapCardDef[] = [
  {
    key: "grammar",
    index: "01",
    title: "Grammar",
    subtitle: "Your schema, compiled into rules the decoder must follow.",
    footer: "schema → grammar",
    tone: "cyan",
    litAt: "start",
  },
  {
    key: "mask",
    index: "02",
    title: "Mask",
    subtitle: "Every token that would break the grammar is masked, step by step.",
    footer: "logits → mask",
    tone: "cyan",
    litAt: "masks",
  },
  {
    key: "validate",
    index: "03",
    title: "Validate",
    subtitle: "Ranges, totals, and business rules are checked in your app.",
    footer: "app-side checks",
    tone: "emerald",
    litAt: "validation",
  },
];

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const recapCue = cueFrame(clip, "recap", 26, chapter.startFrame);
  const masksCue = cueFrame(clip, "masks", 154, chapter.startFrame);
  const shapeCue = cueFrame(clip, "shape", 227, chapter.startFrame);
  const validationCue = cueFrame(clip, "validation", 577, chapter.startFrame);
  const threeCue = cueFrame(clip, "three", 636, chapter.startFrame);
  const mentalCue = cueFrame(clip, "mental", 684, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, { fadeInFrames: 0, keepAtEnd: true });

  const shapeSpring = springAt(frame, fps, shapeCue, { damping: 15, stiffness: 170, mass: 0.82 });
  const masksSpring = springAt(frame, fps, masksCue, { damping: 14, stiffness: 170, mass: 0.82 });
  const validationSpring = springAt(frame, fps, validationCue, { damping: 14, stiffness: 170, mass: 0.82 });

  const stripProgress = progressBetween(frame, validationCue + 4, validationCue + 32);
  const stripOpacity = fadeIn(frame, validationCue, 10);
  const stripDrop = interpolate(stripOpacity, [0, 1], [14, 0]);

  const threeIn = fadeIn(frame, threeCue, 12);
  const mentalIn = fadeIn(frame, mentalCue, 12);

  const litAmounts: Record<RecapCardDef["litAt"], number> = {
    start: 1,
    masks: clamp01(masksSpring),
    validation: clamp01(validationSpring),
  };

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={recapCue} volume={0.26} />
      <Sfx name="camera-shutter" from={shapeCue} volume={0.26} />
      <Sfx name="success-ding" from={validationCue} volume={0.28} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
          {/* Spacious single-line title (no subtitle) */}
          <div style={{ position: "absolute", left: 0, top: 8, width: FRAME_W }}>
            <SectionTitle title="The mental model" tone="emerald" style={{ marginBottom: 0 }} />
          </div>

          {/* SHAPE ✓ / TRUTH ? split stamp settling above the row */}
          {frame >= shapeCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 124,
                width: FRAME_W,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "stretch",
                  opacity: clamp01(shapeSpring),
                  transform: `translateY(${interpolate(shapeSpring, [0, 1], [-24, 0])}px) scale(${interpolate(
                    shapeSpring,
                    [0, 1],
                    [1.14, 1]
                  )}) rotate(-1.5deg)`,
                  transformOrigin: "center center",
                  filter: `drop-shadow(0 14px 28px rgba(0,0,0,0.36))`,
                }}
              >
                <div
                  style={{
                    height: 96,
                    boxSizing: "border-box",
                    padding: "0 30px",
                    borderRadius: "22px 0 0 22px",
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2.5px solid ${TONE_STYLES.emerald.main}`,
                    borderRight: "none",
                    boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <Check size={40} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 40,
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: TONE_STYLES.emerald.main,
                      whiteSpace: "nowrap",
                    }}
                  >
                    SHAPE ✓
                  </span>
                </div>
                <div
                  style={{
                    height: 96,
                    boxSizing: "border-box",
                    padding: "0 30px",
                    borderRadius: "0 22px 22px 0",
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2.5px solid ${TONE_STYLES.amber.main}`,
                    boxShadow: `0 0 34px ${TONE_STYLES.amber.glow}`,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 40,
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: TONE_STYLES.amber.main,
                      whiteSpace: "nowrap",
                    }}
                  >
                    TRUTH ?
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Three centered cards */}
          {CARDS.map((card, i) => {
            const pop = springAt(frame, fps, recapCue + i * 5, { damping: 16, stiffness: 175, mass: 0.8 });
            const popClamped = clamp01(pop);
            const tone = TONE_STYLES[card.tone];
            const lit = litAmounts[card.litAt];
            const checkSpring = springAt(frame, fps, validationCue + 4 + i * 8, {
              damping: 14,
              stiffness: 195,
              mass: 0.7,
            });
            const checkOn = frame >= validationCue + 4 + i * 8;

            return (
              <div
                key={card.key}
                style={{
                  position: "absolute",
                  left: ROW_LEFT + i * (CARD_W + CARD_GAP),
                  top: CARD_TOPS,
                  width: CARD_W,
                  height: CARD_H,
                  boxSizing: "border-box",
                  borderRadius: 28,
                  padding: "30px 32px",
                  display: "flex",
                  flexDirection: "column",
                  border: `2px solid ${interpolateColors(lit, [0, 1], [TOKENS.colors.borderStrong, tone.main])}`,
                  backgroundColor: interpolateColors(lit, [0, 1], [TOKENS.colors.surfaceMuted, tone.bg]),
                  boxShadow: `0 0 ${Math.round(46 * lit)}px ${tone.glow}, 0 18px 40px rgba(0,0,0,0.32)`,
                  opacity: popClamped,
                  transform: `translateY(${interpolate(pop, [0, 1], [24, 0]) + (1 - lit) * 4}px) scale(${interpolate(
                    pop,
                    [0, 1],
                    [0.92, 1]
                  )})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 38 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: "0.16em",
                      color: lit > 0.4 ? tone.main : TOKENS.colors.textMuted,
                    }}
                  >
                    {card.index}
                  </span>
                  {checkOn ? (
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `2px solid ${TONE_STYLES.emerald.main}`,
                        boxShadow: `0 0 16px ${TONE_STYLES.emerald.glow}`,
                        opacity: clamp01(checkSpring),
                        transform: `scale(${interpolate(checkSpring, [0, 1], [0.5, 1])})`,
                      }}
                    >
                      <Check size={22} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
                    </span>
                  ) : (
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: "50%",
                        border: `2px solid ${TOKENS.colors.border}`,
                      }}
                    />
                  )}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 46,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: "-0.015em",
                    color: lit > 0.4 ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                  }}
                >
                  {card.title}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.sans,
                    fontSize: 20,
                    lineHeight: 1.42,
                    color: lit > 0.4 ? TOKENS.colors.textSecondary : TOKENS.colors.textMuted,
                  }}
                >
                  {card.subtitle}
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: "0.03em",
                    color: lit > 0.4 ? tone.main : TOKENS.colors.textMuted,
                  }}
                >
                  {card.footer}
                </div>
              </div>
            );
          })}

          {/* Check strip connecting all three cards */}
          {frame >= validationCue - 2 ? (
            <div
              style={{
                position: "absolute",
                left: ROW_LEFT,
                top: STRIP_TOP,
                width: STRIP_W,
                height: STRIP_H,
                borderRadius: 24,
                backgroundColor: "rgba(23, 33, 56, 0.72)",
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.28)`,
                opacity: stripOpacity,
                transform: `translateY(${stripDrop}px)`,
              }}
            >
              <svg
                width={STRIP_W}
                height={STRIP_H}
                viewBox={`0 0 ${STRIP_W} ${STRIP_H}`}
                style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
              >
                <line
                  x1={NODE_X[0]}
                  y1={STRIP_H / 2}
                  x2={NODE_X[2]}
                  y2={STRIP_H / 2}
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth={4}
                  strokeDasharray="8 8"
                  strokeLinecap="round"
                />
                <line
                  x1={NODE_X[0]}
                  y1={STRIP_H / 2}
                  x2={interpolate(stripProgress, [0, 1], [NODE_X[0], NODE_X[2]])}
                  y2={STRIP_H / 2}
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
              </svg>

              {/* Left caption: "three moving parts" */}
              <div
                style={{
                  position: "absolute",
                  left: 24,
                  top: 0,
                  width: 196,
                  height: STRIP_H,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: TOKENS.colors.textSecondary,
                  whiteSpace: "nowrap",
                  opacity: threeIn,
                  transform: `translateX(${interpolate(threeIn, [0, 1], [-10, 0])}px)`,
                }}
              >
                three moving parts
              </div>

              {/* Right caption: "one mental model" */}
              <div
                style={{
                  position: "absolute",
                  left: 1300,
                  top: 0,
                  width: 196,
                  height: STRIP_H,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-start",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                  whiteSpace: "nowrap",
                  opacity: mentalIn,
                  transform: `translateX(${interpolate(mentalIn, [0, 1], [10, 0])}px)`,
                }}
              >
                one mental model
              </div>

              {/* Three check nodes aligned under each card */}
              {NODE_X.map((x, i) => {
                const nodeCue = validationCue + 4 + i * 9;
                const nodeSpring = springAt(frame, fps, nodeCue, {
                  damping: 14,
                  stiffness: 195,
                  mass: 0.7,
                });
                const nodeOn = frame >= nodeCue;
                return (
                  <div
                    key={x}
                    style={{
                      position: "absolute",
                      left: x - 32,
                      top: STRIP_H / 2 - 32,
                      width: 64,
                      height: 64,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: TOKENS.colors.background,
                      border: `2.5px solid ${nodeOn ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
                      boxShadow: nodeOn ? `0 0 20px ${TONE_STYLES.emerald.glow}` : "none",
                      opacity: nodeOn ? clamp01(nodeSpring) : 0,
                      transform: `scale(${nodeOn ? interpolate(nodeSpring, [0, 1], [0.5, 1]) : 0.5})`,
                    }}
                  >
                    <Check size={34} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
