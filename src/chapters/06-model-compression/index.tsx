import React from "react";
import { ArrowDown, CheckCircle2, Minimize2, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const ModelCompressionChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c15 = clips[0];
  const c16 = clips[1];
  const c17 = clips[2];

  const b15 = clipRange(c15, chapter.startFrame, 0, 920);
  const b16 = clipRange(c16, chapter.startFrame, b15.end, 940);
  const b17 = clipRange(c17, chapter.startFrame, b16.end, Math.max(240, chapter.durationInFrames - b16.end));

  // Beat 1 (P15) Whisper cues
  const dedicatedCue = cueFrame(c15, "dedicated", 260, chapter.startFrame);
  const extremeCue = cueFrame(c15, "extreme", 470, chapter.startFrame);
  const balanceCue = cueFrame(c15, "balance", 750, chapter.startFrame);

  // Beat 2 (P16) Whisper cues
  const trimmingCue = cueFrame(c16, "trimming", 320, chapter.startFrame);
  const factorCue = cueFrame(c16, "factor", 550, chapter.startFrame);
  const fortyCue = cueFrame(c16, "forty", 740, chapter.startFrame);
  const accuracyCue = cueFrame(c16, "accuracy", 860, chapter.startFrame);

  // Beat 3 (P17) Whisper cues
  const shortcutCue = cueFrame(c17, "shortcut", 260, chapter.startFrame);
  const projectsCue = cueFrame(c17, "projects", 450, chapter.startFrame);
  const bottleneckCue = cueFrame(c17, "bottleneck", 620, chapter.startFrame);
  const reconstructCue = cueFrame(c17, "reconstruct", 740, chapter.startFrame);
  const beyondCue = cueFrame(c17, "beyond", 860, chapter.startFrame);

  const w15 = sceneWindow(frame, b15.start, b15.end);
  const w16 = sceneWindow(frame, b16.start, b16.end);
  const w17 = sceneWindow(frame, b17.start, b17.end, { keepAtEnd: true });

  // Beat 1 state
  const mhaLit = frame >= dedicatedCue;
  const mqaLit = frame >= extremeCue;
  const gqaLit = frame >= balanceCue;

  // Beat 2 state (exact 320 GB -> 40 GB continuity!)
  const flippedTo8 = frame >= trimmingCue;
  const dropProgress = progressBetween(frame, factorCue, Math.max(factorCue + 40, fortyCue + 10));
  const afterBarPct = interpolate(dropProgress, [0, 1], [100, 12.5]);
  const accSpring = springAt(frame, fps, accuracyCue);

  // Beat 3 state (MLA)
  const mlaLit = frame >= shortcutCue;
  const projProgress = springAt(frame, fps, projectsCue);
  const latentLocked = frame >= bottleneckCue;
  const reconProgress = progressBetween(frame, reconstructCue, Math.max(reconstructCue + 30, beyondCue));
  const beyondFade = fadeIn(frame, beyondCue, 14);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={dedicatedCue} volume={0.3} />
      <Sfx name="swish" from={extremeCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={balanceCue} volume={0.32} />
      <Sfx name="chime-positive" from={balanceCue + 6} durationInFrames={38} volume={0.24} />

      {/* Beat 2 SFX */}
      <Sfx name="toggle-on" from={trimmingCue} durationInFrames={36} volume={0.28} />
      <Sfx name="scale-down" from={factorCue} durationInFrames={44} volume={0.3} />
      <Sfx name="success-ding" from={fortyCue} durationInFrames={36} volume={0.3} />
      <Sfx name="pop-in" from={accuracyCue} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={shortcutCue} volume={0.3} />
      <Sfx name="scale-down" from={projectsCue} durationInFrames={40} volume={0.28} />
      <Sfx name="magnetic-snap" from={bottleneckCue} volume={0.32} />
      <Sfx name="data-blip" from={reconstructCue} volume={0.28} />
      <Sfx name="chime-positive" from={beyondCue} durationInFrames={40} volume={0.26} />

      {/* BEAT 1 (P15): MHA -> Brief MQA Bridge -> GQA Sweet Spot (No SectionTitle) */}
      <SceneBeat window={w15}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 0.85fr 1.15fr", gap: 28, height: "100%", alignItems: "stretch" }}>
          {/* Column 1: Standard MHA */}
          <Card
            tone={mhaLit ? "rose" : "neutral"}
            glow={mhaLit && !gqaLit}
            padding={28}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                  BASELINE
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  MHA
                </div>
              </div>
              <Pill tone="rose" size="sm">
                64 KV HEADS
              </Pill>
            </div>

            <svg width={480} height={520} viewBox="0 0 480 520" style={{ width: "100%", height: "auto" }}>
              <text x={240} y={32} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                QUERY HEADS (Q)
              </text>
              {Array.from({ length: 8 }).map((_, i) => {
                const x = 44 + i * 56;
                return (
                  <g key={i}>
                    <rect x={x - 18} y={54} width={36} height={44} rx={8} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={x} y={82} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      Q{i + 1}
                    </text>
                    <SvgLink x1={x} y1={104} x2={x} y2={336} tone="rose" strokeWidth={2.5} opacity={mhaLit ? 0.9 : 0.35} />
                    <rect x={x - 18} y={346} width={36} height={44} rx={8} fill={TONE_STYLES.rose.bg} stroke={TOKENS.colors.accentRose} strokeWidth={2} />
                    <text x={x} y={374} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      K{i + 1}
                    </text>
                    <rect x={x - 18} y={404} width={36} height={44} rx={8} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />
                    <text x={x} y={432} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      V{i + 1}
                    </text>
                  </g>
                );
              })}
              <text x={240} y={492} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                1-TO-1 DEDICATED KV (1× COST)
              </text>
            </svg>

            <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
              Every Q head stores its own full K &amp; V cache.
            </div>
          </Card>

          {/* Column 2: Brief MQA Stepping Stone */}
          <Card
            tone={mqaLit ? "amber" : "neutral"}
            glow={mqaLit && !gqaLit}
            padding={26}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                  EXTREME
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  MQA
                </div>
              </div>
              <Pill tone="amber" size="sm">
                1 KV HEAD
              </Pill>
            </div>

            <svg width={400} height={520} viewBox="0 0 400 520" style={{ width: "100%", height: "auto" }}>
              <text x={200} y={32} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                ALL Q HEADS
              </text>
              {Array.from({ length: 8 }).map((_, i) => {
                const x = 32 + i * 48;
                return (
                  <g key={i}>
                    <rect x={x - 16} y={54} width={32} height={42} rx={8} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={x} y={80} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={13} fontWeight={800}>
                      Q{i + 1}
                    </text>
                    <SvgLink x1={x} y1={102} x2={200} y2={342} tone="amber" strokeWidth={2.2} opacity={mqaLit ? 0.9 : 0.3} />
                  </g>
                );
              })}
              <rect x={162} y={346} width={76} height={46} rx={10} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2.5} />
              <text x={200} y={376} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                K₁
              </text>
              <rect x={162} y={404} width={76} height={46} rx={10} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2.5} />
              <text x={200} y={434} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                V₁
              </text>
              <text x={200} y={492} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                MAX SAVINGS · QUALITY RISK
              </text>
            </svg>

            <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
              Single shared KV can degrade complex reasoning.
            </div>
          </Card>

          {/* Column 3: GQA Sweet Spot Hero */}
          <Card
            tone={gqaLit ? "emerald" : "neutral"}
            glow={gqaLit}
            padding={30}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                  MODERN STANDARD
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700 }}>
                  GQA (Grouped-Query)
                </div>
              </div>
              <Pill tone="emerald" size="md">
                SWEET SPOT
              </Pill>
            </div>

            <svg width={560} height={520} viewBox="0 0 560 520" style={{ width: "100%", height: "auto" }}>
              <text x={280} y={32} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                QUERY HEAD TEAMS (SHARED KV PER GROUP)
              </text>
              {[0, 1, 2, 3].map((grp) => {
                const gx = 80 + grp * 132;
                const q1x = gx - 28;
                const q2x = gx + 28;
                return (
                  <g key={grp}>
                    {/* Team box */}
                    <rect
                      x={gx - 56}
                      y={46}
                      width={112}
                      height={60}
                      rx={14}
                      fill="rgba(52, 211, 153, 0.08)"
                      stroke={gqaLit ? TOKENS.colors.accentEmerald : TOKENS.colors.border}
                      strokeWidth={2}
                      strokeDasharray="6 4"
                    />
                    <rect x={q1x - 20} y={55} width={40} height={42} rx={8} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={q1x} y={81} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      Q{grp * 2 + 1}
                    </text>
                    <rect x={q2x - 20} y={55} width={40} height={42} rx={8} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={q2x} y={81} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      Q{grp * 2 + 2}
                    </text>

                    <SvgLink x1={q1x} y1={108} x2={gx} y2={342} tone="emerald" strokeWidth={3} opacity={gqaLit ? 1 : 0.35} />
                    <SvgLink x1={q2x} y1={108} x2={gx} y2={342} tone="emerald" strokeWidth={3} opacity={gqaLit ? 1 : 0.35} />

                    <rect x={gx - 34} y={346} width={68} height={46} rx={10} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
                    <text x={gx} y={376} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                      K_g{grp + 1}
                    </text>
                    <rect x={gx - 34} y={404} width={68} height={46} rx={10} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2.5} />
                    <text x={gx} y={434} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                      V_g{grp + 1}
                    </text>
                  </g>
                );
              })}
              <text x={280} y={492} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                MASSIVE MEMORY DROP · FULL Q QUALITY
              </text>
            </svg>

            <div style={{ fontSize: 20, color: TOKENS.colors.textPrimary, textAlign: "center", fontWeight: 600 }}>
              Full query expressiveness at a fraction of the KV footprint.
            </div>
          </Card>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P16): Exact 8x Continuity Payoff — 320 GB -> 40 GB (No SectionTitle) */}
      <SceneBeat window={w16}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: "12px 0" }}>
          {/* Continuity Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <Pill tone="cyan" size="lg">
                70B-CLASS CONTINUITY · 128K CONTEXT
              </Pill>
              <Pill tone={flippedTo8 ? "emerald" : "amber"} size="lg">
                {flippedTo8 ? "64 Q HEADS  ·  8 KV HEADS (GQA)" : "64 Q HEADS  ·  64 KV HEADS (MHA)"}
              </Pill>
            </div>
            <Pill tone="emerald" size="lg">
              EXACT 8× REDUCTION
            </Pill>
          </div>

          {/* Direct Before -> After Bar Collapse */}
          <Card tone="emerald" glow={dropProgress > 0.7} padding={38} style={{ display: "flex", flexDirection: "column", gap: 30 }}>
            {/* Before Bar (Ch. 05 Reference) */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                  Before · Standard MHA (64 KV Heads · 2.5 MB/tok)
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 42,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    textDecoration: dropProgress > 0.5 ? "line-through" : "none",
                    opacity: dropProgress > 0.5 ? 0.65 : 1,
                  }}
                >
                  ~320 GB
                </span>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 76,
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.04)",
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  overflow: "hidden",
                  opacity: dropProgress > 0.5 ? 0.45 : 0.9,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentRose})`,
                    display: "flex",
                    alignItems: "center",
                    paddingLeft: 26,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.background,
                  }}
                >
                  64 KV HEADS — 4 FULL 80 GB GPUs FOR ONE REQUEST
                </div>
              </div>
            </div>

            {/* ÷ 8x Collapse Arrow */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 18 }}>
              <ArrowDown size={36} color={TOKENS.colors.accentEmerald} />
              <div
                style={{
                  padding: "10px 28px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 28,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                64 KV → 8 KV  ( ÷ 8× SMALLER )
              </div>
              <ArrowDown size={36} color={TOKENS.colors.accentEmerald} />
            </div>

            {/* After Bar (Collapses live from 100% -> 12.5%!) */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 10 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  After · Grouped-Query Attention (8 KV Heads · 0.31 MB/tok)
                </span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, color: TOKENS.colors.accentEmerald }}>~</span>
                  <AnimatedNumber
                    from={320}
                    to={40}
                    progress={dropProgress}
                    suffix=" GB"
                    tone="emerald"
                    size={68}
                  />
                </div>
              </div>
              <div
                style={{
                  width: "100%",
                  height: 92,
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  overflow: "hidden",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    width: `${afterBarPct}%`,
                    height: "100%",
                    borderRadius: 14,
                    background: `linear-gradient(90deg, #10B981, ${TOKENS.colors.accentEmerald})`,
                    boxShadow: `0 0 28px ${TONE_STYLES.emerald.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.background,
                    whiteSpace: "nowrap",
                    padding: "0 14px",
                  }}
                >
                  40 GB
                </div>
                {dropProgress > 0.65 ? (
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    ← 280 GB OF VRAM RECLAIMED PER 128K REQUEST →
                  </div>
                ) : null}
              </div>
            </div>
          </Card>

          {/* Accuracy Confirmation Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: 0.3 + accSpring * 0.7,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <CheckCircle2 size={30} color={TOKENS.colors.accentEmerald} />
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                All 64 Query heads stay intact — virtually zero drop in model accuracy.
              </span>
            </div>
            <span style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 38, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
              320 GB → 40 GB in one step!
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P17): Multi-Head Latent Attention (MLA) Bottleneck Pipeline (No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w17}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%", padding: "8px 0" }}>
          {/* Top Row with DeepSeek Brand Chip */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Pill tone="emerald" size="lg">
                MULTI-HEAD LATENT ATTENTION (MLA)
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Joint Low-Rank KV Compression
              </span>
            </div>
            <div style={{ opacity: mlaLit ? 1 : 0.4 }}>
              <BrandChip name="deepseek" label="Popularized by DeepSeek" size={26} tone="cyan" />
            </div>
          </div>

          {/* Center Pipeline SVG + Cards */}
          <Card tone="emerald" glow={latentLocked} padding={34} style={{ position: "relative" }}>
            <div style={{ display: "grid", gridTemplateColumns: "0.9fr 0.75fr 1.1fr 1.15fr", gap: 22, alignItems: "center" }}>
              {/* Stage 1: Wide Hidden State */}
              <div
                style={{
                  padding: "28px 22px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2px solid ${TOKENS.colors.accent}`,
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accent }}>
                  TOKEN HIDDEN STATE
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 48, fontWeight: 800, margin: "12px 0" }}>
                  hₜ
                </div>
                <div style={{ height: 22, borderRadius: 6, backgroundColor: TOKENS.colors.accent, opacity: 0.7 }} />
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                  Full high-dim vector
                </div>
              </div>

              {/* Stage 2: Down-Projection Funnel */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
                <Minimize2 size={32} color={TOKENS.colors.accentEmerald} />
                <div
                  style={{
                    padding: "12px 20px",
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TOKENS.colors.accentEmerald}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    transform: `scale(${interpolate(projProgress, [0, 1], [0.9, 1.05])})`,
                  }}
                >
                  W_DKV →
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
                  Compress K &amp; V jointly
                </span>
              </div>

              {/* Stage 3: Tiny Latent Cache Tray (ONLY THIS IS CACHED!) */}
              <div
                style={{
                  padding: "26px 24px",
                  borderRadius: 20,
                  backgroundColor: "rgba(52, 211, 153, 0.16)",
                  border: `3px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: latentLocked ? `0 0 36px ${TONE_STYLES.emerald.glow}` : "none",
                  textAlign: "center",
                }}
              >
                <Pill tone="emerald" size="sm">
                  CACHE ONLY THIS IN VRAM
                </Pill>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 52, fontWeight: 800, color: TOKENS.colors.accentEmerald, margin: "12px 0" }}>
                  c_KV
                </div>
                <div style={{ display: "flex", gap: 6, justifyContent: "center", marginBottom: 10 }}>
                  {["c₁", "c₂", "…", "cₜ"].map((c) => (
                    <span
                      key={c}
                      style={{
                        padding: "6px 12px",
                        borderRadius: 8,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                  Tiny shared low-rank latent code
                </div>
              </div>

              {/* Stage 4: On-the-fly Up-Projection Reconstruction */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16, opacity: 0.35 + reconProgress * 0.65 }}>
                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accent }}>
                    W_UK · c_KV →
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800 }}>
                    Full K
                  </span>
                </div>

                <div
                  style={{
                    padding: "18px 20px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2px solid ${TOKENS.colors.accentWarm}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    W_UV · c_KV →
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800 }}>
                    Full V
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.accentEmerald }}>
                  <Sparkles size={16} />
                  Reconstructed on the fly during attention
                </div>
              </div>
            </div>
          </Card>

          {/* Bottom 3-Tier Cache Size Ladder */}
          <Card tone="neutral" padding={24} style={{ opacity: 0.4 + beyondFade * 0.6 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24, alignItems: "center" }}>
              {[
                { name: "MHA (Baseline)", width: "100%", label: "100% · 320 GB", tone: "rose" as const },
                { name: "GQA (8 KV Heads)", width: "28%", label: "12.5% · 40 GB (8× smaller)", tone: "amber" as const },
                { name: "MLA (Low-Rank Latent)", width: "10%", label: "Ultra-Compact Latent + Less HBM Read", tone: "emerald" as const },
              ].map((tier) => {
                const t = TONE_STYLES[tier.tone];
                return (
                  <div key={tier.name} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700 }}>
                      <span style={{ color: TOKENS.colors.textPrimary }}>{tier.name}</span>
                      <span style={{ color: t.main }}>{tier.label}</span>
                    </div>
                    <div style={{ width: "100%", height: 22, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                      <div style={{ width: tier.width, height: "100%", borderRadius: 999, backgroundColor: t.main }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </SceneBeat>
    </Stage>
  );
};
