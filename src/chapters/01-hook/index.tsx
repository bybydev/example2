import React from "react";
import { AlertTriangle, Cpu, Terminal, Users, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  slideUpStyle,
  springAt,
  stagger,
} from "../../ui/motion";
import { Card, MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const STREAM_TOKENS = [
  "Root",
  "cause",
  "found",
  "in",
  "worker",
  "pool:",
  "each",
  "request",
  "holds",
  "an",
  "unbounded",
  "cache",
  "handle",
  "across",
  "async",
  "retries,",
  "exhausting",
  "memory",
  "under",
  "burst",
  "load...",
];

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0];
  const c2 = clips[1];
  const b1 = clipRange(c1, chapter.startFrame, 0, 880);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, Math.max(240, chapter.durationInFrames - b1.end));

  // Beat 1 Whisper cues
  const enterCue = cueFrame(c1, "enter", 90, chapter.startFrame);
  const streamCue = cueFrame(c1, "streaming", 210, chapter.startFrame);
  const fiftyCue = cueFrame(c1, "fifty", 390, chapter.startFrame);
  const crashCue = cueFrame(c1, "crashes", 500, chapter.startFrame);

  // Beat 2 Whisper cues
  const cacheCue = cueFrame(c2, "cache", 45, chapter.startFrame);
  const expensiveCue = cueFrame(c2, "expensive", 180, chapter.startFrame);
  const redundantCue = cueFrame(c2, "redundant", 290, chapter.startFrame);
  const ingestionCue = cueFrame(c2, "ingestion", 420, chapter.startFrame);
  const outgrowCue = cueFrame(c2, "outgrow", 560, chapter.startFrame);
  const breakthroughsCue = cueFrame(c2, "breakthroughs", 690, chapter.startFrame);

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end, { keepAtEnd: true });

  // Beat 1 telemetry state
  const waitProgress = progressBetween(frame, enterCue, Math.max(enterCue + 12, streamCue - 4));
  const streamProgress = progressBetween(frame, streamCue, Math.max(streamCue + 24, fiftyCue));
  const fiftyProgress = progressBetween(frame, fiftyCue, Math.max(fiftyCue + 18, crashCue));
  const crashProgress = fadeIn(frame, crashCue, 10);

  const isWaiting = frame >= enterCue && frame < streamCue;
  const isStreaming = frame >= streamCue && frame < crashCue;
  const isCrashed = frame >= crashCue;

  const ttftValue = interpolate(waitProgress, [0, 1], [0, 4.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tokPerSec = isCrashed
    ? Math.round(interpolate(crashProgress, [0, 1], [68, 4]))
    : isStreaming
      ? Math.round(
          interpolate(streamProgress, [0, 0.25, 1], [12, 68, 64]) -
            interpolate(fiftyProgress, [0, 1], [0, 38])
        )
      : 0;

  const userCount = Math.round(interpolate(fiftyProgress, [0, 1], [1, 50]));
  const vramPct = Math.min(
    100,
    Math.round(
      18 +
        waitProgress * 16 +
        streamProgress * 10 +
        fiftyProgress * 48 +
        crashProgress * 14
    )
  );
  const visibleTokens = Math.floor(streamProgress * STREAM_TOKENS.length);
  const dotCycle = pulse(frame, enterCue, 24);
  const crashShake =
    isCrashed && frame < crashCue + 14
      ? Math.sin((frame - crashCue) * 1.9) * (1 - (frame - crashCue) / 14) * 7
      : 0;

  // Beat 2 animation progress
  const kvGlow = fadeIn(frame, cacheCue, 14);
  const costGlow = fadeIn(frame, expensiveCue, 14);
  const roadmapCues = [redundantCue, ingestionCue, outgrowCue, breakthroughsCue];
  const roadmapItems: Array<{
    num: string;
    title: string;
    sub: string;
    tone: "cyan" | "amber" | "rose" | "emerald";
  }> = [
    { num: "01", title: "Redundant Math", sub: "Causal lock & K/V reuse", tone: "cyan" },
    { num: "02", title: "Prefill vs. Decode", sub: "FLOPs vs. HBM bandwidth", tone: "amber" },
    { num: "03", title: "320 GB Memory Wall", sub: "70B MHA & concurrency", tone: "rose" },
    { num: "04", title: "Modern Fixes", sub: "GQA, MLA, Paged & Prefix", tone: "emerald" },
  ];

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="mouse-click" from={enterCue} volume={0.34} />
      <Sfx name="clock-tick" from={enterCue + 4} durationInFrames={65} volume={0.18} />
      <Sfx name="pop-in" from={streamCue} volume={0.32} />
      <Sfx name="typing-loop" from={streamCue + 3} durationInFrames={55} volume={0.15} />
      <Sfx name="scale-up" from={fiftyCue} durationInFrames={42} volume={0.26} />
      <Sfx name="thud-low" from={crashCue} volume={0.38} />
      <Sfx name="glitch-short" from={crashCue + 3} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="chime-positive" from={cacheCue} durationInFrames={40} volume={0.24} />
      <Sfx name="click-subtle" from={expensiveCue} volume={0.26} />
      <Sfx name="pop-in" from={redundantCue} volume={0.28} />
      <Sfx name="pop-in" from={ingestionCue} volume={0.28} />
      <Sfx name="pop-in" from={outgrowCue} volume={0.3} />
      <Sfx name="success-ding" from={breakthroughsCue} durationInFrames={36} volume={0.28} />

      {/* BEAT 1: Full-Canvas Live AI Console + GPU Telemetry Split (No SectionTitle) */}
      <SceneBeat window={w1}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 1fr",
            gap: 32,
            height: "100%",
            alignItems: "stretch",
            transform: `translateX(${crashShake}px)`,
          }}
        >
          {/* Left: Live AI Console */}
          <Card
            tone={isCrashed ? "rose" : isStreaming ? "emerald" : isWaiting ? "amber" : "cyan"}
            glow={isCrashed || isStreaming}
            padding={0}
            style={{
              display: "flex",
              flexDirection: "column",
              overflow: "hidden",
              backgroundColor: TOKENS.colors.surfaceMuted,
            }}
          >
            {/* Console Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "18px 26px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Terminal size={24} color={TOKENS.colors.accent} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  LLM INFERENCE CONSOLE
                </span>
              </div>
              <Pill tone="cyan" size="sm">
                128K CODEBASE PROMPT
              </Pill>
            </div>

            {/* Prompt Bubble */}
            <div style={{ padding: "26px 28px", display: "flex", flexDirection: "column", gap: 24, flex: 1 }}>
              <div
                style={{
                  backgroundColor: "rgba(56, 189, 248, 0.08)",
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 18,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TOKENS.colors.accent,
                      letterSpacing: "0.08em",
                    }}
                  >
                    USER INPUT · 420 FILES ATTACHED
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      color: frame >= enterCue ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
                    }}
                  >
                    {frame >= enterCue ? "SUBMITTED ↵" : "READY"}
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.45,
                  }}
                >
                  &gt; Find the concurrency bottleneck across this entire repository...
                </div>
              </div>

              {/* Phase Status Strip */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 22px",
                  borderRadius: 14,
                  backgroundColor: isCrashed
                    ? TONE_STYLES.rose.bg
                    : isStreaming
                      ? TONE_STYLES.emerald.bg
                      : isWaiting
                        ? TONE_STYLES.amber.bg
                        : "rgba(255,255,255,0.03)",
                  border: `1.5px solid ${
                    isCrashed
                      ? TONE_STYLES.rose.border
                      : isStreaming
                        ? TONE_STYLES.emerald.border
                        : isWaiting
                          ? TONE_STYLES.amber.border
                          : TOKENS.colors.border
                  }`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  {isCrashed ? (
                    <AlertTriangle size={24} color={TOKENS.colors.accentRose} />
                  ) : (
                    <Zap
                      size={24}
                      color={
                        isStreaming
                          ? TOKENS.colors.accentEmerald
                          : isWaiting
                            ? TOKENS.colors.accentWarm
                            : TOKENS.colors.textMuted
                      }
                    />
                  )}
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: isCrashed
                        ? TOKENS.colors.accentRose
                        : isStreaming
                          ? TOKENS.colors.accentEmerald
                          : isWaiting
                            ? TOKENS.colors.accentWarm
                            : TOKENS.colors.textSecondary,
                    }}
                  >
                    {isCrashed
                      ? "SERVER STALLED · CUDA OUT OF MEMORY"
                      : isStreaming
                        ? "STREAMING TOKENS SMOOTHLY..."
                        : isWaiting
                          ? "PROCESSING PROMPT · WAITING ON FIRST TOKEN"
                          : "IDLE · AWAITING PROMPT"}
                  </span>
                </div>

                {/* Animated waiting dots */}
                {isWaiting ? (
                  <div style={{ display: "flex", gap: 8 }}>
                    {[0, 1, 2].map((i) => {
                      const active = Math.floor(dotCycle * 3) === i;
                      return (
                        <span
                          key={i}
                          style={{
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            backgroundColor: TOKENS.colors.accentWarm,
                            opacity: active ? 1 : 0.25,
                          }}
                        />
                      );
                    })}
                  </div>
                ) : null}
              </div>

              {/* Assistant Streaming Output Box */}
              <div
                style={{
                  flex: 1,
                  backgroundColor: "rgba(15, 23, 42, 0.72)",
                  border: `1.5px solid ${
                    isCrashed ? TONE_STYLES.rose.border : TOKENS.colors.border
                  }`,
                  borderRadius: 18,
                  padding: "24px 26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                      letterSpacing: "0.08em",
                      marginBottom: 14,
                    }}
                  >
                    MODEL OUTPUT STREAM
                  </div>
                  {frame < streamCue ? (
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 24,
                        color: TOKENS.colors.textMuted,
                        fontStyle: "italic",
                      }}
                    >
                      {isWaiting ? "█ (stalling before first token...)" : "Waiting for prompt..."}
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "10px 10px",
                        alignItems: "center",
                      }}
                    >
                      {STREAM_TOKENS.slice(0, Math.max(1, visibleTokens)).map((tok, i) => (
                        <span
                          key={`${tok}-${i}`}
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 24,
                            fontWeight: 600,
                            padding: "4px 10px",
                            borderRadius: 8,
                            backgroundColor:
                              isCrashed && i > STREAM_TOKENS.length - 5
                                ? TONE_STYLES.rose.bg
                                : "rgba(52, 211, 153, 0.12)",
                            border: `1px solid ${
                              isCrashed && i > STREAM_TOKENS.length - 5
                                ? TONE_STYLES.rose.border
                                : "rgba(52, 211, 153, 0.3)"
                            }`,
                            color:
                              isCrashed && i > STREAM_TOKENS.length - 5
                                ? TOKENS.colors.accentRose
                                : TOKENS.colors.textPrimary,
                          }}
                        >
                          {tok}
                        </span>
                      ))}
                      <span
                        style={{
                          display: "inline-block",
                          width: 14,
                          height: 30,
                          borderRadius: 3,
                          backgroundColor: isCrashed
                            ? TOKENS.colors.accentRose
                            : TOKENS.colors.accentEmerald,
                          opacity: frame % 16 < 10 ? 1 : 0.2,
                        }}
                      />
                    </div>
                  )}
                </div>

                {/* Bottom mystery prompt */}
                <div
                  style={{
                    marginTop: 20,
                    paddingTop: 16,
                    borderTop: `1px solid ${TOKENS.colors.border}`,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 34,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                      opacity: fadeIn(frame, crashCue + 12, 16),
                    }}
                  >
                    Same weights. Totally different behavior — why?
                  </span>
                  {isCrashed ? (
                    <Pill tone="rose" size="sm">
                      ERR: OOM
                    </Pill>
                  ) : null}
                </div>
              </div>
            </div>
          </Card>

          {/* Right: Live GPU Telemetry Stack */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            {/* TTFT & Decode Speed Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
              <Card
                tone={isWaiting ? "amber" : "neutral"}
                glow={isWaiting}
                padding={24}
                style={{ display: "flex", flexDirection: "column", gap: 8 }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  FIRST TOKEN WAIT
                </span>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 54,
                    fontWeight: 800,
                    fontVariantNumeric: "tabular-nums",
                    color:
                      ttftValue > 0.1 ? TOKENS.colors.accentWarm : TOKENS.colors.textMuted,
                  }}
                >
                  {ttftValue.toFixed(1)}s
                </div>
                <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  TTFT pause on long prompt
                </span>
              </Card>

              <Card
                tone={isCrashed ? "rose" : isStreaming ? "emerald" : "neutral"}
                glow={isStreaming && !isCrashed}
                padding={24}
                style={{ display: "flex", flexDirection: "column", gap: 8 }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  DECODE SPEED
                </span>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 54,
                    fontWeight: 800,
                    fontVariantNumeric: "tabular-nums",
                    color: isCrashed
                      ? TOKENS.colors.accentRose
                      : isStreaming
                        ? TOKENS.colors.accentEmerald
                        : TOKENS.colors.textMuted,
                  }}
                >
                  {tokPerSec}
                  <span style={{ fontSize: 22, marginLeft: 6 }}>tok/s</span>
                </div>
                <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  {isCrashed ? "Choked under load" : "Output stream rate"}
                </span>
              </Card>
            </div>

            {/* Concurrent Users Panel */}
            <Card
              tone={fiftyProgress > 0.1 ? "amber" : "neutral"}
              glow={fiftyProgress > 0.1 && !isCrashed}
              padding={26}
              style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Users size={24} color={TOKENS.colors.accentWarm} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    CONCURRENT SESSIONS
                  </span>
                </div>
                <Pill tone={userCount > 10 ? "rose" : "cyan"} size="md">
                  {userCount} {userCount === 1 ? "USER" : "USERS"}
                </Pill>
              </div>

              {/* 50-slot user concurrency matrix */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(10, 1fr)",
                  gap: 10,
                  marginTop: 18,
                }}
              >
                {Array.from({ length: 50 }).map((_, idx) => {
                  const active = idx < userCount;
                  const overloaded = isCrashed && active;
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 28,
                        borderRadius: 7,
                        backgroundColor: overloaded
                          ? TONE_STYLES.rose.main
                          : active
                            ? idx === 0
                              ? TOKENS.colors.accentEmerald
                              : TOKENS.colors.accentWarm
                            : "rgba(255,255,255,0.06)",
                        border: `1px solid ${
                          overloaded
                            ? TONE_STYLES.rose.border
                            : active
                              ? "rgba(255,255,255,0.22)"
                              : "rgba(255,255,255,0.06)"
                        }`,
                        opacity: active ? 1 : 0.45,
                      }}
                    />
                  );
                })}
              </div>

              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Each active session allocates its own growing memory state
              </div>
            </Card>

            {/* GPU VRAM Pressure Card */}
            <Card
              tone={vramPct > 85 ? "rose" : vramPct > 50 ? "amber" : "cyan"}
              glow={vramPct > 85}
              padding={26}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <Cpu
                  size={24}
                  color={vramPct > 85 ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  GPU VRAM PRESSURE
                </span>
              </div>
              <MeterBar
                label={isCrashed ? "MEMORY EXHAUSTED" : "Weights + Hidden Cache"}
                percent={vramPct}
                tone={vramPct > 85 ? "rose" : vramPct > 55 ? "amber" : "cyan"}
                valueLabel={isCrashed ? "100% · OOM" : `${vramPct}%`}
                height={34}
              />
            </Card>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2: Spacious Thesis & 4-Step Roadmap (Single-line Title, keepAtEnd) */}
      <SceneBeat window={w2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            height: "100%",
            padding: "16px 0",
          }}
        >
          <SectionTitle title="The KV Cache" align="center" tone="cyan" style={{ marginBottom: 0 }} />

          {/* Centerpiece KV Tensor Lockup */}
          <Card
            tone={costGlow > 0.5 ? "amber" : "cyan"}
            glow={kvGlow > 0.2}
            padding={34}
            style={{
              width: "100%",
              maxWidth: 1280,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 28, alignItems: "center" }}>
              {/* K Tensor Tray */}
              <div
                style={{
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 18,
                  padding: "20px 22px",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    marginBottom: 12,
                    letterSpacing: "0.08em",
                  }}
                >
                  CACHED KEYS (K)
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  {["K₁", "K₂", "K₃", "…", "Kₜ"].map((label, i) => (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        height: 58,
                        borderRadius: 12,
                        backgroundColor: "rgba(56, 189, 248, 0.2)",
                        border: `1.5px solid ${TOKENS.colors.accent}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 24,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                        opacity: 0.45 + 0.55 * springAt(frame, fps, stagger(cacheCue, i, 3)),
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Dual Trade-off Badge */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Pill tone="emerald" size="md">
                  SPEED ENGINE
                </Pill>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    color: TOKENS.colors.textMuted,
                    fontWeight: 700,
                  }}
                >
                  ⇄
                </span>
                <div style={{ opacity: 0.35 + costGlow * 0.65 }}>
                  <Pill tone="amber" size="md">
                    VRAM COST
                  </Pill>
                </div>
              </div>

              {/* V Tensor Tray */}
              <div
                style={{
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 18,
                  padding: "20px 22px",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    marginBottom: 12,
                    letterSpacing: "0.08em",
                  }}
                >
                  CACHED VALUES (V)
                </div>
                <div style={{ display: "flex", gap: 10 }}>
                  {["V₁", "V₂", "V₃", "…", "Vₜ"].map((label, i) => (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        height: 58,
                        borderRadius: 12,
                        backgroundColor: "rgba(245, 158, 11, 0.2)",
                        border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 24,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                        opacity: 0.45 + 0.55 * springAt(frame, fps, stagger(cacheCue + 4, i, 3)),
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* 4-Node Visual Roadmap Strip */}
          <div style={{ position: "relative", width: "100%", paddingTop: 12 }}>
            <svg
              width={1760}
              height={40}
              viewBox="0 0 1760 40"
              style={{ width: "100%", height: 40, display: "block", marginBottom: -8 }}
            >
              {[0, 1, 2].map((i) => {
                const p = fadeIn(frame, roadmapCues[i + 1] - 4, 14);
                const x1 = 220 + i * 440 + 170;
                const x2 = 220 + (i + 1) * 440 - 170;
                return (
                  <SvgLink
                    key={i}
                    x1={x1}
                    y1={20}
                    x2={x2}
                    y2={20}
                    progress={Math.max(0.25, p)}
                    tone={roadmapItems[i + 1].tone}
                    strokeWidth={3}
                    arrow
                    opacity={p > 0.05 ? 1 : 0.25}
                  />
                );
              })}
            </svg>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
              {roadmapItems.map((item, idx) => {
                const active = frame >= roadmapCues[idx];
                const t = TONE_STYLES[item.tone];
                return (
                  <div key={item.num} style={slideUpStyle(frame, fps, b2.start + idx * 4, 16)}>
                    <Card
                      tone={active ? item.tone : "neutral"}
                      glow={active}
                      padding={24}
                      style={{ height: "100%" }}
                    >
                      <div style={{ opacity: active ? 1 : 0.45 }}>
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 800,
                            color: t.main,
                            marginBottom: 8,
                            letterSpacing: "0.08em",
                          }}
                        >
                          PART {item.num}
                        </div>
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 28,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                            marginBottom: 8,
                          }}
                        >
                          {item.title}
                        </div>
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          {item.sub}
                        </div>
                      </div>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
