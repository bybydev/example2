import React from "react";
import { Bot, GitPullRequest, TrendingDown, TriangleAlert, User, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const FUNNEL_PACKETS = [
  { lane: -145, speed: 0.018, phase: 0.05, label: "PR #811" },
  { lane: -102, speed: 0.022, phase: 0.28, label: "PR #814" },
  { lane: -58, speed: 0.019, phase: 0.52, label: "PR #819" },
  { lane: -14, speed: 0.024, phase: 0.14, label: "PR #822" },
  { lane: 28, speed: 0.02, phase: 0.72, label: "PR #825" },
  { lane: 72, speed: 0.023, phase: 0.39, label: "PR #829" },
  { lane: 116, speed: 0.017, phase: 0.85, label: "PR #833" },
  { lane: 152, speed: 0.021, phase: 0.61, label: "PR #836" },
] as const;

const FunnelGateDiagram: React.FC<{
  frame: number;
  fps: number;
  aiCue: number;
  fixedCue: number;
  bottleneckCue: number;
}> = ({ frame, fps, aiCue, fixedCue, bottleneckCue }) => {
  const enterP = springAt(frame, fps, aiCue + 6);
  const clampP = springAt(frame, fps, fixedCue);
  const lockP = springAt(frame, fps, bottleneckCue);
  const radarP = pulse(frame, bottleneckCue, 54);

  const gateHalfGap = interpolate(clampP, [0, 1], [68, 28]);
  const centerY = 270;
  const gateX = 960;

  return (
    <div
      style={{
        width: "100%",
        maxWidth: 1640,
        margin: "0 auto",
        opacity: enterP,
        transform: `scale(${interpolate(enterP, [0, 1], [0.96, 1])})`,
      }}
    >
      <svg
        width={1640}
        height={570}
        viewBox="0 0 1640 570"
        style={{ display: "block", margin: "0 auto", overflow: "visible" }}
      >
        <defs>
          <linearGradient id="hookRiverGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0.22)" />
            <stop offset="68%" stopColor="rgba(245, 158, 11, 0.28)" />
            <stop offset="100%" stopColor="rgba(251, 113, 133, 0.36)" />
          </linearGradient>
          <linearGradient id="hookTrickleGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(52, 211, 153, 0.32)" />
            <stop offset="100%" stopColor="rgba(52, 211, 153, 0.08)" />
          </linearGradient>
        </defs>

        {/* Wide cyan-to-rose code river funnel fill */}
        <path
          d={`M 80 ${centerY - 190} C 480 ${centerY - 190}, 700 ${centerY - 120}, ${gateX - 18} ${centerY - gateHalfGap} L ${gateX - 18} ${centerY + gateHalfGap} C 700 ${centerY + 120}, 480 ${centerY + 190}, 80 ${centerY + 190} Z`}
          fill="url(#hookRiverGrad)"
        />

        {/* Upper & lower funnel rails */}
        <path
          d={`M 80 ${centerY - 190} C 480 ${centerY - 190}, 700 ${centerY - 120}, ${gateX - 18} ${centerY - gateHalfGap}`}
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
        <path
          d={`M 80 ${centerY + 190} C 480 ${centerY + 190}, 700 ${centerY + 120}, ${gateX - 18} ${centerY + gateHalfGap}`}
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth={3.5}
          strokeLinecap="round"
        />

        {/* Narrow output trickle lane after gate */}
        <rect
          x={gateX + 26}
          y={centerY - 22}
          width={534}
          height={44}
          rx={22}
          fill="url(#hookTrickleGrad)"
          stroke="rgba(52, 211, 153, 0.45)"
          strokeWidth={2}
        />

        {/* Flowing PR packets inside the funnel, turning amber/rose near the gate */}
        {FUNNEL_PACKETS.map((pkt, idx) => {
          const t = (pkt.phase + Math.max(0, frame - aiCue) * pkt.speed) % 1;
          const x = interpolate(t, [0, 1], [115, gateX - 64]);
          const squeeze = Math.pow(t, 1.8);
          const y = centerY + pkt.lane * (1 - squeeze * 0.72);
          const hot = t > 0.68;
          const color = hot
            ? TOKENS.colors.accentRose
            : t > 0.42
              ? TOKENS.colors.accentWarm
              : TOKENS.colors.accent;
          const bg = hot
            ? "rgba(251, 113, 133, 0.24)"
            : t > 0.42
              ? "rgba(245, 158, 11, 0.2)"
              : "rgba(56, 189, 248, 0.2)";

          return (
            <g key={pkt.label} opacity={interpolate(t, [0, 0.08, 0.92, 1], [0, 1, 1, 0.25])}>
              <rect
                x={x - 42}
                y={y - 14}
                width={84}
                height={28}
                rx={14}
                fill={bg}
                stroke={color}
                strokeWidth={1.6}
              />
              <text
                x={x}
                y={y + 5}
                textAnchor="middle"
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={13}
                fontWeight={800}
              >
                {pkt.label}
              </text>
              {idx % 2 === 0 ? (
                <circle cx={x - 30} cy={y} r={3.5} fill={color} />
              ) : null}
            </g>
          );
        })}

        {/* Queued congestion pile right in front of the gate */}
        {clampP > 0.05 ? (
          <g opacity={clampP}>
            {[-46, -15, 16, 47].map((dy, i) => (
              <rect
                key={dy}
                x={gateX - 58 - (i % 2) * 14}
                y={centerY + dy - 10}
                width={32}
                height={20}
                rx={6}
                fill={TONE_STYLES.rose.bg}
                stroke={TOKENS.colors.accentRose}
                strokeWidth={2}
              />
            ))}
          </g>
        ) : null}

        {/* Slow trickle of merged emerald PR dots exiting right */}
        {[0, 0.33, 0.66].map((offset) => {
          const t = ((Math.max(0, frame - aiCue) * 0.007) + offset) % 1;
          const x = interpolate(t, [0, 1], [gateX + 54, 1530]);
          return (
            <g key={offset} opacity={interpolate(t, [0, 0.1, 0.9, 1], [0, 1, 1, 0])}>
              <circle cx={x} cy={centerY} r={14} fill={TONE_STYLES.emerald.glow} />
              <circle
                cx={x}
                cy={centerY}
                r={7}
                fill={TOKENS.colors.accentEmerald}
                stroke="#fff"
                strokeWidth={2}
              />
            </g>
          );
        })}

        {/* Upper & Lower Gate Jaw Barriers (clamp shut on "fixed") */}
        <g>
          <rect
            x={gateX - 18}
            y={centerY - 215}
            width={44}
            height={215 - gateHalfGap}
            rx={12}
            fill={TOKENS.colors.surfaceElevated}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={3}
          />
          <rect
            x={gateX - 18}
            y={centerY + gateHalfGap}
            width={44}
            height={215 - gateHalfGap}
            rx={12}
            fill={TOKENS.colors.surfaceElevated}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={3}
          />
          {/* Glowing choke core */}
          <rect
            x={gateX - 8}
            y={centerY - gateHalfGap + 4}
            width={24}
            height={Math.max(8, gateHalfGap * 2 - 8)}
            rx={8}
            fill={lockP > 0.1 ? TONE_STYLES.rose.bg : TONE_STYLES.amber.bg}
            stroke={lockP > 0.1 ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm}
            strokeWidth={2.5}
          />
        </g>

        {/* Radar pulse ring on "bottleneck" */}
        {frame >= bottleneckCue ? (
          <circle
            cx={gateX + 4}
            cy={centerY}
            r={interpolate(radarP, [0, 1], [34, 128])}
            fill="none"
            stroke={TOKENS.colors.accentRose}
            strokeWidth={3}
            opacity={interpolate(radarP, [0, 1], [0.75, 0])}
          />
        ) : null}

        {/* Left Zone Label */}
        <text
          x={290}
          y={46}
          textAnchor="middle"
          fill={TOKENS.colors.accent}
          fontFamily={TOKENS.fonts.mono}
          fontSize={22}
          fontWeight={800}
          letterSpacing={1.4}
        >
          AI CODE GENERATION
        </text>
        <text
          x={290}
          y={76}
          textAnchor="middle"
          fill={TOKENS.colors.textSecondary}
          fontFamily={TOKENS.fonts.sans}
          fontSize={21}
          fontWeight={600}
        >
          Nearly instant · 2.6x larger PRs
        </text>

        {/* Center Gate Label */}
        <text
          x={gateX + 4}
          y={26}
          textAnchor="middle"
          fill={TOKENS.colors.accentWarm}
          fontFamily={TOKENS.fonts.mono}
          fontSize={23}
          fontWeight={800}
          letterSpacing={1.4}
        >
          HUMAN REVIEW GATE
        </text>
        <text
          x={gateX + 4}
          y={54}
          textAnchor="middle"
          fill={TOKENS.colors.textSecondary}
          fontFamily={TOKENS.fonts.handwritten}
          fontSize={34}
        >
          attention stayed fixed
        </text>

        {/* Right Zone Label */}
        <text
          x={1330}
          y={centerY - 46}
          textAnchor="middle"
          fill={TOKENS.colors.accentEmerald}
          fontFamily={TOKENS.fonts.mono}
          fontSize={21}
          fontWeight={800}
          letterSpacing={1.2}
        >
          MERGED TO MAIN
        </text>
        <text
          x={1330}
          y={centerY + 62}
          textAnchor="middle"
          fill={TOKENS.colors.textMuted}
          fontFamily={TOKENS.fonts.mono}
          fontSize={18}
          fontWeight={700}
        >
          32.7% agentic acceptance
        </text>
      </svg>

      {/* Bottom Bottleneck Lock Banner */}
      <div style={{ minHeight: 92, display: "flex", justifyContent: "center", alignItems: "center", marginTop: 8 }}>
        {lockP > 0.01 ? (
          <div
            style={{
              opacity: lockP,
              transform: `scale(${interpolate(lockP, [0, 1], [0.9, 1])})`,
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              padding: "20px 36px",
              borderRadius: 20,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `2px solid ${TONE_STYLES.rose.main}`,
              boxShadow: `0 0 42px ${TONE_STYLES.rose.glow}`,
            }}
          >
            <TriangleAlert size={30} color={TOKENS.colors.accentRose} />
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 34,
                fontWeight: 800,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Code review is now the{" "}
              <span style={{ color: TOKENS.colors.accentRose }}>#1 bottleneck</span> in the
              delivery pipeline
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const unassistedCue = cueFrame(clip, "Unassisted", 185, chapter.startFrame);
  const pickupCue = cueFrame(clip, "pickup", 277, chapter.startFrame);
  const mergeCue = cueFrame(clip, "merge", 294, chapter.startFrame);
  const codingCue = cueFrame(clip, "coding", 395, chapter.startFrame);
  const eighteenCue = cueFrame(clip, "eighteen", 425, chapter.startFrame);
  const twiceCue = cueFrame(clip, "twice", 509, chapter.startFrame);
  const acceptedCue = cueFrame(clip, "accepted", 542, chapter.startFrame);
  const aiCue = cueFrame(clip, "AI", 624, chapter.startFrame);
  const fixedCue = cueFrame(clip, "fixed", 721, chapter.startFrame);
  const bottleneckCue = cueFrame(clip, "bottleneck", 806, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, { fadeInFrames: 0, keepAtEnd: true });

  // Phase A (benchmark tracks) fades cleanly into Phase B (PR Funnel & Traffic Gate SVG) on "AI"
  const phaseAOpacity = 1 - progressBetween(frame, aiCue, aiCue + 18);
  const showPhaseA = phaseAOpacity > 0.01;
  const showPhaseB = frame >= aiCue + 4;

  // Frame-0 alive opening count-up landing right on "eight million" (f43..54)
  const countProgress = progressBetween(frame, 0, 58);

  // Smooth reframing from centered opening title upward once Unassisted row arrives
  const openLiftP = springAt(frame, fps, unassistedCue);
  const humanCardP = springAt(frame, fps, unassistedCue);
  const humanBarP = progressBetween(frame, pickupCue, pickupCue + 34);
  const humanMergeP = springAt(frame, fps, mergeCue);

  const agentCardP = springAt(frame, fps, codingCue);
  const agentBarP = progressBetween(frame, eighteenCue, eighteenCue + 44);
  const sizeChipP = springAt(frame, fps, twiceCue);
  const acceptCardP = springAt(frame, fps, acceptedCue);
  const acceptBarP = progressBetween(frame, acceptedCue, acceptedCue + 34);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={pickupCue} volume={0.32} />
      <Sfx name="scale-up" from={eighteenCue} volume={0.3} />
      <Sfx name="thud-low" from={acceptedCue} volume={0.34} />
      <Sfx name="slide" from={aiCue} durationInFrames={28} volume={0.24} />
      <Sfx name="magnetic-snap" from={bottleneckCue} volume={0.32} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: 840 }}>
          {/* PHASE A: Benchmark comparison tracks (alive from frame 0, zero blank boxes) */}
          {showPhaseA ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: phaseAOpacity,
                transform: `translateY(${interpolate(phaseAOpacity, [0, 1], [-18, 0])}px)`,
                width: "100%",
                maxWidth: 1520,
                margin: "0 auto",
              }}
            >
              {/* Opening header block: starts centered vertically, glides up smoothly on "Unassisted" */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: interpolate(openLiftP, [0, 1], [235, 38]),
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "12px 28px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}`,
                  }}
                >
                  <GitPullRequest size={24} color={TOKENS.colors.accent} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    LinearB 2026 ·{" "}
                    <AnimatedNumber
                      from={0}
                      to={8.1}
                      decimals={1}
                      suffix="M"
                      progress={countProgress}
                      tone="cyan"
                      size={26}
                    />{" "}
                    Pull Requests
                  </span>
                </div>

                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: interpolate(openLiftP, [0, 1], [62, 46]),
                    fontWeight: 800,
                    letterSpacing: "-0.025em",
                    lineHeight: 1.1,
                    textAlign: "center",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  The Real Choke Point in Modern Software
                </div>

                {/* Live subtitle accent visible only during the opening 6s before rows mount */}
                {openLiftP < 0.96 ? (
                  <div
                    style={{
                      opacity: 1 - openLiftP,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      marginTop: 10,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      color: TOKENS.colors.textSecondary,
                      letterSpacing: "0.06em",
                    }}
                  >
                    <Zap size={20} color={TOKENS.colors.accentWarm} />
                    HUMAN PRs vs. CODING AGENT PRs
                  </div>
                ) : null}
              </div>

              {/* Row 1: Unassisted Human PR Track */}
              {humanCardP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 196,
                    opacity: humanCardP,
                    transform: `translateY(${interpolate(humanCardP, [0, 1], [26, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.emerald.border}`,
                    borderRadius: 24,
                    padding: "24px 32px",
                    boxShadow: `0 16px 36px rgba(0,0,0,0.3)`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <User size={24} color={TOKENS.colors.accentEmerald} />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 22,
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                          color: TOKENS.colors.accentEmerald,
                        }}
                      >
                        UNASSISTED · HUMAN PRs
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      {frame >= pickupCue ? (
                        <span style={{ opacity: fadeIn(frame, pickupCue, 10) }}>
                          <Pill tone="emerald" size="md">3.4h Pickup Wait</Pill>
                        </span>
                      ) : null}
                      {humanMergeP > 0.01 ? (
                        <span style={{ opacity: humanMergeP, transform: `scale(${interpolate(humanMergeP, [0, 1], [0.88, 1])})` }}>
                          <Pill tone="emerald" size="md">84.4% Merged</Pill>
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 40,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${19.3 * humanBarP}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: TOKENS.colors.accentEmerald,
                        boxShadow: `0 0 22px ${TONE_STYLES.emerald.glow}`,
                      }}
                    />
                  </div>
                </div>
              ) : null}

              {/* Row 2: Coding Agent PR Track */}
              {agentCardP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 374,
                    opacity: agentCardP,
                    transform: `translateY(${interpolate(agentCardP, [0, 1], [26, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${frame >= eighteenCue ? TONE_STYLES.rose.main : TONE_STYLES.rose.border}`,
                    borderRadius: 24,
                    padding: "24px 32px",
                    boxShadow:
                      frame >= eighteenCue
                        ? `0 0 40px ${TONE_STYLES.rose.glow}`
                        : "0 16px 36px rgba(0,0,0,0.3)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <Bot size={24} color={TOKENS.colors.accentRose} />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 22,
                          fontWeight: 800,
                          letterSpacing: "0.06em",
                          color: TOKENS.colors.accentRose,
                        }}
                      >
                        AGENTIC AI · CODING AGENT PRs
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                      {frame >= eighteenCue ? (
                        <span style={{ opacity: fadeIn(frame, eighteenCue, 12), display: "inline-flex", gap: 12 }}>
                          <Pill tone="rose" size="md">17.6h Pickup Wait</Pill>
                          <Pill tone="rose" size="md">5.2x Slower</Pill>
                        </span>
                      ) : null}
                      {sizeChipP > 0.01 ? (
                        <span style={{ opacity: sizeChipP, transform: `scale(${interpolate(sizeChipP, [0, 1], [0.85, 1])})` }}>
                          <Pill tone="amber" size="md">2.6x Larger PR</Pill>
                        </span>
                      ) : null}
                    </div>
                  </div>
                  <div
                    style={{
                      width: "100%",
                      height: 40,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${100 * agentBarP}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentRose})`,
                        boxShadow: `0 0 26px ${TONE_STYLES.rose.glow}`,
                      }}
                    />
                  </div>
                </div>
              ) : null}

              {/* Row 3: 30-Day Acceptance Collapse (enters fresh on "accepted" — zero empty placeholder) */}
              {acceptCardP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 562,
                    opacity: acceptCardP,
                    transform: `translateY(${interpolate(acceptCardP, [0, 1], [24, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.rose.border}`,
                    borderRadius: 24,
                    padding: "24px 32px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 16,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      30-DAY PULL REQUEST ACCEPTANCE RATE
                    </span>
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      <TrendingDown size={20} /> Fewer than 1 in 3 accepted
                    </span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
                    <MeterBar
                      label="Human PRs"
                      percent={84.4 * acceptBarP}
                      tone="emerald"
                      valueLabel="84.4%"
                      height={24}
                    />
                    <MeterBar
                      label="Coding Agent PRs"
                      percent={32.7 * acceptBarP}
                      tone="rose"
                      valueLabel="32.7%"
                      height={24}
                    />
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* PHASE B: Full-Canvas PR Funnel & Traffic Gate SVG Climax */}
          {showPhaseB ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FunnelGateDiagram
                frame={frame}
                fps={fps}
                aiCue={aiCue}
                fixedCue={fixedCue}
                bottleneckCue={bottleneckCue}
              />
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
