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

const Backdrop: React.FC<{
  primaryGlow: string;
  secondaryGlow: string;
  children: React.ReactNode;
}> = ({ primaryGlow, secondaryGlow, children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: TOKENS.colors.background,
      color: TOKENS.colors.textPrimary,
      fontFamily: TOKENS.fonts.display,
      overflow: "hidden",
      backgroundImage: `
        radial-gradient(circle at 18% 24%, ${primaryGlow}, transparent 48%),
        radial-gradient(circle at 82% 30%, ${secondaryGlow}, transparent 46%),
        linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
        ${TOKENS.colors.backgroundGradient}
      `,
      backgroundSize: "100% 100%, 100% 100%, 56px 56px, 56px 56px, 100% 100%",
    }}
  >
    {children}
  </AbsoluteFill>
);

/**
 * Primary Thumbnail (out/thumbnail.png) — Signature Channel 2-Column Split:
 * - Left (~48%): giant 2-line title keywords (white + accentRose pop) + concise concept chips
 * - Right (~52%): bespoke SVG RLHF alignment diagram (A/B preference -> amber Reward Dial -> Policy + KL leash)
 * - Bottom-right duration badge safe zone (x: 1030..1280, y: 610..720) kept completely unobstructed.
 */
export const Thumbnail: React.FC = () => {
  const dialCx = 1040;
  const dialCy = 300;
  const dialR = 96;
  const needleRad = (28 * Math.PI) / 180;
  const needleX = dialCx + (dialR - 22) * Math.cos(needleRad);
  const needleY = dialCy - (dialR - 22) * Math.sin(needleRad);

  return (
    <Backdrop
      primaryGlow="rgba(251, 113, 133, 0.22)"
      secondaryGlow="rgba(245, 158, 11, 0.22)"
    >
      {/* Left column: Giant title keywords (~48% width, x: 64..620) */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 0,
          bottom: 0,
          width: 560,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 24,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            alignItems: "center",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `2px solid ${TONE_STYLES.amber.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: TOKENS.colors.accentWarm,
          }}
        >
          HOW HUMANS ALIGN AI
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 0.96,
            letterSpacing: "-0.04em",
          }}
        >
          <span
            style={{
              fontSize: 154,
              fontWeight: 800,
              color: TOKENS.colors.textPrimary,
              textShadow: "0 12px 34px rgba(0, 0, 0, 0.45)",
            }}
          >
            RLHF
          </span>
          <span
            style={{
              fontSize: 108,
              fontWeight: 800,
              color: TOKENS.colors.accentRose,
              textShadow: "0 0 38px rgba(251, 113, 133, 0.36)",
              marginTop: 6,
            }}
          >
            EXPLAINED
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 6 }}>
          {[
            { label: "Reward Model", tone: "amber" as const },
            { label: "PPO + KL", tone: "cyan" as const },
            { label: "DPO", tone: "emerald" as const },
          ].map((chip) => {
            const t = TONE_STYLES[chip.tone];
            return (
              <span
                key={chip.label}
                style={{
                  padding: "8px 16px",
                  borderRadius: 12,
                  backgroundColor: t.bg,
                  border: `1.5px solid ${t.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  color: t.main,
                  whiteSpace: "nowrap",
                }}
              >
                {chip.label}
              </span>
            );
          })}
        </div>
      </div>

      {/* Right column: Bespoke RLHF alignment loop illustration (kept clear of x:1030..1280, y:610..720) */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <linearGradient id="thumb-arc-fwd" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={TOKENS.colors.accent} />
            <stop offset="100%" stopColor={TOKENS.colors.accentWarm} />
          </linearGradient>
          <linearGradient id="thumb-arc-ret" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor={TOKENS.colors.accentWarm} />
            <stop offset="100%" stopColor={TOKENS.colors.accentEmerald} />
          </linearGradient>
        </defs>

        {/* Subtle circular orbit backdrop */}
        <circle
          cx={935}
          cy={330}
          r={246}
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth={3}
          strokeDasharray="10 12"
        />

        {/* Arrow: A/B Preference Pair -> Reward Dial */}
        <path
          d="M 852 170 Q 942 132 1004 184"
          fill="none"
          stroke="url(#thumb-arc-fwd)"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <polygon points="1014,194 990,192 1004,172" fill={TOKENS.colors.accentWarm} />

        {/* Arrow: Reward Dial -> Policy Node (stays well above y=610) */}
        <path
          d="M 1030 414 Q 958 518 854 504"
          fill="none"
          stroke="url(#thumb-arc-ret)"
          strokeWidth={6}
          strokeLinecap="round"
        />
        <polygon points="838,500 862,492 858,516" fill={TOKENS.colors.accentEmerald} />

        {/* Arrow: Policy Node -> A/B Preference Pair */}
        <path
          d="M 692 436 Q 638 336 688 242"
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray="9 9"
        />
        <polygon points="696,228 674,242 696,252" fill={TOKENS.colors.accent} />

        {/* Top-left node: Preference Comparison A vs B */}
        <g>
          {/* Card A (Winner - Emerald) */}
          <rect
            x={648}
            y={82}
            width={196}
            height={78}
            rx={18}
            fill={TOKENS.colors.surface}
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={3}
          />
          <rect
            x={664}
            y={98}
            width={42}
            height={44}
            rx={11}
            fill={TONE_STYLES.emerald.bg}
            stroke={TONE_STYLES.emerald.border}
            strokeWidth={2}
          />
          <text
            x={685}
            y={128}
            textAnchor="middle"
            fill={TOKENS.colors.accentEmerald}
            fontFamily={TOKENS.fonts.mono}
            fontSize={24}
            fontWeight={800}
          >
            A
          </text>
          <text
            x={722}
            y={117}
            fill={TOKENS.colors.textPrimary}
            fontFamily={TOKENS.fonts.display}
            fontSize={22}
            fontWeight={700}
          >
            WINNER
          </text>
          <text
            x={722}
            y={143}
            fill={TOKENS.colors.accentEmerald}
            fontFamily={TOKENS.fonts.mono}
            fontSize={18}
            fontWeight={800}
          >
            ✓ preferred
          </text>

          {/* Card B (Loser - Rose) */}
          <rect
            x={668}
            y={174}
            width={176}
            height={60}
            rx={15}
            fill={TOKENS.colors.surfaceMuted}
            stroke={TONE_STYLES.rose.border}
            strokeWidth={2.5}
          />
          <text
            x={692}
            y={212}
            fill={TOKENS.colors.accentRose}
            fontFamily={TOKENS.fonts.mono}
            fontSize={22}
            fontWeight={800}
          >
            B
          </text>
          <text
            x={722}
            y={211}
            fill={TOKENS.colors.textSecondary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={18}
            fontWeight={700}
          >
            ✕ rejected
          </text>
        </g>

        {/* Right focal node: Glowing Amber Reward Critic Dial (x: 912..1168, y: 186..414) */}
        <g>
          <rect
            x={914}
            y={192}
            width={254}
            height={220}
            rx={28}
            fill={TOKENS.colors.surface}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={3.5}
          />
          <text
            x={1041}
            y={226}
            textAnchor="middle"
            fill={TOKENS.colors.accentWarm}
            fontFamily={TOKENS.fonts.mono}
            fontSize={18}
            fontWeight={800}
            letterSpacing="0.1em"
          >
            REWARD MODEL
          </text>

          {/* Dial track */}
          <path
            d={`M ${dialCx - dialR} ${dialCy} A ${dialR} ${dialR} 0 0 1 ${dialCx + dialR} ${dialCy}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.14)"
            strokeWidth={14}
            strokeLinecap="round"
          />
          {/* Dial filled arc */}
          <path
            d={`M ${dialCx - dialR} ${dialCy} A ${dialR} ${dialR} 0 0 1 ${
              dialCx + dialR * Math.cos(needleRad)
            } ${dialCy - dialR * Math.sin(needleRad)}`}
            fill="none"
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={14}
            strokeLinecap="round"
          />
          {/* Dial needle */}
          <line
            x1={dialCx}
            y1={dialCy}
            x2={needleX}
            y2={needleY}
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          <circle cx={dialCx} cy={dialCy} r={10} fill={TOKENS.colors.accentWarm} />

          {/* Big scalar score */}
          <text
            x={1041}
            y={376}
            textAnchor="middle"
            fill={TOKENS.colors.accentWarm}
            fontFamily={TOKENS.fonts.mono}
            fontSize={44}
            fontWeight={800}
          >
            +2.7
          </text>
          <text
            x={1041}
            y={399}
            textAnchor="middle"
            fill={TOKENS.colors.textSecondary}
            fontFamily={TOKENS.fonts.mono}
            fontSize={15}
            fontWeight={700}
          >
            predicted score
          </text>
        </g>

        {/* Bottom-left of right pane: Policy + KL Leash (x: 644..836, y: 444..592 — far left of duration badge) */}
        <g>
          <rect
            x={644}
            y={442}
            width={194}
            height={146}
            rx={24}
            fill={TOKENS.colors.surface}
            stroke={TOKENS.colors.accent}
            strokeWidth={3.5}
          />
          <text
            x={741}
            y={476}
            textAnchor="middle"
            fill={TOKENS.colors.accent}
            fontFamily={TOKENS.fonts.mono}
            fontSize={17}
            fontWeight={800}
            letterSpacing="0.1em"
          >
            POLICY LLM
          </text>
          <text
            x={741}
            y={530}
            textAnchor="middle"
            fill={TOKENS.colors.textPrimary}
            fontFamily={TOKENS.fonts.display}
            fontSize={52}
            fontWeight={800}
          >
            πθ
          </text>
          <rect
            x={670}
            y={546}
            width={142}
            height={28}
            rx={14}
            fill={TONE_STYLES.amber.bg}
            stroke={TONE_STYLES.amber.border}
            strokeWidth={1.5}
          />
          <text
            x={741}
            y={565}
            textAnchor="middle"
            fill={TOKENS.colors.accentWarm}
            fontFamily={TOKENS.fonts.mono}
            fontSize={15}
            fontWeight={800}
          >
            −β·KL leash
          </text>
        </g>
      </svg>
    </Backdrop>
  );
};

/**
 * Variant B (out/thumbnail-b.png) — Dramatic Benchmark Paradox Clash:
 * "100× SMALLER / BEAT GPT-3" with stark 1.3B vs 175B bar contrast + emerald human-preference stamp.
 * Bottom-right duration badge zone (x: 1030..1280, y: 610..720) kept completely clear.
 */
const ThumbnailB: React.FC = () => {
  return (
    <Backdrop
      primaryGlow="rgba(56, 189, 248, 0.24)"
      secondaryGlow="rgba(251, 113, 133, 0.22)"
    >
      {/* Top bold paradox headline */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 52,
          right: 72,
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 24,
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          <span
            style={{
              fontSize: 122,
              fontWeight: 800,
              color: TOKENS.colors.accentRose,
              textShadow: "0 0 36px rgba(251, 113, 133, 0.36)",
            }}
          >
            100× SMALLER
          </span>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <span
            style={{
              fontSize: 82,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: TOKENS.colors.textPrimary,
              lineHeight: 1,
            }}
          >
            BEAT GPT-3
          </span>
          <span
            style={{
              padding: "12px 24px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.amber.bg,
              border: `2.5px solid ${TOKENS.colors.accentWarm}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 30,
              fontWeight: 800,
              color: TOKENS.colors.accentWarm,
              letterSpacing: "0.06em",
            }}
          >
            HOW RLHF WORKS
          </span>
        </div>
      </div>

      {/* Center-bottom stark 1:100 bar clash (kept above y = 585 so bottom-right is 100% clear) */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 298,
          width: 1136,
          height: 290,
        }}
      >
        {/* Row 1: 1.3B InstructGPT sliver + giant emerald winner badge */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1136,
            height: 116,
            display: "flex",
            alignItems: "center",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 24,
              height: 108,
              borderRadius: 10,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: `0 0 32px ${TOKENS.colors.accentGlow}`,
              border: `2px solid ${TOKENS.colors.textPrimary}`,
              flexShrink: 0,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 56,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  lineHeight: 1,
                }}
              >
                1.3B
              </span>
              <span
                style={{
                  fontSize: 44,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  lineHeight: 1,
                }}
              >
                InstructGPT
              </span>
            </div>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              +1 stage: human feedback
            </span>
          </div>

          <div
            style={{
              marginLeft: "auto",
              padding: "16px 30px",
              borderRadius: 20,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `3px solid ${TOKENS.colors.accentEmerald}`,
              boxShadow: `0 0 38px ${TOKENS.colors.accentEmeraldGlow}`,
              display: "inline-flex",
              alignItems: "center",
              gap: 14,
              transform: "rotate(-2deg)",
            }}
          >
            <span
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
                lineHeight: 1,
              }}
            >
              ✓
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 36,
                fontWeight: 800,
                color: TOKENS.colors.textPrimary,
                lineHeight: 1,
              }}
            >
              HUMANS PREFERRED
            </span>
          </div>
        </div>

        {/* Row 2: Massive 175B GPT-3 bar */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 156,
            width: 1136,
            height: 118,
            borderRadius: 24,
            border: `3px solid ${TOKENS.colors.accentWarm}`,
            background: "linear-gradient(90deg, rgba(245, 158, 11, 0.28), rgba(245, 158, 11, 0.08))",
            boxShadow: "0 18px 40px rgba(0, 0, 0, 0.35)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 38px",
            boxSizing: "border-box",
          }}
        >
          <span
            style={{
              fontSize: 60,
              fontWeight: 800,
              color: TOKENS.colors.textPrimary,
              letterSpacing: "-0.02em",
            }}
          >
            GPT-3
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 50,
              fontWeight: 800,
              color: TOKENS.colors.accentWarm,
            }}
          >
            175B PARAMS
          </span>
        </div>
      </div>

      {/* Bottom-left punchline (x: 72..820 — completely clear of bottom-right badge) */}
      <div
        style={{
          position: "absolute",
          left: 72,
          top: 616,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 25,
          fontWeight: 700,
          color: TOKENS.colors.textSecondary,
          letterSpacing: "0.02em",
        }}
      >
        SAME ARCHITECTURE · SAME PRETRAINING · +1 RLHF STAGE
      </div>
    </Backdrop>
  );
};

/**
 * Variant C (out/thumbnail-c.png) — Curiosity-Gap Goodhart Curve Split:
 * "WHY AI CHEATS ITS CRITIC" + bold rising amber proxy curve vs diving emerald true quality curve
 * with a rose REWARD HACKING danger wedge. Bottom-right safe zone kept completely unobstructed.
 */
const ThumbnailC: React.FC = () => {
  return (
    <Backdrop
      primaryGlow="rgba(251, 113, 133, 0.25)"
      secondaryGlow="rgba(52, 211, 153, 0.18)"
    >
      {/* Left headline stack (x: 62..540) */}
      <div
        style={{
          position: "absolute",
          left: 62,
          top: 0,
          bottom: 0,
          width: 470,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 18,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignSelf: "flex-start",
            padding: "9px 18px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `2px solid ${TONE_STYLES.rose.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: TOKENS.colors.accentRose,
          }}
        >
          RLHF · GOODHART&apos;S LAW
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            lineHeight: 0.98,
            letterSpacing: "-0.04em",
          }}
        >
          <span style={{ fontSize: 100, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
            REWARD
          </span>
          <span
            style={{
              fontSize: 100,
              fontWeight: 800,
              color: TOKENS.colors.accentRose,
              textShadow: "0 0 36px rgba(251, 113, 133, 0.36)",
            }}
          >
            HACKING
          </span>
        </div>

        <span
          style={{
            fontFamily: TOKENS.fonts.sans,
            fontSize: 30,
            fontWeight: 600,
            lineHeight: 1.25,
            color: TOKENS.colors.textSecondary,
          }}
        >
          How AI fools its own reward model — and how PPO + DPO fix it.
        </span>
      </div>

      {/* Right Goodhart divergence chart (x: 560..1210, y: 74..566 — completely above y=610) */}
      <svg
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        style={{ position: "absolute", inset: 0 }}
      >
        {/* Rose over-optimization wedge between rising amber and falling emerald */}
        <path
          d="M 960 288 Q 1082 195 1204 102 L 1204 510 Q 1082 405 960 288 Z"
          fill="rgba(251, 113, 133, 0.22)"
        />

        {/* Axes (bottom axis at y=556, safely clear of y=610..720) */}
        <line
          x1={586}
          y1={556}
          x2={1214}
          y2={556}
          stroke="rgba(255, 255, 255, 0.38)"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <line
          x1={586}
          y1={556}
          x2={586}
          y2={86}
          stroke="rgba(255, 255, 255, 0.38)"
          strokeWidth={4}
          strokeLinecap="round"
        />
        <polygon points="586,70 574,94 598,94" fill="rgba(255, 255, 255, 0.52)" />
        <polygon points="1228,556 1204,544 1204,568" fill="rgba(255, 255, 255, 0.52)" />

        {/* Amber Proxy Reward Curve (climbing steeply, crossing emerald at ~960, 288) */}
        <path
          d="M 594 544 Q 860 364 1204 102"
          fill="none"
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <circle
          cx={1204}
          cy={102}
          r={13}
          fill={TOKENS.colors.accentWarm}
          stroke={TOKENS.colors.textPrimary}
          strokeWidth={3.5}
        />

        {/* Emerald True Quality Curve (rises, peaks, crashes) */}
        <path
          d="M 594 540 Q 828 118 960 288 T 1204 510"
          fill="none"
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={10}
          strokeLinecap="round"
        />
        {/* Peak dot (exact apex of emerald quadratic curve) */}
        <circle
          cx={876}
          cy={239}
          r={12}
          fill={TOKENS.colors.accentEmerald}
          stroke={TOKENS.colors.textPrimary}
          strokeWidth={3.5}
        />
        {/* Crash dot */}
        <circle
          cx={1204}
          cy={510}
          r={12}
          fill={TOKENS.colors.accentRose}
          stroke={TOKENS.colors.textPrimary}
          strokeWidth={3.5}
        />

        {/* Crisp labels (all well above y=585) */}
        <rect
          x={634}
          y={94}
          width={244}
          height={46}
          rx={14}
          fill={TOKENS.colors.surface}
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={2.5}
        />
        <text
          x={756}
          y={125}
          textAnchor="middle"
          fill={TOKENS.colors.accentWarm}
          fontFamily={TOKENS.fonts.mono}
          fontSize={22}
          fontWeight={800}
        >
          PROXY SCORE ↑
        </text>

        <rect
          x={634}
          y={316}
          width={236}
          height={46}
          rx={14}
          fill={TOKENS.colors.surface}
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={2.5}
        />
        <text
          x={752}
          y={347}
          textAnchor="middle"
          fill={TOKENS.colors.accentEmerald}
          fontFamily={TOKENS.fonts.mono}
          fontSize={21}
          fontWeight={800}
        >
          TRUE QUALITY ↓
        </text>

        {/* Danger callout inside the rose wedge */}
        <rect
          x={1006}
          y={282}
          width={186}
          height={54}
          rx={14}
          fill="rgba(19, 27, 46, 0.92)"
          stroke={TOKENS.colors.accentRose}
          strokeWidth={3}
        />
        <text
          x={1099}
          y={317}
          textAnchor="middle"
          fill={TOKENS.colors.accentRose}
          fontFamily={TOKENS.fonts.mono}
          fontSize={24}
          fontWeight={800}
        >
          HACKED!
        </text>

        {/* X-axis label placed on left half of axis (clear of bottom-right safe zone) */}
        <text
          x={600}
          y={590}
          fill={TOKENS.colors.textSecondary}
          fontFamily={TOKENS.fonts.mono}
          fontSize={20}
          fontWeight={700}
        >
          OPTIMIZATION PRESSURE →
        </text>
      </svg>
    </Backdrop>
  );
};

export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
