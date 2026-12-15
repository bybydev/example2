import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { progressBetween, springAt } from "../../ui/motion";
import { SvgPathDraw } from "../../ui/diagrams";
import { Card } from "../../ui/primitives";

type Cues = Record<string, number>;

const CANVAS_W = 1760;
const CANVAS_H = 972;

const GRID_COLS = 14;
const GRID_ROWS = 8;
const GRID_CELLS = GRID_COLS * GRID_ROWS;

const PARALLEL_CARDS: Array<{
  key: "data" | "tensor" | "pipeline" | "context";
  label: string;
  caption: string;
  tone: SemanticTone;
}> = [
  { key: "data", label: "DATA", caption: "split batches", tone: "cyan" },
  { key: "tensor", label: "TENSOR", caption: "split matrices", tone: "emerald" },
  { key: "pipeline", label: "PIPELINE", caption: "split layers", tone: "amber" },
  { key: "context", label: "CONTEXT", caption: "split sequences", tone: "rose" },
];

export const InfraScene: React.FC<{ cues: Cues }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shardP = progressBetween(frame, cues.shards, cues.gpus + 26);
  const gpuP = springAt(frame, fps, cues.gpus, { damping: 16, stiffness: 150, mass: 0.85 });
  const thousandsP = progressBetween(frame, cues.thousands, cues.thousands + 18);

  const cardProgress: Record<string, number> = {};
  PARALLEL_CARDS.forEach((card) => {
    cardProgress[card.key] = springAt(frame, fps, cues[card.key], {
      damping: 15,
      stiffness: 170,
      mass: 0.8,
    });
  });

  const panelExit = progressBetween(frame, cues.machines - 2, cues.machines + 12);
  const lowP = springAt(frame, fps, cues.lowPrecision, { damping: 16, stiffness: 150, mass: 0.85 });
  const eightP = progressBetween(frame, cues.eightBit, cues.eightBit + 16);
  const gradientP = springAt(frame, fps, cues.gradient, { damping: 16, stiffness: 155, mass: 0.85 });
  const lrP = springAt(frame, fps, cues.lr, { damping: 16, stiffness: 155, mass: 0.85 });
  const stableP = progressBetween(frame, cues.stable, cues.stable + 14);
  const lrCurveP = progressBetween(frame, cues.lr + 4, cues.lr + 36);

  const dashboardP = springAt(frame, fps, cues.machines, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });
  const failP = progressBetween(frame, cues.fail, cues.fail + 16);
  const metaP = progressBetween(frame, cues.meta, cues.meta + 14);
  const count466P = progressBetween(frame, cues.inter466, cues.inter466 + 24);
  const includingP = progressBetween(frame, cues.including, cues.including + 14);
  const count419P = progressBetween(frame, cues.inter419, cues.inter419 + 24);
  const fiftyFourP = springAt(frame, fps, cues.fiftyFour, { damping: 15, stiffness: 160, mass: 0.85 });
  const unexpectedP = progressBetween(frame, cues.unexpected, cues.unexpected + 14);
  const tickerSplitP = progressBetween(frame, cues.including, cues.including + 14);
  const checkpointP = springAt(frame, fps, cues.checkpoint, { damping: 15, stiffness: 165, mass: 0.8 });
  const healthP = springAt(frame, fps, cues.health, { damping: 15, stiffness: 165, mass: 0.8 });
  const automaticP = springAt(frame, fps, cues.automatic, { damping: 15, stiffness: 165, mass: 0.8 });
  const optionalP = progressBetween(frame, cues.optional, cues.optional + 16);
  const conclusionP = progressBetween(frame, cues.optional + 16, cues.optional + 38);
  const survivesP = progressBetween(frame, cues.survives, cues.survives + 14);
  const finishP = progressBetween(frame, cues.finish, cues.finish + 14);

  const scanCell =
    (Math.floor(frame / 4) % GRID_COLS) + (Math.floor(frame / 56) % GRID_ROWS) * GRID_COLS;

  return (
    <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
      {/* Global P9 heading (busy diagram beat: compact heading, no SectionTitle) */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 0,
          width: CANVAS_W,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: TONE_STYLES.rose.main,
          }}
        >
          SCALE IS HARD
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: TOKENS.fonts.display,
            fontSize: 38,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
          }}
        >
          The frontier is an engineering problem
        </div>
      </div>

      {/* ===================== Persistent left cluster panel ===================== */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 142,
          width: 600,
          height: 726,
        }}
      >
        <Card
          tone="cyan"
          glow={gpuP > 0.2}
          padding={24}
          style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.09em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              COMPUTE CLUSTER
            </span>
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                color: TONE_STYLES.cyan.main,
                opacity: Math.max(0, Math.min(1, gpuP)),
                transform: `scale(${interpolate(gpuP, [0, 1], [0.8, 1])})`,
              }}
            >
              16,000+ H100s
            </span>
          </div>

          {/* GPU grid */}
          <div
            style={{
              marginTop: 22,
              display: "grid",
              gridTemplateColumns: `repeat(${GRID_COLS}, 32px)`,
              gap: 7,
            }}
          >
            {Array.from({ length: GRID_CELLS }).map((_, idx) => {
              const threshold = (idx / GRID_CELLS) * 0.86;
              const filled = shardP > threshold;
              const local = Math.max(0, Math.min(1, (shardP - threshold) / 0.14));
              const isScan = idx === scanCell;
              return (
                <span
                  key={idx}
                  style={{
                    width: 32,
                    height: 28,
                    borderRadius: 7,
                    boxSizing: "border-box",
                    backgroundColor: filled
                      ? `rgba(56, 189, 248, ${0.35 + local * 0.45})`
                      : "rgba(255,255,255,0.035)",
                    border: `1px solid ${
                      isScan
                        ? TONE_STYLES.cyan.main
                        : filled
                        ? TONE_STYLES.cyan.border
                        : "rgba(255,255,255,0.09)"
                    }`,
                    boxShadow: isScan ? `0 0 14px ${TONE_STYLES.cyan.glow}` : undefined,
                  }}
                />
              );
            })}
          </div>

          <div
            style={{
              marginTop: 16,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: TOKENS.colors.textMuted,
            }}
          >
            <span>illustrative shards</span>
            <span>one model · one training run</span>
          </div>

          <div
            style={{
              marginTop: 22,
              paddingTop: 20,
              borderTop: `1px solid ${TOKENS.colors.border}`,
              opacity: thousandsP,
              transform: `translateY(${interpolate(thousandsP, [0, 1], [10, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 28,
                fontWeight: 700,
                lineHeight: 1.2,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Shard the model and the data across thousands of GPUs.
            </div>
            <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
              {["weights", "batches", "optimizer state", "gradients"].map((item) => (
                <span
                  key={item}
                  style={{
                    padding: "6px 12px",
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
          </div>

          <div style={{ flex: 1 }} />

          <div
            style={{
              padding: "14px 16px",
              borderRadius: 16,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              lineHeight: 1.35,
              color: TOKENS.colors.textSecondary,
            }}
          >
            <span style={{ color: TONE_STYLES.cyan.main }}>Coordination overhead</span> grows with
            every added GPU.
          </div>
        </Card>
      </div>

      {/* ===================== Right side: sharding + numerics, then reliability ===================== */}
      {panelExit < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - panelExit }}>
          {/* 4D parallelism panel */}
          <div style={{ position: "absolute", left: 688, top: 142, width: 1012, height: 300 }}>
            <Card padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  FOUR WAYS TO SHARD THE WORK
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1px solid ${TOKENS.colors.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  4D parallelism
                </span>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 14 }}>
                {PARALLEL_CARDS.map((card) => {
                  const p = cardProgress[card.key];
                  const t = TONE_STYLES[card.tone];
                  return (
                    <div
                      key={card.key}
                      style={{
                        width: 230,
                        height: 204,
                        boxSizing: "border-box",
                        padding: "14px 16px",
                        borderRadius: 16,
                        backgroundColor: p > 0.05 ? t.bg : "transparent",
                        border: `1.5px solid ${p > 0.05 ? t.border : "rgba(255,255,255,0.07)"}`,
                        opacity: Math.max(0, Math.min(1, p)),
                        transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 19,
                            fontWeight: 800,
                            letterSpacing: "0.06em",
                            color: t.main,
                          }}
                        >
                          {card.label}
                        </span>
                        <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                          {card.caption}
                        </span>
                      </div>
                      <div style={{ marginTop: 14 }}>
                        <ParallelGlyph kind={card.key} tone={card.tone} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Numerics & stability panel */}
          {frame >= cues.lowPrecision - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 688,
                top: 458,
                width: 1012,
                height: 240,
                opacity: Math.max(0, Math.min(1, lowP)),
                transform: `translateY(${interpolate(lowP, [0, 1], [16, 0])}px)`,
              }}
            >
              <Card tone="cyan" padding={20} style={{ height: "100%", boxSizing: "border-box" }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  NUMERICS &amp; STABILITY
                </div>
                <div style={{ marginTop: 12, display: "flex", gap: 18 }}>
                  {/* Low precision */}
                  <div
                    style={{
                      width: 314,
                      height: 156,
                      boxSizing: "border-box",
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TOKENS.colors.border}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      LOW PRECISION
                    </div>
                    <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8 }}>
                      <span
                        style={{
                          padding: "6px 10px",
                          borderRadius: 10,
                          backgroundColor: "rgba(255,255,255,0.06)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 22,
                          fontWeight: 800,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        BF16
                      </span>
                      <span style={{ fontSize: 22, color: TOKENS.colors.textMuted }}>→</span>
                      <span
                        style={{
                          padding: "6px 12px",
                          borderRadius: 10,
                          backgroundColor: TONE_STYLES.cyan.bg,
                          border: `1.5px solid ${TONE_STYLES.cyan.main}`,
                          boxShadow: eightP > 0.05 ? `0 0 18px ${TONE_STYLES.cyan.glow}` : undefined,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 24,
                          fontWeight: 800,
                          color: TONE_STYLES.cyan.main,
                        }}
                      >
                        FP8
                      </span>
                    </div>
                    <div
                      style={{
                        marginTop: 12,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                        opacity: eightP,
                      }}
                    >
                      8-bit floats · speed up the math
                    </div>
                  </div>

                  {/* Gradient accumulation */}
                  <div
                    style={{
                      width: 280,
                      height: 156,
                      boxSizing: "border-box",
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1.5px solid ${gradientP > 0.05 ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                      opacity: Math.max(0, Math.min(1, gradientP)),
                      transform: `translateY(${interpolate(gradientP, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      GRADIENT ACCUMULATION
                    </div>
                    <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 7 }}>
                      {[0, 1, 2, 3].map((i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 12,
                              fontWeight: 700,
                              color: TOKENS.colors.textMuted,
                              width: 34,
                            }}
                          >
                            μ{i + 1}
                          </span>
                          <span
                            style={{
                              flex: 1,
                              height: 12,
                              borderRadius: 999,
                              backgroundColor: "rgba(255,255,255,0.06)",
                              overflow: "hidden",
                            }}
                          >
                            <span
                              style={{
                                display: "block",
                                width: `${68 + i * 8}%`,
                                height: "100%",
                                borderRadius: 999,
                                backgroundColor: TONE_STYLES.emerald.main,
                                opacity: 0.6 + i * 0.1,
                              }}
                            />
                          </span>
                        </div>
                      ))}
                    </div>
                    <div
                      style={{
                        marginTop: 9,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      sum micro-batches → one update
                    </div>
                  </div>

                  {/* Learning-rate schedule */}
                  <div
                    style={{
                      width: 330,
                      height: 156,
                      boxSizing: "border-box",
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1.5px solid ${stableP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.border}`,
                      boxShadow: stableP > 0.05 ? `0 0 22px ${TONE_STYLES.amber.glow}` : undefined,
                      opacity: Math.max(0, Math.min(1, lrP)),
                      transform: `translateY(${interpolate(lrP, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          color: TONE_STYLES.amber.main,
                        }}
                      >
                        LEARNING-RATE SCHEDULE
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 12,
                          fontWeight: 800,
                          color: TONE_STYLES.amber.main,
                          opacity: stableP,
                        }}
                      >
                        stable
                      </span>
                    </div>
                    <svg width={300} height={100} viewBox="0 0 306 100" style={{ marginTop: 6 }}>
                      <line x1={8} y1={80} x2={298} y2={80} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
                      <line x1={8} y1={14} x2={8} y2={80} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
                      <SvgPathDraw
                        d="M 10 76 L 48 28 C 110 18, 190 40, 294 72"
                        progress={lrCurveP}
                        tone="amber"
                        strokeWidth={4}
                      />
                      <circle cx={48} cy={28} r={5} fill={TONE_STYLES.amber.main} opacity={lrCurveP} />
                    </svg>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      <span>warm up</span>
                      <span>decay slowly</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ===================== Reliability dashboard ===================== */}
      {frame >= cues.machines - 2 ? (
        <div
          style={{
            position: "absolute",
            left: 688,
            top: 142,
            width: 1012,
            height: 726,
            opacity: Math.max(0, Math.min(1, dashboardP)),
            transform: `translateY(${interpolate(dashboardP, [0, 1], [18, 0])}px)`,
          }}
        >
          <Card tone="rose" padding={26} style={{ height: "100%", boxSizing: "border-box" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TONE_STYLES.rose.main,
                  }}
                >
                  FAILURE IS ROUTINE
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 38,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    opacity: failP,
                    transform: `translateY(${interpolate(failP, [0, 1], [8, 0])}px)`,
                  }}
                >
                  Machines fail constantly.
                </div>
              </div>
              <span
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${TOKENS.colors.borderStrong}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                  opacity: metaP,
                  transform: `translateY(${interpolate(metaP, [0, 1], [8, 0])}px)`,
                }}
              >
                Meta · Llama 3
              </span>
            </div>

            {/* Interruption ticker */}
            <div style={{ marginTop: 20, display: "flex", gap: 18 }}>
              <div
                style={{
                  width: interpolate(tickerSplitP, [0, 1], [960, 560]),
                  height: 190,
                  boxSizing: "border-box",
                  padding: "18px 22px",
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 92,
                      fontWeight: 800,
                      lineHeight: 0.95,
                      letterSpacing: "-0.04em",
                      color: TONE_STYLES.amber.main,
                      opacity: frame >= cues.inter466 - 2 ? 1 : 0,
                    }}
                  >
                    {Math.round(466 * count466P)}
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    interruptions
                  </div>
                </div>
                <div style={{ flex: 1, borderLeft: `1px solid ${TOKENS.colors.border}`, paddingLeft: 22 }}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 52,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: TOKENS.colors.textPrimary,
                      opacity: Math.max(0, Math.min(1, fiftyFourP)),
                      transform: `translateY(${interpolate(fiftyFourP, [0, 1], [10, 0])}px)`,
                    }}
                  >
                    54 days
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      lineHeight: 1.35,
                      color: TOKENS.colors.textSecondary,
                      opacity: Math.max(0, Math.min(1, fiftyFourP)),
                    }}
                  >
                    one training window
                    <br />
                    on the largest Llama 3 run
                  </div>
                </div>
              </div>

              {frame >= cues.including ? (
              <div
                style={{
                  width: 382,
                  height: 190,
                  boxSizing: "border-box",
                  padding: "18px 22px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  boxShadow: unexpectedP > 0.05 ? `0 0 28px ${TONE_STYLES.rose.glow}` : undefined,
                  opacity: Math.max(0, Math.min(1, includingP)),
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 92,
                    fontWeight: 800,
                    lineHeight: 0.95,
                    letterSpacing: "-0.04em",
                    color: TONE_STYLES.rose.main,
                    opacity: frame >= cues.inter419 ? 1 : 0,
                  }}
                >
                  {Math.round(419 * count419P)}
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    lineHeight: 1.35,
                    color: TOKENS.colors.textSecondary,
                    opacity: Math.max(0, unexpectedP),
                  }}
                >
                  unexpected failures
                  <br />
                  <span style={{ color: TONE_STYLES.rose.main }}>out of 466 interruptions</span>
                </div>
              </div>
              ) : null}
            </div>

            {/* Recovery loop */}
            <div style={{ marginTop: 22, display: "flex", alignItems: "center", gap: 14 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.09em",
                  color: TONE_STYLES.emerald.main,
                }}
              >
                THE RECOVERY LOOP
              </span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${TOKENS.colors.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: optionalP,
                }}
              >
                not optional extras
              </span>
            </div>
            <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 12 }}>
              <RecoveryStep
                index="01"
                title="Checkpointing"
                detail="snapshot weights often"
                p={checkpointP}
              />
              <Arrow p={checkpointP} />
              <RecoveryStep
                index="02"
                title="Health checks"
                detail="catch silent corruption"
                p={healthP}
              />
              <Arrow p={healthP} />
              <RecoveryStep
                index="03"
                title="Automatic restarts"
                detail="resume from the snapshot"
                p={automaticP}
              />
            </div>

            {/* Conclusion strip */}
            <div
              style={{
                marginTop: 22,
                padding: "16px 22px",
                borderRadius: 16,
                backgroundColor: conclusionP > 0.05 ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${
                  finishP > 0.05
                    ? TONE_STYLES.emerald.main
                    : conclusionP > 0.05
                    ? TONE_STYLES.emerald.border
                    : TOKENS.colors.border
                }`,
                boxShadow: finishP > 0.05 ? `0 0 26px ${TONE_STYLES.emerald.glow}` : undefined,
                display: "flex",
                justifyContent: "flex-start",
                alignItems: "center",
                gap: 18,
                opacity: Math.max(0, conclusionP),
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 25,
                  fontWeight: 700,
                  lineHeight: 1.25,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                How a run{" "}
                <span style={{ color: survivesP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.textPrimary }}>
                  survives
                </span>{" "}
                long enough to{" "}
                <span style={{ color: finishP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.textPrimary }}>
                  finish.
                </span>
              </div>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  );
};

const ParallelGlyph: React.FC<{ kind: "data" | "tensor" | "pipeline" | "context"; tone: SemanticTone }> = ({
  kind,
  tone,
}) => {
  const t = TONE_STYLES[tone];
  if (kind === "data") {
    return (
      <div style={{ display: "flex", gap: 10 }}>
        {[0, 1, 2].map((s) => (
          <div key={s} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5 }}>
            {[0, 1, 2].map((r) => (
              <span
                key={r}
                style={{
                  height: 19,
                  borderRadius: 5,
                  backgroundColor: (r + s) % 2 === 0 ? t.bg : "rgba(255,255,255,0.06)",
                  border: `1px solid ${(r + s) % 2 === 0 ? t.border : TOKENS.colors.border}`,
                }}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }
  if (kind === "tensor") {
    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 8 }}>
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              height: 32,
              borderRadius: 8,
              backgroundColor: i % 2 === 0 ? t.bg : "rgba(255,255,255,0.05)",
              border: `1.5px solid ${i % 2 === 0 ? t.border : TOKENS.colors.border}`,
            }}
          />
        ))}
      </div>
    );
  }
  if (kind === "pipeline") {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {[0, 1, 2].map((i) => (
          <React.Fragment key={i}>
            <span
              style={{
                flex: 1,
                height: 68,
                borderRadius: 8,
                backgroundColor: t.bg,
                border: `1.5px solid ${t.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                color: t.main,
              }}
            >
              L{i + 1}
            </span>
            {i < 2 ? <span style={{ fontSize: 16, color: TOKENS.colors.textMuted }}>→</span> : null}
          </React.Fragment>
        ))}
      </div>
    );
  }
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {[0, 1, 2].map((row) => (
        <div key={row} style={{ display: "flex", gap: 6 }}>
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              style={{
                flex: 1,
                height: 18,
                borderRadius: 5,
                backgroundColor: row === 0 && i < 2 ? t.bg : "rgba(255,255,255,0.06)",
                border: `1px solid ${row === 0 && i < 2 ? t.border : TOKENS.colors.border}`,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

const Arrow: React.FC<{ p: number }> = ({ p }) => (
  <span
    style={{
      width: 24,
      textAlign: "center",
      fontSize: 24,
      color: TOKENS.colors.textMuted,
      opacity: Math.max(0, Math.min(1, p)),
      flexShrink: 0,
    }}
  >
    →
  </span>
);

const RecoveryStep: React.FC<{ index: string; title: string; detail: string; p: number }> = ({
  index,
  title,
  detail,
  p,
}) => (
  <div
    style={{
      flex: 1,
      height: 128,
      boxSizing: "border-box",
      padding: "16px 18px",
      borderRadius: 16,
      backgroundColor: TONE_STYLES.emerald.bg,
      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
      opacity: Math.max(0, Math.min(1, p)),
      transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
    }}
  >
    <div
      style={{
        fontFamily: TOKENS.fonts.mono,
        fontSize: 14,
        fontWeight: 800,
        letterSpacing: "0.08em",
        color: TONE_STYLES.emerald.main,
      }}
    >
      {index}
    </div>
    <div
      style={{
        marginTop: 8,
        fontFamily: TOKENS.fonts.display,
        fontSize: 24,
        fontWeight: 700,
        color: TOKENS.colors.textPrimary,
      }}
    >
      {title}
    </div>
    <div
      style={{
        marginTop: 6,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 13,
        fontWeight: 600,
        lineHeight: 1.35,
        color: TOKENS.colors.textSecondary,
      }}
    >
      {detail}
    </div>
  </div>
);
