import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const C = TOKENS.colors;

const reveal = (p: number, dy = 18, scaleFrom = 0.97): React.CSSProperties => {
  const q = Math.max(0, Math.min(1, p));
  return {
    opacity: q,
    transform: `translateY(${interpolate(q, [0, 1], [dy, 0])}px) scale(${interpolate(
      q,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

type StageSpec = {
  name: string;
  tag: string;
  line: string;
  compact: string;
  tone: SemanticTone;
};

const STAGES: StageSpec[] = [
  {
    name: "Pretraining",
    tag: "NEXT-TOKEN",
    line: "Trillions of tokens → base model",
    compact: "Next-token prediction turns tokens into a base model",
    tone: "cyan",
  },
  {
    name: "Data + Scaling",
    tag: "CURATE + SCALE",
    line: "Clean, dedupe, mix; scale model and data",
    compact: "Data curation and scaling laws decide what it learns",
    tone: "amber",
  },
  {
    name: "Post-Training",
    tag: "SHAPE BEHAVIOR",
    line: "Demonstrations, preferences, and DPO",
    compact: "Demonstrations, preferences, and DPO shape behavior",
    tone: "amber",
  },
  {
    name: "Reasoning RL",
    tag: "VERIFIABLE REWARD",
    line: "Reinforce solutions that can be verified",
    compact: "RL rewards reasoning paths with verifiable results",
    tone: "emerald",
  },
  {
    name: "Safety + Evals",
    tag: "READY TO SHIP",
    line: "Safety tuning and rigorous evaluations",
    compact: "Safety tuning and evaluations decide what ships",
    tone: "emerald",
  },
];

const TOKENS_3 = ["The", "cat", "sat"];
const BAR_HEIGHTS = [52, 34, 18];

const StageGlyph: React.FC<{ idx: number; color: string }> = ({ idx, color }) => {
  return (
    <svg width={44} height={44} viewBox="0 0 44 44" style={{ display: "block" }}>
      {idx === 0 ? (
        <g fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <circle cx={9} cy={22} r={4} fill={color} />
          <circle cx={22} cy={22} r={4} fill={color} />
          <circle cx={35} cy={22} r={4} fill={color} />
          <line x1={14} y1={22} x2={17} y2={22} />
          <line x1={27} y1={22} x2={30} y2={22} />
        </g>
      ) : null}
      {idx === 1 ? (
        <g fill="none" stroke={color} strokeWidth={3} strokeLinejoin="round">
          <path d="M 6 9 L 38 9 L 27 22 L 27 35 L 17 31 L 17 22 Z" />
        </g>
      ) : null}
      {idx === 2 ? (
        <g fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <rect x={6} y={6} width={20} height={15} rx={5} />
          <rect x={18} y={23} width={20} height={15} rx={5} />
          <line x1={11} y1={13} x2={21} y2={13} strokeWidth={2.4} />
          <line x1={23} y1={30} x2={33} y2={30} strokeWidth={2.4} />
        </g>
      ) : null}
      {idx === 3 ? (
        <g fill="none" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
          <path d="M 22 5 L 36 10 V 22 C 36 31 30 37 22 40 C 14 37 8 31 8 22 V 10 Z" />
          <path d="M 15 22 L 20 27 L 29 17" strokeWidth={3.2} />
        </g>
      ) : null}
      {idx === 4 ? (
        <g fill="none" stroke={color} strokeWidth={3} strokeLinecap="round">
          <rect x={10} y={5} width={5} height={34} rx={2} />
          <rect x={29} y={5} width={5} height={34} rx={2} />
          <line x1={20} y1={12} x2={24} y2={12} />
          <line x1={20} y1={22} x2={24} y2={22} />
          <line x1={20} y1={32} x2={24} y2={32} />
        </g>
      ) : null}
    </svg>
  );
};

/**
 * Chapter 07 — Recap and Outro.
 *
 * Paragraph 11: Next-token engine → five stage slots appear on cue → morph into a
 * vertical objectives stack + banner "Text predictor → Useful assistant".
 * Paragraph 12: reusable <OutroScene /> calls-to-action on clean emerald canvas.
 */
export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0];
  const beat11 = clipRange(clip1, chapter.startFrame, 0, 1032);

  const pictureCue = cueFrame(clip1, "picture", 40, chapter.startFrame);
  const dataCue = cueFrame(clip1, "data", 188, chapter.startFrame);
  const preferencesCue = cueFrame(clip1, "preferences", 400, chapter.startFrame);
  const verifiedCue = cueFrame(clip1, "verified", 554, chapter.startFrame);
  const evaluationsCue = cueFrame(clip1, "evaluations", 617, chapter.startFrame);
  const stackCue = cueFrame(clip1, "stack", 924, chapter.startFrame);

  const stageCues = [pictureCue, dataCue, preferencesCue, verifiedCue, evaluationsCue];

  const window11 = sceneWindow(frame, beat11.start, beat11.end + 10, {
    fadeInFrames: 0,
    fadeOutFrames: 10,
  });

  const engineOut = clamp01(progressBetween(frame, stackCue, stackCue + 16));
  const bannerSpring = clamp01(
    springAt(frame, fps, stackCue + 22, { damping: 16, stiffness: 150 })
  );
  const accentSpring = clamp01(
    springAt(frame, fps, stackCue + 34, { damping: 17, stiffness: 145 })
  );
  const footerSpring = clamp01(
    springAt(frame, fps, stackCue + 46, { damping: 17, stiffness: 145 })
  );
  const activeToken = Math.floor(frame / 14) % TOKENS_3.length;

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      {/* ==================== Paragraph 11 SFX ==================== */}
      <Sfx name="slide" from={pictureCue} volume={0.24} durationInFrames={28} />
      <Sfx name="data-blip" from={dataCue} volume={0.28} />
      <Sfx name="pop-in" from={preferencesCue} volume={0.27} />
      <Sfx name="success-ding" from={verifiedCue} volume={0.27} />
      <Sfx name="chime-positive" from={evaluationsCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={stackCue} volume={0.3} />

      {/* ==================== PARAGRAPH 11: THE TRAINING STACK ==================== */}
      <SceneBeat window={window11}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 8,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SectionTitle title="The Training Stack" tone="cyan" style={{ marginBottom: 0 }} />
          </div>

          {/* ---------- Next-token prediction engine bar (alive at frame 0) ---------- */}
          <div
            style={{
              position: "absolute",
              left: 520,
              top: 136,
              width: 720,
              height: 112,
              borderRadius: 24,
              backgroundColor: "rgba(28, 40, 66, 0.94)",
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 ${24 + 8 * Math.abs(Math.sin(frame * 0.08))}px ${
                TONE_STYLES.cyan.glow
              }, 0 16px 34px rgba(0, 0, 0, 0.3)`,
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 1 - engineOut,
              transform: `translateY(${-24 * engineOut}px) scale(${1 - 0.06 * engineOut})`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.13em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                THE ENGINE · SAME ARCHITECTURE
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 35,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: C.textPrimary,
                }}
              >
                Next-token prediction
              </div>
            </div>

            {/* Token → probability motif */}
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div style={{ display: "flex", gap: 7 }}>
                {TOKENS_3.map((token, idx) => {
                  const active = idx === activeToken;
                  return (
                    <span
                      key={token}
                      style={{
                        padding: "7px 10px",
                        borderRadius: 9,
                        backgroundColor: active
                          ? "rgba(56, 189, 248, 0.2)"
                          : "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${
                          active ? TONE_STYLES.cyan.main : "rgba(255,255,255,0.12)"
                        }`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: active ? TONE_STYLES.cyan.main : TOKENS.colors.textSecondary,
                      }}
                    >
                      {token}
                    </span>
                  );
                })}
              </div>
              <span
                style={{
                  fontSize: 28,
                  color: TOKENS.colors.textMuted,
                  fontFamily: TOKENS.fonts.mono,
                }}
              >
                →
              </span>
              <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 60 }}>
                {BAR_HEIGHTS.map((h, idx) => {
                  const active = idx === activeToken;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: 18,
                        height: h + (active ? 4 * Math.abs(Math.sin(frame * 0.12)) : 0),
                        borderRadius: 6,
                        backgroundColor: active
                          ? TONE_STYLES.cyan.main
                          : "rgba(56, 189, 248, 0.28)",
                        boxShadow: active ? `0 0 12px ${TONE_STYLES.cyan.glow}` : "none",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* ---------- Empty slots assembling on `picture` ---------- */}
          {frame >= pictureCue
            ? STAGES.map((stage, idx) => {
                if (idx === 0 || frame >= stageCues[idx]) {
                  return null;
                }
                const slotP = clamp01(
                  springAt(frame, fps, pictureCue + idx * 4, {
                    damping: 18,
                    stiffness: 150,
                  })
                );
                return (
                  <div
                    key={`slot-${stage.name}`}
                    style={{
                      position: "absolute",
                      left: 80 + idx * 324,
                      top: 300,
                      width: 304,
                      height: 320,
                      borderRadius: 22,
                      border: "1.5px dashed rgba(255, 255, 255, 0.16)",
                      backgroundColor: "rgba(255, 255, 255, 0.015)",
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "center",
                      paddingTop: 20,
                      ...reveal(slotP, 20, 0.97),
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        color: "rgba(168, 184, 206, 0.4)",
                      }}
                    >
                      STAGE 0{idx + 1}
                    </span>
                  </div>
                );
              })
            : null}

          {/* ---------- Five stage bands (horizontal → vertical stack) ---------- */}
          {frame >= pictureCue
            ? STAGES.map((stage, idx) => {
                const tone = TONE_STYLES[stage.tone];
                const appearP = clamp01(
                  springAt(frame, fps, stageCues[idx], {
                    damping: 16,
                    stiffness: 150,
                  })
                );
                if (appearP <= 0.001) {
                  return null;
                }
                const morphRaw = progressBetween(
                  frame,
                  stackCue + idx * 2,
                  stackCue + 44 + idx * 2
                );
                const morph = morphRaw * morphRaw * (3 - 2 * morphRaw);
                const left = interpolate(morph, [0, 1], [80 + idx * 324, 420]);
                const top = interpolate(morph, [0, 1], [300, 136 + idx * 94]);
                const width = interpolate(morph, [0, 1], [304, 920]);
                const height = interpolate(morph, [0, 1], [320, 84]);
                const radius = interpolate(morph, [0, 1], [22, 18]);
                const horizontalOpacity = clamp01(1 - morphRaw * 2.2);
                const stackedOpacity = clamp01((morphRaw - 0.45) * 2);
                const borderColor = idx === 4 ? "rgba(251, 113, 133, 0.5)" : tone.border;
                return (
                  <div
                    key={stage.name}
                    style={{
                      position: "absolute",
                      left,
                      top,
                      width,
                      height,
                      borderRadius: radius,
                      backgroundColor: "rgba(28, 40, 66, 0.94)",
                      border: `1.5px solid ${borderColor}`,
                      boxShadow: `0 0 ${16 + 14 * morph}px ${tone.glow}, 0 14px 30px rgba(0, 0, 0, 0.28)`,
                      overflow: "hidden",
                      opacity: appearP,
                      transform: `translateY(${(1 - appearP) * 30}px) scale(${
                        0.94 + 0.06 * appearP
                      })`,
                    }}
                  >
                    {/* Horizontal (slot) content */}
                    {horizontalOpacity > 0.01 ? (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          padding: "22px 22px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          opacity: horizontalOpacity,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <span
                            style={{
                              width: 58,
                              height: 58,
                              borderRadius: 16,
                              backgroundColor: tone.bg,
                              border: `1.5px solid ${tone.border}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <StageGlyph idx={idx} color={tone.main} />
                          </span>
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: "0.12em",
                                color: TOKENS.colors.textMuted,
                              }}
                            >
                              STAGE 0{idx + 1}
                            </span>
                            <Pill tone={stage.tone} size="sm">
                              {stage.tag}
                            </Pill>
                          </div>
                        </div>

                        <div>
                          <div
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 30,
                              fontWeight: 700,
                              letterSpacing: "-0.01em",
                              color: C.textPrimary,
                            }}
                          >
                            {stage.name}
                          </div>
                          <div
                            style={{
                              marginTop: 8,
                              fontSize: 18,
                              lineHeight: 1.35,
                              color: TOKENS.colors.textSecondary,
                            }}
                          >
                            {stage.line}
                          </div>
                          {idx === 1 ? (
                            <div style={{ marginTop: 12 }}>
                              <span
                                style={{
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: 6,
                                  padding: "5px 10px",
                                  borderRadius: 999,
                                  backgroundColor: "rgba(245, 158, 11, 0.14)",
                                  border: "1px solid rgba(245, 158, 11, 0.42)",
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 14,
                                  fontWeight: 800,
                                  color: TONE_STYLES.amber.main,
                                }}
                              >
                                15.6T tokens
                              </span>
                            </div>
                          ) : null}
                        </div>
                      </div>
                    ) : null}

                    {/* Vertical (stacked) row content */}
                    {stackedOpacity > 0.01 ? (
                      <div
                        style={{
                          position: "absolute",
                          inset: 0,
                          padding: "0 26px",
                          display: "flex",
                          alignItems: "center",
                          gap: 18,
                          opacity: stackedOpacity,
                        }}
                      >
                        <span
                          style={{
                            width: 46,
                            height: 46,
                            borderRadius: 13,
                            backgroundColor: tone.bg,
                            border: `1.5px solid ${tone.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <StageGlyph idx={idx} color={tone.main} />
                        </span>
                        <span
                          style={{
                            width: 226,
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 26,
                            fontWeight: 700,
                            color: C.textPrimary,
                            flexShrink: 0,
                          }}
                        >
                          {stage.name}
                        </span>
                        <span
                          style={{
                            flex: 1,
                            fontSize: 19,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          {stage.compact}
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 800,
                            letterSpacing: "0.1em",
                            color: tone.main,
                            flexShrink: 0,
                          }}
                        >
                          {stage.tag}
                        </span>
                      </div>
                    ) : null}
                  </div>
                );
              })
            : null}

          {/* ---------- Bottom banner: Text predictor → Useful assistant ---------- */}
          {frame >= stackCue + 20 ? (
            <div
              style={{
                position: "absolute",
                left: 420,
                top: 640,
                width: 920,
                height: 88,
                borderRadius: 24,
                backgroundColor: "rgba(22, 33, 56, 0.92)",
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}, 0 16px 36px rgba(0, 0, 0, 0.32)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 20,
                ...reveal(bannerSpring, 18, 0.96),
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 33,
                  fontWeight: 700,
                  color: TONE_STYLES.cyan.main,
                }}
              >
                Text predictor
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 32,
                  fontWeight: 800,
                  color: TOKENS.colors.textSecondary,
                  transform: `translateX(${Math.sin(frame * 0.08) * 4}px)`,
                }}
              >
                →
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 33,
                  fontWeight: 700,
                  color: TONE_STYLES.emerald.main,
                }}
              >
                Useful assistant
              </span>
            </div>
          ) : null}

          {/* ---------- Handwritten accent + calm closing line ---------- */}
          {frame >= stackCue + 32 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 752,
                textAlign: "center",
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 43,
                fontWeight: 700,
                color: TONE_STYLES.amber.main,
                ...reveal(accentSpring, 14, 0.96),
              }}
            >
              same architecture, new objective
            </div>
          ) : null}

          {frame >= stackCue + 44 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 824,
                textAlign: "center",
                fontSize: 21,
                color: TOKENS.colors.textSecondary,
                ...reveal(footerSpring, 12, 0.98),
              }}
            >
              No single stage is enough on its own — it is a careful stack of objectives.
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ==================== PARAGRAPH 12: REUSABLE OUTRO CTA ==================== */}
      <OutroScene
        clip={clips[1]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
      />
    </Stage>
  );
};
