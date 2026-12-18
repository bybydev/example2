import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { GaugeRing, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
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

const tagStyle = (color: string): React.CSSProperties => ({
  fontFamily: TOKENS.fonts.mono,
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: "0.12em",
  color,
});

const CARD_BASE: React.CSSProperties = {
  position: "absolute",
  borderRadius: 24,
  backgroundColor: "rgba(22, 33, 56, 0.88)",
  border: "1.5px solid rgba(255, 255, 255, 0.12)",
  boxShadow: "0 16px 36px rgba(0, 0, 0, 0.32)",
};

const RINGS: Array<{ label: string; pct: number; tone: SemanticTone }> = [
  { label: "Reasoning", pct: 86, tone: "cyan" },
  { label: "Coding", pct: 84, tone: "amber" },
  { label: "Factuality", pct: 78, tone: "emerald" },
  { label: "Safety", pct: 91, tone: "rose" },
];

const CHECK_ROWS = [
  { label: "Reasoning", detail: "math · logic" },
  { label: "Coding", detail: "tests · repos" },
  { label: "Factuality", detail: "sources · claims" },
  { label: "Safety", detail: "harm · leakage" },
];

const PROBES: Array<{
  origin: [number, number];
  target: [number, number];
  bounce: boolean;
  label: string;
}> = [
  { origin: [1310, 148], target: [1148, 302], bounce: true, label: "harmful" },
  { origin: [1310, 164], target: [1132, 356], bounce: false, label: "jailbreak" },
  { origin: [1310, 180], target: [1150, 410], bounce: true, label: "leak" },
  { origin: [1310, 196], target: [1114, 442], bounce: false, label: "private data" },
  { origin: [1310, 212], target: [1106, 300], bounce: true, label: "override" },
  { origin: [1310, 228], target: [1138, 466], bounce: true, label: "extract" },
];

/**
 * Chapter 06 — Safety and Evals.
 *
 * Paragraph 10: four eval rings → release gate + checklist → red-team probes on model-core shield
 * → safety trade-off balance beam → contamination overlap scanner + fresh unseen-test seal.
 */
export const SafetyEvalsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0];
  const beat10 = clipRange(clip1, chapter.startFrame, 0, 1172);

  const releaseCue = cueFrame(clip1, "release", 91, chapter.startFrame);
  const promptsCue = cueFrame(clip1, "prompts", 305, chapter.startFrame);
  const violationCue = cueFrame(clip1, "violation", 683, chapter.startFrame);
  const overlapCue = cueFrame(clip1, "careful", 1054, chapter.startFrame);

  const window10 = sceneWindow(frame, beat10.start, beat10.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const hubSpring = clamp01(springAt(frame, fps, promptsCue, { damping: 15, stiffness: 165 }));
  const holdSpring = clamp01(
    springAt(frame, fps, releaseCue + 20, { damping: 16, stiffness: 155 })
  );
  const tradeoffSpring = clamp01(
    springAt(frame, fps, violationCue, { damping: 16, stiffness: 155 })
  );
  const balanceIn = progressBetween(frame, violationCue + 4, violationCue + 60);
  const sliderT = interpolate(balanceIn, [0, 1], [0.1, 0.5]);
  const beamAngle = (0.5 - sliderT) * 18;
  const balanced = frame >= violationCue + 58;
  const safeSpring = clamp01(
    springAt(frame, fps, violationCue + 58, { damping: 14, stiffness: 180 })
  );
  const scanP = progressBetween(frame, overlapCue, overlapCue + 18);
  const leakSpring = clamp01(
    springAt(frame, fps, overlapCue + 6, { damping: 15, stiffness: 175 })
  );
  const removalP = progressBetween(frame, overlapCue + 20, overlapCue + 32);
  const sealSpring = clamp01(
    springAt(frame, fps, overlapCue + 34, { damping: 12, stiffness: 180 })
  );
  const readySpring = clamp01(
    springAt(frame, fps, overlapCue + 40, { damping: 15, stiffness: 165 })
  );

  const oldPhaseOpacity =
    frame >= violationCue
      ? interpolate(frame, [violationCue, violationCue + 10], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const tradeoffOpacity =
    frame < violationCue
      ? 0
      : frame >= overlapCue
      ? interpolate(frame, [overlapCue, overlapCue + 8], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : progressBetween(frame, violationCue, violationCue + 10);
  const contaminationOpacity = progressBetween(frame, overlapCue - 2, overlapCue + 8);
  const gateCardOpacity = progressBetween(frame, violationCue, violationCue + 10);
  const shieldPulse = frame >= promptsCue ? ((frame - promptsCue) % 44) / 44 : 0;

  const violationPct = interpolate(sliderT, [0, 1], [8, 62]);
  const refusalPct = interpolate(sliderT, [0, 1], [70, 10]);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      {/* ==================== Paragraph 10 SFX ==================== */}
      <Sfx name="tick-digital" from={releaseCue} volume={0.26} durationInFrames={24} />
      <Sfx name="ping-radar" from={promptsCue} volume={0.25} durationInFrames={36} />
      <Sfx name="click-subtle" from={violationCue} volume={0.3} />
      <Sfx name="error-buzz" from={overlapCue} volume={0.15} durationInFrames={22} />

      <SceneBeat window={window10}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* ==================== PHASE A/B: EVAL SUITE + GATE + RED TEAM ==================== */}
          {oldPhaseOpacity > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: oldPhaseOpacity }}>
              {/* ---- Four eval rings ---- */}
              <div
                style={{
                  ...CARD_BASE,
                  left: 60,
                  top: 70,
                  width: 660,
                  height: 860,
                  borderColor: "rgba(56, 189, 248, 0.3)",
                  padding: "22px 28px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={tagStyle(TONE_STYLES.cyan.main)}>EVALUATION SUITE</span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 27,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    before release
                  </span>
                </div>
                <div
                  style={{
                    flex: 1,
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    alignItems: "center",
                    justifyItems: "center",
                    rowGap: 26,
                  }}
                >
                  {RINGS.map((ring, idx) => (
                    <GaugeRing
                      key={ring.label}
                      percent={ring.pct}
                      progress={progressBetween(frame, 4 + idx * 8, 86 + idx * 8)}
                      tone={ring.tone}
                      size={214}
                      strokeWidth={17}
                      label={ring.label}
                    />
                  ))}
                </div>
                <div
                  style={{
                    borderTop: "1px solid rgba(255, 255, 255, 0.1)",
                    paddingTop: 16,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    Eval suites cover reasoning, coding, factuality, and safety
                  </span>
                  <Pill tone="cyan" size="sm">
                    unseen problems
                  </Pill>
                </div>
              </div>

              {/* ---- Vertical release gate ---- */}
              <div
                style={{
                  position: "absolute",
                  left: 704,
                  top: 36,
                  width: 190,
                  textAlign: "center",
                  ...tagStyle(TONE_STYLES.amber.main),
                }}
              >
                RELEASE GATE
              </div>
              <div
                style={{
                  ...CARD_BASE,
                  left: 764,
                  top: 80,
                  width: 72,
                  height: 840,
                  borderRadius: 20,
                  overflow: "hidden",
                  borderColor:
                    frame >= releaseCue ? TONE_STYLES.emerald.border : TONE_STYLES.amber.border,
                  boxShadow:
                    frame >= releaseCue
                      ? `0 0 26px ${TONE_STYLES.emerald.glow}, 0 14px 32px rgba(0,0,0,0.3)`
                      : "0 14px 32px rgba(0, 0, 0, 0.3)",
                }}
              >
                {Array.from({ length: 9 }, (_, idx) => {
                  const p = clamp01(
                    springAt(frame, fps, releaseCue + idx * 2, {
                      damping: 13,
                      stiffness: 185,
                    })
                  );
                  return (
                    <div
                      key={idx}
                      style={{
                        position: "absolute",
                        left: 9,
                        top: 54 + idx * 80,
                        width: 54,
                        height: 62,
                        borderRadius: 9,
                        backgroundColor:
                          frame >= releaseCue
                            ? "rgba(52, 211, 153, 0.16)"
                            : "rgba(245, 158, 11, 0.14)",
                        border: `1.5px solid ${
                          frame >= releaseCue ? TONE_STYLES.emerald.border : TONE_STYLES.amber.border
                        }`,
                        transform: `translateX(${(1 - p) * (idx % 2 === 0 ? 60 : -60)}px)`,
                        opacity: p,
                      }}
                    />
                  );
                })}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 24,
                    display: "flex",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color:
                      frame >= releaseCue ? TONE_STYLES.emerald.main : TONE_STYLES.amber.main,
                  }}
                >
                  {frame >= releaseCue ? "LOCKED" : "OPEN"}
                </div>
              </div>

              {/* ---- Model core + shield ---- */}
              <div
                style={{
                  ...CARD_BASE,
                  left: 892,
                  top: 170,
                  width: 320,
                  height: 440,
                  borderColor: "rgba(56, 189, 248, 0.36)",
                  padding: "20px 22px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.cyan.main)}>MODEL CORE</span>
                  {frame >= promptsCue ? (
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 800,
                        color: TONE_STYLES.rose.main,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `1px solid ${TONE_STYLES.rose.border}`,
                        borderRadius: 999,
                        padding: "3px 9px",
                        ...reveal(hubSpring, 6, 0.85),
                      }}
                    >
                      under test
                    </span>
                  ) : null}
                </div>
                <svg
                  width={276}
                  height={330}
                  viewBox="0 0 280 330"
                  style={{ display: "block", margin: "4px auto 0", overflow: "visible" }}
                >
                  {frame >= promptsCue ? (
                    <circle
                      cx={140}
                      cy={162}
                      r={118 + shieldPulse * 34}
                      fill="none"
                      stroke={TONE_STYLES.emerald.main}
                      strokeWidth={2}
                      opacity={(1 - shieldPulse) * 0.55}
                    />
                  ) : null}
                  <path
                    d="M 140 26 L 242 68 V 172 C 242 236 196 282 140 306 C 84 282 38 236 38 172 V 68 Z"
                    fill="rgba(52, 211, 153, 0.08)"
                    stroke={
                      frame >= promptsCue ? TONE_STYLES.emerald.main : "rgba(52, 211, 153, 0.55)"
                    }
                    strokeWidth={frame >= promptsCue ? 3 : 2}
                    strokeLinejoin="round"
                  />
                  <circle
                    cx={140}
                    cy={158}
                    r={74}
                    fill="rgba(20, 30, 54, 0.96)"
                    stroke={TONE_STYLES.cyan.main}
                    strokeWidth={2.5}
                  />
                  <text
                    x={140}
                    y={154}
                    textAnchor="middle"
                    fill={TONE_STYLES.cyan.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={20}
                    fontWeight={800}
                  >
                    MODEL
                  </text>
                  <text
                    x={140}
                    y={178}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={13}
                    fontWeight={600}
                  >
                    core
                  </text>
                  <text
                    x={140}
                    y={286}
                    textAnchor="middle"
                    fill={TONE_STYLES.emerald.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={13}
                    fontWeight={800}
                    letterSpacing="0.08em"
                  >
                    SHIELD
                  </text>
                </svg>
              </div>

              {/* ---- Red-team hub ---- */}
              {frame >= promptsCue - 2 ? (
              <div
                style={{
                  ...CARD_BASE,
                  left: 1310,
                  top: 80,
                  width: 350,
                  height: 190,
                  borderColor:
                    frame >= promptsCue ? TONE_STYLES.rose.border : "rgba(255,255,255,0.12)",
                  boxShadow:
                    frame >= promptsCue
                      ? `0 0 ${14 + 14 * hubSpring}px ${TONE_STYLES.rose.glow}, 0 14px 32px rgba(0,0,0,0.3)`
                      : "0 14px 32px rgba(0, 0, 0, 0.3)",
                  padding: "16px 20px",
                  ...reveal(hubSpring, 16, 0.96),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.rose.main)}>RED TEAM</span>
                  {frame >= promptsCue ? (
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        color: TONE_STYLES.rose.main,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `1.5px solid ${TONE_STYLES.rose.border}`,
                        borderRadius: 999,
                        padding: "4px 10px",
                        ...reveal(hubSpring, 8, 0.8),
                      }}
                    >
                      red team · live
                    </span>
                  ) : (
                    <Pill tone="neutral" size="sm">
                      standing by
                    </Pill>
                  )}
                </div>
                <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 7 }}>
                  {["Harmful instructions", "Private data leaks", "Rule-breaking prompts"].map(
                    (item, idx) => (
                      <div
                        key={item}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          fontSize: 18,
                          color:
                            frame >= promptsCue + idx * 6
                              ? C.textPrimary
                              : TOKENS.colors.textMuted,
                          fontWeight: 600,
                        }}
                      >
                        <span
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 7,
                            backgroundColor:
                              frame >= promptsCue + idx * 6
                                ? TONE_STYLES.rose.bg
                                : "rgba(255,255,255,0.04)",
                            border: `1px solid ${
                              frame >= promptsCue + idx * 6
                                ? TONE_STYLES.rose.border
                                : "rgba(255,255,255,0.1)"
                            }`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 11,
                            color: TONE_STYLES.rose.main,
                            flexShrink: 0,
                          }}
                        >
                          ▸
                        </span>
                        {item}
                      </div>
                    )
                  )}
                </div>
              </div>
              ) : null}

              {/* ---- Release checklist + status ---- */}
              <div
                style={{
                  ...CARD_BASE,
                  left: 1310,
                  top: 300,
                  width: 350,
                  height: 600,
                  padding: "18px 20px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.amber.main)}>RELEASE CHECKLIST</span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    pre-launch
                  </span>
                </div>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
                  {CHECK_ROWS.map((row, idx) => {
                    const tickAt = releaseCue + idx * 5;
                    const checked = frame >= tickAt;
                    const p = clamp01(
                      springAt(frame, fps, tickAt, { damping: 15, stiffness: 180 })
                    );
                    return (
                      <div
                        key={row.label}
                        style={{
                          height: 62,
                          borderRadius: 14,
                          backgroundColor: checked
                            ? "rgba(52, 211, 153, 0.08)"
                            : "rgba(255,255,255,0.03)",
                          border: `1.5px solid ${
                            checked ? TONE_STYLES.emerald.border : "rgba(255,255,255,0.1)"
                          }`,
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "0 14px",
                        }}
                      >
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: "50%",
                            backgroundColor: checked
                              ? TONE_STYLES.emerald.bg
                              : "rgba(255,255,255,0.04)",
                            border: `1.5px solid ${
                              checked ? TONE_STYLES.emerald.border : "rgba(255,255,255,0.14)"
                            }`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 800,
                            color: checked ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                            transform: `scale(${checked ? 0.75 + 0.25 * p : 1})`,
                            flexShrink: 0,
                          }}
                        >
                          {checked ? "✓" : idx + 1}
                        </span>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontSize: 19,
                              fontWeight: 700,
                              color: checked ? C.textPrimary : TOKENS.colors.textSecondary,
                            }}
                          >
                            {row.label}
                          </div>
                          <div style={{ fontSize: 13, color: TOKENS.colors.textMuted }}>
                            {row.detail}
                          </div>
                        </div>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 12,
                            fontWeight: 700,
                            color: checked ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                          }}
                        >
                          {checked ? "pass" : "wait"}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    borderRadius: 18,
                    backgroundColor:
                      frame >= releaseCue + 20
                        ? "rgba(245, 158, 11, 0.1)"
                        : "rgba(255, 255, 255, 0.03)",
                    border: `1.5px solid ${
                      frame >= releaseCue + 20
                        ? TONE_STYLES.amber.border
                        : "rgba(255, 255, 255, 0.1)"
                    }`,
                    padding: "16px 18px",
                    ...reveal(holdSpring, 12, 0.96),
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: TONE_STYLES.amber.main,
                        opacity: 0.55 + 0.45 * Math.abs(Math.sin(frame * 0.09)),
                      }}
                    />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.amber.main,
                      }}
                    >
                      HOLD FOR CHECKS
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    training doesn't end when the loss looks good
                  </div>
                </div>
              </div>

              {/* ---- Red-team probes ---- */}
              {frame >= promptsCue
                ? PROBES.map((probe, idx) => {
                    const start = promptsCue + 4 + idx * 6;
                    const p = progressBetween(frame, start, start + 26);
                    if (p <= 0) {
                      return null;
                    }
                    const [ox, oy] = probe.origin;
                    const [tx, ty] = probe.target;
                    const ctrlX = (ox + tx) / 2 + 6;
                    const ctrlY = Math.min(oy, ty) - 44;
                    const ripple = progressBetween(frame, start + 26, start + 48);
                    const invadeP = progressBetween(frame, start + 24, start + 40);
                    return (
                      <React.Fragment key={probe.label}>
                        <svg
                          width={1760}
                          height={972}
                          viewBox="0 0 1760 972"
                          style={{
                            position: "absolute",
                            inset: 0,
                            overflow: "visible",
                            pointerEvents: "none",
                          }}
                        >
                          <SvgPathDraw
                            d={`M ${ox} ${oy} Q ${ctrlX} ${ctrlY} ${tx} ${ty}`}
                            progress={p}
                            tone={probe.bounce ? "amber" : "rose"}
                            strokeWidth={3.2}
                          />
                          {probe.bounce && ripple > 0 && ripple < 1 ? (
                            <circle
                              cx={tx}
                              cy={ty}
                              r={10 + ripple * 26}
                              fill="none"
                              stroke={TONE_STYLES.emerald.main}
                              strokeWidth={3}
                              opacity={(1 - ripple) * 0.9}
                            />
                          ) : null}
                          {!probe.bounce ? (
                            <>
                              <SvgPathDraw
                                d={`M ${tx} ${ty} L 1056 384`}
                                progress={invadeP}
                                tone="rose"
                                strokeWidth={3}
                              />
                              <circle
                                cx={tx}
                                cy={ty}
                                r={7}
                                fill={TONE_STYLES.rose.main}
                                opacity={invadeP > 0.2 ? 1 : 0}
                              />
                            </>
                          ) : null}
                          {p > 0.92 ? (
                            <circle
                              cx={tx}
                              cy={ty}
                              r={5}
                              fill={
                                probe.bounce
                                  ? TONE_STYLES.amber.main
                                  : TONE_STYLES.rose.main
                              }
                            />
                          ) : null}
                        </svg>
                      </React.Fragment>
                    );
                  })
                : null}

              {/* Flagged badge for penetrating probes */}
              {PROBES.map((probe, idx) => {
                if (probe.bounce) {
                  return null;
                }
                const badgeAt = promptsCue + 4 + idx * 6 + 38;
                if (frame < badgeAt - 2) {
                  return null;
                }
                const p = clamp01(
                  springAt(frame, fps, badgeAt, { damping: 14, stiffness: 185 })
                );
                const left = idx === 1 ? 1100 : 1082;
                const top = idx === 1 ? 330 : 456;
                return (
                  <div
                    key={`flag-${probe.label}`}
                    style={{
                      position: "absolute",
                      left,
                      top,
                      padding: "4px 10px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      boxShadow: `0 0 14px ${TONE_STYLES.rose.glow}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      color: TONE_STYLES.rose.main,
                      whiteSpace: "nowrap",
                      ...reveal(p, 8, 0.75),
                    }}
                  >
                    ! flagged
                  </div>
                );
              })}
            </div>
          ) : null}

          {/* ==================== PHASE C: SAFETY TRADE-OFF ==================== */}
          {tradeoffOpacity > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: tradeoffOpacity }}>
              <div
                style={{
                  ...CARD_BASE,
                  left: 530,
                  top: 120,
                  width: 1150,
                  height: 720,
                  borderColor: "rgba(245, 158, 11, 0.36)",
                  padding: "22px 30px",
                  display: "flex",
                  flexDirection: "column",
                  ...reveal(tradeoffSpring, 20, 0.97),
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.amber.main)}>
                    SAFETY FINE-TUNING TRADE-OFF
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 27,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    refusals vs. helpfulness
                  </span>
                </div>

                <svg
                  width={1000}
                  height={270}
                  viewBox="0 0 1000 270"
                  style={{ display: "block", margin: "10px auto 0", overflow: "visible" }}
                >
                  <polygon points="500,118 464,174 536,174" fill="rgba(255,255,255,0.12)" />
                  <rect x={444} y={172} width={112} height={9} rx={4.5} fill="rgba(255,255,255,0.2)" />
                  <circle cx={500} cy={114} r={10} fill={TONE_STYLES.amber.main} />

                  <g transform={`rotate(${beamAngle} 500 114)`}>
                    <rect
                      x={120}
                      y={106}
                      width={760}
                      height={14}
                      rx={7}
                      fill={balanced ? TONE_STYLES.emerald.main : "rgba(245, 158, 11, 0.8)"}
                      style={{
                        transition: "fill 200ms ease",
                      }}
                    />
                    <line x1={180} y1={120} x2={180} y2={174} stroke="rgba(251,113,133,0.6)" strokeWidth={2.5} />
                    <line x1={820} y1={120} x2={820} y2={174} stroke="rgba(245,158,11,0.6)" strokeWidth={2.5} />

                    {/* Violation weight */}
                    <rect
                      x={62}
                      y={168}
                      width={236}
                      height={78}
                      rx={16}
                      fill="rgba(251, 113, 133, 0.14)"
                      stroke={TONE_STYLES.rose.border}
                      strokeWidth={1.5}
                    />
                    <text
                      x={180}
                      y={198}
                      textAnchor="middle"
                      fill={TONE_STYLES.rose.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={14}
                      fontWeight={800}
                    >
                      VIOLATION RATE
                    </text>
                    <text
                      x={180}
                      y={230}
                      textAnchor="middle"
                      fill={C.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={26}
                      fontWeight={800}
                    >
                      {Math.round(violationPct)}%
                    </text>

                    {/* False refusal weight */}
                    <rect
                      x={702}
                      y={168}
                      width={236}
                      height={78}
                      rx={16}
                      fill="rgba(245, 158, 11, 0.12)"
                      stroke={TONE_STYLES.amber.border}
                      strokeWidth={1.5}
                    />
                    <text
                      x={820}
                      y={198}
                      textAnchor="middle"
                      fill={TONE_STYLES.amber.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={14}
                      fontWeight={800}
                    >
                      FALSE REFUSALS
                    </text>
                    <text
                      x={820}
                      y={230}
                      textAnchor="middle"
                      fill={C.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={26}
                      fontWeight={800}
                    >
                      {Math.round(refusalPct)}%
                    </text>
                  </g>
                </svg>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 30,
                    marginTop: 2,
                  }}
                >
                  <div>
                    <MeterBar
                      label="Violation rate"
                      percent={violationPct}
                      tone="rose"
                      height={26}
                    />
                    <div style={{ marginTop: 6, fontSize: 16, color: TOKENS.colors.textMuted }}>
                      harmful outputs that slip through
                    </div>
                  </div>
                  <div>
                    <MeterBar
                      label="False refusal rate"
                      percent={refusalPct}
                      tone="amber"
                      height={26}
                    />
                    <div style={{ marginTop: 6, fontSize: 16, color: TOKENS.colors.textMuted }}>
                      benign requests wrongly refused
                    </div>
                  </div>
                </div>

                {/* Trade-off slider */}
                <div style={{ marginTop: 34, position: "relative" }}>
                  {frame >= violationCue + 56 ? (
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: -46,
                        transform: "translateX(-50%)",
                        ...reveal(safeSpring, 10, 0.85),
                      }}
                    >
                      <Pill tone="emerald" size="md">
                        ✓ safe + helpful zone
                      </Pill>
                    </div>
                  ) : null}
                  <div
                    style={{
                      position: "relative",
                      height: 26,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: "38%",
                        width: "24%",
                        top: 2,
                        bottom: 2,
                        borderRadius: 999,
                        backgroundColor: "rgba(52, 211, 153, 0.18)",
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                      }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        left: `${sliderT * 100}%`,
                        top: "50%",
                        width: 32,
                        height: 32,
                        marginLeft: -16,
                        marginTop: -16,
                        borderRadius: "50%",
                        backgroundColor: balanced ? TONE_STYLES.emerald.main : TONE_STYLES.amber.main,
                        border: `3px solid ${C.background}`,
                        boxShadow: balanced
                          ? `0 0 16px ${TONE_STYLES.emerald.glow}`
                          : `0 0 12px ${TONE_STYLES.amber.glow}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    <span>← stricter: more false refusals</span>
                    <span
                      style={{
                        color: balanced ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
                      }}
                    >
                      tuned refusal behavior
                    </span>
                    <span>more permissive: more violations →</span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: "auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: 14,
                    borderTop: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                    Safety tuning teaches refusal and safer alternatives — teams measure both
                    failure modes.
                  </span>
                  <Pill tone={balanced ? "emerald" : "amber"} size="sm">
                    {balanced ? "balanced" : "tuning"}
                  </Pill>
                </div>
              </div>
            </div>
          ) : null}

          {/* ==================== PHASE C/D: REFRAMED GATE CARD (LEFT) ==================== */}
          {frame >= violationCue - 2 ? (
            <div
              style={{
                ...CARD_BASE,
                left: 70,
                top: 120,
                width: 400,
                height: 720,
                borderColor:
                  frame >= overlapCue + 40
                    ? TONE_STYLES.emerald.border
                    : TONE_STYLES.amber.border,
                boxShadow:
                  frame >= overlapCue + 40
                    ? `0 0 ${20 + 12 * readySpring}px ${TONE_STYLES.emerald.glow}, 0 16px 36px rgba(0,0,0,0.32)`
                    : "0 16px 36px rgba(0, 0, 0, 0.32)",
                padding: "22px 24px",
                display: "flex",
                flexDirection: "column",
                opacity: gateCardOpacity,
                transform: `translateY(${(1 - gateCardOpacity) * 20}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={tagStyle(
                    frame >= overlapCue + 40
                      ? TONE_STYLES.emerald.main
                      : TONE_STYLES.amber.main
                  )}
                >
                  RELEASE GATE
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    color:
                      frame >= overlapCue + 40
                        ? TONE_STYLES.emerald.main
                        : TONE_STYLES.amber.main,
                    backgroundColor:
                      frame >= overlapCue + 40
                        ? TONE_STYLES.emerald.bg
                        : TONE_STYLES.amber.bg,
                    border: `1.5px solid ${
                      frame >= overlapCue + 40
                        ? TONE_STYLES.emerald.border
                        : TONE_STYLES.amber.border
                    }`,
                    borderRadius: 999,
                    padding: "4px 11px",
                  }}
                >
                  {frame >= overlapCue + 40 ? "READY AFTER CHECKS" : "HOLD FOR CHECKS"}
                </span>
              </div>

              {/* Closed gate slats */}
              <div
                style={{
                  marginTop: 18,
                  borderRadius: 18,
                  backgroundColor: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 7,
                }}
              >
                {Array.from({ length: 6 }, (_, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: 18,
                      borderRadius: 999,
                      background:
                        frame >= overlapCue + 40
                          ? "linear-gradient(90deg, rgba(52,211,153,0.65), rgba(52,211,153,0.28))"
                          : "linear-gradient(90deg, rgba(245,158,11,0.6), rgba(245,158,11,0.22))",
                      boxShadow:
                        frame >= overlapCue + 40
                          ? `0 0 12px ${TONE_STYLES.emerald.glow}`
                          : "none",
                    }}
                  />
                ))}
              </div>

              <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 9 }}>
                {CHECK_ROWS.map((row) => (
                  <div
                    key={row.label}
                    style={{
                      height: 52,
                      borderRadius: 14,
                      backgroundColor: "rgba(52, 211, 153, 0.07)",
                      border: `1px solid ${TONE_STYLES.emerald.border}`,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "0 14px",
                    }}
                  >
                    <span
                      style={{
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 14,
                        fontWeight: 800,
                        color: TONE_STYLES.emerald.main,
                        flexShrink: 0,
                      }}
                    >
                      ✓
                    </span>
                    <span style={{ fontSize: 19, fontWeight: 700, color: C.textPrimary, flex: 1 }}>
                      {row.label}
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      pass
                    </span>
                  </div>
                ))}
              </div>

              <div
                style={{
                  marginTop: "auto",
                  paddingTop: 14,
                  borderTop: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 26,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color:
                      frame >= overlapCue + 40
                        ? TONE_STYLES.emerald.main
                        : TOKENS.colors.textSecondary,
                  }}
                >
                  {frame >= overlapCue + 40
                    ? "checks passed — ready to ship"
                    : "loss is not the finish line"}
                </div>
              </div>
            </div>
          ) : null}

          {/* ==================== PHASE D: CONTAMINATION ==================== */}
          {frame >= overlapCue - 2 ? (
            <div style={{ position: "absolute", inset: 0, opacity: contaminationOpacity }}>
              <div
                style={{
                  ...CARD_BASE,
                  left: 530,
                  top: 120,
                  width: 1150,
                  height: 720,
                  borderColor: "rgba(251, 113, 133, 0.36)",
                  padding: "22px 30px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={tagStyle(TONE_STYLES.rose.main)}>BENCHMARK CONTAMINATION</span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 27,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    search for overlap · build fresh evaluations
                  </span>
                </div>

                <div style={{ marginTop: 12, display: "flex", gap: 26, flex: 1 }}>
                  {/* Venn + scanner */}
                  <svg
                    width={690}
                    height={470}
                    viewBox="0 0 690 470"
                    style={{ flexShrink: 0, overflow: "visible" }}
                  >
                    <defs>
                      <radialGradient id="ch6CorpusFill" cx="40%" cy="40%" r="70%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity={0.18} />
                        <stop offset="100%" stopColor="#38BDF8" stopOpacity={0.04} />
                      </radialGradient>
                      <radialGradient id="ch6BenchFill" cx="60%" cy="40%" r="70%">
                        <stop offset="0%" stopColor="#FB7185" stopOpacity={0.18} />
                        <stop offset="100%" stopColor="#FB7185" stopOpacity={0.04} />
                      </radialGradient>
                    </defs>

                    {/* Training corpus circle */}
                    <circle
                      cx={235}
                      cy={240}
                      r={185}
                      fill="url(#ch6CorpusFill)"
                      stroke="rgba(56, 189, 248, 0.55)"
                      strokeWidth={2.5}
                    />
                    {/* Benchmark test circle */}
                    <circle
                      cx={485}
                      cy={240}
                      r={185}
                      fill="url(#ch6BenchFill)"
                      stroke="rgba(251, 113, 133, 0.55)"
                      strokeWidth={2.5}
                    />

                    <text
                      x={235}
                      y={128}
                      textAnchor="middle"
                      fill={TONE_STYLES.cyan.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={800}
                      letterSpacing="0.06em"
                    >
                      TRAINING CORPUS
                    </text>
                    <text
                      x={235}
                      y={152}
                      textAnchor="middle"
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={12}
                      fontWeight={600}
                    >
                      trillions of tokens
                    </text>
                    <text
                      x={485}
                      y={128}
                      textAnchor="middle"
                      fill={TONE_STYLES.rose.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={800}
                      letterSpacing="0.06em"
                    >
                      BENCHMARK TEST
                    </text>
                    <text
                      x={485}
                      y={152}
                      textAnchor="middle"
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={12}
                      fontWeight={600}
                    >
                      held-out questions
                    </text>

                    {/* Overlap pulse */}
                    <ellipse
                      cx={360}
                      cy={240}
                      rx={72}
                      ry={132}
                      fill="rgba(251, 113, 133, 0.06)"
                      stroke={TONE_STYLES.rose.main}
                      strokeDasharray="8 8"
                      strokeWidth={2}
                      opacity={0.35 + 0.65 * leakSpring}
                    />

                    {/* Leaked question card */}
                    <g
                      opacity={leakSpring * (1 - removalP)}
                      transform={`translate(0 ${-removalP * 36})`}
                    >
                      <rect
                        x={296}
                        y={190}
                        width={128}
                        height={100}
                        rx={14}
                        fill="rgba(30, 20, 36, 0.96)"
                        stroke={TONE_STYLES.rose.main}
                        strokeWidth={2.5}
                        style={{
                          filter: `drop-shadow(0 0 ${12 * leakSpring}px ${TONE_STYLES.rose.glow})`,
                        }}
                      />
                      <text
                        x={360}
                        y={224}
                        textAnchor="middle"
                        fill={TONE_STYLES.rose.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={13}
                        fontWeight={800}
                      >
                        leaked Q
                      </text>
                      <text
                        x={360}
                        y={246}
                        textAnchor="middle"
                        fill={C.textPrimary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={12}
                        fontWeight={700}
                      >
                        test item
                      </text>
                      <text
                        x={360}
                        y={270}
                        textAnchor="middle"
                        fill={TOKENS.colors.textSecondary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={11}
                        fontWeight={600}
                      >
                        removed ✕
                      </text>
                    </g>

                    {/* Contamination scanner sweep */}
                    {scanP > 0 && scanP < 1 ? (
                      <g opacity={Math.min(1, scanP * 8) * Math.min(1, (1 - scanP) * 8)}>
                        <rect
                          x={60 + scanP * 632 - 14}
                          y={40}
                          width={28}
                          height={410}
                          fill="rgba(56, 189, 248, 0.12)"
                        />
                        <line
                          x1={60 + scanP * 632}
                          y1={40}
                          x2={60 + scanP * 632}
                          y2={450}
                          stroke={TONE_STYLES.cyan.main}
                          strokeWidth={3}
                        />
                      </g>
                    ) : null}

                    {/* Labels under circles */}
                    <text
                      x={150}
                      y={448}
                      textAnchor="middle"
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={13}
                      fontWeight={700}
                    >
                      what the model saw
                    </text>
                    <text
                      x={575}
                      y={448}
                      textAnchor="middle"
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={13}
                      fontWeight={700}
                    >
                      what the test measures
                    </text>
                  </svg>

                  {/* Right annotation column */}
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      paddingTop: 6,
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 20,
                        backgroundColor: "rgba(251, 113, 133, 0.08)",
                        border: "1.5px solid rgba(251, 113, 133, 0.42)",
                        padding: "16px 20px",
                        ...reveal(leakSpring, 16, 0.96),
                      }}
                    >
                      <span style={tagStyle(TONE_STYLES.rose.main)}>THE TRAP</span>
                      <div
                        style={{
                          marginTop: 8,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 27,
                          fontWeight: 700,
                          lineHeight: 1.15,
                          color: C.textPrimary,
                        }}
                      >
                        Scores inflate without real capability
                      </div>
                      <div style={{ marginTop: 8, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                        Leaked test questions get memorized instead of solved.
                      </div>
                    </div>

                    <div
                      style={{
                        borderRadius: 20,
                        backgroundColor: "rgba(52, 211, 153, 0.08)",
                        border: "1.5px solid rgba(52, 211, 153, 0.45)",
                        padding: "16px 20px",
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        ...reveal(sealSpring, 16, 0.9),
                      }}
                    >
                      <div
                        style={{
                          width: 112,
                          height: 112,
                          borderRadius: "50%",
                          border: `3px dashed ${TONE_STYLES.emerald.main}`,
                          backgroundColor: "rgba(52, 211, 153, 0.1)",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 2,
                          transform: `rotate(-9deg) scale(${0.7 + 0.3 * sealSpring})`,
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 21,
                            fontWeight: 800,
                            color: TONE_STYLES.emerald.main,
                          }}
                        >
                          UNSEEN
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 700,
                            color: TONE_STYLES.emerald.main,
                          }}
                        >
                          fresh ✓
                        </span>
                      </div>
                      <div>
                        <span style={tagStyle(TONE_STYLES.emerald.main)}>FRESH EVALS</span>
                        <div
                          style={{
                            marginTop: 6,
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 25,
                            fontWeight: 700,
                            lineHeight: 1.16,
                            color: C.textPrimary,
                          }}
                        >
                          New questions that never entered training
                        </div>
                        <div
                          style={{
                            marginTop: 6,
                            fontSize: 16,
                            color: TOKENS.colors.textSecondary,
                          }}
                        >
                          Check whether scores hold up on unseen problems.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom strip */}
                <div
                  style={{
                    marginTop: 10,
                    borderRadius: 16,
                    backgroundColor: "rgba(22, 33, 56, 0.8)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    padding: "12px 20px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    ...reveal(sealSpring, 12, 0.98),
                  }}
                >
                  <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    Search for overlap between training corpus and benchmark test → remove leaks →
                    build fresh evaluations
                  </span>
                  <Pill tone="emerald" size="sm">
                    real capability
                  </Pill>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
