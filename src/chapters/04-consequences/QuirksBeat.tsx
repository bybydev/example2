import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ClipInfo } from "../../lib/timeline";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { CheckRow } from "../../ui/diagrams";
import { cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";

const MONO = TOKENS.fonts.mono;
const DISPLAY = TOKENS.fonts.display;
const HAND = TOKENS.fonts.handwritten;

const STRAWBERRY_LETTERS = ["s", "t", "r", "a", "w", "b", "e", "r", "r", "y"];
const R_INDICES = new Set([2, 7, 8]);

const LANGUAGE_BARS: { label: string; pct: number; tone: SemanticTone }[] = [
  { label: "English · 1×", pct: 7, tone: "cyan" },
  { label: "Other languages", pct: 20, tone: "amber" },
  { label: "Other languages", pct: 36, tone: "amber" },
  { label: "Other languages", pct: 58, tone: "amber" },
  { label: "up to 15× tokens", pct: 100, tone: "rose" },
];

const CONSEQUENCE_TAGS: { label: string; tone: SemanticTone; bracket?: boolean }[] = [
  { label: "higher cost", tone: "amber" },
  { label: "slower responses", tone: "amber" },
  { label: "less context room", tone: "rose", bracket: true },
];

/**
 * Chapter 04, paragraph 6 — Tokenization quirks, multilingual tax, tokenizer versions, and checklist.
 * Full-canvas busy beat (no SectionTitle): strawberry block -> spelled strip -> digit groups ->
 * full-width multilingual bar chart reframed into compact header before the version panel + checks.
 */
export const QuirksBeat: React.FC<{
  clip: ClipInfo;
  chapterStartFrame: number;
  beatStart: number;
}> = ({ clip, chapterStartFrame, beatStart }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const strawberryCue = cueFrame(clip, "strawberry", 92, chapterStartFrame);
  const lettersCue = cueFrame(clip, "letters", 167, chapterStartFrame);
  const groupsCue = cueFrame(clip, "groups", 282, chapterStartFrame);
  const multilingualCue = cueFrame(clip, "multilingual", 383, chapterStartFrame);
  const translatedCue = cueFrame(clip, "translated", 548, chapterStartFrame);
  const windowCue = cueFrame(clip, "window", 746, chapterStartFrame);
  const newerCue = cueFrame(clip, "newer", 913, chapterStartFrame);
  const countCue = cueFrame(clip, "count", 1034, chapterStartFrame);

  const sp = (
    start: number,
    config?: { damping?: number; stiffness?: number; mass?: number }
  ) => Math.max(0, Math.min(1, springAt(frame, fps, start, config)));

  const windowState = sceneWindow(frame, Math.max(0, beatStart - 6), beatStart + clip.durationInFrames, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  // Initial evidence board
  const lettersP = sp(lettersCue, { damping: 17, stiffness: 140, mass: 0.86 });
  const sealSweep = progressBetween(frame, strawberryCue, strawberryCue + 30);
  const sealedP = sp(strawberryCue + 12, { damping: 17, stiffness: 160, mass: 0.82 });
  const calloutP = sp(strawberryCue + 14, { damping: 16, stiffness: 158, mass: 0.82 });
  const indexP = sp(strawberryCue + 6, { damping: 17, stiffness: 160, mass: 0.82 });
  const stalledP = sp(strawberryCue + 54, { damping: 16, stiffness: 160, mass: 0.82 });
  const activeIndex =
    frame >= strawberryCue && frame < strawberryCue + 56
      ? Math.min(9, Math.floor(progressBetween(frame, strawberryCue + 4, strawberryCue + 54) * 10))
      : -1;
  const groupsP = sp(groupsCue, { damping: 16, stiffness: 155, mass: 0.84 });

  // Chart + compact reframing
  const chartIn = sp(multilingualCue - 4, { damping: 18, stiffness: 140, mass: 0.88 });
  const newerP = sp(newerCue, { damping: 19, stiffness: 122, mass: 0.92 });
  const clusterScale = 0.46 - 0.14 * newerP;
  const tagP = CONSEQUENCE_TAGS.map((_, index) =>
    sp(windowCue + index * 14, { damping: 16, stiffness: 160, mass: 0.82 })
  );

  // Version panel
  const versionIn = sp(newerCue + 4, { damping: 17, stiffness: 146, mass: 0.86 });
  const versionGrow = progressBetween(frame, newerCue + 2, newerCue + 42);

  // Checklist panel
  const countP = sp(countCue, { damping: 16, stiffness: 152, mass: 0.84 });
  const checkOneP = sp(countCue + 4, { damping: 16, stiffness: 156, mass: 0.82 });
  const checkTwoP = sp(countCue + 11, { damping: 16, stiffness: 156, mass: 0.82 });
  const caveatP = sp(countCue + 18, { damping: 15, stiffness: 150, mass: 0.82 });

  const strawberryGlow = 0.75 + 0.25 * Math.sin(frame * 0.065);

  return (
    <>
      <Sfx name="click-subtle" from={strawberryCue} durationInFrames={24} volume={0.22} />
      <Sfx name="pop-in" from={lettersCue} volume={0.24} />
      <Sfx name="tick-digital" from={groupsCue} volume={0.22} />
      <Sfx name="slide" from={translatedCue} volume={0.24} />
      <Sfx name="data-blip" from={windowCue} volume={0.22} />
      <Sfx name="scale-up" from={newerCue} volume={0.22} />
      <Sfx name="chime-positive" from={countCue} durationInFrames={36} volume={0.26} />

      <SceneBeat window={windowState}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          {/* Internal caption */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: 1760,
              textAlign: "center",
              fontFamily: MONO,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TOKENS.colors.textSecondary,
              zIndex: 3,
            }}
          >
            the model sees a chunk, not a letter list
          </div>

          {/* ============ EVIDENCE CLUSTER (strawberry + spelling + digit groups) ============ */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "top left",
              transform: `scale(${clusterScale})`,
              pointerEvents: "none",
            }}
          >
            {/* Left: token block, sealing scan + stalled index */}
            <div
              style={{
                position: "absolute",
                top: 160,
                left: 500,
                width: 760,
                height: 350,
                transformOrigin: "top left",
                transform: `translateX(${interpolate(lettersP, [0, 1], [0, -400])}px) translateY(${interpolate(
                  lettersP,
                  [0, 1],
                  [230, 0]
                )}px) scale(${interpolate(lettersP, [0, 1], [1, 0.86])})`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 20,
                  width: 720,
                  height: 186,
                  borderRadius: 28,
                  backgroundColor: "rgba(251, 113, 133, 0.12)",
                  border: `3px solid ${TOKENS.colors.accentRose}`,
                  boxShadow: `0 0 ${30 + strawberryGlow * 12}px ${TONE_STYLES.rose.glow}, 0 18px 38px rgba(0, 0, 0, 0.32)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 96,
                    fontWeight: 800,
                    letterSpacing: "-0.035em",
                    lineHeight: 1,
                    color: TOKENS.colors.textPrimary,
                    whiteSpace: "nowrap",
                  }}
                >
                  strawberry
                </span>
                {/* Sealing scan sweep */}
                {sealSweep > 0 && sealSweep < 1 ? (
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      bottom: 0,
                      left: `${sealSweep * 124 - 12}%`,
                      width: 110,
                      background:
                        "linear-gradient(90deg, transparent, rgba(251, 113, 133, 0.55), transparent)",
                      borderLeft: `2px solid ${TOKENS.colors.accentRose}`,
                      pointerEvents: "none",
                    }}
                  />
                ) : null}
              </div>

              {/* sealed one-token tag */}
              {sealedP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    top: -17,
                    right: 18,
                    padding: "6px 14px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.accentRose,
                    color: TOKENS.colors.background,
                    fontFamily: MONO,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                    opacity: sealedP,
                    transform: `translateY(${interpolate(sealedP, [0, 1], [-8, 0])}px)`,
                    whiteSpace: "nowrap",
                  }}
                >
                  1 token · sealed
                </div>
              ) : null}

              {/* Index attempt counter */}
              {indexP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    top: 206,
                    left: 20,
                    width: 720,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: indexP,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 180,
                      flexShrink: 0,
                      height: 30,
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 15,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: TOKENS.colors.textMuted,
                        whiteSpace: "nowrap",
                      }}
                    >
                      address →{" "}
                    </span>
                    {stalledP > 0.01 ? (
                      <span
                        style={{
                          position: "absolute",
                          right: 0,
                          top: 1,
                          padding: "3px 9px",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.rose.bg,
                          border: `1px solid ${TONE_STYLES.rose.border}`,
                          fontFamily: MONO,
                          fontSize: 12,
                          fontWeight: 800,
                          letterSpacing: "0.05em",
                          textTransform: "uppercase",
                          color: TOKENS.colors.accentRose,
                          opacity: stalledP,
                          whiteSpace: "nowrap",
                        }}
                      >
                        stalled
                      </span>
                    ) : null}
                  </div>
                  {Array.from({ length: 10 }).map((_, index) => {
                    const active = index === activeIndex;
                    return (
                      <span
                        key={index}
                        style={{
                          width: 44,
                          height: 30,
                          flexShrink: 0,
                          borderRadius: 8,
                          border: `1.5px ${active ? "solid" : "dashed"} ${
                            active ? TOKENS.colors.accentWarm : TOKENS.colors.border
                          }`,
                          backgroundColor: active ? TONE_STYLES.amber.bg : "transparent",
                          fontFamily: MONO,
                          fontSize: 13,
                          fontWeight: 700,
                          color: active ? TOKENS.colors.accentWarm : TOKENS.colors.textMuted,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {index + 1}
                      </span>
                    );
                  })}
                </div>
              ) : null}

              {/* Rose callout */}
              {calloutP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    top: 262,
                    left: 20,
                    width: 720,
                    display: "flex",
                    justifyContent: "center",
                    opacity: calloutP,
                    transform: `translateY(${interpolate(calloutP, [0, 1], [10, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      padding: "11px 20px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: MONO,
                      fontSize: 21,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                      whiteSpace: "nowrap",
                    }}
                  >
                    letters are hidden inside the token
                  </span>
                </div>
              ) : null}
            </div>

            {/* Right: spelled-out strip with rose r tiles */}
            {lettersP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 160,
                  left: 820,
                  width: 880,
                  height: 340,
                  borderRadius: 26,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  boxShadow: "0 18px 38px rgba(0, 0, 0, 0.3)",
                  padding: "24px 28px",
                  boxSizing: "border-box",
                  opacity: lettersP,
                  transform: `translateX(${interpolate(lettersP, [0, 1], [34, 0])}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.04em",
                      color: TOKENS.colors.accentWarm,
                      whiteSpace: "nowrap",
                    }}
                  >
                    counting r&apos;s
                  </span>
                  <span
                    style={{
                      fontFamily: HAND,
                      fontSize: 40,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                      whiteSpace: "nowrap",
                    }}
                  >
                    spelling it out helps
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 24,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  {STRAWBERRY_LETTERS.map((letter, index) => {
                    const tileP = sp(lettersCue + index * 2, {
                      damping: 16,
                      stiffness: 170,
                      mass: 0.78,
                    });
                    const isR = R_INDICES.has(index);
                    return (
                      <span
                        key={`${letter}-${index}`}
                        style={{
                          width: 72,
                          height: 96,
                          borderRadius: 16,
                          backgroundColor: isR ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted,
                          border: `2px solid ${isR ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
                          boxShadow: isR
                            ? `0 0 22px ${TOKENS.colors.accentRoseGlow}`
                            : "none",
                          fontFamily: MONO,
                          fontSize: 46,
                          fontWeight: 800,
                          color: isR ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: tileP,
                          transform: `translateY(${interpolate(tileP, [0, 1], [14, 0])}px) scale(${
                            isR ? 1 + Math.sin(Math.min(1, tileP) * Math.PI) * 0.06 : 1
                          })`,
                        }}
                      >
                        {letter}
                      </span>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 20,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                    opacity: sp(lettersCue + 22, { damping: 17, stiffness: 160, mass: 0.82 }),
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentRose,
                      boxShadow: `0 0 12px ${TOKENS.colors.accentRoseGlow}`,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    10 letters · 3 rose r&apos;s
                  </span>
                </div>
              </div>
            ) : null}

            {/* Digit-group chip */}
            {groupsP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 536,
                  left: 170,
                  width: 1420,
                  opacity: groupsP,
                  transform: `translateY(${interpolate(groupsP, [0, 1], [26, 0])}px)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 28,
                    padding: "20px 28px",
                    borderRadius: 24,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    boxShadow: `0 0 30px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 46,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      123456
                    </span>
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 38,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      →
                    </span>
                    {["123", "456"].map((chunk, index) => (
                      <React.Fragment key={chunk}>
                        {index === 1 ? (
                          <span
                            style={{
                              fontFamily: MONO,
                              fontSize: 36,
                              fontWeight: 700,
                              color: TOKENS.colors.textMuted,
                            }}
                          >
                            |
                          </span>
                        ) : null}
                        <span
                          style={{
                            padding: "7px 16px",
                            borderRadius: 14,
                            backgroundColor: TONE_STYLES.amber.bg,
                            border: `2px solid ${TOKENS.colors.accentWarm}`,
                            fontFamily: MONO,
                            fontSize: 44,
                            fontWeight: 800,
                            color: TOKENS.colors.accentWarm,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {chunk}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 5, alignItems: "flex-end" }}>
                    <span
                      style={{
                        fontFamily: DISPLAY,
                        fontSize: 25,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      digit groups make arithmetic harder
                    </span>
                    <span
                      style={{
                        fontFamily: MONO,
                        fontSize: 14,
                        color: TOKENS.colors.textMuted,
                        whiteSpace: "nowrap",
                      }}
                    >
                      tiktoken o200k/cl100k number pattern
                    </span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* ============ MULTILINGUAL BAR CHART ============ */}
          {chartIn > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 336,
                left: 40,
                width: 1680,
                height: 456,
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TOKENS.colors.border}`,
                boxShadow: "0 18px 38px rgba(0, 0, 0, 0.3)",
                padding: "20px 26px",
                boxSizing: "border-box",
                opacity: chartIn,
                transformOrigin: "top left",
                transform: `translate(${interpolate(newerP, [0, 1], [0, 560])}px, ${interpolate(
                  newerP,
                  [0, 1],
                  [0, -294]
                )}px) scale(${interpolate(newerP, [0, 1], [1, 0.64])})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: DISPLAY,
                    fontSize: 31,
                    fontWeight: 700,
                    letterSpacing: "-0.015em",
                    color: TOKENS.colors.accentWarm,
                    whiteSpace: "nowrap",
                  }}
                >
                  multilingual tax: same sentence, more tokens
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  {CONSEQUENCE_TAGS.map((tag, index) => {
                    const tp = tagP[index];
                    if (tp <= 0.01) {
                      return null;
                    }
                    const tt = TONE_STYLES[tag.tone];
                    return (
                      <span
                        key={tag.label}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 7,
                          padding: "7px 13px",
                          borderRadius: 999,
                          backgroundColor: tt.bg,
                          border: `1.5px solid ${tt.border}`,
                          fontFamily: MONO,
                          fontSize: 17,
                          fontWeight: 800,
                          color: tt.main,
                          whiteSpace: "nowrap",
                          opacity: tp,
                          transform: `translateY(${interpolate(tp, [0, 1], [-10, 0])}px)`,
                        }}
                      >
                        {tag.bracket ? (
                          <svg width={20} height={18} viewBox="0 0 20 18" style={{ flexShrink: 0 }}>
                            <path
                              d="M2 6V2h4 M18 6V2h-4 M2 12v4h4 M18 12v4h-4"
                              fill="none"
                              stroke={tt.main}
                              strokeWidth={2.2}
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                            <line
                              x1={5}
                              y1={9}
                              x2={15}
                              y2={9}
                              stroke={tt.main}
                              strokeWidth={2}
                              strokeLinecap="round"
                            />
                          </svg>
                        ) : null}
                        {tag.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {LANGUAGE_BARS.map((row, index) => {
                  const rt = TONE_STYLES[row.tone];
                  const grow = progressBetween(
                    frame,
                    translatedCue + index * 8,
                    translatedCue + 44 + index * 8
                  );
                  const isTop = index === LANGUAGE_BARS.length - 1;
                  return (
                    <div
                      key={`${row.label}-${index}`}
                      style={{ display: "flex", alignItems: "center", gap: 18, height: 48 }}
                    >
                      <span
                        style={{
                          width: 250,
                          flexShrink: 0,
                          fontFamily: MONO,
                          fontSize: 21,
                          fontWeight: isTop ? 800 : 700,
                          color: isTop ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.label}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 36,
                          borderRadius: 999,
                          backgroundColor: "rgba(255, 255, 255, 0.06)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${row.pct * grow}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: isTop
                              ? `linear-gradient(90deg, ${TOKENS.colors.accentRose}, ${TOKENS.colors.accentWarm})`
                              : `linear-gradient(90deg, ${rt.main}88, ${rt.main})`,
                            boxShadow: `0 0 18px ${rt.glow}`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          width: 156,
                          flexShrink: 0,
                          textAlign: "right",
                          fontFamily: MONO,
                          fontSize: 19,
                          fontWeight: isTop ? 800 : 600,
                          color: isTop ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {isTop ? "15× tokens" : index === 0 ? "baseline" : "relative"}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 12,
                  fontFamily: MONO,
                  fontSize: 13,
                  color: TOKENS.colors.textMuted,
                  letterSpacing: "0.01em",
                }}
              >
                Petrov et al. 2023 · 17 tokenizers · FLORES-200 · relative bars illustrative
              </div>
            </div>
          ) : null}

          {/* ============ MODEL-VERSION TOKENIZER PANEL ============ */}
          {versionIn > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 344,
                left: 80,
                width: 1600,
                opacity: versionIn,
                transform: `translateY(${interpolate(versionIn, [0, 1], [22, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", gap: 28 }}>
                {[
                  {
                    id: "earlier",
                    label: "Claude 4.6 & earlier",
                    title: "Earlier tokenizer",
                    barWidth: 300,
                    value: "×1.0 tokens",
                    tone: "cyan" as SemanticTone,
                    fill: `linear-gradient(90deg, ${TOKENS.colors.accent}AA, ${TOKENS.colors.accent})`,
                    glow: TOKENS.colors.accentGlow,
                  },
                  {
                    id: "newer",
                    label: "Claude 4.7+ / Mythos · Fable 5.x",
                    title: "Newer tokenizer",
                    barWidth: 390,
                    value: "×1.3 tokens",
                    tone: "rose" as SemanticTone,
                    fill: `linear-gradient(90deg, ${TOKENS.colors.accentRose}, ${TOKENS.colors.accentWarm})`,
                    glow: TOKENS.colors.accentRoseGlow,
                  },
                ].map((card, index) => {
                  const ct = TONE_STYLES[card.tone];
                  const cardP = sp(newerCue + 4 + index * 7, {
                    damping: 17,
                    stiffness: 150,
                    mass: 0.84,
                  });
                  return (
                    <div
                      key={card.id}
                      style={{
                        width: 786,
                        height: 228,
                        borderRadius: 24,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${ct.border}`,
                        boxShadow:
                          index === 1
                            ? `0 0 30px ${ct.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`
                            : "0 16px 34px rgba(0, 0, 0, 0.3)",
                        padding: "18px 24px",
                        boxSizing: "border-box",
                        opacity: cardP,
                        transform: `translateY(${interpolate(cardP, [0, 1], [18, 0])}px)`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 12,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: MONO,
                            fontSize: 15,
                            fontWeight: 700,
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: TOKENS.colors.textMuted,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {card.label}
                        </span>
                        {index === 1 ? (
                          <Pill tone="rose" size="sm">
                            ≈ +30% tokens
                          </Pill>
                        ) : null}
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontFamily: DISPLAY,
                          fontSize: 27,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {card.title}
                      </div>
                      <div
                        style={{
                          marginTop: 14,
                          height: 44,
                          borderRadius: 14,
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                          display: "flex",
                          alignItems: "center",
                        }}
                      >
                        <div
                          style={{
                            width: card.barWidth * versionGrow,
                            height: "100%",
                            borderRadius: 12,
                            background: card.fill,
                            boxShadow: `0 0 22px ${card.glow}`,
                          }}
                        />
                      </div>
                      <div
                        style={{
                          marginTop: 10,
                          fontFamily: MONO,
                          fontSize: 25,
                          fontWeight: 800,
                          color: ct.main,
                        }}
                      >
                        {card.value}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 10,
                  textAlign: "center",
                  fontFamily: MONO,
                  fontSize: 13,
                  color: TOKENS.colors.textMuted,
                }}
              >
                Anthropic docs · Dec 2026 · illustrative token bars
              </div>
            </div>
          ) : null}

          {/* ============ FINAL CHECKLIST + CAVEAT ============ */}
          {countP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 626,
                left: 80,
                width: 1600,
                display: "flex",
                alignItems: "center",
                gap: 26,
                opacity: countP,
                transform: `translateY(${interpolate(countP, [0, 1], [22, 0])}px)`,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  padding: 16,
                  borderRadius: 24,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: `0 0 32px ${TONE_STYLES.emerald.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                  boxSizing: "border-box",
                }}
              >
                <div
                  style={{
                    opacity: checkOneP,
                    transform: `translateY(${interpolate(checkOneP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <CheckRow
                    label="Count with the right tokenizer"
                    detail="Recount with the target model before budgeting"
                    status="COUNT"
                    tone="emerald"
                  />
                </div>
                <div
                  style={{
                    opacity: checkTwoP,
                    transform: `translateY(${interpolate(checkTwoP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <CheckRow
                    label="Leave room for reasoning & output"
                    detail="Hidden reasoning tokens are billed as output and still consume context"
                    status="RESERVE"
                    tone="emerald"
                  />
                </div>
              </div>
              <div
                style={{
                  width: 430,
                  height: 150,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  fontFamily: HAND,
                  fontSize: 48,
                  fontWeight: 700,
                  lineHeight: 1.08,
                  color: TOKENS.colors.accentWarm,
                  opacity: caveatP,
                  transform: `rotate(-1.5deg) translateY(${interpolate(caveatP, [0, 1], [12, 0])}px)`,
                }}
              >
                tokens are chunks,
                <br />
                not words
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </>
  );
};
