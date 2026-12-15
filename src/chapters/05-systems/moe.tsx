import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { progressBetween, springAt } from "../../ui/motion";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import { Card } from "../../ui/primitives";

type Cues = Record<string, number>;

const CANVAS_W = 1760;
const CANVAS_H = 972;

const EXPERT_ACTIVE = [1, 6];
const SAMPLE_TOKENS = ["The", "cat", "sat", "on"];

export const MoeScene: React.FC<{ cues: Cues }> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const moveP = springAt(frame, fps, cues.instead, { damping: 18, stiffness: 140, mass: 0.9 });
  const ffnP = progressBetween(frame, cues.ffn, cues.ffn + 14);
  const mixtureP = springAt(frame, fps, cues.mixture, { damping: 16, stiffness: 150, mass: 0.85 });
  const routerP = progressBetween(frame, cues.router, cues.router + 20);
  const fewP = progressBetween(frame, cues.few, cues.few + 16);
  const deepseekP = springAt(frame, fps, cues.deepseek, { damping: 16, stiffness: 150, mass: 0.85 });
  const totalP = progressBetween(frame, cues.total, cues.total + 24);
  const activeP = progressBetween(frame, cues.active, cues.active + 24);
  const capacityP = springAt(frame, fps, cues.capacity, { damping: 16, stiffness: 155, mass: 0.85 });
  const wholeP = progressBetween(frame, cues.whole, cues.whole + 18);

  const viewAOut = progressBetween(frame, cues.rotary - 8, cues.rotary + 6);
  const viewBIn = progressBetween(frame, cues.rotary - 6, cues.rotary + 8);

  const rotaryP = springAt(frame, fps, cues.rotary, { damping: 15, stiffness: 160, mass: 0.85 });
  const contextP = progressBetween(frame, cues.context, cues.context + 18);
  const groupedP = springAt(frame, fps, cues.grouped, { damping: 15, stiffness: 160, mass: 0.85 });
  const memAnim = progressBetween(frame, cues.grouped + 10, cues.memory + 10);
  const memoryP = progressBetween(frame, cues.memory, cues.memory + 14);
  const multiP = springAt(frame, fps, cues.multi, { damping: 15, stiffness: 160, mass: 0.85 });
  const aheadP = progressBetween(frame, cues.ahead, cues.ahead + 16);

  const activeTokenIdx =
    frame >= cues.few ? Math.floor((frame - cues.few) / 22) % SAMPLE_TOKENS.length : -1;
  const packetProgress = frame >= cues.few ? ((frame - cues.few) % 48) / 48 : 0;
  const ringAngle = (frame * 1.4) % 360;

  return (
    <div style={{ position: "relative", width: CANVAS_W, height: CANVAS_H }}>
      {/* ===================== View A: Dense block -> MoE + DeepSeek ===================== */}
      {viewAOut < 1 ? (
        <div style={{ position: "absolute", inset: 0, opacity: 1 - viewAOut }}>
          <div
            style={{
              position: "absolute",
              top: 32,
              left: 0,
              width: CANVAS_W,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              INSIDE THE TRANSFORMER BLOCK
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 40,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              The recipe keeps getting refined
            </div>
          </div>

          {/* Dense decoder block — starts centered, shifts left on "Instead" */}
          <div
            style={{
              position: "absolute",
              left: 500,
              top: 236,
              width: 760,
              height: 430,
              transform: `translate(${interpolate(moveP, [0, 1], [0, -440])}px, ${interpolate(
                moveP,
                [0, 1],
                [0, -96]
              )}px) scale(${interpolate(moveP, [0, 1], [1, 0.75])})`,
              transformOrigin: "top left",
            }}
          >
            <Card
              tone={ffnP > 0.05 ? "amber" : "cyan"}
              glow={ffnP > 0.05}
              padding={26}
              style={{
                width: "100%",
                height: "100%",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  DECODER BLOCK
                </span>
                <span
                  style={{
                    padding: "4px 14px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  baseline
                </span>
              </div>

              <div
                style={{
                  marginTop: 18,
                  padding: "18px 20px",
                  borderRadius: 16,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${TOKENS.colors.border}`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  ATTENTION
                </div>
                <div style={{ marginTop: 6, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  tokens mix information from earlier positions
                </div>
                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  {[64, 44, 86, 56, 74, 48, 92, 60].map((w, i) => (
                    <span
                      key={i}
                      style={{
                        width: `${w * 0.6}px`,
                        height: 16,
                        borderRadius: 5,
                        backgroundColor: "rgba(56, 189, 248, 0.32)",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div
                style={{
                  height: 26,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 22,
                  color: TOKENS.colors.textMuted,
                }}
              >
                ↓
              </div>

              <div
                style={{
                  flex: 1,
                  padding: "18px 20px",
                  borderRadius: 16,
                  backgroundColor: ffnP > 0.05 ? TONE_STYLES.amber.bg : TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${
                    ffnP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.border
                  }`,
                  boxShadow: ffnP > 0.05 ? `0 0 26px ${TONE_STYLES.amber.glow}` : undefined,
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
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: ffnP > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary,
                    }}
                  >
                    FEED-FORWARD
                  </span>
                  <span
                    style={{
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: TONE_STYLES.amber.main,
                      opacity: ffnP,
                    }}
                  >
                    one dense network
                  </span>
                </div>
                <div style={{ marginTop: 6, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  every token passes through the same big FFN
                </div>
                <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
                  {[100, 82, 94, 70].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        width: `${w}%`,
                        height: 14,
                        borderRadius: 999,
                        backgroundColor:
                          ffnP > 0.05 ? TONE_STYLES.amber.main : "rgba(168, 184, 206, 0.4)",
                        opacity: 0.85 - i * 0.12,
                      }}
                    />
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* MoE layer card */}
          {frame >= cues.mixture - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 670,
                top: 140,
                width: 1030,
                height: 500,
                opacity: Math.max(0, Math.min(1, mixtureP)),
                transform: `translateY(${interpolate(mixtureP, [0, 1], [20, 0])}px)`,
              }}
            >
              <Card
                tone="cyan"
                glow
                padding={22}
                style={{
                  width: "100%",
                  height: "100%",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    MIXTURE OF EXPERTS LAYER
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    illustrative slice · 8 experts shown
                  </span>
                </div>

                <div style={{ position: "relative", width: "100%", height: 316, marginTop: 10 }}>
                  <svg
                    width={982}
                    height={316}
                    viewBox="0 0 982 316"
                    style={{ position: "absolute", inset: 0, overflow: "visible" }}
                  >
                    {/* tokens -> router */}
                    <SvgLink
                      x1={134}
                      y1={168}
                      x2={172}
                      y2={168}
                      progress={routerP}
                      tone="cyan"
                      strokeWidth={3}
                      arrow
                    />
                    {/* router -> experts */}
                    {Array.from({ length: 8 }).map((_, idx) => {
                      const col = idx % 4;
                      const row = Math.floor(idx / 4);
                      const cy = row === 0 ? 85 : 225;
                      const ex = 366 + col * 158;
                      const active = EXPERT_ACTIVE.includes(idx);
                      return (
                        <SvgLink
                          key={idx}
                          x1={316}
                          y1={168}
                          x2={ex - 2}
                          y2={cy}
                          progress={routerP}
                          tone={active ? "emerald" : "neutral"}
                          strokeWidth={active ? 3 : 1.5}
                          dashed={!active}
                          arrow
                          opacity={active ? Math.max(0, Math.min(1, fewP)) : 0.35}
                        />
                      );
                    })}
                    {frame >= cues.few
                      ? [0, 1].map((i) => {
                          const idx = EXPERT_ACTIVE[i];
                          const col = idx % 4;
                          const row = Math.floor(idx / 4);
                          const cy = row === 0 ? 85 : 225;
                          return (
                            <SvgPacket
                              key={i}
                              x1={320}
                              y1={168}
                              x2={360}
                              y2={cy}
                              progress={(packetProgress + i * 0.25) % 1}
                              tone="emerald"
                              radius={5}
                            />
                          );
                        })
                      : null}
                  </svg>

                  {/* Token chips */}
                  {SAMPLE_TOKENS.map((token, i) => {
                    const active = i === activeTokenIdx;
                    return (
                      <div
                        key={token}
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 22 + i * 62,
                          width: 124,
                          height: 44,
                          borderRadius: 12,
                          backgroundColor: active ? TONE_STYLES.cyan.bg : TOKENS.colors.surfaceElevated,
                          border: `1.5px solid ${
                            active ? TONE_STYLES.cyan.main : TOKENS.colors.border
                          }`,
                          boxShadow: active ? `0 0 18px ${TONE_STYLES.cyan.glow}` : undefined,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: active ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary,
                        }}
                      >
                        {token}
                      </div>
                    );
                  })}

                  {/* Router */}
                  <div
                    style={{
                      position: "absolute",
                      left: 176,
                      top: 124,
                      width: 140,
                      height: 88,
                      borderRadius: 18,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `2px solid ${routerP > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
                      boxShadow: routerP > 0.05 ? `0 0 22px ${TONE_STYLES.cyan.glow}` : undefined,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: TONE_STYLES.cyan.main,
                      }}
                    >
                      ROUTER
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TONE_STYLES.emerald.main,
                        opacity: fewP,
                      }}
                    >
                      top-2 of 8
                    </span>
                  </div>

                  {/* Expert grid */}
                  {Array.from({ length: 8 }).map((_, idx) => {
                    const col = idx % 4;
                    const row = Math.floor(idx / 4);
                    const active = EXPERT_ACTIVE.includes(idx);
                    const p = progressBetween(frame, cues.experts + idx * 2, cues.experts + 12 + idx * 2);
                    return (
                      <div
                        key={idx}
                        style={{
                          position: "absolute",
                          left: 366 + col * 158,
                          top: 26 + row * 140,
                          width: 142,
                          height: 118,
                          boxSizing: "border-box",
                          padding: "10px 12px",
                          borderRadius: 16,
                          backgroundColor:
                            active && fewP > 0.05
                              ? TONE_STYLES.emerald.bg
                              : TOKENS.colors.surfaceMuted,
                          border: `1.5px solid ${
                            active && fewP > 0.05
                              ? TONE_STYLES.emerald.main
                              : TOKENS.colors.border
                          }`,
                          boxShadow:
                            active && fewP > 0.05
                              ? `0 0 22px ${TONE_STYLES.emerald.glow}`
                              : undefined,
                          opacity: p,
                          transform: `scale(${active ? 1 + fewP * 0.03 : 1})`,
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
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 14,
                              fontWeight: 800,
                              color: active && fewP > 0.05 ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
                            }}
                          >
                            EXPERT {idx + 1}
                          </span>
                          {active ? (
                            <span
                              style={{
                                width: 9,
                                height: 9,
                                borderRadius: 999,
                                backgroundColor: TONE_STYLES.emerald.main,
                                opacity: fewP,
                              }}
                            />
                          ) : null}
                        </div>
                        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 6 }}>
                          {[80, 62, 72].map((w, i) => (
                            <span
                              key={i}
                              style={{
                                width: `${w}%`,
                                height: 7,
                                borderRadius: 999,
                                backgroundColor:
                                  active && fewP > 0.05
                                    ? TONE_STYLES.emerald.main
                                    : "rgba(168, 184, 206, 0.34)",
                                opacity: 0.9 - i * 0.15,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div
                  style={{
                    marginTop: 10,
                    height: 42,
                    padding: "0 16px",
                    borderRadius: 14,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1px solid ${TOKENS.colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    opacity: fewP,
                  }}
                >
                  <span style={{ color: TONE_STYLES.emerald.main }}>
                    2 of 8 experts active per token
                  </span>
                  <span style={{ color: TOKENS.colors.textSecondary }}>
                    combine outputs → next layer
                  </span>
                </div>
              </Card>
            </div>
          ) : null}

          {/* DeepSeek-V3 stats */}
          {frame >= cues.deepseek - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 484,
                width: 570,
                height: 332,
                opacity: Math.max(0, Math.min(1, deepseekP)),
                transform: `translateY(${interpolate(deepseekP, [0, 1], [18, 0])}px)`,
              }}
            >
              <Card tone="cyan" padding={22} style={{ height: "100%", boxSizing: "border-box" }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  DEEPSEEK-V3 · ROUTED SCALE
                </div>
                <div style={{ marginTop: 12, display: "flex", gap: 28 }}>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      TOTAL PARAMETERS
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 46,
                        fontWeight: 800,
                        lineHeight: 1,
                        color: TOKENS.colors.textPrimary,
                        opacity: totalP,
                      }}
                    >
                      {Math.round(671 * totalP)}B
                    </div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      ACTIVE PER TOKEN
                    </div>
                    <div
                      style={{
                        marginTop: 4,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 46,
                        fontWeight: 800,
                        lineHeight: 1,
                        color: TONE_STYLES.emerald.main,
                        opacity: activeP,
                      }}
                    >
                      {Math.round(37 * activeP)}B
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 18 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                      marginBottom: 7,
                    }}
                  >
                    <span>active share per token</span>
                    <span style={{ color: TONE_STYLES.emerald.main, opacity: wholeP }}>
                      ~5.5%
                    </span>
                  </div>
                  <div
                    style={{
                      height: 18,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.07)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${5.5 * wholeP}%`,
                        minWidth: wholeP > 0.05 ? 14 : 0,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.emerald.main,
                        boxShadow: `0 0 16px ${TONE_STYLES.emerald.glow}`,
                      }}
                    />
                  </div>
                </div>
                <div
                  style={{
                    marginTop: 14,
                    fontSize: 16,
                    lineHeight: 1.35,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  Only the routed experts run for each token — most weights stay idle.
                </div>
              </Card>
            </div>
          ) : null}

          {/* Capacity callout */}
          {frame >= cues.capacity - 2 ? (
            <div
              style={{
                position: "absolute",
                left: 670,
                top: 664,
                width: 1030,
                height: 136,
                opacity: Math.max(0, Math.min(1, capacityP)),
                transform: `translateY(${interpolate(capacityP, [0, 1], [16, 0])}px)`,
              }}
            >
              <Card
                tone="emerald"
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
                    fontSize: 27,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    textAlign: "center",
                    padding: "0 24px",
                  }}
                >
                  <span style={{ color: TONE_STYLES.emerald.main }}>More capacity</span> without
                  paying for the whole model on every step.
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ===================== View B: RoPE, GQA, multi-token prediction ===================== */}
      {frame >= cues.rotary - 6 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: viewBIn,
            transform: `translateY(${interpolate(viewBIn, [0, 1], [16, 0])}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 44,
              left: 0,
              width: CANVAS_W,
              textAlign: "center",
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              MODEL-LEVEL REFINEMENTS
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 40,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Three upgrades inside the recipe
            </div>
          </div>

          {/* RoPE card */}
          <RefineCard
            p={Math.max(0, Math.min(1, rotaryP))}
            x={60}
            tone="cyan"
            kicker="POSITION"
            title="Rotary position embeddings"
            caption="Encode position by rotating query and key vectors — supports long context."
          >
            <svg width={472} height={240} viewBox="0 0 472 240">
              <circle
                cx={236}
                cy={84}
                r={46}
                fill="none"
                stroke={TOKENS.colors.border}
                strokeWidth={2}
                strokeDasharray="6 6"
              />
              <g transform={`rotate(${ringAngle} 236 84)`}>
                <line x1={236} y1={84} x2={236} y2={38} stroke={TONE_STYLES.cyan.main} strokeWidth={4} strokeLinecap="round" />
                <circle cx={236} cy={38} r={7} fill={TONE_STYLES.cyan.main} />
              </g>
              <circle cx={236} cy={84} r={6} fill={TOKENS.colors.textPrimary} />
              <line x1={30} y1={166} x2={442} y2={166} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
              {[48, 122, 196, 270, 344, 418].map((x, i) => (
                <g key={x}>
                  <circle
                    cx={x}
                    cy={166}
                    r={9}
                    fill={i === 2 ? TONE_STYLES.cyan.main : TOKENS.colors.surfaceElevated}
                    stroke={TOKENS.colors.borderStrong}
                    strokeWidth={1.5}
                  />
                  <line
                    x1={x}
                    y1={166}
                    x2={x + Math.cos((i * 38 - 60) * 0.01745) * 20}
                    y2={166 + Math.sin((i * 38 - 60) * 0.01745) * 20}
                    stroke={TONE_STYLES.amber.main}
                    strokeWidth={2.5}
                    strokeLinecap="round"
                  />
                </g>
              ))}
              <path
                d="M 48 166 Q 236 98 418 166"
                fill="none"
                stroke={TONE_STYLES.cyan.main}
                strokeWidth={3}
                strokeDasharray="9 7"
                opacity={contextP}
              />
              <text x={236} y={222} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700}>
                relative positions via rotation
              </text>
            </svg>
            <HighlightPill shown={contextP} tone="cyan" label="long context" />
          </RefineCard>

          {/* GQA card */}
          <RefineCard
            p={Math.max(0, Math.min(1, groupedP))}
            x={620}
            tone="emerald"
            kicker="ATTENTION MEMORY"
            title="Grouped-query attention"
            caption="Query heads share fewer key/value heads — saves KV-cache memory."
          >
            <div style={{ position: "relative", width: 472, height: 240 }}>
              <svg width={472} height={200} viewBox="0 0 472 200" style={{ position: "absolute", inset: 0 }}>
                {Array.from({ length: 8 }).map((_, i) => {
                  const col = i % 4;
                  const row = Math.floor(i / 4);
                  const qx = 42 + col * 56;
                  const qy = 42 + row * 62;
                  const kvY = row === 0 ? 52 : 118;
                  return (
                    <g key={i}>
                      <path
                        d={`M ${qx + 18} ${qy} C ${qx + 80} ${qy}, 300 ${kvY}, 344 ${kvY}`}
                        fill="none"
                        stroke={TONE_STYLES.emerald.main}
                        strokeWidth={1.8}
                        opacity={0.55}
                      />
                      <circle cx={qx} cy={qy} r={18} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.borderStrong} strokeWidth={1.5} />
                      <text x={qx} y={qy + 5} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={12} fontWeight={800}>
                        Q{i + 1}
                      </text>
                    </g>
                  );
                })}
                <rect x={344} y={26} width={106} height={52} rx={12} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.main} strokeWidth={2} />
                <text x={397} y={57} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                  KV 1
                </text>
                <rect x={344} y={92} width={106} height={52} rx={12} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.main} strokeWidth={2} />
                <text x={397} y={123} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={800}>
                  KV 2
                </text>
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: 0,
                  width: 472,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                    marginBottom: 6,
                  }}
                >
                  <span>KV-cache memory</span>
                  <span style={{ color: TONE_STYLES.emerald.main, opacity: memoryP }}>
                    saves memory ↓
                  </span>
                </div>
                <div
                  style={{
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.07)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${72 - memAnim * 38}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.emerald.main,
                      opacity: 0.9,
                    }}
                  />
                </div>
              </div>
            </div>
          </RefineCard>

          {/* Multi-token prediction card */}
          <RefineCard
            p={Math.max(0, Math.min(1, multiP))}
            x={1180}
            tone="amber"
            kicker="OBJECTIVE"
            title="Multi-token prediction"
            caption="Ask the model to predict several future tokens — look further ahead."
            highlight={aheadP}
          >
            <div style={{ position: "relative", width: 472, height: 240 }}>
              <div style={{ display: "flex", gap: 8 }}>
                {["The", "cat", "sat", "on"].map((tok, i) => (
                  <span
                    key={tok}
                    style={{
                      flex: 1,
                      height: 46,
                      borderRadius: 12,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `1.5px solid ${TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 800,
                      color: i === 2 ? TONE_STYLES.amber.main : TOKENS.colors.textPrimary,
                    }}
                  >
                    {tok}
                  </span>
                ))}
              </div>
              <svg width={472} height={110} viewBox="0 0 472 110" style={{ marginTop: 4 }}>
                {[
                  { x: 80, label: "+1" },
                  { x: 232, label: "+2" },
                  { x: 384, label: "+3" },
                ].map((node) => (
                  <SvgLink
                    key={node.label}
                    x1={237}
                    y1={4}
                    x2={node.x}
                    y2={82}
                    progress={progressBetween(frame, cues.multi + 8, cues.multi + 32)}
                    tone="amber"
                    strokeWidth={2.5}
                    arrow
                  />
                ))}
              </svg>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                {[
                  { label: "+1 · next", opacity: 1 },
                  { label: "+2 · ahead", opacity: 1 },
                  { label: "+3 · further", opacity: 1 },
                ].map((item) => (
                  <span
                    key={item.label}
                    style={{
                      width: 136,
                      height: 40,
                      borderRadius: 12,
                      backgroundColor: aheadP > 0.05 ? TONE_STYLES.amber.bg : TOKENS.colors.surfaceMuted,
                      border: `1.5px solid ${
                        aheadP > 0.05 ? TONE_STYLES.amber.main : TONE_STYLES.amber.border
                      }`,
                      boxShadow: aheadP > 0.05 ? `0 0 20px ${TONE_STYLES.amber.glow}` : undefined,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: TONE_STYLES.amber.main,
                      opacity: item.opacity,
                    }}
                  >
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </RefineCard>

          <div
            style={{
              position: "absolute",
              top: 752,
              left: 0,
              width: CANVAS_W,
              textAlign: "center",
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 38,
              fontWeight: 700,
              color: TOKENS.colors.textSecondary,
              opacity: viewBIn,
            }}
          >
            capacity · context · memory · objectives — refinement compounds
          </div>
        </div>
      ) : null}
    </div>
  );
};

const RefineCard: React.FC<{
  p: number;
  x: number;
  tone: SemanticTone;
  kicker: string;
  title: string;
  caption: string;
  highlight?: number;
  children: React.ReactNode;
}> = ({ p, x, tone, kicker, title, caption, highlight = 0, children }) => {
  const t = TONE_STYLES[tone];
  if (p <= 0) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: 176,
        width: 520,
        height: 540,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${1 + highlight * 0.012})`,
      }}
    >
      <Card
        tone={tone}
        glow={highlight > 0.05}
        padding={24}
        style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column" }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: t.main,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: TOKENS.fonts.display,
            fontSize: 28,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </div>
        <div style={{ marginTop: 18, flex: 1 }}>{children}</div>
        <div
          style={{
            marginTop: 12,
            fontSize: 19,
            lineHeight: 1.35,
            color: TOKENS.colors.textSecondary,
          }}
        >
          {caption}
        </div>
      </Card>
    </div>
  );
};

const HighlightPill: React.FC<{
  shown: number;
  tone: SemanticTone;
  label: string;
}> = ({ shown, tone, label }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        marginTop: 6,
        display: "flex",
        justifyContent: "flex-end",
        opacity: shown,
        transform: `translateY(${interpolate(shown, [0, 1], [8, 0])}px)`,
      }}
    >
      <span
        style={{
          padding: "5px 14px",
          borderRadius: 999,
          backgroundColor: t.bg,
          border: `1px solid ${t.border}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          color: t.main,
        }}
      >
        {label}
      </span>
    </div>
  );
};
