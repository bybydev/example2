import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const PRESS_TOKENS: Array<{ x: number; y: number; w: number; color: string; opacity: number }> = [
  { x: 38, y: 56, w: 40, color: TOKENS.colors.accentWarm, opacity: 0.95 },
  { x: 86, y: 56, w: 32, color: TOKENS.colors.accent, opacity: 0.9 },
  { x: 126, y: 56, w: 48, color: TOKENS.colors.accentEmerald, opacity: 0.9 },
  { x: 182, y: 56, w: 30, color: TOKENS.colors.accentRose, opacity: 0.85 },
  { x: 220, y: 56, w: 42, color: TOKENS.colors.accent, opacity: 0.95 },
  { x: 270, y: 56, w: 36, color: TOKENS.colors.accentWarm, opacity: 0.9 },
  { x: 314, y: 56, w: 46, color: TOKENS.colors.accentEmerald, opacity: 0.9 },
  { x: 368, y: 56, w: 30, color: TOKENS.colors.accent, opacity: 0.85 },
  { x: 406, y: 56, w: 44, color: TOKENS.colors.accentRose, opacity: 0.85 },
  { x: 458, y: 56, w: 38, color: TOKENS.colors.accentWarm, opacity: 0.95 },
  { x: 504, y: 56, w: 34, color: TOKENS.colors.accent, opacity: 0.9 },
  { x: 58, y: 84, w: 34, color: TOKENS.colors.accent, opacity: 0.7 },
  { x: 100, y: 84, w: 42, color: TOKENS.colors.accentWarm, opacity: 0.75 },
  { x: 150, y: 84, w: 36, color: TOKENS.colors.accentRose, opacity: 0.7 },
  { x: 194, y: 84, w: 46, color: TOKENS.colors.accentEmerald, opacity: 0.75 },
  { x: 248, y: 84, w: 32, color: TOKENS.colors.accent, opacity: 0.7 },
  { x: 288, y: 84, w: 42, color: TOKENS.colors.accentWarm, opacity: 0.75 },
  { x: 338, y: 84, w: 34, color: TOKENS.colors.accentEmerald, opacity: 0.7 },
  { x: 380, y: 84, w: 44, color: TOKENS.colors.accentRose, opacity: 0.7 },
  { x: 432, y: 84, w: 36, color: TOKENS.colors.accent, opacity: 0.75 },
  { x: 476, y: 84, w: 42, color: TOKENS.colors.accentWarm, opacity: 0.7 },
  { x: 526, y: 84, w: 30, color: TOKENS.colors.accentEmerald, opacity: 0.75 },
];

const CORE_CELL_COLORS = [
  TOKENS.colors.accent,
  TOKENS.colors.accent,
  TOKENS.colors.accentWarm,
  TOKENS.colors.accent,
  TOKENS.colors.accent,
  TOKENS.colors.accentEmerald,
  TOKENS.colors.accentWarm,
  TOKENS.colors.accent,
  TOKENS.colors.accentWarm,
  TOKENS.colors.accent,
  TOKENS.colors.accent,
  TOKENS.colors.accentEmerald,
  TOKENS.colors.accent,
  TOKENS.colors.accentEmerald,
  TOKENS.colors.accent,
  TOKENS.colors.accentWarm,
];

const polarPoint = (cx: number, cy: number, r: number, deg: number): [number, number] => {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
};

const arcPath = (cx: number, cy: number, r: number, start: number, end: number): string => {
  const [x1, y1] = polarPoint(cx, cy, r, start);
  const [x2, y2] = polarPoint(cx, cy, r, end);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

const arrowHeadPoints = (cx: number, cy: number, r: number, deg: number): string => {
  const [ex, ey] = polarPoint(cx, cy, r, deg);
  const rad = (deg * Math.PI) / 180;
  const tx = -Math.sin(rad);
  const ty = Math.cos(rad);
  const rx = Math.cos(rad);
  const ry = Math.sin(rad);
  const tipX = ex + tx * 20;
  const tipY = ey + ty * 20;
  const b1x = ex + rx * 11;
  const b1y = ey + ry * 11;
  const b2x = ex - rx * 11;
  const b2y = ey - ry * 11;
  return `${tipX.toFixed(1)},${tipY.toFixed(1)} ${b1x.toFixed(1)},${b1y.toFixed(1)} ${b2x.toFixed(1)},${b2y.toFixed(1)}`;
};

export const Thumbnail: React.FC = () => {
  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      {/* Dual-tone radial lighting + subtle technical grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 12% 18%, rgba(56, 189, 248, 0.30), transparent 46%),
            radial-gradient(circle at 86% 76%, rgba(245, 158, 11, 0.30), transparent 50%),
            radial-gradient(circle at 78% 18%, rgba(251, 113, 133, 0.18), transparent 42%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Left column: giant title keywords */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 0,
          width: 572,
          height: 720,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: cyan.bg,
            border: `2px solid ${cyan.border}`,
            color: cyan.main,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          HOW LLMs REALLY LEARN
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: TOKENS.fonts.display,
            fontSize: 84,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.035em",
            textShadow: "0 12px 36px rgba(0, 0, 0, 0.55)",
          }}
        >
          <div>PRETRAINING</div>
          <div style={{ color: cyan.main }}>
            EXPLAINED<span style={{ color: amber.main }}>.</span>
          </div>
        </div>

        <div style={{ marginTop: 30, display: "flex", flexWrap: "wrap", gap: 12 }}>
          <span
            style={{
              padding: "9px 16px",
              borderRadius: 999,
              backgroundColor: amber.bg,
              border: `2px solid ${amber.border}`,
              color: amber.main,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            15.6T tokens
          </span>
          <span
            style={{
              padding: "9px 16px",
              borderRadius: 999,
              backgroundColor: cyan.bg,
              border: `2px solid ${cyan.border}`,
              color: cyan.main,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            16K H100s
          </span>
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 38,
            fontWeight: 700,
            color: TOKENS.colors.textSecondary,
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
          }}
        >
          predict. compress. scale.
        </div>
      </div>

      {/* Right column: bespoke compression-press illustration */}
      <div style={{ position: "absolute", left: 648, top: 80, width: 590, height: 511 }}>
        <svg width={590} height={511} viewBox="0 0 600 520" style={{ display: "block" }}>
          <defs>
            <radialGradient id="primaryPressGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="primaryPlate" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>

          <circle cx={300} cy={278} r={220} fill="url(#primaryPressGlow)" />

          <text
            x={34}
            y={34}
            fill={TOKENS.colors.accentWarm}
            fontFamily={TOKENS.fonts.mono}
            fontSize={19}
            fontWeight={800}
            letterSpacing="0.08em"
          >
            TRILLIONS OF TOKENS
          </text>

          {PRESS_TOKENS.map((token, index) => (
            <rect
              key={index}
              x={token.x}
              y={token.y}
              width={token.w}
              height={20}
              rx={6}
              fill={token.color}
              opacity={token.opacity}
            />
          ))}

          {/* Top press plate */}
          <rect x={62} y={116} width={476} height={44} rx={20} fill="rgba(56, 189, 248, 0.14)" />
          <rect x={72} y={122} width={456} height={32} rx={14} fill="url(#primaryPlate)" stroke={TOKENS.colors.accent} strokeWidth={2} />
          <rect x={90} y={131} width={420} height={3} rx={1.5} fill="rgba(255, 255, 255, 0.4)" />

          {/* Downward press chevrons */}
          {[210, 300, 390].map((cx) => (
            <path
              key={`press-down-${cx}`}
              d={`M ${cx - 18} 168 L ${cx} 186 L ${cx + 18} 168`}
              fill="none"
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Compressed core: learned weights grid */}
          <rect x={212} y={194} width={176} height={176} rx={38} fill="rgba(56, 189, 248, 0.12)" />
          <rect x={222} y={204} width={156} height={156} rx={30} fill="#16233D" stroke={TOKENS.colors.accent} strokeWidth={5} />
          {CORE_CELL_COLORS.map((color, index) => {
            const col = index % 4;
            const row = Math.floor(index / 4);
            return (
              <rect
                key={index}
                x={247 + col * 28}
                y={229 + row * 28}
                width={22}
                height={22}
                rx={5}
                fill={color}
                opacity={index === 5 || index === 6 || index === 9 || index === 10 ? 1 : 0.72}
              />
            );
          })}

          {/* Upward press chevrons */}
          {[210, 300, 390].map((cx) => (
            <path
              key={`press-up-${cx}`}
              d={`M ${cx - 18} 388 L ${cx} 370 L ${cx + 18} 388`}
              fill="none"
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={7}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}

          {/* Bottom press plate */}
          <rect x={62} y={394} width={476} height={44} rx={20} fill="rgba(56, 189, 248, 0.14)" />
          <rect x={72} y={402} width={456} height={32} rx={14} fill="url(#primaryPlate)" stroke={TOKENS.colors.accent} strokeWidth={2} />
          <rect x={90} y={411} width={420} height={3} rx={1.5} fill="rgba(255, 255, 255, 0.4)" />

          {/* Output flow */}
          <path d="M 300 440 L 300 452" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} strokeLinecap="round" />
          <path
            d="M 293 446 L 300 453 L 307 446"
            fill="none"
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <rect
            x={180}
            y={464}
            width={240}
            height={42}
            rx={21}
            fill="rgba(52, 211, 153, 0.14)"
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={2}
          />
          <text
            x={300}
            y={491}
            textAnchor="middle"
            fill={TOKENS.colors.accentEmerald}
            fontFamily={TOKENS.fonts.mono}
            fontSize={20}
            fontWeight={800}
            letterSpacing="0.1em"
          >
            BASE MODEL
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const ThumbnailB: React.FC = () => {
  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;
  const emerald = TONE_STYLES.emerald;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 84% 16%, rgba(56, 189, 248, 0.30), transparent 48%),
            radial-gradient(circle at 12% 88%, rgba(245, 158, 11, 0.30), transparent 50%),
            repeating-linear-gradient(120deg, rgba(255, 255, 255, 0.035) 0px, rgba(255, 255, 255, 0.035) 2px, transparent 2px, transparent 44px),
            ${TOKENS.colors.backgroundGradient}
          `,
        }}
      />

      {/* Top pill */}
      <div
        style={{
          position: "absolute",
          top: 42,
          left: 0,
          width: 1280,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            padding: "8px 20px",
            borderRadius: 999,
            backgroundColor: cyan.bg,
            border: `2px solid ${cyan.border}`,
            color: cyan.main,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.12em",
          }}
        >
          PRETRAINING EXPLAINED
        </span>
      </div>

      {/* Centered editorial headline */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 0,
          width: 1280,
          textAlign: "center",
          fontFamily: TOKENS.fonts.display,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          textShadow: "0 12px 36px rgba(0, 0, 0, 0.55)",
        }}
      >
        <div style={{ fontSize: 88, lineHeight: 0.95 }}>JUST NEXT-TOKEN</div>
        <div style={{ fontSize: 116, lineHeight: 0.95 }}>
          <span style={{ color: cyan.main }}>PREDICTION</span>
          <span style={{ color: amber.main }}>?</span>
        </div>
      </div>

      {/* Hero next-token card */}
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 358,
          width: 900,
          height: 184,
          boxSizing: "border-box",
          padding: "24px 34px",
          borderRadius: 30,
          backgroundColor: "rgba(28, 40, 66, 0.94)",
          border: `2.5px solid ${cyan.border}`,
          boxShadow: `0 0 48px ${TOKENS.colors.accentGlow}, 0 24px 48px rgba(0, 0, 0, 0.45)`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 31,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            The cat sat on the
          </span>
          <span
            style={{
              width: 72,
              height: 52,
              borderRadius: 12,
              border: `2px dashed ${amber.main}`,
              backgroundColor: amber.bg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 33,
              fontWeight: 800,
              color: amber.main,
              flexShrink: 0,
            }}
          >
            ?
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 36,
              fontWeight: 800,
              color: cyan.main,
              margin: "0 2px",
            }}
          >
            →
          </span>
          <span
            style={{
              padding: "6px 22px",
              borderRadius: 14,
              backgroundColor: cyan.main,
              color: "#0F172A",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 38,
              fontWeight: 800,
              lineHeight: 1.1,
              boxShadow: `0 0 28px ${TOKENS.colors.accentGlow}`,
              flexShrink: 0,
            }}
          >
            mat
          </span>
          <span
            style={{
              marginLeft: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-end",
              flexShrink: 0,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: TOKENS.colors.textMuted,
              }}
            >
              P(NEXT TOKEN)
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 800,
                lineHeight: 1.05,
                color: cyan.main,
              }}
            >
              82%
            </span>
          </span>
        </div>

        <div
          style={{
            height: 20,
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.08)",
            border: `1px solid ${TOKENS.colors.border}`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: "82%",
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${cyan.main}, ${emerald.main})`,
              boxShadow: `0 0 22px ${TOKENS.colors.accentGlow}`,
            }}
          />
        </div>
      </div>

      {/* Bottom caption (kept left of the duration badge zone) */}
      <div
        style={{
          position: "absolute",
          left: 190,
          top: 572,
          width: 800,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 700,
          letterSpacing: "0.07em",
          color: TOKENS.colors.textMuted,
        }}
      >
        NEXT-TOKEN OBJECTIVE · TRILLIONS OF TOKENS · THOUSANDS OF GPUS
      </div>
    </AbsoluteFill>
  );
};

export const ThumbnailC: React.FC = () => {
  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;
  const emerald = TONE_STYLES.emerald;
  const ringCx = 215;
  const ringCy = 235;
  const ringColors = [
    TOKENS.colors.accent,
    TOKENS.colors.accentWarm,
    TOKENS.colors.accentEmerald,
    TOKENS.colors.accentRose,
  ];
  const coreColors = [
    TOKENS.colors.accent,
    TOKENS.colors.accent,
    TOKENS.colors.accentWarm,
    TOKENS.colors.accentEmerald,
    TOKENS.colors.accentWarm,
    TOKENS.colors.accent,
    TOKENS.colors.accent,
    TOKENS.colors.accentEmerald,
    TOKENS.colors.accent,
  ];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 86% 16%, rgba(56, 189, 248, 0.28), transparent 46%),
            radial-gradient(circle at 12% 84%, rgba(245, 158, 11, 0.24), transparent 48%),
            radial-gradient(circle at 20% 16%, rgba(52, 211, 153, 0.14), transparent 40%),
            repeating-linear-gradient(115deg, rgba(255, 255, 255, 0.035) 0px, rgba(255, 255, 255, 0.035) 2px, transparent 2px, transparent 46px),
            linear-gradient(135deg, #0F172A 0%, #172138 55%, #1C2842 100%)
          `,
        }}
      />

      {/* Left column: stacked editorial verbs */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 0,
          width: 660,
          height: 720,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "flex-start",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: cyan.bg,
            border: `2px solid ${cyan.border}`,
            color: cyan.main,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          PRETRAINING EXPLAINED
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: TOKENS.fonts.display,
            fontSize: 98,
            fontWeight: 700,
            lineHeight: 0.94,
            letterSpacing: "-0.035em",
            textShadow: "0 12px 36px rgba(0, 0, 0, 0.55)",
          }}
        >
          <div style={{ color: cyan.main }}>PREDICT.</div>
          <div>COMPRESS.</div>
          <div style={{ color: amber.main }}>SCALE.</div>
        </div>

        <div
          style={{
            marginTop: 24,
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 40,
            fontWeight: 700,
            color: TOKENS.colors.textSecondary,
            transform: "rotate(-1deg)",
            transformOrigin: "left center",
          }}
        >
          the whole pretraining loop
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: TOKENS.colors.textMuted,
          }}
        >
          NEXT-TOKEN OBJECTIVE → BASE MODEL
        </div>
      </div>

      {/* Right column: loop + compressed core illustration */}
      <div style={{ position: "absolute", left: 752, top: 76, width: 438, height: 522 }}>
        <svg width={438} height={522} viewBox="0 0 430 512" style={{ display: "block" }}>
          <defs>
            <radialGradient id="thumbCGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx={ringCx} cy={233} r={178} fill="url(#thumbCGlow)" />

          {/* Inward data ticks */}
          {Array.from({ length: 12 }).map((_, index) => {
            const deg = index * 30 + 15;
            const [x1, y1] = polarPoint(ringCx, ringCy, 184, deg);
            const [x2, y2] = polarPoint(ringCx, ringCy, 160, deg);
            return (
              <line
                key={`tick-${index}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="rgba(255, 255, 255, 0.16)"
                strokeWidth={2}
              />
            );
          })}

          {/* Outer token ring */}
          {Array.from({ length: 18 }).map((_, index) => {
            const deg = index * 20;
            const [x, y] = polarPoint(ringCx, ringCy, 190, deg);
            return (
              <circle
                key={`ring-token-${index}`}
                cx={x}
                cy={y}
                r={6 + (index % 3) * 1.6}
                fill={ringColors[index % ringColors.length]}
                opacity={0.6 + (index % 3) * 0.15}
              />
            );
          })}

          {/* Three clockwise loop arcs */}
          <path d={arcPath(ringCx, ringCy, 138, 200, 300)} fill="none" stroke={cyan.main} strokeWidth={12} strokeLinecap="round" />
          <polygon points={arrowHeadPoints(ringCx, ringCy, 138, 300)} fill={cyan.main} />
          <path d={arcPath(ringCx, ringCy, 138, 320, 420)} fill="none" stroke={amber.main} strokeWidth={12} strokeLinecap="round" />
          <polygon points={arrowHeadPoints(ringCx, ringCy, 138, 420)} fill={amber.main} />
          <path d={arcPath(ringCx, ringCy, 138, 80, 180)} fill="none" stroke={emerald.main} strokeWidth={12} strokeLinecap="round" />
          <polygon points={arrowHeadPoints(ringCx, ringCy, 138, 180)} fill={emerald.main} />

          {/* Compressed core */}
          <rect x={147} y={165} width={136} height={136} rx={32} fill="rgba(56, 189, 248, 0.13)" />
          <rect x={155} y={173} width={120} height={120} rx={26} fill="#16233D" stroke={TOKENS.colors.accent} strokeWidth={4} />
          {coreColors.map((color, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);
            return (
              <rect
                key={index}
                x={172 + col * 31}
                y={190 + row * 31}
                width={24}
                height={24}
                rx={5}
                fill={color}
                opacity={index === 4 ? 1 : 0.78}
              />
            );
          })}

          {/* Base model label */}
          <rect
            x={115}
            y={444}
            width={200}
            height={38}
            rx={19}
            fill="rgba(56, 189, 248, 0.12)"
            stroke={TOKENS.colors.accent}
            strokeWidth={2}
          />
          <text
            x={215}
            y={469}
            textAnchor="middle"
            fill={TOKENS.colors.accent}
            fontFamily={TOKENS.fonts.mono}
            fontSize={19}
            fontWeight={800}
            letterSpacing="0.1em"
          >
            BASE MODEL
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Optional A/B/C thumbnail variants for YouTube Test & Compare (up to 3 total with `Thumbnail`).
 * Entries added here are auto-registered as 1280x720 `<Still>`s in `src/Root.tsx` and rendered
 * to `out/thumbnail-*.png` by `scripts/render-thumbnails.mjs`.
 *
 * Use string literals for `id` (and optional `slug`) so CI discovers every variant automatically:
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
