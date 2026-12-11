import React from "react";
import { AlertTriangle, CheckCircle2, Coffee, Terminal } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const SPUR_PATH = "M 340 128 C 560 132, 680 300, 1020 326 L 1600 334";

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const coffeeCue = cueFrame(clip, "coffee", 104, chapter.startFrame);
  const cheerfulCue = cueFrame(clip, "cheerful", 232, chapter.startFrame);
  const studyCue = cueFrame(clip, "study", 332, chapter.startFrame);
  const cleanCue = cueFrame(clip, "clean", 477, chapter.startFrame);
  const explodesCue = cueFrame(clip, "explodes", 644, chapter.startFrame);
  const recoverCue = cueFrame(clip, "recover", 788, chapter.startFrame);
  const rarelyCue = cueFrame(clip, "rarely", 833, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const coffeeP = springAt(frame, fps, coffeeCue);
  const statusP = springAt(frame, fps, coffeeCue + 8);
  const bubbleP = springAt(frame, fps, cheerfulCue, { damping: 14, stiffness: 170 });
  const railEnterP = springAt(frame, fps, studyCue);
  const mainRailDraw = progressBetween(frame, studyCue, studyCue + 46);
  const cleanP = springAt(frame, fps, cleanCue);
  const cleanPacketP = frame >= cleanCue && frame < explodesCue ? ((frame - cleanCue) % 75) / 75 : 0;
  const spurP = progressBetween(frame, explodesCue, explodesCue + 68);
  const spikeLabelP = springAt(frame, fps, explodesCue + 18);
  const stampP = springAt(frame, fps, recoverCue, { damping: 14, stiffness: 180 });
  const switchP = springAt(frame, fps, rarelyCue);
  const switchRing = pulse(frame, rarelyCue, 46);

  // Terminal starts perfectly centered in 1760x880 (width=980, height=296 -> left=390, top=292)
  // and glides cleanly to (left=40, top=24) on "coffee".
  const termX = interpolate(coffeeP, [0, 1], [350, 0]);
  const termY = interpolate(coffeeP, [0, 1], [268, 0]);

  const isFailed = frame >= coffeeCue + 14;
  const stepProgress = progressBetween(frame, 0, coffeeCue + 14);
  const currentStep = Math.max(1, Math.round(interpolate(stepProgress, [0, 1], [1, 80])));
  const barFillPct = interpolate(stepProgress, [0, 1], [12, 100]);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="rose">
      <Sfx name="pop-in" from={coffeeCue} volume={0.3} />
      <Sfx name="bubble-pop" from={cheerfulCue} volume={0.32} />
      <Sfx name="slide" from={studyCue} volume={0.26} />
      <Sfx name="click-subtle" from={cleanCue} volume={0.26} />
      <Sfx name="glitch-short" from={explodesCue} volume={0.35} />
      <Sfx name="thud-low" from={recoverCue} volume={0.34} />
      <Sfx name="magnetic-snap" from={rarelyCue} volume={0.34} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Row 1 Left: Terminal card — starts alive & centered at frame 0, glides up-left on "coffee" */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 24,
              width: 980,
              height: 296,
              transform: `translate(${termX}px, ${termY}px)`,
            }}
          >
            <Card tone={isFailed ? "amber" : "cyan"} padding={28} style={{ height: 296, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ display: "flex", gap: 7 }}>
                    {[ROSE, AMBER, EMERALD].map((c) => (
                      <span
                        key={c}
                        style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: c }}
                      />
                    ))}
                  </span>
                  <Terminal size={22} color={CYAN} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 700,
                      letterSpacing: "0.05em",
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    AUTONOMOUS REFACTOR · STEP {currentStep} / 80
                  </span>
                </div>
                <Pill tone={isFailed ? "rose" : "emerald"} size="sm">
                  {isFailed ? "14 ERRORS" : "RUNNING"}
                </Pill>
              </div>

              {/* Mini step rail inside terminal */}
              <div
                style={{
                  marginTop: 26,
                  height: 70,
                  borderRadius: 14,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${isFailed ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 22px",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    position: "relative",
                    flex: 1,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barFillPct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: isFailed
                        ? `linear-gradient(90deg, ${EMERALD} 0%, ${EMERALD} 12%, ${AMBER} 28%, ${ROSE} 100%)`
                        : EMERALD,
                      boxShadow: `0 0 14px ${isFailed ? TONE_STYLES.rose.glow : TONE_STYLES.emerald.glow}`,
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    color: isFailed ? ROSE : EMERALD,
                    whiteSpace: "nowrap",
                    minWidth: 180,
                    textAlign: "right",
                  }}
                >
                  {isFailed ? "✕ test suite red" : "✓ steps passing"}
                </span>
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span>$ agent run --task refactor-all</span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: AMBER }}>
                  <Coffee size={19} color={AMBER} />
                  {isFailed ? "40 min elapsed" : "unattended run…"}
                </span>
              </div>
            </Card>
          </div>

          {/* Row 1 Right: 40 minutes later split status */}
          {statusP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1060,
                top: 24,
                width: 660,
                height: 296,
                opacity: statusP,
                transform: `translateY(${interpolate(statusP, [0, 1], [22, 0])}px) scale(${interpolate(
                  statusP,
                  [0, 1],
                  [0.94, 1]
                )})`,
              }}
            >
              <Card tone="rose" glow padding={28} style={{ height: 296, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    <span>40 MINUTES LATER</span>
                    <AlertTriangle size={20} color={ROSE} />
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 40,
                      fontWeight: 800,
                      color: ROSE,
                      lineHeight: 1.1,
                    }}
                  >
                    ✕ 14 failing tests
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    half-finished files &amp; broken imports
                  </div>
                </div>

                {/* Cheerful "All done!" bubble pops in on "cheerful" */}
                <div style={{ height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  {bubbleP > 0.01 ? (
                    <div
                      style={{
                        opacity: bubbleP,
                        transform: `scale(${interpolate(bubbleP, [0, 1], [0.8, 1])})`,
                        transformOrigin: "left center",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 12,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `2px solid ${EMERALD}`,
                        borderRadius: "20px 20px 20px 6px",
                        padding: "12px 22px",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                        color: EMERALD,
                        boxShadow: `0 0 24px ${TONE_STYLES.emerald.glow}`,
                      }}
                    >
                      <CheckCircle2 size={26} color={EMERALD} />
                      <span>“Everything is complete!”</span>
                    </div>
                  ) : null}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Row 2: Trajectory Rail Split Diagram (enters cleanly on "study") */}
          {railEnterP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 370,
                width: 1680,
                opacity: railEnterP,
                transform: `translateY(${interpolate(railEnterP, [0, 1], [26, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  height: 34,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  TRAJECTORY RAIL · TRAVERSE STUDY · 2,518 LONG RUNS
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  next-step error probability
                </span>
              </div>

              <svg width={1680} height={440} viewBox="0 0 1680 440">
                {/* Main emerald track */}
                <SvgPathDraw
                  d="M 40 128 L 1640 128"
                  progress={mainRailDraw}
                  tone="emerald"
                  strokeWidth={7}
                />
                {/* Railway ties */}
                {Array.from({ length: 17 }, (_, i) => 70 + i * 96).map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1={113}
                    x2={x}
                    y2={143}
                    stroke={EMERALD}
                    strokeWidth={3}
                    opacity={mainRailDraw * 0.35}
                  />
                ))}

                {/* Step nodes */}
                {[
                  { step: 1, x: 90 },
                  { step: 8, x: 340 },
                  { step: 40, x: 960 },
                  { step: 80, x: 1580 },
                ].map(({ step, x }) => (
                  <g key={step} opacity={mainRailDraw}>
                    <circle
                      cx={x}
                      cy={128}
                      r={10}
                      fill={TOKENS.colors.background}
                      stroke={step === 8 && switchP > 0.1 ? AMBER : EMERALD}
                      strokeWidth={4}
                    />
                    {!(step === 8 && switchP > 0.3) ? (
                      <text
                        x={x}
                        y={174}
                        textAnchor="middle"
                        fill={TOKENS.colors.textSecondary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={18}
                        fontWeight={600}
                      >
                        STEP {step}
                      </text>
                    ) : null}
                  </g>
                ))}

                {/* Clean step rate callout + travelling packet */}
                {cleanP > 0.01 ? (
                  <g opacity={cleanP}>
                    <rect
                      x={710}
                      y={42}
                      width={490}
                      height={46}
                      rx={23}
                      fill={TONE_STYLES.emerald.bg}
                      stroke={TONE_STYLES.emerald.border}
                      strokeWidth={1.8}
                    />
                    <text
                      x={955}
                      y={72}
                      textAnchor="middle"
                      fill={EMERALD}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={22}
                      fontWeight={800}
                    >
                      AFTER CLEAN STEP → 3.0% ERROR
                    </text>
                    <SvgPacket
                      x1={90}
                      y1={128}
                      x2={1580}
                      y2={128}
                      progress={cleanPacketP}
                      tone="emerald"
                      radius={9}
                    />
                  </g>
                ) : null}

                {/* Rose derailed spur branching at Step 8 */}
                {spurP > 0.01 ? (
                  <>
                    <SvgPathDraw
                      d={SPUR_PATH}
                      progress={spurP}
                      tone="rose"
                      strokeWidth={16}
                      opacity={0.18}
                    />
                    <SvgPathDraw
                      d={SPUR_PATH}
                      progress={spurP}
                      tone="rose"
                      strokeWidth={7}
                    />
                  </>
                ) : null}

                {/* 40.4% · 13.5x spike pill positioned cleanly in left-center pocket above spur */}
                {spikeLabelP > 0.01 ? (
                  <g opacity={spikeLabelP}>
                    <rect
                      x={565}
                      y={352}
                      width={510}
                      height={50}
                      rx={14}
                      fill={TONE_STYLES.rose.bg}
                      stroke={ROSE}
                      strokeWidth={2}
                    />
                    <text
                      x={820}
                      y={384}
                      textAnchor="middle"
                      fill={ROSE}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={23}
                      fontWeight={900}
                    >
                      1 BAD STEP → 40.4% · 13.5× SPIKE
                    </text>
                  </g>
                ) : null}

                {/* Early switch spotlight at Step 8 */}
                {switchP > 0.01 ? (
                  <g opacity={switchP}>
                    <circle
                      cx={340}
                      cy={128}
                      r={18 + switchRing * 28}
                      fill="none"
                      stroke={AMBER}
                      strokeWidth={3.5}
                      opacity={1 - switchRing}
                    />
                    <circle cx={340} cy={128} r={14} fill={AMBER} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                    <line x1={340} y1={146} x2={340} y2={204} stroke={AMBER} strokeWidth={2.5} strokeDasharray="5 5" />
                    <rect
                      x={155}
                      y={208}
                      width={370}
                      height={48}
                      rx={14}
                      fill={TONE_STYLES.amber.bg}
                      stroke={AMBER}
                      strokeWidth={2}
                    />
                    <text
                      x={340}
                      y={239}
                      textAnchor="middle"
                      fill={AMBER}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={21}
                      fontWeight={800}
                    >
                      STEP 8 · EARLY RAIL SWITCH
                    </text>
                  </g>
                ) : null}
              </svg>
            </div>
          ) : null}

          {/* Never-recover stamp — positioned cleanly in open right pocket between main rail & rose spur */}
          {stampP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 76,
                top: 598,
                opacity: stampP,
                transform: `rotate(-3.5deg) scale(${interpolate(stampP, [0, 1], [1.35, 1])})`,
                border: `3.5px solid ${ROSE}`,
                borderRadius: 18,
                padding: "14px 28px",
                backgroundColor: "rgba(19, 27, 46, 0.92)",
                boxShadow: `0 0 36px ${TONE_STYLES.rose.glow}`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 36,
                  fontWeight: 900,
                  color: ROSE,
                  letterSpacing: "0.02em",
                  whiteSpace: "nowrap",
                }}
              >
                69.5% NEVER RECOVER
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
