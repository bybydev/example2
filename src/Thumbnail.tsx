import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const GRID_BG: React.CSSProperties = {
  position: "absolute",
  inset: 0,
  backgroundImage: "radial-gradient(rgba(148, 163, 184, 0.16) 1.5px, transparent 1.5px)",
  backgroundSize: "34px 34px",
  opacity: 0.55,
  pointerEvents: "none",
};

const BASE_FILL: React.CSSProperties = {
  backgroundColor: TOKENS.colors.background,
  backgroundImage: TOKENS.colors.backgroundGradient,
  color: TOKENS.colors.textPrimary,
  fontFamily: TOKENS.fonts.display,
  overflow: "hidden",
};

const eyebrowStyle = (tone: "cyan" | "amber" | "rose"): React.CSSProperties => {
  const map = {
    cyan: {
      color: TOKENS.colors.accent,
      bg: "rgba(56, 189, 248, 0.12)",
      border: "rgba(56, 189, 248, 0.55)",
    },
    amber: {
      color: TOKENS.colors.accentWarm,
      bg: "rgba(245, 158, 11, 0.12)",
      border: "rgba(245, 158, 11, 0.55)",
    },
    rose: {
      color: TOKENS.colors.accentRose,
      bg: "rgba(251, 113, 133, 0.12)",
      border: "rgba(251, 113, 133, 0.55)",
    },
  }[tone];
  return {
    display: "inline-flex",
    alignItems: "center",
    fontFamily: TOKENS.fonts.mono,
    fontSize: 20,
    fontWeight: 800,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: map.color,
    backgroundColor: map.bg,
    border: `1.5px solid ${map.border}`,
    padding: "8px 20px",
    borderRadius: 999,
    whiteSpace: "nowrap",
  };
};

/* ============================================================
 * Primary Thumbnail — signature left title keywords + right
 * bespoke step-chain illustration.
 * ============================================================ */
export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={BASE_FILL}>
      <div style={GRID_BG} />
      {/* Ambient glows */}
      <div
        style={{
          position: "absolute",
          left: -180,
          top: -140,
          width: 620,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251, 113, 133, 0.18), transparent 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 760,
          top: 20,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.16), transparent 68%)",
        }}
      />

      {/* Left column — giant title keywords */}
      <div style={{ position: "absolute", left: 58, top: 86, width: 620 }}>
        <div style={eyebrowStyle("cyan")}>Prompting → RL → Limits</div>
        <div
          style={{
            marginTop: 28,
            fontWeight: 800,
            fontSize: 122,
            lineHeight: 0.9,
            letterSpacing: "-0.045em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          CHAIN OF
        </div>
        <div
          style={{
            fontWeight: 800,
            fontSize: 122,
            lineHeight: 0.9,
            letterSpacing: "-0.045em",
            color: TOKENS.colors.accentRose,
            textShadow: "0 0 34px rgba(251, 113, 133, 0.35)",
          }}
        >
          THOUGHT
        </div>
        <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 18 }}>
          <span
            style={{
              fontWeight: 700,
              fontSize: 78,
              lineHeight: 1,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            EXPLAINED
          </span>
          <span
            style={{
              display: "inline-block",
              width: 86,
              height: 10,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: "0 0 18px rgba(56, 189, 248, 0.55)",
            }}
          />
        </div>
        <div
          style={{
            marginTop: 24,
            maxWidth: 560,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 600,
            lineHeight: 1.45,
            color: TOKENS.colors.textSecondary,
          }}
        >
          the prompt trick, the reasoning models, and the fine print
        </div>
      </div>

      {/* Right column — bespoke step-chain illustration */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        {/* prompt → step 1 dotted feed */}
        <line
          x1={766}
          y1={192}
          x2={766}
          y2={402}
          stroke="rgba(56, 189, 248, 0.5)"
          strokeWidth={3}
          strokeDasharray="7 11"
          strokeLinecap="round"
        />
        {/* step 1 → step 2 */}
        <path
          d="M 834 442 L 852 392"
          stroke={TOKENS.colors.accent}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <polygon points="857,378 843,393 858,399" fill={TOKENS.colors.accent} />
        {/* step 2 → step 3 */}
        <path
          d="M 992 348 L 1010 298"
          stroke={TOKENS.colors.accent}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <polygon points="1015,284 1001,299 1016,305" fill={TOKENS.colors.accent} />
        {/* step 3 → answer */}
        <path
          d="M 1092 214 C 1092 204, 1108 198, 1120 195"
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={5}
          strokeLinecap="round"
        />
        <polygon points="1132,191 1112,188 1117,204" fill={TOKENS.colors.accentEmerald} />
      </svg>

      {/* Prompt chip */}
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 124,
          width: 318,
          height: 66,
          borderRadius: 16,
          backgroundColor: "rgba(56, 189, 248, 0.12)",
          border: "1.5px solid rgba(56, 189, 248, 0.6)",
          boxShadow: "0 0 26px rgba(56, 189, 248, 0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 700,
            color: TOKENS.colors.accent,
            whiteSpace: "nowrap",
          }}
        >
          let&apos;s think step by step
        </span>
        <span
          style={{
            display: "inline-block",
            width: 3,
            height: 26,
            backgroundColor: TOKENS.colors.accent,
          }}
        />
      </div>

      {/* Step blocks */}
      {[
        { n: "1", left: 700, top: 408 },
        { n: "2", left: 858, top: 314 },
        { n: "3", left: 1016, top: 220 },
      ].map((step) => (
        <div
          key={step.n}
          style={{
            position: "absolute",
            left: step.left,
            top: step.top,
            width: 132,
            height: 104,
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surface,
            border: "1.5px solid rgba(56, 189, 248, 0.5)",
            boxShadow: "0 14px 30px rgba(0, 0, 0, 0.32)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 54,
              fontWeight: 800,
              lineHeight: 1,
              color: TOKENS.colors.accent,
            }}
          >
            {step.n}
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: TOKENS.colors.textMuted,
            }}
          >
            step
          </span>
        </div>
      ))}

      {/* Answer tile */}
      <div
        style={{
          position: "absolute",
          left: 1040,
          top: 76,
          width: 176,
          height: 112,
          borderRadius: 26,
          backgroundColor: "rgba(52, 211, 153, 0.16)",
          border: "2.5px solid rgba(52, 211, 153, 0.8)",
          boxShadow: "0 0 36px rgba(52, 211, 153, 0.3)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 10,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 62,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.04em",
            color: TOKENS.colors.accentEmerald,
          }}
        >
          42
        </span>
        <span style={{ fontSize: 34, color: TOKENS.colors.accentEmerald }}>✓</span>
      </div>

      {/* Handwritten caveat (kept above the bottom-right badge zone) */}
      <div
        style={{
          position: "absolute",
          left: 700,
          top: 546,
          fontFamily: TOKENS.fonts.handwritten,
          fontSize: 46,
          fontWeight: 700,
          lineHeight: 1.15,
          whiteSpace: "nowrap",
          color: TOKENS.colors.accentRose,
          transform: "rotate(-2deg)",
          transformOrigin: "left center",
        }}
      >
        …not always the real reason
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
 * Variant B — dramatic benchmark stat clash (centered hero).
 * ============================================================ */
export const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill style={BASE_FILL}>
      <div style={GRID_BG} />
      <div
        style={{
          position: "absolute",
          left: 420,
          top: -140,
          width: 760,
          height: 620,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(52, 211, 153, 0.18), transparent 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -120,
          top: 160,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(245, 158, 11, 0.16), transparent 68%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 54,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={eyebrowStyle("amber")}>GSM8K · no new model weights</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 128,
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          gap: 26,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 138,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.05em",
            color: TOKENS.colors.accentWarm,
            textShadow: "0 0 28px rgba(245, 158, 11, 0.28)",
          }}
        >
          10.4%
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 92,
            fontWeight: 800,
            lineHeight: 1,
            color: TOKENS.colors.textMuted,
          }}
        >
          →
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 180,
            fontWeight: 800,
            lineHeight: 1,
            letterSpacing: "-0.055em",
            color: TOKENS.colors.accentEmerald,
            textShadow: "0 0 42px rgba(52, 211, 153, 0.42)",
          }}
        >
          40.7%
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 330,
          textAlign: "center",
          fontWeight: 800,
          fontSize: 108,
          lineHeight: 0.98,
          letterSpacing: "-0.04em",
        }}
      >
        <div style={{ color: TOKENS.colors.textPrimary }}>ONE LINE.</div>
        <div
          style={{
            color: TOKENS.colors.accentRose,
            textShadow: "0 0 30px rgba(251, 113, 133, 0.32)",
          }}
        >
          BIG JUMP.
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 556,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            height: 62,
            padding: "0 28px",
            borderRadius: 16,
            backgroundColor: "rgba(56, 189, 248, 0.12)",
            border: "1.5px solid rgba(56, 189, 248, 0.6)",
            boxShadow: "0 0 26px rgba(56, 189, 248, 0.16)",
            display: "flex",
            alignItems: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 24,
            fontWeight: 700,
            color: TOKENS.colors.accent,
            whiteSpace: "nowrap",
          }}
        >
          &ldquo;let&apos;s think step by step.&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================
 * Variant C — editorial "fine print" hook with chain strip and
 * a rose bypass arrow.
 * ============================================================ */
export const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill style={BASE_FILL}>
      <div style={GRID_BG} />
      <div
        style={{
          position: "absolute",
          left: -160,
          top: -180,
          width: 640,
          height: 640,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(251, 113, 133, 0.18), transparent 68%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 640,
          top: 300,
          width: 700,
          height: 520,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.14), transparent 68%)",
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 50,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div style={eyebrowStyle("rose")}>Chain of thought · the fine print</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 108,
          textAlign: "center",
          fontWeight: 800,
          fontSize: 116,
          lineHeight: 0.95,
          letterSpacing: "-0.045em",
        }}
      >
        <div style={{ color: TOKENS.colors.textPrimary }}>CLEAN STEPS.</div>
        <div
          style={{
            color: TOKENS.colors.accentRose,
            textShadow: "0 0 32px rgba(251, 113, 133, 0.32)",
          }}
        >
          HIDDEN REASON.
        </div>
      </div>

      {/* Chain strip */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 420,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            height: 62,
            padding: "0 24px",
            borderRadius: 16,
            backgroundColor: "rgba(56, 189, 248, 0.1)",
            border: "1.5px solid rgba(56, 189, 248, 0.45)",
            display: "flex",
            alignItems: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 700,
            color: TOKENS.colors.textSecondary,
          }}
        >
          prompt
        </div>
        {["1", "2", "3"].map((n) => (
          <React.Fragment key={n}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 32,
                fontWeight: 800,
                color: TOKENS.colors.textMuted,
              }}
            >
              →
            </span>
            <div
              style={{
                width: 76,
                height: 62,
                borderRadius: 16,
                backgroundColor: "rgba(56, 189, 248, 0.1)",
                border: "1.5px solid rgba(56, 189, 248, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 32,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              {n}
            </div>
          </React.Fragment>
        ))}
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 32,
            fontWeight: 800,
            color: TOKENS.colors.textMuted,
          }}
        >
          →
        </span>
        <div
          style={{
            height: 76,
            padding: "0 26px",
            borderRadius: 20,
            backgroundColor: "rgba(52, 211, 153, 0.16)",
            border: "2px solid rgba(52, 211, 153, 0.8)",
            boxShadow: "0 0 30px rgba(52, 211, 153, 0.26)",
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 38,
            fontWeight: 800,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          42 <span style={{ fontSize: 26 }}>✓</span>
        </div>
      </div>

      {/* Rose bypass arrow skipping the written steps */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <path
          d="M 316 494 C 316 566, 420 580, 560 580 L 744 580 C 884 580, 962 566, 962 508"
          fill="none"
          stroke={TOKENS.colors.accentRose}
          strokeWidth={5}
          strokeDasharray="12 12"
          strokeLinecap="round"
        />
        <polygon points="962,490 950,512 974,512" fill={TOKENS.colors.accentRose} />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 552,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            backgroundColor: TOKENS.colors.background,
            border: "1.5px dashed rgba(251, 113, 133, 0.7)",
            borderRadius: 999,
            padding: "6px 20px",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            color: TOKENS.colors.accentRose,
            whiteSpace: "nowrap",
          }}
        >
          the real reason?
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
