import React from "react";
import { AbsoluteFill } from "remotion";
import { Braces, Brain, Check, Terminal } from "lucide-react";
import { TOKENS, TONE_STYLES } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const BlueprintBackdrop: React.FC<{ glowA: string; glowB: string }> = ({ glowA, glowB }) => (
  <>
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        backgroundImage: `radial-gradient(circle at 16% 18%, ${glowA}, transparent 42%), radial-gradient(circle at 86% 76%, ${glowB}, transparent 46%), ${TOKENS.colors.backgroundGradient}`,
      }}
    />
    <AbsoluteFill
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        backgroundSize: "44px 44px",
        opacity: 0.55,
      }}
    />
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at center, transparent 48%, rgba(7, 11, 22, 0.58) 100%)",
      }}
    />
  </>
);

/**
 * Primary signature thumbnail — left giant title keywords (white + accentRose pop)
 * paired with a bespoke model → JSON contract → app executor diagram on the right.
 * Duration badge zone (x 1030..1280, y 610..720) stays clear.
 */
export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <BlueprintBackdrop glowA={TOKENS.colors.accentGlow} glowB={TOKENS.colors.accentEmeraldGlow} />

      {/* Left column — giant title keywords */}
      <div
        style={{
          position: "absolute",
          left: 62,
          top: 0,
          width: 590,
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
            padding: "8px 16px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.accent,
            whiteSpace: "nowrap",
          }}
        >
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: `0 0 12px ${TOKENS.colors.accent}`,
            }}
          />
          FUNCTION CALLING · EXPLAINED
        </div>

        <div
          style={{
            marginTop: 20,
            fontFamily: TOKENS.fonts.display,
            fontSize: 118,
            fontWeight: 700,
            lineHeight: 0.88,
            letterSpacing: "-0.045em",
          }}
        >
          <div style={{ color: TOKENS.colors.textPrimary }}>LLM</div>
          <div style={{ color: TOKENS.colors.textPrimary }}>TOOL</div>
          <div
            style={{
              color: TOKENS.colors.accentRose,
              textShadow: `0 0 36px ${TOKENS.colors.accentRoseGlow}`,
            }}
          >
            CALLING
          </div>
        </div>

        <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 14 }}>
          <span
            style={{
              width: 52,
              height: 5,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: `0 0 14px ${TOKENS.colors.accentGlow}`,
            }}
          />
          <span
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 27,
              fontWeight: 600,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            The model asks.{" "}
            <span style={{ color: TOKENS.colors.accentEmerald }}>Your code runs.</span>
          </span>
        </div>
      </div>

      {/* Right column — bespoke contract diagram */}
      <div style={{ position: "absolute", left: 690, top: 60, width: 530, height: 540 }}>
        <svg
          width={530}
          height={540}
          viewBox="0 0 530 540"
          style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
        >
          {/* Return lane: app result travels back to the model */}
          <path
            d="M 240 438 L 44 438 Q 24 438 24 418 L 24 88 Q 24 68 44 68 L 54 68"
            fill="none"
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={4}
            strokeLinecap="round"
            strokeDasharray="10 8"
          />
          <polygon points="62,68 48,59 48,77" fill={TOKENS.colors.accentEmerald} />

          {/* Forward: model emits structured call */}
          <line
            x1={185}
            y1={128}
            x2={185}
            y2={148}
            stroke={TOKENS.colors.accent}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <polygon points="185,156 176,142 194,142" fill={TOKENS.colors.accent} />

          {/* Forward: validated call reaches app code */}
          <line
            x1={340}
            y1={312}
            x2={340}
            y2={336}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={4}
            strokeLinecap="round"
          />
          <polygon points="340,344 331,330 349,330" fill={TOKENS.colors.accentWarm} />
        </svg>

        {/* Model node */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 12,
            width: 250,
            height: 112,
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 14px 28px rgba(0,0,0,0.35)`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "0 14px",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Brain size={32} color={TOKENS.colors.accent} strokeWidth={2.2} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: TOKENS.colors.accent,
              }}
            >
              MODEL
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 23,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              emits JSON
            </span>
          </div>
        </div>

        {/* Structured tool-call contract card */}
        <div
          style={{
            position: "absolute",
            left: 76,
            top: 156,
            width: 428,
            height: 152,
            borderRadius: 20,
            background: `linear-gradient(150deg, ${TOKENS.colors.surfaceElevated}, ${TOKENS.colors.surfaceMuted})`,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 32px ${TONE_STYLES.cyan.glow}, 0 16px 32px rgba(0,0,0,0.38)`,
            padding: "14px 18px",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accent,
              }}
            >
              TOOL CALL
            </span>
            <Braces size={22} color={TOKENS.colors.accent} strokeWidth={2.4} />
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 800,
              lineHeight: 1.25,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: TOKENS.colors.accent }}>get_weather</span>
            <span style={{ color: TOKENS.colors.textMuted }}>(</span>
            <span style={{ color: TOKENS.colors.accentWarm }}>&quot;Paris&quot;</span>
            <span style={{ color: TOKENS.colors.textMuted }}>)</span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            typed arguments · validated before it runs
          </div>
        </div>

        {/* App executor node */}
        <div
          style={{
            position: "absolute",
            left: 240,
            top: 344,
            width: 266,
            height: 124,
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.emerald.border}`,
            boxShadow: `0 0 30px ${TONE_STYLES.emerald.glow}, 0 14px 28px rgba(0,0,0,0.35)`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "0 14px",
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Terminal size={32} color={TOKENS.colors.accentEmerald} strokeWidth={2.3} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              YOUR APP
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 23,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              runs it
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              right: -8,
              top: -10,
              width: 36,
              height: 36,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accentEmerald,
              border: `3px solid ${TOKENS.colors.background}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 0 18px ${TOKENS.colors.accentEmeraldGlow}`,
            }}
          >
            <Check size={20} color={TOKENS.colors.background} strokeWidth={3.2} />
          </div>
        </div>

        {/* Result badge riding the return lane */}
        <div
          style={{
            position: "absolute",
            left: 72,
            top: 422,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "5px 11px",
            borderRadius: 999,
            backgroundColor: TOKENS.colors.background,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            boxShadow: `0 0 16px ${TONE_STYLES.emerald.glow}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            color: TOKENS.colors.accentEmerald,
            whiteSpace: "nowrap",
          }}
        >
          <Check size={14} color={TOKENS.colors.accentEmerald} strokeWidth={3} />
          11°C · cloudy
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Variant B — centered editorial hook ("NO HANDS. JUST JSON.") with a horizontal
 * model → structured call → app executor pipeline.
 */
const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <BlueprintBackdrop glowA={TOKENS.colors.accentWarmGlow} glowB={TOKENS.colors.accentRoseGlow} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            marginTop: 36,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 16px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: TOKENS.colors.accent,
          }}
        >
          LLM TOOL CALLING · EXPLAINED
        </div>

        <div
          style={{
            marginTop: 18,
            textAlign: "center",
            fontFamily: TOKENS.fonts.display,
            fontSize: 118,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
          }}
        >
          <div style={{ color: TOKENS.colors.textPrimary }}>NO HANDS.</div>
          <div
            style={{
              color: TOKENS.colors.accentWarm,
              textShadow: `0 0 38px ${TOKENS.colors.accentWarmGlow}`,
            }}
          >
            JUST JSON.
          </div>
        </div>
      </div>

      {/* Pipeline arrows */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <line
          x1={404}
          y1={471}
          x2={442}
          y2={471}
          stroke={TOKENS.colors.accent}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <polygon points="456,471 438,460 438,482" fill={TOKENS.colors.accent} />
        <line
          x1={796}
          y1={471}
          x2={834}
          y2={471}
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <polygon points="848,471 830,460 830,482" fill={TOKENS.colors.accentWarm} />
      </svg>

      {/* Model node */}
      <div
        style={{
          position: "absolute",
          left: 150,
          top: 398,
          width: 250,
          height: 146,
          borderRadius: 24,
          backgroundColor: TOKENS.colors.surface,
          border: `2px solid ${TONE_STYLES.cyan.border}`,
          boxShadow: `0 0 28px ${TONE_STYLES.cyan.glow}, 0 16px 32px rgba(0,0,0,0.38)`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 18px",
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 18,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Brain size={36} color={TOKENS.colors.accent} strokeWidth={2.2} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accent,
            }}
          >
            MODEL
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 28,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            proposes
          </span>
        </div>
      </div>

      {/* Center JSON contract card */}
      <div
        style={{
          position: "absolute",
          left: 456,
          top: 378,
          width: 336,
          height: 186,
          borderRadius: 24,
          background: `linear-gradient(150deg, ${TOKENS.colors.surfaceElevated}, ${TOKENS.colors.surfaceMuted})`,
          border: `2px solid ${TONE_STYLES.amber.border}`,
          boxShadow: `0 0 34px ${TONE_STYLES.amber.glow}, 0 18px 36px rgba(0,0,0,0.42)`,
          padding: "16px 20px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 8,
            bottom: -24,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 116,
            fontWeight: 800,
            color: "rgba(245, 158, 11, 0.08)",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          {"{ }"}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span
            style={{
              padding: "4px 10px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1px solid ${TONE_STYLES.cyan.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.accent,
            }}
          >
            tool_call
          </span>
          <Braces size={24} color={TOKENS.colors.accent} strokeWidth={2.4} />
        </div>
        <div
          style={{
            marginTop: 16,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 24,
            fontWeight: 800,
            lineHeight: 1.25,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ color: TOKENS.colors.accent }}>get_weather</span>
          <span style={{ color: TOKENS.colors.textMuted }}>(</span>
          <span style={{ color: TOKENS.colors.accentWarm }}>&quot;Paris&quot;</span>
          <span style={{ color: TOKENS.colors.textMuted }}>)</span>
        </div>
        <div
          style={{
            marginTop: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 600,
            color: TOKENS.colors.textSecondary,
          }}
        >
          JSON arguments · schema-checked
        </div>
      </div>

      {/* App node */}
      <div
        style={{
          position: "absolute",
          left: 848,
          top: 398,
          width: 276,
          height: 146,
          borderRadius: 24,
          backgroundColor: TOKENS.colors.surface,
          border: `2px solid ${TONE_STYLES.emerald.border}`,
          boxShadow: `0 0 28px ${TONE_STYLES.emerald.glow}, 0 16px 32px rgba(0,0,0,0.38)`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 18px",
        }}
      >
        <div
          style={{
            width: 62,
            height: 62,
            borderRadius: 18,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <Terminal size={36} color={TOKENS.colors.accentEmerald} strokeWidth={2.3} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accentEmerald,
            }}
          >
            YOUR APP
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 28,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            runs it
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            right: -10,
            top: -12,
            width: 42,
            height: 42,
            borderRadius: 999,
            backgroundColor: TOKENS.colors.accentEmerald,
            border: `3px solid ${TOKENS.colors.background}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: `0 0 20px ${TOKENS.colors.accentEmeraldGlow}`,
          }}
        >
          <Check size={24} color={TOKENS.colors.background} strokeWidth={3.2} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

/**
 * Variant C — split-screen question hook ("WHO ACTUALLY RUNS IT?") contrasting the
 * cyan model side against the emerald app side, bridged by a JSON contract badge.
 */
const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      <BlueprintBackdrop glowA={TOKENS.colors.accentGlow} glowB={TOKENS.colors.accentEmeraldGlow} />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 30,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.16em",
          color: TOKENS.colors.accent,
        }}
      >
        LLM TOOL CALLING · EXPLAINED
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 68,
          textAlign: "center",
          fontFamily: TOKENS.fonts.display,
          fontSize: 108,
          fontWeight: 700,
          lineHeight: 0.92,
          letterSpacing: "-0.045em",
        }}
      >
        <div style={{ color: TOKENS.colors.textPrimary }}>WHO ACTUALLY</div>
        <div
          style={{
            color: TOKENS.colors.accentRose,
            textShadow: `0 0 36px ${TOKENS.colors.accentRoseGlow}`,
          }}
        >
          RUNS IT?
        </div>
      </div>

      {/* Left panel — model proposes */}
      <div
        style={{
          position: "absolute",
          left: 76,
          top: 298,
          width: 524,
          height: 274,
          borderRadius: 26,
          background: `linear-gradient(160deg, rgba(56, 189, 248, 0.18), ${TOKENS.colors.surface} 72%)`,
          border: `2px solid ${TONE_STYLES.cyan.border}`,
          boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 18px 36px rgba(0,0,0,0.38)`,
          padding: "22px 26px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Brain size={32} color={TOKENS.colors.accent} strokeWidth={2.2} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 38,
                fontWeight: 700,
                lineHeight: 1,
                color: TOKENS.colors.textPrimary,
              }}
            >
              MODEL
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: TOKENS.colors.accent,
              }}
            >
              PROPOSES
            </span>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              padding: "14px 22px",
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 20px ${TONE_STYLES.cyan.glow}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 23,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: TOKENS.colors.accent }}>get_weather</span>
            <span style={{ color: TOKENS.colors.textMuted }}>(</span>
            <span style={{ color: TOKENS.colors.accentWarm }}>&quot;Paris&quot;</span>
            <span style={{ color: TOKENS.colors.textMuted }}>)</span>
          </div>
          <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
            writes a structured request
          </span>
        </div>
      </div>

      {/* Right panel — app decides */}
      <div
        style={{
          position: "absolute",
          left: 680,
          top: 298,
          width: 524,
          height: 274,
          borderRadius: 26,
          background: `linear-gradient(160deg, rgba(52, 211, 153, 0.18), ${TOKENS.colors.surface} 72%)`,
          border: `2px solid ${TONE_STYLES.emerald.border}`,
          boxShadow: `0 0 30px ${TONE_STYLES.emerald.glow}, 0 18px 36px rgba(0,0,0,0.38)`,
          padding: "22px 26px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 16,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <Terminal size={32} color={TOKENS.colors.accentEmerald} strokeWidth={2.3} />
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 38,
                fontWeight: 700,
                lineHeight: 1,
                color: TOKENS.colors.textPrimary,
              }}
            >
              YOUR APP
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              DECIDES
            </span>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "14px 22px",
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              boxShadow: `0 0 20px ${TONE_STYLES.emerald.glow}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 23,
              fontWeight: 800,
              color: TOKENS.colors.accentEmerald,
              whiteSpace: "nowrap",
            }}
          >
            <Check size={24} color={TOKENS.colors.accentEmerald} strokeWidth={3} />
            validate + execute
          </div>
          <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
            owns the real code and guardrails
          </span>
        </div>
      </div>

      {/* Center JSON contract badge bridging the panels */}
      <div
        style={{
          position: "absolute",
          left: 592,
          top: 388,
          width: 96,
          height: 96,
          borderRadius: 999,
          backgroundColor: TOKENS.colors.background,
          border: `2px solid ${TONE_STYLES.amber.border}`,
          boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}, 0 14px 28px rgba(0,0,0,0.42)`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 1,
        }}
      >
        <Braces size={34} color={TOKENS.colors.accentWarm} strokeWidth={2.6} />
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.accentWarm,
          }}
        >
          JSON
        </span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * A/B/C thumbnail variants for YouTube Test & Compare.
 * Auto-registered as 1280x720 <Still>s in src/Root.tsx and rendered to out/thumbnail-*.png.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
