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

const BACKDROP: React.CSSProperties = {
  backgroundColor: TOKENS.colors.background,
  backgroundImage: `
    radial-gradient(circle at 82% 30%, rgba(56, 189, 248, 0.16), transparent 44%),
    radial-gradient(circle at 12% 16%, rgba(251, 113, 133, 0.12), transparent 40%),
    radial-gradient(circle at 76% 86%, rgba(245, 158, 11, 0.07), transparent 42%),
    ${TOKENS.colors.backgroundGradient}
  `,
  color: TOKENS.colors.textPrimary,
  fontFamily: TOKENS.fonts.display,
};

const GridOverlay: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundImage: `
        linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)
      `,
      backgroundSize: "58px 58px",
      opacity: 0.55,
    }}
  />
);

const CheckDisc: React.FC<{ size?: number; tone?: "emerald" | "cyan" | "rose"; glyph?: string }> = ({
  size = 30,
  tone = "emerald",
  glyph = "✓",
}) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: 999,
        flexShrink: 0,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: t.bg,
        border: `2px solid ${t.main}`,
        color: t.main,
        fontFamily: TOKENS.fonts.mono,
        fontSize: Math.round(size * 0.55),
        fontWeight: 800,
        lineHeight: 1,
      }}
    >
      {glyph}
    </span>
  );
};

const WarningIcon: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3.5 21 20H3L12 3.5Z" />
    <path d="M12 9v5" />
    <circle cx={12} cy={17} r={1} fill={color} stroke="none" />
  </svg>
);

const CrackedCheckIcon: React.FC<{ size?: number }> = ({ size = 208 }) => {
  const rose = TONE_STYLES.rose.main;
  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 210 210">
        <circle cx={105} cy={105} r={92} fill="rgba(52, 211, 153, 0.12)" stroke={TONE_STYLES.emerald.main} strokeWidth={10} />
        <path
          d="M62 108 L92 140 L152 72"
          fill="none"
          stroke={TONE_STYLES.emerald.main}
          strokeWidth={18}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="118,8 100,62 136,94 96,142 122,202"
          fill="none"
          stroke={TOKENS.colors.background}
          strokeWidth={13}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="122,12 104,64 140,96 100,144 126,200"
          fill="none"
          stroke={rose}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.9}
        />
      </svg>
      <div
        style={{
          position: "absolute",
          right: -6,
          bottom: 2,
          width: 72,
          height: 72,
          borderRadius: 999,
          backgroundColor: TOKENS.colors.background,
          border: `3px solid ${rose}`,
          boxShadow: `0 0 26px ${TONE_STYLES.rose.glow}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <WarningIcon size={38} color={rose} />
      </div>
    </div>
  );
};

/**
 * Primary Thumbnail — signature 2-column channel style.
 * Left: giant AI EVALS / EXPLAINED title keywords with a rose pop + benchmark-vs-eval sublines.
 * Right: bespoke eval-lab illustration — cracked 92% benchmark card behind a 95% eval scorecard
 * with a CI pass row. Bottom-right duration badge zone stays clear.
 */
export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={BACKDROP}>
      <GridOverlay />

      {/* LEFT — Title keywords */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 0,
          bottom: 0,
          width: 590,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
          zIndex: 3,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: 10,
            padding: "9px 18px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TONE_STYLES.cyan.main,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: TONE_STYLES.cyan.main }} />
          2026 · EVALS MOVE TO CODE
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 2, letterSpacing: "-0.045em" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 14, lineHeight: 0.9 }}>
            <span style={{ fontSize: 96, fontWeight: 700, color: TOKENS.colors.textPrimary }}>AI</span>
            <span
              style={{
                fontSize: 120,
                fontWeight: 700,
                color: TOKENS.colors.accentRose,
                textShadow: `0 0 38px ${TONE_STYLES.rose.glow}`,
              }}
            >
              EVALS
            </span>
          </div>
          <span
            style={{
              fontSize: 84,
              fontWeight: 700,
              letterSpacing: "0.015em",
              color: TOKENS.colors.textPrimary,
              lineHeight: 1,
              whiteSpace: "nowrap",
            }}
          >
            EXPLAINED
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 4 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <CheckDisc size={30} tone="rose" glyph="×" />
            <span style={{ fontSize: 27, color: TOKENS.colors.textSecondary }}>
              Benchmarks score <span style={{ color: TOKENS.colors.textPrimary, fontWeight: 600 }}>models</span>
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <CheckDisc size={30} tone="emerald" glyph="✓" />
            <span style={{ fontSize: 28, color: TOKENS.colors.textPrimary, fontWeight: 600 }}>
              Evals prove <span style={{ color: TOKENS.colors.accentEmerald }}>your product</span>
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT — Eval lab illustration */}
      {/* Cracked benchmark card (behind) */}
      <div
        style={{
          position: "absolute",
          left: 606,
          top: 70,
          width: 290,
          height: 236,
          boxSizing: "border-box",
          padding: 22,
          borderRadius: 26,
          backgroundColor: TOKENS.colors.surface,
          border: `2px solid ${TONE_STYLES.rose.border}`,
          boxShadow: `0 0 40px ${TONE_STYLES.rose.glow}, 0 20px 44px rgba(0, 0, 0, 0.42)`,
          transform: "rotate(-6deg)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          zIndex: 1,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TONE_STYLES.rose.main,
            }}
          >
            BENCHMARK
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textMuted,
            }}
          >
            FIXED TEST
          </span>
        </div>

        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 68,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          92<span style={{ fontSize: 42, color: TONE_STYLES.rose.main }}>%</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 7, marginTop: 2 }}>
          {[92, 68, 55].map((width) => (
            <div
              key={width}
              style={{
                height: 10,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.07)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${width}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.rose.main,
                  opacity: 0.75,
                }}
              />
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: "auto",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 700,
            color: TOKENS.colors.textMuted,
          }}
        >
          someone else&apos;s test
        </div>

        <svg
          width={290}
          height={236}
          viewBox="0 0 290 236"
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
        >
          <polyline
            points="206,0 172,54 214,94 146,162 178,236"
            fill="none"
            stroke={TONE_STYLES.rose.main}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={0.7}
          />
        </svg>
      </div>

      {/* Eval scorecard (front) */}
      <div
        style={{
          position: "absolute",
          left: 806,
          top: 168,
          width: 396,
          height: 398,
          boxSizing: "border-box",
          padding: 22,
          borderRadius: 30,
          backgroundColor: TOKENS.colors.surface,
          border: `2.5px solid ${TONE_STYLES.cyan.main}`,
          boxShadow: `0 0 52px ${TONE_STYLES.cyan.glow}, 0 26px 52px rgba(0, 0, 0, 0.46)`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
          zIndex: 2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: "0.1em",
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              color: TONE_STYLES.cyan.main,
            }}
          >
            EVAL
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            YOUR PRODUCT
          </span>
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 2 }}>
          <svg width={206} height={206} viewBox="0 0 206 206">
            <circle cx={103} cy={103} r={84} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={18} />
            <circle
              cx={103}
              cy={103}
              r={84}
              fill="none"
              stroke={TONE_STYLES.emerald.main}
              strokeWidth={18}
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 84}
              strokeDashoffset={2 * Math.PI * 84 * 0.05}
              transform="rotate(-90 103 103)"
            />
            <text
              x={103}
              y={121}
              textAnchor="middle"
              fill={TONE_STYLES.emerald.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={52}
              fontWeight={800}
              letterSpacing="-0.03em"
            >
              95%
            </text>
            <circle cx={168} cy={44} r={25} fill={TONE_STYLES.emerald.main} />
            <path
              d="m156 44 8 8 16-18"
              fill="none"
              stroke={TOKENS.colors.background}
              strokeWidth={5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "9px 13px",
            borderRadius: 12,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            marginTop: "auto",
          }}
        >
          <CheckDisc size={24} tone="emerald" glyph="✓" />
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: TONE_STYLES.emerald.main,
              whiteSpace: "nowrap",
            }}
          >
            0 wrong approvals
          </span>
        </div>

        <div style={{ display: "flex", gap: 7 }}>
          {[TONE_STYLES.cyan.main, TONE_STYLES.cyan.main, TONE_STYLES.emerald.main, TONE_STYLES.amber.main].map(
            (color, idx) => (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: color,
                  opacity: 0.85,
                }}
              />
            )
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Variant B — split-screen score clash.
 * Left: benchmark 92% with cracked bars. Right: eval 95% with a green check and CI pass.
 * A giant amber ≠ pins the contrast in the center.
 */
export const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill style={BACKDROP}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(251, 113, 133, 0.10) 0%, rgba(251, 113, 133, 0.02) 47%, rgba(56, 189, 248, 0.02) 53%, rgba(56, 189, 248, 0.11) 100%)`,
        }}
      />
      <GridOverlay />

      {/* Center divider */}
      <div
        style={{
          position: "absolute",
          left: 639,
          top: 44,
          bottom: 44,
          width: 2,
          backgroundColor: TOKENS.colors.borderStrong,
        }}
      />

      {/* LEFT — Benchmark */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 640,
          height: 720,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 17,
          paddingBottom: 42,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.16em",
            padding: "9px 24px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `2px solid ${TONE_STYLES.rose.border}`,
            color: TONE_STYLES.rose.main,
          }}
        >
          BENCHMARK
        </span>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 158,
            fontWeight: 700,
            lineHeight: 0.95,
            letterSpacing: "-0.055em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          92<span style={{ color: TONE_STYLES.rose.main }}>%</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, width: 372 }}>
          {[92, 68, 55].map((width) => (
            <div
              key={width}
              style={{
                height: 14,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.07)",
                border: `1px solid ${TOKENS.colors.border}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${width}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.rose.main,
                  opacity: 0.8,
                }}
              />
            </div>
          ))}
        </div>
        <span style={{ fontSize: 25, fontWeight: 500, color: TOKENS.colors.textSecondary }}>
          fixed test · someone else&apos;s score
        </span>
      </div>

      {/* RIGHT — Eval */}
      <div
        style={{
          position: "absolute",
          left: 640,
          top: 0,
          width: 640,
          height: 720,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 17,
          paddingBottom: 42,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.16em",
            padding: "9px 24px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
            color: TONE_STYLES.cyan.main,
          }}
        >
          EVAL
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 158,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.055em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            95<span style={{ color: TONE_STYLES.emerald.main }}>%</span>
          </div>
          <div
            style={{
              width: 92,
              height: 92,
              borderRadius: 999,
              marginLeft: 12,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `3px solid ${TONE_STYLES.emerald.main}`,
              boxShadow: `0 0 32px ${TONE_STYLES.emerald.glow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 54,
                fontWeight: 800,
                lineHeight: 1,
                color: TONE_STYLES.emerald.main,
              }}
            >
              ✓
            </span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 18px",
            borderRadius: 14,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `2px solid ${TONE_STYLES.emerald.border}`,
          }}
        >
          <CheckDisc size={26} tone="emerald" glyph="✓" />
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: TONE_STYLES.emerald.main,
            }}
          >
            CI GATE: PASS
          </span>
        </div>
        <span style={{ fontSize: 25, fontWeight: 500, color: TOKENS.colors.textSecondary }}>
          your product · proven
        </span>
      </div>

      {/* Center ≠ badge */}
      <div
        style={{
          position: "absolute",
          left: 570,
          top: 258,
          width: 140,
          height: 140,
          borderRadius: 999,
          backgroundColor: TOKENS.colors.surface,
          border: `3px solid ${TONE_STYLES.amber.main}`,
          boxShadow: `0 0 44px ${TONE_STYLES.amber.glow}, 0 18px 40px rgba(0, 0, 0, 0.45)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 5,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 86,
            fontWeight: 700,
            lineHeight: 1,
            color: TONE_STYLES.amber.main,
            transform: "translateY(-4px)",
          }}
        >
          ≠
        </span>
      </div>

      {/* Small channel tag, bottom-left (badge zone is bottom-right only) */}
      <span
        style={{
          position: "absolute",
          left: 42,
          bottom: 32,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "0.16em",
          color: TOKENS.colors.textMuted,
        }}
      >
        AI EVALS EXPLAINED
      </span>
    </AbsoluteFill>
  );
};

/**
 * Variant C — centered editorial hook.
 * A cracked green check sits above the GREEN BENCHMARK. / BROKEN PRODUCT. headline.
 */
export const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill style={BACKDROP}>
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 50% 8%, rgba(52, 211, 153, 0.16), transparent 42%),
            radial-gradient(circle at 50% 92%, rgba(251, 113, 133, 0.11), transparent 42%)
          `,
        }}
      />
      <GridOverlay />

      <span
        style={{
          position: "absolute",
          left: 44,
          top: 30,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 20,
          fontWeight: 700,
          letterSpacing: "0.16em",
          color: TOKENS.colors.textMuted,
        }}
      >
        AI EVALS EXPLAINED
      </span>

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 22,
          paddingBottom: 10,
        }}
      >
        <CrackedCheckIcon size={200} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 104,
            lineHeight: 0.98,
            letterSpacing: "-0.035em",
            whiteSpace: "nowrap",
          }}
        >
          <div>
            <span style={{ color: TOKENS.colors.accentEmerald }}>GREEN</span>{" "}
            <span style={{ color: TOKENS.colors.textPrimary }}>BENCHMARK.</span>
          </div>
          <div style={{ color: TOKENS.colors.accentRose }}>BROKEN PRODUCT.</div>
        </div>

        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.14em",
            padding: "10px 26px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            color: TONE_STYLES.cyan.main,
          }}
        >
          WHY YOU NEED EVALS
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * A/B/C variants for YouTube Test & Compare. Keep string-literal `id`/`slug`
 * entries in this array literal so `scripts/render-thumbnails.mjs` can discover them.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
