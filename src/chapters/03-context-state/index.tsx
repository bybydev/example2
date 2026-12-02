import React from "react";
import { Database, FolderOpen, HardDrive, Layers, Lock, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { DataChip, MeterBar, Pill, SceneBeat, StackedBar } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const SKILLS_INDEX = [
  { id: "db-migrations", desc: "Postgres schema & rollback checks", active: true },
  { id: "deploy-ci", desc: "Release pipelines & env promotion", active: false },
  { id: "perf-profile", desc: "Flamegraphs & memory allocation", active: false },
  { id: "mcp-postgres", desc: "Read-only query schema server", active: false },
];

export const ContextStateChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c8 = clips[0];
  const c9 = clips[1];
  const c10 = clips[2];
  const c11 = clips[3];

  const b8 = clipRange(c8, chapter.startFrame, 0, 900);
  const b9 = clipRange(c9, chapter.startFrame, b8.end, 900);
  const b10 = clipRange(c10, chapter.startFrame, b9.end, 900);
  const b11 = clipRange(c11, chapter.startFrame, b10.end, 850);

  const w8 = sceneWindow(frame, b8.start, b8.end);
  const w9 = sceneWindow(frame, b9.start, b9.end);
  const w10 = sceneWindow(frame, b10.start, b10.end);
  const w11 = sceneWindow(frame, b11.start, b11.end, { keepAtEnd: true });

  // Beat 8 cues
  const b8Rot = cueFrame(c8, "rot", 150, chapter.startFrame);
  const b8Degrades = cueFrame(c8, "degrades", 310, chapter.startFrame);
  const b8Stale = cueFrame(c8, "stale", 430, chapter.startFrame);
  const b8Inflates = cueFrame(c8, "inflates", 690, chapter.startFrame);

  // Beat 9 cues
  const b9Defend = cueFrame(c9, "defend", 80, chapter.startFrame);
  const b9Compresses = cueFrame(c9, "compresses", 260, chapter.startFrame);
  const b9Scratchpad = cueFrame(c9, "scratchpad", 520, chapter.startFrame);
  const b9Reload = cueFrame(c9, "reload", 730, chapter.startFrame);

  // Beat 10 cues
  const b10Prefixes = cueFrame(c10, "prefixes", 210, chapter.startFrame);
  const b10Stable = cueFrame(c10, "stable", 380, chapter.startFrame);
  const b10Discount = cueFrame(c10, "discount", 550, chapter.startFrame);
  const b10Timestamp = cueFrame(c10, "timestamp", 650, chapter.startFrame);
  const b10Recompute = cueFrame(c10, "recompute", 790, chapter.startFrame);

  // Beat 11 cues
  const b11Disclosure = cueFrame(c11, "disclosure", 110, chapter.startFrame);
  const b11Playbooks = cueFrame(c11, "playbooks", 240, chapter.startFrame);
  const b11Index = cueFrame(c11, "index", 390, chapter.startFrame);
  const b11Databases = cueFrame(c11, "databases", 520, chapter.startFrame);
  const b11Preserves = cueFrame(c11, "preserves", 720, chapter.startFrame);

  // Beat 8 animations
  const fillP = progressBetween(frame, b8Rot, b8Stale + 40);
  const curveDraw = progressBetween(frame, b8Degrades, b8Degrades + 55);
  const inflateOpacity = fadeIn(frame, b8Inflates, 14);

  // Beat 9 animations
  const compactP = springAt(frame, fps, b9Compresses, { damping: 16, stiffness: 130 });
  const scratchP = springAt(frame, fps, b9Scratchpad, { damping: 16, stiffness: 130 });
  const reloadPkt = progressBetween(frame, b9Reload, b9Reload + 38);

  // Beat 10 animations
  const cacheHitLock = fadeIn(frame, b10Prefixes, 14);
  const turn12Snap = springAt(frame, fps, b10Stable, { damping: 15, stiffness: 150 });
  const discountPop = springAt(frame, fps, b10Discount, { damping: 15, stiffness: 150 });
  const tsInject = springAt(frame, fps, b10Timestamp, { damping: 14, stiffness: 160 });
  const redWave = progressBetween(frame, b10Recompute, b10Recompute + 32);

  // Beat 11 animations
  const indexLit = frame >= b11Index;
  const dbExpand = springAt(frame, fps, b11Databases, { damping: 16, stiffness: 130 });
  const preservesLit = frame >= b11Preserves;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      {/* Beat 8 SFX */}
      <Sfx name="riser-short" from={b8Rot} durationInFrames={45} volume={0.22} />
      <Sfx name="scale-down" from={b8Degrades} durationInFrames={42} volume={0.26} />
      <Sfx name="pop-in" from={b8Stale} volume={0.24} />
      <Sfx name="cash-chime" from={b8Inflates} durationInFrames={40} volume={0.24} />

      {/* Beat 9 SFX */}
      <Sfx name="slide" from={b9Defend} durationInFrames={26} volume={0.22} />
      <Sfx name="whoosh-fast" from={b9Compresses} durationInFrames={28} volume={0.26} />
      <Sfx name="magnetic-snap" from={b9Scratchpad} volume={0.28} />
      <Sfx name="data-blip" from={b9Reload} volume={0.28} />

      {/* Beat 10 SFX */}
      <Sfx name="data-blip" from={b10Prefixes} volume={0.24} />
      <Sfx name="success-ding" from={b10Stable} durationInFrames={32} volume={0.26} />
      <Sfx name="cash-chime" from={b10Discount} durationInFrames={38} volume={0.24} />
      <Sfx name="glitch-short" from={b10Timestamp} volume={0.28} />
      <Sfx name="error-buzz" from={b10Recompute} volume={0.26} />

      {/* Beat 11 SFX */}
      <Sfx name="slide" from={b11Disclosure} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={b11Playbooks} volume={0.22} />
      <Sfx name="click-subtle" from={b11Index} volume={0.24} />
      <Sfx name="magnetic-snap" from={b11Databases} volume={0.28} />
      <Sfx name="chime-positive" from={b11Preserves} durationInFrames={40} volume={0.26} />

      {/* BEAT 8: Context Rot & Attention Budget (Full-Canvas Graph — No SectionTitle) */}
      <SceneBeat window={w8}>
        <div style={{ display: "flex", flexDirection: "column", gap: 36, height: 880 }}>
          <StackedBar
            height={104}
            borderTone={fillP > 0.6 ? "rose" : "amber"}
            headerLeft="200K CONTEXT WINDOW FILL"
            headerRight={`${Math.round(14 + fillP * 72)}% USED`}
            segments={[
              { label: "SYSTEM", sublabel: "12k", widthPct: 12, tone: "cyan" },
              {
                label: "STALE READS",
                sublabel: "48k",
                widthPct: interpolate(fillP, [0, 1], [6, 26]),
                tone: "amber",
              },
              {
                label: "ABANDONED LOGS",
                sublabel: "56k",
                widthPct: interpolate(fillP, [0, 1], [2, 28]),
                tone: "rose",
              },
              {
                label: "OLD PLANS",
                sublabel: "40k",
                widthPct: interpolate(fillP, [0, 1], [0, 20]),
                tone: "rose",
                dashed: true,
              },
            ]}
          />

          {/* Bespoke SVG Accuracy Decay Curve */}
          <div style={{ position: "relative", flex: 1 }}>
            <svg width={1760} height={600} viewBox="0 0 1760 600">
              {/* Grid lines */}
              {[100, 220, 340, 460].map((y) => (
                <line
                  key={y}
                  x1={110}
                  y1={y}
                  x2={1660}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth={1.5}
                />
              ))}
              {/* Axes */}
              <line x1={110} y1={70} x2={110} y2={510} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <line x1={110} y1={510} x2={1670} y2={510} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />

              {/* Danger Zone Shading on Right */}
              <rect
                x={980}
                y={70}
                width={690}
                height={440}
                fill="rgba(251, 113, 133, 0.06)"
                opacity={curveDraw}
              />

              {/* Y-Axis Labels */}
              <text x={92} y={106} textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                100%
              </text>
              <text x={92} y={226} textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                75%
              </text>
              <text x={92} y={346} textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                50%
              </text>
              <text x={92} y={466} textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                25%
              </text>

              {/* X-Axis Labels */}
              {[
                { x: 110, label: "0k" },
                { x: 500, label: "50k" },
                { x: 890, label: "100k" },
                { x: 1280, label: "150k" },
                { x: 1650, label: "200k tokens" },
              ].map((tick) => (
                <text
                  key={tick.label}
                  x={tick.x}
                  y={550}
                  textAnchor="middle"
                  fill={TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                >
                  {tick.label}
                </text>
              ))}

              {/* Axis Title */}
              <text
                x={124}
                y={56}
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={24}
                fontWeight={700}
              >
                Effective Reasoning & Instruction Recall
              </text>

              {/* Context Rot Decay Curve */}
              <SvgPathDraw
                d="M 110 112 C 340 112, 520 124, 720 164 C 950 212, 1180 345, 1640 436"
                progress={Math.max(0.18, curveDraw)}
                tone={curveDraw > 0.55 ? "rose" : "amber"}
                strokeWidth={6}
              />
            </svg>

            {/* Handwritten Context Rot Annotation */}
            <div
              style={{
                position: "absolute",
                left: 1030,
                top: 140,
                opacity: fadeIn(frame, b8Degrades + 20, 14),
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 48,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                }}
              >
                Context Rot Zone
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                  marginTop: 4,
                }}
              >
                Early constraints forgotten before window is full
              </div>
            </div>

            {/* Bottom-right Cost / Latency Chips on "inflates" */}
            <div
              style={{
                position: "absolute",
                right: 48,
                top: 38,
                display: "flex",
                gap: 14,
                opacity: inflateOpacity,
              }}
            >
              <Pill tone="amber" size="md">
                LATENCY ↑ 3.4×
              </Pill>
              <Pill tone="rose" size="md">
                TOKEN COST ↑
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 9: Compaction & External Scratchpads (Full-Canvas Funnel — No SectionTitle) */}
      <SceneBeat window={w9}>
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          <svg
            width={1760}
            height={840}
            viewBox="0 0 1760 840"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Funnel Polygon */}
            <polygon
              points="610,160 890,265 890,455 610,560"
              fill="rgba(56, 189, 248, 0.12)"
              stroke={TOKENS.colors.accent}
              strokeWidth={3}
              opacity={0.35 + compactP * 0.65}
            />
            {/* Arrow: Raw History -> Funnel */}
            <SvgLink x1={485} y1={360} x2={605} y2={360} progress={1} tone="amber" strokeWidth={4} arrow />
            {/* Arrow: Funnel -> Compact Summary */}
            <SvgLink
              x1={895}
              y1={310}
              x2={1120}
              y2={245}
              progress={compactP}
              tone="emerald"
              strokeWidth={4}
              arrow
            />
            {/* Arrow: Funnel -> Disk Scratchpad */}
            <SvgLink
              x1={895}
              y1={410}
              x2={1120}
              y2={585}
              progress={scratchP}
              tone="cyan"
              strokeWidth={4}
              arrow
            />
            {/* Reload Arrow: Disk Scratchpad -> Active Summary */}
            <SvgLink
              x1={1410}
              y1={495}
              x2={1410}
              y2={355}
              progress={scratchP}
              tone="cyan"
              strokeWidth={3.5}
              dashed
              arrow
            />
            <SvgPacket
              x1={1410}
              y1={495}
              x2={1410}
              y2={355}
              progress={reloadPkt}
              tone="cyan"
              label="reload state"
            />
          </svg>

          {/* Left: Bloated 140k Turn Stack */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 110,
              width: 410,
              padding: "24px 26px",
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.amber.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                RAW TRANSCRIPT
              </span>
              <Pill tone="rose" size="sm">
                140K TOK
              </Pill>
            </div>
            {[
              { label: "Turns 1–10 · Repo discovery logs", tone: "rose" as const },
              { label: "Turns 11–18 · Failed build traces", tone: "rose" as const },
              { label: "Turns 19–27 · Superseded drafts", tone: "amber" as const },
              { label: "Turns 28–35 · Active task edits", tone: "cyan" as const },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  padding: "14px 16px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES[row.tone].bg,
                  border: `1px solid ${TONE_STYLES[row.tone].border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                {row.label}
              </div>
            ))}
          </div>

          {/* Center Funnel Label */}
          <div
            style={{
              position: "absolute",
              left: 645,
              top: 326,
              width: 210,
              textAlign: "center",
            }}
          >
            <Layers size={34} color={TOKENS.colors.accent} style={{ margin: "0 auto 6px" }} />
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accent }}>
              COMPACTION
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
              94% noise dropped
            </div>
          </div>

          {/* Top-Right: Crisp 8k Summary */}
          <div style={{ position: "absolute", left: 1135, top: 125, width: 550 }}>
            <NodeBox
              tag="ACTIVE THREAD · 8K TOKENS"
              title="Structured Session Summary"
              subtitle="Decisions made · Modified files · Open tasks"
              tone="emerald"
              glow={compactP > 0.3}
              dim={compactP < 0.1}
            >
              <div style={{ display: "flex", gap: 10, marginTop: 14 }}>
                <DataChip label="Decisions" tone="emerald" />
                <DataChip label="Diffs" tone="cyan" />
                <DataChip label="Next Steps" tone="emerald" />
              </div>
            </NodeBox>
          </div>

          {/* Bottom-Right: External Disk Scratchpad */}
          <div style={{ position: "absolute", left: 1135, top: 505, width: 550 }}>
            <NodeBox
              tag="EXTERNALIZED STATE · ON DISK"
              title="Persistent Scratchpad Files"
              subtitle="Survives compaction wipes; reloaded on demand"
              tone="cyan"
              glow={scratchP > 0.3}
              dim={scratchP < 0.1}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 14 }}>
                <HardDrive size={22} color={TOKENS.colors.accent} />
                <Pill tone="cyan" size="sm">
                  plan.md
                </Pill>
                <Pill tone="cyan" size="sm">
                  findings.md
                </Pill>
                <Pill tone="cyan" size="sm">
                  checklist.md
                </Pill>
              </div>
            </NodeBox>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 10: KV-Cache Prefix Stability (Full-Canvas Dual Tape — No SectionTitle) */}
      <SceneBeat window={w10}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 64,
            justifyContent: "center",
            height: 820,
          }}
        >
          {/* Top Tape: Append-Only Cache Hit */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Lock size={26} color={TOKENS.colors.accentEmerald} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Stable Prefix · Append-Only Layout
                </span>
              </div>
              <div style={{ opacity: Math.max(0.15, discountPop) }}>
                <Pill tone="emerald" size="lg">
                  90% CACHE HIT · STEEP DISCOUNT
                </Pill>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: 18,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${
                  cacheHitLock > 0.3 ? TOKENS.colors.accentEmerald : TOKENS.colors.border
                }`,
                boxShadow:
                  cacheHitLock > 0.3 ? `0 0 32px ${TOKENS.colors.accentEmeraldGlow}` : "none",
              }}
            >
              {[
                { label: "🔒 SYSTEM PROMPT", w: "24%" },
                { label: "🔒 TOOL SCHEMAS", w: "28%" },
                { label: "🔒 PROJECT DOCS", w: "24%" },
              ].map((blk) => (
                <div
                  key={blk.label}
                  style={{
                    width: blk.w,
                    height: 112,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TOKENS.colors.accentEmerald}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  <span>{blk.label}</span>
                  <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                    KV-CACHED
                  </span>
                </div>
              ))}

              <div
                style={{
                  flex: 1,
                  height: 112,
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2px solid ${TOKENS.colors.accent}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  opacity: Math.max(0.25, turn12Snap),
                  transform: `translateX(${interpolate(turn12Snap, [0, 1], [30, 0])}px)`,
                }}
              >
                <span>+ TURN 12</span>
                <span style={{ fontSize: 14, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                  ONLY DELTA COMPUTED
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Tape: Mutated Prefix Cache Bust */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Zap size={26} color={TOKENS.colors.accentRose} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Mutated Prefix · Cache Invalidated
                </span>
              </div>
              <div style={{ opacity: Math.max(0.15, redWave) }}>
                <Pill tone="rose" size="lg">
                  0% CACHE HIT · FULL RECOMPUTE
                </Pill>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: 18,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${
                  redWave > 0.2 ? TOKENS.colors.accentRose : TOKENS.colors.border
                }`,
                boxShadow: redWave > 0.2 ? `0 0 32px ${TOKENS.colors.accentRoseGlow}` : "none",
              }}
            >
              <div
                style={{
                  width: "16%",
                  height: 112,
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                SYS
              </div>

              {/* Inserted Timestamp Wedge */}
              <div
                style={{
                  width: `${interpolate(tsInject, [0, 1], [6, 15])}%`,
                  height: 112,
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                  boxShadow: tsInject > 0.2 ? `0 0 24px ${TOKENS.colors.accentWarmGlow}` : "none",
                }}
              >
                <span>⚡ 16:42:03</span>
                <span style={{ fontSize: 13 }}>MUTATION</span>
              </div>

              {/* Invalidated Downstream Blocks */}
              {["✕ TOOL SCHEMAS", "✕ PROJECT DOCS", "✕ TURN 12"].map((lbl, idx) => {
                const hit = redWave > idx * 0.26 + 0.08;
                return (
                  <div
                    key={lbl}
                    style={{
                      flex: 1,
                      height: 112,
                      borderRadius: 16,
                      backgroundColor: hit ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.03)",
                      border: `2px ${hit ? "solid" : "dashed"} ${
                        hit ? TOKENS.colors.accentRose : TOKENS.colors.border
                      }`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 800,
                      color: hit ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                    }}
                  >
                    <span>{lbl}</span>
                    <span style={{ fontSize: 13, marginTop: 4 }}>
                      {hit ? "RECOMPUTED" : "WAITING"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 11: Progressive Disclosure (Full-Canvas 3-Tier Lazy Load, keepAtEnd) */}
      <SceneBeat window={w11}>
        <div style={{ display: "flex", flexDirection: "column", gap: 40, height: 860, justifyContent: "center" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1.15fr 0.85fr",
              gap: 36,
              alignItems: "stretch",
            }}
          >
            {/* Tier 1: Compact Always-Loaded Index */}
            <div
              style={{
                padding: "28px 30px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${indexLit ? TOKENS.colors.accent : TOKENS.colors.border}`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.accent }}>
                  TIER 1 · ALWAYS LOADED
                </span>
                <Pill tone="cyan" size="sm">
                  ~300 TOK
                </Pill>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                Compact Skill Index
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 6 }}>
                {SKILLS_INDEX.map((s) => {
                  const selected = s.active && dbExpand > 0.25;
                  return (
                    <div
                      key={s.id}
                      style={{
                        padding: "14px 16px",
                        borderRadius: 14,
                        backgroundColor: selected
                          ? TONE_STYLES.emerald.bg
                          : "rgba(255,255,255,0.03)",
                        border: `1.5px solid ${
                          selected ? TOKENS.colors.accentEmerald : TOKENS.colors.border
                        }`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color: selected ? TOKENS.colors.accentEmerald : TOKENS.colors.textPrimary,
                        }}
                      >
                        {s.id}
                      </div>
                      <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 2 }}>
                        {s.desc}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Tier 2: Loaded On Demand */}
            <div
              style={{
                padding: "28px 30px",
                borderRadius: 24,
                backgroundColor:
                  dbExpand > 0.25 ? "rgba(52, 211, 153, 0.08)" : TOKENS.colors.surfaceMuted,
                border: `2px solid ${
                  dbExpand > 0.25 ? TOKENS.colors.accentEmerald : TOKENS.colors.border
                }`,
                boxShadow:
                  dbExpand > 0.25 ? `0 0 36px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                  TIER 2 · LOADED ON DEMAND
                </span>
                <Pill tone="emerald" size="sm">
                  TASK MATCHED
                </Pill>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Database size={30} color={TOKENS.colors.accentEmerald} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                  db-migrations Playbook
                </span>
              </div>

              <div
                style={{
                  opacity: Math.max(0.2, dbExpand),
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(19,27,46,0.75)" }}>
                  1. Inspect live schema diff before altering tables
                </div>
                <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(19,27,46,0.75)" }}>
                  2. Require reversible down-migration script
                </div>
                <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(19,27,46,0.75)" }}>
                  3. Run dry-run check inside isolated container
                </div>
              </div>
            </div>

            {/* Tier 3: Dormant Outside Context */}
            <div
              style={{
                padding: "28px 28px",
                borderRadius: 24,
                backgroundColor: "rgba(255,255,255,0.02)",
                border: `1.5px dashed ${TOKENS.colors.border}`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                  TIER 3 · STAYS DORMANT
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700, marginTop: 6, color: TOKENS.colors.textSecondary }}>
                  0 Tokens Spent
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {["deploy-ci (12k)", "perf-profile (9k)", "mcp-postgres (15k)"].map((d) => (
                  <div
                    key={d}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "14px 16px",
                      borderRadius: 12,
                      backgroundColor: "rgba(255,255,255,0.025)",
                      color: TOKENS.colors.textMuted,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                    }}
                  >
                    <FolderOpen size={18} />
                    <span>{d}</span>
                  </div>
                ))}
              </div>

              <div style={{ fontSize: 16, color: TOKENS.colors.textMuted }}>
                Fetched only when needed — zero upfront prompt bloat.
              </div>
            </div>
          </div>

          {/* Bottom Lean Prompt Meter */}
          <MeterBar
            label="Active Prompt Budget (Progressive Disclosure)"
            percent={preservesLit ? 16 : 22}
            tone="emerald"
            valueLabel="16% · CACHE HOT & REASONING SHARP"
            height={26}
          />
        </div>
      </SceneBeat>
    </Stage>
  );
};
