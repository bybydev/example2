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

const thumbHash = (x: number, y: number, s: number): number => {
  const n = Math.sin(x * 127.1 + y * 311.7 + s * 61.7) * 43758.5453;
  return n - Math.floor(n);
};

/** Shared dark technical blueprint backdrop for all 1280x720 variants. */
const BlueprintBackdrop: React.FC<{
  children: React.ReactNode;
  glowA?: string;
  glowB?: string;
}> = ({
  children,
  glowA = "rgba(56, 189, 248, 0.28)",
  glowB = "rgba(52, 211, 153, 0.24)",
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: TOKENS.colors.background,
      color: TOKENS.colors.textPrimary,
      fontFamily: TOKENS.fonts.sans,
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: `
          radial-gradient(circle at 18% 24%, ${glowA}, transparent 48%),
          radial-gradient(circle at 82% 38%, ${glowB}, transparent 46%),
          linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
          ${TOKENS.colors.backgroundGradient}
        `,
        backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
      }}
    />
    {children}
  </AbsoluteFill>
);

/** Reusable stylized landscape/static card for thumbnail illustrations. */
const ThumbArtCard: React.FC<{
  width: number;
  height: number;
  noise: number;
  seed: number;
  borderColor: string;
  glowColor: string;
}> = ({ width, height, noise, seed, borderColor, glowColor }) => {
  const cols = 14;
  const rows = 10;
  const cw = width / cols;
  const ch = height / rows;
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 22,
        overflow: "hidden",
        border: `3.5px solid ${borderColor}`,
        boxShadow: `0 0 36px ${glowColor}, 0 20px 44px rgba(0,0,0,0.55)`,
        backgroundColor: "#0A1326",
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id={`tsky-${seed}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0E2849" />
            <stop offset="65%" stopColor="#1E568A" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.5" />
          </linearGradient>
        </defs>
        <g opacity={1 - noise * 0.92}>
          <rect width={width} height={height} fill={`url(#tsky-${seed})`} />
          <circle cx={width * 0.72} cy={height * 0.31} r={height * 0.16} fill="#F59E0B" />
          <circle cx={width * 0.72} cy={height * 0.31} r={height * 0.09} fill="#FEF3C7" />
          <path
            d={`M 0 ${height * 0.78} L ${width * 0.28} ${height * 0.42} L ${width * 0.56} ${height * 0.68} L ${width * 0.8} ${height * 0.45} L ${width} ${height * 0.66} L ${width} ${height} L 0 ${height} Z`}
            fill="#143254"
          />
          <path
            d={`M 0 ${height * 0.88} L ${width * 0.34} ${height * 0.58} L ${width * 0.68} ${height * 0.82} L ${width} ${height * 0.66} L ${width} ${height} L 0 ${height} Z`}
            fill="#0B1930"
          />
        </g>
        {noise > 0.02
          ? Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => {
                const v = thumbHash(c, r, seed);
                const fill =
                  v > 0.72 ? "#38BDF8" : v > 0.48 ? "#F8FAFC" : v > 0.24 ? "#64748B" : "#0F172A";
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * cw}
                    y={r * ch}
                    width={cw + 0.6}
                    height={ch + 0.6}
                    fill={fill}
                    opacity={noise * (0.38 + v * 0.62)}
                  />
                );
              })
            )
          : null}
      </svg>
    </div>
  );
};

/**
 * Primary Thumbnail (out/thumbnail.png) — Signature 2-Column Split:
 * Left: Giant 3-line title keywords; Right: Bespoke Noise -> Denoise -> Image illustration.
 * Bottom-right YouTube duration badge zone (x: 1030..1280, y: 610..720) kept completely unobstructed.
 */
export const Thumbnail: React.FC = () => {
  return (
    <BlueprintBackdrop
      glowA="rgba(56, 189, 248, 0.30)"
      glowB="rgba(52, 211, 153, 0.28)"
    >
      <AbsoluteFill
        style={{
          padding: "48px 56px 56px 64px",
          display: "grid",
          gridTemplateColumns: "0.98fr 1.02fr",
          gap: 36,
          alignItems: "center",
        }}
      >
        {/* Left column: Giant 3-line title keywords + compact accent strip */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              display: "inline-flex",
              alignSelf: "flex-start",
              padding: "9px 20px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `2px solid ${TONE_STYLES.cyan.main}`,
              color: TONE_STYLES.cyan.main,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.1em",
              marginBottom: 22,
            }}
          >
            STATIC → REALITY
          </div>

          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 96,
              fontWeight: 800,
              lineHeight: 0.96,
              letterSpacing: "-0.04em",
              textShadow: "0 14px 36px rgba(0, 0, 0, 0.55)",
            }}
          >
            <div style={{ color: TOKENS.colors.textPrimary }}>DIFFUSION</div>
            <div style={{ color: TONE_STYLES.cyan.main }}>MODELS</div>
            <div style={{ color: TONE_STYLES.emerald.main }}>EXPLAINED</div>
          </div>

          <div
            style={{
              marginTop: 28,
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
            }}
          >
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `2px solid ${TONE_STYLES.amber.border}`,
                color: TONE_STYLES.amber.main,
              }}
            >
              48× LATENT
            </span>
            <span
              style={{
                padding: "8px 16px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                color: TONE_STYLES.emerald.main,
              }}
            >
              DiT + FLOW
            </span>
          </div>
        </div>

        {/* Right column: Bespoke diagonal 3-step Noise -> Denoise -> Image stack (clear of bottom-right y>610) */}
        <div
          style={{
            position: "relative",
            width: 590,
            height: 540,
            marginBottom: 56,
          }}
        >
          {/* Connecting glowing emerald reverse-denoising arc */}
          <svg
            width={590}
            height={540}
            viewBox="0 0 590 540"
            style={{ position: "absolute", inset: 0, overflow: "visible" }}
          >
            <path
              d="M 124 278 C 124 415, 290 455, 420 422"
              fill="none"
              stroke={TONE_STYLES.emerald.main}
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray="12 8"
            />
            <polygon
              points="436,416 404,409 412,434"
              fill={TONE_STYLES.emerald.main}
            />
            <text
              x={198}
              y={452}
              textAnchor="middle"
              fill={TONE_STYLES.emerald.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
            >
              −ε DENOISE
            </text>
          </svg>

          {/* Back Card: Pure Noise */}
          <div style={{ position: "absolute", left: 10, top: 14 }}>
            <ThumbArtCard
              width={254}
              height={188}
              noise={1.0}
              seed={11}
              borderColor={TONE_STYLES.rose.main}
              glowColor={TONE_STYLES.rose.glow}
            />
            <div
              style={{
                marginTop: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: TONE_STYLES.rose.main,
              }}
            >
              NOISE z_T
            </div>
          </div>

          {/* Middle Card: Mid-Denoise */}
          <div style={{ position: "absolute", left: 162, top: 122 }}>
            <ThumbArtCard
              width={266}
              height={198}
              noise={0.48}
              seed={23}
              borderColor={TONE_STYLES.cyan.main}
              glowColor={TONE_STYLES.cyan.glow}
            />
          </div>

          {/* Front Card: Crisp Final Image (stops at y = 446, leaving y=610..720 completely clear) */}
          <div style={{ position: "absolute", left: 294, top: 214 }}>
            <ThumbArtCard
              width={292}
              height={224}
              noise={0.0}
              seed={37}
              borderColor={TONE_STYLES.emerald.main}
              glowColor={TONE_STYLES.emerald.glow}
            />
            <div
              style={{
                marginTop: 10,
                textAlign: "right",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                fontWeight: 800,
                color: TONE_STYLES.emerald.main,
              }}
            >
              REAL IMAGE x₀
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </BlueprintBackdrop>
  );
};

/**
 * Variant B (out/thumbnail-b.png) — Dramatic Before-vs-After Split ("DESTROY TO CREATE"):
 * Full-bleed left static grid sliced diagonally into crisp glowing artwork on the right.
 */
const ThumbnailB: React.FC = () => {
  const cols = 16;
  const rows = 14;
  return (
    <BlueprintBackdrop
      glowA="rgba(251, 113, 133, 0.25)"
      glowB="rgba(52, 211, 153, 0.32)"
    >
      {/* Full-bleed split SVG canvas */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <clipPath id="leftNoiseHalf">
            <polygon points="0,0 700,0 560,720 0,720" />
          </clipPath>
          <clipPath id="rightArtHalf">
            <polygon points="700,0 1280,0 1280,720 560,720" />
          </clipPath>
          <linearGradient id="splitSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0C2240" />
            <stop offset="60%" stopColor="#1B4D7E" />
            <stop offset="100%" stopColor="#102A4B" />
          </linearGradient>
        </defs>

        {/* Left Half: Pure Gaussian Static */}
        <g clipPath="url(#leftNoiseHalf)" opacity={0.85}>
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const v = thumbHash(c, r, 77);
              const fill =
                v > 0.72 ? "#38BDF8" : v > 0.5 ? "#94A3B8" : v > 0.28 ? "#334155" : "#0F172A";
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * 45}
                  y={r * 52}
                  width={45.5}
                  height={52.5}
                  fill={fill}
                  opacity={0.3 + v * 0.55}
                />
              );
            })
          )}
        </g>

        {/* Right Half: Crisp Glowing Landscape */}
        <g clipPath="url(#rightArtHalf)">
          <rect x={540} y={0} width={740} height={720} fill="url(#splitSky)" />
          <circle cx={1020} cy={220} r={130} fill="#F59E0B" opacity={0.26} />
          <circle cx={1020} cy={220} r={66} fill="#F59E0B" />
          <circle cx={1020} cy={220} r={42} fill="#FEF3C7" />
          <path
            d="M 520 560 L 760 290 L 950 470 L 1110 310 L 1280 460 L 1280 720 L 520 720 Z"
            fill="#143254"
          />
          <path
            d="M 520 650 L 820 400 L 1060 580 L 1280 430 L 1280 720 L 520 720 Z"
            fill="#0A1930"
          />
        </g>

        {/* Glowing Diagonal Seam */}
        <line
          x1={700}
          y1={0}
          x2={560}
          y2={720}
          stroke={TONE_STYLES.emerald.main}
          strokeWidth={10}
        />
      </svg>

      {/* Dark scrim behind left headline for razor-sharp mobile contrast */}
      <div
        style={{
          position: "absolute",
          left: 52,
          top: 108,
          width: 540,
          padding: "30px 34px",
          borderRadius: 28,
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: `2.5px solid ${TONE_STYLES.cyan.border}`,
          boxShadow: "0 24px 56px rgba(0,0,0,0.6)",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            color: TONE_STYLES.rose.main,
            letterSpacing: "0.08em",
            marginBottom: 14,
          }}
        >
          THE AI PARADOX
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 88,
            fontWeight: 800,
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
          }}
        >
          <div>DESTROY</div>
          <div style={{ color: TONE_STYLES.emerald.main }}>TO CREATE</div>
        </div>
        <div
          style={{
            marginTop: 22,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 24,
            fontWeight: 800,
            color: TONE_STYLES.cyan.main,
          }}
        >
          HOW DIFFUSION WORKS
        </div>
      </div>

      {/* Top-right clean badge (far clear of bottom-right duration zone) */}
      <div
        style={{
          position: "absolute",
          right: 48,
          top: 44,
          padding: "12px 24px",
          borderRadius: 999,
          backgroundColor: "rgba(15, 23, 42, 0.86)",
          border: `2.5px solid ${TONE_STYLES.emerald.main}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 22,
          fontWeight: 800,
          color: TONE_STYLES.emerald.main,
        }}
      >
        PLAY NOISE IN REVERSE ←
      </div>
    </BlueprintBackdrop>
  );
};

/**
 * Variant C (out/thumbnail-c.png) — Bold Trajectory Speedup ("1,000 STEPS → 20 STEPS"):
 * Contrasts curved classic diffusion vs. laser-straight Rectified Flow Matching.
 */
const ThumbnailC: React.FC = () => {
  return (
    <BlueprintBackdrop
      glowA="rgba(245, 158, 11, 0.24)"
      glowB="rgba(52, 211, 153, 0.28)"
    >
      <AbsoluteFill style={{ padding: "48px 60px" }}>
        {/* Giant Top Editorial Headline */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 82,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.04em",
            }}
          >
            <span style={{ color: TONE_STYLES.rose.main }}>1,000</span>{" "}
            <span style={{ color: TOKENS.colors.textSecondary }}>→</span>{" "}
            <span style={{ color: TONE_STYLES.emerald.main }}>20 STEPS</span>
          </div>

          <div
            style={{
              padding: "12px 24px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `2.5px solid ${TONE_STYLES.cyan.main}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 800,
              color: TONE_STYLES.cyan.main,
            }}
          >
            MODERN DIFFUSION
          </div>
        </div>

        {/* Center Bespoke Curved vs Straight Trajectory Diagram (bottom at y=580, clear of y=610..720) */}
        <svg
          width={1160}
          height={430}
          viewBox="0 0 1160 430"
          style={{ marginTop: 26 }}
        >
          {/* Left Noise Node */}
          <rect
            x={10}
            y={128}
            width={196}
            height={176}
            rx={22}
            fill={TOKENS.colors.surface}
            stroke={TONE_STYLES.rose.main}
            strokeWidth={3.5}
          />
          <text
            x={108}
            y={206}
            textAnchor="middle"
            fill={TONE_STYLES.rose.main}
            fontFamily={TOKENS.fonts.mono}
            fontSize={28}
            fontWeight={800}
          >
            NOISE
          </text>
          <text
            x={108}
            y={246}
            textAnchor="middle"
            fill={TOKENS.colors.textSecondary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={22}
            fontWeight={700}
          >
            z₁ ~ N(0,I)
          </text>

          {/* Winding Classic Diffusion Curved Path (upper) */}
          <path
            d="M 218 190 C 330 22, 460 286, 580 110 C 700 -24, 810 250, 932 162"
            fill="none"
            stroke={TONE_STYLES.amber.main}
            strokeWidth={9}
            strokeLinecap="round"
            strokeDasharray="16 12"
          />
          <text
            x={576}
            y={54}
            textAnchor="middle"
            fill={TONE_STYLES.amber.main}
            fontFamily={TOKENS.fonts.mono}
            fontSize={26}
            fontWeight={800}
          >
            OLD DIFFUSION · CURVED (1,000 STEPS)
          </text>

          {/* Laser-Straight Rectified Flow Path (lower) */}
          <line
            x1={218}
            y1={258}
            x2={920}
            y2={258}
            stroke={TONE_STYLES.emerald.main}
            strokeWidth={12}
            strokeLinecap="round"
          />
          <polygon points="944,258 906,238 906,278" fill={TONE_STYLES.emerald.main} />
          <text
            x={576}
            y={326}
            textAnchor="middle"
            fill={TONE_STYLES.emerald.main}
            fontFamily={TOKENS.fonts.mono}
            fontSize={28}
            fontWeight={800}
          >
            FLOW MATCHING · STRAIGHT LINE (20 STEPS)
          </text>

          {/* Right Crisp Output Node (ends at x=1150, y=304 -> far above y=610 badge) */}
          <rect
            x={954}
            y={128}
            width={196}
            height={176}
            rx={22}
            fill={TONE_STYLES.emerald.bg}
            stroke={TONE_STYLES.emerald.main}
            strokeWidth={3.5}
          />
          <text
            x={1052}
            y={206}
            textAnchor="middle"
            fill={TONE_STYLES.emerald.main}
            fontFamily={TOKENS.fonts.mono}
            fontSize={28}
            fontWeight={800}
          >
            IMAGE
          </text>
          <text
            x={1052}
            y={246}
            textAnchor="middle"
            fill={TOKENS.colors.textPrimary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={22}
            fontWeight={700}
          >
            z₀ (Crisp)
          </text>
        </svg>

        {/* Bottom-left metadata pills (far clear of bottom-right duration zone) */}
        <div style={{ display: "flex", gap: 18, marginTop: 10 }}>
          {["DDPM", "48× LATENT", "CFG", "DiT", "FLOW MATCHING"].map((tag) => (
            <span
              key={tag}
              style={{
                padding: "9px 18px",
                borderRadius: 12,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TOKENS.colors.borderStrong}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: TOKENS.colors.textPrimary,
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </AbsoluteFill>
    </BlueprintBackdrop>
  );
};

export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
