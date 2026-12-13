import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { GitPullRequest, TrendingDown, Zap } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import { clipRange, cueFrame, pulse, sceneWindow, springAt } from "../../ui/motion";
import { AnimatedNumber, GaugeRing, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BarRow, BOX_STYLE, easeBetween, glideX, Reveal, Tag } from "../shared";

/**
 * 01-hook — The AI Speed Paradox (P1, full-canvas).
 * Frame 0 opens alive & centered on the 90% adoption gauge; glides left cleanly
 * on "contradiction" as Faros telemetry bars animate on each exact spoken stat;
 * dims cleanly on "trapped" for the clogged PR conveyor + LEVEL 1 stamp.
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const fasterCue = cueFrame(clip, "faster", 169, chapter.startFrame);
  const contradictionCue = cueFrame(clip, "contradiction", 290, chapter.startFrame);
  const pullCue = cueFrame(clip, "Pull", 325, chapter.startFrame);
  const medianCue = cueFrame(clip, "median", 383, chapter.startFrame);
  const slippedCue = cueFrame(clip, "slipped", 512, chapter.startFrame);
  const trappedCue = cueFrame(clip, "trapped", 749, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const gaugeProgress = easeBetween(frame, beat.start + 6, fasterCue - 12);
  // Stay centered through "faster", then glide smoothly left on "contradiction"
  const clusterGlide = glideX(frame, contradictionCue, contradictionCue + 32, -470);
  const telemetryProgress = easeBetween(frame, contradictionCue, contradictionCue + 30);
  const prSizeProgress = easeBetween(frame, pullCue, pullCue + 46);
  const reviewWaitProgress = easeBetween(frame, medianCue, medianCue + 54);
  const deploysProgress = easeBetween(frame, slippedCue, slippedCue + 46);

  const trappedSpring = springAt(frame, fps, trappedCue, { damping: 14, stiffness: 170, mass: 0.85 });
  const backdropFade = easeBetween(frame, trappedCue, trappedCue + 22);
  const backdropOpacity = interpolate(backdropFade, [0, 1], [1, 0.14]);
  const backdropScale = interpolate(backdropFade, [0, 1], [1, 0.94]);

  const stampScale = interpolate(trappedSpring, [0, 1], [1.35, 1]);
  const stampOpacity = interpolate(trappedSpring, [0, 0.35], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={fasterCue} volume={0.3} />
      <Sfx name="slide" from={contradictionCue} volume={0.24} />
      <Sfx name="thud-low" from={slippedCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={trappedCue} volume={0.32} />

      <SceneBeat window={window}>
        <div style={BOX_STYLE}>
          {/* Background data layer: recedes smoothly on "trapped" so the stamp never clashes */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: backdropOpacity,
              transform: `scale(${backdropScale})`,
              transformOrigin: "center center",
            }}
          >
            {/* Adoption cluster: vertically & horizontally centered at frame 0, glides left on "contradiction" */}
            <div
              style={{
                position: "absolute",
                left: 630,
                top: 215,
                width: 420,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
                transform: `translateX(${clusterGlide}px)`,
              }}
            >
              <GaugeRing
                percent={90}
                progress={gaugeProgress}
                tone="emerald"
                size={340}
                strokeWidth={20}
                label="AI ADOPTION · DORA 2025"
              />
              <div style={{ height: 50, display: "flex", alignItems: "center" }}>
                {frame >= fasterCue ? (
                  <Reveal frame={frame} fps={fps} start={fasterCue} distance={14}>
                    <Tag tone="emerald" size={22}>
                      <Zap size={20} /> &gt;80% feel faster
                    </Tag>
                  </Reveal>
                ) : null}
              </div>
            </div>

            {/* Faros telemetry panel: springs in on "contradiction", symmetric right column */}
            {frame >= contradictionCue ? (
              <Reveal
                frame={frame}
                fps={fps}
                start={contradictionCue}
                distance={28}
                style={{ position: "absolute", left: 660, top: 150, width: 860, height: 540 }}
              >
                <div
                  style={{
                    height: "100%",
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TOKENS.colors.borderStrong}`,
                    borderRadius: 24,
                    padding: "32px 38px",
                    boxShadow: "0 20px 48px rgba(0,0,0,0.42)",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "baseline",
                      marginBottom: 6,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 32,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Faros AI Telemetry
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        color: TOKENS.colors.accent,
                        fontWeight: 700,
                      }}
                    >
                      n = 22,000 devs
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      color: TOKENS.colors.textMuted,
                      marginBottom: 34,
                    }}
                  >
                    lowest-AI quarter → highest-AI quarter
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
                    {/* Metric 1: +51% PR size */}
                    <div style={{ minHeight: 42 }}>
                      {frame >= pullCue ? (
                        <Reveal frame={frame} fps={fps} start={pullCue} distance={14}>
                          <BarRow
                            label="PR size"
                            percent={42 * prSizeProgress}
                            tone="amber"
                            height={34}
                            labelWidth={220}
                            valueNode={
                              <AnimatedNumber
                                to={51}
                                progress={prSizeProgress}
                                prefix="+"
                                suffix="%"
                                tone="amber"
                                size={34}
                              />
                            }
                          />
                        </Reveal>
                      ) : null}
                    </div>

                    {/* Metric 2: +441% Time in review */}
                    <div style={{ minHeight: 42 }}>
                      {frame >= medianCue ? (
                        <Reveal frame={frame} fps={fps} start={medianCue} distance={14}>
                          <BarRow
                            label="Review wait"
                            percent={100 * reviewWaitProgress}
                            tone="rose"
                            height={34}
                            labelWidth={220}
                            valueNode={
                              <AnimatedNumber
                                to={441}
                                progress={reviewWaitProgress}
                                prefix="+"
                                suffix="%"
                                tone="rose"
                                size={34}
                              />
                            }
                          />
                        </Reveal>
                      ) : null}
                    </div>

                    {/* Metric 3: -11.7% Weekly deploys (diverging downward drop from baseline) */}
                    <div style={{ minHeight: 42 }}>
                      {frame >= slippedCue ? (
                        <Reveal frame={frame} fps={fps} start={slippedCue} distance={14}>
                          <div style={{ display: "flex", alignItems: "center", gap: 18, width: "100%" }}>
                            <span
                              style={{
                                width: 220,
                                flexShrink: 0,
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 20,
                                fontWeight: 700,
                                color: TOKENS.colors.textSecondary,
                                letterSpacing: "0.03em",
                              }}
                            >
                              Weekly deploys
                            </span>
                            <div
                              style={{
                                flex: 1,
                                height: 34,
                                borderRadius: 999,
                                backgroundColor: "rgba(255,255,255,0.07)",
                                border: `1px solid ${TOKENS.colors.border}`,
                                position: "relative",
                                overflow: "hidden",
                              }}
                            >
                              {/* 0% baseline marker at 55% so the drop pulls visibly LEFT below zero */}
                              <div
                                style={{
                                  position: "absolute",
                                  left: "55%",
                                  top: 0,
                                  bottom: 0,
                                  width: 2,
                                  backgroundColor: TOKENS.colors.borderStrong,
                                  zIndex: 2,
                                }}
                              />
                              <div
                                style={{
                                  position: "absolute",
                                  right: "45%",
                                  top: 0,
                                  bottom: 0,
                                  width: `${34 * deploysProgress}%`,
                                  borderRadius: "999px 0 0 999px",
                                  backgroundColor: TOKENS.colors.accentRose,
                                  boxShadow: `0 0 18px ${TOKENS.colors.accentRoseGlow}`,
                                }}
                              />
                            </div>
                            <span
                              style={{
                                width: 150,
                                flexShrink: 0,
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                gap: 6,
                              }}
                            >
                              <TrendingDown size={22} color={TOKENS.colors.accentRose} />
                              <AnimatedNumber
                                to={-11.7}
                                progress={deploysProgress}
                                decimals={1}
                                suffix="%"
                                tone="rose"
                                size={32}
                              />
                            </span>
                          </div>
                        </Reveal>
                      ) : null}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: "auto",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    {frame >= slippedCue ? (
                      <Reveal frame={frame} fps={fps} start={slippedCue + 16} distance={10}>
                        <Tag tone="rose" size={18}>
                          faster coding · slower factory
                        </Tag>
                      </Reveal>
                    ) : (
                      <span />
                    )}
                  </div>
                </div>
              </Reveal>
            ) : null}
          </div>

          {/* Clogged PR conveyor + LEVEL 1 bottleneck stamp on "trapped" */}
          {frame >= trappedCue ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 28,
              }}
            >
              {/* LEVEL 1 stamped badge with crisp slam spring */}
              <div
                style={{
                  opacity: stampOpacity,
                  transform: `scale(${stampScale}) rotate(-4deg)`,
                  padding: "22px 60px",
                  borderRadius: 20,
                  border: `5px solid ${TOKENS.colors.accentWarm}`,
                  backgroundColor: "rgba(19, 27, 46, 0.92)",
                  boxShadow: `0 0 54px ${TOKENS.colors.accentWarmGlow}, 0 20px 44px rgba(0,0,0,0.5)`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 78,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                TRAPPED AT LEVEL 1
              </div>

              {/* Clogged PR conveyor belt SVG */}
              <Reveal frame={frame} fps={fps} start={trappedCue + 10} distance={20}>
                <div
                  style={{
                    width: 1120,
                    height: 210,
                    borderRadius: 22,
                    backgroundColor: "rgba(28, 40, 66, 0.92)",
                    border: `2px solid ${TONE_STYLES.amber.border}`,
                    boxShadow: "0 18px 44px rgba(0,0,0,0.45)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <svg width={1120} height={210} viewBox="0 0 1120 210">
                    {/* Conveyor belt rails */}
                    <rect
                      x={40}
                      y={128}
                      width={760}
                      height={18}
                      rx={9}
                      fill="rgba(255,255,255,0.08)"
                      stroke={TOKENS.colors.borderStrong}
                      strokeWidth={1.5}
                    />
                    {[100, 220, 340, 460, 580, 700].map((cx) => (
                      <circle key={cx} cx={cx} cy={137} r={5} fill={TOKENS.colors.textMuted} />
                    ))}

                    {/* Incoming AI speed arrow */}
                    <SvgLink x1={55} y1={84} x2={360} y2={84} progress={1} tone="cyan" strokeWidth={3} arrow />
                    <SvgPacket
                      x1={60}
                      y1={84}
                      x2={350}
                      y2={84}
                      progress={pulse(frame, trappedCue, 34)}
                      tone="cyan"
                      radius={8}
                    />
                    <text
                      x={60}
                      y={54}
                      fill={TOKENS.colors.accent}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={700}
                    >
                      AI AGENTS · FAST CODE GEN
                    </text>

                    {/* Piled-up PR boxes jamming against the human gate */}
                    {[
                      { x: 400, y: 66, r: -4 },
                      { x: 486, y: 64, r: 3 },
                      { x: 572, y: 60, r: -5 },
                      { x: 658, y: 56, r: 4 },
                    ].map((box, idx) => (
                      <g
                        key={idx}
                        transform={`translate(${box.x}, ${box.y}) rotate(${box.r} 36 28)`}
                      >
                        <rect
                          x={0}
                          y={0}
                          width={74}
                          height={56}
                          rx={10}
                          fill={TOKENS.colors.surfaceElevated}
                          stroke={idx >= 2 ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm}
                          strokeWidth={2}
                        />
                        <text
                          x={37}
                          y={34}
                          textAnchor="middle"
                          fill={idx >= 2 ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={17}
                          fontWeight={800}
                        >
                          PR
                        </text>
                      </g>
                    ))}

                    {/* Narrow human review bottleneck gate */}
                    <rect
                      x={772}
                      y={26}
                      width={44}
                      height={158}
                      rx={10}
                      fill="rgba(245,158,11,0.18)"
                      stroke={TOKENS.colors.accentWarm}
                      strokeWidth={3}
                    />
                    <text
                      x={794}
                      y={105}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentWarm}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={14}
                      fontWeight={800}
                      transform="rotate(-90 794 105)"
                    >
                      HUMAN GATE
                    </text>

                    {/* Slow trickle out to production */}
                    <SvgLink x1={824} y1={105} x2={960} y2={105} progress={1} tone="emerald" strokeWidth={2.5} dashed arrow />
                    <SvgPacket
                      x1={828}
                      y1={105}
                      x2={952}
                      y2={105}
                      progress={pulse(frame, trappedCue, 110)}
                      tone="emerald"
                      radius={7}
                    />
                    <rect
                      x={968}
                      y={68}
                      width={116}
                      height={74}
                      rx={14}
                      fill={TOKENS.colors.surfaceMuted}
                      stroke={TONE_STYLES.emerald.border}
                      strokeWidth={2}
                    />
                    <text
                      x={1026}
                      y={101}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.display}
                      fontSize={19}
                      fontWeight={700}
                    >
                      Deploys
                    </text>
                    <text
                      x={1026}
                      y={124}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentRose}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={14}
                      fontWeight={700}
                    >
                      -11.7%
                    </text>
                  </svg>
                </div>
              </Reveal>

              <Reveal frame={frame} fps={fps} start={trappedCue + 18} distance={14}>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 600,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  <GitPullRequest size={28} color={TOKENS.colors.accentWarm} />
                  Code generated faster than humans can safely verify
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* Source citation */}
          <div
            style={{
              position: "absolute",
              left: 0,
              bottom: 12,
              width: "100%",
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              color: TOKENS.colors.textMuted,
              opacity: 0.8 * telemetryProgress,
            }}
          >
            adoption: DORA 2025 · telemetry: Faros AI Engineering Report 2026
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
