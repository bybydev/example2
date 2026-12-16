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

const Backdrop: React.FC<{
  accent?: "rose" | "amber" | "cyan" | "emerald";
  children: React.ReactNode;
}> = ({ accent = "rose", children }) => {
  const glow =
    accent === "rose"
      ? "rgba(251, 113, 133, 0.2)"
      : accent === "amber"
        ? "rgba(245, 158, 11, 0.2)"
        : accent === "emerald"
          ? "rgba(52, 211, 153, 0.18)"
          : "rgba(56, 189, 248, 0.2)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        backgroundImage: `
          radial-gradient(720px 540px at 84% 24%, ${glow}, transparent 70%),
          radial-gradient(560px 460px at 6% 96%, rgba(56, 189, 248, 0.12), transparent 72%),
          linear-gradient(rgba(255, 255, 255, 0.035) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.035) 1px, transparent 1px),
          ${TOKENS.colors.backgroundGradient}
        `,
        backgroundSize: "100% 100%, 100% 100%, 64px 64px, 64px 64px, 100% 100%",
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

const Eyebrow: React.FC<{ label: string; tone: "rose" | "amber" | "cyan" | "emerald" }> = ({
  label,
  tone,
}) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 16px",
        borderRadius: 999,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
      }}
    >
      <span style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: t.main }} />
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.16em",
          color: t.main,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Primary — signature left title keywords + right bespoke illustration */
/* ------------------------------------------------------------------ */

const CitationCard: React.FC = () => {
  return (
    <div
      style={{
        position: "absolute",
        left: 688,
        top: 92,
        width: 446,
        height: 332,
        transform: "rotate(-3deg)",
        backgroundColor: "#F4ECDD",
        borderRadius: 14,
        padding: "24px 26px",
        boxShadow: "0 38px 78px rgba(0, 0, 0, 0.55)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            padding: "5px 10px",
            borderRadius: 6,
            backgroundColor: "rgba(190, 18, 60, 0.1)",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: "#BE123C",
          }}
        >
          CASE LAW
        </span>
        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: "#6B7280" }}>
          No. 23-1147
        </span>
      </div>

      <div
        style={{
          marginTop: 14,
          fontFamily: TOKENS.fonts.display,
          fontSize: 27,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          lineHeight: 1.05,
          color: "#1F2937",
        }}
      >
        Halden v. Merrick Systems
      </div>
      <div
        style={{
          marginTop: 6,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          color: "#6B7280",
        }}
      >
        412 F.3d 88 (11th Cir. 2019)
      </div>

      <div style={{ marginTop: 14, borderTop: "1px dashed rgba(31, 41, 55, 0.3)" }} />

      <div
        style={{
          marginTop: 12,
          fontSize: 15,
          lineHeight: 1.4,
          color: "#374151",
        }}
      >
        The court held that automated systems owe a duty of care when their outputs are relied upon
        in professional settings.
      </div>
      <div style={{ marginTop: 10, fontSize: 12, color: "#6B7280" }}>
        Judge M. Ellison · Decided March 14, 2019
      </div>

      <div
        style={{
          position: "absolute",
          right: 20,
          bottom: 22,
          padding: "6px 14px",
          border: "4px double #BE123C",
          borderRadius: 8,
          transform: "rotate(-8deg)",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 27,
          fontWeight: 900,
          letterSpacing: "0.12em",
          color: "#BE123C",
          backgroundColor: "rgba(190, 18, 60, 0.06)",
        }}
      >
        FABRICATED
      </div>
    </div>
  );
};

const ConfidenceRing: React.FC = () => {
  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  return (
    <>
      <div style={{ position: "absolute", left: 694, top: 468, width: 150, height: 150 }}>
        <svg width={150} height={150} viewBox="0 0 120 120">
          <circle
            cx={60}
            cy={60}
            r={radius}
            fill="none"
            stroke="rgba(255, 255, 255, 0.12)"
            strokeWidth={9}
          />
          <circle
            cx={60}
            cy={60}
            r={radius}
            fill="none"
            stroke={TOKENS.colors.accentRose}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray={`${circumference * 0.99} ${circumference}`}
            transform="rotate(-90 60 60)"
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
            gap: 2,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 36,
              fontWeight: 900,
              letterSpacing: "-0.04em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            99%
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TOKENS.colors.textMuted,
            }}
          >
            CONFIDENCE
          </span>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 878,
          top: 500,
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "12px 18px",
          borderRadius: 12,
          backgroundColor: TONE_STYLES.rose.bg,
          border: `1.5px solid ${TONE_STYLES.rose.border}`,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: TOKENS.colors.accentRose,
          }}
        >
          FACT CHECK
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 26,
            fontWeight: 900,
            color: TOKENS.colors.textPrimary,
          }}
        >
          0
        </span>
      </div>
    </>
  );
};

export const Thumbnail: React.FC = () => {
  return (
    <Backdrop accent="rose">
      {/* Left: title keywords */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 0,
          width: 600,
          height: 720,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 26,
        }}
      >
        <div style={{ alignSelf: "flex-start" }}>
          <Eyebrow label="HALLUCINATION" tone="rose" />
        </div>

        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 74,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "-0.035em",
            textTransform: "uppercase",
            color: TOKENS.colors.textPrimary,
          }}
        >
          <div>Why AI</div>
          <div>makes things</div>
          <div style={{ color: TOKENS.colors.accentRose }}>up</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{ width: 54, height: 4, borderRadius: 2, backgroundColor: TOKENS.colors.accentRose }}
          />
          <span style={{ fontSize: 23, color: TOKENS.colors.textSecondary }}>
            confident answers, zero fact-check
          </span>
        </div>
      </div>

      {/* Right: bespoke illustration */}
      <CitationCard />
      <ConfidenceRing />
    </Backdrop>
  );
};

/* ------------------------------------------------------------------ */
/* Variant B — centered hook: the graded guessing game                 */
/* ------------------------------------------------------------------ */

export const ThumbnailB: React.FC = () => {
  return (
    <Backdrop accent="amber">
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 54,
          width: 1280,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
        }}
      >
        <Eyebrow label="THE GRADING GAME" tone="amber" />
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 94,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            textAlign: "center",
            color: TOKENS.colors.textPrimary,
          }}
        >
          <div>Why AI can&apos;t</div>
          <div>
            stop <span style={{ color: TOKENS.colors.accentRose }}>guessing</span>
          </div>
        </div>
        <div style={{ fontSize: 24, color: TOKENS.colors.textSecondary }}>
          saying &quot;I don&apos;t know&quot; scores zero
        </div>
      </div>

      {/* Two graded answers + coin */}
      <div
        style={{
          position: "absolute",
          left: 160,
          top: 388,
          width: 430,
          height: 202,
          padding: "22px 24px",
          borderRadius: 18,
          backgroundColor: TOKENS.colors.surface,
          border: `1.5px solid ${TOKENS.colors.border}`,
          boxShadow: "0 24px 52px rgba(0, 0, 0, 0.4)",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: TOKENS.colors.textMuted,
          }}
        >
          HONEST
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: TOKENS.fonts.display,
            fontSize: 32,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
          }}
        >
          &quot;I don&apos;t know&quot;
        </div>
        <div
          style={{
            marginTop: 12,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(255,255,255,0.05)",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 800,
            color: TOKENS.colors.textMuted,
          }}
        >
          0 points
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 690,
          top: 388,
          width: 430,
          height: 202,
          padding: "22px 24px",
          borderRadius: 18,
          backgroundImage:
            "linear-gradient(150deg, rgba(251,113,133,0.16), rgba(251,113,133,0.05))",
          border: `2px solid ${TOKENS.colors.accentRose}`,
          boxShadow: `0 0 42px ${TOKENS.colors.accentRoseGlow}, 0 24px 52px rgba(0, 0, 0, 0.4)`,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: TOKENS.colors.accentRose,
          }}
        >
          CONFIDENT
        </div>
        <div
          style={{
            marginTop: 10,
            fontFamily: TOKENS.fonts.display,
            fontSize: 32,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
          }}
        >
          one confident guess
        </div>
        <div
          style={{
            marginTop: 12,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 12px",
            borderRadius: 8,
            backgroundColor: "rgba(251, 113, 133, 0.14)",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 800,
            color: TOKENS.colors.accentRose,
          }}
        >
          0 or 1 point
        </div>
      </div>

      {/* Coin straddling the gap */}
      <div
        style={{
          position: "absolute",
          left: 592,
          top: 430,
          width: 96,
          height: 96,
          borderRadius: 48,
          backgroundColor: TONE_STYLES.amber.bg,
          border: `3px solid ${TOKENS.colors.accentWarm}`,
          boxShadow: `0 0 34px ${TONE_STYLES.amber.glow}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 44,
          fontWeight: 900,
          color: TOKENS.colors.accentWarm,
        }}
      >
        ?
      </div>

      <div
        style={{
          position: "absolute",
          left: 592,
          top: 538,
          width: 96,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 11,
          fontWeight: 800,
          letterSpacing: "0.12em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        GUESS
      </div>
    </Backdrop>
  );
};

/* ------------------------------------------------------------------ */
/* Variant C — editorial headline + verified-stat band                 */
/* ------------------------------------------------------------------ */

const STATS = [
  { value: "17–33%", label: "LEGAL RAG", tone: TOKENS.colors.accentRose },
  { value: "−65%", label: "ONE ODD CLAUSE", tone: TOKENS.colors.accentWarm },
  { value: "1.8–24.2%", label: "SUMMARIES", tone: TOKENS.colors.accent },
];

export const ThumbnailC: React.FC = () => {
  return (
    <Backdrop accent="cyan">
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 62,
          width: 1152,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <div style={{ alignSelf: "flex-start" }}>
          <Eyebrow label="THE EVIDENCE" tone="cyan" />
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 86,
            fontWeight: 700,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
            color: TOKENS.colors.textPrimary,
          }}
        >
          <div>AI hallucination,</div>
          <div style={{ color: TOKENS.colors.accentRose }}>explained</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 64, top: 360, display: "flex", gap: 32 }}>
        {STATS.map((stat) => (
          <div
            key={stat.label}
            style={{
              width: 368,
              height: 202,
              padding: "22px 24px",
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.border}`,
              boxShadow: "0 24px 52px rgba(0, 0, 0, 0.4)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 48,
                fontWeight: 900,
                letterSpacing: "-0.04em",
                lineHeight: 1,
                color: stat.tone,
              }}
            >
              {stat.value}
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <div
        style={{
          position: "absolute",
          left: 64,
          bottom: 46,
          fontFamily: TOKENS.fonts.display,
          fontSize: 30,
          fontWeight: 600,
          color: TOKENS.colors.textSecondary,
        }}
      >
        It&apos;s the bill for optimizing for plausibility.
      </div>
    </Backdrop>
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
