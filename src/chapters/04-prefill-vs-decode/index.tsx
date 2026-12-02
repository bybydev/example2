import React from "react";
import { Activity, Cpu, Database, Gauge, HardDrive, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, GaugeRing, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const PrefillVsDecodeChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c9 = clips[0];
  const c10 = clips[1];
  const c11 = clips[2];

  const b9 = clipRange(c9, chapter.startFrame, 0, 960);
  const b10 = clipRange(c10, chapter.startFrame, b9.end, 1020);
  const b11 = clipRange(c11, chapter.startFrame, b10.end, Math.max(240, chapter.durationInFrames - b10.end));

  // Beat 1 (P9) Whisper cues — exact sequential order: prefill -> utilization -> simultaneously -> pause
  const prefillCue = cueFrame(c9, "prefill", 140, chapter.startFrame);
  const utilCue = cueFrame(c9, "utilization", 430, chapter.startFrame);
  const simCue = cueFrame(c9, "simultaneously", 520, chapter.startFrame);
  const pauseCue = cueFrame(c9, "pause", 780, chapter.startFrame);

  // Beat 2 (P10) Whisper cues
  const flipsCue = cueFrame(c10, "flips", 100, chapter.startFrame);
  const thinCue = cueFrame(c10, "thin", 310, chapter.startFrame);
  const haulCue = cueFrame(c10, "haul", 460, chapter.startFrame);
  const starvingCue = cueFrame(c10, "starving", 840, chapter.startFrame);

  // Beat 3 (P11) Whisper cues
  const monitorsCue = cueFrame(c11, "monitors", 120, chapter.startFrame);
  const cadenceCue = cueFrame(c11, "cadence", 420, chapter.startFrame);
  const gigabytesCue = cueFrame(c11, "gigabytes", 670, chapter.startFrame);
  const headroomCue = cueFrame(c11, "headroom", 850, chapter.startFrame);

  const w9 = sceneWindow(frame, b9.start, b9.end);
  const w10 = sceneWindow(frame, b10.start, b10.end);
  const w11 = sceneWindow(frame, b11.start, b11.end, { keepAtEnd: true });

  // Beat 1 state
  const prefillOn = frame >= prefillCue;
  const utilProgress = progressBetween(frame, utilCue - 10, utilCue + 30);
  const cacheFillPct = Math.round(
    progressBetween(frame, simCue, Math.max(simCue + 40, pauseCue)) * 100
  );
  const pauseSpring = springAt(frame, fps, pauseCue);

  // Beat 2 state
  const thinProgress = springAt(frame, fps, thinCue);
  const haulOn = frame >= haulCue;
  const starvingOn = frame >= starvingCue;
  const busP1 = pulse(frame, haulCue, 32);
  const busP2 = pulse(frame, haulCue + 10, 32);
  const busP3 = pulse(frame, haulCue + 21, 32);

  // Beat 3 state
  const prefillLit = frame >= monitorsCue;
  const decodeLit = frame >= cadenceCue;
  const sliderProgress = progressBetween(
    frame,
    gigabytesCue,
    Math.max(gigabytesCue + 55, headroomCue)
  );
  const ctxK = Math.round(interpolate(sliderProgress, [0, 1], [4, 128]));
  const tokPerSec = Math.round(interpolate(sliderProgress, [0, 1], [92, 24]));
  const headroomFade = fadeIn(frame, headroomCue, 16);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {/* Beat 1 SFX */}
      <Sfx name="power-up" from={prefillCue} durationInFrames={42} volume={0.22} />
      <Sfx name="scale-up" from={utilCue} durationInFrames={38} volume={0.26} />
      <Sfx name="data-blip" from={simCue} volume={0.28} />
      <Sfx name="pop-in" from={pauseCue} volume={0.32} />

      {/* Beat 2 SFX */}
      <Sfx name="swish" from={flipsCue} volume={0.3} />
      <Sfx name="click-subtle" from={thinCue} volume={0.28} />
      <Sfx name="whoosh-fast" from={haulCue} durationInFrames={36} volume={0.26} />
      <Sfx name="thud-low" from={starvingCue} volume={0.36} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={monitorsCue} volume={0.3} />
      <Sfx name="pop-in" from={cadenceCue} volume={0.3} />
      <Sfx name="scale-up" from={gigabytesCue} durationInFrames={44} volume={0.26} />
      <Sfx name="chime-positive" from={headroomCue} durationInFrames={38} volume={0.24} />

      {/* BEAT 1 (P9): Phase 1 — Compute-Bound Parallel Prefill (GEMM) (No SectionTitle) */}
      <SceneBeat window={w9}>
        <div style={{ display: "flex", flexDirection: "column", gap: 28, height: "100%", justifyContent: "space-between" }}>
          {/* Top Banner: Prompt Tokens Matrix */}
          <Card tone="cyan" glow={prefillOn} padding={26}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill tone="cyan" size="md">
                  PHASE 1 · PREFILL
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  All Prompt Tokens Processed in Parallel
                </span>
              </div>
              <Pill tone="cyan" size="md">
                GEMM: [N × d] × [d × d]
              </Pill>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 1fr)", gap: 10 }}>
              {["T₁", "T₂", "T₃", "T₄", "T₅", "T₆", "T₇", "T₈", "…", "T_N"].map((tok) => (
                <div
                  key={tok}
                  style={{
                    height: 64,
                    borderRadius: 12,
                    backgroundColor: frame >= simCue ? "rgba(56, 189, 248, 0.25)" : TONE_STYLES.cyan.bg,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    boxShadow: frame >= simCue ? `0 0 16px ${TONE_STYLES.cyan.glow}` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  {tok}
                </div>
              ))}
            </div>
          </Card>

          {/* Bottom Split: Saturated Tensor Core Array -> Initial KV Cache & TTFT */}
          <div style={{ display: "grid", gridTemplateColumns: "1.25fr 1fr", gap: 30, flex: 1 }}>
            {/* Left: Tensor Core Grid */}
            <Card
              tone="cyan"
              glow={utilProgress > 0.3}
              padding={30}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 30 }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                  <Cpu size={26} color={TOKENS.colors.accent} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accent }}>
                    GPU TENSOR CORES (COMPUTE-BOUND)
                  </span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10 }}>
                  {Array.from({ length: 32 }).map((_, idx) => {
                    const active = idx < Math.round(utilProgress * 31) || (prefillOn && idx < 10);
                    return (
                      <div
                        key={idx}
                        style={{
                          height: 54,
                          borderRadius: 10,
                          backgroundColor: active ? TOKENS.colors.accent : "rgba(255,255,255,0.05)",
                          border: `1.5px solid ${active ? "#7DD3FC" : TOKENS.colors.border}`,
                          boxShadow: active ? `0 0 14px ${TONE_STYLES.cyan.glow}` : "none",
                          opacity: active ? 0.92 : 0.4,
                        }}
                      />
                    );
                  })}
                </div>
                <div style={{ marginTop: 14, fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                  High arithmetic intensity · weights reused across N prompt tokens
                </div>
              </div>

              <GaugeRing
                percent={95}
                progress={Math.max(0.15, utilProgress)}
                tone="cyan"
                size={210}
                strokeWidth={18}
                label="COMPUTE UTIL"
              />
            </Card>

            {/* Right: Initial KV Cache Fill + TTFT Pause Badge */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <Card tone="emerald" glow={cacheFillPct > 40} padding={28} style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                  <Database size={24} color={TOKENS.colors.accentEmerald} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    POPULATE INITIAL KV CACHE
                  </span>
                </div>
                <MeterBar
                  label="Prompt K & V Written in One Sweep"
                  percent={Math.max(12, cacheFillPct)}
                  tone="emerald"
                  valueLabel={`${Math.max(12, cacheFillPct)}%`}
                  height={34}
                />
                <div style={{ marginTop: 18, fontSize: 19, color: TOKENS.colors.textSecondary }}>
                  Every layer stores K₁…K_N and V₁…V_N simultaneously.
                </div>
              </Card>

              <Card
                tone="amber"
                glow={pauseSpring > 0.2}
                padding={28}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  transform: `scale(${interpolate(pauseSpring, [0, 1], [0.96, 1.02])})`,
                }}
              >
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    LATENCY METRIC GOVERNED
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700, marginTop: 4 }}>
                    Time to First Token
                  </div>
                </div>
                <Pill tone="amber" size="lg">
                  TTFT · WAIT
                </Pill>
              </Card>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P10): Phase 2 — Bandwidth-Bound Decode (GEMV & HBM Pipe) (No SectionTitle) */}
      <SceneBeat window={w10}>
        <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          {/* Top Bar */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Pill tone="amber" size="lg">
                PHASE 2 · DECODE
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 36, fontWeight: 700 }}>
                1 Token Per Step · Skinny Matrix-Vector Math
              </span>
            </div>
            <Pill tone="amber" size="md">
              GEMV: [1 × d] × [d × d]
            </Pill>
          </div>

          {/* Center Hardware Bottleneck Schematic */}
          <div style={{ position: "relative", height: 590, width: "100%" }}>
            {/* HBM Bus Pipe SVG */}
            <svg
              width={1760}
              height={590}
              viewBox="0 0 1760 590"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
            >
              {/* Pipe housing */}
              <rect
                x={540}
                y={215}
                width={540}
                height={160}
                rx={24}
                fill={haulOn ? "rgba(245, 158, 11, 0.14)" : "rgba(255,255,255,0.04)"}
                stroke={haulOn ? TOKENS.colors.accentWarm : TOKENS.colors.borderStrong}
                strokeWidth={3}
              />
              <text
                x={810}
                y={192}
                textAnchor="middle"
                fill={TOKENS.colors.accentWarm}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
                fontWeight={800}
              >
                HBM MEMORY BUS · {haulOn ? "100% SATURATED" : "BANDWIDTH PIPE"}
              </text>

              {/* 3 saturated lanes inside pipe */}
              {[255, 295, 335].map((y) => (
                <SvgLink
                  key={y}
                  x1={560}
                  y1={y}
                  x2={1060}
                  y2={y}
                  tone="amber"
                  strokeWidth={4}
                  arrow
                  opacity={haulOn ? 1 : 0.35}
                />
              ))}

              {haulOn ? (
                <>
                  <SvgPacket x1={560} y1={255} x2={1060} y2={255} progress={busP1} tone="amber" radius={10} />
                  <SvgPacket x1={560} y1={295} x2={1060} y2={295} progress={busP2} tone="rose" radius={10} label="GB/s" />
                  <SvgPacket x1={560} y1={335} x2={1060} y2={335} progress={busP3} tone="amber" radius={10} />
                </>
              ) : null}

              <text
                x={810}
                y={415}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
              >
                Must stream ALL weights + ENTIRE KV cache per output token
              </text>
            </svg>

            {/* Left Box: HBM Memory Bank */}
            <Card
              tone="amber"
              glow={haulOn}
              padding={28}
              style={{
                position: "absolute",
                left: 0,
                top: 40,
                width: 520,
                height: 510,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <HardDrive size={26} color={TOKENS.colors.accentWarm} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                  GPU HBM MEMORY
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <div
                  style={{
                    padding: "26px 24px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TONE_STYLES.cyan.border}`,
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.accent }}>
                    RE-READ EVERY STEP
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 4 }}>
                    All Model Weights
                  </div>
                </div>

                <div
                  style={{
                    padding: "26px 24px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2px solid ${TOKENS.colors.accentWarm}`,
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                    RE-READ + GROWS EVERY STEP
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, marginTop: 4 }}>
                    Entire KV Cache (K₁…Kₜ, V₁…Vₜ)
                  </div>
                </div>
              </div>

              {/* Skinny [1 x d] vector callout */}
              <div
                style={{
                  padding: "14px 18px",
                  borderRadius: 12,
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                  Active token row:
                </span>
                <div
                  style={{
                    width: interpolate(thinProgress, [0, 1], [180, 140]),
                    height: interpolate(thinProgress, [0, 1], [44, 24]),
                    borderRadius: 6,
                    backgroundColor: TOKENS.colors.accentWarm,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    color: TOKENS.colors.background,
                  }}
                >
                  [1 × d]
                </div>
              </div>
            </Card>

            {/* Right Box: Starved Tensor Cores */}
            <Card
              tone={starvingOn ? "rose" : "neutral"}
              glow={starvingOn}
              padding={28}
              style={{
                position: "absolute",
                right: 0,
                top: 40,
                width: 650,
                height: 510,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Cpu size={26} color={starvingOn ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: starvingOn ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary }}>
                    GPU TENSOR CORES
                  </span>
                </div>
                <Pill tone={starvingOn ? "rose" : "amber"} size="sm">
                  {starvingOn ? "STARVING FOR BYTES" : "LOW ARITHMETIC INTENSITY"}
                </Pill>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 10, flex: 1 }}>
                  {Array.from({ length: 24 }).map((_, idx) => {
                    const active = idx < 2;
                    return (
                      <div
                        key={idx}
                        style={{
                          height: 54,
                          borderRadius: 10,
                          backgroundColor: active ? TOKENS.colors.accentWarm : "rgba(255,255,255,0.03)",
                          border: `1.5px solid ${active ? TOKENS.colors.accentWarm : "rgba(255,255,255,0.08)"}`,
                          opacity: active ? 1 : 0.35,
                        }}
                      />
                    );
                  })}
                </div>

                <GaugeRing
                  percent={8}
                  tone={starvingOn ? "rose" : "amber"}
                  size={195}
                  strokeWidth={18}
                  label="CORE ACTIVE"
                />
              </div>

              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                  92% OF COMPUTE SITS IDLE
                </span>
                <Pill tone="amber" size="sm">
                  GOVERNS TPOT
                </Pill>
              </div>
            </Card>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P11): Two Metrics, Two Bottlenecks + Live 4K -> 128K Context Drag (No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w11}>
        <div style={{ display: "flex", flexDirection: "column", gap: 28, height: "100%", justifyContent: "space-between" }}>
          {/* Top: 2-Column Side-by-Side Regime Scorecard */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, flex: 1 }}>
            {/* Prefill Card */}
            <Card
              tone={prefillLit ? "cyan" : "neutral"}
              glow={prefillLit}
              padding={34}
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Zap size={30} color={TOKENS.colors.accent} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 42, fontWeight: 700 }}>
                    Prefill
                  </span>
                </div>
                <Pill tone="cyan" size="lg">
                  TTFT
                </Pill>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 22 }}>
                {[
                  { k: "Workload", v: "All prompt tokens in parallel (GEMM)" },
                  { k: "Hardware Bottleneck", v: "COMPUTE-BOUND (FLOPs)" },
                  { k: "User Experience", v: "Initial pause before word #1" },
                  { k: "Scales With", v: "Input prompt length" },
                ].map((row) => (
                  <div
                    key={row.k}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 18px",
                      borderRadius: 12,
                      backgroundColor: "rgba(56, 189, 248, 0.08)",
                      border: `1px solid ${TONE_STYLES.cyan.border}`,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                      {row.k}
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </Card>

            {/* Decode Card */}
            <Card
              tone={decodeLit ? "amber" : "neutral"}
              glow={decodeLit}
              padding={34}
              style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Activity size={30} color={TOKENS.colors.accentWarm} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 42, fontWeight: 700 }}>
                    Decode
                  </span>
                </div>
                <Pill tone="amber" size="lg">
                  TPOT
                </Pill>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 22 }}>
                {[
                  { k: "Workload", v: "One token at a time (GEMV)" },
                  { k: "Hardware Bottleneck", v: "MEMORY-BANDWIDTH-BOUND (HBM)" },
                  { k: "User Experience", v: "Streaming cadence (tokens / sec)" },
                  { k: "Scales With", v: "Weights + full KV cache read / step" },
                ].map((row) => (
                  <div
                    key={row.k}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 18px",
                      borderRadius: 12,
                      backgroundColor: "rgba(245, 158, 11, 0.08)",
                      border: `1px solid ${TONE_STYLES.amber.border}`,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                      {row.k}
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      {row.v}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Bottom: Live Context Drag Telemetry Bar */}
          <Card tone={sliderProgress > 0.4 ? "rose" : "amber"} glow={sliderProgress > 0.5} padding={28}>
            <div style={{ display: "grid", gridTemplateColumns: "1.4fr 0.8fr 1fr", gap: 28, alignItems: "center" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                    CONVERSATION CONTEXT LENGTH
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    {ctxK}K tokens
                  </span>
                </div>
                <MeterBar
                  label="KV Bytes Streamed Per Decode Step"
                  percent={Math.round(8 + sliderProgress * 92)}
                  tone={sliderProgress > 0.6 ? "rose" : "amber"}
                  valueLabel={sliderProgress > 0.6 ? "HEAVY HBM READ" : "GROWING"}
                  height={26}
                />
              </div>

              <div
                style={{
                  padding: "16px 22px",
                  borderRadius: 16,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${sliderProgress > 0.5 ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                  textAlign: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 4 }}>
                  <Gauge size={18} color={sliderProgress > 0.5 ? TOKENS.colors.accentRose : TOKENS.colors.accentEmerald} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
                    DECODE RATE
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 42,
                    fontWeight: 800,
                    color: sliderProgress > 0.5 ? TOKENS.colors.accentRose : TOKENS.colors.accentEmerald,
                  }}
                >
                  {tokPerSec} <span style={{ fontSize: 20 }}>tok/s</span>
                </div>
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 36,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: TOKENS.colors.accentWarm,
                  opacity: 0.25 + headroomFade * 0.75,
                  textAlign: "right",
                }}
              >
                Fast compute can&apos;t outrun slow memory reads.
              </div>
            </div>
          </Card>
        </div>
      </SceneBeat>
    </Stage>
  );
};
