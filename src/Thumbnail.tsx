import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS, TONE_STYLES } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const C = TOKENS.colors;
const F = TOKENS.fonts;

/** Shared dark blueprint backdrop used by all three thumbnail variants. */
const Backdrop: React.FC<{ glowLeft?: string; glowRight?: string; children: React.ReactNode }> = ({
  glowLeft = "rgba(251, 113, 133, 0.2)",
  glowRight = "rgba(56, 189, 248, 0.2)",
  children,
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.background,
      color: C.textPrimary,
      fontFamily: F.display,
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: `
          radial-gradient(circle at 16% 18%, ${glowLeft}, transparent 46%),
          radial-gradient(circle at 84% 78%, ${glowRight}, transparent 48%),
          linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px),
          ${C.backgroundGradient}
        `,
        backgroundSize: "100% 100%, 100% 100%, 48px 48px, 48px 48px, 100% 100%",
      }}
    />
    {children}
  </AbsoluteFill>
);

/**
 * Primary thumbnail — channel signature split layout:
 * left giant title keywords (white + rose pop), right bespoke memory-ledger illustration.
 * Bottom-right duration badge zone (x 1030..1280, y 610..720) stays clear.
 */
export const Thumbnail: React.FC = () => {
  const stackX = 330;
  const stackW = 200;
  const baselineY = 470;
  const pxPerGiB = 21.875;
  const weightsH = 4.6 * pxPerGiB;
  const kvH = 4.5 * pxPerGiB;
  const headroomH = 1.82 * pxPerGiB;
  const gap = 6;
  const weightsY = baselineY - weightsH;
  const kvY = weightsY - gap - kvH;
  const headroomY = kvY - gap - headroomH;
  const ceilingY = baselineY - 16 * pxPerGiB;

  return (
    <Backdrop>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
        }}
      >
        {/* Left column: giant headline keywords */}
        <div
          style={{
            width: 604,
            paddingLeft: 58,
            paddingRight: 12,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 22,
          }}
        >
          <div
            style={{
              alignSelf: "flex-start",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              borderRadius: 999,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              backgroundColor: "rgba(19, 27, 46, 0.82)",
              fontFamily: F.mono,
              fontSize: 21,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: C.accent,
            }}
          >
            LOCAL LLMs · 3 BUDGETS
          </div>

          <div
            style={{
              fontFamily: F.display,
              fontWeight: 800,
              fontSize: 88,
              lineHeight: 0.94,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ color: C.textPrimary, whiteSpace: "nowrap" }}>WHY A 2B</div>
            <div style={{ color: C.textPrimary, whiteSpace: "nowrap" }}>MODEL</div>
            <div style={{ color: C.accentRose, whiteSpace: "nowrap" }}>NEEDS 8 GB</div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 2 }}>
            {[
              { label: "Compression", color: C.accentWarm, bg: "rgba(245, 158, 11, 0.14)" },
              { label: "Memory", color: C.accent, bg: "rgba(56, 189, 248, 0.14)" },
              { label: "Bandwidth", color: C.accentEmerald, bg: "rgba(52, 211, 153, 0.14)" },
            ].map((item) => (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 14px",
                  borderRadius: 12,
                  backgroundColor: item.bg,
                  border: `1.5px solid ${item.color}`,
                  fontFamily: F.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: item.color,
                }}
              >
                <span
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: 3,
                    backgroundColor: item.color,
                  }}
                />
                {item.label}
              </div>
            ))}
          </div>
        </div>

        {/* Right column: bespoke local-ledger illustration (all content above y=590) */}
        <div style={{ position: "relative", width: 676, height: 720 }}>
          <svg
            width={628}
            height={530}
            viewBox="0 0 628 530"
            style={{ position: "absolute", left: 14, top: 66, overflow: "visible" }}
          >
            <defs>
              <pattern id="thumbHatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="6" height="12" fill="rgba(245, 158, 11, 0.38)" />
                <rect x="6" width="6" height="12" fill="rgba(245, 158, 11, 0.08)" />
              </pattern>
              <linearGradient id="thumbPipeGlow" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={C.accentEmerald} stopOpacity="0.25" />
                <stop offset="100%" stopColor={C.accentEmerald} stopOpacity="0.05" />
              </linearGradient>
            </defs>

            {/* 2B model chip */}
            <g>
              <rect
                x={26}
                y={238}
                width={176}
                height={176}
                rx={30}
                fill={C.surface}
                stroke={C.accent}
                strokeWidth={4}
              />
              {[0, 1, 2, 3, 4].map((i) => (
                <g key={i}>
                  <rect
                    x={46 + i * 28}
                    y={224}
                    width={14}
                    height={14}
                    rx={3}
                    fill={C.accent}
                    opacity={0.85}
                  />
                  <rect
                    x={46 + i * 28}
                    y={414}
                    width={14}
                    height={14}
                    rx={3}
                    fill={C.accent}
                    opacity={0.85}
                  />
                </g>
              ))}
              <text
                x={114}
                y={324}
                textAnchor="middle"
                fontFamily={F.display}
                fontWeight={800}
                fontSize={66}
                fill={C.textPrimary}
              >
                2B
              </text>
              <text
                x={114}
                y={362}
                textAnchor="middle"
                fontFamily={F.mono}
                fontWeight={800}
                fontSize={19}
                letterSpacing="0.08em"
                fill={C.accent}
              >
                GGUF · Q4
              </text>
            </g>

            {/* Connector chip -> memory stack */}
            <path
              d="M 204 330 C 262 330, 268 400, 322 412"
              fill="none"
              stroke={C.accent}
              strokeWidth={4}
              strokeDasharray="10 9"
              strokeLinecap="round"
            />
            <path d="M 314 398 L 334 412 L 308 420 Z" fill={C.accent} />

            {/* Bandwidth pipe from chip */}
            <g>
              <path
                d="M 114 420 L 114 452"
                stroke={C.accentEmerald}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <rect
                x={26}
                y={452}
                width={246}
                height={42}
                rx={21}
                fill="url(#thumbPipeGlow)"
                stroke={C.accentEmerald}
                strokeWidth={3.5}
              />
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={46 + i * 50}
                  y={460}
                  width={22}
                  height={26}
                  rx={6}
                  fill={C.accentEmerald}
                  opacity={0.9 - i * 0.14}
                />
              ))}
              <text
                x={26}
                y={526}
                fontFamily={F.mono}
                fontWeight={800}
                fontSize={19}
                fill={C.accentEmerald}
              >
                tokens / sec
              </text>
            </g>

            {/* 16 GB ceiling */}
            <line
              x1={286}
              y1={ceilingY}
              x2={600}
              y2={ceilingY}
              stroke={C.accentRose}
              strokeWidth={3.5}
              strokeDasharray="13 10"
            />
            <rect
              x={452}
              y={ceilingY - 38}
              width={148}
              height={30}
              rx={10}
              fill="rgba(251, 113, 133, 0.16)"
            />
            <text
              x={526}
              y={ceilingY - 16}
              textAnchor="middle"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={21}
              fill={C.accentRose}
            >
              16 GB ceiling
            </text>

            {/* Baseline */}
            <line
              x1={286}
              y1={baselineY + 8}
              x2={586}
              y2={baselineY + 8}
              stroke="rgba(255, 255, 255, 0.22)"
              strokeWidth={3}
            />

            {/* Headroom cap */}
            <rect
              x={stackX}
              y={headroomY}
              width={stackW}
              height={headroomH}
              rx={12}
              fill="url(#thumbHatch)"
              stroke={C.accentWarm}
              strokeWidth={3}
              strokeDasharray="9 7"
            />
            <text
              x={stackX + stackW / 2}
              y={headroomY + 27}
              textAnchor="middle"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={21}
              fill={C.textPrimary}
            >
              +20%
            </text>

            {/* KV cache band */}
            <rect
              x={stackX}
              y={kvY}
              width={stackW}
              height={kvH}
              rx={14}
              fill="rgba(56, 189, 248, 0.16)"
              stroke={C.accent}
              strokeWidth={4}
            />
            <text
              x={stackX + stackW / 2}
              y={kvY + 44}
              textAnchor="middle"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={23}
              fill={C.accent}
            >
              KV cache
            </text>
            <text
              x={stackX + stackW / 2}
              y={kvY + 76}
              textAnchor="middle"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={22}
              fill={C.textSecondary}
            >
              4.5 GiB
            </text>

            {/* Weights band */}
            <rect
              x={stackX}
              y={weightsY}
              width={stackW}
              height={weightsH}
              rx={14}
              fill="rgba(245, 158, 11, 0.18)"
              stroke={C.accentWarm}
              strokeWidth={4}
            />
            <text
              x={stackX + stackW / 2}
              y={weightsY + 42}
              textAnchor="middle"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={23}
              fill={C.accentWarm}
            >
              weights
            </text>
            <text
              x={stackX + stackW / 2}
              y={weightsY + 76}
              textAnchor="middle"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={24}
              fill={C.textPrimary}
            >
              4.6 GiB
            </text>

            {/* Side note beside the stack */}
            <text
              x={602}
              y={kvY + 30}
              textAnchor="end"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={20}
              fill={C.textSecondary}
            >
              144 KiB
            </text>
            <text
              x={602}
              y={kvY + 56}
              textAnchor="end"
              fontFamily={F.mono}
              fontWeight={800}
              fontSize={20}
              fill={C.textSecondary}
            >
              / token
            </text>
          </svg>
        </div>
      </div>
    </Backdrop>
  );
};

/**
 * Variant B — "The cache trap" stat-clash layout:
 * giant editorial headline above a 4.58 GiB vs 18 GiB comparison.
 */
export const ThumbnailB: React.FC = () => {
  return (
    <Backdrop
      glowLeft="rgba(245, 158, 11, 0.2)"
      glowRight="rgba(251, 113, 133, 0.22)"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "48px 64px 0 64px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            padding: "8px 18px",
            borderRadius: 999,
            border: `2px solid ${TONE_STYLES.rose.border}`,
            backgroundColor: "rgba(19, 27, 46, 0.8)",
            fontFamily: F.mono,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: C.accentRose,
          }}
        >
          8B MODEL · 128K CONTEXT
        </div>

        <div
          style={{
            marginTop: 14,
            fontFamily: F.display,
            fontWeight: 800,
            fontSize: 96,
            lineHeight: 0.94,
            letterSpacing: "-0.04em",
            textTransform: "uppercase",
          }}
        >
          <div style={{ color: C.textPrimary }}>SMALL FILE.</div>
          <div style={{ color: C.accentRose }}>HUGE CACHE.</div>
        </div>

        <div
          style={{
            marginTop: 30,
            display: "flex",
            alignItems: "stretch",
            gap: 20,
            height: 272,
          }}
        >
          {/* Weights card */}
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              border: `3px solid ${C.accentWarm}`,
              backgroundColor: "rgba(245, 158, 11, 0.12)",
              boxShadow: `0 0 34px ${C.accentWarmGlow}`,
              padding: "26px 30px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 4,
                    padding: "6px 7px",
                    borderRadius: 8,
                    border: `1.5px solid ${C.accentWarm}`,
                    backgroundColor: "rgba(245, 158, 11, 0.14)",
                  }}
                >
                  {[0, 1, 2].map((c) => (
                    <span
                      key={c}
                      style={{
                        width: 6,
                        height: 18,
                        borderRadius: 2,
                        backgroundColor: C.accentWarm,
                        opacity: c === 1 ? 0.55 : 0.95,
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
            <div>
              <div
                style={{
                  fontFamily: F.mono,
                  fontWeight: 800,
                  fontSize: 78,
                  lineHeight: 1,
                  color: C.accentWarm,
                  letterSpacing: "-0.03em",
                }}
              >
                4.58 GiB
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: F.mono,
                  fontWeight: 700,
                  fontSize: 23,
                  color: C.textSecondary,
                }}
              >
                weights on disk · Q4_K_M
              </div>
            </div>
          </div>

          <div
            style={{
              width: 70,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: F.display,
              fontWeight: 800,
              fontSize: 76,
              color: C.textPrimary,
            }}
          >
            ≠
          </div>

          {/* KV cache card */}
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              border: `3px solid ${C.accentRose}`,
              backgroundColor: "rgba(251, 113, 133, 0.12)",
              boxShadow: `0 0 34px ${C.accentRoseGlow}`,
              padding: "26px 30px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ position: "relative", height: 58 }}>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 22,
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: `1px solid ${C.border}`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 22,
                  width: "68%",
                  height: 16,
                  borderRadius: 8,
                  backgroundColor: "rgba(56, 189, 248, 0.7)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "68%",
                  top: 12,
                  width: "32%",
                  height: 36,
                  boxSizing: "border-box",
                  borderRadius: "0 10px 10px 0",
                  border: `2.5px solid ${C.accentRose}`,
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(251, 113, 133, 0.42) 0 6px, rgba(251, 113, 133, 0.1) 6px 12px)",
                }}
              />
            </div>
            <div>
              <div
                style={{
                  fontFamily: F.mono,
                  fontWeight: 800,
                  fontSize: 78,
                  lineHeight: 1,
                  color: C.accentRose,
                  letterSpacing: "-0.03em",
                }}
              >
                18 GiB
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: F.mono,
                  fontWeight: 700,
                  fontSize: 23,
                  color: C.textSecondary,
                }}
              >
                KV cache alone · 128K tokens
              </div>
            </div>
          </div>
        </div>
      </div>
    </Backdrop>
  );
};

/**
 * Variant C — editorial takeaway layout:
 * "3 budgets, 1 machine" giant typography, three numbered ledger strips, FITS stamp.
 */
export const ThumbnailC: React.FC = () => {
  const rows = [
    { n: "01", label: "Compression", note: "file size", color: C.accentWarm },
    { n: "02", label: "Memory", note: "weights + cache", color: C.accent },
    { n: "03", label: "Bandwidth", note: "tokens / sec", color: C.accentEmerald },
  ];
  return (
    <Backdrop
      glowLeft="rgba(52, 211, 153, 0.16)"
      glowRight="rgba(245, 158, 11, 0.18)"
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "46px 64px 0 64px",
          boxSizing: "border-box",
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {/* Left editorial column */}
        <div style={{ width: 800 }}>
          <div
            style={{
              display: "inline-flex",
              padding: "9px 18px",
              borderRadius: 999,
              border: `2px solid ${TONE_STYLES.emerald.border}`,
              backgroundColor: "rgba(19, 27, 46, 0.8)",
              fontFamily: F.mono,
              fontSize: 19,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: C.accentEmerald,
            }}
          >
            HOW TO PICK A LOCAL MODEL
          </div>

          <div
            style={{
              marginTop: 16,
              fontFamily: F.display,
              fontWeight: 800,
              fontSize: 94,
              lineHeight: 0.94,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ color: C.textPrimary }}>3 BUDGETS.</div>
            <div style={{ color: C.accentEmerald }}>1 MACHINE.</div>
          </div>

          <div
            style={{
              marginTop: 28,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {rows.map((row) => (
              <div
                key={row.n}
                style={{
                  height: 68,
                  borderRadius: 18,
                  border: `2px solid ${row.color}`,
                  backgroundColor: "rgba(28, 40, 66, 0.82)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 22px",
                  boxSizing: "border-box",
                  gap: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: F.mono,
                    fontWeight: 800,
                    fontSize: 28,
                    color: row.color,
                  }}
                >
                  {row.n}
                </span>
                <span
                  style={{
                    fontFamily: F.display,
                    fontWeight: 700,
                    fontSize: 34,
                    color: C.textPrimary,
                  }}
                >
                  {row.label}
                </span>
                <span
                  style={{
                    marginLeft: "auto",
                    fontFamily: F.mono,
                    fontWeight: 800,
                    fontSize: 22,
                    color: row.color,
                  }}
                >
                  {row.note}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right hero: FITS stamp + laptop ledger */}
        <div style={{ position: "relative", width: 330, height: 590 }}>
          <div
            style={{
              position: "absolute",
              left: 26,
              top: 26,
              width: 290,
              height: 128,
              boxSizing: "border-box",
              borderRadius: 22,
              border: `5px solid ${C.accentEmerald}`,
              backgroundColor: "rgba(52, 211, 153, 0.1)",
              boxShadow: `0 0 32px ${C.accentEmeraldGlow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: "rotate(-7deg)",
            }}
          >
            <span
              style={{
                fontFamily: F.mono,
                fontWeight: 800,
                fontSize: 70,
                letterSpacing: "0.1em",
                color: C.accentEmerald,
                lineHeight: 1,
              }}
            >
              FITS
            </span>
          </div>

          <svg
            width={318}
            height={330}
            viewBox="0 0 318 330"
            style={{ position: "absolute", left: 4, top: 210 }}
          >
            {/* Laptop outline */}
            <rect
              x={38}
              y={6}
              width={242}
              height={164}
              rx={16}
              fill={C.surface}
              stroke={C.borderStrong}
              strokeWidth={4}
            />
            <rect
              x={54}
              y={22}
              width={210}
              height={132}
              rx={8}
              fill="rgba(19, 27, 46, 0.9)"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={2}
            />
            {/* Mini ledger bars inside screen */}
            <rect x={74} y={44} width={170} height={28} rx={8} fill="rgba(245, 158, 11, 0.3)" stroke={C.accentWarm} strokeWidth={3} />
            <rect x={74} y={80} width={130} height={28} rx={8} fill="rgba(56, 189, 248, 0.3)" stroke={C.accent} strokeWidth={3} />
            <rect x={74} y={116} width={90} height={28} rx={8} fill="rgba(52, 211, 153, 0.3)" stroke={C.accentEmerald} strokeWidth={3} />
            <circle cx={246} cy={130} r={15} fill={C.accentEmerald} />
            <path
              d="M 239 130 L 244 135 L 253 124"
              fill="none"
              stroke="#0F172A"
              strokeWidth={4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Laptop base */}
            <path
              d="M 14 190 L 304 190 L 288 214 L 30 214 Z"
              fill={C.surfaceElevated}
              stroke={C.borderStrong}
              strokeWidth={3}
            />
          </svg>
        </div>
      </div>
    </Backdrop>
  );
};

/**
 * A/B/C thumbnail variants for YouTube Test & Compare (string-literal entries so CI discovers them):
 * Variant B = stat clash ("small file, huge cache"), Variant C = editorial 3-budget checklist.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
