import React from "react";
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
      {/* Dual-tone engineering radial glow + crisp technical grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 24%, rgba(56, 189, 248, 0.34), transparent 46%),
            radial-gradient(circle at 82% 24%, rgba(251, 113, 133, 0.30), transparent 44%),
            radial-gradient(circle at 78% 66%, rgba(52, 211, 153, 0.24), transparent 44%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize:
            "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe-padded 1280x720 canvas (bottom-right 250x110 stays unobstructed for duration badge) */}
      <AbsoluteFill
        style={{
          padding: "52px 58px 56px 62px",
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          gap: 44,
          alignItems: "start",
        }}
      >
        {/* Left: High-Contrast Headline + KV Ribbon */}
        <div
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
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
              LLM INFERENCE · DEEP DIVE
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 104,
                fontWeight: 700,
                lineHeight: 0.96,
                letterSpacing: "-0.04em",
                textShadow: "0 14px 40px rgba(0, 0, 0, 0.58)",
              }}
            >
              <div>KV CACHE</div>
              <div style={{ color: TOKENS.colors.accent }}>EXPLAINED</div>
            </div>

            <div
              style={{
                marginTop: 24,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 26,
                fontWeight: 800,
                display: "flex",
                alignItems: "center",
                gap: 14,
                color: TOKENS.colors.textSecondary,
              }}
            >
              <span style={{ color: TOKENS.colors.accentEmerald }}>O(n²) → O(n)</span>
              <span>·</span>
              <span style={{ color: TOKENS.colors.accentWarm }}>TTFT vs. TPOT</span>
            </div>
          </div>

          {/* Bottom-left visual signature: Cached K & V Tensors */}
          <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                gap: 8,
                padding: "12px 14px",
                borderRadius: 16,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
              }}
            >
              {["K₁", "K₂", "K₃"].map((k) => (
                <span
                  key={k}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(56, 189, 248, 0.24)",
                    border: `1.5px solid ${TOKENS.colors.accent}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  {k}
                </span>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                gap: 8,
                padding: "12px 14px",
                borderRadius: 16,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `2px solid ${TONE_STYLES.amber.border}`,
              }}
            >
              {["V₁", "V₂", "V₃"].map((v) => (
                <span
                  key={v}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(245, 158, 11, 0.24)",
                    border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Focal 320 GB -> 40 GB VRAM Collapse Visual (kept clear of bottom-right duration badge) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
            paddingTop: 6,
            paddingBottom: 92,
          }}
        >
          {/* Card 1: 320 GB MHA Memory Wall */}
          <div
            style={{
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accentRose}`,
              borderRadius: 24,
              padding: "24px 28px",
              boxShadow: `0 0 46px ${TOKENS.colors.accentRoseGlow}, 0 22px 44px rgba(0,0,0,0.52)`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                  letterSpacing: "0.04em",
                }}
              >
                MHA · 128K CACHE
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 64,
                  fontWeight: 900,
                  lineHeight: 1,
                  color: TOKENS.colors.accentRose,
                }}
              >
                320 GB
              </span>
            </div>

            <div
              style={{
                height: 28,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                overflow: "hidden",
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentRose})`,
                }}
              />
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: TOKENS.colors.textSecondary,
              }}
            >
              1 PROMPT &gt; 2× MODEL WEIGHTS
            </div>
          </div>

          {/* Center 8x Drop Pill */}
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div
              style={{
                padding: "8px 26px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 900,
                color: TOKENS.colors.accentEmerald,
                letterSpacing: "0.05em",
                boxShadow: `0 0 24px ${TOKENS.colors.accentEmeraldGlow}`,
              }}
            >
              ↓ 8× WITH GQA + MLA
            </div>
          </div>

          {/* Card 2: 40 GB Optimized Cache */}
          <div
            style={{
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accentEmerald}`,
              borderRadius: 24,
              padding: "24px 28px",
              boxShadow: `0 0 40px ${TOKENS.colors.accentEmeraldGlow}, 0 20px 40px rgba(0,0,0,0.48)`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: 12,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  letterSpacing: "0.04em",
                }}
              >
                GQA + PAGED
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 64,
                  fontWeight: 900,
                  lineHeight: 1,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                40 GB
              </span>
            </div>

            <div
              style={{
                height: 28,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: "16%",
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accentEmerald,
                  boxShadow: `0 0 18px ${TOKENS.colors.accentEmeraldGlow}`,
                }}
              />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
