import React from "react";
import { LockOpen, ShieldCheck } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";
import { BrandLogo } from "./ui/logos";

export const Thumbnail: React.FC = () => {
  // Subtle isometric lattice dots for right-side visual hero
  const dots: Array<{ x: number; y: number }> = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      dots.push({
        x: 42 + c * 68 + (r % 2 === 1 ? 24 : 0),
        y: 36 + r * 54,
      });
    }
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      {/* High-contrast radial lighting + engineering grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 24%, rgba(56, 189, 248, 0.34), transparent 48%),
            radial-gradient(circle at 80% 34%, rgba(251, 113, 133, 0.28), transparent 44%),
            radial-gradient(circle at 74% 72%, rgba(52, 211, 153, 0.24), transparent 42%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe-padded 1280x720 composition (keeps bottom-right 250x110 duration badge zone clear) */}
      <AbsoluteFill
        style={{
          padding: "52px 58px 54px 62px",
          display: "grid",
          gridTemplateColumns: "1.18fr 0.82fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        {/* Left: Bold 3-4 word mobile-readable headline + AI lab badge row */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `2.5px solid ${TOKENS.colors.accentRose}`,
              color: TOKENS.colors.accentRose,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 900,
              letterSpacing: "0.08em",
              marginBottom: 22,
              boxShadow: `0 0 28px ${TOKENS.colors.accentRoseGlow}`,
            }}
          >
            WHY AI LABS PANICKED
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 36px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div style={{ color: TOKENS.colors.textPrimary }}>POST-</div>
            <div style={{ color: TOKENS.colors.accent }}>QUANTUM</div>
            <div style={{ color: TOKENS.colors.textPrimary, fontSize: 76, marginTop: 4 }}>
              ENCRYPTION
            </div>
          </div>

          <div
            style={{
              marginTop: 30,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <BrandLogo name="anthropic" size={32} badge tone="cyan" badgePadding={10} />
            <BrandLogo name="openai" size={32} badge tone="neutral" badgePadding={10} />
            <BrandLogo name="cloudflare" size={32} badge tone="amber" badgePadding={10} />
            <span
              style={{
                marginLeft: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
                letterSpacing: "0.04em",
              }}
            >
              + NSA ALERT
            </span>
          </div>
        </div>

        {/* Right: Focal RSA-cracked -> Lattice-Shield graphic (lifted above bottom-right badge zone) */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            marginBottom: 88,
          }}
        >
          {/* Top Cracked RSA Strip */}
          <div
            style={{
              width: "100%",
              padding: "18px 24px",
              borderRadius: 22,
              backgroundColor: "rgba(28, 40, 66, 0.92)",
              border: `2.5px solid ${TOKENS.colors.accentRose}`,
              boxShadow: `0 0 34px ${TOKENS.colors.accentRoseGlow}, 0 18px 34px rgba(0,0,0,0.45)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <LockOpen size={36} color={TOKENS.colors.accentRose} strokeWidth={2.4} />
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 28,
                    fontWeight: 900,
                    color: TOKENS.colors.textPrimary,
                    textDecoration: "line-through",
                    textDecorationColor: TOKENS.colors.accentRose,
                    textDecorationThickness: 4,
                  }}
                >
                  RSA-2048
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  SHOR + AI CLOCK
                </div>
              </div>
            </div>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1.5px solid ${TOKENS.colors.accentRose}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 900,
                color: TOKENS.colors.accentRose,
              }}
            >
              AT RISK
            </span>
          </div>

          {/* Focal Lattice Shield Panel */}
          <div
            style={{
              position: "relative",
              width: "100%",
              height: 300,
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `3px solid ${TOKENS.colors.accent}`,
              boxShadow: `0 0 48px ${TOKENS.colors.accentGlow}, 0 24px 44px rgba(0,0,0,0.52)`,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg
              width={400}
              height={300}
              viewBox="0 0 400 300"
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {dots.map((d, i) => {
                const col = i % 5;
                const row = Math.floor(i / 5);
                const right = col < 4 ? dots[i + 1] : null;
                const down = row < 4 ? dots[i + 5] : null;
                return (
                  <g key={i} opacity={0.34}>
                    {right ? (
                      <line
                        x1={d.x}
                        y1={d.y}
                        x2={right.x}
                        y2={right.y}
                        stroke={TOKENS.colors.accent}
                        strokeWidth={1.6}
                      />
                    ) : null}
                    {down ? (
                      <line
                        x1={d.x}
                        y1={d.y}
                        x2={down.x}
                        y2={down.y}
                        stroke={TOKENS.colors.accentEmerald}
                        strokeWidth={1.6}
                      />
                    ) : null}
                    <circle cx={d.x} cy={d.y} r={4} fill={TOKENS.colors.accent} />
                  </g>
                );
              })}
              {/* Glowing good basis vector arrows */}
              <line
                x1={110}
                y1={200}
                x2={178}
                y2={200}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={5}
                strokeLinecap="round"
              />
              <line
                x1={110}
                y1={200}
                x2={110}
                y2={146}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={5}
                strokeLinecap="round"
              />
            </svg>

            <div
              style={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 28,
                  backgroundColor: "rgba(19, 27, 46, 0.9)",
                  border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: `0 0 36px ${TOKENS.colors.accentEmeraldGlow}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShieldCheck size={58} color={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 32,
                  fontWeight: 900,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "0.02em",
                }}
              >
                768D LATTICES
              </div>
              <div
                style={{
                  padding: "6px 18px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 900,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                ML-KEM · QUANTUM-SAFE
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
