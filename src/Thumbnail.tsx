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

type PillTone = "cyan" | "amber" | "rose";

const EyebrowPill: React.FC<{
  children: React.ReactNode;
  tone?: PillTone;
  style?: React.CSSProperties;
}> = ({ children, tone = "cyan", style }) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 20px",
        borderRadius: 999,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 17,
        fontWeight: 800,
        letterSpacing: "0.14em",
        color: t.main,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      <span
        style={{
          width: 9,
          height: 9,
          borderRadius: 999,
          backgroundColor: t.main,
          boxShadow: `0 0 12px ${t.glow}`,
        }}
      />
      {children}
    </span>
  );
};

const ThumbBackdrop: React.FC<{
  children: React.ReactNode;
  glows: string;
}> = ({ children, glows }) => (
  <AbsoluteFill
    style={{
      backgroundColor: TOKENS.colors.background,
      backgroundImage: TOKENS.colors.backgroundGradient,
      color: TOKENS.colors.textPrimary,
      fontFamily: TOKENS.fonts.display,
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}
    />
    <AbsoluteFill style={{ background: glows }} />
    {children}
  </AbsoluteFill>
);

const ActionCursor: React.FC<{ size?: number; style?: React.CSSProperties }> = ({
  size = 64,
  style,
}) => (
  <svg
    width={size}
    height={Math.round(size * 1.16)}
    viewBox="0 0 56 65"
    style={{ display: "block", ...style }}
  >
    <path
      d="M4 3 L4 54 L17 41 L27 62 L37 57 L27 36 L46 36 Z"
      fill={TOKENS.colors.textPrimary}
      stroke="#0F172A"
      strokeWidth={3.5}
      strokeLinejoin="round"
    />
  </svg>
);

/* -------------------------------------------------------------------------- */
/* Primary Thumbnail — signature channel layout                               */
/* Left: giant 3-line title keywords · Right: bespoke chat → agent terminal   */
/* -------------------------------------------------------------------------- */

export const Thumbnail: React.FC = () => {
  return (
    <ThumbBackdrop glows="radial-gradient(circle at 78% 36%, rgba(56,189,248,0.22), transparent 54%), radial-gradient(circle at 14% 80%, rgba(251,113,133,0.18), transparent 52%)">
      {/* Left column — giant title keywords */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 0,
          width: 610,
          height: 720,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 22,
        }}
      >
        <div>
          <EyebrowPill tone="cyan">2026 AI YEAR IN REVIEW</EyebrowPill>
        </div>
        <div style={{ display: "flex", flexDirection: "column", lineHeight: 0.9 }}>
          <span
            style={{
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: "-0.045em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            AI STOPPED
          </span>
          <span
            style={{
              marginTop: 6,
              fontSize: 118,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              color: TOKENS.colors.accentRose,
              textShadow: `0 0 46px ${TOKENS.colors.accentRoseGlow}`,
            }}
          >
            CHATTING
          </span>
          <span
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 16,
              marginTop: 10,
            }}
          >
            <span
              style={{
                fontSize: 80,
                fontWeight: 700,
                color: TOKENS.colors.accent,
                textShadow: `0 0 32px ${TOKENS.colors.accentGlow}`,
              }}
            >
              →
            </span>
            <span
              style={{
                fontSize: 98,
                fontWeight: 700,
                letterSpacing: "-0.04em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              ACTING
            </span>
          </span>
        </div>
        <div
          style={{
            marginTop: 2,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: TOKENS.colors.textSecondary,
          }}
        >
          AGENTS · SCIENCE · CYBER · MONEY
        </div>
      </div>

      {/* Right column — bespoke chat bubble → action terminal illustration */}
      <div
        style={{
          position: "absolute",
          left: 678,
          top: 112,
          width: 572,
          height: 540,
        }}
      >
        {/* soft cyan halo behind the terminal */}
        <div
          style={{
            position: "absolute",
            left: 170,
            top: 110,
            width: 430,
            height: 430,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(56,189,248,0.20), transparent 66%)",
          }}
        />

        {/* Chat bubble */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 18,
            width: 236,
            height: 148,
            borderRadius: 32,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `2px solid ${TOKENS.colors.borderStrong}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
            transform: "rotate(-4deg)",
            padding: "24px 22px",
            boxSizing: "border-box",
          }}
        >
          <div style={{ display: "flex", gap: 10, marginBottom: 18 }}>
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                style={{
                  display: "block",
                  width: 12,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: "rgba(168,184,206,0.55)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              height: 9,
              width: "86%",
              borderRadius: 999,
              backgroundColor: "rgba(168,184,206,0.35)",
              marginBottom: 10,
            }}
          />
          <div
            style={{
              height: 9,
              width: "62%",
              borderRadius: 999,
              backgroundColor: "rgba(168,184,206,0.25)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 34,
              bottom: -12,
              width: 24,
              height: 24,
              backgroundColor: TOKENS.colors.surfaceMuted,
              borderRight: `2px solid ${TOKENS.colors.borderStrong}`,
              borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
              transform: "rotate(45deg)",
              borderRadius: 3,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 194,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.16em",
            color: TOKENS.colors.textMuted,
          }}
        >
          CHAT · BEFORE
        </div>

        {/* Dashed transition arrow */}
        <svg
          width={120}
          height={120}
          viewBox="0 0 120 120"
          style={{ position: "absolute", left: 224, top: 86 }}
        >
          <path
            d="M 4 34 C 30 6, 66 10, 78 78"
            fill="none"
            stroke={TOKENS.colors.accent}
            strokeWidth={5}
            strokeDasharray="9 9"
            strokeLinecap="round"
          />
          <polygon points="90,94 68,84 82,66" fill={TOKENS.colors.accent} />
        </svg>

        {/* Agent action terminal */}
        <div
          style={{
            position: "absolute",
            left: 238,
            top: 176,
            width: 324,
            height: 296,
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 48px ${TOKENS.colors.accentGlow}, 0 24px 54px rgba(0,0,0,0.45)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 42,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "0 16px",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              backgroundColor: "rgba(15,23,42,0.55)",
            }}
          >
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accentRose,
              }}
            />
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accentWarm,
              }}
            />
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accentEmerald,
              }}
            />
            <span
              style={{
                marginLeft: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOKENS.colors.textMuted,
              }}
            >
              AGENT · EXECUTE
            </span>
          </div>
          <div
            style={{
              padding: "18px 22px",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 700,
              lineHeight: 1.7,
            }}
          >
            <div style={{ color: TOKENS.colors.textSecondary }}>&gt; plan()</div>
            <div style={{ color: TOKENS.colors.accent }}>&gt; tool_call()</div>
            <div style={{ color: TOKENS.colors.textSecondary }}>&gt; write_files()</div>
            <div style={{ color: TOKENS.colors.textSecondary }}>&gt; run_tests()</div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                marginTop: 14,
                padding: "8px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                color: TOKENS.colors.accentEmerald,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.04em",
              }}
            >
              ✓ TASK COMPLETE
            </span>
          </div>
        </div>

        {/* Oversized action cursor */}
        <div
          style={{
            position: "absolute",
            left: 488,
            top: 400,
          }}
        >
          <ActionCursor
            size={68}
            style={{
              filter: "drop-shadow(0 0 16px rgba(56,189,248,0.75))",
            }}
          />
        </div>

        {/* Handwritten motif caption — kept left of the duration badge zone */}
        <div
          style={{
            position: "absolute",
            left: -24,
            top: 486,
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 42,
            fontWeight: 700,
            color: TOKENS.colors.accentWarm,
            transform: "rotate(-3deg)",
            whiteSpace: "nowrap",
          }}
        >
          from chat to action
        </div>
      </div>
    </ThumbBackdrop>
  );
};

/* -------------------------------------------------------------------------- */
/* Variant B — split BEFORE / AFTER comparison                                */
/* -------------------------------------------------------------------------- */

export const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.display,
        overflow: "hidden",
      }}
    >
      {/* Left muted half */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 640,
          height: 720,
          background: "linear-gradient(160deg, #131C30 0%, #0E1628 100%)",
        }}
      >
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>
      {/* Right glowing half */}
      <div
        style={{
          position: "absolute",
          left: 640,
          top: 0,
          width: 640,
          height: 720,
          background: "linear-gradient(200deg, #1A2C4A 0%, #131B2E 72%)",
        }}
      >
        <AbsoluteFill
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <AbsoluteFill
          style={{
            background:
              "radial-gradient(circle at 52% 40%, rgba(56,189,248,0.26), transparent 58%)",
          }}
        />
      </div>
      {/* Center divider */}
      <div
        style={{
          position: "absolute",
          left: 639,
          top: 0,
          width: 2,
          height: 720,
          background:
            "linear-gradient(180deg, rgba(251,113,133,0), rgba(251,113,133,0.55) 30%, rgba(56,189,248,0.65) 70%, rgba(56,189,248,0))",
        }}
      />

      {/* Eyebrow pill */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 42,
          width: 1280,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <EyebrowPill tone="cyan">2026 AI YEAR IN REVIEW</EyebrowPill>
      </div>

      {/* LEFT — BEFORE */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 130,
          width: 560,
          height: 460,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: TOKENS.colors.textMuted,
          }}
        >
          BEFORE · CHAT
        </div>
        <svg width={240} height={128} viewBox="0 0 240 128">
          <rect
            x={6}
            y={6}
            width={228}
            height={112}
            rx={34}
            fill="rgba(168,184,206,0.08)"
            stroke={TOKENS.colors.textSecondary}
            strokeWidth={5}
          />
          <circle cx={86} cy={62} r={10} fill={TOKENS.colors.textSecondary} />
          <circle cx={120} cy={62} r={10} fill={TOKENS.colors.textSecondary} />
          <circle cx={154} cy={62} r={10} fill={TOKENS.colors.textSecondary} />
        </svg>
        <div style={{ position: "relative", lineHeight: 0.9 }}>
          <span
            style={{
              display: "block",
              fontSize: 144,
              fontWeight: 700,
              letterSpacing: "-0.05em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            CHAT
          </span>
          <div
            style={{
              position: "absolute",
              left: -14,
              top: "48%",
              width: "112%",
              height: 16,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accentRose,
              boxShadow: `0 0 22px ${TONE_STYLES.rose.glow}`,
              transform: "rotate(-7deg)",
            }}
          />
        </div>
      </div>

      {/* RIGHT — AFTER */}
      <div
        style={{
          position: "absolute",
          left: 680,
          top: 130,
          width: 560,
          height: 460,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: TOKENS.colors.accent,
          }}
        >
          AFTER · ACTION
        </div>
        <div
          style={{
            fontSize: 136,
            fontWeight: 700,
            letterSpacing: "-0.05em",
            lineHeight: 0.9,
            color: TOKENS.colors.accent,
            textShadow: "0 0 44px rgba(56,189,248,0.38)",
          }}
        >
          ACTION
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 4,
          }}
        >
          <ActionCursor
            size={38}
            style={{ filter: "drop-shadow(0 0 12px rgba(56,189,248,0.7))" }}
          />
          <span
            style={{
              padding: "8px 16px",
              borderRadius: 12,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: TOKENS.colors.accent,
              whiteSpace: "nowrap",
            }}
          >
            &gt; agent.run()
          </span>
        </div>
      </div>

      {/* Center arrow badge */}
      <div
        style={{
          position: "absolute",
          left: 588,
          top: 308,
          width: 104,
          height: 104,
          borderRadius: 999,
          backgroundColor: "#131B2E",
          border: `2px solid ${TOKENS.colors.borderStrong}`,
          boxShadow: "0 0 34px rgba(56,189,248,0.24)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 54,
          fontWeight: 700,
          color: TOKENS.colors.accent,
        }}
      >
        →
      </div>

      {/* Handwritten footer */}
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 606,
          fontFamily: TOKENS.fonts.handwritten,
          fontSize: 46,
          fontWeight: 700,
          color: TOKENS.colors.accentWarm,
          transform: "rotate(-2deg)",
          whiteSpace: "nowrap",
        }}
      >
        the year AI started acting
      </div>
    </AbsoluteFill>
  );
};

/* -------------------------------------------------------------------------- */
/* Variant C — stat clash: 72% say AI is too fast + bespoke pace gauge        */
/* -------------------------------------------------------------------------- */

export const ThumbnailC: React.FC = () => {
  const cx = 270;
  const cy = 340;
  const radius = 205;
  const arcPoint = (deg: number, r: number) => {
    const rad = (deg * Math.PI) / 180;
    return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
  };
  const ticks = [0, 30, 60, 90, 120, 150, 180];
  const febInner = arcPoint(66.6, radius - 22);
  const febOuter = arcPoint(66.6, radius + 22);
  const febLabel = arcPoint(66.6, radius + 54);
  const needleTip = arcPoint(50.4, 182);

  return (
    <ThumbBackdrop glows="radial-gradient(circle at 20% 36%, rgba(251,113,133,0.22), transparent 52%), radial-gradient(circle at 78% 40%, rgba(245,158,11,0.16), transparent 52%)">
      {/* Left column — giant stat + claim */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 0,
          width: 640,
          height: 720,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div>
          <EyebrowPill tone="cyan">2026 AI YEAR IN REVIEW</EyebrowPill>
        </div>
        <div
          style={{
            marginTop: 4,
            display: "flex",
            flexDirection: "column",
            lineHeight: 0.86,
          }}
        >
          <span
            style={{
              fontSize: 226,
              fontWeight: 700,
              letterSpacing: "-0.065em",
              color: TOKENS.colors.accentRose,
              textShadow: `0 0 54px ${TOKENS.colors.accentRoseGlow}`,
            }}
          >
            72%
          </span>
          <span
            style={{
              marginTop: 18,
              fontSize: 60,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.04,
              color: TOKENS.colors.textPrimary,
            }}
          >
            SAY AI IS
          </span>
          <span
            style={{
              fontSize: 80,
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1,
              color: TOKENS.colors.textPrimary,
            }}
          >
            TOO FAST.
          </span>
        </div>
        <div
          style={{
            marginTop: 4,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: TOKENS.colors.textSecondary,
          }}
        >
          PEW RESEARCH · DEC 2026 · UP FROM 63% IN FEBRUARY
        </div>
      </div>

      {/* Right column — bespoke speedometer gauge */}
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 116,
          width: 540,
          height: 440,
        }}
      >
        <svg width={540} height={440} viewBox="0 0 540 440">
          <defs>
            <linearGradient
              id="paceArcC"
              gradientUnits="userSpaceOnUse"
              x1={65}
              y1={340}
              x2={475}
              y2={340}
            >
              <stop offset="0%" stopColor={TOKENS.colors.accent} />
              <stop offset="55%" stopColor={TOKENS.colors.accentWarm} />
              <stop offset="100%" stopColor={TOKENS.colors.accentRose} />
            </linearGradient>
          </defs>

          {/* Track */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth={26}
            strokeLinecap="round"
          />

          {/* 72% progress arc */}
          <path
            d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 400.7 182`}
            fill="none"
            stroke="url(#paceArcC)"
            strokeWidth={26}
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 16px rgba(251,113,133,0.4))" }}
          />

          {/* Outer tick marks */}
          {ticks.map((deg) => {
            const p1 = arcPoint(deg, radius + 22);
            const p2 = arcPoint(deg, radius + 36);
            return (
              <line
                key={deg}
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth={3}
                strokeLinecap="round"
              />
            );
          })}

          {/* February benchmark marker (63%) */}
          <line
            x1={febInner.x}
            y1={febInner.y}
            x2={febOuter.x}
            y2={febOuter.y}
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <text
            x={febLabel.x}
            y={febLabel.y - 8}
            textAnchor="middle"
            fontFamily={TOKENS.fonts.mono}
            fontSize={18}
            fontWeight={700}
            letterSpacing="0.06em"
            fill={TOKENS.colors.textSecondary}
          >
            63% · FEB
          </text>

          {/* Needle pointing at 72% */}
          <line
            x1={cx}
            y1={cy}
            x2={needleTip.x}
            y2={needleTip.y}
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={8}
            strokeLinecap="round"
            style={{ filter: "drop-shadow(0 0 10px rgba(248,250,252,0.45))" }}
          />
          <circle
            cx={needleTip.x}
            cy={needleTip.y}
            r={12}
            fill={TOKENS.colors.accentRose}
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={4}
          />
          <circle
            cx={cx}
            cy={cy}
            r={19}
            fill="#131B2E"
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={6}
          />
          <circle cx={cx} cy={cy} r={6} fill={TOKENS.colors.accentRose} />

          {/* Gauge caption */}
          <text
            x={cx}
            y={386}
            textAnchor="middle"
            fontFamily={TOKENS.fonts.mono}
            fontSize={15}
            fontWeight={700}
            letterSpacing="0.16em"
            fill={TOKENS.colors.textMuted}
          >
            AI PACE · 2026
          </text>
        </svg>
      </div>
    </ThumbBackdrop>
  );
};

/**
 * A/B/C thumbnail variants for YouTube Test & Compare.
 * String-literal `id`/`slug` entries in an array literal so CI discovers every variant.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
