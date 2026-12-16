import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const PILLARS: Array<{
  index: string;
  label: string;
  title: string;
  caption: string;
  tone: SemanticTone;
}> = [
  {
    index: "01",
    label: "IMITATE",
    title: "Learn from demonstrations",
    caption: "Pretraining → SFT demonstrations",
    tone: "cyan",
  },
  {
    index: "02",
    label: "RANK & REINFORCE",
    title: "Learn from comparisons",
    caption: "preferences → reward model → PPO + KL leash",
    tone: "amber",
  },
  {
    index: "03",
    label: "SIMPLIFY",
    title: "Fold it into one loss",
    caption: "DPO: one classification loss on preference pairs",
    tone: "emerald",
  },
];

const PIPELINE: Array<{ label: string; tone: SemanticTone }> = [
  { label: "SFT", tone: "cyan" },
  { label: "RM", tone: "amber" },
  { label: "PPO + KL", tone: "amber" },
  { label: "DPO", tone: "emerald" },
];

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];

  // ---------- Paragraph 12 cues ----------
  const pretrainingCue = cueFrame(clip, "Pretraining", 70, chapter.startFrame);
  const imitateCue = cueFrame(clip, "imitate", 204, chapter.startFrame);
  const tasteCue = cueFrame(clip, "taste", 349, chapter.startFrame);
  const reinforcementCue = cueFrame(clip, "reinforcement", 388, chapter.startFrame);
  const leashCue = cueFrame(clip, "leash", 530, chapter.startFrame);
  const simplerCue = cueFrame(clip, "simpler", 698, chapter.startFrame);
  const handCue = cueFrame(clip, "hand", 799, chapter.startFrame);
  const compareCue = cueFrame(clip, "compare", 860, chapter.startFrame);
  const learnCue = cueFrame(clip, "learn", 900, chapter.startFrame, 0);

  const window = sceneWindow(frame, 0, chapter.durationInFrames, {
    fadeInFrames: 0,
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

  // ---------- Pillar state ----------
  const pPillar1 = springAt(frame, fps, pretrainingCue, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });
  const pImitate = springAt(frame, fps, imitateCue, {
    damping: 15,
    stiffness: 175,
    mass: 0.8,
  });
  const pPillar2 = springAt(frame, fps, tasteCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const pReinforce = springAt(frame, fps, reinforcementCue, {
    damping: 15,
    stiffness: 175,
    mass: 0.8,
  });
  const pLeash = springAt(frame, fps, leashCue, { damping: 15, stiffness: 175, mass: 0.8 });
  const pPillar3 = springAt(frame, fps, simplerCue, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });

  // Self-centering 3-column wrapper: 1 centered → 2 centered → 3 centered
  const tasteC = clamp01(pPillar2);
  const simplerC = clamp01(pPillar3);
  const wrapperShift = interpolate(simplerC, [0, 1], [
    interpolate(tasteC, [0, 1], [544, 272]),
    0,
  ]);

  // ---------- Banner / pipeline state ----------
  const pBanner = springAt(frame, fps, handCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const pCaveat = springAt(frame, fps, handCue + 4, {
    damping: 15,
    stiffness: 175,
    mass: 0.8,
  });
  const pCompare = springAt(frame, fps, compareCue, { damping: 15, stiffness: 175, mass: 0.8 });
  const learnPulse =
    frame >= learnCue ? 1 + Math.sin(Math.min(Math.PI, (frame - learnCue) * 0.22)) * 0.04 : 1;
  const pipelineStart = compareCue + 8;
  const pipelineFade = progressBetween(frame, pipelineStart, pipelineStart + 12);
  const reinforceGlow = frame >= reinforcementCue ? clamp01(pReinforce) : 0;
  const leashLift = frame >= leashCue ? clamp01(pLeash) : 0;

  // Vertical centering progression: title centered → pillars centered → full recap stack
  const stackOffsetY = interpolate(clamp01(pBanner), [0, 1], [
    interpolate(clamp01(pPillar1), [0, 1], [160, 64]),
    0,
  ]);

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="cyan">
      {/* ---------- SFX ---------- */}
      <Sfx name="slide" from={pretrainingCue} volume={0.2} durationInFrames={28} />
      <Sfx name="pop-in" from={tasteCue} volume={0.28} />
      <Sfx name="pop-in" from={simplerCue} volume={0.28} />
      <Sfx name="chime-positive" from={handCue} volume={0.26} durationInFrames={36} />

      <SceneBeat window={window}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxSizing: "border-box",
            padding: "44px 0 0",
            transform: `translateY(${stackOffsetY}px)`,
          }}
        >
          {/* ---------- Title ---------- */}
          <SectionTitle
            eyebrow="RECAP · THE WHOLE LOOP"
            title="RLHF in three moves"
            tone="amber"
            align="center"
            style={{ marginBottom: 0 }}
          />

          {/* ---------- Three pillars ---------- */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 438,
              marginTop: 30,
              flexShrink: 0,
              overflow: "visible",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 76,
                top: 0,
                width: 1608,
                height: 438,
                display: "flex",
                gap: 24,
                transform: `translateX(${wrapperShift}px)`,
              }}
            >
              {/* ---------- Pillar 1: Imitate ---------- */}
              <div style={{ width: 520, height: 438, flexShrink: 0 }}>
                {frame >= pretrainingCue ? (
                  <div
                    style={{
                      width: 520,
                      height: 438,
                      opacity: Math.min(1, pPillar1),
                      transform: `translateY(${interpolate(pPillar1, [0, 1], [26, 0])}px) scale(${interpolate(
                        pPillar1,
                        [0, 1],
                        [0.93, 1]
                      )})`,
                      transformOrigin: "50% 60%",
                    }}
                  >
                    <Card
                      tone="cyan"
                      padding={0}
                      style={{
                        width: 520,
                        height: 438,
                        padding: "24px 26px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span
                          style={{
                            width: 52,
                            height: 52,
                            borderRadius: 16,
                            backgroundColor: TONE_STYLES.cyan.bg,
                            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 21,
                            fontWeight: 800,
                            color: TOKENS.colors.accent,
                          }}
                        >
                          {PILLARS[0].index}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 800,
                            letterSpacing: "0.12em",
                            color: TOKENS.colors.accent,
                          }}
                        >
                          {PILLARS[0].label}
                        </span>
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 32,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          letterSpacing: "-0.01em",
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {PILLARS[0].title}
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 4 }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                            padding: "12px 16px",
                            borderRadius: 16,
                            backgroundColor: TOKENS.colors.surfaceMuted,
                            border: `1px solid ${TOKENS.colors.border}`,
                          }}
                        >
                          <Pill tone="cyan" size="sm" style={{ fontSize: 14, flexShrink: 0 }}>
                            PRETRAINING
                          </Pill>
                          <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary, lineHeight: 1.25 }}>
                            raw knowledge
                          </span>
                        </div>
                        {frame >= imitateCue ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 12,
                              padding: "12px 16px",
                              borderRadius: 16,
                              backgroundColor: TONE_STYLES.cyan.bg,
                              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                              opacity: Math.min(1, pImitate),
                              transform: `translateY(${interpolate(pImitate, [0, 1], [14, 0])}px)`,
                            }}
                          >
                            <Pill tone="cyan" size="sm" style={{ fontSize: 14, flexShrink: 0 }}>
                              SFT
                            </Pill>
                            <span style={{ fontSize: 18, fontWeight: 600, color: TOKENS.colors.textPrimary, lineHeight: 1.25 }}>
                              imitate good demonstrations
                            </span>
                          </div>
                        ) : null}
                      </div>

                      <div
                        style={{
                          marginTop: "auto",
                          paddingTop: 12,
                          borderTop: `1px solid ${TOKENS.colors.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: "0.02em",
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {PILLARS[0].caption}
                      </div>
                    </Card>
                  </div>
                ) : null}
              </div>

              {/* ---------- Pillar 2: Rank & Reinforce ---------- */}
              <div style={{ width: 520, height: 438, flexShrink: 0 }}>
                {frame >= tasteCue ? (
                  <div
                    style={{
                      width: 520,
                      height: 438,
                      opacity: Math.min(1, pPillar2),
                      transform: `translateY(${interpolate(pPillar2, [0, 1], [26, 0])}px) scale(${interpolate(
                        pPillar2,
                        [0, 1],
                        [0.93, 1]
                      )})`,
                      transformOrigin: "50% 60%",
                    }}
                  >
                    <Card
                      tone="amber"
                      padding={0}
                      style={{
                        width: 520,
                        height: 438,
                        padding: "24px 26px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span
                          style={{
                            width: 52,
                            height: 52,
                            borderRadius: 16,
                            backgroundColor: TONE_STYLES.amber.bg,
                            border: `1.5px solid ${TONE_STYLES.amber.border}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 21,
                            fontWeight: 800,
                            color: TOKENS.colors.accentWarm,
                          }}
                        >
                          {PILLARS[1].index}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 800,
                            letterSpacing: "0.12em",
                            color: TOKENS.colors.accentWarm,
                          }}
                        >
                          {PILLARS[1].label}
                        </span>
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 32,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          letterSpacing: "-0.01em",
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {PILLARS[1].title}
                      </div>

                      <div style={{ display: "flex", alignItems: "stretch", gap: 10, marginTop: 4 }}>
                        {[
                          { label: "Preferences", sub: "compare pairs", start: 0 },
                          { label: "Reward model", sub: "stand-in for taste", start: 1 },
                          { label: "PPO + KL leash", sub: "nudge + anchor", start: 2 },
                        ].map((step, idx) => (
                          <React.Fragment key={step.label}>
                            {idx > 0 ? (
                              <span
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  fontSize: 22,
                                  color: TOKENS.colors.textMuted,
                                  flexShrink: 0,
                                }}
                              >
                                →
                              </span>
                            ) : null}
                            <div
                              style={{
                                flex: 1,
                                minWidth: 0,
                                padding: "10px 8px",
                                borderRadius: 14,
                                backgroundColor:
                                  idx === 2
                                    ? `rgba(245, 158, 11, ${0.1 + reinforceGlow * 0.16})`
                                    : TOKENS.colors.surfaceMuted,
                                border: `1.5px solid ${
                                  idx === 2 && frame >= reinforcementCue
                                    ? TOKENS.colors.accentWarm
                                    : TOKENS.colors.border
                                }`,
                                boxShadow:
                                  idx === 2 && frame >= leashCue
                                    ? `0 0 ${14 + leashLift * 14}px ${TOKENS.colors.accentWarmGlow}`
                                    : "none",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: 3,
                                textAlign: "center",
                              }}
                            >
                              <span
                                style={{
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 14,
                                  fontWeight: 800,
                                  letterSpacing: "0.02em",
                                  color:
                                    idx === 2 && frame >= reinforcementCue
                                      ? TOKENS.colors.accentWarm
                                      : TOKENS.colors.textPrimary,
                                }}
                              >
                                {step.label}
                              </span>
                              <span style={{ fontSize: 12, color: TOKENS.colors.textSecondary, lineHeight: 1.2 }}>
                                {step.sub}
                              </span>
                            </div>
                          </React.Fragment>
                        ))}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {frame >= reinforcementCue ? (
                          <span style={pop(reinforcementCue)}>
                            <Pill tone="amber" size="sm" style={{ fontSize: 14 }}>
                              RL nudges toward higher scores
                            </Pill>
                          </span>
                        ) : null}
                      </div>

                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        {frame >= leashCue ? (
                          <span style={pop(leashCue)}>
                            <Pill tone="cyan" size="sm" style={{ fontSize: 14 }}>
                              KL keeps it anchored to the reference
                            </Pill>
                          </span>
                        ) : null}
                      </div>

                      <div
                        style={{
                          marginTop: "auto",
                          paddingTop: 12,
                          borderTop: `1px solid ${TOKENS.colors.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: "0.02em",
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {PILLARS[1].caption}
                      </div>
                    </Card>
                  </div>
                ) : null}
              </div>

              {/* ---------- Pillar 3: Simplify ---------- */}
              <div style={{ width: 520, height: 438, flexShrink: 0 }}>
                {frame >= simplerCue ? (
                  <div
                    style={{
                      width: 520,
                      height: 438,
                      opacity: Math.min(1, pPillar3),
                      transform: `translateY(${interpolate(pPillar3, [0, 1], [26, 0])}px) scale(${interpolate(
                        pPillar3,
                        [0, 1],
                        [0.93, 1]
                      )})`,
                      transformOrigin: "50% 60%",
                    }}
                  >
                    <Card
                      tone="emerald"
                      padding={0}
                      style={{
                        width: 520,
                        height: 438,
                        padding: "24px 26px",
                        boxSizing: "border-box",
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <span
                          style={{
                            width: 52,
                            height: 52,
                            borderRadius: 16,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 21,
                            fontWeight: 800,
                            color: TOKENS.colors.accentEmerald,
                          }}
                        >
                          {PILLARS[2].index}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 800,
                            letterSpacing: "0.12em",
                            color: TOKENS.colors.accentEmerald,
                          }}
                        >
                          {PILLARS[2].label}
                        </span>
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 32,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          letterSpacing: "-0.01em",
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {PILLARS[2].title}
                      </div>

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "12px 16px",
                          borderRadius: 16,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                        }}
                      >
                        <Pill tone="emerald" size="sm" style={{ fontSize: 15, flexShrink: 0 }}>
                          DPO
                        </Pill>
                        <span style={{ fontSize: 18, fontWeight: 600, color: TOKENS.colors.textPrimary, lineHeight: 1.25 }}>
                          direct preference optimization
                        </span>
                      </div>

                      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
                        {["fold critic + loop into one loss", "no reward model", "no rollouts"].map((item) => (
                          <span
                            key={item}
                            style={{
                              padding: "7px 12px",
                              borderRadius: 999,
                              backgroundColor: TOKENS.colors.surfaceMuted,
                              border: `1px solid ${TOKENS.colors.border}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 14,
                              fontWeight: 700,
                              color: TOKENS.colors.textSecondary,
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div
                        style={{
                          marginTop: "auto",
                          paddingTop: 12,
                          borderTop: `1px solid ${TOKENS.colors.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: "0.02em",
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {PILLARS[2].caption}
                      </div>
                    </Card>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* ---------- Thesis banner ---------- */}
          {frame >= handCue ? (
            <div
              style={{
                position: "relative",
                width: 1360,
                height: 136,
                marginTop: 22,
                flexShrink: 0,
                opacity: Math.min(1, pBanner),
                transform: `translateY(${interpolate(pBanner, [0, 1], [24, 0])}px) scale(${interpolate(
                  pBanner,
                  [0, 1],
                  [0.96, 1]
                )})`,
                transformOrigin: "50% 50%",
              }}
            >
              <Card
                tone="amber"
                glow
                padding={0}
                style={{
                  width: 1360,
                  height: 136,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 46,
                    fontWeight: 800,
                    letterSpacing: "-0.01em",
                    color: TOKENS.colors.accentWarm,
                    lineHeight: 1,
                  }}
                >
                  Humans compare.
                </span>
                {frame >= compareCue ? (
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 46,
                      fontWeight: 800,
                      letterSpacing: "-0.01em",
                      color: TOKENS.colors.accentEmerald,
                      lineHeight: 1,
                      opacity: Math.min(1, pCompare),
                      transform: `translateY(${interpolate(pCompare, [0, 1], [14, 0])}px) scale(${learnPulse})`,
                    }}
                  >
                    The model learns.
                  </span>
                ) : null}
              </Card>

              {/* Caveat note */}
              {frame >= handCue + 4 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 928,
                    top: -24,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 38,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: Math.min(1, pCaveat),
                    transform: `rotate(-3deg) translateY(${interpolate(pCaveat, [0, 1], [10, 0])}px)`,
                    whiteSpace: "nowrap",
                    textShadow: "0 4px 14px rgba(0,0,0,0.45)",
                  }}
                >
                  no reward function by hand
                </div>
              ) : null}
            </div>
          ) : null}

          {/* ---------- Pipeline recap chips ---------- */}
          {frame >= pipelineStart ? (
            <div
              style={{
                marginTop: 22,
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: pipelineFade,
              }}
            >
              {PIPELINE.map((chip, idx) => {
                const t = TONE_STYLES[chip.tone];
                const chipP = springAt(frame, fps, pipelineStart + idx * 4, {
                  damping: 14,
                  stiffness: 200,
                  mass: 0.7,
                });
                return (
                  <React.Fragment key={chip.label}>
                    {idx > 0 ? (
                      <span style={{ fontSize: 22, color: TOKENS.colors.textMuted, fontWeight: 700 }}>→</span>
                    ) : null}
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "8px 20px",
                        borderRadius: 999,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        letterSpacing: "0.04em",
                        color: t.main,
                        opacity: Math.min(1, chipP),
                        transform: `scale(${interpolate(chipP, [0, 1], [0.82, 1])})`,
                      }}
                    >
                      {chip.label}
                    </span>
                  </React.Fragment>
                );
              })}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
