import React from "react";
import {
  ArrowRight,
  Gauge,
  MessageSquare,
  RefreshCw,
  ThumbsUp,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { timeline } from "../../lib/timeline";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, sceneWindow, springAt } from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type ChipSpec = {
  n: string;
  title: string;
  sub: string;
  tone: SemanticTone;
  Icon: React.FC<{ size?: number; color?: string; strokeWidth?: number }>;
};

const PIPELINE: ChipSpec[] = [
  { n: "01", title: "Demonstrations", sub: "human-written answers", tone: "cyan", Icon: MessageSquare },
  { n: "02", title: "Preferences", sub: "which reply is better?", tone: "amber", Icon: ThumbsUp },
  { n: "03", title: "Reward model", sub: "predicts a score", tone: "amber", Icon: Gauge },
  { n: "04", title: "Policy", sub: "learns to earn it", tone: "cyan", Icon: RefreshCw },
];

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const smallerCue = cueFrame(clip, "smaller", 106, chapter.startFrame);
  const preferredCue = cueFrame(clip, "preferred", 326, chapter.startFrame);
  const architectureCue = cueFrame(clip, "architecture", 471, chapter.startFrame);
  const pretrainingCue = cueFrame(clip, "pretraining", 503, chapter.startFrame);
  const stageCue = cueFrame(clip, "stage", 605, chapter.startFrame, 0);
  const feedbackCue = cueFrame(clip, "feedback", 635, chapter.startFrame, 0);
  const calledCue = cueFrame(clip, "called", 689, chapter.startFrame);
  const recipeCue = cueFrame(clip, "recipe", 770, chapter.startFrame);
  const assistantsCue = cueFrame(clip, "assistants", 831, chapter.startFrame);
  const demosCue = cueFrame(clip, "demonstrations", 902, chapter.startFrame);
  const prefsCue = cueFrame(clip, "preferences", 931, chapter.startFrame);
  const rewardCue = cueFrame(clip, "reward", 957, chapter.startFrame);
  const policyCue = cueFrame(clip, "policy", 992, chapter.startFrame);
  const earnCue = cueFrame(clip, "earn", 1019, chapter.startFrame);
  const scoreCue = cueFrame(clip, "score", 1030, chapter.startFrame);
  const instructCue = cueFrame(clip, "Instruct", 237, chapter.startFrame);
  const billionCue = cueFrame(clip, "billion", 187, chapter.startFrame, 0);
  const largerParamsCue = cueFrame(clip, "175", 400, chapter.startFrame);
  const paramsCue = cueFrame(clip, "parameters", 430, chapter.startFrame);

  const chipCues = [demosCue, prefsCue, rewardCue, policyCue];

  const window = sceneWindow(frame, beat.start, beat.end, { fadeInFrames: 0, keepAtEnd: true });

  const rise = (start: number, distance = 18) => {
    const p = springAt(frame, fps, start);
    return {
      opacity: p,
      transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px)`,
    };
  };
  const pop = (start: number) => {
    const p = springAt(frame, fps, start, { damping: 14, stiffness: 200, mass: 0.7 });
    return {
      display: "inline-block",
      opacity: Math.min(1, p),
      transform: `scale(${interpolate(p, [0, 1], [0.82, 1])})`,
    };
  };

  const barDraw = interpolate(frame, [0, 16], [0.94, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pSmall = springAt(frame, fps, smallerCue, { damping: 13, stiffness: 190, mass: 0.7 });
  const pDim = springAt(frame, fps, smallerCue + 4);
  const pPref = springAt(frame, fps, preferredCue, { damping: 13, stiffness: 210, mass: 0.7 });
  const pRecipe = springAt(frame, fps, recipeCue, { damping: 17, stiffness: 120, mass: 0.9 });
  const pNo = springAt(frame, fps, scoreCue, { damping: 15, stiffness: 170, mass: 0.8 });

  const collapseScale = interpolate(pRecipe, [0, 1], [1, 0.72]);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="slide" from={smallerCue} volume={0.22} durationInFrames={32} />
      <Sfx name="pop-in" from={preferredCue} volume={0.3} />
      <Sfx name="click-subtle" from={architectureCue} volume={0.2} durationInFrames={28} />
      <Sfx name="chime-positive" from={recipeCue} durationInFrames={36} volume={0.24} />
      {chipCues.map((cue, i) => (
        <Sfx key={i} name="tick-digital" from={cue} volume={0.26} />
      ))}
      <Sfx name="data-blip" from={earnCue} volume={0.22} />
      <Sfx name="pop-in" from={scoreCue} volume={0.22} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Title */}
          <div style={{ position: "absolute", left: 0, top: 14, width: "100%", display: "flex", justifyContent: "center" }}>
            <SectionTitle title={timeline.title} tone="cyan" style={{ marginBottom: 0 }} />
          </div>

          {/* Comparison + stage card group — collapses upward once the pipeline enters */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transformOrigin: "50% 110px",
              transform: `scale(${collapseScale})`,
            }}
          >
            {/* 1.3B cyan bar (sliver) */}
            {pSmall > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 240,
                  top: 142,
                  width: 14,
                  height: 76,
                  borderRadius: 7,
                  backgroundColor: TOKENS.colors.accent,
                  boxShadow: `0 0 26px ${TOKENS.colors.accentGlow}`,
                  border: `1.5px solid ${TOKENS.colors.accent}`,
                  transform: `scaleY(${interpolate(pSmall, [0, 1], [0.1, 1])})`,
                }}
              />
            ) : null}

            {/* Small model label */}
            <div style={{ position: "absolute", left: 276, top: 152, display: "flex", alignItems: "baseline", gap: 12 }}>
              {frame >= billionCue ? (
                <span
                  style={{
                    ...rise(billionCue, 12),
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 38,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    letterSpacing: "-0.02em",
                  }}
                >
                  1.3B
                </span>
              ) : null}
              {frame >= instructCue ? (
                <span
                  style={{
                    ...rise(instructCue, 12),
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  InstructGPT
                </span>
              ) : null}
            </div>

            {/* 100× dimension line */}
            <div style={{ position: "absolute", left: 254, top: 248, width: 1286, height: 2, display: "flex", alignItems: "center" }}>
              <div
                style={{
                  width: "100%",
                  height: 2,
                  backgroundColor: TONE_STYLES.amber.main,
                  opacity: 0.7,
                  transformOrigin: "left center",
                  transform: `scaleX(${interpolate(pDim, [0, 1], [0, 1])})`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: -1,
                  top: -6,
                  width: 2,
                  height: 14,
                  backgroundColor: TONE_STYLES.amber.main,
                  opacity: pDim,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  right: -1,
                  top: -6,
                  width: 2,
                  height: 14,
                  backgroundColor: TONE_STYLES.amber.main,
                  opacity: pDim,
                }}
              />
            </div>
            {pDim > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 760,
                  top: 206,
                  width: 280,
                  display: "flex",
                  justifyContent: "center",
                  opacity: pDim,
                }}
              >
                <Pill tone="amber" size="sm" style={{ fontSize: 22 }}>
                  100× smaller
                </Pill>
              </div>
            ) : null}

            {/* GPT-3 amber bar */}
            <div
              style={{
                position: "absolute",
                left: 240,
                top: 282,
                width: 1300,
                height: 100,
                borderRadius: 18,
                border: `2px solid ${TONE_STYLES.amber.main}`,
                background: "linear-gradient(90deg, rgba(245,158,11,0.24), rgba(245,158,11,0.05))",
                boxShadow: "0 18px 40px rgba(0,0,0,0.3)",
                transformOrigin: "left center",
                transform: `scaleX(${barDraw})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 32px",
                boxSizing: "border-box",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.01em",
                }}
              >
                GPT-3
              </span>
              {frame >= largerParamsCue ? (
                <span style={rise(largerParamsCue, 10)}>
                  <Pill tone="amber" size="md">
                    175B parameters
                  </Pill>
                </span>
              ) : null}
            </div>

            {/* Verdict pill */}
            {frame >= preferredCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 410,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  opacity: Math.min(1, pPref),
                  transform: `scale(${interpolate(pPref, [0, 1], [0.7, 1])})`,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 30px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TONE_STYLES.emerald.main}`,
                    boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}`,
                    color: TONE_STYLES.emerald.main,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                  }}
                >
                  <span>✓</span>
                  <span style={{ color: TOKENS.colors.textPrimary }}>
                    human raters preferred the 100× smaller model
                  </span>
                </div>
              </div>
            ) : null}

            {/* Footnote */}
            {frame >= paramsCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 486,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  ...rise(paramsCue, 10),
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    color: TOKENS.colors.textSecondary,
                    letterSpacing: "0.01em",
                  }}
                >
                  175B InstructGPT vs 175B GPT-3: 85% ± 3% win rate (Ouyang et al., 2022)
                </span>
              </div>
            ) : null}

            {/* Same architecture / pretraining tags */}
            {frame >= architectureCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 532,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  gap: 18,
                }}
              >
                <span style={pop(architectureCue)}>
                  <Pill tone="cyan" size="md" style={{ fontSize: 21 }}>
                    same architecture
                  </Pill>
                </span>
                {frame >= pretrainingCue ? (
                  <span style={pop(pretrainingCue + 4)}>
                    <Pill tone="amber" size="md" style={{ fontSize: 21 }}>
                      same pretraining data
                    </Pill>
                  </span>
                ) : null}
              </div>
            ) : null}

            {/* "+1 final stage" card */}
            {frame >= stageCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 350,
                  top: 598,
                  width: 1060,
                  height: 112,
                  ...rise(stageCue, 22),
                }}
              >
                <Card
                  tone="amber"
                  padding={0}
                  style={{
                    height: 112,
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    padding: "0 28px",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      width: 66,
                      height: 66,
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 23,
                      fontWeight: 800,
                      color: TONE_STYLES.amber.main,
                      flexShrink: 0,
                    }}
                  >
                    +1
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 30,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      one final training stage
                    </span>
                    {frame >= feedbackCue ? (
                      <span
                        style={{
                          ...rise(feedbackCue, 8),
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 700,
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        built on human feedback
                      </span>
                    ) : null}
                  </div>
                  {frame >= calledCue ? (
                    <div
                      style={{
                        ...rise(calledCue, 10),
                        textAlign: "right",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        lineHeight: 1.35,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                      }}
                    >
                      RLHF =
                      <br />
                      Reinforcement Learning
                      <br />
                      from Human Feedback
                    </div>
                  ) : null}
                </Card>
              </div>
            ) : null}
          </div>

          {/* Pipeline strip (phase 2) */}
          {frame >= recipeCue ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 562,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 18,
                  ...rise(recipeCue, 14),
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  The RLHF recipe
                </span>
                {frame >= assistantsCue ? (
                  <span style={pop(assistantsCue)}>
                    <Pill tone="emerald" size="sm" style={{ fontSize: 16 }}>
                      text predictors → assistants
                    </Pill>
                  </span>
                ) : null}
              </div>

              {PIPELINE.map((chip, i) => {
                const cue = chipCues[i];
                if (frame < cue) {
                  return null;
                }
                const s = springAt(frame, fps, cue, { damping: 15, stiffness: 190, mass: 0.75 });
                const t = TONE_STYLES[chip.tone];
                const left = 144 + i * 384;
                const Icon = chip.Icon;
                return (
                  <React.Fragment key={chip.title}>
                    {i > 0 ? (
                      <div
                        style={{
                          position: "absolute",
                          left: left - 58,
                          top: 674,
                          width: 44,
                          height: 42,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          opacity: Math.min(1, s),
                        }}
                      >
                        <ArrowRight size={30} color={TONE_STYLES.amber.main} strokeWidth={2.6} />
                      </div>
                    ) : null}
                    <div
                      style={{
                        position: "absolute",
                        left,
                        top: 620,
                        width: 320,
                        height: 150,
                        opacity: Math.min(1, s),
                        transform: `translateY(${interpolate(s, [0, 1], [26, 0])}px) scale(${interpolate(
                          s,
                          [0, 1],
                          [0.88, 1]
                        )})`,
                      }}
                    >
                      <Card
                        tone={chip.tone}
                        glow={i === 3 && frame >= earnCue}
                        padding={0}
                        style={{
                          width: 320,
                          height: 150,
                          padding: "18px 20px",
                          boxSizing: "border-box",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 15,
                              fontWeight: 800,
                              color: t.main,
                              letterSpacing: "0.08em",
                            }}
                          >
                            {chip.n}
                          </span>
                          <Icon size={26} color={t.main} strokeWidth={2.2} />
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 28,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                              lineHeight: 1.15,
                            }}
                          >
                            {chip.title}
                          </div>
                          <div
                            style={{
                              marginTop: 6,
                              fontSize: 17,
                              color: TOKENS.colors.textSecondary,
                              lineHeight: 1.25,
                            }}
                          >
                            {chip.sub}
                          </div>
                        </div>
                      </Card>
                    </div>
                  </React.Fragment>
                );
              })}

              {/* Policy "earns its score" pill */}
              {frame >= earnCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 1356,
                    top: 780,
                    width: 200,
                    display: "flex",
                    justifyContent: "center",
                    ...pop(earnCue),
                  }}
                >
                  <Pill tone="emerald" size="sm" style={{ fontSize: 17 }}>
                    ↻ earns its score
                  </Pill>
                </div>
              ) : null}
            </>
          ) : null}

          {/* Handwritten caveat */}
          {frame >= scoreCue ? (
            <div
              style={{
                position: "absolute",
                left: 148,
                top: 794,
                opacity: Math.min(1, pNo),
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 44,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                transform: `rotate(-2.5deg) translateY(${interpolate(pNo, [0, 1], [12, 0])}px)`,
              }}
            >
              no hand-coded reward!
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
