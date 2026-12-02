import React from "react";
import { Cpu, Layers, RefreshCw, ShieldCheck, Wrench } from "lucide-react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";
import { BrandLogo } from "./ui/logos";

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
            radial-gradient(circle at 16% 22%, rgba(56, 189, 248, 0.34), transparent 48%),
            radial-gradient(circle at 78% 36%, rgba(52, 211, 153, 0.28), transparent 48%),
            radial-gradient(circle at 82% 84%, rgba(245, 158, 11, 0.22), transparent 44%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe-padded 1280x720 layout (keeps bottom-right x:1030..1280 y:610..720 unobstructed) */}
      <AbsoluteFill
        style={{
          padding: "50px 58px 54px 62px",
          display: "grid",
          gridTemplateColumns: "1.08fr 0.92fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        {/* Left: Bold 3-word display headline + high-contrast hook */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              gap: 10,
              padding: "9px 20px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.amber.bg,
              border: `2px solid ${TONE_STYLES.amber.border}`,
              color: TOKENS.colors.accentWarm,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.08em",
              marginBottom: 22,
            }}
          >
            SAME LLM · MASSIVE GAP
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 108,
              fontWeight: 700,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 40px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div>AI AGENT</div>
            <div style={{ color: TOKENS.colors.accent }}>HARNESS</div>
          </div>

          <div
            style={{
              marginTop: 26,
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `2px solid ${TONE_STYLES.rose.border}`,
                color: TOKENS.colors.accentRose,
              }}
            >
              BARE 22%
            </span>
            <span style={{ color: TOKENS.colors.textSecondary }}>→</span>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                color: TOKENS.colors.accentEmerald,
              }}
            >
              HARNESS 78%
            </span>
          </div>

          {/* Grounding coding-agent logos on safe bottom-left */}
          <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 14 }}>
            <BrandLogo name="claude-code" size={34} badge tone="cyan" />
            <BrandLogo name="cursor" size={34} badge tone="neutral" />
            <BrandLogo name="openai" size={34} badge tone="neutral" />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
                marginLeft: 4,
              }}
            >
              EXPLAINED
            </span>
          </div>
        </div>

        {/* Right: Concentric Harness Architecture Focal Graphic (lifted above bottom-right duration badge) */}
        <div
          style={{
            position: "relative",
            width: 500,
            height: 500,
            marginLeft: "auto",
            marginBottom: 82,
          }}
        >
          <svg width={500} height={500} viewBox="0 0 500 500">
            {/* Outer glowing Harness Ring */}
            <circle
              cx={250}
              cy={250}
              r={216}
              fill="rgba(56, 189, 248, 0.08)"
              stroke={TOKENS.colors.accent}
              strokeWidth={5}
              strokeDasharray="18 12"
            />
            {/* Inner Emerald Shield Ring */}
            <circle
              cx={250}
              cy={250}
              r={154}
              fill="rgba(52, 211, 153, 0.07)"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3.5}
            />
            {/* Cross spokes */}
            <line x1={250} y1={34} x2={250} y2={466} stroke="rgba(255,255,255,0.14)" strokeWidth={2.5} />
            <line x1={34} y1={250} x2={466} y2={250} stroke="rgba(255,255,255,0.14)" strokeWidth={2.5} />
          </svg>

          {/* Center LLM Engine Core */}
          <div
            style={{
              position: "absolute",
              left: 250 - 78,
              top: 250 - 78,
              width: 156,
              height: 156,
              borderRadius: 32,
              backgroundColor: TOKENS.colors.surface,
              border: `3.5px solid ${TOKENS.colors.accent}`,
              boxShadow: `0 0 44px ${TOKENS.colors.accentGlow}, 0 18px 36px rgba(0,0,0,0.55)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
            }}
          >
            <Cpu size={48} color={TOKENS.colors.accent} />
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-0.02em",
              }}
            >
              LLM
            </span>
          </div>

          {/* 4 Cardinal Harness Layer Badges */}
          {[
            { label: "LOOP", x: 250, y: 34, tone: "cyan" as const, Icon: RefreshCw },
            { label: "CONTEXT", x: 446, y: 250, tone: "amber" as const, Icon: Layers },
            { label: "SANDBOX", x: 250, y: 466, tone: "rose" as const, Icon: ShieldCheck },
            { label: "TOOLS", x: 54, y: 250, tone: "emerald" as const, Icon: Wrench },
          ].map(({ label, x, y, tone, Icon }) => {
            const t = TONE_STYLES[tone];
            return (
              <div
                key={label}
                style={{
                  position: "absolute",
                  left: x - 86,
                  top: y - 28,
                  width: 172,
                  height: 56,
                  borderRadius: 16,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2.5px solid ${t.main}`,
                  boxShadow: `0 0 24px ${t.glow}, 0 10px 24px rgba(0,0,0,0.45)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 900,
                  color: t.main,
                }}
              >
                <Icon size={22} color={t.main} />
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
