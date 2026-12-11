import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const coffeeCue = cueFrame(clip, "coffee", 104, chapter.startFrame);
  const explodesCue = cueFrame(clip, "explodes", 644, chapter.startFrame);
  const recoverCue = cueFrame(clip, "recover", 788, chapter.startFrame);
  const rarelyCue = cueFrame(clip, "rarely", 833, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const coffeeP = springAt(frame, fps, coffeeCue);
  const statusP = springAt(frame, fps, coffeeCue + 6);
  const railP = springAt(frame, fps, explodesCue);
  const spurP = progressBetween(frame, explodesCue + 8, explodesCue + 90);
  const stampP = springAt(frame, fps, recoverCue);
  const switchPulse = frame >= rarelyCue ? ((frame - rarelyCue) % 45) / 45 : 0;
  const switchP = springAt(frame, fps, rarelyCue);

  const termX = interpolate(coffeeP, [0, 1], [300, 0]);
  const termY = interpolate(coffeeP, [0, 1], [260, 0]);
  const stepRunP = progressBetween(frame, coffeeCue, explodesCue);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="rose">
      <Sfx name="pop-in" from={coffeeCue} volume={0.32} />
      <Sfx name="glitch-short" from={explodesCue} volume={0.36} />
      <Sfx name="thud-low" from={recoverCue} volume={0.34} />
      <Sfx name="magnetic-snap" from={rarelyCue} volume={0.34} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Terminal — starts centered, glides up-left on "coffee" */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 36,
              width: 1020,
              transform: `translate(${termX}px, ${termY}px)`,
            }}
          >
            <Card tone="cyan" padding={28}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ display: "flex", gap: 7 }}>
                  {[ROSE, AMBER, EMERALD].map((c) => (
                    <span
                      key={c}
                      style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: c }}
                    />
                  ))}
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  AUTONOMOUS REFACTOR · STEP 1 → 80
                </span>
                <Pill tone="emerald" size="sm">
                  RUNNING
                </Pill>
              </div>
              <div
                style={{
                  position: "relative",
                  marginTop: 30,
                  height: 66,
                  borderRadius: 14,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  padding: "0 22px",
                  gap: 0,
                }}
              >
                <div style={{ height: 8, flex: 1, borderRadius: 999, backgroundColor: EMERALD }} />
                <div
                  style={{
                    position: "absolute",
                    left: `calc(22px + ${stepRunP * 78}%)`,
                    top: 24,
                    width: 18,
                    height: 18,
                    borderRadius: 999,
                    backgroundColor: AMBER,
                    border: `3px solid ${TOKENS.colors.textPrimary}`,
                    boxShadow: `0 0 14px ${TONE_STYLES.amber.glow}`,
                    transform: "translateX(-9px)",
                  }}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    color: EMERALD,
                    marginLeft: 14,
                    whiteSpace: "nowrap",
                  }}
                >
                  ✓ steps passing
                </span>
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                $ agent run --task refactor-all &nbsp;·&nbsp; you grab coffee…
              </div>
            </Card>
          </div>

          {/* Split status — 40m later */}
          {statusP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1100,
                top: 36,
                width: 620,
                opacity: statusP,
                transform: `translateY(${interpolate(statusP, [0, 1], [26, 0])}px) scale(${interpolate(
                  statusP,
                  [0, 1],
                  [0.92, 1]
                )})`,
              }}
            >
              <Card tone="rose" glow padding={28}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  40 MINUTES LATER
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 40,
                    fontWeight: 800,
                    color: ROSE,
                  }}
                >
                  ✕ 14 failing tests
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  half-finished files everywhere
                </div>
                <div
                  style={{
                    marginTop: 20,
                    width: "fit-content",
                    maxWidth: "100%",
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${EMERALD}`,
                    borderRadius: "20px 20px 20px 6px",
                    padding: "14px 22px",
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: EMERALD,
                  }}
                >
                  “All done!” ✓
                </div>
              </Card>
            </div>
          ) : null}

          {/* Rail split diagram */}
          {railP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 430,
                width: 1680,
                opacity: railP,
                transform: `translateY(${interpolate(railP, [0, 1], [30, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "baseline",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  TRAJECTORY RAIL · TRAVERSE · 2,518 RUNS
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  next-step error rate
                </span>
              </div>
              <svg width={1680} height={380} viewBox="0 0 1680 380">
                {/* main emerald track */}
                <line x1={30} y1={120} x2={1650} y2={120} stroke={EMERALD} strokeWidth={7} strokeLinecap="round" />
                {/* ties */}
                {Array.from({ length: 17 }, (_, i) => 70 + i * 95).map((x) => (
                  <line key={x} x1={x} y1={104} x2={x} y2={136} stroke={EMERALD} strokeWidth={3} opacity={0.45} />
                ))}
                {/* step ticks */}
                {[1, 8, 40, 80].map((s, i) => {
                  const x = [80, 330, 900, 1560][i];
                  return (
                    <g key={s}>
                      <circle cx={x} cy={120} r={10} fill={TOKENS.colors.background} stroke={EMERALD} strokeWidth={4} />
                      <text x={x} y={162} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={19}>
                        STEP {s}
                      </text>
                    </g>
                  );
                })}
                {/* rose spur */}
                <SvgPathDraw
                  d="M 330 120 C 620 130, 820 260, 1180 300 L 1620 312"
                  progress={spurP}
                  tone="rose"
                  strokeWidth={7}
                />
                <text x={860} y={92} textAnchor="middle" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={23} fontWeight={700}>
                  clean step → 3.0% error
                </text>
                {spurP > 0.6 ? (
                  <text x={1240} y={272} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={25} fontWeight={800}>
                    bad step → 40.4% · 13.5× SPIKE
                  </text>
                ) : null}
                {/* early switch spotlight */}
                {switchP > 0.01 ? (
                  <g opacity={switchP}>
                    <circle cx={330} cy={120} r={16 + switchPulse * 16} fill="none" stroke={AMBER} strokeWidth={3} opacity={1 - switchPulse * 0.6} />
                    <circle cx={330} cy={120} r={12} fill={AMBER} />
                    <text x={330} y={196} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                      STEP 8 · EARLY SWITCH
                    </text>
                  </g>
                ) : null}
              </svg>
            </div>
          ) : null}

          {/* Never-recover stamp */}
          {stampP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 70,
                top: 640,
                opacity: stampP,
                transform: `rotate(-6deg) scale(${interpolate(stampP, [0, 1], [1.5, 1])})`,
                border: `4px solid ${ROSE}`,
                borderRadius: 18,
                padding: "14px 26px",
                backgroundColor: "rgba(251, 113, 133, 0.12)",
                boxShadow: `0 0 36px ${TONE_STYLES.rose.glow}`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 40,
                  fontWeight: 900,
                  color: ROSE,
                  letterSpacing: "0.02em",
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
