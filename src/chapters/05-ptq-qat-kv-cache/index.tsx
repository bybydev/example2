import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2, Clock, Layers, Users } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const PtqQatKvCacheChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P19
  const c2 = clips[1]; // P20
  const c3 = clips[2]; // P21
  const c4 = clips[3]; // P22

  const b1 = clipRange(c1, chapter.startFrame, 0, 500);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 500);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 520);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, Math.max(300, chapter.durationInFrames - b3.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end, { keepAtEnd: true });

  // Beat 1 (P19): PTQ
  const cueAdvantage = cueFrame(c1, "advantage", Math.round(b1.duration * 0.2), chapter.startFrame);
  const cueCalibrate = cueFrame(c1, "calibrate", Math.round(b1.duration * 0.5), chapter.startFrame);
  const cueMinutes = cueFrame(c1, "minutes", Math.round(b1.duration * 0.68), chapter.startFrame);

  const ptqPacket1 = pulse(frame, cueCalibrate, 46);
  const ptqPacket2 = pulse(frame, cueCalibrate + 20, 46);

  // Beat 2 (P20): QAT 4-Node Polygon Loop
  const cueBelow = cueFrame(c2, "below", Math.round(b2.duration * 0.2), chapter.startFrame);
  const cueSimulated = cueFrame(c2, "simulated", Math.round(b2.duration * 0.58), chapter.startFrame);
  const cueAdjusts = cueFrame(c2, "adjusts", Math.round(b2.duration * 0.84), chapter.startFrame);

  const qatFwd = pulse(frame, cueSimulated, 52);
  const qatBack = pulse(frame, cueAdjusts, 52);

  // Beat 3 (P21): KV Cache Memory Explosion
  const cueSilent = cueFrame(c3, "silent", Math.round(b3.duration * 0.22), chapter.startFrame);
  const cueAttention = cueFrame(c3, "attention", Math.round(b3.duration * 0.44), chapter.startFrame);
  const cueExplodes = cueFrame(c3, "explodes", Math.round(b3.duration * 0.88), chapter.startFrame);

  const kvGrow = progressBetween(frame, cueAttention, cueExplodes + 18);
  const contextK = Math.round(interpolate(kvGrow, [0, 1], [4, 128]));
  const kvWidthPct = interpolate(kvGrow, [0, 1], [10, 74]);

  // Beat 4 (P22): KV Cache Quantization Relief
  const cueCompressing = cueFrame(c4, "Compressing", Math.round(b4.duration * 0.16), chapter.startFrame);
  const cueHalf = cueFrame(c4, "half", Math.round(b4.duration * 0.46), chapter.startFrame);
  const cueConcurrency = cueFrame(c4, "concurrency", Math.round(b4.duration * 0.88), chapter.startFrame);

  const kvShrink = springAt(frame, fps, cueHalf);
  const shrunkKvPct = interpolate(kvShrink, [0, 1], [66, 22]);
  const usersPop = springAt(frame, fps, cueConcurrency);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="slide" from={cueAdvantage} volume={0.26} />
      <Sfx name="data-blip" from={cueCalibrate} volume={0.28} />
      <Sfx name="success-ding" from={cueMinutes} volume={0.3} />

      {/* Beat 2 SFX */}
      <Sfx name="pop-in" from={cueBelow} volume={0.28} />
      <Sfx name="toggle-on" from={cueSimulated} durationInFrames={35} volume={0.25} />
      <Sfx name="data-blip" from={cueAdjusts} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="slide" from={cueSilent} volume={0.26} />
      <Sfx name="pop-in" from={cueAttention} volume={0.26} />
      <Sfx name="riser-short" from={Math.max(b3.start, cueExplodes - 36)} durationInFrames={42} volume={0.22} />
      <Sfx name="thud-low" from={cueExplodes} volume={0.34} />

      {/* Beat 4 SFX */}
      <Sfx name="toggle-on" from={cueCompressing} durationInFrames={35} volume={0.25} />
      <Sfx name="scale-down" from={cueHalf} volume={0.3} />
      <Sfx name="pop-in" from={cueConcurrency} volume={0.3} />

      {/* BEAT 1 (P19): PTQ Fast-Track Pipeline */}
      <SceneBeat window={w1}>
        <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%" }}>
          {/* Active Top Track: PTQ */}
          <div
            style={{
              position: "relative",
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueMinutes ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
              boxShadow: frame >= cueMinutes ? `0 0 42px ${TONE_STYLES.emerald.glow}` : "none",
              padding: "40px 44px",
              display: "flex",
              flexDirection: "column",
              gap: 34,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="cyan" size="lg">
                POST-TRAINING QUANTIZATION (PTQ)
              </Pill>
              <div style={{ display: "flex", gap: 14 }}>
                <Pill tone="emerald" size="md">
                  <Clock size={18} />
                  10–30 MINUTES
                </Pill>
                <Pill tone="emerald" size="md">
                  NO RETRAINING
                </Pill>
              </div>
            </div>

            <div style={{ position: "relative", display: "grid", gridTemplateColumns: "1fr 140px 1fr 140px 1fr", alignItems: "center" }}>
              <NodeBox
                tag="STEP 1"
                title="Pretrained FP16 Model"
                subtitle="Frozen weights ready on disk"
                tone="cyan"
                glow={frame >= cueAdvantage}
              />

              <svg width={140} height={100} viewBox="0 0 140 100">
                <SvgLink x1={10} y1={50} x2={130} y2={50} progress={1} tone="cyan" strokeWidth={4} arrow />
                {frame >= cueCalibrate ? (
                  <SvgPacket x1={16} y1={50} x2={122} y2={50} progress={ptqPacket1} tone="amber" radius={9} label="128" />
                ) : null}
              </svg>

              <NodeBox
                tag="STEP 2 · CALIBRATE"
                title="SmoothQuant / GPTQ / AWQ"
                subtitle="~128–512 sample sentences find scales"
                tone="amber"
                glow={frame >= cueCalibrate}
              />

              <svg width={140} height={100} viewBox="0 0 140 100">
                <SvgLink x1={10} y1={50} x2={130} y2={50} progress={1} tone="emerald" strokeWidth={4} arrow />
                {frame >= cueMinutes ? (
                  <SvgPacket x1={16} y1={50} x2={122} y2={50} progress={ptqPacket2} tone="emerald" radius={9} label="INT4" />
                ) : null}
              </svg>

              <NodeBox
                tag="OUTPUT"
                title="4-bit / 8-bit Artifact"
                subtitle="Ready to deploy immediately"
                tone="emerald"
                glow={frame >= cueMinutes}
              />
            </div>
          </div>

          {/* Teased Bottom Track: QAT */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: "rgba(23, 33, 56, 0.55)",
              border: `1.5px dashed ${TOKENS.colors.border}`,
              padding: "26px 40px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: 0.55,
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
              Need sub-4-bit or maximum reasoning fidelity?
            </span>
            <Pill tone="amber" size="md">
              NEXT: QUANTIZATION-AWARE TRAINING (QAT) →
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P20): QAT Closed 4-Node Polygon Loop */}
      <SceneBeat window={w2}>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, width: "100%" }}>
          {/* Compact Top PTQ Reference Strip */}
          <div
            style={{
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
              padding: "16px 32px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: 0.72,
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 700, color: TONE_STYLES.cyan.main }}>
              PTQ: FP16 Model → Calibrate (~128 samples) → 4-bit Ready (Fast &amp; Cheap)
            </span>
            <Pill tone="cyan" size="sm">
              POST-TRAINING
            </Pill>
          </div>

          {/* Main QAT 4-Node Rectangular Polygon Loop (Zero Overlapping Arrows) */}
          <div
            style={{
              position: "relative",
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueAdjusts ? TONE_STYLES.emerald.main : TONE_STYLES.amber.border}`,
              boxShadow: frame >= cueAdjusts ? `0 0 42px ${TONE_STYLES.emerald.glow}` : "none",
              padding: "36px 48px",
              height: 670,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="amber" size="lg">
                QUANTIZATION-AWARE TRAINING (QAT)
              </Pill>
              <Pill tone={frame >= cueAdjusts ? "emerald" : "neutral"} size="md">
                BEST FOR ULTRA-LOW BITS &amp; STRICT BENCHMARKS
              </Pill>
            </div>

            {/* 4-Node Polygon Layout + SVG Connectors */}
            <div style={{ position: "relative", flex: 1, marginTop: 20 }}>
              <svg
                width={1660}
                height={520}
                viewBox="0 0 1660 520"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {/* Top edge: FP Weights -> FakeQuant */}
                <SvgLink x1={590} y1={105} x2={1055} y2={105} progress={1} tone="cyan" strokeWidth={4} arrow />
                <text x={822} y={84} textAnchor="middle" fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                  FORWARD PASS
                </text>
                {frame >= cueSimulated ? (
                  <SvgPacket x1={600} y1={105} x2={1045} y2={105} progress={qatFwd} tone="amber" radius={9} label="Round" />
                ) : null}

                {/* Right edge: FakeQuant -> Loss */}
                <SvgLink x1={1340} y1={190} x2={1340} y2={330} progress={1} tone="amber" strokeWidth={4} arrow />

                {/* Bottom edge: Loss -> STE Gradient Update */}
                <SvgLink x1={1055} y1={415} x2={590} y2={415} progress={1} tone="emerald" strokeWidth={4} arrow />
                <text x={822} y={456} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                  BACKPROP VIA STRAIGHT-THROUGH ESTIMATOR (STE)
                </text>
                {frame >= cueAdjusts ? (
                  <SvgPacket x1={1045} y1={415} x2={600} y2={415} progress={qatBack} tone="emerald" radius={9} label="∇W" />
                ) : null}

                {/* Left edge: Update -> FP Weights */}
                <SvgLink x1={305} y1={330} x2={305} y2={190} progress={1} tone="emerald" strokeWidth={4} arrow />
              </svg>

              {/* Top-Left Node */}
              <div style={{ position: "absolute", top: 24, left: 30, width: 550 }}>
                <NodeBox
                  tag="MASTER COPY"
                  title="FP32 / BF16 Weights"
                  subtitle="Full precision kept during training updates"
                  tone="cyan"
                  glow={frame >= cueBelow}
                />
              </div>

              {/* Top-Right Node */}
              <div style={{ position: "absolute", top: 24, right: 30, width: 550 }}>
                <NodeBox
                  tag="SIMULATED ROUNDING"
                  title="FakeQuant Node (INT4 Sim)"
                  subtitle="Injects real quantization noise into forward pass"
                  tone="amber"
                  glow={frame >= cueSimulated}
                />
              </div>

              {/* Bottom-Right Node */}
              <div style={{ position: "absolute", bottom: 24, right: 30, width: 550 }}>
                <NodeBox
                  tag="OBJECTIVE"
                  title="Task Loss (Feels the Noise)"
                  subtitle="Penalizes errors caused by coarse rounding"
                  tone="rose"
                  glow={frame >= cueSimulated}
                />
              </div>

              {/* Bottom-Left Node */}
              <div style={{ position: "absolute", bottom: 24, left: 30, width: 550 }}>
                <NodeBox
                  tag="ADAPTATION"
                  title="Weight Optimizer Step"
                  subtitle="Weights shift to stay accurate after rounding"
                  tone="emerald"
                  glow={frame >= cueAdjusts}
                />
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P21): The Hidden Memory Thief — KV Cache Explosion */}
      <SceneBeat window={w3}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= cueExplodes ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
            boxShadow: frame >= cueExplodes ? `0 0 48px ${TONE_STYLES.rose.glow}` : "none",
            padding: "40px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 34,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="rose" size="lg">
              <AlertTriangle size={20} />
              LONG CONTEXT MEMORY THIEF: THE KV CACHE
            </Pill>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
                Context Window:
              </span>
              <Pill tone={contextK > 64 ? "rose" : "amber"} size="lg">
                {contextK}K TOKENS
              </Pill>
            </div>
          </div>

          {/* Stacked GPU VRAM Bar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 20 }}>
              <span style={{ color: TOKENS.colors.textSecondary }}>80 GB GPU VRAM ALLOCATION</span>
              <span style={{ color: frame >= cueExplodes ? TONE_STYLES.rose.main : TOKENS.colors.textMuted, fontWeight: 800 }}>
                {frame >= cueExplodes ? "VRAM CEILING EXCEEDED (OOM!)" : "80 GB LIMIT"}
              </span>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                height: 140,
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${frame >= cueExplodes ? TONE_STYLES.rose.main : TOKENS.colors.borderStrong}`,
                padding: 12,
                display: "flex",
                gap: 12,
                overflow: "hidden",
              }}
            >
              {/* Fixed 4-bit weights (calm emerald) */}
              <div
                style={{
                  width: "34%",
                  height: "100%",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.main}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  flexShrink: 0,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TONE_STYLES.emerald.main }}>
                  4-BIT WEIGHTS
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  Fixed · 35 GB
                </span>
              </div>

              {/* Expanding FP16 KV Cache */}
              <div
                style={{
                  width: `${kvWidthPct}%`,
                  height: "100%",
                  borderRadius: 14,
                  backgroundColor: frame >= cueExplodes ? "rgba(251, 113, 133, 0.28)" : TONE_STYLES.amber.bg,
                  border: `2px solid ${frame >= cueExplodes ? TONE_STYLES.rose.main : TONE_STYLES.amber.main}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  opacity: frame >= cueAttention ? 1 : 0.25,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: frame >= cueExplodes ? TONE_STYLES.rose.main : TONE_STYLES.amber.main,
                    whiteSpace: "nowrap",
                  }}
                >
                  KV CACHE (FP16)
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textPrimary, whiteSpace: "nowrap" }}>
                  Keys &amp; Values × {contextK}K tokens
                </span>
              </div>
            </div>
          </div>

          {/* Context Milestone Track */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
            {[
              { ctx: "4K Context", desc: "Tiny cache — weights dominate", active: true, tone: "cyan" as const },
              { ctx: "32K Context", desc: "Cache swells to tens of GB", active: contextK >= 32, tone: "amber" as const },
              { ctx: "128K Context", desc: "Cache dwarfs weights → GPU OOM!", active: contextK >= 100, tone: "rose" as const },
            ].map((m) => (
              <div
                key={m.ctx}
                style={{
                  padding: "22px 26px",
                  borderRadius: 18,
                  backgroundColor: m.active ? TONE_STYLES[m.tone].bg : TOKENS.colors.surfaceElevated,
                  border: `1.5px solid ${m.active ? TONE_STYLES[m.tone].main : TOKENS.colors.border}`,
                  opacity: m.active ? 1 : 0.45,
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TONE_STYLES[m.tone].main }}>
                  {m.ctx}
                </div>
                <div style={{ marginTop: 6, fontSize: 19, color: TOKENS.colors.textSecondary }}>
                  {m.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 4 (P22): KV Cache Quantization Relief */}
      <SceneBeat window={w4}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= cueHalf ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
            boxShadow: frame >= cueHalf ? `0 0 44px ${TONE_STYLES.emerald.glow}` : "none",
            padding: "40px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 34,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="emerald" size="lg">
              <Layers size={20} />
              KV CACHE QUANTIZATION (FP8 / INT8 / INT4)
            </Pill>
            <Pill tone={frame >= cueCompressing ? "emerald" : "amber"} size="lg">
              {frame >= cueCompressing ? "KV QUANT: ENABLED ✓" : "KV CACHE: FP16"}
            </Pill>
          </div>

          {/* Compressed VRAM Bar revealing Free Concurrency Headroom */}
          <div
            style={{
              width: "100%",
              height: 150,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `2px solid ${TONE_STYLES.emerald.border}`,
              padding: 12,
              display: "flex",
              gap: 12,
            }}
          >
            {/* 4-bit Weights */}
            <div
              style={{
                width: "34%",
                height: "100%",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TONE_STYLES.cyan.main}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                flexShrink: 0,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TONE_STYLES.cyan.main }}>
                4-BIT WEIGHTS
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                35 GB
              </span>
            </div>

            {/* Shrinking KV Cache Bar */}
            <div
              style={{
                width: `${shrunkKvPct}%`,
                height: "100%",
                borderRadius: 14,
                backgroundColor: kvShrink > 0.4 ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                border: `2px solid ${kvShrink > 0.4 ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: kvShrink > 0.4 ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main,
                }}
              >
                {kvShrink > 0.4 ? "KV (FP8/INT4)" : "KV (FP16)"}
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textPrimary }}>
                {kvShrink > 0.4 ? "2×–4× Smaller!" : "Bloated"}
              </span>
            </div>

            {/* Freed Headroom filled with Concurrent Users */}
            <div
              style={{
                flex: 1,
                height: "100%",
                borderRadius: 14,
                border: `2px dashed ${TONE_STYLES.emerald.border}`,
                backgroundColor: "rgba(52, 211, 153, 0.06)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                padding: "0 16px",
                opacity: fadeIn(frame, cueHalf + 6, 12),
              }}
            >
              {["User 1", "User 2", "User 3", "User 4"].map((u, i) => (
                <div
                  key={u}
                  style={{
                    padding: "12px 16px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.main}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TONE_STYLES.emerald.main,
                    transform: `scale(${interpolate(usersPop, [0, 1], [0.85, 1])})`,
                    opacity: frame >= cueConcurrency + i * 3 ? 1 : 0.35,
                  }}
                >
                  <Users size={18} />
                  {u}
                </div>
              ))}
            </div>
          </div>

          {/* Production Pairing Callout */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
            }}
          >
            <div
              style={{
                padding: "24px 28px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <CheckCircle2 size={30} color={TONE_STYLES.cyan.main} />
              <div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700 }}>
                  Longer Context Windows
                </div>
                <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                  Fit 64K–128K prompts without running out of VRAM
                </div>
              </div>
            </div>
            <div
              style={{
                padding: "24px 28px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <CheckCircle2 size={30} color={TONE_STYLES.emerald.main} />
              <div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700 }}>
                  Higher User Concurrency
                </div>
                <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                  Serve multiple parallel requests on the exact same GPU
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
