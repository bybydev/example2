import React from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  Brain,
  CircleCheck,
  Compass,
  Layers,
  Ruler,
  ShieldCheck,
  TriangleAlert,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const MetricCard: React.FC<{
  num: string;
  title: string;
  sub: string;
  tone: SemanticTone;
  p: number;
  children?: React.ReactNode;
}> = ({ num, title, sub, tone, p, children }) => {
  const t = TONE_STYLES[tone];
  if (p < 0.02) {
    return (
      <div
        style={{
          height: 272,
          borderRadius: 24,
          border: "2px dashed rgba(255,255,255,0.12)",
          backgroundColor: "rgba(255,255,255,0.015)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 54,
          fontWeight: 800,
          color: "rgba(255,255,255,0.1)",
        }}
      >
        0{num}
      </div>
    );
  }
  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px)`,
        height: 272,
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `2px solid ${t.border}`,
        boxShadow: p > 0.5 ? `0 0 30px ${t.glow}` : "none",
        padding: "22px 26px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, letterSpacing: "0.08em", color: t.main }}>
          METRIC 0{num}
        </div>
        <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 6, lineHeight: 1.15 }}>
          {title}
        </div>
        <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>{sub}</div>
      </div>
      <div>{children}</div>
    </div>
  );
};

export const MeasuringChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip14, clip15, clip16] = clips;
  const beat14 = clipRange(clip14, chapter.startFrame, 0, chapter.durationInFrames);
  const beat15 = clipRange(clip15, chapter.startFrame, 0, chapter.durationInFrames);
  const beat16 = clipRange(clip16, chapter.startFrame, 0, chapter.durationInFrames);

  // Beat 14 cues
  const fortyCue = cueFrame(clip14, "forty", 163, chapter.startFrame);
  const yetCue = cueFrame(clip14, "yet", 299, chapter.startFrame);
  const countingCue = cueFrame(clip14, "Counting", 470, chapter.startFrame);
  const uninspectedCue = cueFrame(clip14, "uninspected", 713, chapter.startFrame);
  const speedCue = cueFrame(clip14, "speed", 802, chapter.startFrame);

  // Beat 15 cues
  const segmentCue = cueFrame(clip15, "segment", 53, chapter.startFrame);
  const unassistedCue = cueFrame(clip15, "unassisted", 136, chapter.startFrame);
  const assistedCue = cueFrame(clip15, "assisted", 186, chapter.startFrame);
  const agenticCue = cueFrame(clip15, "agentic", 229, chapter.startFrame);
  const togetherCue = cueFrame(clip15, "together", 322, chapter.startFrame);
  const firstCue = cueFrame(clip15, "First", 346, chapter.startFrame);
  const separatelyCue = cueFrame(clip15, "separately", 415, chapter.startFrame);
  const secondCue = cueFrame(clip15, "Second", 557, chapter.startFrame);
  const thirdCue = cueFrame(clip15, "Third", 706, chapter.startFrame);
  const finallyCue = cueFrame(clip15, "Finally", 819, chapter.startFrame);
  const escapedCue = cueFrame(clip15, "escaped", 883, chapter.startFrame);

  // Beat 16 cues
  const formattingCue = cueFrame(clip16, "formatting", 233, chapter.startFrame);
  const boilerplateCue = cueFrame(clip16, "boilerplate", 259, chapter.startFrame);
  const syntaxCue = cueFrame(clip16, "syntax", 292, chapter.startFrame);
  const cheaplyCue = cueFrame(clip16, "cheaply", 369, chapter.startFrame);
  const jobCue = cueFrame(clip16, "job", 524, chapter.startFrame);
  const sharedCue = cueFrame(clip16, "shared", 569, chapter.startFrame);
  const maintainCue = cueFrame(clip16, "maintainability", 644, chapter.startFrame);
  const questionCue = cueFrame(clip16, "question", 697, chapter.startFrame);

  const window14 = sceneWindow(frame, beat14.start, beat14.end, {});
  const window15 = sceneWindow(frame, beat15.start, beat15.end, {});
  const window16 = sceneWindow(frame, beat16.start, beat16.end, { keepAtEnd: true });

  // Beat 14 motion
  const stat1P = springAt(frame, fps, fortyCue);
  const stat2P = springAt(frame, fps, yetCue);
  const conveyorP = springAt(frame, fps, countingCue);
  const wasteBannerP = springAt(frame, fps, uninspectedCue);
  const beltShift = frame >= countingCue ? ((frame - countingCue) * 3) % 44 : 0;

  // Beat 15 motion
  const streamItems = [
    { label: "Unassisted Human", tone: "emerald" as const, cue: unassistedCue },
    { label: "AI-Assisted", tone: "cyan" as const, cue: assistedCue },
    { label: "Agentic AI", tone: "rose" as const, cue: agenticCue },
  ];
  const card1P = springAt(frame, fps, firstCue);
  const card2P = springAt(frame, fps, secondCue);
  const card3P = springAt(frame, fps, thirdCue);
  const card4P = springAt(frame, fps, finallyCue);

  // Beat 16 motion (compact card stays centered during 0..jobCue, glides left only when Human Mandate enters!)
  const automated = frame >= cheaplyCue;
  const glide16P = springAt(frame, fps, jobCue, { damping: 20, stiffness: 120 });
  const mandateP = springAt(frame, fps, jobCue + 10);
  const questionP = springAt(frame, fps, questionCue);

  const oldTasks = [
    { label: "Formatting & style", cue: formattingCue },
    { label: "Boilerplate scaffolding", cue: boilerplateCue },
    { label: "Routine syntax slips", cue: syntaxCue },
  ] as const;

  const humanPillars = [
    {
      icon: <Brain size={26} color={TOKENS.colors.accentEmerald} />,
      title: "Shared Mental Model",
      desc: "Keep architectural context alive across the team",
      cue: sharedCue,
    },
    {
      icon: <Layers size={26} color={TOKENS.colors.accentEmerald} />,
      title: "Long-Term Maintainability",
      desc: "Guard boundaries, invariants, and code evolution",
      cue: maintainCue,
    },
    {
      icon: <Compass size={26} color={TOKENS.colors.accentEmerald} />,
      title: "System Judgment",
      desc: "Decide whether the change actually fits the product",
      cue: questionCue - 18,
    },
  ] as const;

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={fortyCue} volume={0.28} />
      <Sfx name="pop-in" from={yetCue} volume={0.26} />
      <Sfx name="data-blip" from={countingCue} volume={0.28} />
      <Sfx name="thud-low" from={speedCue} volume={0.32} />

      <Sfx name="toggle-on" from={segmentCue} volume={0.28} />
      <Sfx name="pop-in" from={firstCue} volume={0.28} />
      <Sfx name="pop-in" from={secondCue} volume={0.28} />
      <Sfx name="pop-in" from={thirdCue} volume={0.28} />
      <Sfx name="pop-in" from={finallyCue} volume={0.28} />

      <Sfx name="slide" from={cheaplyCue} durationInFrames={24} volume={0.24} />
      <Sfx name="slide" from={jobCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={sharedCue} volume={0.26} />
      <Sfx name="pop-in" from={maintainCue} volume={0.24} />
      <Sfx name="chime-positive" from={questionCue} durationInFrames={36} volume={0.26} />

      {/* BEAT 14: Stop Celebrating Inventory at the Gate (Conveyor Belt -> Human QC Gate) */}
      <SceneBeat window={window14}>
        <div
          style={{
            width: 1580,
            margin: "0 auto",
            transform: `translateY(${interpolate(stat1P, [0, 1], [236, 180]) - interpolate(conveyorP, [0, 1], [0, 180])}px)`,
          }}
        >
          <div style={slideUpStyle(frame, fps, beat14.start + 6, 16)}>
            <SectionTitle title="Measure Flow, Not Unreviewed Inventory" tone="amber" align="center" style={{ marginBottom: 24 }} />
          </div>

          {/* Row 1: Measurement Gap Stat Cards (210px fixed slot) */}
          <div style={{ height: 210, position: "relative" }}>
            {frame < fortyCue ? (
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 10 }}>
                <div style={slideUpStyle(frame, fps, beat14.start + 14, 18)}>
                  <div
                    style={{
                      padding: "24px 38px",
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 34,
                      fontWeight: 800,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Fixes fail if you keep celebrating the wrong numbers
                  </div>
                </div>
              </div>
            ) : (
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
                <div
                  style={{
                    height: 204,
                    opacity: stat1P,
                    transform: `translateY(${interpolate(stat1P, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.amber.border}`,
                    borderRadius: 24,
                    padding: "24px 30px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                    <AnimatedNumber
                      from={0}
                      to={44.7}
                      decimals={1}
                      suffix="%"
                      progress={progressBetween(frame, fortyCue, fortyCue + 40)}
                      tone="amber"
                      size={58}
                    />
                    <Pill tone="amber" size="sm">LINEARB 2026</Pill>
                  </div>
                  <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                    of organizations do not formally measure AI delivery impact
                  </div>
                </div>

                <div
                  style={{
                    height: 204,
                    opacity: stat2P,
                    transform: `translateY(${interpolate(stat2P, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${frame >= yetCue ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
                    boxShadow: frame >= yetCue ? `0 0 32px ${TONE_STYLES.rose.glow}` : "none",
                    borderRadius: 24,
                    padding: "24px 30px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                    <AnimatedNumber
                      from={0}
                      to={76.1}
                      decimals={1}
                      suffix="%"
                      progress={progressBetween(frame, yetCue, yetCue + 40)}
                      tone="rose"
                      size={58}
                    />
                    <Pill tone="rose" size="sm">ADOPTION SIGNALS ONLY</Pill>
                  </div>
                  <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                    of engineering leaders still report productivity gains
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Row 2: Bespoke Conveyor Belt -> Human QC Gate Pileup Diagram (height: 360px) */}
          <div style={{ height: 360, marginTop: 22 }}>
            {conveyorP > 0.01 ? (
              <div
                style={{
                  height: "100%",
                  opacity: conveyorP,
                  transform: `translateY(${interpolate(conveyorP, [0, 1], [24, 0])}px)`,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${frame >= speedCue ? TONE_STYLES.amber.main : TOKENS.colors.border}`,
                  borderRadius: 26,
                  padding: "22px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {/* Header bar with vanity pills on left, clean non-overlapping Waste Stamp on right */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", minHeight: 54 }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    {["Lines Generated ↑", "Completions Accepted ↑"].map((label, idx) => {
                      const p = springAt(frame, fps, countingCue + idx * 14);
                      return (
                        <span
                          key={label}
                          style={{
                            opacity: p,
                            padding: "8px 16px",
                            borderRadius: 999,
                            backgroundColor: "rgba(56, 189, 248, 0.1)",
                            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 17,
                            fontWeight: 700,
                            color: TOKENS.colors.accent,
                          }}
                        >
                          {label}
                        </span>
                      );
                    })}
                  </div>

                  {wasteBannerP > 0.01 ? (
                    <div
                      style={{
                        opacity: wasteBannerP,
                        transform: `scale(${interpolate(wasteBannerP, [0, 1], [1.14, 1])})`,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "10px 22px",
                        borderRadius: 14,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `2px solid ${TOKENS.colors.accentWarm}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      <TriangleAlert size={20} /> UNINSPECTED WIP = INVENTORY WASTE, NOT SPEED
                    </div>
                  ) : null}
                </div>

                {/* Conveyor Belt & Stacked Crate Pile SVG */}
                <svg width={1524} height={240} viewBox="0 0 1524 240" style={{ display: "block" }}>
                  {/* Conveyor Belt Base */}
                  <rect x={20} y={182} width={1180} height={36} rx={18} fill={TOKENS.colors.surfaceMuted} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                  {/* Moving conveyor rollers */}
                  {Array.from({ length: 26 }).map((_, i) => {
                    const cx = 46 + ((i * 44 + beltShift) % 1132);
                    return <circle key={i} cx={cx} cy={200} r={5} fill="rgba(168,184,206,0.35)" />;
                  })}

                  {/* Incoming fast crate on left */}
                  <g transform={`translate(${80 + ((Math.max(0, frame - countingCue) * 4) % 340)}, 122)`}>
                    <rect x={0} y={0} width={96} height={54} rx={10} fill={TONE_STYLES.cyan.bg} stroke={TOKENS.colors.accent} strokeWidth={2} />
                    <text x={48} y={33} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                      NEW PR
                    </text>
                  </g>

                  {/* Jammed 2-tier pileup of uninspected WIP crates behind the Human QC Gate */}
                  {[
                    { x: 1086, y: 122, label: "WIP #1" },
                    { x: 980, y: 122, label: "WIP #2" },
                    { x: 874, y: 122, label: "WIP #3" },
                    { x: 768, y: 122, label: "WIP #4" },
                    { x: 1086, y: 60, label: "WIP #5" },
                    { x: 980, y: 60, label: "WIP #6" },
                    { x: 874, y: 60, label: "WIP #7" },
                  ].map((crate, idx) => {
                    const p = springAt(frame, fps, countingCue + 24 + idx * 14);
                    const hot = frame >= uninspectedCue;
                    return p > 0.01 ? (
                      <g key={crate.label} opacity={p} transform={`translate(${crate.x}, ${crate.y - interpolate(p, [0, 1], [16, 0])})`}>
                        <rect
                          x={0}
                          y={0}
                          width={96}
                          height={54}
                          rx={10}
                          fill={hot ? TONE_STYLES.amber.bg : "rgba(168,184,206,0.12)"}
                          stroke={hot ? TOKENS.colors.accentWarm : TOKENS.colors.borderStrong}
                          strokeWidth={2}
                        />
                        <text
                          x={48}
                          y={33}
                          textAnchor="middle"
                          fill={hot ? TOKENS.colors.accentWarm : TOKENS.colors.textSecondary}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={15}
                          fontWeight={800}
                        >
                          {crate.label}
                        </text>
                      </g>
                    ) : null;
                  })}

                  {/* Glowing Amber Human QC Gate Barrier on Right */}
                  <rect x={1216} y={24} width={288} height={194} rx={20} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2.5} />
                  <text x={1360} y={100} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                    HUMAN QC GATE
                  </text>
                  <text x={1360} y={134} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize={19} fontWeight={600}>
                    Fixed review capacity
                  </text>
                  <text x={1360} y={170} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                    QUEUE OVERFLOWING
                  </text>
                </svg>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 15: 4 Segmented Metrics Dashboard (rich data widgets in ALL 4 cards!) */}
      <SceneBeat window={window15}>
        <div style={{ width: 1600, margin: "0 auto" }}>
          {/* Top 3-Stream PR Segmentation Filter Bar */}
          <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 24, height: 82 }}>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, letterSpacing: "0.06em", color: TOKENS.colors.accent, whiteSpace: "nowrap" }}>
              SEGMENT EVERY PR:
            </span>
            <div style={{ display: "flex", gap: 14, flex: 1 }}>
              {streamItems.map((item) => {
                const p = springAt(frame, fps, item.cue);
                const t = TONE_STYLES[item.tone];
                return (
                  <div
                    key={item.label}
                    style={{
                      flex: 1,
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
                      textAlign: "center",
                      padding: "14px 12px",
                      borderRadius: 16,
                      backgroundColor: t.bg,
                      border: `2px solid ${t.border}`,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 800,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {item.label}
                  </div>
                );
              })}
            </div>
            <span
              style={{
                opacity: fadeIn(frame, togetherCue, 14),
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 34,
                color: TOKENS.colors.accent,
                whiteSpace: "nowrap",
              }}
            >
              4 signals together
            </span>
          </div>

          {/* Fixed 2x2 Grid with rich mini-visuals in every single card */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "272px 272px", gap: 24 }}>
            {/* Metric 1 */}
            <MetricCard
              num="1"
              title="Time to First Human Review"
              sub="Exclude bot replies so 12s bots never mask slow human queues"
              tone="cyan"
              p={card1P}
            >
              <div
                style={{
                  opacity: fadeIn(frame, separatelyCue, 14),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "12px 16px",
                  borderRadius: 14,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${TOKENS.colors.border}`,
                }}
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted, textDecoration: "line-through" }}>
                  <Bot size={18} /> Bot: 12s
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentRose }}>≠</span>
                <Pill tone="rose" size="sm">Human Pickup: 17.6h</Pill>
              </div>
            </MetricCard>

            {/* Metric 2 */}
            <MetricCard
              num="2"
              title="30-Day Acceptance Rate"
              sub="Pair with adoption to spot code abandoned in review"
              tone="amber"
              p={card2P}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <MeterBar label="Human" percent={84.4 * progressBetween(frame, secondCue, secondCue + 36)} tone="emerald" valueLabel="84.4%" height={16} />
                <MeterBar label="Agentic" percent={32.7 * progressBetween(frame, secondCue, secondCue + 36)} tone="amber" valueLabel="32.7%" height={16} />
              </div>
            </MetricCard>

            {/* Metric 3: Mini 400-LOC Ceiling Gauge */}
            <MetricCard
              num="3"
              title="Median Pull Request Size"
              sub="Watch diff size directly against the 400-line ceiling"
              tone="emerald"
              p={card3P}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: TOKENS.colors.accentEmerald }}>
                    <Ruler size={17} /> Safe Band: 200–400 LOC
                  </span>
                  <span style={{ color: TOKENS.colors.accentRose }}>P75: 408 LOC</span>
                </div>
                <div style={{ position: "relative", height: 22, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${68 * progressBetween(frame, thirdCue, thirdCue + 34)}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${TOKENS.colors.accentEmerald} 0%, ${TOKENS.colors.accentEmerald} 75%, ${TOKENS.colors.accentRose} 100%)`,
                    }}
                  />
                  <div style={{ position: "absolute", left: "62%", top: 0, bottom: 0, width: 3, backgroundColor: TOKENS.colors.accentWarm }} />
                </div>
              </div>
            </MetricCard>

            {/* Metric 4: Rework & Escaped Defects by Risk Tier */}
            <MetricCard
              num="4"
              title="Rework & Escaped Defects"
              sub="Track by risk tier to catch automated lanes leaking bugs"
              tone="rose"
              p={card4P}
            >
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
                {[
                  { tier: "Tier 0 Auto", val: "0.2%", tone: "emerald" as const },
                  { tier: "Tier 1 Std", val: "0.8%", tone: "cyan" as const },
                  { tier: "Leak Alert", val: frame >= escapedCue ? "FLAG!" : "0.0%", tone: frame >= escapedCue ? ("rose" as const) : ("neutral" as const) },
                ].map((chip) => {
                  const t = TONE_STYLES[chip.tone];
                  return (
                    <div
                      key={chip.tier}
                      style={{
                        padding: "10px 12px",
                        borderRadius: 12,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 800,
                      }}
                    >
                      <span style={{ color: TOKENS.colors.textSecondary }}>{chip.tier}</span>
                      <span style={{ color: t.main, display: "inline-flex", alignItems: "center", gap: 4 }}>
                        <Activity size={14} /> {chip.val}
                      </span>
                    </div>
                  );
                })}
              </div>
            </MetricCard>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 16: The Real Job of Human Review (Compact Auto Left 560px -> Hero Human Mandate Right 920px!) */}
      <SceneBeat window={window16}>
        <div
          style={{
            width: 1580,
            margin: "0 auto",
            transform: `translateY(${interpolate(questionP, [0, 1], [68, 0])}px)`,
          }}
        >
          <div style={slideUpStyle(frame, fps, beat16.start + 6, 16)}>
            <SectionTitle title="The Real Job of Human Review" tone="emerald" align="center" style={{ marginBottom: 24 }} />
          </div>

          <div style={{ position: "relative", width: 1580, height: 420 }}>
            {/* Compact Old Role -> Automated Pre-Review Box (580px wide, centered until "job", glides smoothly left!) */}
            <div
              style={{
                position: "absolute",
                left: interpolate(glide16P, [0, 1], [500, 0]),
                top: 10,
                width: 580,
                height: 390,
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${automated ? TONE_STYLES.cyan.main : TONE_STYLES.rose.border}`,
                  borderRadius: 24,
                  padding: "26px 28px",
                  boxShadow: automated ? `0 0 30px ${TONE_STYLES.cyan.glow}` : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
                    <Bot size={24} color={automated ? TOKENS.colors.accent : TOKENS.colors.accentRose} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: automated ? TOKENS.colors.accent : TOKENS.colors.accentRose,
                      }}
                    >
                      {automated ? "AUTOMATED PRE-REVIEW" : "OLD ROLE · SPELLCHECKER"}
                    </span>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    {oldTasks.map((task) => {
                      const p = automated ? 1 : springAt(frame, fps, task.cue);
                      return (
                        <div
                          key={task.label}
                          style={{
                            opacity: p,
                            transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "12px 16px",
                            borderRadius: 14,
                            backgroundColor: automated ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.03)",
                            border: `1.5px solid ${automated ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                            fontSize: 24,
                            fontWeight: 600,
                            color: automated ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                          }}
                        >
                          <CircleCheck size={22} color={automated ? TOKENS.colors.accent : TOKENS.colors.textMuted} />
                          <span
                            style={{
                              textDecoration: automated ? "none" : "line-through",
                              textDecorationColor: TOKENS.colors.accentRose,
                              textDecorationThickness: 2.5,
                            }}
                          >
                            {task.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={{ fontSize: 19, color: automated ? TOKENS.colors.accent : TOKENS.colors.textMuted }}>
                  {automated
                    ? "Handled cheaply and consistently by machines."
                    : "Decades of peer review spent on mechanical checks."}
                </div>
              </div>
            </div>

            {/* Center Shift Arrow (x: 580..670) */}
            {mandateP > 0.05 ? (
              <div
                style={{
                  position: "absolute",
                  left: 580,
                  top: 10,
                  width: 90,
                  height: 390,
                  opacity: mandateP,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowRight size={42} color={TOKENS.colors.accentEmerald} />
              </div>
            ) : null}

            {/* Hero Right Column: Human Review's Core Mandate (910px wide, prominently larger than Automated box!) */}
            {mandateP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 670,
                  top: 10,
                  width: 910,
                  height: 390,
                  opacity: mandateP,
                  transform: `translateX(${interpolate(mandateP, [0, 1], [32, 0])}px)`,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.emerald.main}`,
                  borderRadius: 24,
                  padding: "26px 30px",
                  boxShadow: `0 0 38px ${TONE_STYLES.emerald.glow}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, letterSpacing: "0.06em", color: TOKENS.colors.accentEmerald }}>
                    <ShieldCheck size={24} /> HUMAN REVIEW&apos;S CORE MANDATE
                  </span>
                  <Pill tone="emerald" size="sm">SCARCE BANDWIDTH</Pill>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                  {humanPillars.map((pillar) => {
                    const p = springAt(frame, fps, pillar.cue);
                    return (
                      <div
                        key={pillar.title}
                        style={{
                          height: 86,
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                          padding: "14px 22px",
                          borderRadius: 16,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                          display: "flex",
                          alignItems: "center",
                          gap: 18,
                        }}
                      >
                        <div style={{ flexShrink: 0 }}>{pillar.icon}</div>
                        <div>
                          <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 27, fontWeight: 800, color: TOKENS.colors.textPrimary, lineHeight: 1.15 }}>
                            {pillar.title}
                          </div>
                          <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 2 }}>{pillar.desc}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          {/* Bottom Editorial Hero Question Callout */}
          <div style={{ minHeight: 126, marginTop: 18, display: "flex", justifyContent: "center", alignItems: "center" }}>
            {questionP > 0.01 ? (
              <div
                style={{
                  opacity: questionP,
                  transform: `scale(${interpolate(questionP, [0, 1], [0.92, 1])})`,
                  padding: "22px 42px",
                  borderRadius: 22,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.main}`,
                  boxShadow: `0 0 40px ${TONE_STYLES.emerald.glow}`,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                &ldquo;Is this actually the right change for our system?&rdquo;
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
