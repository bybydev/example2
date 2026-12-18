import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ClipInfo } from "../../lib/timeline";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { BrandLogo } from "../../ui/logos";
import { cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";

const MONO = TOKENS.fonts.mono;
const DISPLAY = TOKENS.fonts.display;
const HAND = TOKENS.fonts.handwritten;

type PriceRow = {
  label: string;
  value: string;
  pct: number;
  tone: SemanticTone;
  cue: number;
};

type PriceCard = {
  id: string;
  title: string;
  brand: string;
  logo: "claude" | "openai";
  tone: SemanticTone;
  rows: PriceRow[];
};

const WINDOW_TOP = 330;
const WINDOW_COMPACT_Y = -316;
const INPUT_PCT = 46;

const cardShell: React.CSSProperties = {
  position: "relative",
  borderRadius: 26,
  backgroundColor: TOKENS.colors.surface,
  padding: "20px 24px",
  boxSizing: "border-box",
  boxShadow: "0 16px 36px rgba(0, 0, 0, 0.3)",
};

/**
 * Chapter 04, paragraph 5 — Context window budgets + Dec 2026 pricing tiers.
 * Full-canvas busy beat (no SectionTitle): starts alive on the filling window bar,
 * compacts upward on "provider", then compares sticker price vs cost per task.
 */
export const WindowBillBeat: React.FC<{
  clip: ClipInfo;
  chapterStartFrame: number;
}> = ({ clip, chapterStartFrame }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const contextCue = cueFrame(clip, "context", 124, chapterStartFrame);
  const hiddenCue = cueFrame(clip, "hidden", 280, chapterStartFrame);
  const providerCue = cueFrame(clip, "provider", 352, chapterStartFrame);
  const stickerCue = cueFrame(clip, "sticker", 1021, chapterStartFrame);
  const advantageCue = cueFrame(clip, "advantage", 1126, chapterStartFrame);

  const claudeCue = cueFrame(clip, "Claude", 557, chapterStartFrame);
  const gptCue = cueFrame(clip, "GPT", 784, chapterStartFrame);
  const claudeInputCue = cueFrame(clip, "input", 641, chapterStartFrame, 3);
  const claudeOutputCue = cueFrame(clip, "output", 682, chapterStartFrame, 3);
  const claudeCachedCue = cueFrame(clip, "cached", 706, chapterStartFrame, 1);
  const gptInputCue = cueFrame(clip, "input", 852, chapterStartFrame, 5);
  const gptOutputCue = cueFrame(clip, "output", 884, chapterStartFrame, 4);
  const gptCachedCue = cueFrame(clip, "cached", 918, chapterStartFrame, 2);

  const sp = (
    start: number,
    config?: { damping?: number; stiffness?: number; mass?: number }
  ) => Math.max(0, Math.min(1, springAt(frame, fps, start, config)));

  const window = sceneWindow(frame, 0, clip.durationInFrames, {
    fadeInFrames: 0,
    fadeOutFrames: 12,
    keepAtEnd: false,
  });

  // Window bar state
  const compactP = sp(providerCue - 2, { damping: 20, stiffness: 118, mass: 0.92 });
  const inputFillPct = interpolate(progressBetween(frame, 0, 110), [0, 1], [30, INPUT_PCT]);
  const outputGrow = progressBetween(frame, contextCue, contextCue + 38);
  const outputPct = 16 * outputGrow;
  const reasoningGrow = progressBetween(frame, hiddenCue, hiddenCue + 42);
  const reasoningPct = 18 * reasoningGrow;
  const contextP = sp(contextCue, { damping: 17, stiffness: 155, mass: 0.84 });
  const outputLabelP = sp(contextCue + 7, { damping: 17, stiffness: 155, mass: 0.84 });
  const hiddenTagP = sp(hiddenCue + 12, { damping: 16, stiffness: 160, mass: 0.82 });
  const inputShimmer = 0.55 + 0.45 * Math.sin(frame * 0.055);

  // Pricing cards
  const providerP = sp(providerCue, { damping: 18, stiffness: 140, mass: 0.88 });
  const cardData: PriceCard[] = [
    {
      id: "claude",
      title: "Claude Sonnet 5.5",
      brand: "Anthropic",
      logo: "claude",
      tone: "cyan",
      rows: [
        { label: "Input", value: "$2.00", pct: 20, tone: "cyan", cue: claudeInputCue },
        { label: "Output", value: "$10.00", pct: 100, tone: "amber", cue: claudeOutputCue },
        {
          label: "Cached input",
          value: "$0.10",
          pct: 1.6,
          tone: "emerald",
          cue: claudeCachedCue,
        },
      ],
    },
    {
      id: "gpt",
      title: "GPT-6.1 Terra",
      brand: "OpenAI",
      logo: "openai",
      tone: "amber",
      rows: [
        { label: "Input", value: "$1.00", pct: 10, tone: "cyan", cue: gptInputCue },
        { label: "Output", value: "$5.00", pct: 50, tone: "amber", cue: gptOutputCue },
        { label: "Cached input", value: "$0.05", pct: 1.1, tone: "emerald", cue: gptCachedCue },
      ],
    },
  ];
  const cardNameP: Record<string, number> = {
    claude: sp(claudeCue, { damping: 18, stiffness: 150, mass: 0.85 }),
    gpt: sp(gptCue, { damping: 18, stiffness: 150, mass: 0.85 }),
  };

  // Sticker / advantage flip
  const stickerP = sp(stickerCue, { damping: 16, stiffness: 160, mass: 0.82 });
  const advantageP = sp(advantageCue, { damping: 16, stiffness: 155, mass: 0.82 });
  const stickerBarP = progressBetween(frame, stickerCue, stickerCue + 22);
  const flipP = progressBetween(frame, advantageCue, advantageCue + 24);
  const flipped = frame >= advantageCue;
  const costTone: SemanticTone = flipped ? "rose" : "amber";

  const outputCenterPct = INPUT_PCT + reasoningPct + outputPct / 2;
  const outputLabelLeft = 60 + (1640 * outputCenterPct) / 100;
  const inputLabelLeft = 60 + (1640 * (INPUT_PCT / 2)) / 100;

  return (
    <>
      <Sfx name="slide" from={contextCue} volume={0.22} />
      <Sfx name="pop-in" from={hiddenCue} volume={0.26} />
      <Sfx name="data-blip" from={providerCue} volume={0.24} />
      <Sfx name="scale-up" from={stickerCue} volume={0.22} />
      <Sfx name="thud-low" from={advantageCue} volume={0.24} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          {/* ============ WINDOW BUDGET BOARD ============ */}
          <div
            style={{
              position: "absolute",
              top: WINDOW_TOP,
              left: 0,
              width: 1760,
              height: 360,
              transform: `translateY(${interpolate(compactP, [0, 1], [0, WINDOW_COMPACT_Y])}px) scale(${interpolate(
                compactP,
                [0, 1],
                [1, 0.82]
              )})`,
              transformOrigin: "top center",
            }}
          >
            {/* Internal heading */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: 1760,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accent,
                  boxShadow: `0 0 16px ${TOKENS.colors.accentGlow}`,
                }}
              />
              <span
                style={{
                  fontFamily: DISPLAY,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: "-0.015em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Context window = token budget
              </span>
            </div>

            {/* Stacked capacity bar */}
            <div
              style={{
                position: "absolute",
                top: 96,
                left: 60,
                width: 1640,
                height: 128,
                borderRadius: 28,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${TOKENS.colors.borderStrong}`,
                overflow: "hidden",
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.28)",
              }}
            >
              {/* Input segment — already filling at frame 0 */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${inputFillPct}%`,
                  background: "linear-gradient(90deg, rgba(56, 189, 248, 0.6), rgba(56, 189, 248, 0.26))",
                  borderRight: `2px solid ${TOKENS.colors.accent}`,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 22,
                  boxSizing: "border-box",
                  overflow: "hidden",
                }}
              >
                <span
                  style={{
                    fontFamily: MONO,
                    fontSize: 21,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    letterSpacing: "0.02em",
                    opacity: 0.85 + 0.15 * inputShimmer,
                    whiteSpace: "nowrap",
                  }}
                >
                  input tokens
                </span>
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.12) 50%, transparent 70%)",
                    transform: `translateX(${((frame % 190) / 190) * 100 - 30}%)`,
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Hidden reasoning segment (amber hatching) */}
              {reasoningGrow > 0.005 ? (
                <div
                  style={{
                    position: "absolute",
                    left: `${INPUT_PCT}%`,
                    top: 0,
                    bottom: 0,
                    width: `${reasoningPct}%`,
                    backgroundColor: "rgba(245, 158, 11, 0.22)",
                    backgroundImage:
                      "repeating-linear-gradient(135deg, rgba(245,158,11,0.55) 0px, rgba(245,158,11,0.55) 8px, transparent 8px, transparent 18px)",
                    borderLeft: `2px dashed ${TOKENS.colors.accentWarm}`,
                    borderRight: `2px dashed ${TOKENS.colors.accentWarm}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 16,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      opacity: Math.max(0, (reasoningGrow - 0.45) / 0.55),
                      whiteSpace: "nowrap",
                    }}
                  >
                    hidden
                  </span>
                </div>
              ) : null}

              {/* Visible output segment */}
              {outputGrow > 0.005 ? (
                <div
                  style={{
                    position: "absolute",
                    left: `${INPUT_PCT + reasoningPct}%`,
                    top: 0,
                    bottom: 0,
                    width: `${outputPct}%`,
                    background: "linear-gradient(90deg, rgba(52, 211, 153, 0.28), rgba(52, 211, 153, 0.6))",
                    borderLeft: `2px solid ${TOKENS.colors.accentEmerald}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxSizing: "border-box",
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      fontFamily: MONO,
                      fontSize: 19,
                      fontWeight: 800,
                      color: TOKENS.colors.accentEmerald,
                      opacity: Math.max(0, (outputGrow - 0.55) / 0.45),
                      whiteSpace: "nowrap",
                    }}
                  >
                    output
                  </span>
                </div>
              ) : null}

              {/* Token tick ruler along the top of the bar */}
              <svg
                width={1640}
                height={128}
                viewBox="0 0 1640 128"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {Array.from({ length: 41 }).map((_, index) => (
                  <line
                    key={index}
                    x1={index * 41}
                    y1={0}
                    x2={index * 41}
                    y2={index % 5 === 0 ? 18 : 9}
                    stroke="rgba(248, 250, 252, 0.42)"
                    strokeWidth={index % 5 === 0 ? 2 : 1.2}
                  />
                ))}
              </svg>
            </div>

            {/* Bracket label: input */}
            <div
              style={{
                position: "absolute",
                top: 46,
                left: inputLabelLeft,
                transform: `translateX(-50%) translateY(${interpolate(contextP, [0, 1], [10, 0])}px)`,
                opacity: contextP,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 21,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: TOKENS.colors.accent,
                }}
              >
                input
              </span>
              <span
                style={{
                  width: 150,
                  height: 13,
                  borderTop: `2.5px solid ${TOKENS.colors.accent}`,
                  borderLeft: `2.5px solid ${TOKENS.colors.accent}`,
                  borderRight: `2.5px solid ${TOKENS.colors.accent}`,
                  borderRadius: "7px 7px 0 0",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Bracket label: output (tracks the moving segment) */}
            <div
              style={{
                position: "absolute",
                top: 46,
                left: outputLabelLeft,
                transform: `translateX(-50%) translateY(${interpolate(outputLabelP, [0, 1], [10, 0])}px)`,
                opacity: outputLabelP,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: MONO,
                  fontSize: 21,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                output
              </span>
              <span
                style={{
                  width: 130,
                  height: 13,
                  borderTop: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  borderLeft: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  borderRight: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  borderRadius: "7px 7px 0 0",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Total capacity marker */}
            <div
              style={{
                position: "absolute",
                top: 92,
                left: 1716,
                width: 2,
                height: 136,
                backgroundColor: TOKENS.colors.textSecondary,
                opacity: contextP * 0.9,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: 48,
                left: 1540,
                width: 176,
                textAlign: "right",
                fontFamily: MONO,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
                color: TOKENS.colors.textSecondary,
                opacity: contextP,
              }}
            >
              context limit
            </div>

            {/* Hidden reasoning callout */}
            {hiddenTagP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 244,
                  left: 60,
                  width: 1640,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 18,
                  opacity: hiddenTagP,
                  transform: `translateY(${interpolate(hiddenTagP, [0, 1], [12, 0])}px)`,
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "10px 18px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    fontFamily: MONO,
                    fontSize: 19,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    whiteSpace: "nowrap",
                  }}
                >
                  hidden reasoning tokens → billed as output
                </span>
                <span
                  style={{
                    fontFamily: HAND,
                    fontSize: 34,
                    fontWeight: 700,
                    color: TOKENS.colors.accentRose,
                    whiteSpace: "nowrap",
                  }}
                >
                  still consumes the limit
                </span>
              </div>
            ) : null}
          </div>

          {/* ============ PRICING CARDS ============ */}
          {providerP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 308,
                left: 40,
                width: 1680,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", gap: 32 }}>
                {cardData.map((card, cardIndex) => {
                  const cp = sp(providerCue + cardIndex * 8, {
                    damping: 17,
                    stiffness: 150,
                    mass: 0.86,
                  });
                  if (cp <= 0.01) {
                    return null;
                  }
                  const ct = TONE_STYLES[card.tone];
                  const barGrow = progressBetween(
                    frame,
                    providerCue + cardIndex * 8,
                    providerCue + cardIndex * 8 + 34
                  );
                  const nameGlow = cardNameP[card.id] ?? 0;
                  const cardPulse = 1 + Math.sin(Math.min(1, nameGlow) * Math.PI) * 0.008;
                  const isCheaperCard = card.id === "gpt";
                  const isValueWinner = card.id === "claude";
                  return (
                    <div
                      key={card.id}
                      style={{
                        ...cardShell,
                        width: 800,
                        height: 292,
                        border: `2px solid ${ct.border}`,
                        opacity: cp,
                        transform: `translateY(${interpolate(cp, [0, 1], [28, 0])}px) scale(${cardPulse})`,
                        boxShadow:
                          nameGlow > 0.05
                            ? `0 0 ${20 + nameGlow * 22}px ${ct.glow}, 0 16px 36px rgba(0, 0, 0, 0.3)`
                            : cardShell.boxShadow,
                      }}
                    >
                      {/* Sticker-price tag on the cheaper card */}
                      {isCheaperCard && stickerP > 0.01 ? (
                        <div
                          style={{
                            position: "absolute",
                            top: -18,
                            right: 22,
                            padding: "7px 15px",
                            borderRadius: 999,
                            backgroundColor: TOKENS.colors.accentWarm,
                            color: TOKENS.colors.background,
                            fontFamily: MONO,
                            fontSize: 17,
                            fontWeight: 800,
                            letterSpacing: "0.02em",
                            boxShadow: `0 8px 22px ${TOKENS.colors.accentWarmGlow}`,
                            opacity: stickerP,
                            transform: `translateY(${interpolate(stickerP, [0, 1], [-10, 0])}px)`,
                            whiteSpace: "nowrap",
                          }}
                        >
                          $1 vs $2 input · sticker price
                        </div>
                      ) : null}

                      {/* Cost-per-task winner tag on the higher-rate card */}
                      {isValueWinner && advantageP > 0.01 ? (
                        <div
                          style={{
                            position: "absolute",
                            top: -18,
                            right: 22,
                            padding: "7px 15px",
                            borderRadius: 999,
                            backgroundColor: TOKENS.colors.accentEmerald,
                            color: TOKENS.colors.background,
                            fontFamily: MONO,
                            fontSize: 17,
                            fontWeight: 800,
                            letterSpacing: "0.02em",
                            boxShadow: `0 8px 22px ${TOKENS.colors.accentEmeraldGlow}`,
                            opacity: advantageP,
                            transform: `translateY(${interpolate(advantageP, [0, 1], [10, 0])}px)`,
                            whiteSpace: "nowrap",
                          }}
                        >
                          lower cost per task · illustrative
                        </div>
                      ) : null}

                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          marginBottom: 14,
                        }}
                      >
                        <BrandLogo name={card.logo} size={38} />
                        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                          <span
                            style={{
                              fontFamily: DISPLAY,
                              fontSize: 30,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                              lineHeight: 1.1,
                            }}
                          >
                            {card.title}
                          </span>
                          <span
                            style={{
                              fontFamily: MONO,
                              fontSize: 13,
                              fontWeight: 700,
                              letterSpacing: "0.07em",
                              textTransform: "uppercase",
                              color: TOKENS.colors.textMuted,
                            }}
                          >
                            {card.brand} · per 1M tokens
                          </span>
                        </div>
                      </div>

                      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                        {card.rows.map((row) => {
                          const rt = TONE_STYLES[row.tone];
                          const pulse =
                            frame >= row.cue
                              ? Math.max(0, 1 - progressBetween(frame, row.cue, row.cue + 42))
                              : 0;
                          const isCached = row.tone === "emerald";
                          return (
                            <div
                              key={row.label}
                              style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 16,
                                padding: "8px 14px",
                                borderRadius: 14,
                                backgroundColor: isCached
                                  ? "rgba(52, 211, 153, 0.1)"
                                  : `rgba(255, 255, 255, ${0.03 + pulse * 0.05})`,
                                border: `1.5px solid ${
                                  pulse > 0.05
                                    ? rt.border
                                    : isCached
                                      ? TONE_STYLES.emerald.border
                                      : TOKENS.colors.border
                                }`,
                                boxShadow:
                                  pulse > 0.05
                                    ? `0 0 ${18 * pulse}px ${rt.glow}`
                                    : isCached
                                      ? `inset 0 0 18px ${TONE_STYLES.emerald.glow}`
                                      : "none",
                              }}
                            >
                              <span
                                style={{
                                  width: 154,
                                  flexShrink: 0,
                                  fontFamily: TOKENS.fonts.sans,
                                  fontSize: 20,
                                  fontWeight: 600,
                                  color: TOKENS.colors.textSecondary,
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {row.label}
                              </span>
                              <div
                                style={{
                                  flex: 1,
                                  height: 14,
                                  borderRadius: 999,
                                  backgroundColor: "rgba(255, 255, 255, 0.07)",
                                  overflow: "hidden",
                                }}
                              >
                                <div
                                  style={{
                                    width: `${Math.max(row.pct, 1.2) * barGrow}%`,
                                    height: "100%",
                                    borderRadius: 999,
                                    background: `linear-gradient(90deg, ${rt.main}99, ${rt.main})`,
                                    boxShadow: `0 0 16px ${rt.glow}`,
                                  }}
                                />
                              </div>
                              <span
                                style={{
                                  width: 104,
                                  flexShrink: 0,
                                  textAlign: "right",
                                  fontFamily: MONO,
                                  fontSize: 28,
                                  fontWeight: 800,
                                  letterSpacing: "-0.02em",
                                  color: rt.main,
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {row.value}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  fontFamily: MONO,
                  fontSize: 13,
                  color: TOKENS.colors.textMuted,
                  letterSpacing: "0.02em",
                  opacity: providerP,
                }}
              >
                Standard pricing · Dec 2026 · per-token rate bars are illustrative
              </div>
            </div>
          ) : null}

          {/* ============ COST-PER-TASK METER ============ */}
          {stickerP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 634,
                left: 120,
                width: 1520,
                height: 150,
                opacity: stickerP,
                transform: `translateY(${interpolate(stickerP, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  boxShadow: "0 16px 36px rgba(0, 0, 0, 0.3)",
                  padding: "15px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 11,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: DISPLAY,
                      fontSize: 24,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {flipped ? "Cost per task · illustrative" : "Sticker price · per 1M tokens"}
                  </span>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "6px 14px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: MONO,
                      fontSize: 17,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      whiteSpace: "nowrap",
                    }}
                  >
                    × 2.4 more tokens · illustrative
                  </span>
                </div>

                {[
                  {
                    id: "claude",
                    label: flipped ? "Claude · 1.0M tokens × $2.00 input" : "Claude · $2.00 / 1M",
                    value: "$2.00",
                    widthPct: interpolate(flipP, [0, 1], [72, 60]) * stickerBarP,
                    tone: "cyan" as SemanticTone,
                  },
                  {
                    id: "gpt",
                    label: flipped ? "GPT · 2.4M tokens × $1.00 input" : "GPT · $1.00 / 1M",
                    value: flipped ? "$2.40" : "$1.00",
                    widthPct: interpolate(flipP, [0, 1], [36, 72]) * stickerBarP,
                    tone: costTone,
                  },
                ].map((bar) => {
                  const bt = TONE_STYLES[bar.tone];
                  return (
                    <div
                      key={bar.id}
                      style={{ display: "flex", alignItems: "center", gap: 16 }}
                    >
                      <span
                        style={{
                          width: 315,
                          flexShrink: 0,
                          fontFamily: MONO,
                          fontSize: 18,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {bar.label}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 26,
                          borderRadius: 999,
                          backgroundColor: "rgba(255, 255, 255, 0.07)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${bar.widthPct}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: `linear-gradient(90deg, ${bt.main}AA, ${bt.main})`,
                            boxShadow: `0 0 18px ${bt.glow}`,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          width: 96,
                          flexShrink: 0,
                          textAlign: "right",
                          fontFamily: MONO,
                          fontSize: 26,
                          fontWeight: 800,
                          color: bt.main,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {bar.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* ============ ROSE WARNING BANNER ============ */}
          {advantageP > 0.01 ? (
            <>
              <div
                style={{
                  position: "absolute",
                  top: 792,
                  left: 140,
                  width: 1480,
                  opacity: advantageP,
                  transform: `translateY(${interpolate(advantageP, [0, 1], [18, 0])}px) scale(${interpolate(
                    advantageP,
                    [0, 1],
                    [0.96, 1]
                  )})`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    padding: "15px 24px",
                    borderRadius: 20,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TOKENS.colors.accentRose}`,
                    boxShadow: `0 0 30px ${TONE_STYLES.rose.glow}, 0 14px 30px rgba(0, 0, 0, 0.3)`,
                  }}
                >
                  <span
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentRose,
                      color: TOKENS.colors.background,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: MONO,
                      fontSize: 24,
                      fontWeight: 900,
                      flexShrink: 0,
                    }}
                  >
                    !
                  </span>
                  <span
                    style={{
                      fontFamily: DISPLAY,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      lineHeight: 1.25,
                    }}
                  >
                    Higher token count can erase a cheaper rate — compare total cost per task
                  </span>
                </div>
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 866,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: HAND,
                  fontSize: 36,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  opacity: advantageP,
                }}
              >
                same work, different tokenizer
              </div>
            </>
          ) : null}
        </div>
      </SceneBeat>
    </>
  );
};
