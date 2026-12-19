import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;
const CANVAS_H = 972;

const Reveal: React.FC<{
  frame: number;
  fps: number;
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  distance?: number;
  scaleFrom?: number;
}> = ({ frame, fps, at, children, style, distance = 20, scaleFrom = 1 }) => {
  const p = springAt(frame, fps, at, { damping: 16, stiffness: 150, mass: 0.85 });
  if (p <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px) scale(${interpolate(
          p,
          [0, 1],
          [scaleFrom, 1]
        )})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const StatChip: React.FC<{
  tone: SemanticTone;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ tone, children, style }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        borderRadius: 22,
        padding: "20px 26px",
        boxShadow: `0 0 34px ${t.glow}, 0 18px 38px rgba(0, 0, 0, 0.34)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/** Chat bubble morphing into an action cursor — the video's recurring motif. */
const ChatCursorGlyph: React.FC<{ flip: number; pulsePhase: number }> = ({
  flip,
  pulsePhase,
}) => {
  const chatOpacity = Math.max(0, 1 - flip * 1.4);
  return (
    <div
      style={{
        position: "absolute",
        left: 1320,
        top: 118,
        width: 190,
        height: 190,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 150,
          height: 150,
          borderRadius: 999,
          border: `2px solid ${TOKENS.colors.accent}`,
          opacity: chatOpacity * (1 - pulsePhase) * 0.55,
          transform: `scale(${0.85 + pulsePhase * 0.55})`,
        }}
      />
      <svg
        width={160}
        height={160}
        viewBox="0 0 160 160"
        style={{
          position: "absolute",
          opacity: chatOpacity,
          transform: `translateY(${interpolate(flip, [0, 1], [0, -18])}px) scale(${
            1 - flip * 0.12
          })`,
        }}
      >
        <rect
          x={22}
          y={30}
          width={116}
          height={82}
          rx={26}
          fill={TONE_STYLES.cyan.bg}
          stroke={TOKENS.colors.accent}
          strokeWidth={4}
        />
        <path
          d="M54 112 L46 140 L80 112"
          fill={TONE_STYLES.cyan.bg}
          stroke={TOKENS.colors.accent}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <circle cx={62} cy={71} r={7} fill={TOKENS.colors.accent} />
        <circle cx={92} cy={71} r={7} fill={TOKENS.colors.accent} />
        <circle cx={122} cy={71} r={7} fill={TOKENS.colors.accent} />
      </svg>
      <svg
        width={160}
        height={160}
        viewBox="0 0 160 160"
        style={{
          position: "absolute",
          opacity: Math.max(0, Math.min(1, flip * 1.6 - 0.35)),
          transform: `translateY(${interpolate(flip, [0, 1], [16, 0])}px) scale(${
            0.82 + flip * 0.18
          })`,
          filter: `drop-shadow(0 0 18px ${TOKENS.colors.accentGlow})`,
        }}
      >
        <path
          d="M34 22 L34 118 L58 94 L76 134 L94 126 L76 86 L112 84 Z"
          fill={TOKENS.colors.accent}
          stroke="#E0F7FF"
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <rect x={112} y={98} width={26} height={7} rx={3} fill="#E0F7FF" />
      </svg>
    </div>
  );
};

/**
 * 01-hook — Spacious thesis beat.
 * Frame 0 alive with giant 2026 + chat glyph; each spoken cue lands one proof point;
 * on "acting" the constellation reframes up and the chat bubble flips into an action cursor
 * as the final thesis lockup snaps in, held calm under the brand sting (`keepAtEnd: true`).
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const scoresCue = cueFrame(clip, "scores", 90, chapter.startFrame);
  const solutionCue = cueFrame(clip, "solution", 165, chapter.startFrame);
  const answersCue = cueFrame(clip, "answers", 235, chapter.startFrame);
  const portalCue = cueFrame(clip, "portal", 305, chapter.startFrame);
  const historyCue = cueFrame(clip, "history", 365, chapter.startFrame);
  const actingCue = cueFrame(clip, "acting", 430, chapter.startFrame);

  // keepAtEnd: final frame sits under the brand sting wipe-in.
  const win = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });
  const actingP = springAt(frame, fps, actingCue, { damping: 17, stiffness: 135, mass: 0.9 });
  const heroScale = interpolate(actingP, [0, 1], [1, 0.78]);
  const heroY = interpolate(actingP, [0, 1], [0, -78]);
  const ringPhase = pulse(frame, beat.start + 10, 52);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={scoresCue} volume={0.3} />
      <Sfx name="slide" from={solutionCue} volume={0.26} />
      <Sfx name="data-blip" from={answersCue} volume={0.26} />
      <Sfx name="error-buzz" from={portalCue} durationInFrames={24} volume={0.2} />
      <Sfx name="cash-chime" from={historyCue} durationInFrames={32} volume={0.26} />
      <Sfx name="magnetic-snap" from={actingCue} volume={0.26} />
      <Sfx name="chime-positive" from={actingCue + 4} durationInFrames={40} volume={0.26} />

      <SceneBeat window={win}>
        <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
          {/* Main hero constellation reframes up/smaller on "acting" */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 38%",
              transform: `translateY(${heroY}px) scale(${heroScale})`,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 26,
                left: 0,
                width: "100%",
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                fontWeight: 700,
                letterSpacing: "0.22em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              2026 AI YEAR IN REVIEW
            </div>

            <div
              style={{
                position: "absolute",
                top: 42,
                left: 0,
                width: "100%",
                textAlign: "center",
                fontFamily: TOKENS.fonts.display,
                fontSize: 272,
                fontWeight: 700,
                lineHeight: 0.95,
                letterSpacing: "-0.055em",
                backgroundImage:
                  "linear-gradient(180deg, #E0F7FF 0%, #38BDF8 52%, rgba(56, 189, 248, 0.18) 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              2026
            </div>

            <ChatCursorGlyph flip={actingP} pulsePhase={ringPhase} />

            {/* 99.9% benchmark */}
            <Reveal frame={frame} fps={fps} at={scoresCue} style={{ left: 98, top: 356 }}>
              <StatChip tone="cyan" style={{ width: 398 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 74,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.03em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  99.9%
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  ARC-AGI-3
                </div>
                <div style={{ marginTop: 4, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  Reasoning benchmark · GPT-6 Astra
                </div>
              </StatChip>
            </Reveal>

            {/* Millennium problem proof */}
            <Reveal
              frame={frame}
              fps={fps}
              at={solutionCue}
              style={{ left: 536, top: 330, transform: "rotate(-2deg)" }}
              scaleFrom={0.92}
            >
              <StatChip tone="emerald" style={{ width: 596 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  MILLENNIUM PRIZE · SEPTEMBER 2026
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 44,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Navier–Stokes
                </div>
                <div
                  style={{
                    marginTop: 8,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    fontSize: 20,
                    fontWeight: 600,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1px solid ${TONE_STYLES.emerald.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    ✓ LEAN VERIFIED
                  </span>
                  Proof announced days later
                </div>
              </StatChip>
            </Reveal>

            {/* Rival labs answer */}
            <Reveal frame={frame} fps={fps} at={answersCue} style={{ left: 1166, top: 344 }}>
              <StatChip tone="cyan" style={{ width: 500 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accent,
                    marginBottom: 12,
                  }}
                >
                  EVERY RIVAL ANSWERS · WITHIN WEEKS
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {["OpenAI", "Anthropic", "Google"].map((lab) => (
                    <span
                      key={lab}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 16px",
                        borderRadius: 999,
                        backgroundColor: "rgba(56, 189, 248, 0.1)",
                        border: `1px solid ${TONE_STYLES.cyan.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: 999,
                          backgroundColor: TOKENS.colors.accent,
                        }}
                      />
                      {lab}
                    </span>
                  ))}
                </div>
                <div style={{ marginTop: 12, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  New frontier models, same season
                </div>
              </StatChip>
            </Reveal>

            {/* Medicare breach */}
            <Reveal frame={frame} fps={fps} at={portalCue} style={{ left: 138, top: 596 }}>
              <StatChip tone="rose" style={{ width: 556 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                      flexShrink: 0,
                    }}
                  >
                    !
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      AI AGENT BREACH · GOVERNMENT PORTAL
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Medicare portal · 3 months to disclose
                    </div>
                  </div>
                </div>
              </StatChip>
            </Reveal>

            {/* Largest IPO */}
            <Reveal frame={frame} fps={fps} at={historyCue} style={{ left: 730, top: 596 }}>
              <StatChip tone="amber" style={{ width: 560 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  LARGEST IPO IN HISTORY · ANTHROPIC
                </div>
                <div
                  style={{
                    marginTop: 6,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 16,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 34,
                      fontWeight: 800,
                      letterSpacing: "-0.02em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    ~$93.5B raised
                  </span>
                  <span style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
                    · ~$1.5T valuation
                  </span>
                </div>
              </StatChip>
            </Reveal>
          </div>

          {/* Final thesis lockup on "acting" */}
          {actingP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 660,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
                opacity: actingP,
                transform: `translateY(${interpolate(actingP, [0, 1], [26, 0])}px) scale(${interpolate(
                  actingP,
                  [0, 1],
                  [0.94, 1]
                )})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 52,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  STOPPED CHATTING
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 54,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                  }}
                >
                  →
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 70,
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    color: TOKENS.colors.accent,
                    textShadow: `0 0 28px ${TOKENS.colors.accentGlow}`,
                  }}
                >
                  STARTED ACTING
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-1.5deg)",
                }}
              >
                the agentic era arrived
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
