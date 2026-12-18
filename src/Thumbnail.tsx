import React from "react";
import { AbsoluteFill } from "remotion";
import { TOKENS } from "./theme/tokens";

export type ThumbnailVariant = {
  /** Unique Remotion <Still id="..." /> (must not be "Thumbnail"). */
  id: string;
  /** Optional output slug (e.g. "b" or "thumbnail-b" -> out/thumbnail-b.png). Defaults to kebab-case of id. */
  slug?: string;
  /** 1280x720 thumbnail component. */
  component: React.FC;
};

const C = TOKENS.colors;
const MONO = TOKENS.fonts.mono;
const DISPLAY = TOKENS.fonts.display;

/**
 * Shared 1280x720 dark blueprint canvas.
 * Everything important stays clear of the YouTube duration badge zone
 * (`x: 1030..1280, y: 610..720`); only the decorative grid/glow enters it.
 */
const ThumbCanvas: React.FC<{
  children: React.ReactNode;
  glowA?: string;
  glowB?: string;
}> = ({
  children,
  glowA = "rgba(56, 189, 248, 0.26)",
  glowB = "rgba(251, 113, 133, 0.16)",
}) => (
  <AbsoluteFill
    style={{
      backgroundColor: C.background,
      color: C.textPrimary,
      fontFamily: DISPLAY,
      overflow: "hidden",
    }}
  >
    <AbsoluteFill
      style={{
        backgroundImage: `linear-gradient(rgba(148,163,184,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.07) 1px, transparent 1px), radial-gradient(circle at 76% 38%, ${glowA}, transparent 56%), radial-gradient(circle at 8% 96%, ${glowB}, transparent 48%)`,
        backgroundSize: "44px 44px, 44px 44px, 100% 100%, 100% 100%",
      }}
    />
    {children}
  </AbsoluteFill>
);

const Kicker: React.FC<{
  children: React.ReactNode;
  color: string;
  border: string;
  bg: string;
}> = ({ children, color, border, bg }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 10,
      padding: "9px 18px",
      borderRadius: 999,
      backgroundColor: bg,
      border: `2px solid ${border}`,
      color,
      fontFamily: MONO,
      fontSize: 17,
      fontWeight: 700,
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      whiteSpace: "nowrap",
    }}
  >
    {children}
  </span>
);

/* ---------------------------- Primary Thumbnail --------------------------- */

export const Thumbnail: React.FC = () => (
  <ThumbCanvas>
    {/* Left: giant stacked title keywords */}
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 54,
        width: 590,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <Kicker
        color={C.accent}
        border="rgba(56, 189, 248, 0.5)"
        bg="rgba(56, 189, 248, 0.12)"
      >
        The real training pipeline
      </Kicker>
      <div
        style={{
          marginTop: 24,
          fontSize: 102,
          fontWeight: 800,
          lineHeight: 0.88,
          letterSpacing: "-0.045em",
          color: C.textPrimary,
          textShadow: "0 6px 0 rgba(0,0,0,0.35)",
        }}
      >
        HOW
      </div>
      <div
        style={{
          fontSize: 112,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.045em",
          color: C.accent,
          textShadow: "0 0 36px rgba(56, 189, 248, 0.35)",
        }}
      >
        LLMs ARE
      </div>
      <div
        style={{
          fontSize: 124,
          fontWeight: 800,
          lineHeight: 0.92,
          letterSpacing: "-0.05em",
          color: C.accentRose,
          textShadow: "0 0 40px rgba(251, 113, 133, 0.35)",
        }}
      >
        TRAINED
      </div>
      <div
        style={{
          marginTop: 24,
          fontFamily: MONO,
          fontSize: 17,
          fontWeight: 600,
          letterSpacing: "0.05em",
          color: C.textSecondary,
        }}
      >
        NEXT-TOKEN PREDICTION → SFT → RLHF → RLVR
      </div>
    </div>

    {/* Right: bespoke training-pipeline illustration (all above y=600) */}
    <svg
      width={612}
      height={540}
      viewBox="0 0 612 540"
      style={{ position: "absolute", left: 622, top: 50 }}
    >
      <defs>
        <linearGradient id="th-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="rgba(28,40,66,0.96)" />
          <stop offset="1" stopColor="rgba(17,26,46,0.96)" />
        </linearGradient>
        <linearGradient id="th-loss" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.accent} />
          <stop offset="1" stopColor={C.accentEmerald} />
        </linearGradient>
      </defs>

      {/* Token chips feeding the transformer */}
      {[
        { x: 6, label: "The", fill: "rgba(56,189,248,0.16)" },
        { x: 76, label: "cat", fill: "rgba(56,189,248,0.16)" },
        { x: 146, label: "sat", fill: "rgba(56,189,248,0.24)" },
      ].map((chip) => (
        <g key={chip.label}>
          <rect
            x={chip.x}
            y={22}
            width={60}
            height={40}
            rx={11}
            fill={chip.fill}
            stroke="rgba(56,189,248,0.65)"
            strokeWidth={1.5}
          />
          <text
            x={chip.x + 30}
            y={48}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={17}
            fontWeight={700}
            fill={C.textPrimary}
          >
            {chip.label}
          </text>
        </g>
      ))}
      <path
        d="M 100 66 Q 100 100 160 104 L 250 104"
        fill="none"
        stroke="rgba(56,189,248,0.55)"
        strokeWidth={2}
        strokeDasharray="5 6"
      />
      <path
        d="M 236 118 L 256 118"
        fill="none"
        stroke="rgba(56,189,248,0.55)"
        strokeWidth={2}
        strokeDasharray="5 6"
      />

      {/* Transformer block */}
      <rect
        x={208}
        y={134}
        width={224}
        height={196}
        rx={24}
        fill="rgba(56,189,248,0.14)"
      />
      <rect
        x={216}
        y={142}
        width={208}
        height={180}
        rx={20}
        fill="url(#th-bg)"
        stroke={C.accent}
        strokeWidth={2.5}
      />
      <text
        x={320}
        y={177}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={14}
        fontWeight={700}
        letterSpacing="0.14em"
        fill={C.accent}
      >
        TRANSFORMER
      </text>
      {[0, 1, 2, 3].map((row) => (
        <g key={row}>
          <rect
            x={244}
            y={202 + row * 26}
            width={150 - (row % 2) * 26}
            height={12}
            rx={6}
            fill={
              row === 1
                ? "rgba(251,113,133,0.55)"
                : "rgba(148,163,184,0.28)"
            }
          />
        </g>
      ))}
      <circle cx={368} cy={270} r={13} fill="rgba(251,113,133,0.22)" />
      <circle cx={368} cy={270} r={6} fill={C.accentRose} />

      {/* Arrow: transformer -> probability distribution */}
      <path
        d="M 440 236 L 462 236"
        fill="none"
        stroke={C.accent}
        strokeWidth={3}
      />
      <path d="M 460 228 L 474 236 L 460 244 Z" fill={C.accent} />

      {/* Next-token probability panel */}
      <rect
        x={478}
        y={104}
        width={126}
        height={264}
        rx={18}
        fill="url(#th-bg)"
        stroke="rgba(148,163,184,0.32)"
        strokeWidth={1.5}
      />
      <text
        x={492}
        y={132}
        fontFamily={MONO}
        fontSize={12}
        fontWeight={700}
        letterSpacing="0.1em"
        fill={C.textSecondary}
      >
        NEXT TOKEN
      </text>
      {[
        { label: "sat", pct: 0.82, color: C.accent },
        { label: "ran", pct: 0.48, color: "rgba(56,189,248,0.55)" },
        { label: "mat", pct: 0.28, color: "rgba(148,163,184,0.45)" },
        { label: "dog", pct: 0.14, color: "rgba(148,163,184,0.35)" },
      ].map((row, idx) => (
        <g key={row.label}>
          <text
            x={492}
            y={162 + idx * 46}
            fontFamily={MONO}
            fontSize={14}
            fontWeight={700}
            fill={idx === 0 ? C.textPrimary : C.textSecondary}
          >
            {row.label}
          </text>
          <rect
            x={492}
            y={170 + idx * 46}
            width={96}
            height={14}
            rx={7}
            fill="rgba(255,255,255,0.06)"
          />
          <rect
            x={492}
            y={170 + idx * 46}
            width={96 * row.pct}
            height={14}
            rx={7}
            fill={row.color}
          />
        </g>
      ))}

      {/* Descending loss curve */}
      <text
        x={14}
        y={392}
        fontFamily={MONO}
        fontSize={13}
        fontWeight={700}
        letterSpacing="0.1em"
        fill={C.accentEmerald}
      >
        PRETRAINING LOSS ↓
      </text>
      <line
        x1={18}
        y1={512}
        x2={420}
        y2={512}
        stroke="rgba(148,163,184,0.22)"
        strokeWidth={1.5}
      />
      <path
        d="M 24 412 C 96 410, 132 456, 208 468 S 332 494, 404 500"
        fill="none"
        stroke="rgba(52,211,153,0.22)"
        strokeWidth={12}
        strokeLinecap="round"
      />
      <path
        d="M 24 412 C 96 410, 132 456, 208 468 S 332 494, 404 500"
        fill="none"
        stroke="url(#th-loss)"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <circle cx={404} cy={500} r={7} fill={C.accentEmerald} />
      <circle cx={404} cy={500} r={14} fill="rgba(52,211,153,0.24)" />

      {/* Three-stage pipeline strip */}
      {[
        { x: 8, w: 142, label: "1 · PRETRAIN", tone: C.accent, bg: "rgba(56,189,248,0.14)", border: "rgba(56,189,248,0.55)" },
        { x: 162, w: 152, label: "2 · POST-TRAIN", tone: C.accentWarm, bg: "rgba(245,158,11,0.14)", border: "rgba(245,158,11,0.55)" },
        { x: 326, w: 178, label: "3 · REASONING RL", tone: C.accentEmerald, bg: "rgba(52,211,153,0.14)", border: "rgba(52,211,153,0.55)" },
      ].map((stage) => (
        <g key={stage.label}>
          <rect
            x={stage.x}
            y={476}
            width={stage.w}
            height={40}
            rx={12}
            fill={stage.bg}
            stroke={stage.border}
            strokeWidth={1.5}
          />
          <text
            x={stage.x + stage.w / 2}
            y={501}
            textAnchor="middle"
            fontFamily={MONO}
            fontSize={13}
            fontWeight={700}
            fill={stage.tone}
          >
            {stage.label}
          </text>
        </g>
      ))}
    </svg>
  </ThumbCanvas>
);

/* ------------------------- Variant B: three stages ------------------------ */

export const ThumbnailB: React.FC = () => (
  <ThumbCanvas
    glowA="rgba(245, 158, 11, 0.26)"
    glowB="rgba(52, 211, 153, 0.2)"
  >
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 58,
        width: 610,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <Kicker
        color={C.accentEmerald}
        border="rgba(52, 211, 153, 0.5)"
        bg="rgba(52, 211, 153, 0.12)"
      >
        One pipeline · three stages
      </Kicker>
      <div
        style={{
          marginTop: 26,
          fontSize: 124,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.05em",
          color: C.textPrimary,
          textShadow: "0 6px 0 rgba(0,0,0,0.35)",
        }}
      >
        PREDICT.
      </div>
      <div
        style={{
          fontSize: 124,
          fontWeight: 800,
          lineHeight: 0.92,
          letterSpacing: "-0.05em",
          color: C.accentWarm,
          textShadow: "0 0 40px rgba(245, 158, 11, 0.35)",
        }}
      >
        ALIGN.
      </div>
      <div
        style={{
          fontSize: 124,
          fontWeight: 800,
          lineHeight: 0.92,
          letterSpacing: "-0.05em",
          color: C.accentEmerald,
          textShadow: "0 0 40px rgba(52, 211, 153, 0.35)",
        }}
      >
        REASON.
      </div>
      <div
        style={{
          marginTop: 28,
          fontFamily: MONO,
          fontSize: 18,
          fontWeight: 600,
          letterSpacing: "0.04em",
          color: C.textSecondary,
        }}
      >
        Next-token prediction is the engine.
        <br />
        Demonstrations, preferences &amp; rewards steer it.
      </div>
    </div>

    {/* Right: stacked 3-stage cards (all above y=600) */}
    <div
      style={{
        position: "absolute",
        left: 706,
        top: 62,
        width: 516,
        display: "flex",
        flexDirection: "column",
        gap: 22,
      }}
    >
      {[
        {
          num: "01",
          title: "PRETRAINING",
          detail: "Trillions of tokens · next-token loss",
          tone: C.accent,
          border: "rgba(56, 189, 248, 0.55)",
          glow: "rgba(56, 189, 248, 0.14)",
          bars: [0.9, 0.72, 0.54, 0.4, 0.28],
        },
        {
          num: "02",
          title: "POST-TRAINING",
          detail: "Demonstrations · preferences · SFT",
          tone: C.accentWarm,
          border: "rgba(245, 158, 11, 0.55)",
          glow: "rgba(245, 158, 11, 0.14)",
          bars: [0.42, 0.58, 0.76, 0.9, 0.66],
        },
        {
          num: "03",
          title: "REASONING RL",
          detail: "Verifiable rewards · think step by step",
          tone: C.accentEmerald,
          border: "rgba(52, 211, 153, 0.55)",
          glow: "rgba(52, 211, 153, 0.14)",
          bars: [0.24, 0.38, 0.56, 0.78, 0.96],
        },
      ].map((stage) => (
        <div
          key={stage.num}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            padding: "20px 24px",
            borderRadius: 22,
            backgroundColor: "rgba(20, 30, 52, 0.92)",
            border: `2px solid ${stage.border}`,
            boxShadow: `0 0 34px ${stage.glow}`,
          }}
        >
          <div
            style={{
              fontFamily: MONO,
              fontSize: 44,
              fontWeight: 800,
              color: stage.tone,
              letterSpacing: "-0.04em",
              width: 66,
            }}
          >
            {stage.num}
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontSize: 30,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: C.textPrimary,
              }}
            >
              {stage.title}
            </div>
            <div
              style={{
                marginTop: 5,
                fontFamily: MONO,
                fontSize: 13,
                fontWeight: 600,
                color: C.textSecondary,
                whiteSpace: "nowrap",
              }}
            >
              {stage.detail}
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 4,
              height: 42,
            }}
          >
            {stage.bars.map((h, idx) => (
              <div
                key={idx}
                style={{
                  width: 7,
                  height: 42 * h,
                  borderRadius: 3,
                  backgroundColor: stage.tone,
                  opacity: 0.55 + idx * 0.09,
                }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  </ThumbCanvas>
);

/* ------------------------ Variant C: benchmark jump ----------------------- */

export const ThumbnailC: React.FC = () => (
  <ThumbCanvas
    glowA="rgba(52, 211, 153, 0.3)"
    glowB="rgba(245, 158, 11, 0.16)"
  >
    <div
      style={{
        position: "absolute",
        left: 56,
        top: 62,
        width: 600,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
      }}
    >
      <Kicker
        color={C.accentWarm}
        border="rgba(245, 158, 11, 0.5)"
        bg="rgba(245, 158, 11, 0.12)"
      >
        DeepSeek-R1 · pure RL
      </Kicker>
      <div
        style={{
          marginTop: 26,
          fontSize: 108,
          fontWeight: 800,
          lineHeight: 0.9,
          letterSpacing: "-0.05em",
          color: C.textPrimary,
          textShadow: "0 6px 0 rgba(0,0,0,0.35)",
        }}
      >
        RL MAKES
      </div>
      <div
        style={{
          fontSize: 112,
          fontWeight: 800,
          lineHeight: 0.92,
          letterSpacing: "-0.05em",
          color: C.accentEmerald,
          textShadow: "0 0 42px rgba(52, 211, 153, 0.4)",
        }}
      >
        IT REASON
      </div>
      <div
        style={{
          marginTop: 28,
          padding: "14px 20px",
          borderRadius: 16,
          backgroundColor: "rgba(20, 30, 52, 0.92)",
          border: "2px solid rgba(52, 211, 153, 0.4)",
          fontFamily: MONO,
          fontSize: 20,
          fontWeight: 700,
          color: C.textPrimary,
          lineHeight: 1.45,
        }}
      >
        AIME 2024 pass@1
        <br />
        <span style={{ color: C.textSecondary }}>15.6%</span>{" "}
        <span style={{ color: C.accentEmerald }}>→ 77.9%</span>
      </div>
      <div
        style={{
          marginTop: 22,
          fontFamily: MONO,
          fontSize: 15,
          fontWeight: 600,
          letterSpacing: "0.05em",
          color: C.textSecondary,
        }}
      >
        ZERO SFT COLD START · GRPO ON VERIFIABLE REWARDS
      </div>
    </div>

    {/* Right: AIME 2024 pass@1 bar jump (all above y=600) */}
    <svg
      width={540}
      height={520}
      viewBox="0 0 540 520"
      style={{ position: "absolute", left: 682, top: 60 }}
    >
      <defs>
        <linearGradient id="tc-rl" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="rgba(52,211,153,0.35)" />
          <stop offset="1" stopColor={C.accentEmerald} />
        </linearGradient>
      </defs>
      <text
        x={14}
        y={28}
        fontFamily={MONO}
        fontSize={15}
        fontWeight={700}
        letterSpacing="0.1em"
        fill={C.textSecondary}
      >
        AIME 2024 PASS@1
      </text>
      {[0, 1, 2, 3, 4].map((line) => (
        <line
          key={line}
          x1={18}
          y1={100 + line * 88}
          x2={486}
          y2={100 + line * 88}
          stroke="rgba(148,163,184,0.16)"
          strokeWidth={1.5}
        />
      ))}
      <line
        x1={18}
        y1={452}
        x2={486}
        y2={452}
        stroke="rgba(148,163,184,0.4)"
        strokeWidth={2}
      />

      {/* Base model bar: 15.6% */}
      <rect
        x={84}
        y={398}
        width={128}
        height={54}
        rx={10}
        fill="rgba(148,163,184,0.42)"
      />
      <text
        x={148}
        y={378}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={34}
        fontWeight={800}
        fill={C.textSecondary}
      >
        15.6%
      </text>
      <text
        x={148}
        y={484}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={14}
        fontWeight={700}
        fill={C.textSecondary}
      >
        BASE MODEL
      </text>

      {/* RL-trained bar: 77.9% */}
      <rect
        x={302}
        y={122}
        width={140}
        height={330}
        rx={14}
        fill="rgba(52,211,153,0.2)"
      />
      <rect
        x={310}
        y={130}
        width={124}
        height={322}
        rx={10}
        fill="url(#tc-rl)"
      />
      <text
        x={372}
        y={100}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={44}
        fontWeight={800}
        fill={C.accentEmerald}
      >
        77.9%
      </text>
      <text
        x={372}
        y={484}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={14}
        fontWeight={700}
        fill={C.accentEmerald}
      >
        R1-ZERO · PURE RL
      </text>

      {/* Jump arrow */}
      <path
        d="M 226 350 C 258 300, 274 262, 296 226"
        fill="none"
        stroke={C.accentWarm}
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path d="M 282 232 L 302 210 L 310 240 Z" fill={C.accentWarm} />
      <rect
        x={206}
        y={256}
        width={68}
        height={42}
        rx={12}
        fill="rgba(245,158,11,0.18)"
        stroke="rgba(245,158,11,0.6)"
        strokeWidth={1.5}
      />
      <text
        x={240}
        y={284}
        textAnchor="middle"
        fontFamily={MONO}
        fontSize={20}
        fontWeight={800}
        fill={C.accentWarm}
      >
        5×
      </text>
    </svg>
  </ThumbCanvas>
);

/**
 * Optional A/B/C thumbnail variants for YouTube Test & Compare (up to 3 total with `Thumbnail`).
 * Entries below are auto-registered as 1280x720 `<Still>`s in `src/Root.tsx` and rendered
 * to `out/thumbnail-*.png` by `scripts/render-thumbnails.mjs`.
 */
export const EXTRA_THUMBNAILS: ThumbnailVariant[] = [
  { id: "ThumbnailB", slug: "thumbnail-b", component: ThumbnailB },
  { id: "ThumbnailC", slug: "thumbnail-c", component: ThumbnailC },
];
