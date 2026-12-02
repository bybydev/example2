import React from "react";
import { Layers, Scissors, SlidersHorizontal, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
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
  stagger,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";

const PRUNE_EDGES = [
  { x1: 60, y1: 45, x2: 195, y2: 35, cut: false },
  { x1: 60, y1: 45, x2: 195, y2: 105, cut: true },
  { x1: 60, y1: 45, x2: 195, y2: 175, cut: true },
  { x1: 60, y1: 115, x2: 195, y2: 35, cut: true },
  { x1: 60, y1: 115, x2: 195, y2: 105, cut: false },
  { x1: 60, y1: 115, x2: 195, y2: 175, cut: false },
  { x1: 60, y1: 185, x2: 195, y2: 35, cut: true },
  { x1: 60, y1: 185, x2: 195, y2: 105, cut: true },
  { x1: 60, y1: 185, x2: 195, y2: 175, cut: false },
  { x1: 195, y1: 35, x2: 330, y2: 75, cut: false },
  { x1: 195, y1: 105, x2: 330, y2: 75, cut: true },
  { x1: 195, y1: 105, x2: 330, y2: 155, cut: false },
  { x1: 195, y1: 175, x2: 330, y2: 75, cut: true },
  { x1: 195, y1: 175, x2: 330, y2: 155, cut: false },
];

export const CompressionToolkitChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c2 = clips[0];
  const c3 = clips[1];

  const r2 = clipRange(c2, chapter.startFrame, 0, 980);
  const r3 = clipRange(c3, chapter.startFrame, r2.end, 980);

  const w2 = sceneWindow(frame, r2.start, r2.end);
  const w3 = sceneWindow(frame, r3.start, r3.end, { keepAtEnd: true });

  // Beat 2 cues
  const quantCue = cueFrame(c2, "Quantization", Math.round(r2.duration * 0.14), chapter.startFrame);
  const pruneCue = cueFrame(c2, "Pruning", Math.round(r2.duration * 0.34), chapter.startFrame);
  const scissorsCue = cueFrame(c2, "scissors", Math.round(r2.duration * 0.40), chapter.startFrame);
  const distillCue = cueFrame(c2, "distillation", Math.round(r2.duration * 0.56), chapter.startFrame);
  const mentorCue = cueFrame(c2, "mentor", Math.round(r2.duration * 0.72), chapter.startFrame);
  const familiesCue = cueFrame(c2, "families", Math.round(r2.duration * 0.88), chapter.startFrame);

  // Beat 3 cues
  const hintonCue = cueFrame(c3, "Hinton", Math.round(r3.duration * 0.16), chapter.startFrame);
  const accuracyCue = cueFrame(c3, "accuracy", Math.round(r3.duration * 0.35), chapter.startFrame);
  const fasterCue = cueFrame(c3, "faster", Math.round(r3.duration * 0.48), chapter.startFrame);
  const geminiCue = cueFrame(c3, "Gemini", Math.round(r3.duration * 0.65), chapter.startFrame);
  const stackCue = cueFrame(c3, "stack", Math.round(r3.duration * 0.82), chapter.startFrame);
  const compoundCue = cueFrame(c3, "compound", Math.round(r3.duration * 0.90), chapter.startFrame);

  const quantProgress = progressBetween(frame, quantCue, quantCue + 24);
  const pruneActive = progressBetween(frame, pruneCue, pruneCue + 16);
  const snipProgress = progressBetween(frame, scissorsCue, scissorsCue + 22);
  const distillActive = progressBetween(frame, distillCue, distillCue + 18);
  const mentorBeam = progressBetween(frame, mentorCue, mentorCue + 20);
  const familyMorph = springAt(frame, fps, familiesCue, { damping: 16, stiffness: 150 });
  const mentorPacket = pulse(frame, mentorCue + 8, 34);

  const timelineProgress = progressBetween(frame, r3.start + 6, hintonCue + 40);
  const distilMeter = progressBetween(frame, accuracyCue, accuracyCue + 22);
  const fasterPop = springAt(frame, fps, fasterCue);
  const modernPop = progressBetween(frame, geminiCue, geminiCue + 24);
  const stackSnap = springAt(frame, fps, stackCue, { damping: 14, stiffness: 170 });
  const compoundGlow = fadeIn(frame, compoundCue, 14);

  const amber = TONE_STYLES.amber;
  const rose = TONE_STYLES.rose;
  const cyan = TONE_STYLES.cyan;
  const emerald = TONE_STYLES.emerald;

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 2 SFX (no entry whoosh — brand sting already handled it) */}
      <Sfx name="click-subtle" from={quantCue} volume={0.3} />
      <Sfx name="swish" from={pruneCue} volume={0.28} />
      <Sfx name="pop-out" from={scissorsCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={distillCue} volume={0.32} />
      <Sfx name="magnetic-snap" from={mentorCue} volume={0.3} />
      <Sfx name="chime-positive" from={familiesCue} durationInFrames={42} volume={0.26} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={hintonCue} volume={0.3} />
      <Sfx name="scale-up" from={accuracyCue} durationInFrames={34} volume={0.26} />
      <Sfx name="tick-digital" from={fasterCue} volume={0.3} />
      <Sfx name="bubble-pop" from={geminiCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={stackCue} volume={0.3} />
      <Sfx name="success-ding" from={compoundCue} durationInFrames={32} volume={0.28} />

      {/* BEAT 2: Full-Canvas 3-Column Compression Schematic (No SectionTitle) */}
      <SceneBeat window={w2}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1.15fr",
            gap: 44,
            height: 860,
            alignItems: "stretch",
          }}
        >
          {/* Column 1: Quantization */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "28px 24px",
              borderRight: `1px solid ${TOKENS.colors.border}`,
              opacity: 0.45 + quantProgress * 0.55,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Pill tone="amber" size="sm">
                <SlidersHorizontal size={15} />
                SHRINK PRECISION
              </Pill>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Quantization
              </div>
              <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                FP16 weights packed into INT8 / INT4
              </div>
            </div>

            {/* Bit-Width Compression Visual */}
            <div style={{ display: "flex", flexDirection: "column", gap: 22, alignItems: "center" }}>
              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  BEFORE · 16-BIT FLOATS
                </span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(16, 1fr)", gap: 4 }}>
                  {Array.from({ length: 16 }).map((_, idx) => (
                    <div
                      key={idx}
                      style={{
                        height: 36,
                        borderRadius: 5,
                        backgroundColor: idx === 0 ? amber.main : amber.bg,
                        border: `1px solid ${amber.border}`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: amber.main,
                }}
              >
                ↓ 4× LESS MEMORY
              </div>

              <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    color: amber.main,
                  }}
                >
                  AFTER · 4-BIT QUANTIZED
                </span>
                <div style={{ display: "flex", gap: 10 }}>
                  {[0, 1, 2, 3].map((blk) => {
                    const widthPct = interpolate(quantProgress, [0, 1], [100, 23]);
                    return (
                      <div
                        key={blk}
                        style={{
                          width: `${widthPct}%`,
                          height: 44,
                          borderRadius: 10,
                          backgroundColor: amber.bg,
                          border: `2px solid ${amber.main}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 800,
                          color: amber.main,
                        }}
                      >
                        4b
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              style={{
                paddingTop: 18,
                borderTop: `1px solid ${TOKENS.colors.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                color: TOKENS.colors.textSecondary,
              }}
            >
              Structure: <strong style={{ color: amber.main }}>Same Giant Model</strong>
            </div>
          </div>

          {/* Column 2: Pruning */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "28px 24px",
              borderRight: `1px solid ${TOKENS.colors.border}`,
              opacity: 0.45 + pruneActive * 0.55,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Pill tone="rose" size="sm">
                <Scissors size={15} />
                CUT CONNECTIONS
              </Pill>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Pruning
              </div>
              <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                Zero out weak weights or attention heads
              </div>
            </div>

            {/* Neural Graph with Animated Scissors */}
            <div style={{ position: "relative", height: 240, display: "flex", justifyContent: "center" }}>
              <svg width={390} height={230} viewBox="0 0 390 230">
                {PRUNE_EDGES.map((edge, idx) => {
                  const edgeOpacity = edge.cut
                    ? interpolate(snipProgress, [0, 1], [0.7, 0.1])
                    : 0.9;
                  return (
                    <line
                      key={idx}
                      x1={edge.x1}
                      y1={edge.y1}
                      x2={edge.x2}
                      y2={edge.y2}
                      stroke={edge.cut ? rose.main : TOKENS.colors.textSecondary}
                      strokeWidth={edge.cut ? 2 : 3}
                      strokeDasharray={edge.cut && snipProgress > 0.2 ? "5 6" : undefined}
                      opacity={edgeOpacity}
                    />
                  );
                })}
                {[
                  { x: 60, y: 45 },
                  { x: 60, y: 115 },
                  { x: 60, y: 185 },
                  { x: 195, y: 35 },
                  { x: 195, y: 105 },
                  { x: 195, y: 175 },
                  { x: 330, y: 75 },
                  { x: 330, y: 155 },
                ].map((node, idx) => (
                  <circle
                    key={idx}
                    cx={node.x}
                    cy={node.y}
                    r={13}
                    fill={TOKENS.colors.surfaceElevated}
                    stroke={rose.main}
                    strokeWidth={2.5}
                  />
                ))}
              </svg>

              {snipProgress > 0.05 ? (
                <div
                  style={{
                    position: "absolute",
                    left: interpolate(snipProgress, [0, 1], [90, 240]),
                    top: interpolate(snipProgress, [0, 1], [150, 50]),
                    padding: 10,
                    borderRadius: 999,
                    backgroundColor: rose.bg,
                    border: `1.5px solid ${rose.main}`,
                  }}
                >
                  <Scissors size={26} color={rose.main} />
                </div>
              ) : null}
            </div>

            <div
              style={{
                paddingTop: 18,
                borderTop: `1px solid ${TOKENS.colors.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                color: TOKENS.colors.textSecondary,
              }}
            >
              Structure: <strong style={{ color: rose.main }}>Same Giant Model</strong>
            </div>
          </div>

          {/* Column 3: Knowledge Distillation */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "28px 30px",
              borderRadius: 28,
              backgroundColor:
                distillActive > 0.2 ? "rgba(56, 189, 248, 0.07)" : "rgba(255, 255, 255, 0.02)",
              border: `2px solid ${distillActive > 0.2 ? cyan.border : TOKENS.colors.border}`,
              boxShadow: distillActive > 0.2 ? `0 0 42px ${cyan.glow}` : "none",
              opacity: 0.45 + distillActive * 0.55,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <Pill tone="emerald" size="sm">
                <Sparkles size={15} />
                TRAIN NEW STUDENT
              </Pill>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 700,
                  color: cyan.main,
                }}
              >
                Distillation
              </div>
              <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                Mentor a brand-new, compact architecture
              </div>
            </div>

            {/* Teacher → Brand New Student Blueprint */}
            <div style={{ position: "relative", height: 270, width: "100%" }}>
              <svg
                width={520}
                height={270}
                viewBox="0 0 520 270"
                style={{ width: "100%", height: "100%" }}
              >
                {/* Giant Teacher Tower */}
                <rect
                  x={16}
                  y={20}
                  width={154}
                  height={230}
                  rx={18}
                  fill={amber.bg}
                  stroke={amber.main}
                  strokeWidth={2.5}
                />
                {[0, 1, 2, 3, 4, 5].map((l) => (
                  <rect
                    key={l}
                    x={34}
                    y={44 + l * 31}
                    width={118}
                    height={20}
                    rx={6}
                    fill="rgba(245, 158, 11, 0.24)"
                  />
                ))}
                <text
                  x={93}
                  y={240}
                  textAnchor="middle"
                  fill={amber.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={14}
                  fontWeight={800}
                >
                  TEACHER (64L)
                </text>

                {/* Soft Guidance Bridge */}
                <SvgLink
                  x1={174}
                  y1={105}
                  x2={336}
                  y2={125}
                  progress={mentorBeam}
                  tone="cyan"
                  strokeWidth={3.5}
                  arrow
                />
                <SvgLink
                  x1={174}
                  y1={165}
                  x2={336}
                  y2={150}
                  progress={mentorBeam}
                  tone="emerald"
                  strokeWidth={3}
                  arrow
                />
                {frame >= mentorCue + 8 ? (
                  <SvgPacket
                    x1={174}
                    y1={105}
                    x2={336}
                    y2={125}
                    progress={mentorPacket}
                    tone="cyan"
                    radius={7}
                    label="Soft Targets"
                  />
                ) : null}

                {/* Independent Compact Student (morphs slightly on "families") */}
                <rect
                  x={344}
                  y={64}
                  width={interpolate(familyMorph, [0, 1], [148, 158])}
                  height={interpolate(familyMorph, [0, 1], [144, 128])}
                  rx={interpolate(familyMorph, [0, 1], [18, 28])}
                  fill={cyan.bg}
                  stroke={emerald.main}
                  strokeWidth={2.5}
                />
                {[0, 1, 2].map((l) => (
                  <rect
                    key={l}
                    x={364}
                    y={86 + l * 28}
                    width={108}
                    height={16}
                    rx={5}
                    fill="rgba(56, 189, 248, 0.34)"
                  />
                ))}
                <text
                  x={418}
                  y={192}
                  textAnchor="middle"
                  fill={emerald.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={13}
                  fontWeight={800}
                >
                  {frame >= familiesCue ? "ANY FAMILY" : "STUDENT (12L)"}
                </text>
              </svg>
            </div>

            <div
              style={{
                paddingTop: 18,
                borderTop: `1px solid ${cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                color: TOKENS.colors.textPrimary,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Layers size={18} color={emerald.main} />
              <span>
                Structure: <strong style={{ color: emerald.main }}>Brand-New Architecture</strong>
              </span>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3: Spacious 20-Year Timeline Strip (Single-Line Title Only) */}
      <SceneBeat window={w3}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 860,
            padding: "8px 0",
          }}
        >
          <SectionTitle title="Twenty Years of Distillation" tone="cyan" align="center" />

          {/* Horizontal Open-Canvas Timeline */}
          <div style={{ position: "relative", width: 1760, height: 470 }}>
            <svg
              width={1760}
              height={110}
              viewBox="0 0 1760 110"
              style={{ position: "absolute", left: 0, top: 20 }}
            >
              <line
                x1={120}
                y1={55}
                x2={1640}
                y2={55}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={4}
                strokeLinecap="round"
              />
              <SvgLink
                x1={120}
                y1={55}
                x2={1640}
                y2={55}
                progress={timelineProgress}
                tone="cyan"
                strokeWidth={4.5}
              />
              {[
                { x: 180, active: frame >= r3.start + 8, tone: amber.main },
                { x: 560, active: frame >= hintonCue, tone: cyan.main },
                { x: 1020, active: frame >= accuracyCue - 12, tone: emerald.main },
                { x: 1500, active: frame >= geminiCue, tone: cyan.main },
              ].map((dot, idx) => (
                <g key={idx}>
                  {dot.active ? (
                    <circle cx={dot.x} cy={55} r={22} fill={dot.tone} opacity={0.22} />
                  ) : null}
                  <circle
                    cx={dot.x}
                    cy={55}
                    r={11}
                    fill={dot.active ? dot.tone : TOKENS.colors.surfaceElevated}
                    stroke={dot.tone}
                    strokeWidth={3}
                  />
                </g>
              ))}
            </svg>

            {/* 4 Milestone Columns Under the Rail */}
            <div
              style={{
                position: "absolute",
                top: 115,
                left: 0,
                right: 0,
                display: "grid",
                gridTemplateColumns: "0.85fr 0.9fr 1.2fr 1.25fr",
                gap: 28,
              }}
            >
              {/* 2006 */}
              <div style={{ padding: "8px 12px" }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: amber.main,
                  }}
                >
                  2006
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    marginTop: 6,
                  }}
                >
                  Model Compression
                </div>
                <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  Buciluă et al. compress ensembles into one compact model.
                </div>
              </div>

              {/* 2015 */}
              <div
                style={{
                  padding: "8px 12px",
                  opacity: frame >= hintonCue ? 1 : 0.35,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: cyan.main,
                  }}
                >
                  2015
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    marginTop: 6,
                  }}
                >
                  Hinton et al.
                </div>
                <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  Formalizes temperature-scaled soft targets &amp; “Dark Knowledge”.
                </div>
              </div>

              {/* 2019 DistilBERT */}
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 20,
                  backgroundColor:
                    frame >= accuracyCue - 12 ? "rgba(52, 211, 153, 0.07)" : "transparent",
                  border: `1.5px solid ${frame >= accuracyCue - 12 ? emerald.border : "rgba(255,255,255,0.08)"}`,
                  opacity: frame >= accuracyCue - 12 ? 1 : 0.38,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: emerald.main,
                    }}
                  >
                    2019 · DistilBERT
                  </span>
                </div>
                <MeterBar
                  label="BERT Accuracy Kept"
                  percent={97 * distilMeter}
                  tone="emerald"
                  valueLabel="97%"
                  height={16}
                />
                <div
                  style={{
                    display: "flex",
                    gap: 10,
                    opacity: fasterPop,
                    transform: `translateY(${interpolate(fasterPop, [0, 1], [10, 0])}px)`,
                  }}
                >
                  <Pill tone="cyan" size="sm">
                    −40% Size
                  </Pill>
                  <Pill tone="emerald" size="sm">
                    +60% Faster
                  </Pill>
                </div>
              </div>

              {/* 2024–2026 Frontier Tiers */}
              <div
                style={{
                  padding: "16px 20px",
                  borderRadius: 20,
                  backgroundColor:
                    modernPop > 0.1 ? "rgba(56, 189, 248, 0.07)" : "transparent",
                  border: `1.5px solid ${modernPop > 0.1 ? cyan.border : "rgba(255,255,255,0.08)"}`,
                  opacity: 0.35 + modernPop * 0.65,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: cyan.main,
                  }}
                >
                  Modern Frontier Tiers
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                  {(
                    [
                      { name: "gemini", label: "Gemini Flash", tone: "cyan" },
                      { name: "claude", label: "Claude Haiku", tone: "amber" },
                      { name: "meta", label: "Llama Compact", tone: "cyan" },
                      { name: "qwen", label: "Qwen Distill", tone: "emerald" },
                    ] as const
                  ).map((item, idx) => {
                    const p = springAt(frame, fps, stagger(geminiCue, idx, 5));
                    return (
                      <div
                        key={item.label}
                        style={{
                          opacity: p,
                          transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
                        }}
                      >
                        <BrandChip name={item.name} label={item.label} size={22} tone={item.tone} />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Compound Stack Equation Strip */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 20,
              opacity: 0.25 + stackSnap * 0.75,
              transform: `scale(${interpolate(stackSnap, [0, 1], [0.95, 1])})`,
            }}
          >
            <Pill tone="cyan" size="lg">
              Knowledge Distillation
            </Pill>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 800,
                color: TOKENS.colors.textSecondary,
              }}
            >
              +
            </span>
            <Pill tone="amber" size="lg">
              4-Bit Quantization
            </Pill>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 800,
                color: TOKENS.colors.textSecondary,
              }}
            >
              =
            </span>
            <div
              style={{
                padding: "12px 26px",
                borderRadius: 999,
                backgroundColor: emerald.bg,
                border: `2px solid ${emerald.main}`,
                boxShadow: compoundGlow > 0.2 ? `0 0 36px ${emerald.glow}` : "none",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 800,
                color: emerald.main,
              }}
            >
              Compound Production Speedup
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
