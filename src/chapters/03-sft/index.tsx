import React from "react";
import {
  AlertTriangle,
  BookOpen,
  Check,
  CheckCircle2,
  Layers,
  ShieldCheck,
  X,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Latex } from "../../ui/math";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ============================ Beat 1: SFT imitation ============================ */

const PROMPT_TOKENS = ["Explain", "photosynthesis", "to", "a", "10-year-old"];
const RESPONSE_TOKENS = [
  "Plants",
  "use",
  "sunlight",
  ",",
  "water",
  ",",
  "and",
  "air",
  "to",
  "make",
  "food",
  ".",
];

const PromptPanel: React.FC<{ maskP: number; scanP: number }> = ({ maskP, scanP }) => {
  const m = Math.max(0, Math.min(1, maskP));
  const scan = Math.max(0, Math.min(1, scanP));
  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 84,
        width: 660,
        height: 196,
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${m > 0.1 ? "rgba(251, 113, 133, 0.55)" : TOKENS.colors.border}`,
        boxShadow: "0 16px 38px rgba(0, 0, 0, 0.3)",
        padding: "22px 26px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: TOKENS.colors.textMuted,
          }}
        >
          PROMPT · x
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: TOKENS.colors.accentWarm,
          }}
        >
          user input
        </span>
      </div>
      <div
        style={{
          marginTop: 30,
          display: "flex",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        {PROMPT_TOKENS.map((tok) => (
          <span
            key={tok}
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 700,
              padding: "9px 14px",
              borderRadius: 12,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `1px solid ${TOKENS.colors.border}`,
              color: TOKENS.colors.textPrimary,
              position: "relative",
            }}
          >
            {tok}
          </span>
        ))}
      </div>

      {/* Reading scan sweep */}
      {scan > 0.01 && scan < 0.99 && m < 0.2 ? (
        <div
          style={{
            position: "absolute",
            left: interpolate(scan, [0, 1], [18, 560]),
            top: 60,
            width: 82,
            height: 112,
            borderRadius: 14,
            background:
              "linear-gradient(90deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.28) 50%, rgba(56,189,248,0) 100%)",
            borderLeft: `2px solid ${TOKENS.colors.accent}`,
            opacity: Math.sin(scan * Math.PI),
          }}
        />
      ) : null}

      {/* Loss mask overlay over prompt tokens */}
      {m > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 18,
            right: 18,
            top: 58,
            bottom: 14,
            borderRadius: 16,
            border: "1.5px dashed rgba(251, 113, 133, 0.75)",
            backgroundImage:
              "repeating-linear-gradient(-45deg, rgba(251,113,133,0.16) 0px, rgba(251,113,133,0.16) 8px, transparent 8px, transparent 16px)",
            backgroundColor: "rgba(251, 113, 133, 0.08)",
            opacity: m,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.1em",
              padding: "7px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(19, 27, 46, 0.94)",
              border: `1.5px solid ${TOKENS.colors.accentRose}`,
              color: TOKENS.colors.accentRose,
            }}
          >
            LOSS MASKED
          </span>
        </div>
      ) : null}
    </div>
  );
};

const HumanDemoCard: React.FC<{ glowP: number }> = ({ glowP }) => {
  const g = Math.max(0, Math.min(1, glowP));
  return (
    <div
      style={{
        position: "absolute",
        left: 990,
        top: 84,
        width: 660,
        height: 196,
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${g > 0.05 ? "rgba(52, 211, 153, 0.6)" : TOKENS.colors.border}`,
        boxShadow: `0 16px 38px rgba(0, 0, 0, 0.3), 0 0 ${44 * g}px ${TOKENS.colors.accentEmeraldGlow}`,
        padding: "22px 26px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: TOKENS.colors.textMuted,
          }}
        >
          HUMAN DEMO · y*
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.06em",
            color: TOKENS.colors.accentEmerald,
          }}
        >
          ideal response
        </span>
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: TOKENS.fonts.display,
          fontSize: 31,
          fontWeight: 600,
          lineHeight: 1.32,
          color: TOKENS.colors.textPrimary,
        }}
      >
        Plants use sunlight, water, and air to make food.
      </div>
      <div
        style={{
          marginTop: 12,
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 700,
          color: TOKENS.colors.accentEmerald,
          opacity: g,
        }}
      >
        <Check size={16} strokeWidth={3} />
        WRITTEN BY A PERSON · COPIED BY THE MODEL
      </div>
    </div>
  );
};

const CeilingChart: React.FC<{ frame: number; cue: number; fps: number }> = ({
  frame,
  cue,
  fps,
}) => {
  const drawP = progressBetween(frame, cue + 2, cue + 46);
  const popP = springAt(frame, fps, cue, { damping: 14, stiffness: 160, mass: 0.8 });
  const visible = frame >= cue - 1;
  if (!visible) {
    return null;
  }
  // Sample the saturating learning curve manually so SvgPathDraw can reveal it
  const pts = Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    const x = 36 + t * 596;
    // rises fast, levels off just below the ceiling line (y=56)
    const y = 206 - 140 * (1 - Math.exp(-3.4 * t));
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" L ");
  return (
    <div
      style={{
        position: "absolute",
        left: 960,
        top: 644,
        width: 700,
        height: 262,
        opacity: Math.max(0, Math.min(1, popP)),
        transform: `translateY(${interpolate(popP, [0, 1], [18, 0])}px)`,
      }}
    >
      <svg width={700} height={262} viewBox="0 0 700 262" style={{ overflow: "visible" }}>
        {/* axes */}
        <line x1={36} y1={218} x2={660} y2={218} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
        <line x1={36} y1={218} x2={36} y2={22} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
        <text
          x={44}
          y={36}
          fill={TOKENS.colors.textMuted}
          fontFamily={TOKENS.fonts.mono}
          fontSize={14}
          fontWeight={700}
          letterSpacing="0.1em"
        >
          QUALITY
        </text>
        <text
          x={656}
          y={242}
          textAnchor="end"
          fill={TOKENS.colors.textMuted}
          fontFamily={TOKENS.fonts.mono}
          fontSize={14}
          fontWeight={700}
          letterSpacing="0.1em"
        >
          TRAINING STEPS
        </text>

        {/* dashed ceiling */}
        <line
          x1={36}
          y1={62}
          x2={660}
          y2={62}
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={2.5}
          strokeDasharray="9 8"
          strokeLinecap="round"
        />
        <text
          x={46}
          y={48}
          textAnchor="start"
          fill={TOKENS.colors.accentWarm}
          fontFamily={TOKENS.fonts.mono}
          fontSize={15}
          fontWeight={800}
          letterSpacing="0.08em"
        >
          DEMO QUALITY CEILING
        </text>

        {/* learning curve stops just below the dashed ceiling */}
        <path
          d={`M ${pts}`}
          fill="none"
          stroke={TOKENS.colors.accent}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - drawP}
        />
        <circle
          cx={632}
          cy={206 - 140 * (1 - Math.exp(-3.4))}
          r={7}
          fill={TOKENS.colors.accent}
          opacity={drawP > 0.98 ? 1 : 0}
        />

        {/* warning callout bumping the ceiling */}
        <g
          transform={`translate(${640} ${62}) scale(${interpolate(popP, [0, 1], [0.6, 1])})`}
          opacity={Math.max(0, Math.min(1, popP))}
        >
          <circle cx={0} cy={0} r={22} fill="rgba(19,27,46,0.94)" stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
          <path
            d="M -9 6 L 0 -10 L 9 6 Z"
            fill="none"
            stroke={TOKENS.colors.accentRose}
            strokeWidth={2.6}
            strokeLinejoin="round"
          />
          <line x1={0} y1={-4} x2={0} y2={1} stroke={TOKENS.colors.accentRose} strokeWidth={2.6} strokeLinecap="round" />
        </g>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 70,
          top: 76,
          fontFamily: TOKENS.fonts.handwritten,
          fontSize: 36,
          fontWeight: 700,
          color: TOKENS.colors.accentRose,
          transform: "rotate(-3deg)",
          whiteSpace: "nowrap",
          opacity: Math.max(0, Math.min(1, springAt(frame, fps, cue + 26, { damping: 16, stiffness: 150 }))),
        }}
      >
        no way past the demos
      </div>
    </div>
  );
};

/* ============================ Beat 2: Data refinery ============================ */

const PILE_DOCS: Array<{
  x: number;
  y: number;
  rot: number;
  keep: boolean;
  tone: SemanticTone;
  tag: string;
}> = [
  { x: 150, y: 24, rot: -8, keep: false, tone: "amber", tag: "noisy" },
  { x: 252, y: 42, rot: 7, keep: true, tone: "emerald", tag: "good" },
  { x: 54, y: 98, rot: 5, keep: false, tone: "rose", tag: "dup" },
  { x: 190, y: 106, rot: -4, keep: false, tone: "neutral", tag: "forum" },
  { x: 320, y: 118, rot: 11, keep: false, tone: "amber", tag: "noisy" },
  { x: 98, y: 186, rot: -12, keep: true, tone: "emerald", tag: "good" },
  { x: 236, y: 196, rot: 3, keep: false, tone: "rose", tag: "leak" },
  { x: 356, y: 208, rot: -6, keep: false, tone: "neutral", tag: "spam" },
  { x: 28, y: 264, rot: 8, keep: false, tone: "amber", tag: "dup" },
  { x: 168, y: 286, rot: -3, keep: false, tone: "neutral", tag: "raw" },
  { x: 300, y: 292, rot: 10, keep: true, tone: "emerald", tag: "good" },
  { x: 92, y: 352, rot: -7, keep: false, tone: "rose", tag: "noisy" },
  { x: 252, y: 368, rot: 5, keep: false, tone: "amber", tag: "dup" },
  { x: 366, y: 372, rot: -10, keep: false, tone: "neutral", tag: "raw" },
  { x: 170, y: 420, rot: 2, keep: true, tone: "emerald", tag: "good" },
];

const REFINERY_GATES: Array<{
  label: string;
  sub: string;
  tone: SemanticTone;
  icon: React.ReactNode;
}> = [
  { label: "DEDUPE", sub: "duplicates", tone: "cyan", icon: <Layers size={28} /> },
  { label: "DECONTAMINATE", sub: "leaks", tone: "amber", icon: <ShieldCheck size={28} /> },
  { label: "VERIFY", sub: "quality", tone: "emerald", icon: <CheckCircle2 size={28} /> },
];

const DataRefineryBeat: React.FC<{
  frame: number;
  fps: number;
  qualityCue: number;
  demo0Cue: number;
  tuluCue: number;
  curationCue: number;
  behaviorCue: number;
  formatCue: number;
  reasoningCue: number;
  demo1Cue: number;
  shallowCue: number;
}> = ({
  frame,
  fps,
  qualityCue,
  demo0Cue,
  tuluCue,
  curationCue,
  behaviorCue,
  formatCue,
  reasoningCue,
  demo1Cue,
  shallowCue,
}) => {
  const qualityP = springAt(frame, fps, qualityCue, { damping: 15, stiffness: 150 });
  const cleanPulse = springAt(frame, fps, demo0Cue, { damping: 12, stiffness: 160 });
  const tuluP = springAt(frame, fps, tuluCue, { damping: 14, stiffness: 170 });
  const flowP = springAt(frame, fps, curationCue, { damping: 22, stiffness: 90 });
  const gate1 = springAt(frame, fps, curationCue + 4, { damping: 15, stiffness: 170 });
  const gate2 = springAt(frame, fps, curationCue + 14, { damping: 15, stiffness: 170 });
  const gate3 = springAt(frame, fps, curationCue + 24, { damping: 15, stiffness: 170 });
  const behaviorP = springAt(frame, fps, behaviorCue, { damping: 14, stiffness: 170 });
  const formatP = springAt(frame, fps, formatCue, { damping: 14, stiffness: 170 });
  const reasoningP = springAt(frame, fps, reasoningCue, { damping: 14, stiffness: 170 });
  const shallowP = springAt(frame, fps, demo1Cue, { damping: 15, stiffness: 150 });
  const stampP = springAt(frame, fps, shallowCue, { damping: 12, stiffness: 170, mass: 0.8 });
  const ruleOpacity = interpolate(shallowP, [0, 0.45], [1, 0], clamp);
  const flowClamped = Math.max(0, Math.min(1.15, flowP));
  const qualityDamped =
    frame >= qualityCue ? Math.sin((frame - qualityCue) * 0.55) * Math.exp(-(frame - qualityCue) / 28) : 0;

  return (
    <>
      {/* ---------- Tulu 3 recipe chip ---------- */}
      {tuluP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 90,
            top: 56,
            opacity: Math.min(1, tuluP),
            transform: `translateY(${interpolate(tuluP, [0, 1], [-12, 0])}px) scale(${interpolate(tuluP, [0, 1], [0.9, 1])})`,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 20px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            color: TOKENS.colors.accentEmerald,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.08em",
            boxShadow: `0 0 30px ${TOKENS.colors.accentEmeraldGlow}`,
            whiteSpace: "nowrap",
          }}
        >
          <BookOpen size={20} />
          TULU 3 · OPEN RECIPE
        </div>
      ) : null}

      {/* ---------- Balance scale badge ---------- */}
      <div
        style={{
          position: "absolute",
          left: 550,
          top: 44,
          width: 660,
          height: 122,
          borderRadius: 26,
          backgroundColor: "rgba(28, 40, 66, 0.9)",
          border: `1.5px solid ${TOKENS.colors.border}`,
          boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
          display: "flex",
          alignItems: "center",
          gap: 22,
          padding: "0 28px",
        }}
      >
        <svg width={160} height={92} viewBox="0 0 160 92" style={{ flexShrink: 0, overflow: "visible" }}>
          <line x1={80} y1={26} x2={80} y2={82} stroke={TOKENS.colors.textMuted} strokeWidth={4} strokeLinecap="round" />
          <line x1={56} y1={84} x2={104} y2={84} stroke={TOKENS.colors.textMuted} strokeWidth={4} strokeLinecap="round" />
          <g transform={`rotate(${interpolate(qualityP, [0, 1], [0, 11])} 80 26)`}>
            <line x1={16} y1={26} x2={144} y2={26} stroke={TOKENS.colors.textPrimary} strokeWidth={4} strokeLinecap="round" />
            <circle cx={80} cy={26} r={6} fill={TOKENS.colors.textPrimary} />
            {/* left pan = quantity block */}
            <line x1={16} y1={26} x2={16} y2={42} stroke={TOKENS.colors.textMuted} strokeWidth={2.5} />
            <path d="M 0 44 Q 16 58 32 44" fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={3} />
            <rect x={7} y={26} width={18} height={14} rx={3} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={2} />
            {/* right pan = quality gem */}
            <line x1={144} y1={26} x2={144} y2={42} stroke={TOKENS.colors.textMuted} strokeWidth={2.5} />
            <path d="M 128 44 Q 144 58 160 44" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
            <rect
              x={138}
              y={28}
              width={12}
              height={12}
              rx={2}
              transform="rotate(45 144 34)"
              fill={TONE_STYLES.emerald.bg}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2}
            />
          </g>
        </svg>

        <div style={{ position: "relative", flex: 1, height: 84 }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 4,
              opacity: interpolate(qualityP, [0, 0.35], [1, 0], clamp),
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOKENS.colors.textMuted,
              }}
            >
              DATA MIX · WHICH WINS?
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 26,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              quantity vs. quality
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 4,
              opacity: interpolate(qualityP, [0.3, 0.75], [0, 1], clamp),
              transform: `translateY(${interpolate(qualityP, [0.3, 1], [10, 0], clamp)}px)`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-0.01em",
                color: TOKENS.colors.accentEmerald,
                textShadow: `0 0 26px ${TOKENS.colors.accentEmeraldGlow}`,
              }}
            >
              QUALITY &gt; QUANTITY
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: TOKENS.colors.textMuted,
              }}
            >
              a small clean set beats a huge noisy pile
            </span>
          </div>
        </div>
      </div>

      {/* ---------- RAW DATA pile ---------- */}
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 232,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: TOKENS.colors.textMuted,
        }}
      >
        RAW DATA
        <span style={{ marginLeft: 12, color: TOKENS.colors.accentWarm }}>huge pile</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 90,
          top: 266,
          width: 480,
          height: 484,
          transformOrigin: "center 60%",
          transform: `rotate(${interpolate(qualityP, [0, 1], [0, -1.5]) + qualityDamped * 1.6}deg)`,
        }}
      >
        {PILE_DOCS.map((doc, i) => {
          const dropDelay = i * 0.9;
          const localFlow = Math.max(0, Math.min(1, flowClamped - 0.05 - i * 0.015));
          const keep = doc.keep;
          const translateX = keep ? interpolate(localFlow, [0, 1], [0, 90 + (i % 3) * 22]) : 0;
          const translateY = keep
            ? interpolate(localFlow, [0, 1], [0, -16])
            : interpolate(localFlow, [0.05, 1], [0, 95 + ((i + dropDelay) % 4) * 24]);
          const opacity = interpolate(localFlow, [0, 0.55, 1], [1, 1, 0], clamp);
          const cardOpacity = flowP <= 0.001 ? 1 : opacity;
          const ts = TONE_STYLES[doc.tone];
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: doc.x,
                top: doc.y,
                width: 112,
                height: 74,
                borderRadius: 12,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `1.5px solid ${ts.border}`,
                boxShadow: "0 8px 18px rgba(0,0,0,0.28)",
                transform: `translate(${translateX}px, ${translateY}px) rotate(${doc.rot + (keep ? 0 : localFlow * (i % 2 === 0 ? 22 : -20))}deg)`,
                opacity: cardOpacity,
                padding: "9px 10px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: 999, backgroundColor: ts.main }} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.04em",
                    color: ts.main,
                  }}
                >
                  {doc.tag}
                </span>
              </div>
              <div style={{ marginTop: 8, height: 4, width: "80%", borderRadius: 2, backgroundColor: "rgba(255,255,255,0.18)" }} />
              <div style={{ marginTop: 5, height: 4, width: "60%", borderRadius: 2, backgroundColor: "rgba(255,255,255,0.12)" }} />
              <div style={{ marginTop: 5, height: 4, width: "70%", borderRadius: 2, backgroundColor: "rgba(255,255,255,0.09)" }} />
            </div>
          );
        })}
      </div>

      {/* ---------- Refinery gates ---------- */}
      <svg
        width={1760}
        height={972}
        viewBox="0 0 1760 972"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <line
          x1={578}
          y1={516}
          x2={1252}
          y2={516}
          stroke="rgba(255,255,255,0.16)"
          strokeWidth={2.5}
          strokeDasharray="6 7"
        />
        <line
          x1={578}
          y1={516}
          x2={interpolate(Math.min(1, flowClamped), [0, 1], [578, 646])}
          y2={516}
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={flowClamped > 0.02 ? 1 : 0}
        />
        <line
          x1={1124}
          y1={516}
          x2={interpolate(Math.min(1, flowClamped), [0, 1], [1124, 1252])}
          y2={516}
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={3.5}
          strokeLinecap="round"
          opacity={flowClamped > 0.02 ? 1 : 0}
        />
        {/* chevrons in the gaps between gates */}
        {[796, 956].map((gx, idx) => (
          <path
            key={gx}
            d={`M ${gx} 508 L ${gx + 8} 516 L ${gx} 524`}
            fill="none"
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={Math.max(0, Math.min(1, (idx === 0 ? gate1 : gate2) * 1.2))}
          />
        ))}
        {/* arrowheads into gates and stack */}
        <polygon
          points="646,516 634,509 634,523"
          fill={TOKENS.colors.accentEmerald}
          opacity={Math.max(0, Math.min(1, flowClamped * 2))}
        />
        <polygon
          points="1252,516 1240,509 1240,523"
          fill={TOKENS.colors.accentEmerald}
          opacity={Math.max(0, Math.min(1, (flowClamped - 0.5) * 2))}
        />
      </svg>

      {REFINERY_GATES.map((gate, i) => {
        const gP = i === 0 ? gate1 : i === 1 ? gate2 : gate3;
        const left = 650 + i * 160;
        const ts = TONE_STYLES[gate.tone];
        const lit = Math.max(0, Math.min(1, gP));
        return (
          <div
            key={gate.label}
            style={{
              position: "absolute",
              left,
              top: 386,
              width: 140,
              height: 260,
              borderRadius: 22,
              border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
              backgroundColor: "rgba(23, 33, 56, 0.55)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 22,
                backgroundColor: ts.bg,
                border: `2px solid ${ts.main}`,
                boxShadow: `0 0 34px ${ts.glow}, inset 0 0 26px rgba(0,0,0,0.18)`,
                opacity: lit,
                transform: `scale(${interpolate(gP, [0, 1], [0.86, 1])})`,
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                padding: "16px 10px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: lit,
                transform: `translateY(${interpolate(gP, [0, 1], [11, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: ts.main,
                }}
              >
                STEP {i + 1}
              </span>
              <span
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 999,
                  backgroundColor: "rgba(19,27,46,0.62)",
                  border: `1.5px solid ${ts.border}`,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: ts.main,
                }}
              >
                {gate.icon}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12.5,
                  fontWeight: 800,
                  letterSpacing: "0.03em",
                  color: TOKENS.colors.textPrimary,
                  textAlign: "center",
                  lineHeight: 1.25,
                  minHeight: 32,
                  display: "flex",
                  alignItems: "center",
                }}
              >
                {gate.label}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                {gate.sub}
              </span>
            </div>
          </div>
        );
      })}

      {/* ---------- Flowing / rejected documents ---------- */}
      {[0, 1, 2].map((i) => {
        const start = curationCue + 34 + i * 16;
        const tp = progressBetween(frame, start, start + 62);
        if (frame < start || tp >= 1) {
          return null;
        }
        return (
          <div
            key={`flow-${i}`}
            style={{
              position: "absolute",
              left: interpolate(tp, [0, 1], [566, 1236]),
              top: 502,
              width: 42,
              height: 28,
              borderRadius: 8,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
              boxShadow: `0 0 18px ${TOKENS.colors.accentEmeraldGlow}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Check size={15} color={TOKENS.colors.accentEmerald} strokeWidth={3} />
          </div>
        );
      })}
      {[0, 1, 2, 3].map((i) => {
        const start = curationCue + 22 + i * 10;
        const drop = progressBetween(frame, start, start + 46);
        if (frame < start || drop >= 1) {
          return null;
        }
        const gx = [706, 764, 872, 1002][i];
        return (
          <div
            key={`reject-${i}`}
            style={{
              position: "absolute",
              left: gx + interpolate(drop, [0, 1], [0, i % 2 === 0 ? -26 : 26]),
              top: interpolate(drop, [0, 1], [612, 800]),
              width: 30,
              height: 22,
              borderRadius: 6,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `1.5px solid ${TOKENS.colors.accentRose}`,
              transform: `rotate(${interpolate(drop, [0, 1], [0, i % 2 === 0 ? -70 : 70])}deg)`,
              opacity: interpolate(drop, [0, 0.75, 1], [1, 1, 0], clamp),
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <X size={14} color={TOKENS.colors.accentRose} strokeWidth={3.2} />
          </div>
        );
      })}

      {/* ---------- CLEAN SET stack ---------- */}
      <div
        style={{
          position: "absolute",
          left: 1272,
          top: 336,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: TOKENS.colors.textMuted,
          width: 320,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>CLEAN SET</span>
        <span style={{ color: TOKENS.colors.accentEmerald }}>small</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: 1272,
          top: 392,
          width: 330,
          height: 330,
          transform: `scale(${interpolate(cleanPulse, [0, 0.5, 1], [1, 1.045, 1])})`,
          transformOrigin: "center center",
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const topCard = i === 0;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: 16 + i * 6,
                top: 26 + (4 - i) * 24,
                width: 280,
                height: 88,
                borderRadius: 16,
                backgroundColor: topCard ? TOKENS.colors.surfaceElevated : TOKENS.colors.surface,
                border: `1.5px solid ${topCard ? "rgba(52, 211, 153, 0.65)" : TONE_STYLES.emerald.border}`,
                boxShadow: topCard
                  ? `0 0 ${22 + 22 * Math.min(1, cleanPulse)}px ${TOKENS.colors.accentEmeraldGlow}, 0 12px 26px rgba(0,0,0,0.3)`
                  : "0 8px 20px rgba(0,0,0,0.26)",
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "0 18px",
              }}
            >
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Check size={19} color={TOKENS.colors.accentEmerald} strokeWidth={3} />
              </span>
              <span style={{ flex: 1 }}>
                <span
                  style={{
                    display: "block",
                    height: 7,
                    width: "82%",
                    borderRadius: 4,
                    backgroundColor: topCard ? "rgba(248,250,252,0.8)" : "rgba(255,255,255,0.35)",
                  }}
                />
                <span
                  style={{
                    display: "block",
                    marginTop: 8,
                    height: 6,
                    width: "62%",
                    borderRadius: 4,
                    backgroundColor: topCard ? "rgba(52,211,153,0.55)" : "rgba(255,255,255,0.18)",
                  }}
                />
              </span>
              {topCard ? (
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  CURATED
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* ---------- Rule strip (bottom) ---------- */}
      {ruleOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 250,
            top: 760,
            width: 1260,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
            opacity: ruleOpacity,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: TOKENS.colors.textMuted,
              marginRight: 4,
            }}
          >
            THE PRACTICAL RULE
          </span>
          {[
            { label: "SHOW BEHAVIOR", tone: "cyan" as SemanticTone, p: behaviorP },
            { label: "IN THE FORMAT", tone: "amber" as SemanticTone, p: formatP },
            { label: "WITH REASONING", tone: "emerald" as SemanticTone, p: reasoningP },
          ].map((pill) => {
            const ts = TONE_STYLES[pill.tone];
            return (
              <span
                key={pill.label}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "12px 20px",
                  borderRadius: 999,
                  backgroundColor: ts.bg,
                  border: `1.5px solid ${ts.border}`,
                  color: ts.main,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  opacity: Math.max(0, Math.min(1, pill.p)),
                  transform: `translateY(${interpolate(pill.p, [0, 1], [14, 0])}px) scale(${interpolate(pill.p, [0, 1], [0.9, 1])})`,
                  whiteSpace: "nowrap",
                }}
              >
                <Check size={18} strokeWidth={3} />
                {pill.label}
              </span>
            );
          })}
        </div>
      ) : null}

      {/* ---------- Shallow demo reveal ---------- */}
      {shallowP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 410,
            top: 704,
            width: 940,
            height: 196,
            opacity: Math.max(0, Math.min(1, shallowP)),
            transform: `translateY(${interpolate(shallowP, [0, 1], [26, 0])}px) scale(${interpolate(shallowP, [0, 1], [0.96, 1])})`,
            transformOrigin: "center bottom",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 26,
              backgroundColor: "rgba(28, 40, 66, 0.95)",
              border: "1.5px solid rgba(251, 113, 133, 0.5)",
              boxShadow: `0 18px 44px rgba(0,0,0,0.36), 0 0 34px rgba(251, 113, 133, 0.16)`,
            }}
          />
          {/* Left: shallow demo text */}
          <div style={{ position: "absolute", left: 28, top: 22, width: 520 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TOKENS.colors.accentRose,
              }}
            >
              SHALLOW DEMO
            </span>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 27,
                fontWeight: 600,
                lineHeight: 1.3,
                color: TOKENS.colors.textPrimary,
              }}
            >
              “Photosynthesis is when plants make food.”
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.05em",
                color: TOKENS.colors.textMuted,
              }}
            >
              polished wording · missing reasoning
            </div>
          </div>

          {/* Middle: hollow reasoning center */}
          <div
            style={{
              position: "absolute",
              left: 572,
              top: 34,
              width: 136,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <svg width={110} height={110} viewBox="0 0 110 110">
              <circle
                cx={55}
                cy={55}
                r={42}
                fill="rgba(251,113,133,0.06)"
                stroke={TOKENS.colors.accentRose}
                strokeWidth={3}
                strokeDasharray="9 8"
              />
              <circle cx={55} cy={55} r={19} fill="rgba(19,27,46,0.8)" stroke="rgba(251,113,133,0.45)" strokeWidth={2} />
              <text
                x={55}
                y={61}
                textAnchor="middle"
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
                fontWeight={800}
              >
                ∅
              </text>
            </svg>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentRose,
              }}
            >
              HOLLOW CENTER
            </span>
          </div>

          {/* Right: stamp */}
          <div
            style={{
              position: "absolute",
              right: 26,
              top: 58,
              transform: `rotate(-4deg) scale(${interpolate(stampP, [0, 1], [1.4, 1])})`,
              opacity: Math.max(0, Math.min(1, stampP)),
              display: "inline-flex",
              alignItems: "center",
              gap: 9,
              padding: "13px 20px",
              borderRadius: 14,
              border: `3px solid ${TOKENS.colors.accentRose}`,
              backgroundColor: "rgba(251, 113, 133, 0.14)",
              color: TOKENS.colors.accentRose,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.06em",
              boxShadow: `0 0 32px ${TOKENS.colors.accentRoseGlow}`,
              whiteSpace: "nowrap",
            }}
          >
            <AlertTriangle size={22} />
            CONFIDENT, NOT CORRECT
          </div>
        </div>
      ) : null}
    </>
  );
};

/* ============================ Chapter 03 ============================ */

export const SftChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [imitationClip, refineryClip] = clips;

  /* ---------- Beat 1: imitation + masked loss + ceiling ---------- */
  const beat1 = clipRange(imitationClip, chapter.startFrame, 0, chapter.durationInFrames);
  const imitationCue = cueFrame(
    imitationClip,
    "imitation",
    Math.round(beat1.duration * 0.05),
    chapter.startFrame
  );
  const readsCue = cueFrame(
    imitationClip,
    "reads",
    Math.round(beat1.duration * 0.21),
    chapter.startFrame
  );
  const pushedCue = cueFrame(
    imitationClip,
    "pushed",
    Math.round(beat1.duration * 0.3),
    chapter.startFrame
  );
  const formatCue = cueFrame(
    imitationClip,
    "format",
    Math.round(beat1.duration * 0.56),
    chapter.startFrame
  );
  const ceilingCue = cueFrame(
    imitationClip,
    "ceiling",
    Math.round(beat1.duration * 0.8),
    chapter.startFrame
  );

  const beat1Window = sceneWindow(frame, beat1.start, beat1.end, { fadeInFrames: 0 });
  const copyP = springAt(frame, fps, imitationCue, { damping: 18, stiffness: 130 });
  const readsP = springAt(frame, fps, readsCue, { damping: 18, stiffness: 140 });
  const pushedP = springAt(frame, fps, pushedCue, { damping: 18, stiffness: 140 });
  const formatP = springAt(frame, fps, formatCue, { damping: 16, stiffness: 150 });
  const ceilingP = springAt(frame, fps, ceilingCue, { damping: 16, stiffness: 150 });

  const copyDraw = progressBetween(frame, imitationCue, imitationCue + 22);

  /* ---------- Beat 2: data refinery ---------- */
  const beat2 = clipRange(refineryClip, chapter.startFrame, 0, chapter.durationInFrames);
  const qualityCue = cueFrame(
    refineryClip,
    "quality",
    Math.round(beat2.duration * 0.06),
    chapter.startFrame
  );
  const demo0Cue = cueFrame(
    refineryClip,
    "demonstrations",
    Math.round(beat2.duration * 0.19),
    chapter.startFrame,
    0
  );
  const tuluCue = cueFrame(
    refineryClip,
    "tulu",
    Math.round(beat2.duration * 0.33),
    chapter.startFrame
  );
  const curationCue = cueFrame(
    refineryClip,
    "curation",
    Math.round(beat2.duration * 0.37),
    chapter.startFrame
  );
  const behaviorCue = cueFrame(
    refineryClip,
    "behavior",
    Math.round(beat2.duration * 0.6),
    chapter.startFrame
  );
  const format2Cue = cueFrame(
    refineryClip,
    "format",
    Math.round(beat2.duration * 0.65),
    chapter.startFrame
  );
  const reasoningCue = cueFrame(
    refineryClip,
    "reasoning",
    Math.round(beat2.duration * 0.71),
    chapter.startFrame
  );
  const demo1Cue = cueFrame(
    refineryClip,
    "demonstrations",
    Math.round(beat2.duration * 0.8),
    chapter.startFrame,
    1
  );
  const shallowCue = cueFrame(
    refineryClip,
    "shallow",
    Math.round(beat2.duration * 0.9),
    chapter.startFrame
  );
  const beat2Window = sceneWindow(frame, beat2.start, beat2.end, {
    keepAtEnd: true,
    fadeInFrames: 0,
  });

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* ---------- Beat 1 SFX ---------- */}
      <Sfx name="page-turn" from={imitationCue} volume={0.22} />
      <Sfx name="click-subtle" from={readsCue} volume={0.16} />
      <Sfx name="slide" from={pushedCue} volume={0.18} />
      <Sfx name="click-subtle" from={formatCue} volume={0.18} />
      <Sfx name="thud-low" from={ceilingCue} volume={0.22} />

      {/* ---------- Beat 2 SFX ---------- */}
      <Sfx name="scale-up" from={qualityCue} volume={0.2} />
      <Sfx name="pop-in" from={demo0Cue} volume={0.18} />
      <Sfx name="pop-in" from={tuluCue} volume={0.18} />
      <Sfx name="ping-radar" from={curationCue} volume={0.16} />
      <Sfx name="data-blip" from={curationCue + 6} volume={0.16} />
      <Sfx name="click-subtle" from={behaviorCue} volume={0.16} />
      <Sfx name="click-subtle" from={format2Cue} volume={0.16} />
      <Sfx name="click-subtle" from={reasoningCue} volume={0.16} />
      <Sfx name="slide" from={demo1Cue} volume={0.18} />
      <Sfx name="error-buzz" from={shallowCue} volume={0.14} durationInFrames={26} />

      {/* ================= Beat 1 ================= */}
      <SceneBeat window={beat1Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <PromptPanel maskP={formatP} scanP={progressBetween(frame, readsCue, readsCue + 32)} />
          <HumanDemoCard glowP={copyP} />

          {/* Copy arrow from human demo down into the response lane */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
          >
            <path
              d="M 1320 280 C 1320 330, 1320 322, 1320 362"
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={4}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - copyDraw}
            />
            {copyDraw > 0.9 ? (
              <polygon points="1320,374 1309,356 1331,356" fill={TOKENS.colors.accentEmerald} />
            ) : null}
          </svg>

          {/* Model response lane */}
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 376,
              width: 1540,
              height: 252,
              borderRadius: 26,
              backgroundColor: "rgba(28, 40, 66, 0.82)",
              border: `1.5px solid ${formatP > 0.1 ? "rgba(56, 189, 248, 0.55)" : TOKENS.colors.border}`,
              boxShadow: `0 16px 40px rgba(0,0,0,0.3), 0 0 ${38 * Math.min(1, formatP)}px ${TOKENS.colors.accentGlow}`,
              padding: "22px 28px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                MODEL RESPONSE · ŷ
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.accentEmerald,
                    opacity: Math.max(0, Math.min(1, copyP)),
                  }}
                >
                  IMITATE THE DEMO
                </span>
                {formatP > 0.01 ? (
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      padding: "5px 14px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      color: TOKENS.colors.accent,
                      opacity: Math.min(1, formatP),
                    }}
                  >
                    LOSS APPLIED
                  </span>
                ) : null}
              </span>
            </div>

            <div
              style={{
                marginTop: 34,
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 10,
              }}
            >
              {RESPONSE_TOKENS.map((tok, i) => {
                const cue = i < 2 ? imitationCue : pushedCue;
                const start = i < 2 ? imitationCue + i * 8 : pushedCue + (i - 2) * 7;
                const p = springAt(frame, fps, start, { damping: 16, stiffness: 180 });
                const shown = frame >= cue ? Math.max(0, Math.min(1.08, p)) : 0;
                const lossLit = formatP > 0.1;
                return (
                  <span
                    key={`${tok}-${i}`}
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 27,
                      fontWeight: 800,
                      padding: "9px 15px",
                      borderRadius: 12,
                      backgroundColor: lossLit ? TONE_STYLES.cyan.bg : TOKENS.colors.surfaceElevated,
                      border: `1.5px solid ${lossLit ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                      color: lossLit ? TOKENS.colors.accent : TOKENS.colors.textPrimary,
                      boxShadow: lossLit ? `0 0 18px ${TOKENS.colors.accentGlow}` : "none",
                      opacity: Math.max(0, Math.min(1, shown)),
                      transform: `translateY(${interpolate(shown, [0, 1], [14, 0])}px) scale(${interpolate(shown, [0, 1], [0.9, 1])})`,
                      whiteSpace: "pre",
                    }}
                  >
                    {tok}
                  </span>
                );
              })}
              <span
                style={{
                  width: 4,
                  height: 36,
                  marginLeft: 2,
                  borderRadius: 2,
                  backgroundColor: TOKENS.colors.accent,
                  opacity: Math.floor(frame / 14) % 2 === 0 ? 0.9 : 0.2,
                }}
              />
            </div>
          </div>

          {/* Bottom-left: response-only loss equation */}
          {formatP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 662,
                width: 800,
                opacity: Math.max(0, Math.min(1, formatP)),
                transform: `translateY(${interpolate(formatP, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                RESPONSE-ONLY LOSS · FORMAT, TONE, STRUCTURE
              </div>
              <div style={{ marginTop: 14 }}>
                <Latex
                  tex={String.raw`\mathcal{L} = -\sum_{t} \log p_\theta(y_t \mid x, y_{<t})`}
                  display
                  size={42}
                  align="left"
                />
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                }}
              >
                <span style={{ color: TOKENS.colors.accentRose }}>x = prompt tokens · masked</span>
                <span style={{ color: TOKENS.colors.accent }}>y = response tokens · trained</span>
              </div>
            </div>
          ) : null}

          {/* Bottom-right: demo-quality ceiling chart */}
          {ceilingP > 0.01 ? (
            <CeilingChart frame={frame} cue={ceilingCue} fps={fps} />
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= Beat 2 ================= */}
      <SceneBeat window={beat2Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <DataRefineryBeat
            frame={frame}
            fps={fps}
            qualityCue={qualityCue}
            demo0Cue={demo0Cue}
            tuluCue={tuluCue}
            curationCue={curationCue}
            behaviorCue={behaviorCue}
            formatCue={format2Cue}
            reasoningCue={reasoningCue}
            demo1Cue={demo1Cue}
            shallowCue={shallowCue}
          />
        </div>
      </SceneBeat>
    </Stage>
  );
};
