import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";

const THUMB_ROWS = [-2, -1, 0, 1, 2];
const THUMB_COLS = [-2, -1, 0, 1, 2];

export const Thumbnail: React.FC = () => {
  const ox = 250;
  const oy = 320;
  const b1x = 84;
  const b1y = -14;
  const b2x = 24;
  const b2y = -76;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.background,
        color: TOKENS.colors.textPrimary,
        fontFamily: TOKENS.fonts.sans,
        overflow: "hidden",
      }}
    >
      {/* Dramatic tri-tone radial lighting + subtle mathematical grid */}
      <AbsoluteFill
        style={{
          backgroundImage: `
            radial-gradient(circle at 16% 24%, rgba(56, 189, 248, 0.34), transparent 46%),
            radial-gradient(circle at 80% 30%, rgba(251, 113, 133, 0.30), transparent 44%),
            radial-gradient(circle at 68% 72%, rgba(52, 211, 153, 0.24), transparent 46%),
            linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            ${TOKENS.colors.backgroundGradient}
          `,
          backgroundSize:
            "100% 100%, 100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
        }}
      />

      {/* Safe-padded 1280x720 composition (keeps bottom-right 250x110 duration badge zone clear) */}
      <AbsoluteFill
        style={{
          padding: "50px 58px 56px 64px",
          display: "grid",
          gridTemplateColumns: "1.08fr 0.92fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        {/* Left: Bold 4-word high-contrast headline */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              alignItems: "center",
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              color: TOKENS.colors.accent,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.09em",
              marginBottom: 24,
            }}
          >
            POST-QUANTUM CRYPTO
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 38px rgba(0, 0, 0, 0.6)",
            }}
          >
            <div>THE MATH</div>
            <div style={{ color: TOKENS.colors.accent }}>REPLACING</div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 18 }}>
              <span
                style={{
                  color: TOKENS.colors.accentRose,
                  textDecoration: "line-through",
                  textDecorationThickness: "8px",
                }}
              >
                RSA
              </span>
              <span
                style={{
                  fontSize: 34,
                  fontFamily: TOKENS.fonts.mono,
                  color: TOKENS.colors.accentEmerald,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  borderRadius: 16,
                  padding: "10px 18px",
                  letterSpacing: "0.02em",
                }}
              >
                ML-KEM
              </span>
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
              letterSpacing: "0.04em",
            }}
          >
            <span style={{ color: TOKENS.colors.accent }}>LATTICES</span>
            <span style={{ color: TOKENS.colors.textMuted }}>·</span>
            <span style={{ color: TOKENS.colors.accentEmerald }}>HASHES</span>
            <span style={{ color: TOKENS.colors.textMuted }}>·</span>
            <span style={{ color: TOKENS.colors.accentWarm }}>CODES</span>
            <span style={{ color: TOKENS.colors.textMuted }}>·</span>
            <span style={{ color: TOKENS.colors.accentRose }}>SIKE</span>
          </div>
        </div>

        {/* Right: Focal Lattice Grid + Shattered RSA Padlock (elevated away from bottom-right badge) */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            height: "100%",
            paddingTop: 10,
            paddingBottom: 96,
          }}
        >
          <svg
            viewBox="0 0 520 500"
            width="100%"
            height="100%"
            style={{ display: "block", overflow: "visible" }}
          >
            {/* Glowing Lattice Backdrop Panel */}
            <rect
              x={16}
              y={16}
              width={488}
              height={468}
              rx={32}
              fill="rgba(28, 40, 66, 0.88)"
              stroke={TONE_STYLES.cyan.border}
              strokeWidth={3}
            />

            {/* Oblique Lattice Dot Field */}
            {THUMB_ROWS.map((r) =>
              THUMB_COLS.map((c) => {
                const x = ox + c * b1x + r * b2x;
                const y = oy + c * b1y + r * b2y;
                if (x < 46 || x > 474 || y < 46 || y > 454) {
                  return null;
                }
                const isOrigin = r === 0 && c === 0;
                return (
                  <circle
                    key={`${r}-${c}`}
                    cx={x}
                    cy={y}
                    r={isOrigin ? 11 : 6.5}
                    fill={isOrigin ? TOKENS.colors.accent : "rgba(168, 184, 206, 0.55)"}
                  />
                );
              })
            )}

            {/* Skewed Bad Basis Vector (Rose) */}
            <line
              x1={ox}
              y1={oy}
              x2={ox + 2 * b1x + b2x}
              y2={oy + 2 * b1y + b2y}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={6}
              strokeLinecap="round"
              strokeDasharray="10 8"
              opacity={0.85}
            />

            {/* Clean Good Basis Vectors (Cyan + Emerald) */}
            <line
              x1={ox}
              y1={oy}
              x2={ox + b1x}
              y2={oy + b1y}
              stroke={TOKENS.colors.accent}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <polygon
              points={`${ox + b1x + 6},${oy + b1y - 1} ${ox + b1x - 14},${oy + b1y - 9} ${ox + b1x - 12},${oy + b1y + 11}`}
              fill={TOKENS.colors.accent}
            />

            <line
              x1={ox}
              y1={oy}
              x2={ox + b2x}
              y2={oy + b2y}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={8}
              strokeLinecap="round"
            />
            <polygon
              points={`${ox + b2x + 3},${oy + b2y - 6} ${ox + b2x - 10},${oy + b2y + 12} ${ox + b2x + 10},${oy + b2y + 15}`}
              fill={TOKENS.colors.accentEmerald}
            />

            {/* Top-Right Cracked RSA Padlock Badge */}
            <g transform="translate(278, 36)">
              <rect
                x={0}
                y={0}
                width={202}
                height={128}
                rx={22}
                fill={TOKENS.colors.surfaceMuted}
                stroke={TOKENS.colors.accentRose}
                strokeWidth={3}
              />
              {/* Broken padlock glyph */}
              <g transform="translate(26, 22)">
                <path
                  d="M 10 28 V 14 A 14 14 0 0 1 38 14 V 22"
                  fill="none"
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  transform="translate(8, -6) rotate(26 38 28)"
                />
                <rect
                  x={4}
                  y={28}
                  width={42}
                  height={36}
                  rx={8}
                  fill={TONE_STYLES.rose.bg}
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth={3}
                />
                {/* Crack lightning line */}
                <path
                  d="M 22 30 L 30 44 L 20 50 L 28 62"
                  fill="none"
                  stroke={TOKENS.colors.textPrimary}
                  strokeWidth={2.5}
                />
              </g>
              <text
                x={92}
                y={58}
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={28}
                fontWeight={900}
              >
                SHOR
              </text>
              <text
                x={92}
                y={94}
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
              >
                RSA ✕
              </text>
            </g>

            {/* Bottom-Left Quantum-Safe Pill (kept on left of SVG so bottom-right stays 100% open) */}
            <g transform="translate(40, 398)">
              <rect
                x={0}
                y={0}
                width={254}
                height={56}
                rx={18}
                fill={TONE_STYLES.emerald.bg}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={2.5}
              />
              <text
                x={127}
                y={36}
                textAnchor="middle"
                fill={TOKENS.colors.accentEmerald}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={800}
              >
                ✓ QUANTUM SAFE
              </text>
            </g>
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
