import React from "react";
import { Brain, CheckCircle2, XCircle, Zap } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";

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
      {/* Dual-tone lighting + subtle engineering grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 24%, rgba(56, 189, 248, 0.34), transparent 46%),
            radial-gradient(circle at 82% 28%, rgba(52, 211, 153, 0.28), transparent 44%),
            radial-gradient(circle at 72% 76%, rgba(245, 158, 11, 0.22), transparent 46%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize:
            "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe-padded 1280x720 layout — leaves bottom-right 250x110 duration badge zone clear */}
      <AbsoluteFill
        style={{
          padding: "50px 58px 58px 58px",
          display: "grid",
          gridTemplateColumns: "1.08fr 0.92fr",
          gap: 44,
          alignItems: "center",
        }}
      >
        {/* Left: Bold 3-word mobile-readable headline */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              padding: "9px 20px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              color: TOKENS.colors.accent,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
              marginBottom: 22,
            }}
          >
            TEST-TIME COMPUTE
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 40px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div>REASONING</div>
            <div style={{ color: TOKENS.colors.accent }}>MODELS</div>
            <div
              style={{
                fontSize: 56,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
                marginTop: 8,
                letterSpacing: "-0.02em",
              }}
            >
              EXPLAINED
            </div>
          </div>

          <div
            style={{
              marginTop: 30,
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              color: TOKENS.colors.textSecondary,
            }}
          >
            <span style={{ color: TOKENS.colors.accentEmerald }}>RLVR</span>
            <span>·</span>
            <span style={{ color: TOKENS.colors.accent }}>GRPO</span>
            <span>·</span>
            <span style={{ color: TOKENS.colors.accentWarm }}>THINKING TOKENS</span>
          </div>
        </div>

        {/* Right: High-contrast System 1 vs System 2 visual (lifted above bottom-right badge) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 22,
            marginBottom: 88,
          }}
        >
          {/* Top Card: Fast LLM One-Shot */}
          <div
            style={{
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `2.5px solid ${TOKENS.colors.accentWarm}`,
              borderRadius: 24,
              padding: "22px 26px",
              boxShadow: "0 18px 36px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                }}
              >
                <Zap size={26} color={TOKENS.colors.accentWarm} />
                FAST LLM
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: TOKENS.colors.accentRose,
                }}
              >
                <XCircle size={26} color={TOKENS.colors.accentRose} />
                1 PASS
              </span>
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                color: TOKENS.colors.textSecondary,
              }}
            >
              0.3s instant guess → misses edge case
            </div>
          </div>

          {/* Bottom Focal Card: Reasoning Model Thinking Loop */}
          <div
            style={{
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accent}`,
              borderRadius: 26,
              padding: "26px 28px",
              boxShadow: `0 0 48px ${TOKENS.colors.accentGlow}, 0 24px 48px rgba(0,0,0,0.55)`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 16,
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  fontWeight: 900,
                  color: TOKENS.colors.accent,
                }}
              >
                <Brain size={28} color={TOKENS.colors.accent} />
                &lt;think&gt; MODE
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  padding: "4px 14px",
                  borderRadius: 999,
                }}
              >
                14s PAUSE
              </span>
            </div>

            <div
              style={{
                backgroundColor: "rgba(15, 23, 42, 0.78)",
                borderLeft: `4px solid ${TOKENS.colors.accent}`,
                borderRadius: "0 14px 14px 0",
                padding: "14px 18px",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                lineHeight: 1.5,
                color: TOKENS.colors.textSecondary,
                marginBottom: 18,
              }}
            >
              <div>~ test boundary: 14 + 2 = 16</div>
              <div style={{ color: TOKENS.colors.accentRose }}>~ wait, clash! backtrack...</div>
            </div>

            <div
              style={{
                padding: "11px 16px",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2px solid ${TOKENS.colors.accentEmerald}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 23,
                fontWeight: 900,
                letterSpacing: "0.05em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              <CheckCircle2 size={26} color={TOKENS.colors.accentEmerald} />
              SELF-VERIFIED ANSWER
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
