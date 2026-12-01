import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, Cpu, Gauge, HardDrive, Zap } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, MeterBar, Pill, SceneBeat, StatCallout } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const MATRIX_ROWS = [
  ["0.142", "-0.831", "0.029", "0.518"],
  ["-0.415", "0.672", "-0.194", "0.084"],
  ["0.921", "0.053", "-0.556", "-0.312"],
  ["-0.207", "0.489", "0.733", "-0.641"],
];

const RACE_WORDS = [
  "Quantization",
  "cuts",
  "every",
  "weight",
  "from",
  "sixteen",
  "bits",
  "down",
  "to",
  "four,",
  "transferring",
  "4x",
  "fewer",
  "bytes",
  "across",
  "memory",
  "bandwidth",
  "on",
  "every",
  "single",
  "token",
  "generated.",
];

export const MemoryWallChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P3
  const c2 = clips[1]; // P4
  const c3 = clips[2]; // P5
  const c4 = clips[3]; // P6

  const b1 = clipRange(c1, chapter.startFrame, 0, 520);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 520);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 580);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, Math.max(300, chapter.durationInFrames - b3.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end, { keepAtEnd: true });

  // Beat 1 (P3) cues
  const cueMatrices = cueFrame(c1, "matrices", Math.round(b1.duration * 0.35), chapter.startFrame);
  const cueTwo = cueFrame(c1, "two", Math.round(b1.duration * 0.58), chapter.startFrame);
  const cueForty = cueFrame(c1, "forty", Math.round(b1.duration * 0.78), chapter.startFrame);

  const matrixSpread = springAt(frame, fps, cueMatrices);
  const vramSurge = progressBetween(frame, cueForty - 4, cueForty + 24);

  // Beat 2 (P4) cues
  const cueBandwidth = cueFrame(c2, "bandwidth", Math.round(b2.duration * 0.25), chapter.startFrame);
  const cueMultiplying = cueFrame(c2, "multiplying", Math.round(b2.duration * 0.45), chapter.startFrame);
  const cueIdle = cueFrame(c2, "idle", Math.round(b2.duration * 0.65), chapter.startFrame);
  const cueWaiting = cueFrame(c2, "waiting", Math.round(b2.duration * 0.8), chapter.startFrame);

  const busHot = frame >= cueBandwidth;
  const coresPowered = frame >= cueMultiplying;
  const coresIdle = frame >= cueIdle;
  const slowPacket1 = pulse(frame, b2.start, 72);
  const slowPacket2 = pulse(frame, b2.start + 36, 72);

  // Beat 3 (P5) cues
  const cueAutoregressive = cueFrame(c3, "autoregressive", Math.round(b3.duration * 0.14), chapter.startFrame);
  const cueStream = cueFrame(c3, "stream", Math.round(b3.duration * 0.32), chapter.startFrame);
  const cueSeven = cueFrame(c3, "seven", Math.round(b3.duration * 0.68), chapter.startFrame);
  const cueTwenty = cueFrame(c3, "twenty", Math.round(b3.duration * 0.86), chapter.startFrame);

  const sweepCycle = pulse(frame, cueStream, 48);
  const tokenStep = Math.min(4, Math.floor(Math.max(0, frame - cueAutoregressive) / 48) + 1);
  const sevenPop = springAt(frame, fps, cueSeven);
  const twentyPop = springAt(frame, fps, cueTwenty);

  // Beat 4 (P6) cues
  const cueLaptops = cueFrame(c4, "laptops", Math.round(b4.duration * 0.2), chapter.startFrame);
  const cueTransfer = cueFrame(c4, "transfer", Math.round(b4.duration * 0.42), chapter.startFrame);
  const cueCheaper = cueFrame(c4, "cheaper", Math.round(b4.duration * 0.68), chapter.startFrame);
  const cueBoost = cueFrame(c4, "boost", Math.round(b4.duration * 0.85), chapter.startFrame);

  const raceProgress = progressBetween(frame, cueTransfer, b4.end - 20);
  const fp16WordCount = Math.floor(raceProgress * 6);
  const int4WordCount = Math.min(RACE_WORDS.length, Math.floor(raceProgress * RACE_WORDS.length * 1.15));

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="rose">
      {/* Beat 1 SFX */}
      <Sfx name="slide" from={cueMatrices} volume={0.28} />
      <Sfx name="tick-digital" from={cueTwo} volume={0.3} />
      <Sfx name="thud-low" from={cueForty} volume={0.34} />

      {/* Beat 2 SFX */}
      <Sfx name="whoosh-fast" from={cueBandwidth} volume={0.28} />
      <Sfx name="power-up" from={cueMultiplying} durationInFrames={35} volume={0.22} />
      <Sfx name="power-down" from={cueIdle} durationInFrames={35} volume={0.25} />
      <Sfx name="data-blip" from={cueWaiting} volume={0.26} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={cueAutoregressive} volume={0.28} />
      <Sfx name="swish" from={cueStream} volume={0.26} />
      <Sfx name="thud-low" from={cueSeven} volume={0.32} />
      <Sfx name="scale-up" from={cueTwenty} volume={0.3} />

      {/* Beat 4 SFX */}
      <Sfx name="slide" from={cueLaptops} volume={0.26} />
      <Sfx name="typing-loop" from={cueTransfer} durationInFrames={55} volume={0.16} />
      <Sfx name="cash-chime" from={cueCheaper} durationInFrames={45} volume={0.25} />
      <Sfx name="success-ding" from={cueBoost} volume={0.3} />

      {/* BEAT 1 (P3): Inside the 140 GB Weight Matrices */}
      <SceneBeat window={w1}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.15fr",
            gap: 44,
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left: Stacked Weight Matrix Slabs */}
          <div style={{ position: "relative", height: 640, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {[
              { name: "W_mlp (Feed-Forward)", offset: -54, opacity: 0.45 },
              { name: "W_v / W_k (Attention)", offset: -27, opacity: 0.7 },
              { name: "W_q (Query Matrix · FP16)", offset: 0, opacity: 1 },
            ].map((layer, idx) => {
              const spread = layer.offset * interpolate(matrixSpread, [0, 1], [0.25, 1.3]);
              return (
                <div
                  key={layer.name}
                  style={{
                    position: "absolute",
                    width: 640,
                    borderRadius: 24,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${idx === 2 ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                    boxShadow: idx === 2 ? `0 0 42px ${TONE_STYLES.cyan.glow}` : "0 16px 32px rgba(0,0,0,0.4)",
                    padding: 28,
                    transform: `translate(${spread * 0.8}px, ${spread}px)`,
                    opacity: layer.opacity,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 20,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 700,
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      {layer.name}
                    </span>
                    <Pill tone={frame >= cueTwo ? "amber" : "cyan"} size="sm">
                      2 BYTES / PARAM
                    </Pill>
                  </div>

                  <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
                    {MATRIX_ROWS.flat().map((val, cellIdx) => (
                      <div
                        key={cellIdx}
                        style={{
                          padding: "16px 10px",
                          borderRadius: 12,
                          backgroundColor: "rgba(56, 189, 248, 0.08)",
                          border: "1px solid rgba(56, 189, 248, 0.22)",
                          textAlign: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 22,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {val}
                      </div>
                    ))}
                  </div>

                  <div
                    style={{
                      marginTop: 20,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    70,000,000,000 decimal weights
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Live VRAM Footprint & OOM Ceilings */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueForty ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
              boxShadow: frame >= cueForty ? `0 0 46px ${TONE_STYLES.rose.glow}` : "0 18px 40px rgba(0,0,0,0.35)",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 30,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                VRAM Footprint (FP16)
              </span>
              <Pill tone="rose" size="sm">
                WEIGHTS ONLY
              </Pill>
            </div>

            {/* Equation Strip */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${frame >= cueTwo ? TONE_STYLES.amber.border : TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
              }}
            >
              <span style={{ color: TONE_STYLES.cyan.main }}>70B</span>
              <span style={{ color: TOKENS.colors.textMuted }}>×</span>
              <span style={{ color: TONE_STYLES.amber.main }}>2 Bytes</span>
              <span style={{ color: TOKENS.colors.textMuted }}>=</span>
              <AnimatedNumber
                from={0}
                to={140}
                progress={vramSurge}
                suffix=" GB"
                tone="rose"
                size={46}
              />
            </div>

            {/* Capacity comparison bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <div style={{ position: "relative" }}>
                <MeterBar
                  label="RTX 4090 (Consumer GPU)"
                  percent={17}
                  tone="amber"
                  valueLabel="24 GB — OOM!"
                  height={32}
                />
              </div>
              <div>
                <MeterBar
                  label="Single Datacenter H100"
                  percent={57}
                  tone="amber"
                  valueLabel="80 GB — OOM!"
                  height={32}
                />
              </div>
              <div>
                <MeterBar
                  label="70B Model Weights (FP16)"
                  percent={100 * vramSurge}
                  tone="rose"
                  valueLabel={`${Math.round(140 * vramSurge)} GB REQUIRED`}
                  height={38}
                />
              </div>
            </div>

            {frame >= cueForty ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "16px 22px",
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  color: TONE_STYLES.rose.main,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                <AlertTriangle size={24} />
                Overflow before typing a single prompt!
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P4): GPU Silicon Memory-Bandwidth Bottleneck */}
      <SceneBeat window={w2}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 780,
            borderRadius: 32,
            backgroundColor: "rgba(23, 33, 56, 0.72)",
            border: `2px solid ${TOKENS.colors.border}`,
            padding: 40,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <BrandChip name="nvidia" label="GPU Architecture" size={26} tone="cyan" />
              <Pill tone={busHot ? "rose" : "neutral"} size="md">
                MEMORY-BANDWIDTH BOUND
              </Pill>
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 34,
                color: TONE_STYLES.amber.main,
                opacity: fadeIn(frame, cueIdle, 14),
              }}
            >
              Compute engine starved for weights!
            </div>
          </div>

          <div
            style={{
              position: "relative",
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: 24,
            }}
          >
            {/* SVG Memory Bus Pipe */}
            <svg
              width={1680}
              height={540}
              viewBox="0 0 1680 540"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              {/* Narrow pipe casing */}
              <rect
                x={460}
                y={220}
                width={500}
                height={100}
                rx={18}
                fill={busHot ? "rgba(251, 113, 133, 0.14)" : "rgba(56, 189, 248, 0.08)"}
                stroke={busHot ? TONE_STYLES.rose.main : TONE_STYLES.cyan.border}
                strokeWidth={3}
              />
              <text
                x={710}
                y={196}
                textAnchor="middle"
                fill={busHot ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={800}
              >
                MEMORY BUS (HBM BANDWIDTH BOTTLENECK)
              </text>
              <text
                x={710}
                y={356}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
              >
                Streaming 140 GB through a narrow straw...
              </text>

              <SvgLink
                x1={475}
                y1={270}
                x2={945}
                y2={270}
                progress={1}
                tone={busHot ? "rose" : "cyan"}
                strokeWidth={4}
                dashed
                arrow
              />
              <SvgPacket
                x1={485}
                y1={270}
                x2={935}
                y2={270}
                progress={slowPacket1}
                tone="amber"
                radius={12}
                label="FP16"
              />
              <SvgPacket
                x1={485}
                y1={270}
                x2={935}
                y2={270}
                progress={slowPacket2}
                tone="amber"
                radius={12}
              />
            </svg>

            {/* Left: HBM / VRAM Tank */}
            <div
              style={{
                width: 450,
                height: 460,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                padding: 30,
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <HardDrive size={30} color={TONE_STYLES.cyan.main} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  VRAM / HBM
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      height: 34,
                      borderRadius: 8,
                      backgroundColor: "rgba(56, 189, 248, 0.16)",
                      border: `1px solid ${TONE_STYLES.cyan.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 14px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    <span>Layer Block {i + 1}</span>
                    <span>FP16</span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                  textAlign: "center",
                }}
              >
                140 GB OF WEIGHTS
              </div>
            </div>

            {/* Right: Massive Tensor Core Factory (mostly IDLE) */}
            <div
              style={{
                width: 680,
                height: 460,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  coresIdle
                    ? TONE_STYLES.amber.border
                    : coresPowered
                      ? TONE_STYLES.emerald.border
                      : TOKENS.colors.border
                }`,
                boxShadow: coresIdle
                  ? `0 0 36px ${TONE_STYLES.amber.glow}`
                  : coresPowered
                    ? `0 0 42px ${TONE_STYLES.emerald.glow}`
                    : "none",
                padding: 30,
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Cpu
                    size={30}
                    color={coresIdle ? TONE_STYLES.amber.main : TONE_STYLES.emerald.main}
                  />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                    Tensor Cores (Compute)
                  </span>
                </div>
                <Pill tone={coresIdle ? "amber" : "emerald"} size="sm">
                  {coresIdle ? "8% ACTIVE · IDLE" : "989 TFLOPS"}
                </Pill>
              </div>

              {/* 8x4 Tensor Core Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 10 }}>
                {Array.from({ length: 32 }).map((_, idx) => {
                  const activeCore = !coresIdle ? coresPowered : idx < 3;
                  return (
                    <div
                      key={idx}
                      style={{
                        height: 54,
                        borderRadius: 10,
                        backgroundColor: activeCore
                          ? TONE_STYLES.emerald.bg
                          : "rgba(255, 255, 255, 0.04)",
                        border: `1.5px solid ${
                          activeCore ? TONE_STYLES.emerald.main : "rgba(255, 255, 255, 0.1)"
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: activeCore ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                      }}
                    >
                      {activeCore ? "MAC" : "IDLE"}
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  color: coresIdle ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary,
                  textAlign: "center",
                }}
              >
                {coresIdle
                  ? "92% of math cores waiting for VRAM reads"
                  : "Massive parallel matrix multiplication capacity"}
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P5): One Token = Full Weight Scan + Speed Math */}
      <SceneBeat window={w3}>
        <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%" }}>
          {/* Top: Autoregressive Token Strip + Full-Model Scan Bar */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              padding: "28px 36px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  color: TONE_STYLES.cyan.main,
                }}
              >
                AUTOREGRESSIVE DECODE: 1 NEW TOKEN = READ 100% OF WEIGHTS
              </span>
              <Pill tone="amber" size="sm">
                BANDWIDTH = 1,000 GB/s
              </Pill>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              {["The", "future", "runs", "locally"].map((tok, i) => {
                const shown = i < tokenStep;
                const current = i === tokenStep - 1;
                return (
                  <div
                    key={tok}
                    style={{
                      padding: "14px 28px",
                      borderRadius: 16,
                      backgroundColor: current
                        ? TONE_STYLES.emerald.bg
                        : shown
                          ? TONE_STYLES.cyan.bg
                          : "rgba(255,255,255,0.04)",
                      border: `2px solid ${
                        current
                          ? TONE_STYLES.emerald.main
                          : shown
                            ? TONE_STYLES.cyan.border
                            : TOKENS.colors.border
                      }`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 30,
                      fontWeight: 800,
                      color: current
                        ? TONE_STYLES.emerald.main
                        : shown
                          ? TOKENS.colors.textPrimary
                          : TOKENS.colors.textMuted,
                    }}
                  >
                    {tok}
                  </div>
                );
              })}
              <span
                style={{
                  marginLeft: "auto",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Full weight sweep per word →
              </span>
            </div>

            {/* Full-model sweep indicator */}
            <div
              style={{
                position: "relative",
                height: 36,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.06)",
                border: `1px solid ${TOKENS.colors.border}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${sweepCycle * 85}%`,
                  width: "15%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, transparent, ${TONE_STYLES.cyan.main}, transparent)`,
                  opacity: frame >= cueStream ? 1 : 0.2,
                }}
              />
            </div>
          </div>

          {/* Bottom: Bandwidth Speed Comparison Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
            {/* FP16 Formula */}
            <div
              style={{
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  frame >= cueSeven ? TONE_STYLES.amber.main : TOKENS.colors.border
                }`,
                boxShadow: frame >= cueSeven ? `0 0 38px ${TONE_STYLES.amber.glow}` : "none",
                padding: "36px 40px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                transform: `scale(${interpolate(sevenPop, [0, 1], [0.97, 1])})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill tone="amber" size="md">
                  FP16 WEIGHTS · 140 GB
                </Pill>
                <Gauge size={30} color={TONE_STYLES.amber.main} />
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                1,000 GB/s ÷ 140 GB
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <AnimatedNumber
                  from={0}
                  to={7}
                  progress={progressBetween(frame, cueSeven, cueSeven + 20)}
                  prefix="~"
                  suffix=" tok/s"
                  tone="amber"
                  size={84}
                />
              </div>

              <MeterBar label="Decode Speed Ceiling" percent={25 * sevenPop} tone="amber" valueLabel="1× Baseline" />
            </div>

            {/* 4-bit Formula */}
            <div
              style={{
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  frame >= cueTwenty ? TONE_STYLES.emerald.main : TOKENS.colors.border
                }`,
                boxShadow: frame >= cueTwenty ? `0 0 46px ${TONE_STYLES.emerald.glow}` : "none",
                padding: "36px 40px",
                display: "flex",
                flexDirection: "column",
                gap: 22,
                opacity: frame >= cueTwenty ? 1 : 0.48,
                transform: `scale(${interpolate(twentyPop, [0, 1], [0.97, 1.02])})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill tone="emerald" size="md">
                  4-BIT WEIGHTS · 35 GB
                </Pill>
                <Zap size={30} color={TONE_STYLES.emerald.main} />
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                1,000 GB/s ÷ 35 GB
              </div>

              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <AnimatedNumber
                  from={7}
                  to={28}
                  progress={progressBetween(frame, cueTwenty, cueTwenty + 22)}
                  prefix="~"
                  suffix=" tok/s"
                  tone="emerald"
                  size={84}
                />
              </div>

              <MeterBar label="Decode Speed Ceiling" percent={100 * twentyPop} tone="emerald" valueLabel="4× FASTER" />
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 4 (P6): Dual Streaming Race & Double Win */}
      <SceneBeat window={w4}>
        <div style={{ display: "flex", flexDirection: "column", gap: 32, width: "100%" }}>
          {/* Side-by-side live terminals */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {/* FP16 Slow Terminal */}
            <div
              style={{
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${TONE_STYLES.amber.border}`,
                overflow: "hidden",
                minHeight: 390,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  padding: "16px 24px",
                  backgroundColor: "rgba(245, 158, 11, 0.1)",
                  borderBottom: `1px solid ${TONE_STYLES.amber.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TONE_STYLES.amber.main }}>
                  FP16 · 140 GB · 2× H100
                </span>
                <Pill tone="amber" size="sm">
                  ~7 tok/s
                </Pill>
              </div>
              <div
                style={{
                  padding: 32,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 28,
                  lineHeight: 1.65,
                  color: TOKENS.colors.textSecondary,
                  flex: 1,
                }}
              >
                {RACE_WORDS.slice(0, fp16WordCount).join(" ")}
                <span style={{ color: TONE_STYLES.amber.main }}> ▌</span>
              </div>
            </div>

            {/* 4-bit Fast Terminal */}
            <div
              style={{
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${TONE_STYLES.emerald.main}`,
                boxShadow: `0 0 42px ${TONE_STYLES.emerald.glow}`,
                overflow: "hidden",
                minHeight: 390,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  padding: "16px 24px",
                  backgroundColor: "rgba(52, 211, 153, 0.12)",
                  borderBottom: `1px solid ${TONE_STYLES.emerald.border}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TONE_STYLES.emerald.main }}>
                  4-BIT · 35 GB · 1 WORKSTATION
                </span>
                <Pill tone="emerald" size="sm">
                  ~28 tok/s
                </Pill>
              </div>
              <div
                style={{
                  padding: 32,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 28,
                  lineHeight: 1.65,
                  color: TOKENS.colors.textPrimary,
                  flex: 1,
                }}
              >
                {RACE_WORDS.slice(0, int4WordCount).join(" ")}
                <span style={{ color: TONE_STYLES.emerald.main }}> ▌</span>
              </div>
            </div>
          </div>

          {/* Bottom Stat Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28 }}>
            <StatCallout
              label="BYTES PER WEIGHT"
              value="16b → 4b"
              detail="4× fewer bytes cross the bus every token"
              tone="cyan"
              glow={frame >= cueTransfer}
            />
            <StatCallout
              label="HARDWARE COST"
              value="1 GPU"
              detail="Fits bigger models on laptops & cheaper cards"
              tone="amber"
              glow={frame >= cueCheaper}
            />
            <StatCallout
              label="DECODE SPEEDUP"
              value="3–4× Faster"
              detail="Smaller weights directly lift bandwidth ceiling"
              tone="emerald"
              glow={frame >= cueBoost}
            />
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
