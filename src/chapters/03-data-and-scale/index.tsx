import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const C = TOKENS.colors;

const reveal = (p: number, dy = 18, scaleFrom = 0.97): React.CSSProperties => {
  const q = Math.max(0, Math.min(1, p));
  return {
    opacity: q,
    transform: `translateY(${interpolate(q, [0, 1], [dy, 0])}px) scale(${interpolate(
      q,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const quadPoint = (
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  t: number
): [number, number] => {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0],
    u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1],
  ];
};

const cubicPoint = (
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number
): [number, number] => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};

/* ------------------------------------------------------------------ */
/* Paragraph 4 data                                                     */
/* ------------------------------------------------------------------ */

const SOURCES: Array<{ label: string; detail: string; glyph: string; tone: SemanticTone }> = [
  { label: "Web pages", detail: "crawl + extract prose", glyph: "▦", tone: "amber" },
  { label: "Books", detail: "long-form text", glyph: "▤", tone: "amber" },
  { label: "Code", detail: "repos + docs", glyph: "{ }", tone: "cyan" },
  { label: "Licensed text", detail: "partner corpora", glyph: "§", tone: "amber" },
];

const DOC_NAMES = [
  "faq_v1.html",
  "faq_v2.html",
  "guide.md",
  "notes.txt",
  "manual.pdf",
  "api.json",
];

const MIX_SEGMENTS: Array<{ label: string; pct: number; color: string }> = [
  { label: "Web", pct: 46, color: "rgba(245, 158, 11, 0.86)" },
  { label: "Code", pct: 24, color: "rgba(56, 189, 248, 0.8)" },
  { label: "Books", pct: 16, color: "rgba(245, 158, 11, 0.52)" },
  { label: "Multilingual", pct: 14, color: "rgba(52, 211, 153, 0.72)" },
];

const VOCAB_TOKENS = [
  "the",
  "code",
  "ing",
  "def",
  "return",
  "tion",
  "API",
  "0x1F",
  "llama",
  "data",
  "model",
  "train",
  "ed",
  "sum",
  "mar",
  "ize",
  "of",
  "is",
  "to",
  "and",
  "in",
  "that",
  "for",
  "###",
  "<s>",
  "?",
  "→",
  "1.4",
  "15.6",
  "T",
  "K",
  "128",
];

/* ------------------------------------------------------------------ */
/* Paragraph 5 data                                                     */
/* ------------------------------------------------------------------ */

const GPU_CELLS = Array.from({ length: 21 }, (_, idx) => idx);
const GPU_LANES: Array<{ label: string; sublabel: string; tone: SemanticTone }> = [
  { label: "DATA", sublabel: "split batches", tone: "cyan" },
  { label: "LAYERS", sublabel: "pipeline stages", tone: "amber" },
  { label: "TENSORS", sublabel: "shard matrices", tone: "emerald" },
];

/**
 * Chapter 03 — Data and Scale.
 *
 * Paragraph 4: source streams → amber funnel → filters → mix + small-LM judge → tokenizer grid.
 * Paragraph 5: scaling-law chart → Chinchilla recipe/beam → equal 70B / 1.4T bars → GPU cluster lanes.
 */
export const DataAndScaleChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0];
  const clip2 = clips[1];
  const beat4 = clipRange(clip1, chapter.startFrame, 0, 1180);
  const beat5 = clipRange(clip2, chapter.startFrame, 1180, 1187);

  // Paragraph 4 cues
  const datasetCue = cueFrame(clip1, "dataset", 86, chapter.startFrame);
  const duplicatesCue = cueFrame(clip1, "duplicates", 338, chapter.startFrame);
  const mixCue = cueFrame(clip1, "mix", 429, chapter.startFrame);
  const vocabularyCue = cueFrame(clip1, "vocabulary", 1032, chapter.startFrame);

  // Paragraph 5 cues
  const recipeCue = cueFrame(clip2, "recipe", 273, chapter.startFrame);
  const togetherCue = cueFrame(clip2, "together", 403, chapter.startFrame);
  const hardwareCue = cueFrame(clip2, "hardware", 827, chapter.startFrame);
  const parallelCue = cueFrame(clip2, "parallel", 997, chapter.startFrame);

  const window4 = sceneWindow(frame, beat4.start, beat4.end, {
    fadeInFrames: 0,
    fadeOutFrames: 10,
  });
  const window5 = sceneWindow(frame, beat5.start - 10, beat5.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  /* ------------------------- P4 motion values ------------------------ */
  const datasetSpring = clamp01(
    springAt(frame, fps, datasetCue, { damping: 18, stiffness: 140 })
  );
  const duplicateSpring = clamp01(
    springAt(frame, fps, duplicatesCue, { damping: 17, stiffness: 150 })
  );
  const mixSpring = clamp01(springAt(frame, fps, mixCue, { damping: 18, stiffness: 140 }));
  const vocabSpring = clamp01(
    springAt(frame, fps, vocabularyCue, { damping: 17, stiffness: 145 })
  );
  const duplicateFly = progressBetween(frame, duplicatesCue + 10, duplicatesCue + 44);

  const rawPanelOpacity =
    frame >= mixCue ? interpolate(frame, [mixCue, mixCue + 12], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }) : 1;
  const mixPanelOpacity =
    frame < mixCue
      ? 0
      : progressBetween(frame, mixCue, mixCue + 12) *
        (frame >= vocabularyCue
          ? interpolate(frame, [vocabularyCue, vocabularyCue + 12], [1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })
          : 1);
  const vocabPanelOpacity = progressBetween(frame, vocabularyCue, vocabularyCue + 12);

  /* ------------------------- P5 motion values ------------------------ */
  const recipeSpring = clamp01(
    springAt(frame, fps, recipeCue, { damping: 18, stiffness: 135 })
  );
  const togetherSpring = clamp01(
    springAt(frame, fps, togetherCue, { damping: 16, stiffness: 140 })
  );
  const hardwareProgress = progressBetween(frame, hardwareCue + 6, hardwareCue + 74);
  const parallelSpring = clamp01(
    springAt(frame, fps, parallelCue, { damping: 17, stiffness: 140 })
  );

  const scalingOpacity =
    frame >= hardwareCue
      ? interpolate(frame, [hardwareCue, hardwareCue + 12], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const clusterOpacity = progressBetween(frame, hardwareCue, hardwareCue + 12);
  const beamAngle = -7 * (1 - recipeSpring);
  const chartShift = -16 * togetherSpring;

  // Moving emphasis dots on the scaling chart
  const chartCurveA: [
    [number, number],
    [number, number],
    [number, number],
    [number, number],
  ] = [
    [122, 96],
    [250, 120],
    [360, 220],
    [560, 352],
  ];
  const chartCurveB: [
    [number, number],
    [number, number],
    [number, number],
    [number, number],
  ] = [
    [122, 160],
    [280, 200],
    [400, 290],
    [590, 388],
  ];
  const dotT = (((frame % 150) + 150) % 150) / 150;
  const dotA = cubicPoint(
    chartCurveA[0],
    chartCurveA[1],
    chartCurveA[2],
    chartCurveA[3],
    clamp01(dotT)
  );
  const dotB = cubicPoint(
    chartCurveB[0],
    chartCurveB[1],
    chartCurveB[2],
    chartCurveB[3],
    clamp01((dotT + 0.45) % 1)
  );

  const funnelRingGlow = 0.35 + 0.65 * datasetSpring;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      {/* ==================== Paragraph 4 SFX ==================== */}
      <Sfx name="slide" from={datasetCue} volume={0.24} durationInFrames={28} />
      <Sfx name="click-subtle" from={duplicatesCue} volume={0.3} />
      <Sfx name="data-blip" from={mixCue} volume={0.28} />
      <Sfx name="pop-in" from={vocabularyCue} volume={0.28} />

      {/* ==================== Paragraph 5 SFX ==================== */}
      <Sfx name="slide" from={recipeCue} volume={0.24} durationInFrames={28} />
      <Sfx name="scale-up" from={togetherCue} volume={0.27} />
      <Sfx name="power-up" from={hardwareCue} volume={0.24} durationInFrames={27} />
      <Sfx name="data-blip" from={parallelCue} volume={0.28} />

      {/* ==================== PARAGRAPH 4: CORPUS PIPELINE ==================== */}
      <SceneBeat window={window4}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ---------- Left: sources + funnel + clean corpus ---------- */}
          <div
            style={{
              position: "absolute",
              left: 54,
              top: 94,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TONE_STYLES.amber.main,
            }}
          >
            RAW SOURCES
          </div>

          {/* Source cards (neat vertical rail after `dataset`) */}
          {SOURCES.map((source, idx) => {
            const tone = TONE_STYLES[source.tone];
            const scatterX = (idx % 2 === 0 ? -1 : 1) * 16 * (1 - datasetSpring);
            const scatterRot = (idx % 2 === 0 ? -4 : 4) * (1 - datasetSpring);
            const y = 146 + idx * 160;
            return (
              <div
                key={source.label}
                style={{
                  position: "absolute",
                  left: 54 + scatterX,
                  top: y,
                  width: 214,
                  height: 124,
                  borderRadius: 20,
                  backgroundColor: "rgba(28, 40, 66, 0.92)",
                  border: `1.5px solid ${tone.border}`,
                  boxShadow:
                    idx === 0
                      ? `0 0 ${18 * datasetSpring}px ${tone.glow}, 0 12px 26px rgba(0,0,0,0.28)`
                      : "0 12px 26px rgba(0,0,0,0.28)",
                  padding: "16px 16px",
                  transform: `rotate(${scatterRot}deg)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      backgroundColor: tone.bg,
                      border: `1px solid ${tone.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: tone.main,
                      flexShrink: 0,
                    }}
                  >
                    {source.glyph}
                  </span>
                  <div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 23,
                        fontWeight: 700,
                        color: C.textPrimary,
                        lineHeight: 1.15,
                      }}
                    >
                      {source.label}
                    </div>
                    <div
                      style={{
                        marginTop: 3,
                        fontSize: 15,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {source.detail}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Animated source → funnel streams */}
          {SOURCES.map((source, idx) => {
            const sourceY = 146 + idx * 160 + 62;
            const endPoint: [number, number] = [372 + idx * 78, 312];
            const ctrl: [number, number] = [310, sourceY];
            return [0, 1].map((packetIdx) => {
              const t = (((frame + idx * 26 + packetIdx * 44) % 88) / 88 + 0.04) % 1;
              const [px, py] = quadPoint([282, sourceY], ctrl, endPoint, t);
              return (
                <div
                  key={`${source.label}-p${packetIdx}`}
                  style={{
                    position: "absolute",
                    left: px - 13,
                    top: py - 16,
                    width: 26,
                    height: 32,
                    borderRadius: 6,
                    backgroundColor: "rgba(245, 158, 11, 0.16)",
                    border: "1.5px solid rgba(245, 158, 11, 0.62)",
                    opacity: Math.min(1, t * 6) * Math.min(1, (1 - t) * 5),
                    transform: `rotate(${(idx - 1.5) * 5 + t * 18}deg)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      width: 12,
                      height: 3,
                      borderRadius: 999,
                      backgroundColor: "rgba(245, 158, 11, 0.6)",
                    }}
                  />
                </div>
              );
            });
          })}

          {/* Funnel + sieve layers + clean corpus output */}
          <svg
            width={700}
            height={880}
            viewBox="0 0 700 880"
            style={{ position: "absolute", left: 0, top: 20, overflow: "visible" }}
          >
            <defs>
              <linearGradient id="ch3FunnelFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F59E0B" stopOpacity={0.18} />
                <stop offset="100%" stopColor="#F59E0B" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <path
              d="M 340 300 L 660 300 L 572 610 L 572 752 L 448 752 L 448 610 Z"
              fill="url(#ch3FunnelFill)"
              stroke="rgba(245, 158, 11, 0.5)"
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
            {/* Top ring lights up on `dataset` */}
            <ellipse
              cx={500}
              cy={302}
              rx={162}
              ry={26}
              fill="rgba(245, 158, 11, 0.08)"
              stroke={TONE_STYLES.amber.main}
              strokeWidth={2.5 + 2 * funnelRingGlow}
              opacity={0.55 + 0.45 * datasetSpring}
            />
            <ellipse
              cx={500}
              cy={302}
              rx={150}
              ry={18}
              fill="none"
              stroke="rgba(245, 158, 11, 0.35)"
              strokeWidth={1.5}
            />
            {/* Filter sieve screens */}
            {[0, 1, 2].map((row) => {
              const half = 148 - row * 44;
              const y = 396 + row * 92;
              return (
                <line
                  key={row}
                  x1={500 - half}
                  y1={y}
                  x2={500 + half}
                  y2={y}
                  stroke="rgba(245, 158, 11, 0.42)"
                  strokeWidth={2}
                  strokeDasharray="7 8"
                />
              );
            })}
            {/* Clean corpus stack at the funnel stem */}
            {[0, 1, 2].map((layer) => (
              <rect
                key={layer}
                x={402 - layer * 6}
                y={768 + layer * 12}
                width={196 + layer * 12}
                height={38}
                rx={12}
                fill={
                  layer === 0
                    ? "rgba(52, 211, 153, 0.2)"
                    : "rgba(56, 189, 248, 0.12)"
                }
                stroke={
                  layer === 0
                    ? "rgba(52, 211, 153, 0.65)"
                    : "rgba(56, 189, 248, 0.38)"
                }
                strokeWidth={1.5}
              />
            ))}
            <text
              x={500}
              y={862}
              textAnchor="middle"
              fill={TONE_STYLES.emerald.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={15}
              fontWeight={700}
              letterSpacing="0.1em"
            >
              CLEAN CORPUS
            </text>
          </svg>

          {/* Raw document cards tumbling through the funnel */}
          {[0, 1, 2, 3, 4].map((idx) => {
            const t = (((frame * 0.007 + idx / 5) % 1) + 1) % 1;
            const halfWidth = 140 - t * 100;
            const x = 500 + Math.sin(t * 7.5 + idx * 1.7) * halfWidth * 0.55;
            const y = 322 + t * 380;
            return (
              <div
                key={`doc-${idx}`}
                style={{
                  position: "absolute",
                  left: x - 19,
                  top: y - 24,
                  width: 38,
                  height: 48,
                  borderRadius: 7,
                  backgroundColor: "rgba(28, 40, 66, 0.94)",
                  border: "1.5px solid rgba(245, 158, 11, 0.55)",
                  opacity: Math.min(1, t * 8) * Math.min(1, (1 - t) * 4) * 0.9,
                  transform: `rotate(${Math.sin(frame * 0.04 + idx) * 8}deg)`,
                  padding: "7px 6px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{ height: 3, borderRadius: 999, backgroundColor: "rgba(245,158,11,0.6)" }} />
                <span style={{ height: 3, borderRadius: 999, backgroundColor: "rgba(245,158,11,0.36)" }} />
                <span style={{ height: 3, borderRadius: 999, backgroundColor: "rgba(245,158,11,0.2)" }} />
              </div>
            );
          })}

          {/* Clean token rain toward vocabulary grid on `vocabulary` */}
          {frame >= vocabularyCue
            ? [0, 1, 2, 3, 4, 5].map((idx) => {
                const t = (((frame - vocabularyCue) / 60 + idx / 6) % 1 + 1) % 1;
                const [tx, ty] = quadPoint([618, 806], [700, 420], [770, 270 + (idx % 3) * 120], t);
                return (
                  <div
                    key={`tok-rain-${idx}`}
                    style={{
                      position: "absolute",
                      left: tx - 24,
                      top: ty - 13,
                      padding: "5px 10px",
                      borderRadius: 8,
                      backgroundColor: "rgba(56, 189, 248, 0.16)",
                      border: "1px solid rgba(56, 189, 248, 0.55)",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 700,
                      color: TONE_STYLES.cyan.main,
                      opacity: Math.min(1, t * 5) * Math.min(1, (1 - t) * 3) * vocabSpring,
                    }}
                  >
                    {VOCAB_TOKENS[idx]}
                  </div>
                );
              })
            : null}

          {/* ---------- Right header ---------- */}
          <div
            style={{
              position: "absolute",
              left: 740,
              top: 62,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TONE_STYLES.amber.main,
            }}
          >
            CORPUS PIPELINE
          </div>

          {/* ---------- Right view 1: raw monitor + filters + duplicate sieve ---------- */}
          {rawPanelOpacity > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: rawPanelOpacity }}>
              {/* Raw corpus counter */}
              <div
                style={{
                  position: "absolute",
                  left: 740,
                  top: 104,
                  width: 960,
                  height: 146,
                  borderRadius: 22,
                  backgroundColor: "rgba(28, 40, 66, 0.9)",
                  border: "1.5px solid rgba(245, 158, 11, 0.3)",
                  boxShadow: "0 14px 32px rgba(0, 0, 0, 0.28)",
                  padding: "18px 26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    RAW CORPUS
                  </div>
                  <div style={{ marginTop: 8 }}>
                    <AnimatedNumber
                      from={0}
                      to={15.6}
                      decimals={1}
                      suffix="T tokens"
                      progress={progressBetween(frame, datasetCue, vocabularyCue)}
                      tone="amber"
                      size={52}
                    />
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <Pill tone={datasetCue <= frame ? "amber" : "neutral"} size="sm">
                    {datasetCue <= frame ? "ingest → clean" : "streaming"}
                  </Pill>
                  <Pill tone="cyan" size="sm">
                    docs queued
                  </Pill>
                </div>
              </div>

              {/* Filter rail (ticks on `duplicates`) */}
              {frame >= duplicatesCue - 2
                ? ["Extract prose", "Filter unsafe", "Remove dupes", "Score quality"].map(
                    (label, idx) => {
                      const p = springAt(frame, fps, duplicatesCue + idx * 7, {
                        damping: 17,
                        stiffness: 150,
                      });
                      const active = idx === 2;
                      const tone = active ? TONE_STYLES.rose : TONE_STYLES.emerald;
                      return (
                        <div
                          key={label}
                          style={{
                            position: "absolute",
                            left: 740 + idx * 244,
                            top: 276,
                            width: 228,
                            height: 62,
                            borderRadius: 16,
                            backgroundColor: tone.bg,
                            border: `1.5px solid ${tone.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 10,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 700,
                            color: tone.main,
                            ...reveal(p, 14, 0.96),
                          }}
                        >
                          <span>{active ? "✕" : "✓"}</span>
                          <span>{label}</span>
                        </div>
                      );
                    }
                  )
                : null}

              {/* Document inspector + duplicate ejection */}
              <div
                style={{
                  position: "absolute",
                  left: 740,
                  top: 366,
                  width: 960,
                  height: 520,
                  borderRadius: 24,
                  backgroundColor: "rgba(22, 33, 56, 0.82)",
                  border: "1.5px solid rgba(255, 255, 255, 0.12)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "18px 24px 6px",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    DOCUMENT SIEVE
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    extract · filter · dedupe · score
                  </span>
                </div>

                {/* Scanning beam across the raw doc grid */}
                <div
                  style={{
                    position: "absolute",
                    left: 22 + ((frame * 3.4) % 560),
                    top: 58,
                    width: 3,
                    height: 400,
                    borderRadius: 999,
                    background:
                      "linear-gradient(180deg, rgba(245,158,11,0), rgba(245,158,11,0.55), rgba(245,158,11,0))",
                    opacity: 0.55,
                    pointerEvents: "none",
                  }}
                />

                {DOC_NAMES.map((name, idx) => {
                  const col = idx % 3;
                  const row = Math.floor(idx / 3);
                  const baseX = 26 + col * 190;
                  const baseY = 68 + row * 196;
                  const isDuplicate = idx === 1;
                  const flagged = frame >= duplicatesCue;
                  const flyX = isDuplicate ? duplicateFly * 880 : 0;
                  const flyY = isDuplicate ? duplicateFly * 64 : 0;
                  const opacity = isDuplicate
                    ? 1 - progressBetween(duplicateFly, 0.72, 1)
                    : 1;
                  const isFirstOfPair = idx === 0;
                  return (
                    <div
                      key={name}
                      style={{
                        position: "absolute",
                        left: baseX + flyX,
                        top: baseY + flyY,
                        width: 164,
                        height: 168,
                        borderRadius: 16,
                        backgroundColor: "rgba(28, 40, 66, 0.94)",
                        border: `1.5px solid ${
                          isDuplicate && flagged
                            ? TONE_STYLES.rose.border
                            : isFirstOfPair && flagged
                            ? "rgba(56, 189, 248, 0.55)"
                            : "rgba(255, 255, 255, 0.14)"
                        }`,
                        boxShadow:
                          isDuplicate && flagged ? `0 0 22px ${TONE_STYLES.rose.glow}` : "none",
                        padding: "14px 14px",
                        opacity,
                        transform: `rotate(${isDuplicate ? duplicateFly * 9 : 0}deg)`,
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
                            fontSize: 13,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          {name}
                        </span>
                        {flagged && !isDuplicate ? (
                          <span style={{ fontSize: 14, color: TONE_STYLES.emerald.main }}>✓</span>
                        ) : null}
                      </div>
                      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 7 }}>
                        {[0, 1, 2, 3].map((line) => (
                          <span
                            key={line}
                            style={{
                              height: 5,
                              width: `${[88, 72, 94, 60][line]}%`,
                              borderRadius: 999,
                              backgroundColor: "rgba(168, 184, 206, 0.25)",
                            }}
                          />
                        ))}
                      </div>
                      <div
                        style={{
                          marginTop: 16,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 12,
                          fontWeight: 700,
                          color: isDuplicate && flagged
                            ? TONE_STYLES.rose.main
                            : isFirstOfPair && flagged
                            ? TONE_STYLES.cyan.main
                            : TOKENS.colors.textMuted,
                        }}
                      >
                        {isDuplicate && flagged
                          ? "98% match · duplicate"
                          : isFirstOfPair && flagged
                          ? "kept · canonical"
                          : flagged
                          ? "unique ✓"
                          : "raw doc"}
                      </div>
                    </div>
                  );
                })}

                {/* Removed-duplicates bin */}
                <div
                  style={{
                    position: "absolute",
                    right: 24,
                    bottom: 34,
                    width: 250,
                    height: 150,
                    borderRadius: 18,
                    border: "1.5px dashed rgba(251, 113, 133, 0.5)",
                    backgroundColor:
                      frame >= duplicatesCue ? "rgba(251, 113, 133, 0.08)" : "rgba(255,255,255,0.02)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    ...reveal(duplicateSpring, 12, 0.98),
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.rose.main,
                    }}
                  >
                    REMOVED
                  </span>
                  <span
                    style={{
                      fontSize: 15,
                      color: TOKENS.colors.textSecondary,
                      textAlign: "center",
                      padding: "0 18px",
                    }}
                  >
                    near-duplicates ejected before training
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* ---------- Right view 2: data mix + small LM judge ---------- */}
          {mixPanelOpacity > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: mixPanelOpacity }}>
              <div
                style={{
                  position: "absolute",
                  left: 740,
                  top: 104,
                  width: 960,
                  borderRadius: 24,
                  backgroundColor: "rgba(28, 40, 66, 0.9)",
                  border: "1.5px solid rgba(245, 158, 11, 0.3)",
                  boxShadow: "0 16px 36px rgba(0, 0, 0, 0.3)",
                  padding: "22px 26px 24px",
                  ...reveal(mixSpring, 18, 0.97),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    FINAL DATA MIX
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    quality + diversity
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 22,
                    display: "flex",
                    width: "100%",
                    height: 62,
                    borderRadius: 16,
                    overflow: "hidden",
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    gap: 4,
                  }}
                >
                  {MIX_SEGMENTS.map((seg, idx) => {
                    const grow = clamp01(
                      springAt(frame, fps, mixCue + 4 + idx * 6, {
                        damping: 18,
                        stiffness: 140,
                      })
                    );
                    return (
                      <div
                        key={seg.label}
                        style={{
                          width: `${seg.pct * grow}%`,
                          height: "100%",
                          backgroundColor: seg.color,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 800,
                          color: "#0F172A",
                          overflow: "hidden",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {idx === 0 ? `${seg.label} ${seg.pct}%` : `${seg.pct}%`}
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 16,
                    display: "flex",
                    gap: 22,
                    flexWrap: "wrap",
                  }}
                >
                  {MIX_SEGMENTS.map((seg) => (
                    <span
                      key={seg.label}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      <span
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 4,
                          backgroundColor: seg.color,
                        }}
                      />
                      {seg.label}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    marginTop: 18,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 27,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  too much low-quality text teaches bad habits — duplicates risk memorization
                </div>
              </div>

              {/* Small LM judge panel */}
              <div
                style={{
                  position: "absolute",
                  left: 740,
                  top: 470,
                  width: 960,
                  height: 416,
                  borderRadius: 24,
                  backgroundColor: "rgba(22, 33, 56, 0.84)",
                  border: "1.5px solid rgba(255, 255, 255, 0.12)",
                  padding: "22px 26px",
                  ...reveal(
                    springAt(frame, fps, mixCue + 18, { damping: 18, stiffness: 140 }),
                    18,
                    0.97
                  ),
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Pill tone="amber" size="sm">
                    SMALL LM JUDGE
                  </Pill>
                  <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    scores every document for usefulness
                  </span>
                </div>

                {[
                  { doc: "guide.md", score: 0.92, verdict: "keep · useful", tone: "emerald" as const },
                  { doc: "spam.txt", score: 0.18, verdict: "drop · low value", tone: "rose" as const },
                ].map((row, idx) => {
                  const p = clamp01(
                    springAt(frame, fps, mixCue + 28 + idx * 14, {
                      damping: 16,
                      stiffness: 145,
                    })
                  );
                  const t = TONE_STYLES[row.tone];
                  const barWidth = 520 * row.score * p;
                  return (
                    <div
                      key={row.doc}
                      style={{
                        marginTop: idx === 0 ? 26 : 22,
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                      }}
                    >
                      <span
                        style={{
                          width: 160,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 700,
                          color: C.textPrimary,
                        }}
                      >
                        {row.doc}
                      </span>
                      <div
                        style={{
                          position: "relative",
                          width: 520,
                          height: 26,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.08)",
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: barWidth,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: t.main,
                            boxShadow: `0 0 16px ${t.glow}`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 21,
                          fontWeight: 800,
                          color: t.main,
                          width: 64,
                        }}
                      >
                        {(row.score * p).toFixed(2)}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 700,
                          color: t.main,
                          backgroundColor: t.bg,
                          border: `1px solid ${t.border}`,
                          borderRadius: 999,
                          padding: "5px 10px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.verdict}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* ---------- Right view 3: tokenizer vocabulary grid + stats ---------- */}
          {frame >= vocabularyCue ? (
            <div style={{ position: "absolute", inset: 0, opacity: vocabPanelOpacity }}>
              <div
                style={{
                  position: "absolute",
                  left: 740,
                  top: 104,
                  width: 960,
                  height: 360,
                  borderRadius: 24,
                  backgroundColor: "rgba(28, 40, 66, 0.9)",
                  border: "1.5px solid rgba(56, 189, 248, 0.3)",
                  boxShadow: `0 0 ${28 * vocabSpring}px ${TONE_STYLES.cyan.glow}, 0 16px 36px rgba(0,0,0,0.3)`,
                  padding: "20px 24px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    TOKENIZER VOCABULARY
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    subword pieces · multilingual + code
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 18,
                    display: "grid",
                    gridTemplateColumns: "repeat(8, 1fr)",
                    gap: 10,
                  }}
                >
                  {VOCAB_TOKENS.map((token, idx) => {
                    const p = clamp01(
                      springAt(frame, fps, vocabularyCue + idx * 1.4, {
                        damping: 16,
                        stiffness: 170,
                      })
                    );
                    return (
                      <div
                        key={`${token}-${idx}`}
                        style={{
                          height: 48,
                          borderRadius: 10,
                          backgroundColor: "rgba(56, 189, 248, 0.1)",
                          border: "1px solid rgba(56, 189, 248, 0.36)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 17,
                          fontWeight: 700,
                          color: C.textPrimary,
                          ...reveal(p, 8, 0.85),
                        }}
                      >
                        {token}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Stat callouts */}
              <div
                style={{
                  position: "absolute",
                  left: 740,
                  top: 494,
                  width: 462,
                  height: 250,
                  borderRadius: 24,
                  backgroundColor: "rgba(28, 40, 66, 0.92)",
                  border: "1.5px solid rgba(245, 158, 11, 0.42)",
                  boxShadow: `0 0 ${26 * vocabSpring}px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0,0,0,0.3)`,
                  padding: "24px 28px",
                  ...reveal(springAt(frame, fps, vocabularyCue + 6), 18, 0.96),
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  LLAMA 3 PRETRAINING TOKENS
                </div>
                <div style={{ marginTop: 14 }}>
                  <AnimatedNumber
                    to={15.6}
                    decimals={1}
                    suffix="T"
                    progress={progressBetween(frame, vocabularyCue + 4, vocabularyCue + 40)}
                    tone="amber"
                    size={76}
                  />
                </div>
                <div style={{ marginTop: 12, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  tokens of clean, mixed, deduplicated text
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 1226,
                  top: 494,
                  width: 474,
                  height: 250,
                  borderRadius: 24,
                  backgroundColor: "rgba(28, 40, 66, 0.92)",
                  border: "1.5px solid rgba(56, 189, 248, 0.42)",
                  boxShadow: `0 0 ${26 * vocabSpring}px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.3)`,
                  padding: "24px 28px",
                  ...reveal(springAt(frame, fps, vocabularyCue + 12), 18, 0.96),
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  VOCABULARY SIZE
                </div>
                <div style={{ marginTop: 14 }}>
                  <AnimatedNumber
                    to={128}
                    suffix="K"
                    progress={progressBetween(frame, vocabularyCue + 8, vocabularyCue + 42)}
                    tone="cyan"
                    size={76}
                  />
                </div>
                <div
                  style={{
                    marginTop: 12,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                    subword tokens built for text + code
                  </span>
                  <Pill tone="cyan" size="sm">
                    Llama 3
                  </Pill>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ==================== PARAGRAPH 5: SCALING + CLUSTER ==================== */}
      <SceneBeat window={window5}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ---------- Left: scaling-law log-log chart ---------- */}
          <div
            style={{
              position: "absolute",
              left: 44 + chartShift,
              top: 104,
              width: 700,
              height: 790,
              borderRadius: 26,
              backgroundColor: "rgba(28, 40, 66, 0.88)",
              border: "1.5px solid rgba(56, 189, 248, 0.3)",
              boxShadow: "0 18px 42px rgba(0, 0, 0, 0.32)",
              padding: "26px 26px 20px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                SCALING LAWS
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 26,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                loss falls predictably
              </span>
            </div>

            <svg
              width={648}
              height={600}
              viewBox="0 0 648 600"
              style={{ marginTop: 22, overflow: "visible" }}
            >
              {[0, 1, 2, 3, 4].map((row) => (
                <line
                  key={`h-${row}`}
                  x1={84}
                  y1={70 + row * 96}
                  x2={616}
                  y2={70 + row * 96}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                />
              ))}
              {[0, 1, 2, 3, 4].map((col) => (
                <line
                  key={`v-${col}`}
                  x1={84 + col * 133}
                  y1={54}
                  x2={84 + col * 133}
                  y2={470}
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth={1}
                />
              ))}
              <line
                x1={84}
                y1={54}
                x2={84}
                y2={470}
                stroke="rgba(255,255,255,0.24)"
                strokeWidth={2}
              />
              <line
                x1={84}
                y1={470}
                x2={616}
                y2={470}
                stroke="rgba(255,255,255,0.24)"
                strokeWidth={2}
              />

              <SvgPathDraw
                d="M 122 96 C 250 120, 360 220, 560 352"
                progress={1}
                tone="cyan"
                strokeWidth={4.5}
              />
              <SvgPathDraw
                d="M 122 160 C 280 200, 400 290, 590 388"
                progress={1}
                tone="amber"
                strokeWidth={4}
                opacity={0.85}
              />

              <circle cx={dotA[0]} cy={dotA[1]} r={7} fill={TONE_STYLES.cyan.main} />
              <circle cx={dotA[0]} cy={dotA[1]} r={15} fill={TONE_STYLES.cyan.glow} opacity={0.55} />
              <circle cx={dotB[0]} cy={dotB[1]} r={6} fill={TONE_STYLES.amber.main} />
              <circle cx={dotB[0]} cy={dotB[1]} r={13} fill={TONE_STYLES.amber.glow} opacity={0.5} />

              <text
                x={552}
                y={318}
                fill={TONE_STYLES.cyan.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={700}
                textAnchor="end"
              >
                parameters ↑
              </text>
              <text
                x={596}
                y={428}
                fill={TONE_STYLES.amber.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={700}
                textAnchor="end"
              >
                data ↑
              </text>
              <text
                x={20}
                y={266}
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={15}
                fontWeight={700}
                transform="rotate(-90 20 266)"
                textAnchor="middle"
              >
                LOSS
              </text>
              <text
                x={350}
                y={512}
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={15}
                fontWeight={700}
                textAnchor="middle"
              >
                COMPUTE (LOG SCALE)
              </text>
              <text
                x={100}
                y={552}
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.sans}
                fontSize={21}
                fontWeight={600}
              >
                More parameters, data, and compute → lower loss.
              </text>

              {/* When the Chinchilla recipe is named, mark its rule on the chart */}
              {frame >= recipeCue ? (
                <g opacity={recipeSpring}>
                  <rect
                    x={360}
                    y={86}
                    width={244}
                    height={58}
                    rx={14}
                    fill="rgba(245, 158, 11, 0.14)"
                    stroke="rgba(245, 158, 11, 0.55)"
                    strokeWidth={1.5}
                  />
                  <text
                    x={482}
                    y={122}
                    textAnchor="middle"
                    fill={TONE_STYLES.amber.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                    fontWeight={800}
                  >
                    ≈ 20 tokens / param
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* ---------- Right view 1: recipe + balance beam + 70B / 1.4T ---------- */}
          {scalingOpacity > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: scalingOpacity }}>
              {frame >= recipeCue - 2 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 800,
                    top: 104,
                    width: 900,
                    height: 198,
                    borderRadius: 24,
                    backgroundColor: "rgba(28, 40, 66, 0.92)",
                    border: "1.5px solid rgba(245, 158, 11, 0.42)",
                    boxShadow: `0 0 ${26 * recipeSpring}px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0,0,0,0.3)`,
                    padding: "22px 28px",
                    ...reveal(recipeSpring, 24, 0.96),
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    CHINCHILLA RECIPE
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 38,
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      color: C.textPrimary,
                    }}
                  >
                    Grow model size and tokens together
                  </div>
                  <div style={{ marginTop: 8, fontSize: 21, color: TOKENS.colors.textSecondary }}>
                    For a fixed compute budget, scale parameters and training data in lockstep.
                  </div>
                </div>
              ) : null}

              {/* Balance beam card (alive from beat start; settles on `recipe`) */}
              <div
                style={{
                  position: "absolute",
                  left: 800,
                  top: 334 - (1 - recipeSpring) * 168,
                  width: 900,
                  height: 268,
                  borderRadius: 24,
                  backgroundColor: "rgba(22, 33, 56, 0.82)",
                  border: "1.5px solid rgba(255, 255, 255, 0.12)",
                  padding: "16px 24px",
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
                      fontSize: 13,
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    COMPUTE BUDGET BALANCE
                  </span>
                  <Pill tone="amber" size="sm">
                    params ↔ tokens
                  </Pill>
                </div>

                <svg
                  width={600}
                  height={196}
                  viewBox="0 0 600 196"
                  style={{ display: "block", margin: "4px auto 0", overflow: "visible" }}
                >
                  {/* Pivot stand */}
                  <polygon points="300,86 272,136 328,136" fill="rgba(255,255,255,0.12)" />
                  <rect x={262} y={134} width={76} height={8} rx={4} fill="rgba(255,255,255,0.2)" />
                  <circle cx={300} cy={82} r={9} fill={TONE_STYLES.amber.main} />

                  <g transform={`rotate(${beamAngle} 300 82)`}>
                    <rect
                      x={72}
                      y={76}
                      width={456}
                      height={12}
                      rx={6}
                      fill={recipeSpring > 0.8 ? "rgba(245, 158, 11, 0.82)" : "rgba(168, 184, 206, 0.55)"}
                    />
                    <line x1={92} y1={88} x2={92} y2={134} stroke="rgba(245,158,11,0.55)" strokeWidth={2} />
                    <line x1={508} y1={88} x2={508} y2={134} stroke="rgba(245,158,11,0.55)" strokeWidth={2} />
                    <ellipse
                      cx={92}
                      cy={140}
                      rx={64}
                      ry={14}
                      fill="rgba(245, 158, 11, 0.14)"
                      stroke="rgba(245, 158, 11, 0.55)"
                      strokeWidth={1.5}
                    />
                    <ellipse
                      cx={508}
                      cy={140}
                      rx={64}
                      ry={14}
                      fill="rgba(56, 189, 248, 0.12)"
                      stroke="rgba(56, 189, 248, 0.55)"
                      strokeWidth={1.5}
                    />
                    <text
                      x={92}
                      y={146}
                      textAnchor="middle"
                      fill={TONE_STYLES.amber.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={800}
                    >
                      params
                    </text>
                    <text
                      x={508}
                      y={146}
                      textAnchor="middle"
                      fill={TONE_STYLES.cyan.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={800}
                    >
                      tokens
                    </text>
                  </g>
                </svg>
              </div>

              {/* 70B / 1.4T lockstep bars + benchmark tag */}
              {frame >= togetherCue - 2 ? (
                <>
                  {[
                    {
                      label: "MODEL SIZE",
                      value: "70B",
                      detail: "parameters",
                      left: 800,
                      tone: "amber" as const,
                    },
                    {
                      label: "TRAINING TOKENS",
                      value: "1.4T",
                      detail: "tokens",
                      left: 1260,
                      tone: "cyan" as const,
                    },
                  ].map((metric, idx) => {
                    const t = TONE_STYLES[metric.tone];
                    const p = clamp01(
                      springAt(frame, fps, togetherCue + idx * 4, {
                        damping: 16,
                        stiffness: 145,
                      })
                    );
                    return (
                      <div
                        key={metric.label}
                        style={{
                          position: "absolute",
                          left: metric.left,
                          top: 622,
                          width: 440,
                          height: 196,
                          borderRadius: 22,
                          backgroundColor: "rgba(28, 40, 66, 0.92)",
                          border: `1.5px solid ${t.border}`,
                          boxShadow: `0 0 22px ${t.glow}, 0 14px 30px rgba(0,0,0,0.28)`,
                          padding: "18px 24px",
                          ...reveal(p, 18, 0.96),
                        }}
                      >
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 700,
                            letterSpacing: "0.12em",
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          {metric.label}
                        </div>
                        <div
                          style={{
                            marginTop: 8,
                            display: "flex",
                            alignItems: "baseline",
                            gap: 10,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 58,
                              fontWeight: 800,
                              letterSpacing: "-0.03em",
                              lineHeight: 1,
                              color: t.main,
                            }}
                          >
                            {metric.value}
                          </span>
                          <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                            {metric.detail}
                          </span>
                        </div>
                        <div
                          style={{
                            marginTop: 20,
                            height: 18,
                            borderRadius: 999,
                            backgroundColor: "rgba(255,255,255,0.06)",
                            border: "1px solid rgba(255,255,255,0.08)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${86 * togetherSpring}%`,
                              height: "100%",
                              borderRadius: 999,
                              backgroundColor: t.main,
                              boxShadow: `0 0 14px ${t.glow}`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}

                  <div
                    style={{
                      position: "absolute",
                      left: 800,
                      top: 842,
                      width: 900,
                      display: "flex",
                      justifyContent: "center",
                      ...reveal(
                        springAt(frame, fps, togetherCue + 24, {
                          damping: 17,
                          stiffness: 145,
                        }),
                        14,
                        0.97
                      ),
                    }}
                  >
                    <Pill tone="emerald" size="md">
                      ✓ 70B on 1.4T tokens beat 280B Gopher at equal compute
                    </Pill>
                  </div>
                </>
              ) : null}
            </div>
          ) : null}

          {/* ---------- Right view 2: GPU cluster + 3 parallel lanes ---------- */}
          {frame >= hardwareCue ? (
            <div style={{ position: "absolute", inset: 0, opacity: clusterOpacity }}>
              <div
                style={{
                  position: "absolute",
                  left: 820,
                  top: 96,
                  width: 880,
                  height: 170,
                  borderRadius: 24,
                  backgroundColor: "rgba(28, 40, 66, 0.92)",
                  border: "1.5px solid rgba(245, 158, 11, 0.42)",
                  boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0,0,0,0.3)`,
                  padding: "20px 28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: TONE_STYLES.amber.main,
                    }}
                  >
                    LLAMA 3 GPU CLUSTER
                  </div>
                  <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 12 }}>
                    <AnimatedNumber
                      to={16000}
                      progress={hardwareProgress}
                      tone="amber"
                      size={58}
                    />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 27,
                        fontWeight: 800,
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      × H100
                    </span>
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <Pill tone="amber" size="sm">
                    up to 16K GPUs
                  </Pill>
                  <div style={{ marginTop: 10, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    one frontier training run
                  </div>
                </div>
              </div>

              {/* Lane labels */}
              {GPU_LANES.map((lane, row) => {
                const tone = TONE_STYLES[lane.tone];
                return (
                  <div
                    key={lane.label}
                    style={{
                      position: "absolute",
                      left: 820,
                      top: 318 + row * 116,
                      width: 150,
                      height: 88,
                      borderRadius: 16,
                      backgroundColor: frame >= parallelCue ? tone.bg : "rgba(255,255,255,0.03)",
                      border: `1.5px solid ${
                        frame >= parallelCue ? tone.border : "rgba(255,255,255,0.08)"
                      }`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                      ...reveal(
                        frame >= parallelCue
                          ? springAt(frame, fps, parallelCue + row * 6, {
                              damping: 17,
                              stiffness: 150,
                            })
                          : 1,
                        12,
                        0.96
                      ),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: frame >= parallelCue ? tone.main : TOKENS.colors.textMuted,
                      }}
                    >
                      {lane.label}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        color: frame >= parallelCue
                          ? TOKENS.colors.textSecondary
                          : TOKENS.colors.textMuted,
                      }}
                    >
                      {lane.sublabel}
                    </span>
                  </div>
                );
              })}

              {/* 21 GPU rack cells: 7 columns × 3 lanes */}
              {GPU_CELLS.map((cell) => {
                const col = cell % 7;
                const row = Math.floor(cell / 7);
                const power = clamp01(
                  springAt(frame, fps, hardwareCue + 6 + cell * 2.4, {
                    damping: 16,
                    stiffness: 155,
                  })
                );
                const laneTone = TONE_STYLES[GPU_LANES[row].tone];
                const lit = frame >= parallelCue ? laneTone : TONE_STYLES.amber;
                const x = 996 + col * 96;
                const y = 320 + row * 116;
                return (
                  <div
                    key={cell}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y,
                      width: 82,
                      height: 84,
                      borderRadius: 13,
                      backgroundColor:
                        power > 0.1
                          ? `rgba(28, 40, 66, ${0.55 + 0.4 * power})`
                          : "rgba(28, 40, 66, 0.25)",
                      border: `1.5px solid ${
                        power > 0.5 ? lit.border : "rgba(255,255,255,0.1)"
                      }`,
                      boxShadow:
                        power > 0.5
                          ? `0 0 ${8 + 14 * power}px ${lit.glow}`
                          : "none",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 5,
                      opacity: 0.35 + 0.65 * power,
                    }}
                  >
                    <div
                      style={{
                        width: 40,
                        height: 26,
                        borderRadius: 6,
                        backgroundColor:
                          power > 0.5 ? lit.bg : "rgba(255,255,255,0.05)",
                        border: `1px solid ${
                          power > 0.5 ? lit.border : "rgba(255,255,255,0.12)"
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 11,
                        fontWeight: 800,
                        color: power > 0.5 ? lit.main : TOKENS.colors.textMuted,
                      }}
                    >
                      H100
                    </div>
                    <span
                      style={{
                        width: 30,
                        height: 3,
                        borderRadius: 999,
                        backgroundColor:
                          power > 0.5 ? lit.main : "rgba(255,255,255,0.12)",
                      }}
                    />
                  </div>
                );
              })}

              {/* Moving packets across the three lanes once `parallel` lands */}
              {frame >= parallelCue ? (
                <svg
                  width={880}
                  height={460}
                  viewBox="0 0 880 460"
                  style={{
                    position: "absolute",
                    left: 820,
                    top: 96,
                    overflow: "visible",
                    pointerEvents: "none",
                  }}
                >
                  {GPU_LANES.map((lane, row) => {
                    const tone = TONE_STYLES[lane.tone];
                    const rowCenterY = 224 + row * 116 + 42;
                    return [0, 1, 2].map((packetIdx) => {
                      const cycle =
                        (((frame - parallelCue) / 54 + packetIdx / 3 + row * 0.18) % 1 + 1) % 1;
                      const px = 176 + cycle * 690;
                      return (
                        <g key={`${lane.label}-${packetIdx}`}>
                          <circle cx={px} cy={rowCenterY} r={15} fill={tone.glow} />
                          <circle
                            cx={px}
                            cy={rowCenterY}
                            r={7}
                            fill={tone.main}
                            stroke={C.textPrimary}
                            strokeWidth={1.8}
                          />
                        </g>
                      );
                    });
                  })}
                </svg>
              ) : null}

              {/* Bottom status */}
              {frame >= parallelCue - 2 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 820,
                    top: 720,
                    width: 880,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                    ...reveal(
                      springAt(frame, fps, parallelCue + 12, {
                        damping: 17,
                        stiffness: 140,
                      }),
                      16,
                      0.97
                    ),
                  }}
                >
                  <div style={{ display: "flex", gap: 16 }}>
                    <Pill tone="cyan" size="sm">
                      data parallel
                    </Pill>
                    <Pill tone="amber" size="sm">
                      layer parallel
                    </Pill>
                    <Pill tone="emerald" size="sm">
                      tensor parallel
                    </Pill>
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: C.textPrimary,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        width: 14,
                        height: 14,
                        borderRadius: "50%",
                        backgroundColor: TONE_STYLES.emerald.main,
                        boxShadow: `0 0 ${10 + 8 * Math.abs(Math.sin(frame * 0.08))}px ${
                          TONE_STYLES.emerald.glow
                        }`,
                      }}
                    />
                    one run — every chip busy
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
