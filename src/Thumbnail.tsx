import React from "react";
import { AbsoluteFill } from "remotion";
import { TONE_STYLES, TOKENS } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const COLORS = TOKENS.colors;

/** Dark blueprint backdrop with faint grid, per-variant glows and a soft vignette. */
const backdropStyle = (glowLayer: string): React.CSSProperties => ({
  backgroundColor: COLORS.background,
  backgroundImage: [
    "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px)",
    "linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
    glowLayer,
    "radial-gradient(ellipse at 50% 50%, transparent 52%, rgba(6,10,20,0.55) 100%)",
    COLORS.backgroundGradient,
  ].join(", "),
  backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%, 100% 100%",
});

/**
 * Primary Thumbnail (out/thumbnail.png) — signature 2-column split:
 * left giant title keywords (white + rose pop) with a hook eyebrow, right bespoke model-factory diagram.
 * Bottom-right duration badge zone (x 1030..1280, y 610..720) stays clear.
 */
export const Thumbnail: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        ...backdropStyle(
          "radial-gradient(circle at 76% 46%, rgba(56,189,248,0.16) 0%, transparent 52%), radial-gradient(circle at 18% 54%, rgba(251,113,133,0.13) 0%, transparent 50%)",
        ),
        fontFamily: TOKENS.fonts.display,
        color: COLORS.textPrimary,
        overflow: "hidden",
      }}
    >
      {/* Left column — title keywords */}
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
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(245,158,11,0.14)",
            border: "2px solid rgba(245,158,11,0.55)",
            color: "#FBBF24",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: COLORS.accentWarm,
              boxShadow: `0 0 14px ${COLORS.accentWarmGlow}`,
            }}
          />
          1.3B BEAT 175B
        </div>

        <div
          style={{
            marginTop: 20,
            fontFamily: TOKENS.fonts.display,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: "-0.04em",
          }}
        >
          <div style={{ fontSize: 146, color: COLORS.textPrimary }}>POST-</div>
          <div
            style={{
              fontSize: 128,
              color: COLORS.accentRose,
              textShadow: "0 0 42px rgba(251,113,133,0.35)",
            }}
          >
            TRAINING
          </div>
          <div style={{ fontSize: 110, color: COLORS.textPrimary }}>EXPLAINED</div>
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 28,
            fontWeight: 600,
            color: COLORS.textSecondary,
            letterSpacing: "-0.01em",
          }}
        >
          How raw models become assistants
        </div>
      </div>

      {/* Right column — model-factory stack illustration */}
      <svg
        style={{ position: "absolute", left: 612, top: 0 }}
        width={660}
        height={720}
        viewBox="0 0 660 720"
        fill="none"
      >
        <defs>
          <linearGradient id="thumb-out-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E4A4A" />
            <stop offset="100%" stopColor="#14273F" />
          </linearGradient>
          <linearGradient id="thumb-rl-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(52,211,153,0.34)" />
            <stop offset="100%" stopColor="rgba(52,211,153,0.08)" />
          </linearGradient>
          <linearGradient id="thumb-pref-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(245,158,11,0.34)" />
            <stop offset="100%" stopColor="rgba(245,158,11,0.08)" />
          </linearGradient>
          <linearGradient id="thumb-sft-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(56,189,248,0.34)" />
            <stop offset="100%" stopColor="rgba(56,189,248,0.08)" />
          </linearGradient>
          <linearGradient id="thumb-raw-fill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(28,40,66,0.96)" />
            <stop offset="100%" stopColor="rgba(19,27,46,0.96)" />
          </linearGradient>
          <filter id="thumb-soft" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
        </defs>

        {/* Backdrop rings + soft glows */}
        <circle
          cx={330}
          cy={312}
          r={286}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={2}
          strokeDasharray="3 14"
        />
        <circle cx={330} cy={312} r={230} stroke="rgba(255,255,255,0.035)" strokeWidth={2} />
        <rect
          x={150}
          y={40}
          width={360}
          height={120}
          rx={40}
          fill="rgba(52,211,153,0.22)"
          filter="url(#thumb-soft)"
        />
        <rect
          x={130}
          y={214}
          width={400}
          height={240}
          rx={52}
          fill="rgba(56,189,248,0.14)"
          filter="url(#thumb-soft)"
        />

        {/* Output card: ASSISTANT */}
        <rect
          x={140}
          y={28}
          width={380}
          height={132}
          rx={30}
          fill="url(#thumb-out-fill)"
          stroke={COLORS.accentEmerald}
          strokeWidth={3.5}
        />
        <rect x={164} y={56} width={76} height={76} rx={22} fill={COLORS.accentEmerald} />
        <path
          d="M 185 95 L 199 110 L 223 83"
          stroke="#07251D"
          strokeWidth={8}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={262}
          y={84}
          fill={COLORS.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={38}
          fontWeight={700}
          letterSpacing="-0.02em"
        >
          ASSISTANT
        </text>
        <text
          x={262}
          y={114}
          fill={COLORS.accentEmerald}
          fontFamily={TOKENS.fonts.mono}
          fontSize={17}
          fontWeight={700}
          letterSpacing="0.12em"
        >
          TRAINED BEHAVIOR
        </text>
        <path
          d="M 484 42 L 489 53 L 500 58 L 489 63 L 484 74 L 479 63 L 468 58 L 479 53 Z"
          fill={COLORS.accentEmerald}
          opacity={0.9}
        />

        {/* Chevron RL -> ASSISTANT */}
        <path
          d="M 317 187 L 330 170 L 343 187"
          stroke={COLORS.accentEmerald}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Layer 03 — RL */}
        <rect
          x={110}
          y={196}
          width={440}
          height={84}
          rx={24}
          fill="url(#thumb-rl-fill)"
          stroke={COLORS.accentEmerald}
          strokeWidth={2.5}
        />
        <rect x={128} y={216} width={44} height={44} rx={13} fill={COLORS.accentEmerald} />
        <path
          d="M 158 234 A 10 10 0 1 1 149 239"
          stroke="#07251D"
          strokeWidth={3.6}
          strokeLinecap="round"
        />
        <path
          d="M 160 228 L 159 236 L 151 234"
          stroke="#07251D"
          strokeWidth={3.2}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <text
          x={188}
          y={236}
          fill={COLORS.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={34}
          fontWeight={700}
        >
          RL
        </text>
        <text
          x={188}
          y={261}
          fill={COLORS.textSecondary}
          fontFamily={TOKENS.fonts.sans}
          fontSize={20}
          fontWeight={500}
        >
          practice &amp; verify
        </text>
        <text
          x={526}
          y={246}
          textAnchor="end"
          fill={COLORS.accentEmerald}
          fontFamily={TOKENS.fonts.mono}
          fontSize={20}
          fontWeight={800}
          opacity={0.9}
        >
          03
        </text>

        {/* Layer 02 — PREFERENCE */}
        <rect
          x={110}
          y={294}
          width={440}
          height={84}
          rx={24}
          fill="url(#thumb-pref-fill)"
          stroke={COLORS.accentWarm}
          strokeWidth={2.5}
        />
        <rect x={128} y={314} width={44} height={44} rx={13} fill={COLORS.accentWarm} />
        <rect x={139} y={336} width={8} height={15} rx={4} fill="#3A2205" />
        <rect x={151} y={326} width={8} height={25} rx={4} fill="#3A2205" />
        <rect x={163} y={331} width={8} height={20} rx={4} fill="#3A2205" opacity={0.5} />
        <text
          x={188}
          y={334}
          fill={COLORS.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={34}
          fontWeight={700}
        >
          PREFERENCE
        </text>
        <text
          x={188}
          y={359}
          fill={COLORS.textSecondary}
          fontFamily={TOKENS.fonts.sans}
          fontSize={20}
          fontWeight={500}
        >
          learn judgment
        </text>
        <text
          x={526}
          y={344}
          textAnchor="end"
          fill={COLORS.accentWarm}
          fontFamily={TOKENS.fonts.mono}
          fontSize={20}
          fontWeight={800}
          opacity={0.9}
        >
          02
        </text>

        {/* Layer 01 — SFT */}
        <rect
          x={110}
          y={392}
          width={440}
          height={84}
          rx={24}
          fill="url(#thumb-sft-fill)"
          stroke={COLORS.accent}
          strokeWidth={2.5}
        />
        <rect x={128} y={412} width={44} height={44} rx={13} fill={COLORS.accent} />
        <rect
          x={141}
          y={420}
          width={18}
          height={22}
          rx={4}
          fill="none"
          stroke="#0A2233"
          strokeWidth={3.2}
          opacity={0.55}
        />
        <rect
          x={136}
          y={426}
          width={18}
          height={22}
          rx={4}
          fill="#0A2233"
          fillOpacity={0.18}
          stroke="#0A2233"
          strokeWidth={3.2}
        />
        <path
          d="M 141 434 H 149 M 141 441 H 147"
          stroke="#0A2233"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <text
          x={188}
          y={432}
          fill={COLORS.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={34}
          fontWeight={700}
        >
          SFT
        </text>
        <text
          x={188}
          y={457}
          fill={COLORS.textSecondary}
          fontFamily={TOKENS.fonts.sans}
          fontSize={20}
          fontWeight={500}
        >
          imitate examples
        </text>
        <text
          x={526}
          y={442}
          textAnchor="end"
          fill={COLORS.accent}
          fontFamily={TOKENS.fonts.mono}
          fontSize={20}
          fontWeight={800}
          opacity={0.9}
        >
          01
        </text>

        {/* Chevron RAW -> SFT */}
        <path
          d="M 318 500 L 330 484 L 342 500"
          stroke={COLORS.accent}
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Raw model input */}
        <rect
          x={170}
          y={506}
          width={320}
          height={88}
          rx={24}
          fill="url(#thumb-raw-fill)"
          stroke={COLORS.accent}
          strokeWidth={2.5}
          strokeDasharray="10 8"
        />
        <rect x={192} y={528} width={44} height={15} rx={7.5} fill={COLORS.accent} />
        <rect
          x={242}
          y={528}
          width={24}
          height={15}
          rx={7.5}
          fill={COLORS.accent}
          opacity={0.45}
        />
        <rect
          x={192}
          y={551}
          width={28}
          height={15}
          rx={7.5}
          fill={COLORS.accent}
          opacity={0.45}
        />
        <rect
          x={226}
          y={551}
          width={52}
          height={15}
          rx={7.5}
          fill={COLORS.accent}
          opacity={0.85}
        />
        <text
          x={300}
          y={541}
          fill={COLORS.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={27}
          fontWeight={700}
        >
          RAW MODEL
        </text>
        <text
          x={300}
          y={566}
          fill={COLORS.accent}
          fontFamily={TOKENS.fonts.mono}
          fontSize={14}
          fontWeight={600}
        >
          next-token predictor
        </text>
      </svg>
    </AbsoluteFill>
  );
};

/**
 * Variant B (out/thumbnail-b.png) — stat-clash hook:
 * "1.3B BEAT 175B" with the smaller trained model glowing in front of the dim 175B tower.
 * Bottom-right duration badge zone stays clear.
 */
const ThumbnailB: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        ...backdropStyle(
          "radial-gradient(circle at 78% 58%, rgba(52,211,153,0.16) 0%, transparent 46%), radial-gradient(circle at 22% 28%, rgba(245,158,11,0.10) 0%, transparent 48%), radial-gradient(circle at 70% 20%, rgba(251,113,133,0.10) 0%, transparent 42%)",
        ),
        fontFamily: TOKENS.fonts.display,
        color: COLORS.textPrimary,
        overflow: "hidden",
      }}
    >
      {/* Left typographic block */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 0,
          bottom: 0,
          width: 780,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            alignSelf: "flex-start",
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(251,113,133,0.12)",
            border: "2px solid rgba(251,113,133,0.5)",
            color: COLORS.accentRose,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: COLORS.accentRose,
            }}
          />
          OPENAI · 2022 HUMAN EVALS
        </div>

        <div
          style={{
            marginTop: 22,
            fontFamily: TOKENS.fonts.display,
            fontSize: 204,
            fontWeight: 700,
            lineHeight: 0.84,
            letterSpacing: "-0.055em",
            color: COLORS.accentEmerald,
            textShadow: "0 0 54px rgba(52,211,153,0.35)",
          }}
        >
          1.3B
        </div>

        <div
          style={{
            marginTop: 10,
            display: "flex",
            alignItems: "baseline",
            gap: 26,
            fontFamily: TOKENS.fonts.display,
            fontSize: 136,
            fontWeight: 700,
            lineHeight: 0.92,
            letterSpacing: "-0.045em",
          }}
        >
          <span style={{ color: COLORS.textPrimary }}>BEAT</span>
          <span
            style={{
              color: COLORS.textMuted,
              textDecorationLine: "line-through",
              textDecorationColor: COLORS.accentRose,
              textDecorationThickness: 12,
              opacity: 0.88,
            }}
          >
            175B
          </span>
        </div>

        <div style={{ marginTop: 30, display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: COLORS.accent,
            }}
          >
            <span
              style={{
                width: 44,
                height: 4,
                borderRadius: 2,
                backgroundColor: COLORS.accent,
              }}
            />
            POST-TRAINING EXPLAINED
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 52,
              fontWeight: 600,
              lineHeight: 1,
              color: "#FBBF24",
              transform: "rotate(-1.5deg)",
              transformOrigin: "left center",
            }}
          >
            not smarter — just taught how to behave
          </div>
        </div>
      </div>

      {/* Right visual — dim 175B tower vs glowing 1.3B chip */}
      <svg
        style={{ position: "absolute", left: 0, top: 0 }}
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        fill="none"
      >
        <defs>
          <linearGradient id="thumb-b-giant" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22314F" />
            <stop offset="100%" stopColor="#17233A" />
          </linearGradient>
          <linearGradient id="thumb-b-chip" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1D554D" />
            <stop offset="100%" stopColor="#112C3B" />
          </linearGradient>
          <filter id="thumb-b-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
        </defs>

        {/* Glow behind the small chip */}
        <rect
          x={772}
          y={336}
          width={280}
          height={200}
          rx={44}
          fill="rgba(52,211,153,0.28)"
          filter="url(#thumb-b-soft)"
        />

        {/* Giant dim 175B tower */}
        <rect
          x={934}
          y={104}
          width={300}
          height={404}
          rx={32}
          fill="url(#thumb-b-giant)"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={2.5}
        />
        <text
          x={964}
          y={156}
          fill="#8A9BB5"
          fontFamily={TOKENS.fonts.display}
          fontSize={44}
          fontWeight={700}
          letterSpacing="-0.02em"
        >
          175B
        </text>
        <text
          x={964}
          y={181}
          fill="#64748B"
          fontFamily={TOKENS.fonts.mono}
          fontSize={16}
          fontWeight={700}
          letterSpacing="0.08em"
        >
          GPT-3 · PRETRAINED
        </text>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={`tower-${i}`}
            x={964 + (i % 3) * 86}
            y={208 + Math.floor(i / 3) * 74}
            width={68}
            height={60}
            rx={14}
            fill="rgba(255,255,255,0.05)"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth={1.5}
          />
        ))}

        {/* Foreground emerald chip: 1.3B InstructGPT */}
        <rect
          x={794}
          y={352}
          width={236}
          height={156}
          rx={28}
          fill="url(#thumb-b-chip)"
          stroke={COLORS.accentEmerald}
          strokeWidth={4.5}
        />
        <text
          x={822}
          y={436}
          fill={COLORS.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={64}
          fontWeight={700}
          letterSpacing="-0.04em"
        >
          1.3B
        </text>
        <text
          x={824}
          y={468}
          fill={COLORS.accentEmerald}
          fontFamily={TOKENS.fonts.mono}
          fontSize={17}
          fontWeight={700}
          letterSpacing="0.1em"
        >
          INSTRUCTGPT
        </text>
        <circle cx={990} cy={406} r={27} fill={COLORS.accentEmerald} />
        <path
          d="M 980 406 L 987.5 414.5 L 1001 399"
          stroke="#07251D"
          strokeWidth={6.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Rose PREFERRED stamp */}
        <g transform="translate(1006 322) rotate(-8)">
          <rect
            x={-100}
            y={-28}
            width={200}
            height={56}
            rx={12}
            fill="rgba(19,27,46,0.94)"
            stroke={COLORS.accentRose}
            strokeWidth={4}
          />
          <text
            x={0}
            y={9}
            textAnchor="middle"
            fill={COLORS.accentRose}
            fontFamily={TOKENS.fonts.mono}
            fontSize={25}
            fontWeight={800}
            letterSpacing="0.08em"
          >
            PREFERRED
          </text>
        </g>

        {/* Sparkle accents */}
        <path
          d="M 758 350 L 763 360 L 773 365 L 763 370 L 758 380 L 753 370 L 743 365 L 753 360 Z"
          fill="#FBBF24"
          opacity={0.95}
        />
        <path
          d="M 1046 542 L 1050 550 L 1058 554 L 1050 558 L 1046 566 L 1042 558 L 1034 554 L 1042 550 Z"
          fill={COLORS.accentEmerald}
          opacity={0.9}
        />
      </svg>
    </AbsoluteFill>
  );
};

const LEVERS = [
  {
    num: "01",
    label: "SFT",
    icon: "sft",
    lines: ["imitate", "examples"],
    tone: TONE_STYLES.cyan,
  },
  {
    num: "02",
    label: "PREFERENCE",
    icon: "pref",
    lines: ["learn", "judgment"],
    tone: TONE_STYLES.amber,
  },
  {
    num: "03",
    label: "RL",
    icon: "rl",
    lines: ["practice &", "verify"],
    tone: TONE_STYLES.emerald,
  },
] as const;

/**
 * Variant C (out/thumbnail-c.png) — centered takeaway poster:
 * "THE 3 LEVERS" above a color-coded 3-column recipe (SFT / PREFERENCE / RL).
 * Bottom-right duration badge zone stays clear.
 */
const ThumbnailC: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        ...backdropStyle(
          "radial-gradient(circle at 50% 10%, rgba(251,113,133,0.11) 0%, transparent 44%), radial-gradient(circle at 50% 88%, rgba(56,189,248,0.10) 0%, transparent 50%)",
        ),
        fontFamily: TOKENS.fonts.display,
        color: COLORS.textPrimary,
        overflow: "hidden",
      }}
    >
      {/* Eyebrow */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 40,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "9px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(56,189,248,0.12)",
            border: "2px solid rgba(56,189,248,0.5)",
            color: COLORS.accent,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            letterSpacing: "0.12em",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              backgroundColor: COLORS.accent,
            }}
          />
          POST-TRAINING · EXPLAINED
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 104,
          textAlign: "center",
          fontFamily: TOKENS.fonts.display,
          fontSize: 104,
          fontWeight: 700,
          lineHeight: 1,
          letterSpacing: "-0.04em",
        }}
      >
        <span style={{ color: COLORS.textPrimary }}>THE </span>
        <span
          style={{
            color: COLORS.accentRose,
            textShadow: "0 0 40px rgba(251,113,133,0.35)",
          }}
        >
          3 LEVERS
        </span>
      </div>

      {/* Flow chevrons between columns */}
      <svg
        style={{ position: "absolute", left: 0, top: 0 }}
        width={1280}
        height={720}
        viewBox="0 0 1280 720"
        fill="none"
      >
        <path
          d="M 442 400 L 455 412 L 442 424"
          stroke={COLORS.accentRose}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 824 400 L 837 412 L 824 424"
          stroke={COLORS.accentRose}
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Three lever columns */}
      {LEVERS.map((lever, i) => {
        const x = 84 + i * 382;
        const isPref = lever.icon === "pref";
        return (
          <div
            key={lever.num}
            style={{
              position: "absolute",
              left: x,
              top: 240,
              width: 348,
              height: 344,
              borderRadius: 30,
              background: `linear-gradient(150deg, ${lever.tone.bg} 0%, rgba(23,33,56,0.96) 46%, rgba(19,27,46,0.98) 100%)`,
              border: `2.5px solid ${lever.tone.border}`,
              boxShadow: "0 18px 44px rgba(0,0,0,0.35)",
            }}
          >
            {/* Number + icon tile */}
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 26,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: lever.tone.main,
              }}
            >
              {lever.num}
            </div>
            <div
              style={{
                position: "absolute",
                right: 26,
                top: 22,
                width: 66,
                height: 66,
                borderRadius: 20,
                backgroundColor: lever.tone.main,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: `0 8px 22px ${lever.tone.glow}`,
              }}
            >
              <svg width={34} height={34} viewBox="0 0 34 34" fill="none">
                {lever.icon === "sft" ? (
                  <>
                    <rect
                      x={11}
                      y={3}
                      width={18}
                      height={22}
                      rx={4}
                      stroke="#0A1220"
                      strokeWidth={3}
                      opacity={0.5}
                    />
                    <rect
                      x={5}
                      y={9}
                      width={18}
                      height={22}
                      rx={4}
                      fill="#0A1220"
                      fillOpacity={0.14}
                      stroke="#0A1220"
                      strokeWidth={3}
                    />
                    <path
                      d="M 10 20 H 18 M 10 25 H 15"
                      stroke="#0A1220"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                  </>
                ) : null}
                {isPref ? (
                  <>
                    <rect
                      x={5}
                      y={5}
                      width={24}
                      height={11}
                      rx={4}
                      fill="#3A2205"
                      fillOpacity={0.18}
                      stroke="#3A2205"
                      strokeWidth={3}
                    />
                    <path
                      d="M 9 10.5 L 12 13.5 L 17 8.5"
                      stroke="#3A2205"
                      strokeWidth={3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <rect
                      x={5}
                      y={19}
                      width={24}
                      height={10}
                      rx={4}
                      stroke="#3A2205"
                      strokeWidth={3}
                      opacity={0.5}
                    />
                  </>
                ) : null}
                {lever.icon === "rl" ? (
                  <>
                    <path
                      d="M 8 13 H 24 L 19 8"
                      stroke="#07251D"
                      strokeWidth={3.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M 26 21 H 10 L 15 26"
                      stroke="#07251D"
                      strokeWidth={3.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </>
                ) : null}
              </svg>
            </div>

            {/* Label */}
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 130,
                height: 68,
                display: "flex",
                alignItems: "flex-end",
                fontFamily: TOKENS.fonts.display,
                fontSize: isPref ? 42 : 60,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.03em",
                color: COLORS.textPrimary,
              }}
            >
              {lever.label}
            </div>

            {/* Accent rule + descriptor */}
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 218,
                width: 54,
                height: 5,
                borderRadius: 3,
                backgroundColor: lever.tone.main,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 28,
                top: 242,
                fontFamily: TOKENS.fonts.sans,
                fontSize: 26,
                fontWeight: 600,
                lineHeight: 1.3,
                color: COLORS.textSecondary,
              }}
            >
              {lever.lines[0]}
              <br />
              {lever.lines[1]}
            </div>
          </div>
        );
      })}

      {/* Bottom takeaway line (kept left of the badge zone) */}
      <div
        style={{
          position: "absolute",
          left: 86,
          top: 640,
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.1em",
        }}
      >
        <span style={{ color: COLORS.textPrimary }}>KNOWLEDGE IS GIVEN</span>
        <span style={{ color: COLORS.textMuted }}>·</span>
        <span style={{ color: COLORS.accentRose }}>BEHAVIOR IS MADE</span>
      </div>
    </AbsoluteFill>
  );
};

/**
 * A/B/C thumbnail variants for YouTube Test & Compare.
 * Entries are auto-registered as 1280x720 <Still>s in src/Root.tsx and rendered by
 * scripts/render-thumbnails.mjs.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
