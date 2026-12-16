import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, progressBetween, pulse, sceneWindow, springAt } from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CHART = { x0: 140, y0: 790, w: 1120, h: 620 };

const proxyS = (x: number): number => 0.96 * Math.pow(Math.max(0, x), 1.25);
const goldS = (x: number): number => 0.05 + 2.698 * x - 2.588 * x * x;
const px = (x: number): number => CHART.x0 + x * CHART.w;
const py = (s: number): number => CHART.y0 - s * CHART.h;

const curvePath = (
  fn: (x: number) => number,
  from: number,
  to: number,
  steps = 44
): string => {
  const parts: string[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const x = from + ((to - from) * i) / steps;
    parts.push(`${i === 0 ? "M" : "L"} ${px(x).toFixed(1)} ${py(fn(x)).toFixed(1)}`);
  }
  return parts.join(" ");
};

const ZONE_PATH = (() => {
  const top = curvePath(proxyS, 0.74, 1, 18);
  const bottomParts: string[] = [];
  for (let i = 0; i <= 18; i += 1) {
    const x = 1 - (0.26 * i) / 18;
    bottomParts.push(`L ${px(x).toFixed(1)} ${py(goldS(x)).toFixed(1)}`);
  }
  return `${top} ${bottomParts.join(" ")} Z`;
})();

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

const LEVERS: Array<{
  n: string;
  title: string;
  tone: SemanticTone;
  kind: "leash" | "refresh" | "mix";
}> = [
  { n: "01", title: "KL leash", tone: "cyan", kind: "leash" },
  { n: "02", title: "Refresh preference data", tone: "amber", kind: "refresh" },
  { n: "03", title: "Mix pretraining gradients", tone: "emerald", kind: "mix" },
];

export const RewardHackingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip1 = clips[0];
  const clip2 = clips[1];

  const beat1 = clipRange(clip1, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(clip2, chapter.startFrame, 846, chapter.durationInFrames);

  // ---------- Paragraph 8 cues ----------
  const proxyCue = cueFrame(clip1, "proxy", 104, chapter.startFrame, 0);
  const truthCue = cueFrame(clip1, "truth", 130, chapter.startFrame);
  const blindCue = cueFrame(clip1, "blind", 233, chapter.startFrame);
  const pushesCue = cueFrame(clip1, "pushes", 335, chapter.startFrame);
  const climbingCue = cueFrame(clip1, "climbing", 428, chapter.startFrame);
  const fallsCue = cueFrame(clip1, "falls", 577, chapter.startFrame);
  const criticCue = cueFrame(clip1, "critic", 698, chapter.startFrame);
  const goodhartCue = cueFrame(clip1, "Goodhart's", 746, chapter.startFrame);
  const actionCue = cueFrame(clip1, "action", 766, chapter.startFrame);

  // ---------- Paragraph 9 cues ----------
  const leversCue = cueFrame(clip2, "levers", 95, chapter.startFrame);
  const leashCue = cueFrame(clip2, "leash", 151, chapter.startFrame);
  const refreshingCue = cueFrame(clip2, "refreshing", 304, chapter.startFrame);
  const onlineCue = cueFrame(clip2, "online", 437, chapter.startFrame);
  const gradientsCue = cueFrame(clip2, "gradients", 512, chapter.startFrame);
  const taxCue = cueFrame(clip2, "tax", 626, chapter.startFrame);
  const mixingCue = cueFrame(clip2, "mixing", 772, chapter.startFrame);
  const recoveredCue = cueFrame(clip2, "recovered", 803, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end, {
    fadeInFrames: 0,
    fadeOutFrames: 10,
  });
  const window2 = sceneWindow(frame, beat2.start, beat2.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const pop = (start: number) => {
    const p = springAt(frame, fps, start, { damping: 14, stiffness: 200, mass: 0.7 });
    return {
      display: "inline-block",
      opacity: Math.min(1, p),
      transform: `scale(${interpolate(p, [0, 1], [0.78, 1])})`,
    };
  };

  // ---------- Beat 1 state ----------
  const axisP = progressBetween(frame, 2, 26);
  const proxyBaseDraw = 0.34 * easeOutCubic(progressBetween(frame, 4, 30));
  const blindCreep = 0.14 * easeOutCubic(progressBetween(frame, blindCue, blindCue + 40));
  const pushCreep = 0.16 * easeOutCubic(progressBetween(frame, pushesCue, climbingCue));
  const climbP = easeOutCubic(progressBetween(frame, climbingCue, climbingCue + 44));
  const proxyMaxX = Math.min(1, proxyBaseDraw + blindCreep + pushCreep + 0.36 * climbP);
  const proxyPath = curvePath(proxyS, 0, Math.max(0.01, proxyMaxX), 46);
  const proxyTip = { x: px(proxyMaxX), y: py(proxyS(proxyMaxX)) };
  const proxyLabelX = 0.28 + 0.29 * Math.min(1, (proxyMaxX - 0.34) / 0.66);
  const proxyLabelPos = { x: px(Math.max(0.28, proxyLabelX)), y: py(proxyS(Math.max(0.28, proxyLabelX))) };
  const proxyPulse = frame >= proxyCue ? Math.max(0, 1 - (frame - proxyCue) / 26) : 0;
  const tipPulse = pulse(frame, pushesCue, 34);

  const goldP = easeOutCubic(progressBetween(frame, fallsCue, fallsCue + 38));
  const goldMaxX = Math.max(0.01, goldP);
  const goldPath = curvePath(goldS, 0, goldMaxX, 44);
  const goldTip = { x: px(goldMaxX), y: py(goldS(goldMaxX)) };
  const apexX = 0.52;
  const apexPos = { x: px(apexX), y: py(goldS(apexX)) };
  const pApex = springAt(frame, fps, fallsCue + 18, { damping: 14, stiffness: 200, mass: 0.7 });
  const zoneOpacity = progressBetween(frame, fallsCue + 18, fallsCue + 42);
  const pBracket = springAt(frame, fps, fallsCue + 30, { damping: 16, stiffness: 160, mass: 0.85 });
  const goldLabelOpacity = progressBetween(frame, fallsCue + 4, fallsCue + 18);

  const bracketX = px(0.84);
  const bracketTop = py(proxyS(0.84));
  const bracketBottom = py(goldS(0.84));

  const pCritic = springAt(frame, fps, criticCue, { damping: 14, stiffness: 175, mass: 0.8 });
  const pStamp = springAt(frame, fps, criticCue + 6, { damping: 13, stiffness: 210, mass: 0.7 });
  const pGoodhart = springAt(frame, fps, goodhartCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const pHacking = springAt(frame, fps, actionCue, { damping: 15, stiffness: 165, mass: 0.85 });

  // ---------- Beat 2 state ----------
  const pLevers = springAt(frame, fps, leversCue, { damping: 14, stiffness: 200, mass: 0.7 });
  const pLeash = springAt(frame, fps, leashCue, { damping: 15, stiffness: 160, mass: 0.85 });
  const pRefresh = springAt(frame, fps, refreshingCue, { damping: 15, stiffness: 160, mass: 0.85 });
  const pOnline = springAt(frame, fps, onlineCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const pGrad = springAt(frame, fps, gradientsCue, { damping: 15, stiffness: 160, mass: 0.85 });
  const pTax = springAt(frame, fps, taxCue, { damping: 16, stiffness: 135, mass: 0.9 });
  const pTaxLift = springAt(frame, fps, taxCue, { damping: 17, stiffness: 120, mass: 0.9 });
  const pMixing = springAt(frame, fps, mixingCue, { damping: 16, stiffness: 135, mass: 0.9 });
  const pRecoveredBadge = springAt(frame, fps, recoveredCue, {
    damping: 14,
    stiffness: 200,
    mass: 0.7,
  });

  const leverCues = [leashCue, refreshingCue, gradientsCue];
  const leverSprings = [pLeash, pRefresh, pGrad];
  const rowShift =
    interpolate(pRefresh, [0, 1], [530, 265]) * (1 - Math.min(1, Math.max(0, pGrad)));
  const topGroupY = interpolate(pTaxLift, [0, 1], [96, 0]);
  const refreshSpinDeg = frame >= onlineCue ? interpolate(pOnline, [0, 1], [0, 360]) : 0;

  const fillPct = interpolate(pMixing, [0, 1], [interpolate(pTax, [0, 1], [93, 54]), 88]);
  const meterTone =
    frame >= mixingCue && pMixing > 0.08
      ? TONE_STYLES.emerald
      : frame >= taxCue
        ? TONE_STYLES.rose
        : TONE_STYLES.emerald;

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="rose">
      {/* ---------- Beat 1 SFX ---------- */}
      <Sfx name="click-subtle" from={blindCue} volume={0.18} durationInFrames={22} />
      <Sfx name="scale-up" from={climbingCue} volume={0.18} durationInFrames={28} />
      <Sfx name="scale-down" from={fallsCue} volume={0.18} durationInFrames={28} />
      <Sfx name="error-buzz" from={criticCue} volume={0.16} durationInFrames={22} />
      <Sfx name="thud-low" from={actionCue} volume={0.22} durationInFrames={26} />
      {/* ---------- Beat 2 SFX ---------- */}
      <Sfx name="pop-in" from={leversCue} volume={0.24} />
      <Sfx name="slide" from={leashCue} volume={0.22} durationInFrames={28} />
      <Sfx name="slide" from={refreshingCue} volume={0.22} durationInFrames={28} />
      <Sfx name="click-subtle" from={onlineCue} volume={0.18} durationInFrames={22} />
      <Sfx name="slide" from={gradientsCue} volume={0.22} durationInFrames={28} />
      <Sfx name="scale-down" from={taxCue} volume={0.2} durationInFrames={26} />
      <Sfx name="chime-positive" from={mixingCue} volume={0.24} durationInFrames={36} />

      {/* ===================== BEAT 1 — Proxy vs. gold: reward hacking ===================== */}
      <SceneBeat window={window1}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            {/* Rose-shaded over-optimization zone */}
            {zoneOpacity > 0.01 ? (
              <path d={ZONE_PATH} fill="rgba(251, 113, 133, 0.16)" opacity={zoneOpacity} />
            ) : null}

            {/* Axes */}
            <line
              x1={CHART.x0}
              y1={CHART.y0}
              x2={CHART.x0 + (CHART.w + 24) * easeOutCubic(axisP)}
              y2={CHART.y0}
              stroke="rgba(255,255,255,0.34)"
              strokeWidth={3}
              strokeLinecap="round"
            />
            <line
              x1={CHART.x0}
              y1={CHART.y0}
              x2={CHART.x0}
              y2={CHART.y0 - (CHART.h + 24) * easeOutCubic(axisP)}
              stroke="rgba(255,255,255,0.34)"
              strokeWidth={3}
              strokeLinecap="round"
            />
            {axisP > 0.85 ? (
              <>
                <polygon
                  points={`${CHART.x0 + CHART.w + 36},${CHART.y0} ${CHART.x0 + CHART.w + 20},${CHART.y0 - 9} ${CHART.x0 + CHART.w + 20},${CHART.y0 + 9}`}
                  fill="rgba(255,255,255,0.45)"
                />
                <polygon
                  points={`${CHART.x0},${CHART.y0 - CHART.h - 36} ${CHART.x0 - 9},${CHART.y0 - CHART.h - 20} ${CHART.x0 + 9},${CHART.y0 - CHART.h - 20}`}
                  fill="rgba(255,255,255,0.45)"
                />
              </>
            ) : null}

            <text
              x={CHART.x0 + 16}
              y={CHART.y0 - CHART.h - 44}
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={18}
              fontWeight={700}
            >
              score ↑
            </text>
            <text
              x={CHART.x0 + CHART.w + 30}
              y={CHART.y0 + 34}
              textAnchor="end"
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={18}
              fontWeight={700}
            >
              optimization pressure →
            </text>

            {/* Truth tick at top of y-axis */}
            {frame >= truthCue ? (
              <g>
                <line
                  x1={CHART.x0}
                  y1={py(0.97)}
                  x2={CHART.x0 + interpolate(
                    springAt(frame, fps, truthCue, { damping: 16, stiffness: 160, mass: 0.8 }),
                    [0, 1],
                    [0, 150]
                  )}
                  y2={py(0.97)}
                  stroke={TONE_STYLES.rose.main}
                  strokeWidth={3}
                  strokeDasharray="8 7"
                />
                <text
                  x={CHART.x0 + 164}
                  y={py(0.97) + 6}
                  fill={TONE_STYLES.rose.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={17}
                  fontWeight={800}
                  opacity={progressBetween(frame, truthCue + 4, truthCue + 16)}
                >
                  truth
                </text>
              </g>
            ) : null}

            {/* Proxy reward curve */}
            {proxyMaxX > 0.01 ? (
              <path
                d={proxyPath}
                fill="none"
                stroke={TONE_STYLES.amber.main}
                strokeWidth={5}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{ filter: `drop-shadow(0 0 10px ${TOKENS.colors.accentWarmGlow})` }}
              />
            ) : null}
            {axisP > 0.6 ? (
              <>
                <circle
                  cx={proxyTip.x}
                  cy={proxyTip.y}
                  r={18 + tipPulse * 16}
                  fill={TOKENS.colors.accentWarmGlow}
                  opacity={0.7 - tipPulse * 0.5}
                />
                <circle
                  cx={proxyTip.x}
                  cy={proxyTip.y}
                  r={8}
                  fill={TOKENS.colors.accentWarm}
                  stroke={TOKENS.colors.textPrimary}
                  strokeWidth={2}
                />
              </>
            ) : null}

            {/* Gold true-quality curve */}
            {frame >= blindCue && frame < fallsCue ? (
            <div
              style={{
                position: "absolute",
                left: px(0.42),
                top: py(proxyS(0.42)) + 26,
                ...pop(blindCue),
              }}
            >
              <Pill tone="rose" size="sm" style={{ fontSize: 15 }}>
                exploiting blind spots →
              </Pill>
            </div>
          ) : null}

          {frame >= fallsCue ? (
              <>
                <path
                  d={goldPath}
                  fill="none"
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ filter: `drop-shadow(0 0 10px ${TOKENS.colors.accentEmeraldGlow})` }}
                />
                {goldP < 0.99 ? (
                  <circle
                    cx={goldTip.x}
                    cy={goldTip.y}
                    r={7}
                    fill={TOKENS.colors.accentEmerald}
                    stroke={TOKENS.colors.textPrimary}
                    strokeWidth={2}
                  />
                ) : null}
                {frame >= fallsCue + 16 ? (
                  <>
                    <circle
                      cx={apexPos.x}
                      cy={apexPos.y}
                      r={14}
                      fill={TOKENS.colors.accentEmeraldGlow}
                      opacity={Math.min(1, pApex)}
                    />
                    <circle
                      cx={apexPos.x}
                      cy={apexPos.y}
                      r={8}
                      fill={TOKENS.colors.accentEmerald}
                      stroke={TOKENS.colors.textPrimary}
                      strokeWidth={2.5}
                    />
                  </>
                ) : null}
              </>
            ) : null}

            {/* Over-optimization bracket */}
            {frame >= fallsCue + 30 ? (
              <g opacity={Math.min(1, pBracket)}>
                <line
                  x1={bracketX}
                  y1={bracketTop}
                  x2={bracketX}
                  y2={bracketBottom}
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth={2.5}
                />
                <line
                  x1={bracketX - 9}
                  y1={bracketTop}
                  x2={bracketX + 9}
                  y2={bracketTop}
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth={2.5}
                />
                <line
                  x1={bracketX - 9}
                  y1={bracketBottom}
                  x2={bracketX + 9}
                  y2={bracketBottom}
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth={2.5}
                />
              </g>
            ) : null}
          </svg>

          {/* Curve labels as HTML for crisp pills */}
          {proxyMaxX > 0.12 ? (
            <div
              style={{
                position: "absolute",
                left: proxyLabelPos.x - 6,
                top: proxyLabelPos.y - 46,
                transform: `scale(${1 + proxyPulse * 0.14})`,
                transformOrigin: "left bottom",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "5px 12px",
                borderRadius: 999,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                boxShadow: `0 0 ${12 + proxyPulse * 22}px ${TOKENS.colors.accentWarmGlow}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
                whiteSpace: "nowrap",
              }}
            >
              proxy reward
            </div>
          ) : null}

          {frame >= blindCue && frame < fallsCue ? (
            <div
              style={{
                position: "absolute",
                left: px(0.42),
                top: py(proxyS(0.42)) + 26,
                ...pop(blindCue),
              }}
            >
              <Pill tone="rose" size="sm" style={{ fontSize: 15 }}>
                exploiting blind spots →
              </Pill>
            </div>
          ) : null}

          {frame >= fallsCue ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: px(0.16) + 14,
                  top: py(goldS(0.16)) - 16,
                  opacity: goldLabelOpacity,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  whiteSpace: "nowrap",
                }}
              >
                true quality (gold)
              </div>
              {frame >= fallsCue + 16 ? (
                <div
                  style={{
                    position: "absolute",
                    left: apexPos.x + 20,
                    top: apexPos.y - 46,
                    ...pop(fallsCue + 18),
                  }}
                >
                  <Pill tone="emerald" size="sm" style={{ fontSize: 15 }}>
                    peak quality
                  </Pill>
                </div>
              ) : null}
              {frame >= fallsCue + 30 ? (
                <div
                  style={{
                    position: "absolute",
                    left: bracketX + 14,
                    top: (bracketTop + bracketBottom) / 2 - 17,
                    opacity: Math.min(1, pBracket),
                    padding: "6px 12px",
                    borderRadius: 10,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    whiteSpace: "nowrap",
                  }}
                >
                  over-optimization
                </div>
              ) : null}
            </>
          ) : null}

          {/* Mock critic stamp card */}
          {frame >= criticCue ? (
            <div
              style={{
                position: "absolute",
                left: 1318,
                top: 286,
                width: 414,
                height: 190,
                opacity: Math.min(1, pCritic),
                transform: `translateY(${interpolate(pCritic, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card
                tone="rose"
                padding={0}
                style={{
                  width: 414,
                  height: 190,
                  padding: "18px 22px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  ANSWER UNDER TEST
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 23,
                    fontWeight: 700,
                    lineHeight: 1.22,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  “Purple elephant seven banana…”
                </span>
                <div
                  style={{
                    marginTop: "auto",
                    alignSelf: "flex-start",
                    opacity: Math.min(1, pStamp),
                    transform: `rotate(-4deg) scale(${interpolate(pStamp, [0, 1], [1.5, 1])})`,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 16px",
                      borderRadius: 10,
                      border: `2.5px solid ${TOKENS.colors.accentRose}`,
                      color: TOKENS.colors.accentRose,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      letterSpacing: "0.02em",
                      backgroundColor: "rgba(251,113,133,0.12)",
                    }}
                  >
                    scores 9.8 / 10
                  </span>
                </div>
              </Card>
            </div>
          ) : null}

          {/* REWARD HACKING label */}
          {frame >= actionCue ? (
            <div
              style={{
                position: "absolute",
                left: 1318,
                top: 118,
                width: 414,
                opacity: Math.min(1, pHacking),
                transform: `translateY(${interpolate(pHacking, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 46,
                    borderRadius: 3,
                    backgroundColor: TOKENS.colors.accentRose,
                    boxShadow: `0 0 18px ${TOKENS.colors.accentRoseGlow}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 42,
                    fontWeight: 800,
                    letterSpacing: "-0.01em",
                    color: TOKENS.colors.accentRose,
                    lineHeight: 1,
                  }}
                >
                  REWARD HACKING
                </span>
              </div>
            </div>
          ) : null}

          {/* Goodhart caveat note */}
          {frame >= goodhartCue ? (
            <div
              style={{
                position: "absolute",
                left: 468,
                top: 852,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 42,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                opacity: Math.min(1, pGoodhart),
                transform: `rotate(-1.2deg) translateY(${interpolate(pGoodhart, [0, 1], [10, 0])}px)`,
                whiteSpace: "nowrap",
              }}
            >
              Goodhart's law: the measure becomes the target
            </div>
          ) : null}

          {/* Source tag */}
          <div
            style={{
              position: "absolute",
              left: CHART.x0,
              top: 914,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 600,
              color: TOKENS.colors.textMuted,
            }}
          >
            source: Gao et al., 2023 (reward-model overoptimization)
          </div>

        </div>
      </SceneBeat>

      {/* ===================== BEAT 2 — Three levers to keep optimization honest ===================== */}
      <SceneBeat window={window2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Title + lever row wrapper — starts centered vertically, glides up when Alignment Tax enters */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${topGroupY}px)`,
            }}
          >
          {/* Title + underline */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 54,
              width: 1760,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <SectionTitle
              title="Three levers to keep it honest"
              tone="amber"
              style={{ marginBottom: 8 }}
            />
            <div
              style={{
                width: 210,
                height: 5,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accentWarm,
                boxShadow: `0 0 16px ${TOKENS.colors.accentWarmGlow}`,
                transformOrigin: "center",
                transform: `scaleX(${interpolate(pLevers, [0, 1], [0, 1])})`,
              }}
            />
          </div>

          {/* Lever cards row */}
          <div
            style={{
              position: "absolute",
              left: 100,
              top: 224,
              width: 1560,
              height: 350,
              display: "flex",
              gap: 30,
              transform: `translateX(${rowShift}px)`,
            }}
          >
            {LEVERS.map((lever, i) => {
              const cue = leverCues[i];
              const p = leverSprings[i];
              const t = TONE_STYLES[lever.tone];
              return (
                <div key={lever.n} style={{ width: 500, height: 350, flexShrink: 0 }}>
                  {frame >= cue ? (
                    <div
                      style={{
                        width: 500,
                        height: 350,
                        opacity: Math.min(1, p),
                        transform: `translateY(${interpolate(p, [0, 1], [28, 0])}px) scale(${interpolate(
                          p,
                          [0, 1],
                          [0.93, 1]
                        )})`,
                        transformOrigin: "50% 60%",
                      }}
                    >
                      <Card
                        tone={lever.tone}
                        padding={0}
                        style={{
                          width: 500,
                          height: 350,
                          padding: "24px 26px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          gap: 12,
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 15,
                              fontWeight: 800,
                              letterSpacing: "0.12em",
                              color: t.main,
                            }}
                          >
                            LEVER {lever.n}
                          </span>
                          <span
                            style={{
                              width: 10,
                              height: 10,
                              borderRadius: "50%",
                              backgroundColor: t.main,
                              boxShadow: `0 0 14px ${t.glow}`,
                            }}
                          />
                        </div>
                        <div
                          style={{
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 33,
                            fontWeight: 700,
                            lineHeight: 1.14,
                            letterSpacing: "-0.01em",
                            color: TOKENS.colors.textPrimary,
                            minHeight: 76,
                          }}
                        >
                          {lever.title}
                        </div>

                        {lever.kind === "leash" ? (
                          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
                            <svg width={440} height={86} viewBox="0 0 440 86">
                              <line
                                x1={56}
                                y1={42}
                                x2={384}
                                y2={42}
                                stroke="rgba(255,255,255,0.16)"
                                strokeWidth={8}
                                strokeLinecap="round"
                              />
                              <line
                                x1={56}
                                y1={42}
                                x2={220}
                                y2={42}
                                stroke={TONE_STYLES.cyan.main}
                                strokeWidth={4}
                                strokeLinecap="round"
                              />
                              <circle cx={56} cy={42} r={22} fill={TOKENS.colors.surface} stroke={TONE_STYLES.cyan.main} strokeWidth={2.5} />
                              <text x={56} y={48} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                                πθ
                              </text>
                              <circle cx={384} cy={42} r={22} fill={TOKENS.colors.surface} stroke={TONE_STYLES.cyan.main} strokeWidth={2.5} />
                              <text x={384} y={48} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>
                                ref
                              </text>
                              <circle cx={220} cy={42} r={9} fill={TOKENS.colors.accentWarm} />
                              <text x={220} y={78} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700}>
                                β = leash strength
                              </text>
                            </svg>
                            <span style={{ fontSize: 18, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>
                              limits how far the policy can wander from its reference.
                            </span>
                          </div>
                        ) : null}

                        {lever.kind === "refresh" ? (
                          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 4 }}>
                            <svg width={144} height={118} viewBox="0 0 144 118" style={{ flexShrink: 0 }}>
                              <g transform={`rotate(${refreshSpinDeg} 72 60)`}>
                                <path
                                  d="M 116 46 A 46 46 0 1 0 122 74"
                                  fill="none"
                                  stroke={TONE_STYLES.amber.main}
                                  strokeWidth={7}
                                  strokeLinecap="round"
                                />
                                <polygon points="122,32 138,62 106,62" fill={TONE_STYLES.amber.main} />
                              </g>
                              <text x={72} y={68} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                                loop
                              </text>
                            </svg>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                              <span
                                style={{
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 15,
                                  fontWeight: 800,
                                  letterSpacing: "0.06em",
                                  color: TOKENS.colors.accentWarm,
                                }}
                              >
                                ITERATED ONLINE LOOP
                              </span>
                              <span style={{ fontSize: 18, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>
                                keep labelling the policy's newest tricks with fresh preferences.
                              </span>
                            </div>
                          </div>
                        ) : null}

                        {lever.kind === "mix" ? (
                          <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                              <Pill tone="emerald" size="md" style={{ fontSize: 18 }}>
                                PPO-ptx
                              </Pill>
                              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                                reward loss + pretraining loss
                              </span>
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span style={{ width: 128, fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                                  preference
                                </span>
                                <div style={{ flex: 1, height: 12, borderRadius: 999, backgroundColor: "rgba(245,158,11,0.28)", border: `1px solid ${TONE_STYLES.amber.border}` }} />
                              </div>
                              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                                <span style={{ width: 128, fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                                  pretraining
                                </span>
                                <div style={{ flex: 1, height: 12, borderRadius: 999, backgroundColor: "rgba(52,211,153,0.3)", border: `1px solid ${TONE_STYLES.emerald.border}` }} />
                              </div>
                            </div>
                            <span style={{ fontSize: 18, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>
                              add pretraining gradients back into the updates.
                            </span>
                          </div>
                        ) : null}
                      </Card>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          </div>

          {/* Alignment-tax meter — enters fresh on "tax" (no premature spoiler at frame 0) */}
          {frame >= taxCue ? (
          <div
            style={{
              position: "absolute",
              left: 280,
              top: 634,
              width: 1200,
              height: 196,
              opacity: Math.min(1, pTax),
              transform: `translateY(${interpolate(pTax, [0, 1], [28, 0])}px)`,
            }}
          >
            <Card
              tone="rose"
              padding={0}
              style={{
                width: 1200,
                height: 196,
                padding: "20px 28px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 16 }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    ALIGNMENT TAX
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    benchmark scores dip after tuning
                  </span>
                </div>
                {frame >= taxCue ? (
                  <span
                    style={{
                      ...pop(taxCue),
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    SQuAD · HellaSwag
                  </span>
                ) : null}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    flex: 1,
                    height: 26,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.07)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.max(0, Math.min(100, fillPct))}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: meterTone.main,
                      boxShadow: `0 0 18px ${meterTone.glow}`,
                    }}
                  />
                </div>
                <span
                  style={{
                    width: 96,
                    textAlign: "right",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 28,
                    fontWeight: 800,
                    color: meterTone.main,
                  }}
                >
                  {Math.round(fillPct)}%
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", minHeight: 34 }}>
                <span
                  style={{
                    fontSize: 17,
                    color: TOKENS.colors.textSecondary,
                    opacity: frame >= taxCue ? progressBetween(frame, taxCue, taxCue + 14) : 0,
                  }}
                >
                  {frame >= mixingCue
                    ? "mixing pretraining back in (PPO-ptx) recovers most of the loss"
                    : "standard benchmarks quietly regress after preference tuning"}
                </span>
                {frame >= recoveredCue ? (
                  <span
                    style={{
                      display: "inline-block",
                      opacity: Math.min(1, pRecoveredBadge),
                      transform: `scale(${interpolate(pRecoveredBadge, [0, 1], [0.7, 1])})`,
                    }}
                  >
                    <Pill tone="emerald" size="sm" style={{ fontSize: 16 }}>
                      ✓ most of the regression recovered
                    </Pill>
                  </span>
                ) : null}
              </div>
            </Card>
          </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
