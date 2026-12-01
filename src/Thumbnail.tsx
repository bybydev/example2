import React from "react";
import { AbsoluteFill } from "remotion";
import { ArrowDown, Cpu, Layers } from "lucide-react";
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
      {/* Dual-tone radial lighting + subtle technical grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 22%, rgba(56, 189, 248, 0.30), transparent 46%),
            radial-gradient(circle at 82% 24%, rgba(251, 113, 133, 0.28), transparent 44%),
            radial-gradient(circle at 76% 62%, rgba(52, 211, 153, 0.30), transparent 46%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe-padded 1280x720 layout (bottom-right x:1030..1280, y:610..720 kept unobstructed) */}
      <AbsoluteFill
        style={{
          padding: "50px 58px 58px 58px",
          display: "grid",
          gridTemplateColumns: "1.14fr 0.86fr",
          gap: 44,
          alignItems: "center",
        }}
      >
        {/* Left: High-Contrast Headline (bold 3–5 word punch for mobile legibility) */}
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
            <Cpu size={22} />
            AI QUANTIZATION
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 38px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
              <span style={{ color: TOKENS.colors.accentRose }}>140GB</span>
              <span style={{ color: TOKENS.colors.textMuted, fontSize: 66 }}>→</span>
              <span style={{ color: TOKENS.colors.accentEmerald }}>35GB</span>
            </div>
            <div style={{ marginTop: 10, color: TOKENS.colors.textPrimary }}>
              4-BIT AI
            </div>
            <div style={{ color: TOKENS.colors.accent }}>EXPLAINED</div>
          </div>

          <div
            style={{
              marginTop: 28,
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
            }}
          >
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                color: TOKENS.colors.accentWarm,
              }}
            >
              FP16 → INT4
            </span>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                color: TOKENS.colors.accentEmerald,
              }}
            >
              99% QUALITY
            </span>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                color: TOKENS.colors.accent,
              }}
            >
              4× FASTER
            </span>
          </div>
        </div>

        {/* Right: Focal Compression Visual (lifted upward so bottom-right timestamp stays clear) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
            marginBottom: 82,
          }}
        >
          {/* Top Heavy 16-bit Monolith */}
          <div
            style={{
              width: "100%",
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accentRose}`,
              borderRadius: 24,
              padding: "22px 26px",
              boxShadow: `0 0 42px ${TOKENS.colors.accentRoseGlow}, 0 20px 44px rgba(0,0,0,0.5)`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                }}
              >
                70B · FP16
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 48,
                  fontWeight: 900,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                140 GB
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(8, 1fr)", gap: 6 }}>
              {Array.from({ length: 16 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    height: 26,
                    borderRadius: 6,
                    backgroundColor: idx < 4 ? TONE_STYLES.emerald.bg : "rgba(251, 113, 133, 0.24)",
                    border: `1.5px solid ${
                      idx < 4 ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose
                    }`,
                  }}
                />
              ))}
            </div>
          </div>

          {/* Compression Arrow Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 22px",
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `2px solid ${TOKENS.colors.accent}`,
              color: TOKENS.colors.accent,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 900,
              boxShadow: `0 0 28px ${TOKENS.colors.accentGlow}`,
            }}
          >
            <ArrowDown size={22} strokeWidth={3} />
            -75% BITS · QUANTIZE
          </div>

          {/* Bottom Compact 4-bit Core */}
          <div
            style={{
              width: "100%",
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accentEmerald}`,
              borderRadius: 24,
              padding: "22px 26px",
              boxShadow: `0 0 48px ${TOKENS.colors.accentEmeraldGlow}, 0 24px 48px rgba(0,0,0,0.52)`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                <Layers size={22} />
                Q4_K_M · 4-BIT
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 52,
                  fontWeight: 900,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                35 GB
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10 }}>
              {["Q4", "K-QUANT", "AWQ", "FP8"].map((tag) => (
                <div
                  key={tag}
                  style={{
                    height: 36,
                    borderRadius: 10,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  {tag}
                </div>
              ))}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
