import React from "react";
import { Building2, Clock, Code, GitPullRequest, TrendingUp, TriangleAlert, Users } from "lucide-react";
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
import { SvgLink } from "../../ui/diagrams";
import {
  AnimatedNumber,
  GaugeRing,
  MeterBar,
  Pill,
  SceneBeat,
  SectionTitle,
} from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const PanelHeader: React.FC<{
  icon: React.ReactNode;
  title: string;
  badge: string;
  tone: SemanticTone;
}> = ({ icon, title, badge, tone }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 26,
        paddingBottom: 16,
        borderBottom: `1px solid ${TOKENS.colors.border}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {icon}
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: t.main,
          }}
        >
          {title}
        </span>
      </div>
      <Pill tone={tone} size="sm">{badge}</Pill>
    </div>
  );
};

export const DataGapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip2, clip3] = clips;
  const beat2 = clipRange(clip2, chapter.startFrame, 0, chapter.durationInFrames);
  const beat3 = clipRange(clip3, chapter.startFrame, 0, chapter.durationInFrames);

  // Beat 2 cues (verified against P2 Whisper timings)
  const dxCue = cueFrame(clip2, "DX", 161, chapter.startFrame);
  const throughputCue = cueFrame(clip2, "throughput", 205, chapter.startFrame);
  const medianCue = cueFrame(clip2, "median", 301, chapter.startFrame);
  const doubledCue = cueFrame(clip2, "doubled", 348, chapter.startFrame);
  const waitedCue = cueFrame(clip2, "waited", 441, chapter.startFrame);
  const harvardCue = cueFrame(clip2, "Harvard", 536, chapter.startFrame);
  const fortyCue = cueFrame(clip2, "forty", 739, chapter.startFrame);
  const thirtyCue = cueFrame(clip2, "thirty", 776, chapter.startFrame);
  const timeCue = cueFrame(clip2, "time", 847, chapter.startFrame);
  const stretchedCue = cueFrame(clip2, "stretched", 887, chapter.startFrame);

  // Beat 3 cues (verified against P3 Whisper timings)
  const devCue = cueFrame(clip3, "developers", 201, chapter.startFrame);
  const leaderCue = cueFrame(clip3, "leaders", 233, chapter.startFrame);
  const sameCue = cueFrame(clip3, "same", 405, chapter.startFrame);
  const rankingCue = cueFrame(clip3, "ranking", 431, chapter.startFrame);
  const securityCue = cueFrame(clip3, "security", 488, chapter.startFrame);
  const integrationCue = cueFrame(clip3, "integration", 518, chapter.startFrame);
  const costCue = cueFrame(clip3, "cost", 544, chapter.startFrame);
  const trustingCue = cueFrame(clip3, "trusting", 571, chapter.startFrame);
  const fourCue = cueFrame(clip3, "four", 661, chapter.startFrame);
  const halfCue = cueFrame(clip3, "half", 814, chapter.startFrame);
  const manualCue = cueFrame(clip3, "manual", 918, chapter.startFrame);

  const window2 = sceneWindow(frame, beat2.start, beat2.end, {});
  const window3 = sceneWindow(frame, beat3.start, beat3.end, { keepAtEnd: true });

  // Beat 2 motion
  const dxEnterP = springAt(frame, fps, beat2.start + 12);
  const throughputP = progressBetween(frame, throughputCue, throughputCue + 46);
  const sizeP = progressBetween(frame, medianCue, doubledCue + 20);
  const sizeStampP = springAt(frame, fps, doubledCue);
  const waitP = springAt(frame, fps, waitedCue);
  const waitBarP = progressBetween(frame, waitedCue, waitedCue + 36);
  const glide2P = springAt(frame, fps, harvardCue, { damping: 20, stiffness: 120 });
  const harvardP = springAt(frame, fps, harvardCue + 12);
  const locBarP = progressBetween(frame, fortyCue, fortyCue + 34);
  const prsBarP = progressBetween(frame, thirtyCue, thirtyCue + 34);
  const mergeAlertP = springAt(frame, fps, timeCue);
  const mergeBarP = progressBetween(frame, timeCue, timeCue + 36);
  const mergePulse = frame >= stretchedCue;

  // Beat 3 motion
  const devP = springAt(frame, fps, devCue);
  const leaderP = springAt(frame, fps, leaderCue);
  const convergeP = springAt(frame, fps, sameCue);
  const arrowP = progressBetween(frame, sameCue, rankingCue + 10);
  const qodoGlideP = springAt(frame, fps, fourCue, { damping: 20, stiffness: 120 });
  const gaugeCardP = springAt(frame, fps, fourCue + 14);
  const gaugeRingP = progressBetween(frame, fourCue + 18, fourCue + 64);
  const halfBarP = springAt(frame, fps, halfCue);
  const manualTagP = springAt(frame, fps, manualCue);

  const lowerConstraints = [
    { rank: "#2", label: "Security", cue: securityCue },
    { rank: "#3", label: "Workflow Integration", cue: integrationCue },
    { rank: "#4", label: "Cost", cue: costCue },
    { rank: "#5", label: "Trusting AI", cue: trustingCue },
  ] as const;

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={doubledCue} volume={0.3} />
      <Sfx name="error-buzz" from={waitedCue} volume={0.28} />
      <Sfx name="slide" from={harvardCue} durationInFrames={28} volume={0.24} />
      <Sfx name="thud-low" from={stretchedCue} volume={0.32} />
      <Sfx name="pop-in" from={rankingCue} volume={0.3} />
      <Sfx name="data-blip" from={securityCue} volume={0.22} />
      <Sfx name="data-blip" from={integrationCue} volume={0.22} />
      <Sfx name="data-blip" from={costCue} volume={0.22} />
      <Sfx name="data-blip" from={trustingCue} volume={0.22} />
      <Sfx name="scale-down" from={fourCue} volume={0.28} />
      <Sfx name="thud-low" from={manualCue} volume={0.32} />

      {/* BEAT 2: Dual Independent Benchmarks (DX + Harvard/Jellyfish, symmetrical 820 + 60 + 820 = 1700px) */}
      <SceneBeat window={window2}>
        <div style={{ width: 1700, margin: "0 auto" }}>
          {/* Clean top study eyebrow (positioned cleanly below transient badge) */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              marginBottom: 24,
              opacity: dxEnterP,
            }}
          >
            <Pill tone="amber" size="md">
              {frame >= harvardCue
                ? "TWO INDEPENDENT STUDIES · IDENTICAL REVIEW SQUEEZE"
                : "INDUSTRY TELEMETRY · VELOCITY UP, REVIEW JAMMED"}
            </Pill>
          </div>

          <div style={{ position: "relative", width: 1700, height: 610 }}>
            {/* Left Card: DX 2026 (starts centered at left: 440, glides smoothly to left: 0) */}
            <div
              style={{
                position: "absolute",
                left: interpolate(glide2P, [0, 1], [440, 0]),
                top: 0,
                width: 820,
                height: 600,
                opacity: dxEnterP,
                transform: `translateY(${interpolate(dxEnterP, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${frame >= dxCue ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                  borderRadius: 26,
                  padding: "30px 34px",
                  boxShadow:
                    frame >= dxCue
                      ? `0 0 38px ${TONE_STYLES.emerald.glow}, 0 18px 40px rgba(0,0,0,0.32)`
                      : "0 18px 40px rgba(0,0,0,0.3)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <PanelHeader
                    icon={<TrendingUp size={26} color={TOKENS.colors.accentEmerald} />}
                    title="DX 2026 BENCHMARK"
                    badge="500+ ORGS"
                    tone="emerald"
                  />

                  <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                    <MeterBar
                      label="Weekly Engineering Throughput (YoY)"
                      percent={75.5 * throughputP}
                      tone="emerald"
                      valueLabel={frame >= throughputCue ? "+75.5%" : "—"}
                      height={28}
                    />

                    <div>
                      <MeterBar
                        label="Median Pull Request Size"
                        percent={96 * sizeP}
                        tone={frame >= doubledCue ? "amber" : "emerald"}
                        valueLabel={frame >= medianCue ? "+122%" : "—"}
                        height={28}
                      />
                      <div style={{ height: 42, marginTop: 12, display: "flex", alignItems: "center" }}>
                        {sizeStampP > 0.01 ? (
                          <div style={{ opacity: sizeStampP, transform: `scale(${interpolate(sizeStampP, [0, 1], [0.88, 1])})` }}>
                            <Pill tone="amber" size="md">More than doubled in 1 year</Pill>
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Opposing Rose Wait Bar */}
                <div style={{ minHeight: 158 }}>
                  {waitP > 0.01 ? (
                    <div
                      style={{
                        opacity: waitP,
                        transform: `translateY(${interpolate(waitP, [0, 1], [20, 0])}px)`,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `2px solid ${TONE_STYLES.rose.main}`,
                        borderRadius: 20,
                        padding: "20px 24px",
                        boxShadow: `0 0 32px ${TONE_STYLES.rose.glow}`,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                          <Clock size={26} /> +105% First-Review Wait
                        </span>
                        <Pill tone="rose" size="sm">2x+ LONGER</Pill>
                      </div>
                      <div style={{ height: 14, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: 10 }}>
                        <div style={{ width: `${100 * waitBarP}%`, height: "100%", borderRadius: 999, backgroundColor: TOKENS.colors.accentRose }} />
                      </div>
                      <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                        Heaviest AI-authored repos (80%+ AI code vs. 20–40%)
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>
            </div>

            {/* Right Card: Harvard / Jellyfish (flush matching height 600, 60px gap at left: 880) */}
            {harvardP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 880,
                  top: 0,
                  width: 820,
                  height: 600,
                  opacity: harvardP,
                  transform: `translateX(${interpolate(harvardP, [0, 1], [36, 0])}px)`,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.amber.border}`,
                    borderRadius: 26,
                    padding: "30px 34px",
                    boxShadow: "0 18px 40px rgba(0,0,0,0.32)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <PanelHeader
                      icon={<Building2 size={26} color={TOKENS.colors.accentWarm} />}
                      title="HARVARD / JELLYFISH STUDY"
                      badge="655 FIRMS"
                      tone="amber"
                    />

                    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                          <Code size={20} color={TOKENS.colors.accentEmerald} />
                          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted, letterSpacing: "0.06em" }}>
                            CODING AGENT ADOPTION IMPACT
                          </span>
                        </div>
                        <MeterBar
                          label="Lines of Code Written"
                          percent={64 * locBarP}
                          tone="emerald"
                          valueLabel={frame >= fortyCue ? "+44%" : "—"}
                          height={28}
                        />
                      </div>

                      <div>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
                          <GitPullRequest size={20} color={TOKENS.colors.accentWarm} />
                          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted, letterSpacing: "0.06em" }}>
                            VOLUME ENTERING REVIEW QUEUE
                          </span>
                        </div>
                        <MeterBar
                          label="Pull Requests Opened"
                          percent={54 * prsBarP}
                          tone="amber"
                          valueLabel={frame >= thirtyCue ? "+35.7%" : "—"}
                          height={28}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Opposing Rose Time-to-Merge Callout (mounts cleanly on "time", pulses on "stretched") */}
                  <div style={{ minHeight: 158 }}>
                    {mergeAlertP > 0.01 ? (
                      <div
                        style={{
                          opacity: mergeAlertP,
                          transform: `translateY(${interpolate(mergeAlertP, [0, 1], [20, 0])}px)`,
                          backgroundColor: TONE_STYLES.rose.bg,
                          border: `2px solid ${TONE_STYLES.rose.main}`,
                          borderRadius: 20,
                          padding: "20px 24px",
                          boxShadow: mergePulse
                            ? `0 0 42px ${TONE_STYLES.rose.glow}`
                            : `0 0 20px ${TONE_STYLES.rose.glow}`,
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                            <Clock size={26} /> +56.1% Time to Merge
                          </span>
                          <Pill tone="rose" size="sm">+1.99 DAYS</Pill>
                        </div>
                        <div style={{ height: 14, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: 10 }}>
                          <div style={{ width: `${92 * mergeBarP}%`, height: "100%", borderRadius: 999, backgroundColor: TOKENS.colors.accentRose }} />
                        </div>
                        <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                          Nearly two extra days from submission to merge
                        </div>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3: Qodo Industry Consensus + 3.7% GaugeRing + 50%+ Manual Effort */}
      <SceneBeat window={window3}>
        <div
          style={{
            width: 1620,
            margin: "0 auto",
            transform: `translateY(${interpolate(halfBarP, [0, 1], [64, 0])}px)`,
          }}
        >
          <div style={slideUpStyle(frame, fps, beat3.start + 6, 16)}>
            <SectionTitle title="The #1 Delivery Constraint" tone="cyan" align="center" style={{ marginBottom: 24 }} />
          </div>

          <div style={{ position: "relative", width: 1620, height: 430 }}>
            {/* Qodo Consensus Card (1020px wide, starts centered at 300, glides smoothly to 0) */}
            <div
              style={{
                position: "absolute",
                left: interpolate(qodoGlideP, [0, 1], [300, 0]),
                top: 0,
                width: 1020,
                height: 430,
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 26,
                  padding: "26px 32px",
                  boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, letterSpacing: "0.08em", color: TOKENS.colors.textSecondary }}>
                    QODO 2026 · STATE OF AI CODE QUALITY
                  </span>
                  <Pill tone="cyan" size="sm">RARE INDUSTRY CONSENSUS</Pill>
                </div>

                {/* Convergence SVG + Dual Group Row */}
                <div style={{ position: "relative", height: 210 }}>
                  {/* Connecting arrows from Developers (left) and Leaders (right) into #1 Center Hub */}
                  <svg
                    width={956}
                    height={210}
                    viewBox="0 0 956 210"
                    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
                  >
                    <SvgLink x1={210} y1={105} x2={316} y2={105} progress={arrowP} tone="cyan" strokeWidth={3.5} arrow />
                    <SvgLink x1={746} y1={105} x2={640} y2={105} progress={arrowP} tone="cyan" strokeWidth={3.5} arrow />
                  </svg>

                  {/* Developers Left */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 32,
                      width: 204,
                      textAlign: "center",
                      opacity: devP,
                      transform: `translateY(${interpolate(devP, [0, 1], [16, 0])}px)`,
                      padding: "18px 14px",
                      borderRadius: 20,
                      backgroundColor: "rgba(56, 189, 248, 0.08)",
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                      <Users size={22} color={TOKENS.colors.accent} />
                    </div>
                    <AnimatedNumber
                      from={0}
                      to={26}
                      suffix="%"
                      progress={progressBetween(frame, devCue, sameCue)}
                      tone="cyan"
                      size={52}
                    />
                    <div style={{ fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      Developers
                    </div>
                  </div>

                  {/* #1 Center Hub */}
                  <div
                    style={{
                      position: "absolute",
                      left: 326,
                      top: 30,
                      width: 304,
                      height: 150,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      borderRadius: 22,
                      backgroundColor: frame >= sameCue ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.03)",
                      border: `2px solid ${frame >= sameCue ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
                      boxShadow: frame >= sameCue ? `0 0 36px ${TONE_STYLES.cyan.glow}` : "none",
                      textAlign: "center",
                      padding: "16px 20px",
                    }}
                  >
                    {convergeP > 0.01 ? (
                      <div style={{ opacity: convergeP, transform: `scale(${interpolate(convergeP, [0, 1], [0.85, 1])})` }}>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accent, letterSpacing: "0.08em", marginBottom: 4 }}>
                          PRIMARY BOTTLENECK
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, lineHeight: 1.15, color: TOKENS.colors.textPrimary }}>
                          #1 Review &amp;
                          <br />
                          Validation
                        </div>
                      </div>
                    ) : (
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                        PRIMARY CONSTRAINT?
                      </div>
                    )}
                  </div>

                  {/* Leaders Right */}
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 32,
                      width: 204,
                      textAlign: "center",
                      opacity: leaderP,
                      transform: `translateY(${interpolate(leaderP, [0, 1], [16, 0])}px)`,
                      padding: "18px 14px",
                      borderRadius: 20,
                      backgroundColor: "rgba(56, 189, 248, 0.08)",
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}>
                      <Building2 size={22} color={TOKENS.colors.accent} />
                    </div>
                    <AnimatedNumber
                      from={0}
                      to={26}
                      suffix="%"
                      progress={progressBetween(frame, leaderCue, sameCue)}
                      tone="cyan"
                      size={52}
                    />
                    <div style={{ fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      Leaders
                    </div>
                  </div>
                </div>

                {/* Ranked-below constraint chips in EXACT spoken order */}
                <div style={{ display: "flex", gap: 12, justifyContent: "center", alignItems: "center", minHeight: 52 }}>
                  {frame >= rankingCue ? (
                    <span
                      style={{
                        opacity: fadeIn(frame, rankingCue, 12),
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                        marginRight: 4,
                      }}
                    >
                      AHEAD OF:
                    </span>
                  ) : null}
                  {lowerConstraints.map((item) => {
                    const chipP = springAt(frame, fps, item.cue);
                    return (
                      <span
                        key={item.label}
                        style={{
                          opacity: chipP,
                          transform: `translateY(${interpolate(chipP, [0, 1], [12, 0])}px)`,
                          padding: "10px 18px",
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.04)",
                          border: `1.5px solid ${TOKENS.colors.border}`,
                          color: TOKENS.colors.textSecondary,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                        }}
                      >
                        <span style={{ color: TOKENS.colors.textMuted, marginRight: 6 }}>{item.rank}</span>
                        {item.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Card: 3.7% GaugeRing (flush height 430, 60px gap at left: 1080) */}
            {gaugeCardP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 1080,
                  top: 0,
                  width: 540,
                  height: 430,
                  opacity: gaugeCardP,
                  transform: `translateX(${interpolate(gaugeCardP, [0, 1], [34, 0])}px)`,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.rose.main}`,
                    borderRadius: 26,
                    padding: "28px 30px",
                    boxShadow: `0 0 38px ${TONE_STYLES.rose.glow}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 18,
                    textAlign: "center",
                  }}
                >
                  <Pill tone="rose" size="sm">CONFIDENCE COLLAPSE</Pill>
                  <GaugeRing
                    percent={3.7}
                    progress={gaugeRingP}
                    tone="rose"
                    size={200}
                    strokeWidth={16}
                    valueLabel="3.7%"
                  />
                  <div style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textSecondary, lineHeight: 1.35, maxWidth: 420 }}>
                    of leaders believe current processes can keep pace as autonomous agents scale
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Bottom Tension Bar: 50%+ Unscalable Manual Effort (reveals on "half", tag on "manual") */}
          <div style={{ minHeight: 112, marginTop: 26 }}>
            {halfBarP > 0.01 ? (
              <div
                style={{
                  opacity: halfBarP,
                  transform: `translateY(${interpolate(halfBarP, [0, 1], [20, 0])}px)`,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.main}`,
                  borderRadius: 22,
                  padding: "22px 32px",
                  boxShadow: `0 0 30px ${TONE_STYLES.amber.glow}`,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  <TriangleAlert size={34} color={TOKENS.colors.accentWarm} />
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                      50%+ Protecting Quality Through Manual Effort
                    </div>
                    <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 2 }}>
                      Over half of surveyed orgs rely on exhausting manual review heroics
                    </div>
                  </div>
                </div>
                {manualTagP > 0.01 ? (
                  <span
                    style={{
                      opacity: manualTagP,
                      transform: `scale(${interpolate(manualTagP, [0, 1], [0.85, 1])})`,
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 38,
                      fontWeight: 700,
                      color: TOKENS.colors.accentRose,
                      whiteSpace: "nowrap",
                    }}
                  >
                    cannot stretch further
                  </span>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
