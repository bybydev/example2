import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const TrashIcon: React.FC<{ size?: number; color?: string }> = ({ size = 22, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 7h16" />
    <path d="M9.5 7V4.8h5V7" />
    <path d="M6.5 7 7.4 19a1.5 1.5 0 0 0 1.5 1.4h6.2a1.5 1.5 0 0 0 1.5-1.4L17.5 7" />
    <path d="M10 11v5.5M14 11v5.5" />
  </svg>
);

const ArrowRightIcon: React.FC<{ size?: number; color?: string }> = ({ size = 20, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h13" />
    <path d="m13 7 5 5-5 5" />
  </svg>
);

const LoopIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.1} strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 11a8 8 0 0 0-14.5-4.6L4 8" />
    <path d="M4 4v4h4" />
    <path d="M4 13a8 8 0 0 0 14.5 4.6L20 16" />
    <path d="M20 20v-4h-4" />
  </svg>
);

const NumberBadge: React.FC<{ n: number }> = ({ n }) => (
  <div
    style={{
      width: 54,
      height: 54,
      borderRadius: 16,
      flexShrink: 0,
      backgroundColor: TONE_STYLES.cyan.bg,
      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: TOKENS.fonts.mono,
      fontSize: 26,
      fontWeight: 800,
      color: TOKENS.colors.accent,
    }}
  >
    {n}
  </div>
);

const MiniChip: React.FC<{ label: string; tone: "cyan" | "amber" | "emerald" }> = ({ label, tone }) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        fontFamily: TOKENS.fonts.mono,
        fontSize: 14,
        fontWeight: 800,
        letterSpacing: "0.04em",
        padding: "7px 12px",
        borderRadius: 10,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        color: t.main,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
};

/**
 * 06-recap — Single spacious checklist beat.
 * Hero "3 MOVES" pill starts centered, glides up as the three rows slide in, then compresses
 * on "hoping" to land the HOPING vs KNOWING split banner and the "the whole loop" note.
 */
export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const leaderboardCue = cueFrame(clip, "leaderboard", 80, chapter.startFrame);
  const handfulCue = cueFrame(clip, "handful", 210, chapter.startFrame);
  const argueCue = cueFrame(clip, "argue", 380, chapter.startFrame);
  const changeCue = cueFrame(clip, "change", 560, chapter.startFrame);
  const hopingCue = cueFrame(clip, "hoping", 770, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, { fadeInFrames: 0, keepAtEnd: true });

  const heroSpring = springAt(frame, fps, leaderboardCue, { damping: 16, stiffness: 150 });
  const heroY = interpolate(heroSpring, [0, 1], [300, 0]);
  const underline = progressBetween(frame, beat.start + 8, beat.start + 30);
  const heroScale = interpolate(frame, [beat.start, beat.start + 20], [0.97, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const row1Spring = springAt(frame, fps, leaderboardCue, { damping: 16, stiffness: 165 });
  const row2Spring = springAt(frame, fps, argueCue, { damping: 16, stiffness: 165 });
  const row3Spring = springAt(frame, fps, changeCue, { damping: 16, stiffness: 165 });
  const chipSpring = springAt(frame, fps, handfulCue, { damping: 12, stiffness: 230 });
  const compressRaw = springAt(frame, fps, hopingCue, { damping: 16, stiffness: 150 });
  const compressP = Math.min(1, Math.max(0, compressRaw));

  const bannerSpring = springAt(frame, fps, hopingCue, { damping: 14, stiffness: 170 });
  const noteStyle = slideUpStyle(frame, fps, hopingCue + 8, 14);

  const stageChipSprings = [0, 1, 2].map((idx) =>
    springAt(frame, fps, argueCue + 4 + idx * 4, { damping: 14, stiffness: 210 })
  );

  const rowStyle = (
    spring: number,
    baseTop: number
  ): React.CSSProperties => ({
    position: "absolute",
    left: 150,
    top: baseTop,
    width: 1380,
    height: 124,
    opacity: Math.min(1, spring),
    transform: `translate(${interpolate(spring, [0, 1], [-70, 0])}px, ${interpolate(compressP, [0, 1], [0, -38])}px)`,
    zIndex: 2,
  });

  const cardRowStyle: React.CSSProperties = {
    height: "100%",
    boxSizing: "border-box",
    borderRadius: 22,
    backgroundColor: TOKENS.colors.surface,
    border: `1.5px solid ${TOKENS.colors.border}`,
    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.28)",
    display: "flex",
    alignItems: "center",
    gap: 22,
    padding: "0 28px",
  };

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="slide" from={leaderboardCue} volume={0.24} />
      <Sfx name="data-blip" from={handfulCue} volume={0.26} />
      <Sfx name="click-subtle" from={argueCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={changeCue} volume={0.26} />
      <Sfx name="chime-positive" from={hopingCue} durationInFrames={34} volume={0.28} />

      <SceneBeat window={window} align="center">
        <div style={{ position: "relative", width: 1680, height: 860 }}>
          {/* Hero pill → header */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 44,
              width: 1680,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
              transform: `translateY(${heroY}px) scale(${heroScale})`,
              transformOrigin: "center center",
              zIndex: 3,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "12px 38px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 36px ${TONE_STYLES.cyan.glow}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TONE_STYLES.cyan.main,
                lineHeight: 1.1,
              }}
            >
              3 MOVES
            </div>
            <div
              style={{
                width: 170,
                height: 4,
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.main,
                transform: `scaleX(${underline})`,
                transformOrigin: "center center",
              }}
            />
          </div>

          {/* Row 1 — Pick real cases */}
          {row1Spring > 0.01 ? (
            <div style={rowStyle(row1Spring, 196)}>
              <div style={cardRowStyle}>
                <NumberBadge n={1} />
                <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      letterSpacing: "-0.015em",
                      lineHeight: 1.12,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Pick real cases from your traffic
                  </span>
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    Stop treating a leaderboard as a release gate.
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  {frame >= handfulCue ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        padding: "9px 15px",
                        borderRadius: 12,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1.5px solid ${TONE_STYLES.amber.border}`,
                        color: TONE_STYLES.amber.main,
                        whiteSpace: "nowrap",
                        opacity: Math.min(1, chipSpring),
                        transform: `scale(${interpolate(chipSpring, [0, 1], [1.3, 1])})`,
                      }}
                    >
                      20–50 cases
                    </span>
                  ) : null}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 12px",
                      borderRadius: 12,
                      backgroundColor: "rgba(255,255,255,0.035)",
                      border: `1px solid ${TOKENS.colors.border}`,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                        textDecoration: "line-through",
                        textDecorationColor: TONE_STYLES.rose.main,
                      }}
                    >
                      leaderboard
                    </span>
                    <ArrowRightIcon size={18} color={TOKENS.colors.textMuted} />
                    <TrashIcon size={20} color={TONE_STYLES.rose.main} />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Row 2 — Define task, grader, threshold */}
          {row2Spring > 0.01 ? (
            <div style={rowStyle(row2Spring, 340)}>
              <div style={cardRowStyle}>
                <NumberBadge n={2} />
                <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      letterSpacing: "-0.015em",
                      lineHeight: 1.12,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Define task, grader, threshold
                  </span>
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    Before you argue about prompts.
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {(["TASK", "GRADER", "THRESHOLD"] as const).map((label, idx) => {
                    const p = stageChipSprings[idx];
                    const tones: Array<"cyan" | "emerald" | "amber"> = ["cyan", "emerald", "amber"];
                    const t = TONE_STYLES[tones[idx]];
                    return (
                      <span
                        key={label}
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 800,
                          letterSpacing: "0.05em",
                          padding: "8px 13px",
                          borderRadius: 10,
                          backgroundColor: t.bg,
                          border: `1.5px solid ${t.border}`,
                          color: t.main,
                          opacity: Math.min(1, p),
                          transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {/* Row 3 — Run in CI + feed failures back */}
          {row3Spring > 0.01 ? (
            <div style={rowStyle(row3Spring, 484)}>
              <div style={cardRowStyle}>
                <NumberBadge n={3} />
                <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      letterSpacing: "-0.015em",
                      lineHeight: 1.12,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Run in CI + feed failures back
                  </span>
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    Every change runs the suite. Every prod failure becomes a case.
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <MiniChip label="every change" tone="cyan" />
                  <MiniChip label="failure → case" tone="amber" />
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transform: `rotate(${Math.sin(frame * 0.06) * 8}deg)`,
                    }}
                  >
                    <LoopIcon size={26} color={TONE_STYLES.emerald.main} />
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Handwritten "the whole loop" note */}
          {frame >= hopingCue + 8 ? (
            <div
              style={{
                position: "absolute",
                left: 1196,
                top: 588,
                width: 360,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 48,
                fontWeight: 700,
                lineHeight: 1.05,
                color: TONE_STYLES.amber.main,
                transform: `${noteStyle.transform} rotate(-4deg)`,
                transformOrigin: "left center",
                opacity: noteStyle.opacity,
                zIndex: 5,
              }}
            >
              the whole loop
            </div>
          ) : null}

          {/* HOPING vs KNOWING split banner */}
          {frame >= hopingCue ? (
            <div
              style={{
                position: "absolute",
                left: 150,
                top: 660,
                width: 1380,
                height: 150,
                borderRadius: 24,
                overflow: "hidden",
                border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                boxShadow: "0 20px 44px rgba(0, 0, 0, 0.32)",
                display: "flex",
                opacity: Math.min(1, bannerSpring),
                transform: `translateY(${interpolate(bannerSpring, [0, 1], [30, 0])}px) scale(${interpolate(bannerSpring, [0, 1], [0.96, 1])})`,
                zIndex: 4,
              }}
            >
              <div
                style={{
                  flex: 1,
                  backgroundColor: "rgba(251, 113, 133, 0.12)",
                  borderRight: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 4,
                  padding: "0 34px",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: TONE_STYLES.rose.main,
                  }}
                >
                  HOPING
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.08,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  your AI feature works
                </span>
              </div>
              <div
                style={{
                  flex: 1,
                  backgroundColor: "rgba(52, 211, 153, 0.12)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 4,
                  padding: "0 34px",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  KNOWING
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.08,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  it actually does
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
