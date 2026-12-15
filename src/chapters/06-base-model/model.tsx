import React from "react";
import { Check } from "lucide-react";
import { interpolate, useVideoConfig } from "remotion";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { progressBetween, springAt } from "../../ui/motion";
import { Card, SectionTitle } from "../../ui/primitives";
import type { BaseCues } from "./index";

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

export const ModelPhase: React.FC<{ frame: number; cues: BaseCues }> = ({ frame, cues }) => {
  const { fps } = useVideoConfig();
  const phaseOut = progressBetween(frame, cues.still, cues.still + 8);
  if (phaseOut >= 1) {
    return null;
  }

  const enterP = springAt(frame, fps, cues.once, { damping: 17, stiffness: 150, mass: 0.85 });
  const finishesP = progressBetween(frame, cues.finishes, cues.finishes + 14);
  const baseP = springAt(frame, fps, cues.base, { damping: 14, stiffness: 170, mass: 0.8 });
  const absorbedP = progressBetween(frame, cues.absorbed, cues.absorbed + 14);
  const patternsP = progressBetween(frame, cues.patterns, cues.patterns + 14);
  const corpusP = progressBetween(frame, cues.corpus, cues.corpus + 14);
  const helpfulP = springAt(frame, fps, cues.helpful, { damping: 15, stiffness: 165, mass: 0.8 });
  const askP = springAt(frame, fps, cues.ask, { damping: 16, stiffness: 155, mass: 0.85 });
  const rawP = springAt(frame, fps, cues.raw, { damping: 15, stiffness: 165, mass: 0.8 });
  const questionP = progressBetween(frame, cues.question, cues.question + 14);
  const continueP = springAt(frame, fps, cues.continueW, { damping: 16, stiffness: 155, mass: 0.85 });
  const moreP = springAt(frame, fps, cues.more, { damping: 16, stiffness: 165, mass: 0.8 });
  const questionsP = springAt(frame, fps, cues.questions, { damping: 16, stiffness: 165, mass: 0.8 });
  const objectiveP = springAt(frame, fps, cues.objective, { damping: 15, stiffness: 160, mass: 0.85 });
  const rewardedP = progressBetween(frame, cues.rewarded, cues.rewarded + 14);

  const moveP = springAt(frame, fps, cues.post, { damping: 18, stiffness: 140, mass: 0.9 });
  const rightP = springAt(frame, fps, cues.post, { damping: 16, stiffness: 150, mass: 0.85 });
  const supervisedP = springAt(frame, fps, cues.supervised, { damping: 15, stiffness: 165, mass: 0.8 });
  const fineP = progressBetween(frame, cues.fine, cues.fine + 14);
  const preferenceP = springAt(frame, fps, cues.preference, { damping: 15, stiffness: 165, mass: 0.8 });
  const learningP = progressBetween(frame, cues.learning, cues.learning + 14);
  const teachesP = springAt(frame, fps, cues.teaches, { damping: 13, stiffness: 170, mass: 0.8 });
  const followP = springAt(frame, fps, cues.follow, { damping: 15, stiffness: 165, mass: 0.8 });
  const instructionsP = progressBetween(frame, cues.instructions, cues.instructions + 14);
  const behaveP = springAt(frame, fps, cues.behave, { damping: 15, stiffness: 165, mass: 0.8 });
  const safelyP = progressBetween(frame, cues.safely, cues.safely + 14);

  const cardLeft = interpolate(moveP, [0, 1], [410, 90]);
  const cardTop = interpolate(moveP, [0, 1], [200, 196]);
  const cardWidth = interpolate(moveP, [0, 1], [940, 740]);
  const blink = Math.floor(frame / 12) % 2 === 0 ? 1 : 0.25;

  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - phaseOut }}>
      {/* Phase heading */}
      <div style={{ position: "absolute", top: 36, left: 0, width: 1760 }}>
        <SectionTitle
          eyebrow="AFTER PRETRAINING"
          title="From Base Model to Assistant"
          align="center"
          tone="cyan"
          style={{ marginBottom: 0 }}
        />
      </div>

      {/* ===================== Base model card (starts centered, moves left) ===================== */}
      <div
        style={{
          position: "absolute",
          left: cardLeft,
          top: cardTop,
          width: cardWidth,
          height: 540,
          opacity: clamp01(enterP) * (1 - phaseOut),
          transform: `translateY(${interpolate(enterP, [0, 1], [18, 0])}px)`,
        }}
      >
        <Card
          tone="cyan"
          glow={questionP > 0.05 || rawP > 0.2}
          padding={28}
          style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TONE_STYLES.emerald.main,
                opacity: finishesP,
                transform: `translateY(${interpolate(finishesP, [0, 1], [6, 0])}px)`,
              }}
            >
              <Check size={18} strokeWidth={3} />
              PRETRAINING COMPLETE
            </span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: TONE_STYLES.cyan.main,
                opacity: clamp01(baseP),
                transform: `scale(${interpolate(baseP, [0, 1], [0.82, 1])})`,
              }}
            >
              BASE MODEL
            </span>
          </div>

          {/* Corpus patterns strip + not-yet-assistant badge */}
          <div
            style={{
              marginTop: 14,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 14,
              opacity: absorbedP,
              transform: `translateY(${interpolate(absorbedP, [0, 1], [8, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 26 }}>
                {[10, 20, 14, 24, 16, 22, 12].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      width: 6,
                      height: h * (0.5 + 0.5 * patternsP),
                      borderRadius: 3,
                      backgroundColor:
                        i === 1 || i === 3 || i === 5 ? TONE_STYLES.cyan.main : "rgba(168,184,206,0.5)",
                    }}
                  />
                ))}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                absorbed <span style={{ color: TONE_STYLES.cyan.main }}>patterns</span> of its{" "}
                <span
                  style={{
                    color: corpusP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.textSecondary,
                  }}
                >
                  training corpus
                </span>
              </span>
            </div>
            <span
              style={{
                padding: "5px 12px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1px solid ${TONE_STYLES.rose.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                color: TONE_STYLES.rose.main,
                whiteSpace: "nowrap",
                opacity: clamp01(helpfulP),
                transform: `translateY(${interpolate(helpfulP, [0, 1], [8, 0])}px)`,
              }}
            >
              not yet a helpful assistant
            </span>
          </div>

          {/* Prompt */}
          {frame >= cues.ask - 2 ? (
            <div
              style={{
                marginTop: 16,
                padding: "14px 18px",
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${
                  questionP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.border
                }`,
                boxShadow: questionP > 0.05 ? `0 0 22px ${TONE_STYLES.cyan.glow}` : undefined,
                opacity: clamp01(askP),
                transform: `translateY(${interpolate(askP, [0, 1], [14, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  QUESTION
                </span>
                <span
                  style={{
                    padding: "3px 11px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    color: TONE_STYLES.amber.main,
                    opacity: clamp01(rawP),
                  }}
                >
                  raw next-token model
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Q: What is the capital of France?
              </div>
            </div>
          ) : null}

          {/* Raw continuation */}
          {frame >= cues.continueW - 2 ? (
            <div
              style={{
                marginTop: 14,
                padding: "14px 18px",
                borderRadius: 16,
                backgroundColor: "rgba(245, 158, 11, 0.06)",
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                opacity: clamp01(continueP),
                transform: `translateY(${interpolate(continueP, [0, 1], [14, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                CONTINUING THE PATTERN
              </div>
              <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
                {[
                  { label: "Q: What is the capital of Spain?", p: progressBetween(frame, cues.continueW, cues.continueW + 12) },
                  { label: "Q: What is the capital of Italy?", p: clamp01(moreP) },
                  { label: "Q: What is the capital of ...", p: clamp01(questionsP) },
                ].map((row) => (
                  <div
                    key={row.label}
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                      opacity: row.p,
                      transform: `translateX(${interpolate(row.p, [0, 1], [-10, 0])}px)`,
                    }}
                  >
                    {row.label}
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {/* Objective footer */}
          <div style={{ flex: 1 }} />
          {frame >= cues.objective - 2 ? (
            <div
              style={{
                marginTop: 12,
                padding: "12px 16px",
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${
                  rewardedP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.border
                }`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                opacity: clamp01(objectiveP),
                transform: `translateY(${interpolate(objectiveP, [0, 1], [12, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                objective: <span style={{ color: TONE_STYLES.cyan.main }}>predict the next token</span>
              </span>
              <span
                style={{
                  padding: "4px 11px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                  whiteSpace: "nowrap",
                  opacity: rewardedP,
                  transform: `scale(${interpolate(rewardedP, [0, 1], [0.85, 1])})`,
                }}
              >
                rewarded
              </span>
            </div>
          ) : null}
        </Card>
      </div>

      {/* ===================== Instruct model card ===================== */}
      {frame >= cues.post - 2 ? (
        <div
          style={{
            position: "absolute",
            left: 930,
            top: 196,
            width: 740,
            height: 540,
            opacity: clamp01(rightP) * (1 - phaseOut),
            transform: `translateY(${interpolate(rightP, [0, 1], [26, 0])}px)`,
          }}
        >
          <Card
            tone="emerald"
            glow
            padding={28}
            style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                POST-TRAINING WRAP
              </span>
              <span
                style={{
                  padding: "6px 16px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                INSTRUCT MODEL
              </span>
            </div>

            <div
              style={{
                marginTop: 12,
                padding: "10px 16px",
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${TOKENS.colors.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                fontWeight: 600,
                color: TOKENS.colors.textSecondary,
              }}
            >
              Q: What is the capital of France?
            </div>

            {/* Output */}
            <div
              style={{
                marginTop: 12,
                height: 102,
                boxSizing: "border-box",
                padding: "12px 16px",
                borderRadius: 16,
                backgroundColor: teachesP > 0.05 ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${
                  teachesP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.border
                }`,
                boxShadow: teachesP > 0.05 ? `0 0 24px ${TONE_STYLES.emerald.glow}` : undefined,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  OUTPUT
                </div>
                {frame >= cues.teaches - 1 ? (
                  <div
                    style={{
                      marginTop: 2,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 46,
                      fontWeight: 800,
                      lineHeight: 1.05,
                      color: TONE_STYLES.emerald.main,
                      opacity: clamp01(teachesP),
                      transform: `translateY(${interpolate(teachesP, [0, 1], [10, 0])}px)`,
                    }}
                  >
                    Paris.
                  </div>
                ) : (
                  <div
                    style={{
                      marginTop: 14,
                      width: 22,
                      height: 28,
                      backgroundColor: TOKENS.colors.textSecondary,
                      opacity: blink,
                    }}
                  />
                )}
              </div>
              <Check
                size={34}
                strokeWidth={3}
                color={TONE_STYLES.emerald.main}
                style={{ opacity: clamp01(teachesP) }}
              />
            </div>

            {/* Post-training methods */}
            <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 8 }}>
              <MethodRow
                title="Supervised fine-tuning"
                detail="demonstrations of helpful answers"
                badge="applied"
                p={supervisedP}
                detailP={fineP}
                active={fineP}
              />
              <MethodRow
                title="Preference learning"
                detail="human comparisons reward helpful, safe replies"
                badge="applied"
                p={preferenceP}
                detailP={learningP}
                active={learningP}
              />
            </div>

            <div style={{ flex: 1 }} />

            {/* Behavior chips */}
            <div style={{ display: "flex", gap: 12 }}>
              <BehaviorChip label="Follows instructions" p={followP} active={instructionsP} />
              <BehaviorChip label="Behaves safely" p={behaveP} active={safelyP} />
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
};

const MethodRow: React.FC<{
  title: string;
  detail: string;
  badge: string;
  p: number;
  detailP: number;
  active: number;
}> = ({ title, detail, badge, p, detailP, active }) => (
  <div
    style={{
      height: 68,
      boxSizing: "border-box",
      padding: "10px 14px",
      borderRadius: 14,
      backgroundColor: TOKENS.colors.surfaceMuted,
      border: `1.5px solid ${active > 0.05 ? TONE_STYLES.amber.border : TOKENS.colors.border}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      opacity: clamp01(p),
      transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
    }}
  >
    <div>
      <div
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: 21,
          fontWeight: 700,
          lineHeight: 1.15,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {title}
      </div>
      <div
        style={{
          marginTop: 3,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 13,
          fontWeight: 600,
          color: TOKENS.colors.textSecondary,
          opacity: detailP,
        }}
      >
        {detail}
      </div>
    </div>
    <span
      style={{
        padding: "4px 10px",
        borderRadius: 999,
        backgroundColor: TONE_STYLES.emerald.bg,
        border: `1px solid ${TONE_STYLES.emerald.border}`,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 12,
        fontWeight: 800,
        color: TONE_STYLES.emerald.main,
        opacity: active,
        whiteSpace: "nowrap",
      }}
    >
      {badge}
    </span>
  </div>
);

const BehaviorChip: React.FC<{ label: string; p: number; active: number }> = ({
  label,
  p,
  active,
}) => (
  <div
    style={{
      flex: 1,
      height: 46,
      borderRadius: 14,
      backgroundColor: TONE_STYLES.emerald.bg,
      border: `1.5px solid ${
        active > 0.05 ? TONE_STYLES.emerald.main : TONE_STYLES.emerald.border
      }`,
      boxShadow: active > 0.05 ? `0 0 20px ${TONE_STYLES.emerald.glow}` : undefined,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 8,
      fontFamily: TOKENS.fonts.mono,
      fontSize: 16,
      fontWeight: 800,
      color: TONE_STYLES.emerald.main,
      opacity: clamp01(p),
      transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
    }}
  >
    <Check size={17} strokeWidth={3} />
    {label}
  </div>
);
