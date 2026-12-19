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
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const popStyle = (
  frame: number,
  fps: number,
  start: number,
  dy = 18,
  scaleFrom = 0.95
): React.CSSProperties => {
  const p = springAt(frame, fps, start, { damping: 15, stiffness: 170, mass: 0.8 });
  return {
    opacity: Math.min(1, Math.max(0, p)),
    transform: `translateY(${interpolate(p, [0, 1], [dy, 0])}px) scale(${interpolate(
      p,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const BASELINE_Y = 820;
const STACK_X = 190;
const STACK_W = 280;
const PX_PER_GIB = 26;
const WEIGHT_GIB = 4.6;
const WEIGHT_H = WEIGHT_GIB * PX_PER_GIB;
const WEIGHT_TOP = BASELINE_Y - WEIGHT_H;
const KV_32K_GIB = 4.5;
const KV_32K_H = KV_32K_GIB * PX_PER_GIB;
const HEADROOM_32K_GIB = 1.82;
const HEADROOM_H = 47;

const KVectorBox: React.FC<{ label: string }> = ({ label }) => (
  <div
    style={{
      position: "relative",
      width: 70,
      height: 64,
      borderRadius: 12,
      border: `1.5px solid ${TOKENS.colors.accent}`,
      backgroundColor: "rgba(56, 189, 248, 0.1)",
      display: "flex",
      alignItems: "flex-end",
      justifyContent: "center",
      gap: 5,
      paddingBottom: 12,
      boxSizing: "border-box",
    }}
  >
    <span
      style={{
        position: "absolute",
        left: 7,
        top: 4,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 13,
        fontWeight: 800,
        color: TOKENS.colors.accent,
      }}
    >
      {label}
    </span>
    {[22, 34, 16, 28].map((h, i) => (
      <span
        key={i}
        style={{
          width: 6,
          height: h,
          borderRadius: 3,
          backgroundColor: TOKENS.colors.accent,
          opacity: 0.45 + i * 0.16,
        }}
      />
    ))}
  </div>
);

export const MemoryChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p7 = clips[0];
  const p8 = clips[1];
  const b1 = clipRange(p7, chapter.startFrame, 0, 682);
  const b2 = clipRange(p8, chapter.startFrame, 682, 575);

  const cVectors = cueFrame(p7, "vectors", 173, chapter.startFrame);
  const cLayers = cueFrame(p7, "layers", 303, chapter.startFrame);
  const cGrows = cueFrame(p7, "grows", 535, chapter.startFrame);

  const cNine = cueFrame(p8, "nine", 84, chapter.startFrame);
  const cOverhead = cueFrame(p8, "overhead", 116, chapter.startFrame);
  const cWindow = cueFrame(p8, "window", 252, chapter.startFrame);
  const cBalloons = cueFrame(p8, "balloons", 326, chapter.startFrame);
  const cAttention = cueFrame(p8, "attention", 526, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 10, fadeOutFrames: 1 });
  const win2 = sceneWindow(frame, b2.start, b2.end, { fadeInFrames: 0, keepAtEnd: true });

  const vectorsP = clamp01(
    springAt(frame, fps, cVectors, { damping: 15, stiffness: 170, mass: 0.8 })
  );
  const layersP = clamp01(
    springAt(frame, fps, cLayers, { damping: 15, stiffness: 160, mass: 0.8 })
  );
  const growP = clamp01(springAt(frame, fps, cGrows, { damping: 16, stiffness: 95, mass: 0.9 }));
  const overheadP = clamp01(
    springAt(frame, fps, cOverhead, { damping: 15, stiffness: 150, mass: 0.8 })
  );
  const dialP = clamp01(
    springAt(frame, fps, cBalloons + 2, { damping: 20, stiffness: 70, mass: 0.9 })
  );
  const attentionP = clamp01(
    springAt(frame, fps, cAttention, { damping: 15, stiffness: 170, mass: 0.8 })
  );

  const kvGiB = interpolate(dialP, [0, 1], [KV_32K_GIB * growP, 18]);
  const kvH = kvGiB * PX_PER_GIB;
  const headroomGiB = HEADROOM_32K_GIB * overheadP;
  const headroomH = HEADROOM_H * overheadP;
  const capGap = 6 * overheadP;
  const totalTopY = WEIGHT_TOP - kvH - capGap - headroomH;
  const headroomOpacity = overheadP * (1 - clamp01(dialP * 2.2));
  const totalOpacity = progressBetween(frame, cNine, cNine + 10) * (1 - clamp01(dialP * 2));
  const stamp32Opacity = progressBetween(frame, cGrows + 16, cGrows + 28) * (1 - clamp01(dialP * 1.8));
  const overflowOpacity = clamp01((dialP - 0.3) * 2.2);

  const renderLedger = () => (
    <div style={{ position: "relative", width: 1760, height: 900 }}>
      {/* Small ledger tag */}
      <div style={{ position: "absolute", left: 0, top: 0, display: "flex", alignItems: "center", gap: 16 }}>
        <Pill tone="cyan" size="sm">
          MEMORY LEDGER
        </Pill>
        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
          weights + KV cache + headroom
        </span>
      </div>

      {/* ---------------- Ceiling lines ---------------- */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: BASELINE_Y - 16 * PX_PER_GIB,
          width: 950,
          borderTop: `2px dashed rgba(251, 113, 133, 0.62)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 720,
          top: BASELINE_Y - 16 * PX_PER_GIB - 34,
          width: 310,
          textAlign: "right",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 20,
          fontWeight: 800,
          color: TOKENS.colors.accentRose,
        }}
      >
        16 GB machine ceiling
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: BASELINE_Y - 8 * PX_PER_GIB,
          width: 950,
          borderTop: `1.5px dashed rgba(168, 184, 206, 0.35)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 720,
          top: BASELINE_Y - 8 * PX_PER_GIB - 28,
          width: 310,
          textAlign: "right",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 700,
          color: TOKENS.colors.textMuted,
        }}
      >
        8 GB laptop line
      </div>

      {/* ---------------- Empty KV lane (alive at start, fades as cache fills) ---------------- */}
      <div
        style={{
          position: "absolute",
          left: STACK_X,
          top: WEIGHT_TOP - KV_32K_H,
          width: STACK_W,
          height: KV_32K_H,
          boxSizing: "border-box",
          borderRadius: 14,
          border: `1.5px dashed rgba(56, 189, 248, 0.42)`,
          backgroundColor: "rgba(56, 189, 248, 0.03)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 1 - growP,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 700,
            color: "rgba(56, 189, 248, 0.65)",
            letterSpacing: "0.04em",
          }}
        >
          KV cache lane
        </span>
      </div>

      {/* ---------------- Headroom cap (+20%) ---------------- */}
      {frame >= cOverhead ? (
        <div
          style={{
            position: "absolute",
            left: STACK_X,
            top: WEIGHT_TOP - kvH - capGap - headroomH,
            width: STACK_W,
            height: headroomH,
            boxSizing: "border-box",
            borderRadius: 12,
            border: `2px dashed ${TOKENS.colors.accentWarm}`,
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(245, 158, 11, 0.34) 0 8px, rgba(245, 158, 11, 0.08) 8px 16px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            opacity: headroomOpacity,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 800,
              color: TOKENS.colors.textPrimary,
            }}
          >
            +20% headroom
          </span>
        </div>
      ) : null}

      {/* ---------------- KV cache block ---------------- */}
      {kvH > 0.5 ? (
        <div
          style={{
            position: "absolute",
            left: STACK_X,
            top: WEIGHT_TOP - kvH,
            width: STACK_W,
            height: kvH,
            boxSizing: "border-box",
            borderRadius: 14,
            border: `2px solid ${dialP > 0.45 ? TOKENS.colors.accentRose : TOKENS.colors.accent}`,
            backgroundColor: "rgba(56, 189, 248, 0.13)",
            boxShadow: `0 0 28px ${
              dialP > 0.45 ? TONE_STYLES.rose.glow : TONE_STYLES.cyan.glow
            }`,
            overflow: "hidden",
            opacity: growP > 0.01 || frame >= cGrows ? 1 : 0,
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundColor: "rgba(251, 113, 133, 0.18)",
              opacity: clamp01(dialP * 1.6),
            }}
          />
          {/* Normal cyan label */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 2,
              opacity: progressBetween(kvH, 46, 92) * (1 - clamp01(dialP * 3)),
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              KV cache
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                color: TOKENS.colors.textSecondary,
              }}
            >
              2 vectors / token
            </span>
          </div>
          {/* Overflow label */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              opacity: overflowOpacity,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accentRose,
              }}
            >
              128K CONTEXT
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 800,
                color: TOKENS.colors.accentRose,
                lineHeight: 1.05,
              }}
            >
              18 GiB
            </span>
            <span style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>cache alone</span>
          </div>
        </div>
      ) : null}

      {/* ---------------- Weights block (alive) ---------------- */}
      <div
        style={{
          position: "absolute",
          left: STACK_X,
          top: WEIGHT_TOP,
          width: STACK_W,
          height: WEIGHT_H,
          boxSizing: "border-box",
          borderRadius: 14,
          border: `2px solid ${TOKENS.colors.accentWarm}`,
          backgroundColor: "rgba(245, 158, 11, 0.14)",
          boxShadow: `0 0 24px ${TONE_STYLES.amber.glow}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: TOKENS.colors.textSecondary,
          }}
        >
          weights
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 34,
            fontWeight: 800,
            color: TOKENS.colors.accentWarm,
            lineHeight: 1.08,
          }}
        >
          4.6 GiB
        </span>
        <span style={{ fontSize: 14, color: TOKENS.colors.textMuted }}>Q4_K_M file</span>
      </div>

      {/* Stack baseline ledger rule */}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: BASELINE_Y,
          width: 950,
          borderTop: `2px solid rgba(255, 255, 255, 0.2)`,
        }}
      />

      {/* ---------------- Subtotal / total marker (P8) ---------------- */}
      {frame >= cNine ? (
        <div
          style={{
            position: "absolute",
            left: 498,
            top: totalTopY - 44,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            opacity: totalOpacity,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TOKENS.colors.textSecondary,
            }}
          >
            total in memory
          </span>
          <AnimatedNumber
            from={9.1}
            to={10.92}
            progress={overheadP}
            decimals={0}
            prefix="≈ "
            suffix=" GiB"
            tone="cyan"
            size={38}
          />
        </div>
      ) : null}

      {/* ---------------- P7 stamp: 4.5 GiB @ 32K ---------------- */}
      {frame >= cGrows ? (
        <div
          style={{
            position: "absolute",
            left: 498,
            top: 620,
            display: "flex",
            flexDirection: "column",
            gap: 2,
            opacity: stamp32Opacity,
            ...popStyle(frame, fps, cGrows + 8, 14, 0.95),
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 28,
              fontWeight: 800,
              color: TOKENS.colors.accent,
              whiteSpace: "nowrap",
            }}
          >
            4.5 GiB @ 32K tokens
          </span>
          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
            cache alone · grows with every token
          </span>
        </div>
      ) : null}

      {/* ---------------- Overflow warning (P8 on "balloons") ---------------- */}
      {frame >= cBalloons ? (
        <div
          style={{
            position: "absolute",
            left: 498,
            top: 232,
            display: "flex",
            flexDirection: "column",
            gap: 4,
            opacity: overflowOpacity,
            transform: `translateY(${interpolate(dialP, [0, 1], [22, 0])}px)`,
          }}
        >
          <div>
            <Pill tone="rose" size="sm">
              OVERFLOW
            </Pill>
          </div>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 34,
              fontWeight: 800,
              color: TOKENS.colors.accentRose,
              lineHeight: 1.08,
            }}
          >
            18 GiB cache
          </span>
          <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary, maxWidth: 280 }}>
            at 128K tokens, past the 16 GB ceiling before weights
          </span>
        </div>
      ) : null}

      {/* ================= Right column ================= */}

      {/* Model chip (alive) */}
      <div
        style={{
          position: "absolute",
          left: 1080,
          top: 44,
          width: 660,
          height: 112,
          boxSizing: "border-box",
          borderRadius: 22,
          backgroundColor: TOKENS.colors.surface,
          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
          padding: "16px 24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Pill tone="cyan" size="sm">
            MODEL
          </Pill>
          <span
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 32,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            8B model
          </span>
        </div>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            color: TOKENS.colors.textSecondary,
          }}
        >
          36 layers · 8 KV heads · head_dim 128 · fp16 KV
        </span>
      </div>

      {/* K/V token cell + 36-layer grid card */}
      {frame >= cVectors ? (
        <div
          style={{
            position: "absolute",
            left: 1080,
            top: 176,
            width: 660,
            height: 232,
            boxSizing: "border-box",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
            ...popStyle(frame, fps, cVectors, 18, 0.95),
          }}
        >
          {/* Single token K/V pair */}
          <div style={{ position: "absolute", left: 24, top: 22 }}>
            <div
              style={{
                width: 180,
                boxSizing: "border-box",
                borderRadius: 16,
                border: `1.5px solid rgba(56, 189, 248, 0.35)`,
                backgroundColor: "rgba(56, 189, 248, 0.05)",
                padding: "12px 14px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.textSecondary,
                }}
              >
                ONE TOKEN
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                <KVectorBox label="K" />
                <KVectorBox label="V" />
              </div>
            </div>
            <div
              style={{
                marginTop: 10,
                width: 180,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.colors.accent,
              }}
            >
              2 vectors · fp16
            </div>
          </div>

          {/* Multiplication sign */}
          <div
            style={{
              position: "absolute",
              left: 216,
              top: 84,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 38,
              fontWeight: 800,
              color: TOKENS.colors.textMuted,
              opacity: layersP,
            }}
          >
            ×
          </div>

          {/* 36-layer micro-stack */}
          <div
            style={{
              position: "absolute",
              left: 258,
              top: 22,
              opacity: layersP,
              transform: `translateY(${interpolate(layersP, [0, 1], [14, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(6, 28px)",
                gridAutoRows: 24,
                gap: 6,
              }}
            >
              {Array.from({ length: 36 }).map((_, i) => (
                <span
                  key={i}
                  style={{
                    borderRadius: 5,
                    border: `1px solid rgba(56, 189, 248, 0.55)`,
                    backgroundColor:
                      i < 12 ? "rgba(56, 189, 248, 0.3)" : "rgba(56, 189, 248, 0.12)",
                  }}
                />
              ))}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                color: TOKENS.colors.accent,
                textAlign: "center",
              }}
            >
              36 layers
            </div>
          </div>

          {/* Multipliers */}
          <div
            style={{
              position: "absolute",
              left: 486,
              top: 30,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              opacity: layersP,
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
              × 8 KV heads
            </span>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
              × 128 dim
            </span>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
              × 2 B (fp16)
            </span>
            <span
              style={{
                marginTop: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TOKENS.colors.textMuted,
              }}
            >
              per token
            </span>
          </div>
        </div>
      ) : null}

      {/* Formula card (P7 on "layers") */}
      {frame >= cLayers ? (
        <div
          style={{
            position: "absolute",
            left: 1080,
            top: 424,
            width: 660,
            height: 148,
            boxSizing: "border-box",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.amber.border}`,
            boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
            padding: "18px 24px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 8,
            ...popStyle(frame, fps, cLayers, 18, 0.95),
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TOKENS.colors.textSecondary,
            }}
          >
            Price per token
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            2 × 36 layers × 8 KV heads × 128 dim × 2 B
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 34,
              fontWeight: 800,
              color: TOKENS.colors.accent,
              lineHeight: 1.05,
            }}
          >
            = 144 KiB / token
          </span>
        </div>
      ) : null}

      {/* Context dial card (P8 on "window", sweeps on "balloons") */}
      {frame >= cWindow ? (
        <div
          style={{
            position: "absolute",
            left: 1080,
            top: 590,
            width: 660,
            height: 138,
            boxSizing: "border-box",
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${
              dialP > 0.4 ? TONE_STYLES.rose.border : TONE_STYLES.cyan.border
            }`,
            boxShadow: `0 0 28px ${
              dialP > 0.4 ? TONE_STYLES.rose.glow : TONE_STYLES.cyan.glow
            }`,
            padding: "16px 24px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            ...popStyle(frame, fps, cWindow, 18, 0.95),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              context length · memory dial
            </span>
            <AnimatedNumber
              from={32}
              to={128}
              progress={dialP}
              decimals={0}
              suffix="K"
              tone="rose"
              size={30}
              style={{ color: dialP > 0.4 ? TOKENS.colors.accentRose : TOKENS.colors.accent }}
            />
          </div>
          <div
            style={{
              position: "relative",
              width: 610,
              height: 14,
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${8 + dialP * 92}%`,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TOKENS.colors.accent}, ${TOKENS.colors.accentRose})`,
                opacity: 0.85,
              }}
            />
            <div
              style={{
                position: "absolute",
                top: -6,
                left: `calc(${8 + dialP * 92}% - 13px)`,
                width: 26,
                height: 26,
                borderRadius: "50%",
                backgroundColor: TOKENS.colors.textPrimary,
                boxShadow: "0 0 14px rgba(255, 255, 255, 0.4)",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TOKENS.colors.textSecondary,
            }}
          >
            <span>32K</span>
            <span style={{ color: TOKENS.colors.textMuted }}>cache grows linearly with tokens</span>
            <span>128K</span>
          </div>
        </div>
      ) : null}

      {/* Attention pills (P8 on "attention") */}
      {frame >= cAttention ? (
        <div
          style={{
            position: "absolute",
            left: 1080,
            top: 744,
            width: 660,
            display: "flex",
            flexDirection: "column",
            gap: 10,
            ...popStyle(frame, fps, cAttention, 18, 0.95),
          }}
        >
          {[
            { title: "GQA: 8 KV heads", sub: "share keys/values across query groups" },
            { title: "hybrid linear layers", sub: "skip a full KV cache on some layers" },
          ].map((item, idx) => (
            <div
              key={item.title}
              style={{
                width: "100%",
                height: 52,
                boxSizing: "border-box",
                borderRadius: 16,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 20px ${TONE_STYLES.emerald.glow}`,
                padding: "0 20px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 14,
                opacity: attentionP,
                transform: `translateX(${interpolate(attentionP, [0, 1], [18 + idx * 10, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  ↙
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.title}
                </span>
              </div>
              <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary, textAlign: "right" }}>
                {item.sub}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={cVectors} volume={0.26} />
      <Sfx name="data-blip" from={cLayers} volume={0.26} />
      <Sfx name="scale-up" from={cGrows} volume={0.26} />
      <Sfx name="scale-up" from={cOverhead} volume={0.24} />
      <Sfx name="riser-short" from={cBalloons} durationInFrames={24} volume={0.26} />
      <Sfx name="toggle-on" from={cAttention} volume={0.26} />

      <SceneBeat window={win1}>{renderLedger()}</SceneBeat>
      <SceneBeat window={win2}>{renderLedger()}</SceneBeat>
    </Stage>
  );
};
