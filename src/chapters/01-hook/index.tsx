import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Cpu, HardDrive, Laptop, Layers, Server, Sparkles } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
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
import { AnimatedNumber, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0];
  const c2 = clips[1];

  const b1 = clipRange(c1, chapter.startFrame, 0, 560);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, Math.max(240, chapter.durationInFrames - b1.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end, { keepAtEnd: true });

  // Beat 1 cues
  const cueSeventy = cueFrame(c1, "seventy", 10, chapter.startFrame);
  const cueQuantization = cueFrame(c1, "quantization", Math.round(b1.duration * 0.42), chapter.startFrame);
  const cueThirty = cueFrame(c1, "thirty", Math.round(b1.duration * 0.62), chapter.startFrame);
  const cueIntelligence = cueFrame(c1, "intelligence", Math.round(b1.duration * 0.85), chapter.startFrame);

  const monolithPop = springAt(frame, fps, cueSeventy);
  const pressProgress = progressBetween(frame, cueQuantization, cueQuantization + 28);
  const shrinkPop = springAt(frame, fps, cueThirty);
  const dialProgress = progressBetween(frame, cueIntelligence - 6, cueIntelligence + 24);
  const beamPulse = pulse(frame, cueQuantization, 32);

  // Beat 2 cues
  const cueDestroys = cueFrame(c2, "destroys", Math.round(b2.duration * 0.16), chapter.startFrame);
  const cueMemory = cueFrame(c2, "memory", Math.round(b2.duration * 0.56), chapter.startFrame);
  const cueMath = cueFrame(c2, "math", Math.round(b2.duration * 0.66), chapter.startFrame);
  const cueOutlier = cueFrame(c2, "outlier", Math.round(b2.duration * 0.76), chapter.startFrame);
  const cueFormats = cueFrame(c2, "formats", Math.round(b2.duration * 0.86), chapter.startFrame);

  const bitShedProgress = progressBetween(frame, cueDestroys, cueDestroys + 24);
  const stations = [
    { num: "01", title: "Memory Wall", sub: "VRAM & Bandwidth", tone: "rose" as const, cue: cueMemory },
    { num: "02", title: "Bit Math", sub: "Floats → INT4", tone: "cyan" as const, cue: cueMath },
    { num: "03", title: "Outliers", sub: "Groups, GPTQ, AWQ", tone: "amber" as const, cue: cueOutlier },
    { num: "04", title: "Real Formats", sub: "GGUF, FP8 & KV", tone: "emerald" as const, cue: cueFormats },
  ];

  // Gauge arc geometry (radius 76, circumference ~477.5)
  const gaugeRadius = 74;
  const gaugeCirc = 2 * Math.PI * gaugeRadius;
  const gaugeTarget = 0.99;
  const gaugeOffset = gaugeCirc * (1 - gaugeTarget * dialProgress);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="thud-low" from={cueSeventy} volume={0.32} />
      <Sfx name="whoosh-fast" from={cueQuantization} volume={0.28} />
      <Sfx name="scale-down" from={cueThirty} volume={0.3} />
      <Sfx name="chime-positive" from={cueIntelligence} durationInFrames={45} volume={0.25} />

      {/* Beat 2 SFX */}
      <Sfx name="glitch-short" from={cueDestroys} volume={0.26} />
      <Sfx name="pop-in" from={cueMemory} volume={0.28} />
      <Sfx name="pop-in" from={cueMath} volume={0.28} />
      <Sfx name="pop-in" from={cueOutlier} volume={0.28} />
      <Sfx name="success-ding" from={cueFormats} volume={0.3} />

      {/* BEAT 1: Full-Canvas Visual Paradox (No SectionTitle) */}
      <SceneBeat window={w1}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 860,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
          }}
        >
          {/* SVG Compression Connector Backdrop */}
          <svg
            width={1760}
            height={860}
            viewBox="0 0 1760 860"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Compression funnel rays */}
            <path
              d="M 540 160 L 820 340 L 820 520 L 540 700 Z"
              fill="rgba(56, 189, 248, 0.08)"
              stroke={TONE_STYLES.cyan.border}
              strokeWidth={1.5}
              opacity={pressProgress}
            />
            <path
              d="M 940 340 L 1220 295 L 1220 565 L 940 520 Z"
              fill="rgba(52, 211, 153, 0.1)"
              stroke={TONE_STYLES.emerald.border}
              strokeWidth={1.5}
              opacity={shrinkPop}
            />
            <SvgLink
              x1={545}
              y1={430}
              x2={790}
              y2={430}
              progress={pressProgress}
              tone="cyan"
              strokeWidth={4}
              arrow
            />
            <SvgLink
              x1={970}
              y1={430}
              x2={1215}
              y2={430}
              progress={shrinkPop}
              tone="emerald"
              strokeWidth={4}
              arrow
            />
            {pressProgress > 0.2 ? (
              <SvgPacket
                x1={555}
                y1={430}
                x2={780}
                y2={430}
                progress={beamPulse}
                tone="amber"
                radius={8}
                label="16-bit"
              />
            ) : null}
            {shrinkPop > 0.2 ? (
              <SvgPacket
                x1={980}
                y1={430}
                x2={1205}
                y2={430}
                progress={beamPulse}
                tone="emerald"
                radius={8}
                label="4-bit"
              />
            ) : null}
          </svg>

          {/* Left: Towering 140 GB FP16 Monolith */}
          <div
            style={{
              width: 530,
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              transform: `scale(${interpolate(monolithPop, [0, 1], [0.94, 1])})`,
            }}
          >
            <Pill tone="rose" size="md">
              <Server size={18} />
              70B PARAMETERS · FP16
            </Pill>

            <div
              style={{
                width: 470,
                height: 520,
                borderRadius: 28,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.rose.border}`,
                boxShadow: `0 0 56px ${TONE_STYLES.rose.glow}, 0 24px 54px rgba(0,0,0,0.45)`,
                padding: 28,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Dense 16-bit weight grid slabs */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
                {Array.from({ length: 16 }).map((_, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: 52,
                      borderRadius: 10,
                      backgroundColor:
                        idx % 3 === 0 ? "rgba(251, 113, 133, 0.2)" : "rgba(245, 158, 11, 0.14)",
                      border: `1px solid ${
                        idx % 3 === 0 ? TONE_STYLES.rose.border : TONE_STYLES.amber.border
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: idx % 3 === 0 ? TONE_STYLES.rose.main : TONE_STYLES.amber.main,
                    }}
                  >
                    16-bit
                  </div>
                ))}
              </div>

              <div style={{ textAlign: "center" }}>
                <AnimatedNumber
                  from={0}
                  to={140}
                  progress={progressBetween(frame, cueSeventy, cueSeventy + 24)}
                  suffix=" GB"
                  tone="rose"
                  size={84}
                />
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  2× Datacenter GPUs (H100 80GB)
                </div>
              </div>
            </div>
          </div>

          {/* Center: Precision Quantizer Core */}
          <div
            style={{
              width: 240,
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 210,
                height: 210,
                borderRadius: 32,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `2px solid ${
                  pressProgress > 0.1 ? TONE_STYLES.cyan.main : TOKENS.colors.border
                }`,
                boxShadow:
                  pressProgress > 0.1
                    ? `0 0 48px ${TONE_STYLES.cyan.glow}, 0 20px 44px rgba(0,0,0,0.45)`
                    : "0 16px 36px rgba(0,0,0,0.35)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                transform: `scale(${interpolate(pressProgress, [0, 0.5, 1], [0.95, 1.05, 1])})`,
              }}
            >
              <Layers
                size={52}
                color={pressProgress > 0.1 ? TONE_STYLES.cyan.main : TOKENS.colors.textMuted}
              />
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 26,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                QUANTIZE
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TONE_STYLES.cyan.main,
                }}
              >
                FP16 → INT4
              </div>
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 700,
                color: pressProgress > 0.3 ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                opacity: fadeIn(frame, cueQuantization, 12),
              }}
            >
              4× SMALLER WEIGHTS
            </div>
          </div>

          {/* Right: Sleek 35 GB Cube + 99% Quality Dial */}
          <div
            style={{
              width: 530,
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 470,
                borderRadius: 28,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  shrinkPop > 0.1 ? TONE_STYLES.emerald.border : TOKENS.colors.border
                }`,
                boxShadow:
                  shrinkPop > 0.1
                    ? `0 0 48px ${TONE_STYLES.emerald.glow}, 0 22px 48px rgba(0,0,0,0.45)`
                    : "0 16px 36px rgba(0,0,0,0.35)",
                padding: "28px 32px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                opacity: interpolate(shrinkPop, [0, 1], [0.32, 1]),
                transform: `scale(${interpolate(shrinkPop, [0, 1], [0.92, 1])})`,
              }}
            >
              <Pill tone="emerald" size="md">
                <Laptop size={18} />
                70B MODEL · 4-BIT
              </Pill>

              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <AnimatedNumber
                  from={140}
                  to={35}
                  progress={progressBetween(frame, cueThirty, cueThirty + 24)}
                  suffix=" GB"
                  tone="emerald"
                  size={84}
                />
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 10,
                  width: "100%",
                  justifyContent: "center",
                }}
              >
                {["4b", "4b", "4b", "4b"].map((b, i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 44,
                      borderRadius: 10,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    {b}
                  </div>
                ))}
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Runs on 1 Local Workstation
              </div>
            </div>

            {/* Quality Retention Dial */}
            <div
              style={{
                width: 470,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `1.5px solid ${
                  dialProgress > 0.1 ? TONE_STYLES.emerald.border : TOKENS.colors.border
                }`,
                padding: "20px 28px",
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: interpolate(dialProgress, [0, 0.25], [0.3, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <svg width={172} height={172} viewBox="0 0 172 172" style={{ flexShrink: 0 }}>
                <circle
                  cx={86}
                  cy={86}
                  r={gaugeRadius}
                  fill="none"
                  stroke="rgba(255,255,255,0.08)"
                  strokeWidth={14}
                />
                <circle
                  cx={86}
                  cy={86}
                  r={gaugeRadius}
                  fill="none"
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={14}
                  strokeLinecap="round"
                  strokeDasharray={gaugeCirc}
                  strokeDashoffset={gaugeOffset}
                  transform="rotate(-90 86 86)"
                />
                <text
                  x={86}
                  y={96}
                  textAnchor="middle"
                  fill={TONE_STYLES.emerald.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={38}
                  fontWeight={800}
                >
                  {Math.round(99 * dialProgress)}%
                </text>
              </svg>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Quality Retained
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 34,
                    color: TONE_STYLES.amber.main,
                    lineHeight: 1.1,
                    opacity: fadeIn(frame, cueIntelligence + 8, 12),
                  }}
                >
                  4× smaller, barely a scratch!
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2: Spacious Thesis & 4-Station Roadmap */}
      <SceneBeat window={w2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44,
            width: "100%",
          }}
        >
          <SectionTitle
            title="How AI Quantization Actually Works"
            tone="cyan"
            align="center"
            style={{ marginBottom: 0 }}
          />

          {/* 16-bit Register Shedding 12 Bits → 4-bit Core */}
          <div
            style={{
              width: "100%",
              maxWidth: 1320,
              padding: "28px 36px",
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                PRECISION REDUCTION PER WEIGHT
              </span>
              <Pill tone={bitShedProgress > 0.4 ? "rose" : "cyan"} size="sm">
                <Sparkles size={15} />
                {bitShedProgress > 0.4 ? "-75% BITS REMOVED (16 → 4)" : "16-BIT BASELINE"}
              </Pill>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(16, 1fr)", gap: 10 }}>
              {Array.from({ length: 16 }).map((_, idx) => {
                const kept = idx < 4;
                const dropDelay = (idx - 4) * 0.05;
                const localDrop = kept
                  ? 0
                  : interpolate(bitShedProgress, [dropDelay, dropDelay + 0.35], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    });
                return (
                  <div
                    key={idx}
                    style={{
                      height: 68,
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      backgroundColor: kept
                        ? TONE_STYLES.emerald.bg
                        : localDrop > 0.2
                          ? "rgba(251, 113, 133, 0.08)"
                          : TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${
                        kept
                          ? TONE_STYLES.emerald.main
                          : localDrop > 0.2
                            ? "rgba(251, 113, 133, 0.25)"
                            : TONE_STYLES.cyan.border
                      }`,
                      color: kept
                        ? TONE_STYLES.emerald.main
                        : localDrop > 0.2
                          ? TONE_STYLES.rose.main
                          : TONE_STYLES.cyan.main,
                      opacity: kept ? 1 : interpolate(localDrop, [0, 1], [1, 0.22]),
                      transform: kept ? "none" : `translateY(${localDrop * 20}px)`,
                    }}
                  >
                    {kept ? (idx % 2 === 0 ? "1" : "0") : "×"}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4-Station Blueprint Roadmap Rail */}
          <div style={{ position: "relative", width: "100%", maxWidth: 1640, paddingTop: 12 }}>
            <svg
              width={1640}
              height={40}
              viewBox="0 0 1640 40"
              style={{ position: "absolute", top: 76, left: 0, pointerEvents: "none" }}
            >
              {[0, 1, 2].map((i) => {
                const active = frame >= stations[i + 1].cue;
                return (
                  <SvgLink
                    key={i}
                    x1={205 + i * 410}
                    y1={20}
                    x2={615 + i * 410}
                    y2={20}
                    progress={active ? progressBetween(frame, stations[i + 1].cue - 6, stations[i + 1].cue + 10) : 0.25}
                    tone={active ? stations[i + 1].tone : "neutral"}
                    strokeWidth={3}
                    dashed={!active}
                    opacity={active ? 1 : 0.35}
                  />
                );
              })}
            </svg>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28 }}>
              {stations.map((st, idx) => {
                const active = frame >= st.cue;
                const pop = springAt(frame, fps, st.cue);
                const t = TONE_STYLES[st.tone];
                const Icon = idx === 0 ? HardDrive : idx === 1 ? Cpu : idx === 2 ? Sparkles : Layers;
                return (
                  <div
                    key={st.num}
                    style={{
                      ...slideUpStyle(frame, fps, b2.start + idx * 4, 18),
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 22,
                        padding: "26px 26px",
                        backgroundColor: active ? TOKENS.colors.surfaceElevated : TOKENS.colors.surface,
                        border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                        boxShadow: active ? `0 0 36px ${t.glow}` : "0 12px 28px rgba(0,0,0,0.3)",
                        opacity: active ? 1 : 0.52,
                        transform: active ? `scale(${interpolate(pop, [0, 1], [0.96, 1.02])})` : "scale(1)",
                        display: "flex",
                        flexDirection: "column",
                        gap: 12,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 18,
                            fontWeight: 800,
                            color: active ? t.main : TOKENS.colors.textMuted,
                            backgroundColor: active ? t.bg : "rgba(255,255,255,0.04)",
                            border: `1px solid ${active ? t.border : TOKENS.colors.border}`,
                            padding: "4px 12px",
                            borderRadius: 999,
                          }}
                        >
                          {st.num}
                        </span>
                        <Icon size={28} color={active ? t.main : TOKENS.colors.textMuted} />
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 32,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {st.title}
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          color: active ? t.main : TOKENS.colors.textSecondary,
                        }}
                      >
                        {st.sub}
                      </div>
                    </div>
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
