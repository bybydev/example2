import React from "react";
import { ArrowDown, Cpu, Laptop, Sparkles } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";

export const Thumbnail: React.FC = () => {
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
      {/* Multi-tone radial glow + crisp engineering grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 24%, rgba(56, 189, 248, 0.30), transparent 46%),
            radial-gradient(circle at 78% 22%, rgba(245, 158, 11, 0.34), transparent 45%),
            radial-gradient(circle at 74% 66%, rgba(52, 211, 153, 0.26), transparent 44%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe 1280x720 composition — bottom-right 250x110 stays completely clear for YouTube duration badge */}
      <AbsoluteFill
        style={{
          padding: "50px 58px 54px 62px",
          display: "grid",
          gridTemplateColumns: "1.18fr 0.82fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        {/* Left: High-Contrast 3-Word Hero Headline */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: cyan.bg,
              border: `2px solid ${cyan.border}`,
              color: cyan.main,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
              marginBottom: 24,
            }}
          >
            <Sparkles size={20} color={emerald.main} />
            HOW SMALL AI WINS
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 94,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              textShadow: "0 12px 36px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div>AI</div>
            <div style={{ color: cyan.main }}>DISTILLATION</div>
            <div>EXPLAINED</div>
          </div>

          <div
            style={{
              marginTop: 30,
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 28,
              fontWeight: 800,
            }}
          >
            <span
              style={{
                padding: "6px 16px",
                borderRadius: 12,
                backgroundColor: amber.bg,
                border: `2px solid ${amber.border}`,
                color: amber.main,
              }}
            >
              671B
            </span>
            <span style={{ color: TOKENS.colors.textSecondary }}>→</span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: 12,
                backgroundColor: emerald.bg,
                border: `2px solid ${emerald.border}`,
                color: emerald.main,
              }}
            >
              7B
            </span>
            <span style={{ color: TOKENS.colors.textPrimary, fontSize: 24 }}>
              100× SMALLER
            </span>
          </div>
        </div>

        {/* Right: Teacher -> Student Funnel Graphic (shifted upward so bottom-right timestamp zone is unobstructed) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            gap: 18,
            marginBottom: 92,
          }}
        >
          {/* Giant Teacher Orb/Block */}
          <div
            style={{
              width: "100%",
              padding: "24px 28px",
              borderRadius: 26,
              backgroundColor: "rgba(28, 40, 66, 0.92)",
              border: `3px solid ${amber.main}`,
              boxShadow: `0 0 46px ${amber.glow}, 0 20px 40px rgba(0,0,0,0.5)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 16,
                  backgroundColor: amber.bg,
                  border: `2px solid ${amber.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Cpu size={34} color={amber.main} />
              </div>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: amber.main }}>
                  TEACHER MODEL
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  Frontier Giant
                </div>
              </div>
            </div>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 40, fontWeight: 900, color: amber.main }}>
              671B
            </span>
          </div>

          {/* Glowing Distillation Funnel Connector */}
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: cyan.bg,
                border: `1.5px solid ${cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                color: cyan.main,
              }}
            >
              DARK KNOWLEDGE
            </span>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: "50%",
                backgroundColor: emerald.bg,
                border: `2.5px solid ${emerald.main}`,
                boxShadow: `0 0 28px ${emerald.glow}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArrowDown size={28} color={emerald.main} strokeWidth={3} />
            </div>
            <span
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: emerald.bg,
                border: `1.5px solid ${emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                color: emerald.main,
              }}
            >
              CoT TRACES
            </span>
          </div>

          {/* Compact Student Block */}
          <div
            style={{
              width: "84%",
              padding: "22px 26px",
              borderRadius: 24,
              backgroundColor: "rgba(23, 33, 56, 0.94)",
              border: `3px solid ${emerald.main}`,
              boxShadow: `0 0 46px ${emerald.glow}, 0 20px 40px rgba(0,0,0,0.5)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  backgroundColor: cyan.bg,
                  border: `2px solid ${cyan.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Laptop size={30} color={cyan.main} />
              </div>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: emerald.main }}>
                  LOCAL STUDENT
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Runs on Laptop
                </div>
              </div>
            </div>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 40, fontWeight: 900, color: emerald.main }}>
              7B
            </span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
