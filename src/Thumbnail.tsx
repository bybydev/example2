import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

/** Subtle blueprint grid backdrop shared by all three 1280x720 thumbnails. */
const GridBackdrop: React.FC<{ id: string; spacing?: number; opacity?: number }> = ({
  id,
  spacing = 40,
  opacity = 0.075,
}) => (
  <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
    <defs>
      <pattern id={id} width={spacing} height={spacing} patternUnits="userSpaceOnUse">
        <path
          d={`M ${spacing} 0 L 0 0 0 ${spacing}`}
          fill="none"
          stroke={`rgba(168, 184, 206, ${opacity})`}
          strokeWidth="1.2"
        />
      </pattern>
    </defs>
    <rect width="1280" height="720" fill={`url(#${id})`} />
  </svg>
);

const ThumbShell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: TOKENS.colors.background,
      backgroundImage: TOKENS.colors.backgroundGradient,
      color: TOKENS.colors.textPrimary,
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);

// ---------------------------------------------------------------------------
// Primary Thumbnail — signature 2-column split:
// left giant stacked keywords, right bespoke contour-valley descent diagram.
// ---------------------------------------------------------------------------

const P_C = { x: 306, y: 338 };
const P_ANGLE = (-20 * Math.PI) / 180;
const P_COS = Math.cos(P_ANGLE);
const P_SIN = Math.sin(P_ANGLE);
const pPoint = (u: number, v: number): [number, number] => [
  P_C.x + u * P_COS - v * P_SIN,
  P_C.y + u * P_SIN + v * P_COS,
];
const P_STRIDE: Array<[number, number]> = [
  [-250, 92],
  [-214, -96],
  [-178, 66],
  [-148, -48],
  [-120, 36],
  [-96, -25],
  [-74, 17],
  [-54, -11],
  [-35, 7],
  [-18, -3],
  [0, 0],
];
const P_PATH = P_STRIDE.map(([u, v]) => pPoint(u, v));
const P_PATH_D = P_PATH.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const P_END = pPoint(0, 0);

const P_RINGS = [
  { rx: 280, ry: 142, color: TOKENS.colors.accentRose, sw: 7, opacity: 0.82 },
  { rx: 224, ry: 112, color: TOKENS.colors.accentWarm, sw: 6, opacity: 0.72 },
  { rx: 170, ry: 84, color: TOKENS.colors.accent, sw: 6, opacity: 0.82 },
  { rx: 112, ry: 52, color: TOKENS.colors.accent, sw: 5, opacity: 0.5 },
];

const PrimaryThumbnail: React.FC = () => (
  <ThumbShell>
    <GridBackdrop id="gd-grid-primary" />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 620px 520px at 79% 48%, rgba(56, 189, 248, 0.17), transparent 68%), radial-gradient(ellipse 440px 360px at 8% 96%, rgba(251, 113, 133, 0.12), transparent 70%)",
      }}
    />

    {/* LEFT: title keywords */}
    <div
      style={{
        position: "absolute",
        left: 68,
        top: 0,
        bottom: 0,
        width: 590,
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
          padding: "8px 16px",
          borderRadius: 999,
          border: "1.5px solid rgba(56, 189, 248, 0.5)",
          backgroundColor: "rgba(56, 189, 248, 0.12)",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 600,
          letterSpacing: "0.13em",
          color: TOKENS.colors.accent,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: 999,
            backgroundColor: TOKENS.colors.accent,
            boxShadow: `0 0 10px ${TOKENS.colors.accent}`,
          }}
        />
        OPTIMIZER FIELD GUIDE
      </div>

      <div
        style={{
          marginTop: 26,
          display: "flex",
          flexDirection: "column",
          fontFamily: TOKENS.fonts.display,
          fontWeight: 700,
          fontSize: 103,
          lineHeight: 0.92,
          letterSpacing: "-0.045em",
        }}
      >
        <span style={{ color: TOKENS.colors.textPrimary }}>Gradient</span>
        <span style={{ color: TOKENS.colors.textPrimary }}>Descent</span>
        <span
          style={{
            color: TOKENS.colors.accentRose,
            textShadow: "0 0 42px rgba(251, 113, 133, 0.4)",
          }}
        >
          Explained
        </span>
      </div>

      <div
        style={{
          marginTop: 28,
          maxWidth: 520,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 25,
          fontWeight: 500,
          lineHeight: 1.32,
          color: TOKENS.colors.textSecondary,
        }}
      >
        Why models stall — and the four levers that fix them.
      </div>

      <div style={{ marginTop: 24, display: "flex", gap: 9 }}>
        {[
          { label: "Direction", color: TOKENS.colors.accent },
          { label: "Step size", color: TOKENS.colors.accentWarm },
          { label: "Noise", color: TOKENS.colors.accentEmerald },
          { label: "Memory", color: TOKENS.colors.accentRose },
        ].map((chip) => (
          <div
            key={chip.label}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 7,
              padding: "6px 11px",
              borderRadius: 8,
              backgroundColor: "rgba(28, 40, 66, 0.9)",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 600,
              letterSpacing: "0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: chip.color,
                boxShadow: `0 0 8px ${chip.color}`,
              }}
            />
            {chip.label}
          </div>
        ))}
      </div>
    </div>

    {/* RIGHT: contour valley + zigzag descent */}
    <div
      style={{
        position: "absolute",
        right: 22,
        top: 34,
        width: 620,
        height: 656,
      }}
    >
      <svg width="620" height="656" viewBox="0 0 620 656" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <filter id="gd-primary-glow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <radialGradient id="gd-primary-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(52, 211, 153, 0.32)" />
            <stop offset="100%" stopColor="rgba(52, 211, 153, 0)" />
          </radialGradient>
        </defs>

        {/* faint principal axes */}
        <line
          x1={pPoint(-330, 0)[0]}
          y1={pPoint(-330, 0)[1]}
          x2={pPoint(330, 0)[0]}
          y2={pPoint(330, 0)[1]}
          stroke="rgba(168, 184, 206, 0.26)"
          strokeWidth="1.6"
          strokeDasharray="5 9"
        />
        <line
          x1={pPoint(0, -190)[0]}
          y1={pPoint(0, -190)[1]}
          x2={pPoint(0, 190)[0]}
          y2={pPoint(0, 190)[1]}
          stroke="rgba(168, 184, 206, 0.2)"
          strokeWidth="1.6"
          strokeDasharray="5 9"
        />

        {/* contour rings */}
        {P_RINGS.map((ring, i) => (
          <ellipse
            key={i}
            cx={P_C.x}
            cy={P_C.y}
            rx={ring.rx}
            ry={ring.ry}
            fill="none"
            stroke={ring.color}
            strokeWidth={ring.sw}
            opacity={ring.opacity}
            transform={`rotate(${(P_ANGLE * 180) / Math.PI} ${P_C.x} ${P_C.y})`}
          />
        ))}

        {/* zigzag descent path */}
        <path
          d={P_PATH_D}
          fill="none"
          stroke="rgba(56, 189, 248, 0.24)"
          strokeWidth="17"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={P_PATH_D}
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {P_PATH.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={i === 0 ? 8 : 4.2}
            fill={i === 0 ? TOKENS.colors.textPrimary : TOKENS.colors.accent}
            stroke={TOKENS.colors.background}
            strokeWidth={i === 0 ? 3 : 1.5}
          />
        ))}

        {/* minimum */}
        <circle cx={P_END[0]} cy={P_END[1]} r={72} fill="url(#gd-primary-core)" />
        <circle
          cx={P_END[0]}
          cy={P_END[1]}
          r={15}
          fill={TOKENS.colors.accentEmerald}
          filter="url(#gd-primary-glow)"
        />
        <circle cx={P_END[0]} cy={P_END[1]} r={5.5} fill={TOKENS.colors.textPrimary} />

        {/* short labels */}
        <text
          x={584}
          y={126}
          textAnchor="end"
          fill={TOKENS.colors.accentRose}
          fontFamily={TOKENS.fonts.mono}
          fontSize="19"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          steep walls
        </text>
        <text
          x={44}
          y={566}
          fill={TOKENS.colors.accentEmerald}
          fontFamily={TOKENS.fonts.mono}
          fontSize="19"
          fontWeight="600"
          letterSpacing="0.04em"
        >
          valley floor
        </text>
      </svg>

      <div
        style={{
          position: "absolute",
          right: 10,
          top: 2,
          display: "inline-flex",
          alignItems: "center",
          gap: 9,
          padding: "8px 15px",
          borderRadius: 999,
          backgroundColor: "rgba(19, 27, 46, 0.92)",
          border: "1.5px solid rgba(251, 113, 133, 0.55)",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 700,
          color: TOKENS.colors.accentRose,
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
        }}
      >
        κ ≫ 1 · zigzag
      </div>
    </div>
  </ThumbShell>
);

export const Thumbnail: React.FC = () => <PrimaryThumbnail />;

// ---------------------------------------------------------------------------
// Variant B — split-screen failure modes: "Too Timid." (crawl) vs "Too Wild."
// (explosion) across a glowing learning-rate seam.
// ---------------------------------------------------------------------------

const B_TIMID_DOTS = Array.from({ length: 26 }, (_, i) => {
  const t = i / 25;
  const x = 34 + t * 500;
  const y = 152 - t * 14 + Math.sin(t * Math.PI * 5) * 2.2;
  return { x, y, r: 2.6 + t * 1.1 };
});

const B_WILD_PATH = [
  [38, 172],
  [106, 214],
  [184, 122],
  [250, 188],
  [318, 58],
  [378, 126],
  [432, 18],
];
const B_WILD_D = B_WILD_PATH.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y}`).join(" ");

const ThumbnailB: React.FC = () => (
  <ThumbShell>
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 640,
        height: 720,
        background:
          "linear-gradient(135deg, rgba(56, 189, 248, 0.13) 0%, rgba(19, 27, 46, 0.4) 62%, rgba(19, 27, 46, 0) 100%)",
      }}
    />
    <div
      style={{
        position: "absolute",
        left: 640,
        top: 0,
        width: 640,
        height: 720,
        background:
          "linear-gradient(225deg, rgba(251, 113, 133, 0.16) 0%, rgba(19, 27, 46, 0.4) 62%, rgba(19, 27, 46, 0) 100%)",
      }}
    />
    <GridBackdrop id="gd-grid-b" spacing={44} opacity={0.065} />

    {/* seam */}
    <div
      style={{
        position: "absolute",
        left: 639,
        top: 0,
        width: 2,
        height: 720,
        background:
          "linear-gradient(180deg, transparent 0%, rgba(255, 255, 255, 0.3) 22%, rgba(255, 255, 255, 0.5) 50%, rgba(255, 255, 255, 0.3) 78%, transparent 100%)",
      }}
    />

    {/* LEFT HALF — timid */}
    <div style={{ position: "absolute", left: 56, top: 56, width: 548 }}>
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accent,
        }}
      >
        STEP TOO SMALL
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: TOKENS.fonts.display,
          fontWeight: 700,
          fontSize: 94,
          lineHeight: 0.9,
          letterSpacing: "-0.04em",
        }}
      >
        <span style={{ color: TOKENS.colors.textPrimary }}>Too</span>
        <br />
        <span style={{ color: TOKENS.colors.accent }}>Timid.</span>
      </div>
    </div>

    <svg
      width="560"
      height="230"
      viewBox="0 0 560 230"
      style={{ position: "absolute", left: 44, top: 344 }}
    >
      <line x1="20" y1="48" x2="544" y2="48" stroke="rgba(168, 184, 206, 0.3)" strokeWidth="1.8" strokeDasharray="6 8" />
      <line x1="20" y1="196" x2="544" y2="196" stroke="rgba(168, 184, 206, 0.35)" strokeWidth="2" />
      <text
        x="24"
        y="36"
        fill="rgba(168, 184, 206, 0.75)"
        fontFamily={TOKENS.fonts.mono}
        fontSize="16"
        letterSpacing="0.04em"
      >
        target loss
      </text>
      <path
        d={B_TIMID_DOTS.map((d, i) => `${i === 0 ? "M" : "L"} ${d.x.toFixed(1)} ${d.y.toFixed(1)}`).join(" ")}
        fill="none"
        stroke="rgba(56, 189, 248, 0.45)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {B_TIMID_DOTS.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={TOKENS.colors.accent} />
      ))}
      <circle cx="534" cy="138" r="7" fill={TOKENS.colors.accent} />
      <text
        x="24"
        y="222"
        fill={TOKENS.colors.textSecondary}
        fontFamily={TOKENS.fonts.mono}
        fontSize="18"
        fontWeight="600"
      >
        crawls — 10,000 steps, barely moved
      </text>
    </svg>

    {/* RIGHT HALF — wild */}
    <div style={{ position: "absolute", left: 690, top: 56, width: 534 }}>
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentRose,
        }}
      >
        STEP TOO LARGE
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: TOKENS.fonts.display,
          fontWeight: 700,
          fontSize: 94,
          lineHeight: 0.9,
          letterSpacing: "-0.04em",
        }}
      >
        <span style={{ color: TOKENS.colors.textPrimary }}>Too</span>
        <br />
        <span
          style={{
            color: TOKENS.colors.accentRose,
            textShadow: "0 0 36px rgba(251, 113, 133, 0.4)",
          }}
        >
          Wild.
        </span>
      </div>
    </div>

    <svg
      width="540"
      height="230"
      viewBox="0 0 540 230"
      style={{ position: "absolute", left: 678, top: 344 }}
    >
      <line x1="20" y1="196" x2="524" y2="196" stroke="rgba(168, 184, 206, 0.3)" strokeWidth="2" />
      <path
        d="M 20 196 Q 140 196 180 188 T 340 184"
        fill="none"
        stroke="rgba(168, 184, 206, 0.26)"
        strokeWidth="2.5"
        strokeDasharray="4 7"
      />
      <path
        d={B_WILD_D}
        fill="none"
        stroke="rgba(251, 113, 133, 0.24)"
        strokeWidth="19"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={B_WILD_D}
        fill="none"
        stroke={TOKENS.colors.accentRose}
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {B_WILD_PATH.map(([x, y], i) => (
        <circle
          key={i}
          cx={x}
          cy={y}
          r={i === 0 ? 7 : 4.5}
          fill={i === 0 ? TOKENS.colors.textPrimary : TOKENS.colors.accentRose}
          stroke={TOKENS.colors.background}
          strokeWidth="1.5"
        />
      ))}
      {/* explosion sparks around the last bounce */}
      {[
        [456, 10, 474, -2],
        [442, 34, 466, 36],
        [430, 2, 436, -12],
        [474, 24, 492, 18],
      ].map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          x1={x1}
          y1={Math.max(4, y1)}
          x2={x2}
          y2={Math.max(2, y2)}
          stroke={TOKENS.colors.accentWarm}
          strokeWidth="5"
          strokeLinecap="round"
        />
      ))}
      <path
        d="M 430 18 L 436 4 L 444 16 L 458 10 L 448 24 L 458 34 L 442 32 L 434 44 L 430 30 L 414 28 Z"
        fill={TOKENS.colors.accentWarm}
        opacity="0.95"
      />
      <text
        x="24"
        y="222"
        fill={TOKENS.colors.textSecondary}
        fontFamily={TOKENS.fonts.mono}
        fontSize="18"
        fontWeight="600"
      >
        explodes — each step overshoots
      </text>
    </svg>
  </ThumbShell>
);

// ---------------------------------------------------------------------------
// Variant C — landmark benchmark hero: "1 HOUR." with 90% efficiency gauge.
// ---------------------------------------------------------------------------

const C_RING_R = 112;
const C_RING_C = 2 * Math.PI * C_RING_R;

const ThumbnailC: React.FC = () => (
  <ThumbShell>
    <GridBackdrop id="gd-grid-c" spacing={48} opacity={0.06} />
    <div
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(ellipse 560px 500px at 79% 40%, rgba(52, 211, 153, 0.17), transparent 68%), radial-gradient(ellipse 520px 380px at 12% 96%, rgba(245, 158, 11, 0.1), transparent 70%)",
      }}
    />

    {/* timeline speed streaks */}
    <svg width="1280" height="720" viewBox="0 0 1280 720" style={{ position: "absolute", inset: 0 }}>
      {[
        { y: 506, x1: 68, x2: 620, c: "rgba(52, 211, 153, 0.35)" },
        { y: 530, x1: 180, x2: 760, c: "rgba(56, 189, 248, 0.22)" },
        { y: 492, x1: 360, x2: 900, c: "rgba(245, 158, 11, 0.22)" },
      ].map((s) => (
        <line
          key={s.y}
          x1={s.x1}
          y1={s.y}
          x2={s.x2}
          y2={s.y}
          stroke={s.c}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
    </svg>

    <div style={{ position: "absolute", left: 68, top: 60 }}>
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 19,
          fontWeight: 600,
          letterSpacing: "0.16em",
          color: TOKENS.colors.accentEmerald,
        }}
      >
        THE LANDMARK RUN
      </div>

      <div
        style={{
          marginTop: 6,
          marginLeft: -8,
          fontFamily: TOKENS.fonts.display,
          fontWeight: 700,
          fontSize: 178,
          lineHeight: 0.95,
          letterSpacing: "-0.055em",
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: TOKENS.colors.textPrimary }}>1</span>
        <span
          style={{
            color: TOKENS.colors.accentEmerald,
            textShadow: "0 0 48px rgba(52, 211, 153, 0.38)",
          }}
        >
          {" "}HOUR.
        </span>
      </div>

      <div
        style={{
          marginTop: 8,
          fontFamily: TOKENS.fonts.display,
          fontWeight: 600,
          fontSize: 54,
          letterSpacing: "-0.02em",
          color: TOKENS.colors.textPrimary,
          whiteSpace: "nowrap",
        }}
      >
        8,192 batch · 256 GPUs
      </div>

      <div
        style={{
          marginTop: 16,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: "0.01em",
          color: TOKENS.colors.textSecondary,
        }}
      >
        ResNet-50 · ImageNet · linear scaling + gradual warmup
      </div>

      {/* 60-minute track */}
      <div style={{ marginTop: 34, width: 704 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 16,
            fontWeight: 600,
            color: TOKENS.colors.textMuted,
            marginBottom: 8,
          }}
        >
          <span>0 MIN</span>
          <span style={{ color: TOKENS.colors.accentEmerald }}>60 MIN</span>
        </div>
        <div
          style={{
            position: "relative",
            height: 14,
            borderRadius: 999,
            backgroundColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: "100%",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${TOKENS.colors.accent}, ${TOKENS.colors.accentEmerald})`,
              boxShadow: "0 0 22px rgba(52, 211, 153, 0.38)",
            }}
          />
          <div
            style={{
              position: "absolute",
              right: -8,
              top: -6,
              width: 26,
              height: 26,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accentEmerald,
              border: "4px solid #131B2E",
              boxShadow: "0 0 18px rgba(52, 211, 153, 0.7)",
            }}
          />
        </div>
      </div>
    </div>

    {/* efficiency gauge — upper right, clear of the duration badge zone */}
    <div
      style={{
        position: "absolute",
        left: 884,
        top: 152,
        width: 280,
        height: 280,
      }}
    >
      <svg width="280" height="280" viewBox="0 0 280 280" style={{ position: "absolute", inset: 0 }}>
        <circle
          cx="140"
          cy="140"
          r={C_RING_R}
          fill="rgba(19, 27, 46, 0.55)"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="18"
        />
        <circle
          cx="140"
          cy="140"
          r={C_RING_R}
          fill="none"
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray={`${C_RING_C * 0.9} ${C_RING_C}`}
          transform="rotate(-90 140 140)"
        />
        <circle
          cx="140"
          cy="140"
          r={C_RING_R}
          fill="none"
          stroke="rgba(52, 211, 153, 0.35)"
          strokeWidth="34"
          strokeLinecap="round"
          strokeDasharray={`${C_RING_C * 0.9} ${C_RING_C}`}
          transform="rotate(-90 140 140)"
          opacity="0.24"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 74,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: TOKENS.colors.accentEmerald,
          }}
        >
          90%
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 600,
            letterSpacing: "0.06em",
            color: TOKENS.colors.textSecondary,
            textAlign: "center",
            lineHeight: 1.3,
          }}
        >
          SCALING
          <br />
          EFFICIENCY
        </div>
      </div>
    </div>
  </ThumbShell>
);

export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
