import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Cloud, Cpu, Laptop, Layers, Server } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { CheckRow, SvgPathDraw } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const PARETO_POINTS = [
  { id: "Q2_K", x: 320, y: 400, size: "22 GB", qual: "78%", tone: "rose" as const, note: "Brain-damage cliff!" },
  { id: "Q4_K_M", x: 560, y: 126, size: "40 GB", qual: "98.5%", tone: "emerald" as const, note: "Sweet Spot!" },
  { id: "Q5_K_M", x: 760, y: 108, size: "48 GB", qual: "99.3%", tone: "cyan" as const, note: "" },
  { id: "Q6_K", x: 960, y: 98, size: "58 GB", qual: "99.7%", tone: "cyan" as const, note: "Near-lossless" },
  { id: "Q8_0", x: 1240, y: 92, size: "74 GB", qual: "99.9%", tone: "amber" as const, note: "" },
  { id: "FP16", x: 1520, y: 88, size: "140 GB", qual: "100%", tone: "amber" as const, note: "Full Baseline" },
];

export const PracticalFormatsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P23
  const c2 = clips[1]; // P24
  const c3 = clips[2]; // P25
  const c4 = clips[3]; // P26
  const c5 = clips[4]; // P27

  const b1 = clipRange(c1, chapter.startFrame, 0, 560);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 560);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 560);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, 480);
  const b5 = clipRange(c5, chapter.startFrame, b4.end, Math.max(300, chapter.durationInFrames - b4.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end, { keepAtEnd: true });

  // Beat 1 (P23): GGUF Filename Anatomy
  const cueCryptic = cueFrame(c1, "cryptic", Math.round(b1.duration * 0.14), chapter.startFrame);
  const cueBase = cueFrame(c1, "base", Math.round(b1.duration * 0.44), chapter.startFrame);
  const cueNested = cueFrame(c1, "nested", Math.round(b1.duration * 0.64), chapter.startFrame);
  const cueSensitive = cueFrame(c1, "sensitive", Math.round(b1.duration * 0.84), chapter.startFrame);

  // Beat 2 (P24): Pareto Curve
  const cueKnee = cueFrame(c2, "knee", Math.round(b2.duration * 0.16), chapter.startFrame);
  const cueCliff = cueFrame(c2, "cliff", Math.round(b2.duration * 0.34), chapter.startFrame);
  const cueSweet = cueFrame(c2, "sweet", Math.round(b2.duration * 0.58), chapter.startFrame);
  const cueLossless = cueFrame(c2, "lossless", Math.round(b2.duration * 0.88), chapter.startFrame);

  const curveDraw = progressBetween(frame, cueKnee, cueSweet + 24);
  const sweetHalo = springAt(frame, fps, cueSweet);

  // Beat 3 (P25): W4A16 vs W8A8/FP8
  const cueSingle = cueFrame(c3, "single", Math.round(b3.duration * 0.16), chapter.startFrame);
  const cueDozens = cueFrame(c3, "dozens", Math.round(b3.duration * 0.54), chapter.startFrame);
  const cueNative = cueFrame(c3, "native", Math.round(b3.duration * 0.8), chapter.startFrame);

  // Beat 4 (P26): Perplexity Trap
  const cuePerplexity = cueFrame(c4, "perplexity", Math.round(b4.duration * 0.2), chapter.startFrame);
  const cueSlipping = cueFrame(c4, "slipping", Math.round(b4.duration * 0.46), chapter.startFrame);
  const cueValidate = cueFrame(c4, "validate", Math.round(b4.duration * 0.76), chapter.startFrame);

  // Beat 5 (P27): Practical Cheat Sheet
  const cueLaptops = cueFrame(c5, "laptops", Math.round(b5.duration * 0.2), chapter.startFrame);
  const cueSpare = cueFrame(c5, "spare", Math.round(b5.duration * 0.42), chapter.startFrame);
  const cueCloud = cueFrame(c5, "cloud", Math.round(b5.duration * 0.62), chapter.startFrame);
  const cueCrowding = cueFrame(c5, "crowding", Math.round(b5.duration * 0.86), chapter.startFrame);

  const cheatRows = [
    {
      scenario: "Local Laptop / Single GPU (Default)",
      detail: "Best balance of VRAM, speed & quality",
      pick: "GGUF Q4_K_M",
      tone: "emerald" as const,
      cue: cueLaptops,
      Icon: Laptop,
    },
    {
      scenario: "Local Max Fidelity (Extra VRAM)",
      detail: "Near-lossless polish for coding & writing",
      pick: "GGUF Q5_K_M / Q6_K",
      tone: "cyan" as const,
      cue: cueSpare,
      Icon: Cpu,
    },
    {
      scenario: "High-Traffic Cloud API (H100 / B200)",
      detail: "Native low-bit Tensor Core throughput",
      pick: "FP8 (W8A8) or AWQ",
      tone: "amber" as const,
      cue: cueCloud,
      Icon: Cloud,
    },
    {
      scenario: "Long Context / High Concurrency",
      detail: "Cuts growing context footprint by 2×–4×",
      pick: "+ FP8 / INT8 KV Cache",
      tone: "emerald" as const,
      cue: cueCrowding,
      Icon: Layers,
    },
  ];

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 1 SFX */}
      <Sfx name="slide" from={cueCryptic} volume={0.26} />
      <Sfx name="pop-in" from={cueBase} volume={0.28} />
      <Sfx name="pop-in" from={cueNested} volume={0.28} />
      <Sfx name="chime-positive" from={cueSensitive} durationInFrames={45} volume={0.25} />

      {/* Beat 2 SFX */}
      <Sfx name="whoosh-soft" from={cueKnee} durationInFrames={40} volume={0.25} />
      <Sfx name="error-buzz" from={cueCliff} volume={0.28} />
      <Sfx name="success-ding" from={cueSweet} volume={0.32} />
      <Sfx name="click-subtle" from={cueLossless} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="slide" from={cueSingle} volume={0.26} />
      <Sfx name="slide" from={cueDozens} volume={0.26} />
      <Sfx name="power-up" from={cueNative} durationInFrames={35} volume={0.22} />

      {/* Beat 4 SFX */}
      <Sfx name="pop-in" from={cuePerplexity} volume={0.26} />
      <Sfx name="glitch-short" from={cueSlipping} volume={0.28} />
      <Sfx name="success-ding" from={cueValidate} volume={0.3} />

      {/* Beat 5 SFX */}
      <Sfx name="pop-in" from={cueLaptops} volume={0.28} />
      <Sfx name="pop-in" from={cueSpare} volume={0.28} />
      <Sfx name="pop-in" from={cueCloud} volume={0.28} />
      <Sfx name="success-ding" from={cueCrowding} volume={0.3} />

      {/* BEAT 1 (P23): Exploded GGUF Filename Anatomy */}
      <SceneBeat window={w1}>
        <div style={{ display: "flex", flexDirection: "column", gap: 36, width: "100%" }}>
          {/* Ecosystem Brand Bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
            <BrandChip name="huggingface" size={26} tone="amber" />
            <BrandChip name="ollama" size={26} tone="cyan" />
            <BrandChip name="meta" label="Llama" size={26} tone="neutral" />
            <BrandChip name="qwen" size={26} tone="neutral" />
          </div>

          {/* Hero Filename Strip */}
          <div
            style={{
              padding: "36px 40px",
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 54,
              fontWeight: 800,
              letterSpacing: "-0.02em",
            }}
          >
            <span style={{ color: TOKENS.colors.textSecondary }}>Llama-3-70B-</span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 14,
                backgroundColor: frame >= cueBase ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.05)",
                border: `2px solid ${frame >= cueBase ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
                color: TONE_STYLES.cyan.main,
              }}
            >
              Q4
            </span>
            <span style={{ color: TOKENS.colors.textMuted }}>_</span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 14,
                backgroundColor: frame >= cueNested ? TONE_STYLES.amber.bg : "rgba(255,255,255,0.05)",
                border: `2px solid ${frame >= cueNested ? TONE_STYLES.amber.main : TOKENS.colors.border}`,
                color: TONE_STYLES.amber.main,
              }}
            >
              K
            </span>
            <span style={{ color: TOKENS.colors.textMuted }}>_</span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 14,
                backgroundColor: frame >= cueSensitive ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.05)",
                border: `2px solid ${frame >= cueSensitive ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
                color: TONE_STYLES.emerald.main,
              }}
            >
              M
            </span>
            <span style={{ color: TOKENS.colors.textMuted }}>.</span>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 14,
                backgroundColor: "rgba(255,255,255,0.06)",
                border: `2px solid ${TOKENS.colors.borderStrong}`,
                color: TOKENS.colors.textPrimary,
              }}
            >
              gguf
            </span>
          </div>

          {/* 4 Exploded Decoding Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
            {[
              {
                token: "Q4",
                title: "4-Bit Base",
                desc: "Bulk feed-forward layers quantized down to 4 bits",
                tone: "cyan" as const,
                active: frame >= cueBase,
              },
              {
                token: "K",
                title: "K-Quants",
                desc: "Nested super-blocks with quantized micro-scales",
                tone: "amber" as const,
                active: frame >= cueNested,
              },
              {
                token: "M",
                title: "Medium Mix",
                desc: "Auto-promotes sensitive attention & output layers to 6-bit!",
                tone: "emerald" as const,
                active: frame >= cueSensitive,
              },
              {
                token: ".gguf",
                title: "Single Portable File",
                desc: "Metadata + tensors ready for CPU & GPU runtimes",
                tone: "neutral" as const,
                active: frame >= cueCryptic,
              },
            ].map((card) => {
              const t = TONE_STYLES[card.tone];
              return (
                <div
                  key={card.token}
                  style={{
                    borderRadius: 22,
                    padding: "26px 26px",
                    backgroundColor: card.active ? TOKENS.colors.surfaceElevated : TOKENS.colors.surface,
                    border: `2px solid ${card.active ? t.main : TOKENS.colors.border}`,
                    boxShadow: card.active && card.tone !== "neutral" ? `0 0 32px ${t.glow}` : "none",
                    opacity: card.active ? 1 : 0.45,
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <Pill tone={card.tone} size="md">
                    {card.token}
                  </Pill>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    {card.title}
                  </div>
                  <div style={{ fontSize: 19, lineHeight: 1.45, color: TOKENS.colors.textSecondary }}>
                    {card.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P24): Quality vs Size Pareto Curve */}
      <SceneBeat window={w2}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.emerald.border}`,
            padding: "34px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="emerald" size="lg">
              QUALITY RETENTION VS MODEL SIZE (70B MODEL)
            </Pill>
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 34,
                color: TONE_STYLES.emerald.main,
                opacity: fadeIn(frame, cueSweet, 12),
              }}
            >
              Q4_K_M sits right on the golden knee!
            </span>
          </div>

          <svg width={1670} height={560} viewBox="0 0 1670 560">
            {/* Axes */}
            <line x1={150} y1={480} x2={1590} y2={480} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />
            <line x1={150} y1={50} x2={150} y2={480} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />

            {/* Horizontal grid lines */}
            {[
              { y: 88, label: "100%" },
              { y: 190, label: "95%" },
              { y: 295, label: "85%" },
              { y: 400, label: "75%" },
            ].map((g) => (
              <g key={g.label}>
                <line x1={150} y1={g.y} x2={1590} y2={g.y} stroke="rgba(255,255,255,0.08)" strokeWidth={1.5} strokeDasharray="6 6" />
                <text x={130} y={g.y + 7} textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
                  {g.label}
                </text>
              </g>
            ))}

            {/* Axis Labels */}
            <text x={870} y={542} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={700}>
              MODEL FILE SIZE (GB) →
            </text>

            {/* Pareto Curve */}
            <SvgPathDraw
              d="M 320 400 C 400 260, 470 142, 560 126 C 680 105, 860 100, 960 98 L 1240 92 L 1520 88"
              progress={curveDraw}
              tone="emerald"
              strokeWidth={5}
            />

            {/* Sweet Spot Halo on Q4_K_M */}
            {frame >= cueSweet ? (
              <circle
                cx={560}
                cy={126}
                r={interpolate(sweetHalo, [0, 1], [16, 42])}
                fill="rgba(52, 211, 153, 0.22)"
                stroke={TONE_STYLES.emerald.main}
                strokeWidth={2.5}
              />
            ) : null}

            {/* Data Points */}
            {PARETO_POINTS.map((pt) => {
              const t = TONE_STYLES[pt.tone];
              const highlight =
                (pt.id === "Q2_K" && frame >= cueCliff) ||
                (pt.id === "Q4_K_M" && frame >= cueSweet) ||
                ((pt.id === "Q6_K" || pt.id === "Q8_0") && frame >= cueLossless);
              return (
                <g key={pt.id}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={highlight ? 14 : 9}
                    fill={t.main}
                    stroke="#FFF"
                    strokeWidth={highlight ? 3.5 : 2}
                  />
                  <text
                    x={pt.x}
                    y={pt.y - 26}
                    textAnchor="middle"
                    fill={t.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={highlight ? 23 : 19}
                    fontWeight={800}
                  >
                    {pt.id}
                  </text>
                  <text
                    x={pt.x}
                    y={510}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                  >
                    {pt.size}
                  </text>
                  {pt.note ? (
                    <text
                      x={pt.x}
                      y={pt.id === "Q2_K" ? pt.y + 42 : pt.y + 46}
                      textAnchor="middle"
                      fill={t.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={700}
                    >
                      {pt.note}
                    </text>
                  ) : null}
                </g>
              );
            })}
          </svg>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P25): Local Weight-Only (W4A16) vs Datacenter FP8 (W8A8) */}
      <SceneBeat window={w3}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
          {/* Left: W4A16 Local / Single User */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueSingle ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
              boxShadow: frame >= cueSingle ? `0 0 38px ${TONE_STYLES.cyan.glow}` : "none",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 26,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="cyan" size="lg">
                <Laptop size={20} />
                W4A16 · SINGLE USER / LOCAL
              </Pill>
              <Pill tone="amber" size="sm">
                MEMORY-BOUND
              </Pill>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.main}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TONE_STYLES.cyan.main,
                }}
              >
                1. Store Weights in 4-bit (4× less VRAM transfer)
              </div>
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                2. Unpack on-the-fly → FP16 Math in registers
              </div>
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  color: TONE_STYLES.emerald.main,
                }}
              >
                Best for: Ollama, llama.cpp, single-GPU workstations
              </div>
            </div>
          </div>

          {/* Right: W8A8 / FP8 Datacenter High-Batch */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueNative ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
              boxShadow: frame >= cueNative ? `0 0 44px ${TONE_STYLES.emerald.glow}` : "none",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 26,
              opacity: frame >= cueDozens ? 1 : 0.45,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="emerald" size="lg">
                <Server size={20} />
                W8A8 / FP8 · HIGH-BATCH CLOUD
              </Pill>
              <BrandChip name="nvidia" label="Hopper / Blackwell" size={22} tone="emerald" />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.main}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                }}
              >
                1. Dozens of concurrent users → Compute-Bound!
              </div>
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.main}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                }}
              >
                2. Native FP8 × FP8 Tensor Core Matrix Math (2× FLOPS)
              </div>
              <div
                style={{
                  padding: "22px 24px",
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Best for: vLLM, SGLang, production API serving
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 4 (P26): The Perplexity Illusion & Real Evals */}
      <SceneBeat window={w4}>
        <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 36, alignItems: "center", width: "100%" }}>
          {/* Left: Misleading Perplexity Metric */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.amber.border}`,
              padding: "40px 36px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <Pill tone="amber" size="md">
              SURFACE METRIC ALONE
            </Pill>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
              Perplexity Delta
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 82,
                fontWeight: 900,
                color: TONE_STYLES.amber.main,
              }}
            >
              +0.08
            </div>
            <div
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.main}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 700,
                color: TONE_STYLES.amber.main,
              }}
            >
              &quot;Looks almost identical...&quot;
            </div>
            <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary, textAlign: "center", lineHeight: 1.45 }}>
              Next-token averages hide rare precision failures on structured tasks.
            </div>
          </div>

          {/* Right: Real Production Eval Harness */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                frame >= cueValidate
                  ? TONE_STYLES.emerald.main
                  : frame >= cueSlipping
                    ? TONE_STYLES.rose.main
                    : TOKENS.colors.border
              }`,
              boxShadow:
                frame >= cueValidate
                  ? `0 0 42px ${TONE_STYLES.emerald.glow}`
                  : frame >= cueSlipping
                    ? `0 0 36px ${TONE_STYLES.rose.glow}`
                    : "none",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Real Production Eval Suite
              </span>
              <Pill tone={frame >= cueValidate ? "emerald" : "rose"} size="sm">
                {frame >= cueValidate ? "VALIDATED BEFORE SHIP ✓" : "HIDDEN REGRESSIONS"}
              </Pill>
            </div>

            <CheckRow
              label="Strict JSON Schema & Tool Calling"
              detail="Missing closing brace or wrong key type breaks pipelines"
              status={frame >= cueValidate ? "PASS (99.4%)" : "DRIFT DETECTED"}
              tone={frame >= cueValidate ? "emerald" : "rose"}
              icon={frame >= cueValidate ? "✓" : "!"}
              active={frame >= cueSlipping}
            />
            <CheckRow
              label="Tricky Code Refactor & Edge Cases"
              detail="Subtle off-by-one bugs emerge first at low precision"
              status={frame >= cueValidate ? "PASS (98.8%)" : "BUG SLIP"}
              tone={frame >= cueValidate ? "emerald" : "rose"}
              icon={frame >= cueValidate ? "✓" : "!"}
              active={frame >= cueSlipping}
            />
            <CheckRow
              label="Multi-Step Math & Reasoning"
              detail="Small logit shifts compound across chain-of-thought steps"
              status={frame >= cueValidate ? "VERIFIED" : "TEST REQUIRED"}
              tone={frame >= cueValidate ? "emerald" : "amber"}
              icon={frame >= cueValidate ? "✓" : "?"}
              active={frame >= cueSlipping}
            />
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 5 (P27): Practical Decision Cheat Sheet (Spacious Single-Line Title) */}
      <SceneBeat window={w5}>
        <div style={{ display: "flex", flexDirection: "column", gap: 30, width: "100%" }}>
          <SectionTitle
            title="Which Quantization Format Should You Pick?"
            tone="emerald"
            align="center"
            style={{ marginBottom: 4 }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {cheatRows.map((row, idx) => {
              const active = frame >= row.cue;
              const t = TONE_STYLES[row.tone];
              const RowIcon = row.Icon;
              return (
                <div key={row.scenario} style={{ ...slideUpStyle(frame, fps, b5.start + idx * 4, 18) }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "24px 34px",
                      borderRadius: 22,
                      backgroundColor: active ? TOKENS.colors.surfaceElevated : TOKENS.colors.surface,
                      border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                      boxShadow: active ? `0 0 32px ${t.glow}` : "none",
                      opacity: active ? 1 : 0.48,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                      <div
                        style={{
                          width: 58,
                          height: 58,
                          borderRadius: 16,
                          backgroundColor: active ? t.bg : "rgba(255,255,255,0.05)",
                          border: `1.5px solid ${active ? t.border : TOKENS.colors.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <RowIcon size={28} color={active ? t.main : TOKENS.colors.textMuted} />
                      </div>
                      <div>
                        <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                          {row.scenario}
                        </div>
                        <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                          {row.detail}
                        </div>
                      </div>
                    </div>

                    <Pill tone={row.tone} size="lg">
                      {row.pick}
                    </Pill>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
