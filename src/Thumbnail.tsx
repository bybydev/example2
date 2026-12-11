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

const BG: React.FC<{ roseAt?: string }> = ({ roseAt = "82% 16%" }) => (
  <AbsoluteFill
    style={{
      backgroundImage: `
        radial-gradient(circle at 16% 18%, rgba(56, 189, 248, 0.26), transparent 44%),
        radial-gradient(circle at ${roseAt}, rgba(251, 113, 133, 0.30), transparent 46%),
        radial-gradient(circle at 70% 88%, rgba(245, 158, 11, 0.14), transparent 42%),
        linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        ${TOKENS.colors.backgroundGradient}
      `,
      backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
    }}
  />
);

/**
 * Primary thumbnail — signature style: giant title keywords left,
 * bespoke rail-split illustration right. Bottom-right duration badge zone kept clear.
 */
export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.background, overflow: "hidden" }}>
      <BG />
      <AbsoluteFill
        style={{
          padding: "54px 58px 58px 62px",
          display: "grid",
          gridTemplateColumns: "0.94fr 1.06fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        <div>
          <div
            style={{
              display: "inline-flex",
              padding: "8px 18px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `2px solid ${TOKENS.colors.accentRose}`,
              color: TOKENS.colors.accentRose,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.08em",
              marginBottom: 24,
            }}
          >
            13× ERROR CASCADE
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 74,
              fontWeight: 900,
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
              color: TOKENS.colors.textPrimary,
              textShadow: "0 12px 36px rgba(0,0,0,0.55)",
            }}
          >
            WHY LONG
            <br />
            AGENT RUNS
            <br />
            <span style={{ color: TOKENS.colors.accentRose }}>GO OFF</span>
            <br />
            <span style={{ color: TOKENS.colors.accentRose }}>THE RAILS</span>
          </div>
          <div
            style={{
              marginTop: 24,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              color: TOKENS.colors.textSecondary,
            }}
          >
            one bad step → <span style={{ color: TOKENS.colors.accentRose, fontWeight: 800 }}>never recover</span>
          </div>
        </div>

        <div style={{ position: "relative", height: 470 }}>
          <svg width={600} height={470} viewBox="0 0 600 470">
            <text x={18} y={34} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18} letterSpacing={2}>
              TRAVERSE · 2,518 RUNS
            </text>
            <line x1={20} y1={150} x2={580} y2={150} stroke={TOKENS.colors.accentEmerald} strokeWidth={8} strokeLinecap="round" />
            {[70, 170, 270, 370, 470, 560].map((x) => (
              <line key={x} x1={x} y1={132} x2={x} y2={168} stroke={TOKENS.colors.accentEmerald} strokeWidth={4} opacity={0.45} />
            ))}
            <circle cx={120} cy={150} r={13} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentEmerald} strokeWidth={5} />
            <circle cx={120} cy={150} r={13} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={3} strokeDasharray="5 5" />
            <text x={120} y={118} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
              STEP 8
            </text>
            <path d="M 120 150 C 280 170, 340 300, 560 330 L 585 332" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={9} strokeLinecap="round" />
            <circle cx={560} cy={330} r={12} fill={TOKENS.colors.accentRose} />
            <text x={330} y={122} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
              clean step · 3.0%
            </text>
            <text x={380} y={270} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={900}>
              bad step · 40.4%
            </text>
          </svg>
          <div
            style={{
              position: "absolute",
              right: 6,
              top: 342,
              transform: "rotate(-7deg)",
              border: `4px solid ${TOKENS.colors.accentRose}`,
              borderRadius: 16,
              padding: "10px 20px",
              backgroundColor: "rgba(251,113,133,0.14)",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 30,
              fontWeight: 900,
              color: TOKENS.colors.accentRose,
            }}
          >
            69.5% NEVER RECOVER
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Variant B — stat clash: 3.0% vs 40.4% */
const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.background, overflow: "hidden" }}>
      <BG roseAt="50% 30%" />
      <AbsoluteFill style={{ padding: "48px 64px 58px", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: TOKENS.colors.textSecondary,
          }}
        >
          ONE BAD STEP CHANGES EVERYTHING
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 36, marginTop: 30 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 104, fontWeight: 900, color: TOKENS.colors.accentEmerald, lineHeight: 1 }}>
              3.0%
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
              after a clean step
            </div>
            <div style={{ width: 240, height: 18, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", marginTop: 14, overflow: "hidden" }}>
              <div style={{ width: "8%", height: "100%", backgroundColor: TOKENS.colors.accentEmerald }} />
            </div>
          </div>
          <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 64, fontWeight: 900, color: TOKENS.colors.accentRose }}>→</div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 104, fontWeight: 900, color: TOKENS.colors.accentRose, lineHeight: 1 }}>
              40.4%
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
              after one mistake
            </div>
            <div style={{ width: 240, height: 18, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", marginTop: 14, overflow: "hidden" }}>
              <div style={{ width: "78%", height: "100%", backgroundColor: TOKENS.colors.accentRose }} />
            </div>
          </div>
        </div>
        <div
          style={{
            marginTop: 36,
            border: `3px solid ${TOKENS.colors.accentRose}`,
            borderRadius: 999,
            padding: "12px 30px",
            fontFamily: TOKENS.fonts.display,
            fontSize: 34,
            fontWeight: 900,
            color: TOKENS.colors.accentRose,
            backgroundColor: "rgba(251,113,133,0.12)",
          }}
        >
          13.5× THE ERROR RATE
        </div>
        <div style={{ marginTop: 22, fontFamily: TOKENS.fonts.mono, fontSize: 21, color: TOKENS.colors.textSecondary }}>
          why long agent runs derail — and how to stop them
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Variant C — "All done!" vs reality split */
const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.background, overflow: "hidden" }}>
      <BG roseAt="86% 24%" />
      <AbsoluteFill style={{ padding: "48px 62px 58px", display: "flex", flexDirection: "column" }}>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 62,
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          THE AGENT SAID
          <br />
          <span style={{ color: TOKENS.colors.accentEmerald }}>“ALL DONE!”</span>
        </div>
        <div style={{ display: "flex", gap: 28, marginTop: 34 }}>
          <div
            style={{
              flex: 1,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
              padding: "22px 26px",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted, letterSpacing: "0.08em" }}>
              WHAT IT CLAIMED
            </div>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.accentEmerald, marginTop: 12 }}>
              ✓ Everything complete
            </div>
          </div>
          <div
            style={{
              flex: 1,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accentRose}`,
              padding: "22px 26px",
              boxShadow: `0 0 36px ${TOKENS.colors.accentRoseGlow}`,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted, letterSpacing: "0.08em" }}>
              WHAT YOU FIND 40 MIN LATER
            </div>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.accentRose, marginTop: 12 }}>
              ✕ 14 failing tests
            </div>
          </div>
        </div>
        <div style={{ marginTop: 30, fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
          long runs don’t crash late — <span style={{ color: TOKENS.colors.accentWarm }}>they jump the tracks early</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
