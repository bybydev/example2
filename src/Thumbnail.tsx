import React from "react";
import { Check, X } from "lucide-react";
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

const GRID_LAYERS =
  "linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)";

const backdropStyle = (glowA: string, glowB: string): React.CSSProperties => ({
  backgroundColor: TOKENS.colors.background,
  backgroundImage: `radial-gradient(circle at 78% 26%, ${glowA}, transparent 46%), radial-gradient(circle at 10% 90%, ${glowB}, transparent 44%), ${GRID_LAYERS}, ${TOKENS.colors.backgroundGradient}`,
  backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px, 100% 100%",
  color: TOKENS.colors.textPrimary,
  fontFamily: TOKENS.fonts.sans,
  overflow: "hidden",
});

/* ------------------------------------------------------------------ */
/* Primary — signature 2-column split: title keywords + mask diagram   */
/* ------------------------------------------------------------------ */

const MASK_ROWS: { token: string; value: string; valid: boolean; bar: number }[] = [
  { token: '"name"', value: "0.42", valid: true, bar: 0.86 },
  { token: "confidence", value: "0.00", valid: false, bar: 0 },
  { token: '"price"', value: "0.31", valid: true, bar: 0.64 },
  { token: "```json", value: "0.00", valid: false, bar: 0 },
  { token: '"tags"', value: "0.18", valid: true, bar: 0.38 },
  { token: ",", value: "0.00", valid: false, bar: 0 },
];

export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={backdropStyle("rgba(56, 189, 248, 0.22)", "rgba(251, 113, 133, 0.15)")}>
      {/* Left column: giant title keywords */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 0,
          height: 720,
          width: 600,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: "50%",
              backgroundColor: TOKENS.colors.accent,
              boxShadow: `0 0 14px ${TONE_STYLES.cyan.glow}`,
            }}
          />
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accent,
            }}
          >
            LLM ENGINEERING
          </span>
        </div>

        <div
          style={{
            marginTop: 24,
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 94,
            lineHeight: 0.95,
            letterSpacing: "-0.045em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          STRUCTURED
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 122,
            lineHeight: 0.95,
            letterSpacing: "-0.05em",
            color: TOKENS.colors.accentRose,
          }}
        >
          OUTPUTS
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 94,
            lineHeight: 0.98,
            letterSpacing: "-0.045em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          EXPLAINED
        </div>

        <div
          style={{
            marginTop: 20,
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 48,
            fontWeight: 700,
            color: TOKENS.colors.accentWarm,
            transform: "rotate(-2.5deg)",
            transformOrigin: "left center",
            whiteSpace: "nowrap",
          }}
        >
          not a prompt — a token mask
        </div>

        <div
          style={{
            marginTop: 18,
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: TOKENS.colors.accent }}>schema</span>
          <span style={{ color: TOKENS.colors.textMuted }}>→</span>
          <span style={{ color: TOKENS.colors.accent }}>grammar</span>
          <span style={{ color: TOKENS.colors.textMuted }}>→</span>
          <span style={{ color: TOKENS.colors.accentEmerald }}>mask</span>
        </div>
      </div>

      {/* Right column: token mask panel */}
      <div
        style={{
          position: "absolute",
          left: 770,
          top: 78,
          width: 462,
          height: 344,
          boxSizing: "border-box",
          borderRadius: 30,
          backgroundColor: TOKENS.colors.surface,
          border: `2px solid ${TOKENS.colors.borderStrong}`,
          boxShadow: `0 0 70px ${TONE_STYLES.cyan.glow}, 0 24px 50px rgba(0, 0, 0, 0.45)`,
          padding: "20px 22px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 118,
            height: 92,
            background:
              "linear-gradient(180deg, rgba(56, 189, 248, 0) 0%, rgba(56, 189, 248, 0.16) 50%, rgba(56, 189, 248, 0) 100%)",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 14,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: TOKENS.colors.accent,
            }}
          >
            TOKEN MASK
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TOKENS.colors.textSecondary,
              backgroundColor: "rgba(255, 255, 255, 0.06)",
              border: `1px solid ${TOKENS.colors.border}`,
              borderRadius: 999,
              padding: "4px 12px",
            }}
          >
            step 7 / 12
          </span>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
            position: "relative",
          }}
        >
          {MASK_ROWS.map((row) => {
            const tone = row.valid ? TONE_STYLES.cyan : TONE_STYLES.rose;
            return (
              <div
                key={row.token}
                style={{
                  height: 76,
                  boxSizing: "border-box",
                  borderRadius: 16,
                  padding: "9px 12px",
                  backgroundColor: tone.bg,
                  border: `1.5px solid ${tone.border}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      color: row.valid ? TOKENS.colors.textPrimary : TONE_STYLES.rose.main,
                      textDecoration: row.valid ? "none" : "line-through",
                      textDecorationThickness: "2px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.token}
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: row.valid ? TOKENS.colors.accent : TONE_STYLES.rose.main,
                    }}
                  >
                    {row.value}
                  </span>
                </div>
                <div
                  style={{
                    height: 8,
                    borderRadius: 999,
                    backgroundColor: "rgba(255, 255, 255, 0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${Math.round(row.bar * 100)}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accent,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right column: schema-valid output card (kept left of the duration badge zone) */}
      <div
        style={{
          position: "absolute",
          left: 656,
          top: 402,
          width: 352,
          height: 172,
          boxSizing: "border-box",
          borderRadius: 22,
          backgroundColor: TOKENS.colors.surfaceElevated,
          border: `2px solid ${TONE_STYLES.emerald.main}`,
          boxShadow: `0 0 44px ${TONE_STYLES.emerald.glow}, 0 18px 36px rgba(0, 0, 0, 0.45)`,
          padding: "14px 16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TOKENS.colors.textSecondary,
            }}
          >
            response.json
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              color: TOKENS.colors.accentEmerald,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              borderRadius: 999,
              padding: "3px 10px",
            }}
          >
            <Check size={14} strokeWidth={3.4} color={TOKENS.colors.accentEmerald} />
            SCHEMA ✓
          </span>
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            lineHeight: 1.42,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
            whiteSpace: "pre",
          }}
        >
          <div>{"{"}</div>
          <div>{'  "name": "Ada",'}</div>
          <div>{'  "price": 49.99'}</div>
          <div>{"}"}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Variant B — editorial comparison: parseable is not correct          */
/* ------------------------------------------------------------------ */

const JSON_DEFECTS: { code: string; tag: string; strike?: boolean }[] = [
  { code: '"cost": 49,', tag: "renamed key" },
  { code: '"in_stock": "yes"', tag: "wrong type" },
  { code: '"currency"', tag: "missing field", strike: true },
];

export const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill style={backdropStyle("rgba(245, 158, 11, 0.20)", "rgba(251, 113, 133, 0.17)")}>
      {/* Left editorial column */}
      <div style={{ position: "absolute", left: 64, top: 66, width: 660 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `2px solid ${TONE_STYLES.amber.border}`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accentWarm,
            }}
          >
            THE SCHEMA GAP
          </span>
        </div>

        <div
          style={{
            marginTop: 24,
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 104,
            lineHeight: 0.95,
            letterSpacing: "-0.05em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          PARSEABLE
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 104,
            lineHeight: 1.02,
            letterSpacing: "-0.05em",
            color: TOKENS.colors.accentRose,
          }}
        >
          ≠ CORRECT
        </div>

        <div
          style={{
            marginTop: 20,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 23,
            fontWeight: 700,
            lineHeight: 1.4,
            color: TOKENS.colors.textSecondary,
          }}
        >
          JSON mode guarantees valid JSON.
          <br />
          Not your schema.
        </div>
      </div>

      {/* Left stamps: syntax passes, contract fails */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 464,
          display: "flex",
          alignItems: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            height: 94,
            padding: "0 24px",
            borderRadius: 22,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `2.5px solid ${TONE_STYLES.emerald.main}`,
            boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 34,
            fontWeight: 800,
            color: TONE_STYLES.emerald.main,
            whiteSpace: "nowrap",
          }}
        >
          <Check size={34} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
          SYNTAX ✓
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            height: 94,
            padding: "0 24px",
            borderRadius: 22,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `2.5px solid ${TONE_STYLES.rose.main}`,
            boxShadow: `0 0 34px ${TONE_STYLES.rose.glow}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 34,
            fontWeight: 800,
            color: TONE_STYLES.rose.main,
            whiteSpace: "nowrap",
          }}
        >
          <X size={34} strokeWidth={3.2} color={TONE_STYLES.rose.main} />
          CONTRACT ✗
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 66,
          top: 582,
          fontFamily: TOKENS.fonts.handwritten,
          fontSize: 42,
          fontWeight: 700,
          color: TOKENS.colors.accentWarm,
          transform: "rotate(-1.5deg)",
          transformOrigin: "left center",
          whiteSpace: "nowrap",
        }}
      >
        your parser accepts it. your database rejects it.
      </div>

      {/* Right: schema-valid-looking JSON with three contract defects */}
      <div
        style={{
          position: "absolute",
          left: 740,
          top: 92,
          width: 476,
          height: 430,
          boxSizing: "border-box",
          borderRadius: 28,
          backgroundColor: TOKENS.colors.surface,
          border: `2px solid ${TOKENS.colors.borderStrong}`,
          boxShadow: `0 0 70px rgba(251, 113, 133, 0.2), 0 24px 50px rgba(0, 0, 0, 0.45)`,
          padding: "22px 24px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 700,
              color: TOKENS.colors.textSecondary,
            }}
          >
            response.json
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              color: TOKENS.colors.accentEmerald,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              borderRadius: 999,
              padding: "4px 12px",
            }}
          >
            <Check size={16} strokeWidth={3.4} color={TOKENS.colors.accentEmerald} />
            JSON.parse ✓
          </span>
        </div>

        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 28,
            fontWeight: 700,
            color: TOKENS.colors.textSecondary,
            marginBottom: 10,
          }}
        >
          {"{"}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {JSON_DEFECTS.map((row) => (
            <div
              key={row.code}
              style={{
                height: 72,
                boxSizing: "border-box",
                borderRadius: 16,
                padding: "0 16px",
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1.5px solid ${TONE_STYLES.rose.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 10,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 23,
                  fontWeight: 800,
                  color: row.strike ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                  textDecoration: row.strike ? "line-through" : "none",
                  textDecorationThickness: "2.5px",
                  whiteSpace: "nowrap",
                }}
              >
                {row.code}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: TONE_STYLES.rose.main,
                  backgroundColor: "rgba(251, 113, 133, 0.14)",
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  borderRadius: 999,
                  padding: "5px 12px",
                  whiteSpace: "nowrap",
                }}
              >
                {row.tag}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 28,
            fontWeight: 700,
            color: TOKENS.colors.textSecondary,
            lineHeight: 1,
          }}
        >
          {"}"}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ */
/* Variant C — stat clash: strict formats hurt reasoning               */
/* ------------------------------------------------------------------ */

export const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill style={backdropStyle("rgba(251, 113, 133, 0.20)", "rgba(52, 211, 153, 0.15)")}>
      {/* Headline */}
      <div style={{ position: "absolute", left: 64, top: 62, width: 900 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `2px solid ${TONE_STYLES.amber.border}`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accentWarm,
            }}
          >
            THE REASONING COST
          </span>
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 94,
            lineHeight: 0.95,
            letterSpacing: "-0.045em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          STRICT FORMATS
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            fontSize: 94,
            lineHeight: 1.0,
            letterSpacing: "-0.045em",
            color: TOKENS.colors.accentRose,
          }}
        >
          HURT REASONING
        </div>
      </div>

      {/* Stat hero */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 358,
          display: "flex",
          alignItems: "flex-end",
          gap: 24,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 148,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.05em",
              color: TOKENS.colors.accentEmerald,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            86.5
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: TOKENS.colors.accentEmerald,
            }}
          >
            PLAIN TEXT
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 20,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            GSM8K accuracy
          </div>
        </div>

        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 84,
            fontWeight: 800,
            color: TOKENS.colors.textMuted,
            lineHeight: 1,
            paddingBottom: 90,
          }}
        >
          →
        </div>

        <div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 148,
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.05em",
              color: TOKENS.colors.accentRose,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            23.4
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: TOKENS.colors.accentRose,
            }}
          >
            WITH SCHEMA
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 20,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            Claude 3 Haiku
          </div>
        </div>
      </div>

      {/* Source tag */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 606,
          display: "inline-flex",
          alignItems: "center",
          height: 44,
          padding: "0 18px",
          borderRadius: 999,
          backgroundColor: TONE_STYLES.amber.bg,
          border: `1.5px solid ${TONE_STYLES.amber.border}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 19,
          fontWeight: 800,
          color: TOKENS.colors.accentWarm,
          whiteSpace: "nowrap",
        }}
      >
        Let Me Speak Freely? · 2024
      </div>

      {/* Right: plain text vs schema bar pair (above the duration badge zone) */}
      <div
        style={{
          position: "absolute",
          left: 960,
          top: 98,
          width: 252,
          height: 430,
        }}
      >
        <svg width={252} height={430} viewBox="0 0 252 430" style={{ position: "absolute", left: 0, top: 0 }}>
          <line x1={12} y1={58} x2={240} y2={58} stroke="rgba(255, 255, 255, 0.08)" strokeWidth={2} />
          <line x1={12} y1={158} x2={240} y2={158} stroke="rgba(255, 255, 255, 0.08)" strokeWidth={2} />
          <line x1={12} y1={258} x2={240} y2={258} stroke="rgba(255, 255, 255, 0.08)" strokeWidth={2} />
          <line x1={12} y1={358} x2={240} y2={358} stroke="rgba(255, 255, 255, 0.3)" strokeWidth={2.5} />
          <rect
            x={26}
            y={96}
            width={84}
            height={262}
            rx={14}
            fill={TONE_STYLES.emerald.bg}
            stroke={TONE_STYLES.emerald.main}
            strokeWidth={3}
          />
          <rect
            x={142}
            y={287}
            width={84}
            height={71}
            rx={14}
            fill={TONE_STYLES.rose.bg}
            stroke={TONE_STYLES.rose.main}
            strokeWidth={3}
          />
        </svg>
        <div
          style={{
            position: "absolute",
            left: 18,
            top: 44,
            width: 100,
            textAlign: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 28,
            fontWeight: 800,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          86.5
        </div>
        <div
          style={{
            position: "absolute",
            left: 134,
            top: 235,
            width: 100,
            textAlign: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 28,
            fontWeight: 800,
            color: TOKENS.colors.accentRose,
          }}
        >
          23.4
        </div>
        <div
          style={{
            position: "absolute",
            left: 10,
            top: 374,
            width: 116,
            textAlign: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          text
        </div>
        <div
          style={{
            position: "absolute",
            left: 126,
            top: 374,
            width: 116,
            textAlign: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            color: TOKENS.colors.accentRose,
          }}
        >
          schema
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * A/B/C thumbnail variants for YouTube Test & Compare.
 * Entries are auto-registered as 1280x720 `<Still>`s in `src/Root.tsx` and rendered
 * to `out/thumbnail-*.png` by `scripts/render-thumbnails.mjs`.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
