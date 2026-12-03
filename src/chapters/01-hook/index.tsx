import React from "react";
import { Brain, CheckCircle2, Clock, Sparkles, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const STREAM_LINES = [
  "Sure! Just compare j.end > c.start",
  "and c.end > j.start inside the loop.",
  "That handles overlap in O(n) time",
  "with zero extra memory needed.",
];

const HIDDEN_THOUGHTS = [
  "Check interval overlap with cooldown...",
  "Wait: Job A ends at 14, cooldown = 2",
  "Blocked until 16, candidate starts at 15!",
  "Fix: check j.end + cooldown > c.start",
];

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const instantCue = cueFrame(clip, "instant", 45, chapter.startFrame);
  const spinnerCue = cueFrame(clip, "spinner", 220, chapter.startFrame);
  const networkCue = cueFrame(clip, "network", 420, chapter.startFrame);
  const fundamentalCue = cueFrame(clip, "fundamental", 540, chapter.startFrame);

  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  // Left fast stream progress
  const streamProg = progressBetween(frame, instantCue, instantCue + 55);
  const totalStreamChars = STREAM_LINES.join("\n").length;
  const visibleChars = Math.floor(streamProg * totalStreamChars);

  // Right thinking spinner & hidden tokens
  const thinkProg = progressBetween(frame, spinnerCue, spinnerCue + 140);
  const elapsedSeconds = Math.round(thinkProg * 14);
  const spinnerAngle = frame >= spinnerCue ? (frame - spinnerCue) * 7 : 0;
  const ringCircumference = 2 * Math.PI * 22;
  const ringOffset = ringCircumference * (1 - thinkProg);
  const thoughtCount = frame >= spinnerCue ? Math.min(4, Math.floor(thinkProg * 4.5) + 1) : 0;
  const verifiedDone = frame >= fundamentalCue - 15;

  const networkStrike = progressBetween(frame, networkCue, networkCue + 16);
  const thesisSpring = springAt(frame, fps, fundamentalCue, { damping: 16, stiffness: 150 });
  const glowPulse = pulse(frame, spinnerCue, 48);

  // Split visibleChars across lines cleanly
  let remaining = visibleChars;
  const renderedStream = STREAM_LINES.map((line) => {
    const slice = line.slice(0, Math.max(0, remaining));
    remaining = Math.max(0, remaining - line.length - 1);
    return slice;
  });

  return (
    <Stage chapterIndex="01" chapterTitle="Reasoning Models Explained" tone="cyan">
      <Sfx name="typing-loop" from={instantCue} durationInFrames={36} volume={0.18} />
      <Sfx name="clock-tick" from={spinnerCue} durationInFrames={45} volume={0.2} />
      <Sfx name="pop-in" from={networkCue} volume={0.28} />
      <Sfx name="chime-positive" from={fundamentalCue} durationInFrames={42} volume={0.26} />

      <SceneBeat window={win}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            height: "100%",
            justifyContent: "space-between",
            gap: 28,
          }}
        >
          {/* Main Two-Column Open-Canvas Split Comparison */}
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 2px 1.15fr",
              gap: 44,
              alignItems: "center",
            }}
          >
            {/* LEFT: Standard LLM Instant Stream */}
            <div style={slideUpStyle(frame, fps, beat.start + 3, 20)}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Zap size={28} color={TOKENS.colors.accentWarm} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Standard LLM
                  </span>
                </div>
                <Pill tone="amber" size="sm">
                  TTFT: 0.3s · Instant
                </Pill>
              </div>

              <div
                style={{
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${frame >= instantCue ? TONE_STYLES.amber.border : TOKENS.colors.border}`,
                  borderRadius: 22,
                  padding: "24px 28px",
                  boxShadow:
                    frame >= instantCue
                      ? `0 0 32px ${TOKENS.colors.accentWarmGlow}, 0 18px 36px rgba(0,0,0,0.35)`
                      : "0 16px 32px rgba(0,0,0,0.3)",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    color: TOKENS.colors.textMuted,
                    paddingBottom: 14,
                    marginBottom: 16,
                    borderBottom: `1px solid ${TOKENS.colors.border}`,
                  }}
                >
                  &gt; Fix the cooldown overlap bug in canSchedule()
                </div>

                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    lineHeight: 1.65,
                    minHeight: 165,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  {renderedStream.map((line, i) => (
                    <div key={i} style={{ minHeight: 34 }}>
                      {line}
                      {i === 0 && streamProg > 0 && streamProg < 1 && renderedStream[1] === "" ? (
                        <span style={{ color: TOKENS.colors.accentWarm }}>▍</span>
                      ) : null}
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  <span>0 thinking tokens</span>
                  <span style={{ color: TOKENS.colors.accentWarm }}>1 forward pass / token</span>
                </div>
              </div>
            </div>

            {/* CENTER DIVIDER */}
            <div
              style={{
                width: 2,
                height: "74%",
                background: `linear-gradient(180deg, transparent 0%, ${TOKENS.colors.borderStrong} 25%, ${TOKENS.colors.accent} 50%, ${TOKENS.colors.borderStrong} 75%, transparent 100%)`,
                opacity: 0.7,
              }}
            />

            {/* RIGHT: Reasoning Model Pause & Hidden Thinking */}
            <div style={slideUpStyle(frame, fps, beat.start + 8, 20)}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Brain size={30} color={TOKENS.colors.accent} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Reasoning Model
                  </span>
                </div>
                <Pill tone={verifiedDone ? "emerald" : "cyan"} size="sm">
                  {verifiedDone ? "Verified · 14s" : `Thinking · ${elapsedSeconds}s`}
                </Pill>
              </div>

              <div
                style={{
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${frame >= spinnerCue ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                  borderRadius: 22,
                  padding: "24px 28px",
                  boxShadow:
                    frame >= spinnerCue
                      ? `0 0 ${34 + Math.sin(glowPulse * Math.PI) * 14}px ${TOKENS.colors.accentGlow}, 0 20px 44px rgba(0,0,0,0.4)`
                      : "0 16px 32px rgba(0,0,0,0.3)",
                }}
              >
                {/* Live Thinking Spinner Header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 18px",
                    borderRadius: 14,
                    backgroundColor: "rgba(56, 189, 248, 0.09)",
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    marginBottom: 18,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <svg width={52} height={52} viewBox="0 0 52 52">
                      <circle
                        cx={26}
                        cy={26}
                        r={22}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth={4}
                      />
                      <circle
                        cx={26}
                        cy={26}
                        r={22}
                        fill="none"
                        stroke={verifiedDone ? TOKENS.colors.accentEmerald : TOKENS.colors.accent}
                        strokeWidth={4}
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        transform={`rotate(${-90 + (verifiedDone ? 0 : spinnerAngle * 0.25)} 26 26)`}
                      />
                      <text
                        x={26}
                        y={31}
                        textAnchor="middle"
                        fill={TOKENS.colors.textPrimary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={14}
                        fontWeight={800}
                      >
                        {elapsedSeconds}s
                      </text>
                    </svg>
                    <div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 700,
                          color: TOKENS.colors.accent,
                        }}
                      >
                        {verifiedDone ? "Thought for 14 seconds" : `Thinking for ${elapsedSeconds}s...`}
                      </div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          color: TOKENS.colors.textSecondary,
                          marginTop: 2,
                        }}
                      >
                        {Math.round(thinkProg * 640)} hidden thinking tokens
                      </div>
                    </div>
                  </div>
                  <Clock size={24} color={TOKENS.colors.accent} />
                </div>

                {/* Faint Hidden Scratchpad Drawer */}
                <div
                  style={{
                    backgroundColor: "rgba(15, 23, 42, 0.72)",
                    borderLeft: `3px solid ${TOKENS.colors.accent}`,
                    borderRadius: "0 12px 12px 0",
                    padding: "14px 18px",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    lineHeight: 1.6,
                    color: TOKENS.colors.textSecondary,
                    minHeight: 132,
                  }}
                >
                  {HIDDEN_THOUGHTS.map((thought, idx) => {
                    const shown = idx < thoughtCount;
                    return (
                      <div
                        key={thought}
                        style={{
                          opacity: shown ? (idx === 3 ? 1 : 0.78) : 0.08,
                          color:
                            idx === 2
                              ? TOKENS.colors.accentRose
                              : idx === 3
                                ? TOKENS.colors.accentEmerald
                                : TOKENS.colors.textSecondary,
                        }}
                      >
                        ~ {thought}
                      </div>
                    );
                  })}
                </div>

                {/* Verified Clean Reply Strip */}
                <div
                  style={{
                    marginTop: 16,
                    padding: "12px 16px",
                    borderRadius: 12,
                    backgroundColor: verifiedDone ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.03)",
                    border: `1px solid ${verifiedDone ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    opacity: verifiedDone ? 1 : 0.35,
                  }}
                >
                  <CheckCircle2 size={22} color={TOKENS.colors.accentEmerald} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    j.end + cooldown &gt; c.start
                  </span>
                </div>
              </div>

              {/* Handwritten "Not Network Lag" Callout */}
              <div
                style={{
                  marginTop: 14,
                  height: 44,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                  gap: 16,
                  opacity: fadeIn(frame, networkCue, 10),
                }}
              >
                <div style={{ position: "relative", display: "inline-block" }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 34,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    Network lag?
                  </span>
                  <svg
                    width={190}
                    height={16}
                    style={{
                      position: "absolute",
                      left: -6,
                      top: 16,
                      pointerEvents: "none",
                    }}
                  >
                    <line
                      x1={0}
                      y1={10}
                      x2={184 * networkStrike}
                      y2={4}
                      stroke={TOKENS.colors.accentRose}
                      strokeWidth={4}
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                  }}
                >
                  Extra compute after your prompt!
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Open-Canvas Glowing Thesis Ribbon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingBottom: 8,
              opacity: 0.28 + thesisSpring * 0.72,
              transform: `scale(${interpolate(thesisSpring, [0, 1], [0.96, 1])})`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 18,
                padding: "16px 34px",
                borderRadius: 999,
                backgroundColor: "rgba(56, 189, 248, 0.12)",
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow:
                  frame >= fundamentalCue ? `0 0 38px ${TOKENS.colors.accentGlow}` : "none",
              }}
            >
              <Sparkles size={26} color={TOKENS.colors.accent} />
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 700,
                  letterSpacing: "-0.01em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Test-Time Compute
              </span>
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  backgroundColor: TOKENS.colors.accent,
                }}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                }}
              >
                A Second Scaling Law for AI
              </span>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
