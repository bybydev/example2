import React from "react";
import { AlertTriangle, Check, ShieldCheck, X } from "lucide-react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const FRAME_W = 1720;

/* ------------------------------------------------------------------ */
/* Paragraph 8 — Shape, Not Truth                                      */
/* ------------------------------------------------------------------ */

const ShapeTruthBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { fadeInFrames: 0 });

  const truthCue = cueFrame(clip, "truth", 94, chapterStartFrame);
  const factuallyCue = cueFrame(clip, "factually", 330, chapterStartFrame);
  const finishesCue = cueFrame(clip, "finishes", 652, chapterStartFrame);
  const handleCue = cueFrame(clip, "handle", 740, chapterStartFrame);

  const truthSpring = springAt(frame, fps, truthCue, { damping: 13, stiffness: 200, mass: 0.7 });
  const truthGlow = fadeIn(frame, truthCue, 8);
  const liveLayers = frame >= truthCue;

  const flipped = frame >= factuallyCue + 3;
  const flipFlash = frame >= factuallyCue ? 1 - progressBetween(frame, factuallyCue, factuallyCue + 20) : 0;
  const counterLabelOpacity = fadeIn(frame, factuallyCue + 4, 10);

  const finishesProgress = progressBetween(frame, finishesCue, finishesCue + 18);
  const truncated = frame >= finishesCue + 4;
  const railBreak = progressBetween(frame, finishesCue + 2, finishesCue + 18);

  const handleSpring = springAt(frame, fps, handleCue, { damping: 15, stiffness: 170, mass: 0.8 });

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
        {/* Valid JSON response card */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 104,
            width: 780,
            height: 334,
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${truncated ? TONE_STYLES.rose.main : TONE_STYLES.cyan.border}`,
            boxShadow: truncated
              ? `0 0 34px ${TONE_STYLES.rose.glow}, 0 18px 40px rgba(0,0,0,0.4)`
              : `0 0 30px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0,0,0,0.4)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 18px",
              backgroundColor: "rgba(255,255,255,0.03)",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              response.json
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                color: truncated ? TONE_STYLES.rose.main : TONE_STYLES.emerald.main,
                backgroundColor: truncated ? TONE_STYLES.rose.bg : TONE_STYLES.emerald.bg,
                border: `1px solid ${truncated ? TONE_STYLES.rose.border : TONE_STYLES.emerald.border}`,
                borderRadius: 999,
                padding: "3px 10px",
              }}
            >
              {truncated ? <X size={13} strokeWidth={3} /> : <Check size={13} strokeWidth={3} />}
              {truncated ? "INCOMPLETE" : "SCHEMA-VALID"}
            </span>
          </div>

          <div
            style={{
              padding: "18px 24px",
              display: "flex",
              flexDirection: "column",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 25,
              lineHeight: 1.62,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "pre",
            }}
          >
            <span>{"{"}</span>
            <span>
              {'  "'}
              <span style={{ color: TONE_STYLES.cyan.main }}>sentiment</span>
              {'": '}
              {truncated ? (
                <span style={{ color: TOKENS.colors.textMuted }}>…</span>
              ) : (
                <span
                  style={{
                    display: "inline-block",
                    padding: "0 6px",
                    borderRadius: 6,
                    fontWeight: 800,
                    color: flipped ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                    backgroundColor: flipped
                      ? `rgba(251,113,133,${0.16 + flipFlash * 0.24})`
                      : "transparent",
                    textDecoration: flipped ? "underline wavy" : "none",
                    textUnderlineOffset: 6,
                  }}
                >
                  "{flipped ? "negative" : "positive"}"
                </span>
              )}
              {truncated ? null : ","}
            </span>
            <span>
              {'  "'}
              <span style={{ color: TONE_STYLES.cyan.main }}>confidence</span>
              {': '}
              {truncated ? (
                <span style={{ color: TONE_STYLES.rose.main, fontWeight: 800 }}>▌</span>
              ) : (
                <span style={{ color: TOKENS.colors.textPrimary }}>0.91</span>
              )}
            </span>
            {truncated ? null : <span>{"}"}</span>}
          </div>
        </div>

        {/* Layer pills (shape vs. content) */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 456,
            width: 780,
            display: "flex",
            gap: 16,
            opacity: truthGlow,
            transform: `translateY(${interpolate(truthSpring, [0, 1], [16, 0])}px)`,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "10px 16px",
              borderRadius: 14,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <Check size={20} strokeWidth={3} color={TONE_STYLES.cyan.main} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TONE_STYLES.cyan.main,
                }}
              >
                SHAPE LAYER
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                keys + types locked
              </span>
            </div>
          </div>
          <div
            style={{
              flex: 1,
              padding: "10px 16px",
              borderRadius: 14,
              backgroundColor: TONE_STYLES.amber.bg,
              border: `1.5px solid ${TONE_STYLES.amber.border}`,
              display: "flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <AlertTriangle size={20} strokeWidth={2.6} color={TONE_STYLES.amber.main} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                CONTENT LAYER
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                values chosen by the model
              </span>
            </div>
          </div>
        </div>

        {/* Factual counterexample note */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 534,
            width: 780,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: counterLabelOpacity,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TONE_STYLES.rose.main,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `1px solid ${TONE_STYLES.rose.border}`,
              borderRadius: 999,
              padding: "5px 12px",
            }}
          >
            valid enum · factually wrong
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            review: “Loved it!” → “negative”
          </span>
        </div>

        {/* Grammar rail */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 588,
            width: 780,
            height: 84,
            opacity: liveLayers ? 1 : 0,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 8,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: truncated ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
              }}
            >
              GRAMMAR RAIL
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: TONE_STYLES.rose.main,
                opacity: truncated ? 1 : 0,
              }}
            >
              unfinished · object never closes
            </span>
          </div>
          <svg width={780} height={34} viewBox="0 0 780 34" style={{ overflow: "visible" }}>
            <line
              x1={0}
              y1={16}
              x2={780}
              y2={16}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth={3}
              strokeDasharray="6 8"
            />
            <line
              x1={0}
              y1={16}
              x2={interpolate(railBreak, [0, 1], [780, 520])}
              y2={16}
              stroke={truncated ? TONE_STYLES.rose.main : TONE_STYLES.cyan.main}
              strokeWidth={4}
              strokeLinecap="round"
            />
            {truncated ? (
              <g opacity={railBreak}>
                <line x1={520} y1={8} x2={544} y2={24} stroke={TONE_STYLES.rose.main} strokeWidth={4} />
                <line x1={544} y1={8} x2={520} y2={24} stroke={TONE_STYLES.rose.main} strokeWidth={4} />
              </g>
            ) : (
              <circle cx={780} cy={16} r={6} fill={TONE_STYLES.cyan.main} />
            )}
          </svg>
        </div>

        {/* SHAPE ✓ stamp */}
        <div
          style={{
            position: "absolute",
            left: 952,
            top: 128,
            width: 344,
            height: 132,
            borderRadius: 22,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `2.5px solid ${TONE_STYLES.emerald.main}`,
            boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
          }}
        >
          <Check size={48} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 46,
              fontWeight: 800,
              letterSpacing: "-0.01em",
              color: TONE_STYLES.emerald.main,
            }}
          >
            SHAPE ✓
          </span>
        </div>

        {/* TRUTH ? stamp */}
        <div
          style={{
            position: "absolute",
            left: 1328,
            top: 140,
            width: 336,
            height: 116,
            borderRadius: 22,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `2.5px solid ${TONE_STYLES.amber.main}`,
            boxShadow: `0 0 36px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            opacity: truthSpring,
            transform: `scale(${interpolate(truthSpring, [0, 1], [1.22, 1])}) rotate(${interpolate(
              truthSpring,
              [0, 1],
              [-5, -1.5]
            )}deg)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 42,
              fontWeight: 800,
              color: TONE_STYLES.amber.main,
            }}
          >
            TRUTH ?
          </span>
        </div>

        {/* Handwritten caption */}
        <div
          style={{
            position: "absolute",
            left: 960,
            top: 320,
            width: 680,
            opacity: fadeIn(frame, truthCue + 6, 12),
            transform: "rotate(-2deg)",
            transformOrigin: "left top",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 50,
              fontWeight: 700,
              lineHeight: 1.05,
              color: TOKENS.colors.accentWarm,
            }}
          >
            shape can be right while content is wrong
          </div>
        </div>

        {/* Hard stops: max_tokens chip */}
        <div
          style={{
            position: "absolute",
            left: 452,
            top: 150,
            display: "flex",
            alignItems: "center",
            gap: 8,
            padding: "8px 14px",
            borderRadius: 12,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.rose.main}`,
            boxShadow: `0 0 22px ${TONE_STYLES.rose.glow}`,
            opacity: finishesProgress,
            transform: `translateY(${interpolate(finishesProgress, [0, 1], [12, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 800,
              color: TONE_STYLES.rose.main,
            }}
          >
            max_tokens hit
          </span>
        </div>

        {/* Stop-reason panels */}
        <div
          style={{
            position: "absolute",
            left: 80,
            top: 690,
            width: 640,
            height: 156,
            padding: "20px 24px",
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.emerald.main}`,
            boxShadow: `0 0 28px ${TONE_STYLES.emerald.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 10,
            opacity: handleSpring,
            transform: `translateX(${interpolate(handleSpring, [0, 1], [-32, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Check size={28} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 800,
                color: TONE_STYLES.emerald.main,
              }}
            >
              finish_reason: "end_turn"
            </span>
          </div>
          <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
            grammar closed cleanly — safe to parse
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            left: 752,
            top: 690,
            width: 640,
            height: 156,
            padding: "20px 24px",
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.rose.main}`,
            boxShadow: `0 0 28px ${TONE_STYLES.rose.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 10,
            opacity: handleSpring,
            transform: `translateX(${interpolate(handleSpring, [0, 1], [32, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <X size={28} strokeWidth={3.2} color={TONE_STYLES.rose.main} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 800,
                color: TONE_STYLES.rose.main,
              }}
            >
              finish_reason: "max_tokens"
            </span>
          </div>
          <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
            grammar unfinished — handle explicitly
          </span>
        </div>

        <div
          style={{
            position: "absolute",
            left: 1424,
            top: 716,
            width: 280,
            opacity: handleSpring,
            transform: "rotate(-3deg)",
            transformOrigin: "left center",
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 46,
            fontWeight: 700,
            lineHeight: 1.02,
            color: TOKENS.colors.accentWarm,
          }}
        >
          parse only on end_turn
        </div>
      </div>
    </SceneBeat>
  );
};

/* ------------------------------------------------------------------ */
/* Paragraph 9 — The Schema Subset Trap                                */
/* ------------------------------------------------------------------ */

type MatrixState = "enforced" | "rejected" | "ignored" | "silent";

type MatrixCell = {
  state: MatrixState;
  note: string;
  special?: string;
};

const PROVIDERS = ["OpenAI", "Anthropic", "Gemini", "llama.cpp"] as const;

const PROVIDER_SUB: Record<(typeof PROVIDERS)[number], string> = {
  OpenAI: "strict: true",
  Anthropic: "output_config",
  Gemini: "responseSchema",
  "llama.cpp": "JSON Schema → GBNF",
};

const CONSTRAINTS: { key: string; detail: string }[] = [
  { key: "minLength", detail: "string length" },
  { key: "uniqueItems", detail: "array uniqueness" },
  { key: "additionalProperties", detail: "extra object keys" },
];

const MATRIX: MatrixCell[][] = [
  [
    { state: "enforced", note: "in supported subset" },
    { state: "rejected", note: "400 on request" },
    { state: "ignored", note: "not enforced at decode" },
    { state: "enforced", note: "in GBNF: char{1,100}" },
  ],
  [
    { state: "rejected", note: "outside subset" },
    { state: "rejected", note: "400 on request" },
    { state: "ignored", note: "not enforced at decode" },
    { state: "silent", note: "skipped silently" },
  ],
  [
    { state: "enforced", note: "must be false", special: "all fields required" },
    { state: "enforced", note: "must be false" },
    { state: "enforced", note: "bool or schema" },
    { state: "enforced", note: "defaults to false" },
  ],
];

const MatrixCellView: React.FC<{
  cell: MatrixCell;
  col: number;
  row: number;
  revealed: number;
  ignoresActive: boolean;
  silentActive: boolean;
  frame: number;
}> = ({ cell, col, row, revealed, ignoresActive, silentActive, frame }) => {
  const isGemini = col === 2;
  const isLlama = col === 3;
  const isSilentCell = isLlama && cell.state === "silent";
  const isIgnoredCell = isGemini && cell.state === "ignored";

  const tone: SemanticTone =
    cell.state === "enforced"
      ? "emerald"
      : cell.state === "rejected"
        ? "rose"
        : cell.state === "ignored"
          ? "amber"
          : "neutral";

  const t = TONE_STYLES[tone];
  const silent = isSilentCell && silentActive;
  const ignoredAmber = isIgnoredCell && ignoresActive;
  const specialCell = row === 2 && col === 0 && cell.special;

  const pop = revealed;
  const pulse = specialCell ? 0.7 + 0.3 * Math.sin((frame - row * 7) / 5) : 1;

  return (
    <div
      style={{
        position: "relative",
        height: 128,
        borderRadius: 18,
        backgroundColor: silent
          ? "rgba(255,255,255,0.02)"
          : ignoredAmber
            ? "rgba(245,158,11,0.16)"
            : cell.state === "enforced"
              ? TONE_STYLES.emerald.bg
              : cell.state === "rejected"
                ? TONE_STYLES.rose.bg
                : cell.state === "ignored"
                  ? "rgba(245,158,11,0.07)"
                  : TOKENS.colors.surfaceMuted,
        border: `1.5px ${
          silent || cell.state === "silent" ? "dashed" : "solid"
        } ${
          silent
            ? "rgba(255,255,255,0.28)"
            : cell.state === "ignored" && !ignoredAmber
              ? TOKENS.colors.border
              : t.border
        }`,
        boxShadow: specialCell
          ? `0 0 ${18 * pulse}px ${TONE_STYLES.cyan.glow}`
          : "none",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 7,
        padding: "0 14px",
        opacity: pop,
        transform: `translateY(${interpolate(pop, [0, 1], [18, 0])}px) scale(${interpolate(
          pop,
          [0, 1],
          [0.94, 1]
        )})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {cell.state === "enforced" ? (
          <Check size={26} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
        ) : cell.state === "rejected" ? (
          <X size={26} strokeWidth={3.2} color={TONE_STYLES.rose.main} />
        ) : cell.state === "ignored" ? (
          <AlertTriangle size={24} strokeWidth={2.8} color={TONE_STYLES.amber.main} />
        ) : (
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 800,
              color: silent ? TOKENS.colors.textMuted : TOKENS.colors.textSecondary,
            }}
          >
            —
          </span>
        )}
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 800,
            color: silent ? TOKENS.colors.textMuted : t.main,
            textDecoration: ignoredAmber ? "line-through" : "none",
            textDecorationColor: TONE_STYLES.amber.main,
            textDecorationThickness: "3px",
            whiteSpace: "nowrap",
          }}
        >
          {cell.state === "enforced"
            ? "enforced"
            : cell.state === "rejected"
              ? "rejected"
              : cell.state === "ignored"
                ? "ignored"
                : "unsupported"}
        </span>
      </div>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 13,
          fontWeight: 700,
          color: silent ? TOKENS.colors.textMuted : TOKENS.colors.textSecondary,
          textAlign: "center",
          whiteSpace: "nowrap",
        }}
      >
        {silent ? "skipped silently" : cell.note}
      </span>
      {specialCell ? (
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: TONE_STYLES.cyan.main,
            backgroundColor: TOKENS.colors.surface,
            border: `1px solid ${TONE_STYLES.cyan.border}`,
            borderRadius: 999,
            padding: "2px 8px",
            whiteSpace: "nowrap",
          }}
        >
          {cell.special}
        </span>
      ) : null}
      {isSilentCell && silent ? (
        <span
          style={{
            position: "absolute",
            right: 8,
            top: -12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 11,
            fontWeight: 800,
            letterSpacing: "0.05em",
            color: TOKENS.colors.textSecondary,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1px solid ${TOKENS.colors.borderStrong}`,
            borderRadius: 999,
            padding: "2px 8px",
            whiteSpace: "nowrap",
          }}
        >
          no warning
        </span>
      ) : null}
    </div>
  );
};

const SubsetMatrixBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end);

  const subsetCue = cueFrame(clip, "subset", 122, chapterStartFrame, 0);
  const ignoresCue = cueFrame(clip, "ignores", 391, chapterStartFrame);
  const validateCue = cueFrame(clip, "validate", 569, chapterStartFrame);
  const silentlyCue = cueFrame(clip, "silently", 706, chapterStartFrame);

  const subsetProgress = progressBetween(frame, subsetCue, subsetCue + 22);
  const ignoresProgress = progressBetween(frame, ignoresCue, ignoresCue + 16);
  const validateSpring = springAt(frame, fps, validateCue, { damping: 16, stiffness: 160, mass: 0.8 });
  const silentProgress = progressBetween(frame, silentlyCue, silentlyCue + 18);

  const ignoresActive = frame >= ignoresCue && ignoresProgress > 0.1;
  const silentActive = frame >= silentlyCue;

  const leftLabelW = 280;
  const colW = 320;
  const colGap = 20;
  const gridLeft = 80;
  const colsLeft = gridLeft + leftLabelW + 20;
  const colX = (i: number) => colsLeft + i * (colW + colGap);

  const headerTop = 104;
  const rowsTop = 212;
  const rowH = 128;
  const rowGap = 16;

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
        {/* Corner label */}
        <div
          style={{
            position: "absolute",
            left: gridLeft,
            top: 58,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            JSON SCHEMA SUPPORT · ENFORCEMENT AT DECODE TIME
          </span>
        </div>

        {/* Provider headers */}
        {PROVIDERS.map((provider, i) => (
          <div
            key={provider}
            style={{
              position: "absolute",
              left: colX(i),
              top: headerTop,
              width: colW,
              height: 80,
              borderRadius: 16,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 25,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              {provider}
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12.5,
                fontWeight: 700,
                color: TOKENS.colors.textMuted,
              }}
            >
              {PROVIDER_SUB[provider]}
            </span>
          </div>
        ))}

        {/* Constraint rows */}
        {CONSTRAINTS.map((row, r) => (
          <React.Fragment key={row.key}>
            {/* Row label */}
            <div
              style={{
                position: "absolute",
                left: gridLeft,
                top: rowsTop + r * (rowH + rowGap),
                width: leftLabelW,
                height: rowH,
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                {row.key}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 600,
                  color: TOKENS.colors.textMuted,
                }}
              >
                {row.detail}
              </span>
            </div>

            {MATRIX[r].map((cell, c) => (
              <div
                key={`${row.key}-${PROVIDERS[c]}`}
                style={{
                  position: "absolute",
                  left: colX(c),
                  top: rowsTop + r * (rowH + rowGap),
                  width: colW,
                }}
              >
                <MatrixCellView
                  cell={cell}
                  col={c}
                  row={r}
                  revealed={progressBetween(
                    frame,
                    subsetCue + (r * 4 + c) * 2,
                    subsetCue + (r * 4 + c) * 2 + 14
                  )}
                  ignoresActive={ignoresActive}
                  silentActive={silentActive && silentProgress > 0.25}
                  frame={frame}
                />
              </div>
            ))}
          </React.Fragment>
        ))}

        {/* "not enforced at decode" tag under Gemini */}
        <div
          style={{
            position: "absolute",
            left: colX(2),
            top: rowsTop + 3 * (rowH + rowGap) - 2,
            width: colW,
            display: "flex",
            justifyContent: "center",
            opacity: ignoresProgress,
            transform: `translateY(${interpolate(ignoresProgress, [0, 1], [-8, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.05em",
              color: TONE_STYLES.amber.main,
              backgroundColor: TOKENS.colors.surface,
              border: `1px solid ${TONE_STYLES.amber.border}`,
              borderRadius: 999,
              padding: "4px 12px",
              whiteSpace: "nowrap",
            }}
          >
            not enforced at decode · validate in app
          </span>
        </div>

        {/* "skipped silently" note under llama.cpp */}
        <div
          style={{
            position: "absolute",
            left: colX(3),
            top: rowsTop + 3 * (rowH + rowGap) - 2,
            width: colW,
            display: "flex",
            justifyContent: "center",
            opacity: silentProgress,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.05em",
              color: TOKENS.colors.textSecondary,
              backgroundColor: TOKENS.colors.surface,
              border: `1px dashed ${TOKENS.colors.borderStrong}`,
              borderRadius: 999,
              padding: "4px 12px",
              whiteSpace: "nowrap",
            }}
          >
            schema looks stricter than the grammar
          </span>
        </div>

        {/* App-side validation shield band */}
        <div
          style={{
            position: "absolute",
            left: gridLeft,
            top: 742,
            width: 1640,
            height: 124,
            borderRadius: 24,
            padding: "0 34px",
            backgroundColor: "rgba(56,189,248,0.1)",
            border: `2px solid ${TONE_STYLES.cyan.main}`,
            boxShadow: `0 0 38px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.34)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            opacity: validateSpring,
            transform: `translateY(${interpolate(validateSpring, [0, 1], [40, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 68,
                height: 68,
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.main}`,
              }}
            >
              <ShieldCheck size={38} strokeWidth={2.4} color={TONE_STYLES.cyan.main} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 31,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Application-side validation
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                catches what the decoder never enforced
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            {["minLength", "maxLength", "property counts", "uniqueItems", "contains"].map((item) => (
              <span
                key={item}
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 12,
                  padding: "8px 14px",
                  whiteSpace: "nowrap",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SceneBeat>
  );
};

/* ------------------------------------------------------------------ */
/* Paragraph 10 — The Reasoning Cost                                   */
/* ------------------------------------------------------------------ */

type ChartGroup = {
  label: string;
  plain: number;
  constrained: number;
};

const CHART_GROUPS: ChartGroup[] = [
  { label: "Claude 3 Haiku", plain: 86.5, constrained: 23.4 },
  { label: "GPT-3.5 Turbo", plain: 76.0, constrained: 49.3 },
];

const distPath = (mean: number, sd: number, peak: number, width: number, baseline: number): string => {
  const points: string[] = [];
  const startX = 16;
  const endX = width - 16;
  const step = 8;
  for (let x = startX; x <= endX; x += step) {
    const g = Math.exp(-0.5 * Math.pow((x - mean) / sd, 2));
    const y = baseline - g * peak;
    points.push(`${x === startX ? "M" : "L"} ${x} ${y.toFixed(1)}`);
  }
  return points.join(" ");
};

const ReasoningCostBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { keepAtEnd: true });

  const benchmarkCue = cueFrame(clip, "benchmark", 412, chapterStartFrame);
  const answerCue = cueFrame(clip, "answer", 685, chapterStartFrame, 0);
  const greedyCue = cueFrame(clip, "greedy", 824, chapterStartFrame);

  const reframe = progressBetween(frame, answerCue, answerCue + 26);
  const growLinear = progressBetween(frame, benchmarkCue, benchmarkCue + 38);
  const grow = interpolate(growLinear, [0, 1], [0, 1], {
    easing: Easing.out(Easing.cubic),
  });
  const sourceSpring = springAt(frame, fps, benchmarkCue, { damping: 15, stiffness: 180, mass: 0.8 });
  const answerSpring = springAt(frame, fps, answerCue, { damping: 15, stiffness: 170, mass: 0.85 });
  const greedySpring = springAt(frame, fps, greedyCue, { damping: 15, stiffness: 160, mass: 0.85 });
  const curveMorph = progressBetween(frame, greedyCue, greedyCue + 40);

  const chartLeft = interpolate(reframe, [0, 1], [330, 60]);
  const chartTop = interpolate(reframe, [0, 1], [150, 78]);
  const chartScale = interpolate(reframe, [0, 1], [1, 0.86]);

  // Chart internals (SVG coordinate space inside the 1060x470 card)
  const plotLeft = 62;
  const plotTop = 118;
  const plotW = 958;
  const plotH = 296;
  const baseline = plotTop + plotH;
  const barMaxH = 258;
  const barW = 94;
  const groupCenters = [plotLeft + 250, plotLeft + 730];
  const gridValues = [0, 25, 50, 75, 100];

  const plainPath = distPath(236, 58, 198, 600, 250);
  const distortedPath = distPath(402, 30, 214, 600, 250);

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
        {/* Grouped bar chart card */}
        <div
          style={{
            position: "absolute",
            left: chartLeft,
            top: chartTop,
            width: 1060,
            height: 470,
            transform: `scale(${chartScale})`,
            transformOrigin: "left top",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.borderStrong}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 32,
              top: 22,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              GSM8K ACCURACY · OUTPUT FORMAT RESTRICTIONS
            </span>
          </div>

          {/* Legend */}
          <div
            style={{
              position: "absolute",
              right: 32,
              top: 20,
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  backgroundColor: TONE_STYLES.emerald.main,
                }}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                plain text
              </span>
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <span
                style={{
                  width: 14,
                  height: 14,
                  borderRadius: 4,
                  backgroundColor: TONE_STYLES.rose.main,
                }}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                schema constraint
              </span>
            </span>
          </div>

          {/* Source tag drops in on benchmark */}
          <div
            style={{
              position: "absolute",
              left: 32,
              top: 54,
              opacity: sourceSpring,
              transform: `translateY(${interpolate(sourceSpring, [0, 1], [-18, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: TONE_STYLES.amber.main,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1px solid ${TONE_STYLES.amber.border}`,
                borderRadius: 999,
                padding: "4px 12px",
              }}
            >
              Let Me Speak Freely · 2024
            </span>
          </div>

          {/* SVG chart */}
          <svg
            width={1060}
            height={400}
            viewBox="0 0 1060 400"
            style={{ position: "absolute", left: 0, top: 62, overflow: "visible" }}
          >
            {gridValues.map((v) => {
              const y = plotTop + plotH - (v / 100) * plotH;
              return (
                <g key={v}>
                  <line
                    x1={plotLeft}
                    y1={y}
                    x2={plotLeft + plotW}
                    y2={y}
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth={1}
                  />
                  <text
                    x={plotLeft - 12}
                    y={y + 5}
                    textAnchor="end"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={13}
                    fontWeight={700}
                  >
                    {v}
                  </text>
                </g>
              );
            })}
            <line
              x1={plotLeft}
              y1={baseline}
              x2={plotLeft + plotW}
              y2={baseline}
              stroke={TOKENS.colors.borderStrong}
              strokeWidth={2}
            />

            {CHART_GROUPS.map((group, gIdx) => {
              const center = groupCenters[gIdx];
              const plainX = center - barW - 14;
              const conX = center + 14;
              const plainH = (group.plain / 100) * barMaxH * grow;
              const conH = (group.constrained / 100) * barMaxH * grow;
              return (
                <g key={group.label}>
                  {/* Plain text bar */}
                  <rect
                    x={plainX}
                    y={baseline - plainH}
                    width={barW}
                    height={plainH}
                    rx={10}
                    fill={TONE_STYLES.emerald.main}
                    opacity={0.9}
                  />
                  <text
                    x={plainX + barW / 2}
                    y={baseline - plainH - 12}
                    textAnchor="middle"
                    fill={TONE_STYLES.emerald.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={26}
                    fontWeight={800}
                  >
                    {(group.plain * grow).toFixed(1)}
                  </text>

                  {/* Constrained bar */}
                  <rect
                    x={conX}
                    y={baseline - conH}
                    width={barW}
                    height={conH}
                    rx={10}
                    fill={TONE_STYLES.rose.main}
                    opacity={0.92}
                  />
                  <text
                    x={conX + barW / 2}
                    y={baseline - conH - 12}
                    textAnchor="middle"
                    fill={TONE_STYLES.rose.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={26}
                    fontWeight={800}
                  >
                    {(group.constrained * grow).toFixed(1)}
                  </text>

                  <text
                    x={center}
                    y={baseline + 30}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                    fontWeight={700}
                  >
                    {group.label}
                  </text>
                  <text
                    x={plainX + barW / 2}
                    y={baseline + 52}
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={12}
                    fontWeight={700}
                  >
                    {gIdx === 0 ? "plain text" : "plain text"}
                  </text>
                  <text
                    x={conX + barW / 2}
                    y={baseline + 52}
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={12}
                    fontWeight={700}
                  >
                    JSON
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Key-order panels */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 552,
            width: 912,
            display: "flex",
            gap: 28,
            opacity: answerSpring,
            transform: `translateY(${interpolate(answerSpring, [0, 1], [48, 0])}px)`,
          }}
        >
          <div
            style={{
              width: 442,
              height: 250,
              padding: "18px 22px",
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.rose.main}`,
              boxShadow: `0 0 26px ${TONE_STYLES.rose.glow}, 0 14px 30px rgba(0,0,0,0.32)`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: TONE_STYLES.rose.main,
                }}
              >
                <X size={16} strokeWidth={3.2} />
                answer first
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: TONE_STYLES.rose.main,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  borderRadius: 999,
                  padding: "2px 9px",
                }}
              >
                answers before thinking
              </span>
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                lineHeight: 1.5,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "pre",
              }}
            >
              <span>{"{"}</span>
              {"\n"}
              <span>{"  "}</span>
              <span style={{ color: TONE_STYLES.rose.main, fontWeight: 800 }}>"answer"</span>
              <span>{": "}</span>
              <span>{"\"72\","}</span>
              {"\n"}
              <span>{"  "}</span>
              <span style={{ color: TOKENS.colors.textSecondary }}>"reasoning"</span>
              <span>{": \"...\""}</span>
              {"\n"}
              <span>{"}"}</span>
            </div>
          </div>

          <div
            style={{
              width: 442,
              height: 250,
              padding: "18px 22px",
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.emerald.main}`,
              boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.32)`,
              display: "flex",
              flexDirection: "column",
              gap: 8,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: TONE_STYLES.emerald.main,
                }}
              >
                <Check size={16} strokeWidth={3.2} />
                reason first
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  color: TONE_STYLES.emerald.main,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1px solid ${TONE_STYLES.emerald.border}`,
                  borderRadius: 999,
                  padding: "2px 9px",
                }}
              >
                thinks, then answers
              </span>
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                lineHeight: 1.5,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "pre",
              }}
            >
              <span>{"{"}</span>
              {"\n"}
              <span>{"  "}</span>
              <span style={{ color: TONE_STYLES.emerald.main }}>"reasoning"</span>
              <span>{": \"...\","}</span>
              {"\n"}
              <span>{"  "}</span>
              <span style={{ color: TOKENS.colors.textPrimary, fontWeight: 800 }}>"answer"</span>
              <span>{": \"72\""}</span>
              {"\n"}
              <span>{"}"}</span>
            </div>
          </div>
        </div>

        {/* Distribution distortion panel */}
        <div
          style={{
            position: "absolute",
            left: 1010,
            top: 84,
            width: 650,
            height: 730,
            padding: "26px 28px",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            boxShadow: `0 0 34px ${TONE_STYLES.amber.glow}, 0 18px 40px rgba(0,0,0,0.36)`,
            display: "flex",
            flexDirection: "column",
            opacity: greedySpring,
            transform: `translateX(${interpolate(greedySpring, [0, 1], [54, 0])}px) scale(${interpolate(
              greedySpring,
              [0, 1],
              [0.96, 1]
            )})`,
            transformOrigin: "right center",
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.09em",
              color: TONE_STYLES.amber.main,
            }}
          >
            GREEDY GRAMMAR MASKING
          </span>
          <span
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 20,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            distorts the model&apos;s next-token distribution
          </span>

          <svg
            width={594}
            height={330}
            viewBox="0 0 600 300"
            style={{ marginTop: 26, overflow: "visible" }}
          >
            <line x1={10} y1={252} x2={590} y2={252} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
            <text
              x={10}
              y={282}
              fill={TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={13}
              fontWeight={700}
            >
              likely next tokens →
            </text>
            <text
              x={590}
              y={282}
              textAnchor="end"
              fill={TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={13}
              fontWeight={700}
            >
              p(token)
            </text>

            {/* Original distribution */}
            <path
              d={plainPath}
              fill="none"
              stroke={TONE_STYLES.cyan.main}
              strokeWidth={3.5}
              strokeDasharray="8 7"
              opacity={0.85}
            />
            {/* Distorted distribution morphs in */}
            <path
              d={distortedPath}
              fill="none"
              stroke={TONE_STYLES.rose.main}
              strokeWidth={4}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - curveMorph}
              opacity={curveMorph > 0 ? 1 : 0}
            />
            <circle
              cx={402}
              cy={250 - 214}
              r={7}
              fill={TONE_STYLES.rose.main}
              opacity={curveMorph}
            />
            <text
              x={406}
              y={28}
              fill={TONE_STYLES.rose.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={14}
              fontWeight={800}
              opacity={curveMorph}
            >
              peaked where the grammar allows
            </text>
            <text
              x={236}
              y={42}
              textAnchor="middle"
              fill={TONE_STYLES.cyan.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={14}
              fontWeight={800}
            >
              original
            </text>
          </svg>

          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.05,
              color: TOKENS.colors.accentWarm,
              transform: "rotate(-2deg)",
              transformOrigin: "left center",
            }}
          >
            grammatical, but unlikely
          </div>

          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: TOKENS.colors.textPrimary,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `1px solid ${TOKENS.colors.borderStrong}`,
                borderRadius: 999,
                padding: "6px 14px",
              }}
            >
              Grammar-Aligned Decoding · NeurIPS 2024
            </span>
          </div>
        </div>
      </div>
    </SceneBeat>
  );
};

/* ------------------------------------------------------------------ */
/* Chapter shell                                                       */
/* ------------------------------------------------------------------ */

export const GuaranteesLimitsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip8 = clips[0];
  const clip9 = clips[1];
  const clip10 = clips[2];

  const beat8 = clipRange(clip8, chapter.startFrame, 0, chapter.durationInFrames);
  const beat9 = clipRange(clip9, chapter.startFrame, 0, chapter.durationInFrames);
  const beat10 = clipRange(clip10, chapter.startFrame, 0, chapter.durationInFrames);

  const truthCue = cueFrame(clip8, "truth", 94, chapter.startFrame);
  const factuallyCue = cueFrame(clip8, "factually", 330, chapter.startFrame);
  const finishesCue = cueFrame(clip8, "finishes", 652, chapter.startFrame);
  const handleCue = cueFrame(clip8, "handle", 740, chapter.startFrame);

  const subsetCue = cueFrame(clip9, "subset", 122, chapter.startFrame, 0);
  const ignoresCue = cueFrame(clip9, "ignores", 391, chapter.startFrame);
  const validateCue = cueFrame(clip9, "validate", 569, chapter.startFrame);
  const silentlyCue = cueFrame(clip9, "silently", 706, chapter.startFrame);

  const benchmarkCue = cueFrame(clip10, "benchmark", 412, chapter.startFrame);
  const answerCue = cueFrame(clip10, "answer", 685, chapter.startFrame, 0);
  const greedyCue = cueFrame(clip10, "greedy", 824, chapter.startFrame);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {/* P8 */}
      <Sfx name="camera-shutter" from={truthCue} volume={0.28} />
      <Sfx name="error-buzz" from={factuallyCue} volume={0.24} />
      <Sfx name="tape-stop" from={finishesCue} durationInFrames={26} volume={0.26} />
      <Sfx name="pop-in" from={handleCue} volume={0.26} />

      {/* P9 */}
      <Sfx name="swish" from={subsetCue} volume={0.24} />
      <Sfx name="error-buzz" from={ignoresCue} volume={0.24} />
      <Sfx name="success-ding" from={validateCue} volume={0.26} />
      <Sfx name="pop-out" from={silentlyCue} volume={0.24} />

      {/* P10 */}
      <Sfx name="scale-down" from={benchmarkCue} volume={0.26} />
      <Sfx name="thud-low" from={answerCue} volume={0.28} />
      <Sfx name="glitch-short" from={greedyCue} volume={0.26} />

      <ShapeTruthBeat
        frame={frame}
        fps={fps}
        clip={clip8}
        chapterStartFrame={chapter.startFrame}
        start={beat8.start}
        end={beat9.start}
      />
      <SubsetMatrixBeat
        frame={frame}
        fps={fps}
        clip={clip9}
        chapterStartFrame={chapter.startFrame}
        start={beat9.start}
        end={beat10.start}
      />
      <ReasoningCostBeat
        frame={frame}
        fps={fps}
        clip={clip10}
        chapterStartFrame={chapter.startFrame}
        start={beat10.start}
        end={beat10.end}
      />
    </Stage>
  );
};
