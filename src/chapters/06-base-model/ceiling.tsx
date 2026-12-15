import React from "react";
import { interpolate, useVideoConfig } from "remotion";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { progressBetween, springAt } from "../../ui/motion";
import { Card, SectionTitle } from "../../ui/primitives";
import type { BaseCues } from "./index";

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

const CAPABILITIES = [
  {
    label: "Knowledge",
    caption: "facts and associations from the corpus",
    accent: "cyan" as const,
  },
  {
    label: "Fluency",
    caption: "grammar, style, and phrasing",
    accent: "emerald" as const,
  },
  {
    label: "Reasoning",
    caption: "composing patterns into steps",
    accent: "amber" as const,
  },
];

export const CeilingPhase: React.FC<{ frame: number; cues: BaseCues }> = ({ frame, cues }) => {
  const { fps } = useVideoConfig();
  if (frame < cues.still - 2) {
    return null;
  }

  const phaseIn = progressBetween(frame, cues.still + 6, cues.still + 16);
  const headerP = progressBetween(frame, cues.still + 8, cues.still + 20);
  const lineP = progressBetween(frame, cues.still + 10, cues.still + 36);
  const labelP = progressBetween(frame, cues.still + 14, cues.still + 30);

  const postP = springAt(frame, fps, cues.postShape, { damping: 15, stiffness: 160, mass: 0.85 });
  const mostlyP = progressBetween(frame, cues.mostly, cues.mostly + 14);
  const shapesP = progressBetween(frame, cues.shapes, cues.shapes + 14);

  const capP = springAt(frame, fps, cues.capabilities, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });
  const pre2P = progressBetween(frame, cues.pretraining2, cues.pretraining2 + 14);
  const alreadyP = progressBetween(frame, cues.already, cues.already + 14);
  const builtP = springAt(frame, fps, cues.built, { damping: 15, stiffness: 165, mass: 0.8 });

  const cannotP = progressBetween(frame, cues.cannot, cues.cannot + 12);
  const easilyP = progressBetween(frame, cues.easily, cues.easily + 12);
  const limitsP = springAt(frame, fps, cues.cannot, { damping: 16, stiffness: 155, mass: 0.85 });
  const inventP = progressBetween(frame, cues.invent, cues.invent + 12);
  const knowledgeP = progressBetween(frame, cues.knowledge, cues.knowledge + 14);
  const neverP = progressBetween(frame, cues.never, cues.never + 14);
  const dataP = progressBetween(frame, cues.data, cues.data + 14);

  const inheritsP = springAt(frame, fps, cues.inherits, {
    damping: 16,
    stiffness: 155,
    mass: 0.85,
  });
  const blindP = springAt(frame, fps, cues.blind, { damping: 15, stiffness: 165, mass: 0.8 });
  const spotsP = progressBetween(frame, cues.spots, cues.spots + 14);
  const biasesP = springAt(frame, fps, cues.biases, { damping: 15, stiffness: 165, mass: 0.8 });
  const corpus2P = progressBetween(frame, cues.corpus2, cues.corpus2 + 14);

  const caveatP = springAt(frame, fps, cues.built, { damping: 15, stiffness: 155, mass: 0.85 });
  const base2P = progressBetween(frame, cues.base2, cues.base2 + 12);
  const setsP = progressBetween(frame, cues.sets, cues.sets + 12);
  const ceilingP = progressBetween(frame, cues.ceiling, cues.ceiling + 14);
  const finalGlow = Math.min(1, 0.2 * base2P + 0.35 * setsP + 0.45 * ceilingP);

  return (
    <div style={{ position: "absolute", inset: 0, opacity: clamp01(phaseIn) }}>
      {/* Heading */}
      <div style={{ position: "absolute", top: 32, left: 0, width: 1760, opacity: headerP }}>
        <SectionTitle
          eyebrow="THE CEILING"
          title="Pretraining Sets the Ceiling"
          align="center"
          tone="rose"
          style={{ marginBottom: 0 }}
        />
      </div>

      {/* Post-training shaping layer */}
      {frame >= cues.postShape - 2 ? (
        <div
          style={{
            position: "absolute",
            left: 240,
            top: 138,
            width: 1280,
            height: 94,
            opacity: clamp01(postP),
            transform: `translateY(${interpolate(postP, [0, 1], [14, 0])}px)`,
          }}
        >
          <Card
            tone="emerald"
            glow={shapesP > 0.05}
            padding={0}
            style={{
              height: "100%",
              boxSizing: "border-box",
              padding: "0 26px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                POST-TRAINING
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 27,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                shapes{" "}
                <span
                  style={{
                    color: TONE_STYLES.emerald.main,
                    opacity: 0.6 + shapesP * 0.4,
                  }}
                >
                  behavior
                </span>
              </span>
            </div>
            <span
              style={{
                padding: "7px 14px",
                borderRadius: 999,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TONE_STYLES.emerald.main,
                whiteSpace: "nowrap",
                opacity: mostlyP,
              }}
            >
              instructions · tone · safety
            </span>
          </Card>
        </div>
      ) : null}

      {/* Capability ceiling line */}
      <div
        style={{
          position: "absolute",
          top: 278,
          left: 0,
          width: 1760,
          height: 34,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 160,
            right: 160,
            top: 15,
            height: 3,
            borderRadius: 999,
            backgroundColor: TONE_STYLES.rose.main,
            opacity: lineP,
            transform: `scaleX(${lineP})`,
            boxShadow: `0 0 ${12 + finalGlow * 26}px rgba(251, 113, 133, ${0.2 + finalGlow * 0.5})`,
          }}
        />
        <div
          style={{
            position: "relative",
            padding: "6px 22px",
            borderRadius: 999,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1.5px solid ${TONE_STYLES.rose.main}`,
            boxShadow: `0 0 ${10 + finalGlow * 24}px rgba(251, 113, 133, ${0.14 + finalGlow * 0.4})`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: TONE_STYLES.rose.main,
            opacity: labelP,
            transform: `scale(${1 + ceilingP * 0.055})`,
          }}
        >
          CAPABILITY CEILING · SET BY PRETRAINING
        </div>
      </div>

      {/* Foundation built by pretraining */}
      {frame >= cues.capabilities - 2 ? (
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 360,
            width: 1440,
            height: 452,
            opacity: clamp01(capP),
            transform: `translateY(${interpolate(capP, [0, 1], [18, 0])}px)`,
          }}
        >
          <Card
            tone="cyan"
            padding={24}
            style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.main,
                    boxShadow: `0 0 ${8 + pre2P * 12}px ${TONE_STYLES.cyan.glow}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  BASE MODEL · BUILT BY PRETRAINING
                </span>
              </div>
              <span
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${
                    builtP > 0.05 ? TONE_STYLES.cyan.main : TONE_STYLES.cyan.border
                  }`,
                  boxShadow: builtP > 0.05 ? `0 0 18px ${TONE_STYLES.cyan.glow}` : undefined,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: TONE_STYLES.cyan.main,
                  opacity: alreadyP,
                  transform: `scale(${interpolate(builtP, [0, 1], [0.9, 1])})`,
                }}
              >
                already built
              </span>
            </div>

            {/* Capability pillars */}
            <div style={{ marginTop: 14, display: "flex", gap: 24 }}>
              {CAPABILITIES.map((item) => {
                const t = TONE_STYLES[item.accent];
                const active = item.label === "Knowledge" ? knowledgeP : 0;
                return (
                  <div
                    key={item.label}
                    style={{
                      width: 448,
                      height: 154,
                      boxSizing: "border-box",
                      padding: "16px 18px",
                      borderRadius: 16,
                      backgroundColor: active > 0.05 ? t.bg : TOKENS.colors.surfaceMuted,
                      border: `1.5px solid ${active > 0.05 ? t.main : TOKENS.colors.border}`,
                      boxShadow: active > 0.05 ? `0 0 24px ${t.glow}` : undefined,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 31,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {item.label}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          color: t.main,
                        }}
                      >
                        {item.label === "Knowledge" ? "01" : item.label === "Fluency" ? "02" : "03"}
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 600,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      {item.caption}
                    </div>
                    <CapabilityGlyph kind={item.label} accent={item.accent} />
                  </div>
                );
              })}
            </div>

            {/* Limits + inherited corpus traits */}
            <div style={{ marginTop: 14, display: "flex", gap: 20 }}>
              {frame >= cues.cannot - 2 ? (
                <div
                  style={{
                    width: 686,
                    height: 182,
                    boxSizing: "border-box",
                    padding: "16px 18px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${
                      dataP > 0.05 ? TONE_STYLES.rose.main : TONE_STYLES.rose.border
                    }`,
                    boxShadow: dataP > 0.05 ? `0 0 24px ${TONE_STYLES.rose.glow}` : undefined,
                    opacity: clamp01(limitsP),
                    transform: `translateY(${interpolate(limitsP, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.rose.main,
                    }}
                  >
                    WHAT IT CANNOT DO
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 24,
                      fontWeight: 700,
                      lineHeight: 1.3,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    It{" "}
                    <span style={{ color: TONE_STYLES.rose.main, opacity: 0.55 + cannotP * 0.45 }}>
                      cannot
                    </span>{" "}
                    <span style={{ color: TONE_STYLES.rose.main, opacity: 0.55 + easilyP * 0.45 }}>
                      easily
                    </span>{" "}
                    <span style={{ color: TONE_STYLES.rose.main, opacity: 0.55 + inventP * 0.45 }}>
                      invent
                    </span>{" "}
                    <span style={{ color: TONE_STYLES.cyan.main, opacity: 0.55 + knowledgeP * 0.45 }}>
                      knowledge
                    </span>{" "}
                    that was{" "}
                    <span style={{ color: TONE_STYLES.rose.main, opacity: 0.55 + neverP * 0.45 }}>
                      never
                    </span>{" "}
                    in the{" "}
                    <span style={{ color: TONE_STYLES.rose.main, opacity: 0.55 + dataP * 0.45 }}>
                      data.
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "4px 11px",
                      borderRadius: 999,
                      backgroundColor: "rgba(19, 27, 46, 0.55)",
                      border: `1px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 700,
                      color: TONE_STYLES.rose.main,
                      opacity: neverP,
                    }}
                  >
                    never in the training corpus
                  </div>
                </div>
              ) : null}

              {frame >= cues.inherits - 2 ? (
                <div
                  style={{
                    width: 686,
                    height: 182,
                    boxSizing: "border-box",
                    padding: "16px 18px",
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1.5px solid ${
                      biasesP > 0.05 ? TONE_STYLES.rose.main : TONE_STYLES.rose.border
                    }`,
                    boxShadow: biasesP > 0.05 ? `0 0 24px ${TONE_STYLES.rose.glow}` : undefined,
                    opacity: clamp01(inheritsP),
                    transform: `translateY(${interpolate(inheritsP, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.rose.main,
                      }}
                    >
                      INHERITS FROM THE CORPUS
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                        opacity: corpus2P,
                      }}
                    >
                      training corpus
                    </span>
                  </div>
                  <div style={{ marginTop: 16, display: "flex", gap: 14 }}>
                    <TraitChip label="Blind spots" p={blindP} detailP={spotsP} />
                    <TraitChip label="Biases" p={biasesP} detailP={biasesP} />
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                      opacity: corpus2P,
                    }}
                  >
                    Same corpus patterns, same gaps and skews.
                  </div>
                </div>
              ) : null}
            </div>
          </Card>
        </div>
      ) : null}

      {/* Thesis strip — revealed early, settles before final highlight */}
      {frame >= cues.built - 2 ? (
        <div
          style={{
            position: "absolute",
            left: 200,
            top: 826,
            width: 1360,
            height: 78,
            opacity: clamp01(caveatP),
            transform: `translateY(${interpolate(caveatP, [0, 1], [14, 0])}px)`,
          }}
        >
          <Card
            tone="cyan"
            glow
            padding={0}
            style={{
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 30,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              <span style={{ color: TONE_STYLES.emerald.main }}>Post-training shapes it.</span>
              <span style={{ color: TOKENS.colors.textMuted }}> &nbsp;·&nbsp; </span>
              <span style={{ color: TONE_STYLES.cyan.main }}>Pretraining builds it.</span>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
};

const CapabilityGlyph: React.FC<{
  kind: string;
  accent: "cyan" | "emerald" | "amber";
}> = ({ kind, accent }) => {
  const t = TONE_STYLES[accent];
  if (kind === "Knowledge") {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        {[92, 68, 82, 54, 74].map((w, i) => (
          <span
            key={i}
            style={{
              width: w * 0.58,
              height: 10,
              borderRadius: 999,
              backgroundColor: i % 2 === 0 ? t.main : "rgba(168,184,206,0.32)",
              opacity: 0.85 - i * 0.08,
            }}
          />
        ))}
      </div>
    );
  }
  if (kind === "Fluency") {
    return (
      <div style={{ display: "flex", gap: 8 }}>
        {["The", "cat", "sat", "on", "the"].map((word, i) => (
          <span
            key={word}
            style={{
              padding: "4px 10px",
              borderRadius: 8,
              backgroundColor: i === 2 ? t.bg : "rgba(255,255,255,0.05)",
              border: `1px solid ${i === 2 ? t.border : TOKENS.colors.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              color: i === 2 ? t.main : TOKENS.colors.textSecondary,
            }}
          >
            {word}
          </span>
        ))}
      </div>
    );
  }
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {[0, 1, 2, 3].map((i) => (
        <React.Fragment key={i}>
          <span
            style={{
              width: 26,
              height: 26,
              borderRadius: i % 2 === 0 ? 8 : 999,
              backgroundColor: i === 3 ? t.bg : "rgba(255,255,255,0.05)",
              border: `1.5px solid ${i === 3 ? t.main : TOKENS.colors.border}`,
            }}
          />
          {i < 3 ? <span style={{ color: TOKENS.colors.textMuted, fontSize: 18 }}>→</span> : null}
        </React.Fragment>
      ))}
    </div>
  );
};

const TraitChip: React.FC<{ label: string; p: number; detailP: number }> = ({
  label,
  p,
  detailP,
}) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "8px 18px",
      borderRadius: 999,
      backgroundColor: TONE_STYLES.rose.bg,
      border: `1.5px solid ${
        detailP > 0.05 ? TONE_STYLES.rose.main : TONE_STYLES.rose.border
      }`,
      boxShadow: detailP > 0.05 ? `0 0 18px ${TONE_STYLES.rose.glow}` : undefined,
      fontFamily: TOKENS.fonts.mono,
      fontSize: 19,
      fontWeight: 800,
      color: TONE_STYLES.rose.main,
      opacity: clamp01(p),
      transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px) scale(${interpolate(
        detailP,
        [0, 1],
        [1, 1.04]
      )})`,
    }}
  >
    {label}
  </span>
);
