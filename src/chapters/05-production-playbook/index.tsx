import React from "react";
import {
  AlertTriangle,
  Check,
  Cloud,
  Database,
  Lock,
  Server,
  ShieldCheck,
  X,
} from "lucide-react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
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

const pillBase: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  fontFamily: TOKENS.fonts.mono,
  fontWeight: 800,
  whiteSpace: "nowrap",
};

/* ------------------------------------------------------------------ */
/* Paragraph 11 — Design for Reasoning                                 */
/* ------------------------------------------------------------------ */

const SCRATCH_LINES: { text: string; tone: "muted" | "normal" | "accent" }[] = [
  { text: "problem: $84 jacket, 20% off, +8.25% tax", tone: "muted" },
  { text: "step 1 — 84 × 0.80 = 67.20", tone: "normal" },
  { text: "step 2 — 67.20 × 1.0825 = 72.744", tone: "normal" },
  { text: "step 3 — round to cents → 72.74", tone: "accent" },
];

const ATTRIBUTIONS: {
  key: string;
  tag: string;
  text: string;
  tone: SemanticTone;
  cueKey: "openai" | "anthropic" | "applies";
  fallback: number;
}[] = [
  { key: "openai", tag: "OpenAI", text: "separate reasoning field", tone: "cyan", cueKey: "openai", fallback: 410 },
  { key: "anthropic", tag: "Anthropic", text: "thinking is not constrained", tone: "amber", cueKey: "anthropic", fallback: 518 },
  { key: "vllm", tag: "vLLM", text: "grammar applies after reasoning boundary", tone: "emerald", cueKey: "applies", fallback: 663 },
];

const DesignForReasoningBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { fadeInFrames: 0 });

  const thinksCue = cueFrame(clip, "thinks", 106, chapterStartFrame);
  const scratchpadCue = cueFrame(clip, "scratchpad", 242, chapterStartFrame);
  const thinkingCue = cueFrame(clip, "thinking", 551, chapterStartFrame);
  const verdictCue = cueFrame(clip, "verdict", 781, chapterStartFrame);

  const reorder = springAt(frame, fps, thinksCue, { damping: 17, stiffness: 130, mass: 0.9 });
  const reorderClamped = Math.min(1, Math.max(0, reorder));
  const moveLinear = progressBetween(frame, scratchpadCue, scratchpadCue + 26);
  const move = interpolate(moveLinear, [0, 1], [0, 1], { easing: Easing.out(Easing.cubic) });
  const padOpen = interpolate(progressBetween(frame, scratchpadCue, scratchpadCue + 24), [0, 1], [0, 1], {
    easing: Easing.out(Easing.cubic),
  });
  const thinkingSpring = springAt(frame, fps, thinkingCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const verdictSpring = springAt(frame, fps, verdictCue, { damping: 14, stiffness: 190, mass: 0.75 });
  const verdictOn = frame >= verdictCue;
  const thinksOn = frame >= thinksCue;

  const CARD_W = 680;
  const CARD_H = 424;
  const ROW_W = CARD_W - 52;
  const cardLeft = interpolate(move, [0, 1], [520, 980]);
  const cardTop = interpolate(move, [0, 1], [190, 132]);
  const answerTop = interpolate(reorderClamped, [0, 1], [196, 244]);
  const verdictBump = verdictOn ? 1 + Math.sin(Math.min(1, verdictSpring) * Math.PI) * 0.03 : 1;

  const railPulse = verdictOn ? 0.75 + 0.25 * Math.sin((frame - verdictCue) / 3) : 0.55;

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
        {/* Thinking bubble above the scratchpad */}
        {frame >= thinkingCue - 2 ? (
          <div
            style={{
              position: "absolute",
              left: 108,
              top: 94,
              width: 640,
              height: 90,
              borderRadius: 24,
              border: "2px dashed rgba(245,158,11,0.7)",
              backgroundColor: "rgba(28,40,66,0.94)",
              boxShadow: `0 0 ${22 + 8 * Math.sin(frame / 6)}px ${TONE_STYLES.amber.glow}, 0 14px 30px rgba(0,0,0,0.34)`,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "0 24px",
              boxSizing: "border-box",
              opacity: Math.min(1, Math.max(0, thinkingSpring)),
              transform: `translateY(${interpolate(thinkingSpring, [0, 1], [18, 0])}px) scale(${interpolate(
                thinkingSpring,
                [0, 1],
                [0.95, 1]
              )})`,
              transformOrigin: "left bottom",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    width: 11,
                    height: 11,
                    borderRadius: "50%",
                    backgroundColor: TONE_STYLES.amber.main,
                    opacity: 0.45 + 0.55 * Math.abs(Math.sin((frame - thinkingCue) / 7 + i * 0.9)),
                  }}
                />
              ))}
            </div>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              &ldquo;thinking&rdquo;
            </span>
            <span
              style={{
                ...pillBase,
                fontSize: 15,
                letterSpacing: "0.05em",
                color: TONE_STYLES.amber.main,
                backgroundColor: TONE_STYLES.amber.bg,
                border: "1.5px dashed rgba(245,158,11,0.65)",
                borderRadius: 999,
                padding: "6px 14px",
              }}
            >
              unconstrained
            </span>
            <span
              style={{
                marginLeft: "auto",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13.5,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
                whiteSpace: "nowrap",
              }}
            >
              outside the grammar
            </span>
          </div>
        ) : null}

        {/* Scratchpad panel (unfolds leftward on "scratchpad") */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 196,
            width: 880,
            height: 476,
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            boxShadow: `0 0 28px ${TONE_STYLES.emerald.glow}, 0 18px 40px rgba(0,0,0,0.34)`,
            boxSizing: "border-box",
            overflow: "hidden",
            opacity: Math.min(1, padOpen * 1.6),
            transform: `translateX(${interpolate(padOpen, [0, 1], [-40, 0])}px) scale(${interpolate(
              padOpen,
              [0, 1],
              [0.96, 1]
            )})`,
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              height: 66,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 24px",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
              backgroundColor: "rgba(255,255,255,0.025)",
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, whiteSpace: "nowrap" }}>
              <span style={{ color: TOKENS.colors.accent }}>&quot;scratchpad&quot;</span>
              <span style={{ color: TOKENS.colors.textSecondary }}>: string</span>
            </span>
            <span
              style={{
                ...pillBase,
                fontSize: 14,
                letterSpacing: "0.05em",
                color: TONE_STYLES.emerald.main,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                borderRadius: 999,
                padding: "5px 13px",
              }}
            >
              free text
            </span>
          </div>
          <div style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 14 }}>
            {SCRATCH_LINES.map((line, i) => {
              const lineIn = fadeIn(frame, scratchpadCue + 14 + i * 12, 12);
              const color =
                line.tone === "muted"
                  ? TOKENS.colors.textMuted
                  : line.tone === "accent"
                    ? TONE_STYLES.emerald.main
                    : TOKENS.colors.textPrimary;
              return (
                <div
                  key={line.text}
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 25,
                    fontWeight: line.tone === "accent" ? 800 : 600,
                    color,
                    whiteSpace: "nowrap",
                    opacity: lineIn,
                    transform: `translateX(${interpolate(lineIn, [0, 1], [16, 0])}px)`,
                  }}
                >
                  {line.tone === "accent" ? `→ ${line.text}` : line.text}
                </div>
              );
            })}
          </div>
          <div
            style={{
              position: "absolute",
              right: 30,
              bottom: 22,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 42,
              fontWeight: 700,
              color: TOKENS.colors.accentWarm,
              transform: "rotate(-2deg)",
              opacity: fadeIn(frame, scratchpadCue + 70, 14),
            }}
          >
            room to work it out
          </div>
        </div>

        {/* Right schema card */}
        <div
          style={{
            position: "absolute",
            left: cardLeft,
            top: cardTop,
            width: CARD_W,
            height: CARD_H,
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.borderStrong}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
            zIndex: 4,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 26,
              right: 26,
              top: 0,
              height: 66,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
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
              RESPONSE SCHEMA
            </span>
            <span
              style={{
                ...pillBase,
                fontSize: 13.5,
                color: thinksOn ? TONE_STYLES.emerald.main : TONE_STYLES.amber.main,
                backgroundColor: thinksOn ? TONE_STYLES.emerald.bg : TONE_STYLES.amber.bg,
                border: `1px solid ${thinksOn ? TONE_STYLES.emerald.border : TONE_STYLES.amber.border}`,
                borderRadius: 999,
                padding: "4px 12px",
              }}
            >
              {thinksOn ? "reason → answer" : "answer only"}
            </span>
          </div>

          {/* reasoning row (slides in above answer) */}
          <div
            style={{
              position: "absolute",
              left: 26,
              top: 92,
              width: ROW_W,
              height: 108,
              boxSizing: "border-box",
              borderRadius: 18,
              border: "1.5px dashed rgba(56,189,248,0.5)",
              backgroundColor: "rgba(56,189,248,0.05)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 22px",
              opacity: reorderClamped,
              transform: `translateY(${interpolate(reorder, [0, 1], [-18, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, whiteSpace: "nowrap" }}>
                <span style={{ color: TOKENS.colors.accent }}>&quot;reasoning&quot;</span>
                <span style={{ color: TOKENS.colors.textSecondary }}>: string</span>
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                thinks first · free-form text
              </span>
            </div>
            <span
              style={{
                ...pillBase,
                fontSize: 14,
                color: TONE_STYLES.emerald.main,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                borderRadius: 999,
                padding: "5px 13px",
              }}
            >
              <Check size={14} strokeWidth={3.2} />
              reason first
            </span>
          </div>

          {/* answer row with grammar clamp brackets */}
          <div
            style={{
              position: "absolute",
              left: 26 - 12,
              top: answerTop + 12,
              width: 6,
              height: 84,
              borderRadius: 4,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: `0 0 ${10 + railPulse * 16}px ${TONE_STYLES.cyan.glow}`,
              opacity: 0.85 + railPulse * 0.15,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 26 + ROW_W + 6,
              top: answerTop + 12,
              width: 6,
              height: 84,
              borderRadius: 4,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: `0 0 ${10 + railPulse * 16}px ${TONE_STYLES.cyan.glow}`,
              opacity: 0.85 + railPulse * 0.15,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 26,
              top: answerTop,
              width: ROW_W,
              height: 108,
              boxSizing: "border-box",
              borderRadius: 18,
              border: `1.5px solid ${verdictOn ? TONE_STYLES.cyan.main : TONE_STYLES.cyan.border}`,
              backgroundColor: verdictOn ? TONE_STYLES.cyan.bg : "rgba(56,189,248,0.06)",
              boxShadow: verdictOn ? `0 0 ${26 + railPulse * 14}px ${TONE_STYLES.cyan.glow}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 22px",
              transform: `scale(${verdictBump})`,
              transformOrigin: "center center",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, whiteSpace: "nowrap" }}>
                <span style={{ color: TOKENS.colors.accent }}>&quot;answer&quot;</span>
                <span style={{ color: TOKENS.colors.textSecondary }}>: string</span>
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                the only grammar-constrained field
              </span>
            </div>
            {verdictOn ? (
              <span
                style={{
                  ...pillBase,
                  fontSize: 14,
                  color: TOKENS.colors.textPrimary,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.main}`,
                  borderRadius: 999,
                  padding: "6px 14px",
                  boxShadow: `0 0 18px ${TONE_STYLES.cyan.glow}`,
                }}
              >
                <Lock size={14} strokeWidth={2.8} color={TOKENS.colors.accent} />
                locked by grammar
              </span>
            ) : thinksOn ? (
              <span
                style={{
                  ...pillBase,
                  fontSize: 14,
                  color: TOKENS.colors.accent,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 999,
                  padding: "5px 13px",
                }}
              >
                grammar-constrained
              </span>
            ) : (
              <span
                style={{
                  ...pillBase,
                  fontSize: 14,
                  color: TONE_STYLES.amber.main,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 999,
                  padding: "5px 13px",
                }}
              >
                <AlertTriangle size={14} strokeWidth={2.8} />
                verdict on token #1
              </span>
            )}
          </div>

          {/* cramped caption before "thinks" */}
          <div
            style={{
              position: "absolute",
              left: 26,
              top: 318,
              width: ROW_W,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TONE_STYLES.amber.main,
              opacity: 1 - Math.min(1, reorderClamped * 1.6),
            }}
          >
            first token = verdict · the model must answer before it thinks
          </div>
        </div>

        {/* Attribution chips under the schema card */}
        <div
          style={{
            position: "absolute",
            left: 980,
            top: 576,
            width: 680,
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          {ATTRIBUTIONS.map((item) => {
            const cue = cueFrame(clip, item.cueKey, item.fallback, chapterStartFrame);
            const sp = springAt(frame, fps, cue, { damping: 16, stiffness: 170, mass: 0.8 });
            const tone = TONE_STYLES[item.tone];
            return (
              <div
                key={item.key}
                style={{
                  height: 60,
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "0 18px",
                  boxSizing: "border-box",
                  borderRadius: 16,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1px solid ${tone.border}`,
                  opacity: Math.min(1, sp),
                  transform: `translateX(${interpolate(sp, [0, 1], [26, 0])}px)`,
                }}
              >
                <span
                  style={{
                    ...pillBase,
                    fontSize: 14,
                    color: tone.main,
                    backgroundColor: tone.bg,
                    border: `1px solid ${tone.border}`,
                    borderRadius: 999,
                    padding: "4px 12px",
                    minWidth: 96,
                    justifyContent: "center",
                  }}
                >
                  {item.tag}
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.sans,
                    fontSize: 19,
                    fontWeight: 600,
                    color: TOKENS.colors.textPrimary,
                    whiteSpace: "nowrap",
                  }}
                >
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </SceneBeat>
  );
};

/* ------------------------------------------------------------------ */
/* Paragraph 12 — Validate Semantics                                   */
/* ------------------------------------------------------------------ */

type GateCheckState = "idle" | "scanning" | "pass" | "fail" | "recheck";

type GateCheck = {
  key: string;
  detail: string;
};

const GATE_CHECKS: GateCheck[] = [
  { key: "range", detail: "price ≤ 500" },
  { key: "dates", detail: "shipped_on is a real date" },
  { key: "cross-field", detail: "total == price × quantity" },
  { key: "permissions", detail: "buyer may purchase" },
];

const GATE_LEFT = 600;
const GATE_TOP = 140;
const GATE_W = 520;
const GATE_H = 560;

const GateCheckRow: React.FC<{
  check: GateCheck;
  state: GateCheckState;
  frame: number;
}> = ({ check, state, frame }) => {
  const tone: SemanticTone =
    state === "pass"
      ? "emerald"
      : state === "fail"
        ? "rose"
        : state === "recheck"
          ? "amber"
          : state === "scanning"
            ? "cyan"
            : "neutral";
  const t = TONE_STYLES[tone];
  const pulse = 0.55 + 0.45 * Math.abs(Math.sin(frame / 5));

  const statusText =
    state === "pass"
      ? "pass"
      : state === "fail"
        ? "must be ≤ 500"
        : state === "recheck"
          ? "re-checking"
          : state === "scanning"
            ? "checking…"
            : "queued";

  return (
    <div
      style={{
        height: 92,
        boxSizing: "border-box",
        borderRadius: 16,
        backgroundColor:
          state === "pass"
            ? TONE_STYLES.emerald.bg
            : state === "fail"
              ? TONE_STYLES.rose.bg
              : state === "recheck"
                ? TONE_STYLES.amber.bg
                : state === "scanning"
                  ? "rgba(56,189,248,0.07)"
                  : TOKENS.colors.surfaceMuted,
        border: `1.5px solid ${
          state === "idle" ? TOKENS.colors.border : state === "scanning" ? "rgba(56,189,248,0.5)" : t.border
        }`,
        boxShadow: state === "fail" ? `0 0 22px ${TONE_STYLES.rose.glow}` : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "0 18px",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: 12,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            backgroundColor: state === "idle" ? "rgba(255,255,255,0.06)" : t.bg,
            border: `1.5px solid ${state === "idle" ? TOKENS.colors.border : t.border}`,
            opacity: state === "scanning" ? pulse : 1,
          }}
        >
          {state === "pass" ? (
            <Check size={20} strokeWidth={3.2} color={tone === "neutral" ? TOKENS.colors.textSecondary : t.main} />
          ) : state === "fail" ? (
            <X size={20} strokeWidth={3.2} color={t.main} />
          ) : state === "recheck" ? (
            <AlertTriangle size={18} strokeWidth={2.6} color={TONE_STYLES.amber.main} />
          ) : (
            <span
              style={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                backgroundColor: state === "scanning" ? TOKENS.colors.accent : TOKENS.colors.textMuted,
              }}
            />
          )}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              fontWeight: 800,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            {check.key}
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13.5,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
              whiteSpace: "nowrap",
            }}
          >
            {check.detail}
          </span>
        </div>
      </div>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 13.5,
          fontWeight: 800,
          color: state === "idle" ? TOKENS.colors.textMuted : t.main,
          opacity: state === "scanning" ? pulse : 1,
          whiteSpace: "nowrap",
        }}
      >
        {statusText}
      </span>
    </div>
  );
};

const ValidationGateBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end);

  const validateCue = cueFrame(clip, "validate", 44, chapterStartFrame);
  const untrustedCue = cueFrame(clip, "untrusted", 320, chapterStartFrame);
  const crossFieldCue = cueFrame(clip, "cross", 162, chapterStartFrame);
  const datesCue = cueFrame(clip, "dates", 208, chapterStartFrame);
  const permissionsCue = cueFrame(clip, "permissions", 239, chapterStartFrame);
  const refusalsCue = cueFrame(clip, "refusals", 368, chapterStartFrame);
  const retryCue = cueFrame(clip, "retry", 477, chapterStartFrame);
  const fixCue = cueFrame(clip, "fix", 653, chapterStartFrame);
  const recoverableCue = cueFrame(clip, "recoverable", 728, chapterStartFrame);
  const syntaxCue = cueFrame(clip, "grammar", 776, chapterStartFrame, 1);
  const appCue = cueFrame(clip, "application", 829, chapterStartFrame);

  const fixed = frame >= fixCue;
  const fixFlash = frame >= fixCue ? 1 - progressBetween(frame, fixCue, fixCue + 20) : 0;
  const price = fixed ? 480 : 540;
  const total = fixed ? 960 : 1080;

  const untrustedSpring = springAt(frame, fps, untrustedCue, { damping: 15, stiffness: 180, mass: 0.8 });
  const recoverableSpring = springAt(frame, fps, recoverableCue, { damping: 15, stiffness: 170, mass: 0.8 });

  const rangeState: GateCheckState =
    frame >= recoverableCue
      ? "pass"
      : frame >= fixCue + 12
        ? "recheck"
        : frame >= retryCue
          ? "fail"
          : frame >= validateCue
            ? "scanning"
            : "idle";
  const datesState: GateCheckState = frame >= datesCue ? "pass" : frame >= validateCue ? "scanning" : "idle";
  const crossState: GateCheckState =
    frame >= crossFieldCue ? "pass" : frame >= validateCue ? "scanning" : "idle";
  const permState: GateCheckState =
    frame >= permissionsCue ? "pass" : frame >= validateCue ? "scanning" : "idle";

  const checkStates: GateCheckState[] = [rangeState, datesState, crossState, permState];

  const gateTone: SemanticTone =
    frame >= recoverableCue
      ? "emerald"
      : frame >= fixCue + 12
        ? "cyan"
        : frame >= retryCue
          ? "rose"
          : frame >= untrustedCue
            ? "amber"
            : frame >= validateCue
              ? "cyan"
              : "neutral";
  const gateStyle = TONE_STYLES[gateTone];
  const gateGlow = frame >= validateCue ? 22 + 12 * Math.abs(Math.sin(frame / 9)) : 0;

  // Scan beam inside the gate during the first pass
  const beamActive = frame >= validateCue && frame < untrustedCue;
  const beamCycle = beamActive ? ((frame - validateCue) % 48) / 48 : 0;
  const beamTop = interpolate(beamCycle, [0, 1], [GATE_TOP + 96, GATE_TOP + GATE_H - 28]);

  // Error feedback packet travels from gate back to the object
  const travelStart = retryCue + 16;
  const travelEnd = retryCue + 118;
  const pt = progressBetween(frame, travelStart, travelEnd);
  let packetX = GATE_LEFT + 70;
  let packetY = GATE_TOP + GATE_H;
  if (pt <= 0.16) {
    packetX = GATE_LEFT + 70;
    packetY = interpolate(pt, [0, 0.16], [GATE_TOP + GATE_H, 788]);
  } else if (pt <= 0.8) {
    packetX = interpolate(pt, [0.16, 0.8], [GATE_LEFT + 70, 280]);
    packetY = 788;
  } else {
    packetX = 280;
    packetY = interpolate(pt, [0.8, 1], [788, 548]);
  }
  const packetOpacity =
    frame >= travelStart ? fadeIn(frame, travelStart, 6) * (1 - progressBetween(frame, travelEnd - 4, travelEnd)) : 0;
  const laneProgress = progressBetween(frame, retryCue - 2, retryCue + 18);

  // Corrected packet pulse along the forward lane
  const forwardPulse = progressBetween(frame, fixCue, fixCue + 32);
  const showForwardPulse = forwardPulse > 0.02 && forwardPulse < 0.98;

  // Exit to DB
  const exitLinear = progressBetween(frame, recoverableCue, recoverableCue + 56);
  const exitProg = interpolate(exitLinear, [0, 1], [0, 1], { easing: Easing.inOut(Easing.cubic) });
  const cardLeft = interpolate(exitProg, [0, 1], [70, 1150]);
  const cardTop = interpolate(exitProg, [0, 1], [206, 323]);
  const cardScale = interpolate(exitProg, [0, 1], [1, 0.78]);
  const arrivalFrame = recoverableCue + 56;
  const stampSpring = springAt(frame, fps, arrivalFrame, { damping: 14, stiffness: 195, mass: 0.7 });
  const dbActive = frame >= recoverableCue + 40;

  let footerText = "schema-valid · attempt 1";
  let footerTone: SemanticTone = "cyan";
  if (frame >= recoverableCue) {
    footerText = "validated ✓ routed to database";
    footerTone = "emerald";
  } else if (fixed) {
    footerText = "attempt 2 · corrected";
    footerTone = "emerald";
  } else if (frame >= retryCue) {
    footerText = "↩ error: price must be ≤ 500";
    footerTone = "rose";
  } else if (frame >= refusalsCue) {
    footerText = "refusals → branch · truncation → branch";
    footerTone = "amber";
  } else if (frame >= untrustedCue) {
    footerText = "treat as untrusted input";
    footerTone = "amber";
  }
  const footerStyle = TONE_STYLES[footerTone];

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
        {/* Untrusted input tag above the object */}
        {frame >= untrustedCue - 2 ? (
          <div
            style={{
              position: "absolute",
              left: 70,
              top: 142,
              height: 44,
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "0 16px",
              boxSizing: "border-box",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.amber.bg,
              border: `1.5px solid ${TONE_STYLES.amber.main}`,
              boxShadow: `0 0 20px ${TONE_STYLES.amber.glow}`,
              opacity: Math.min(1, Math.max(0, untrustedSpring)),
              transform: `translateY(${interpolate(untrustedSpring, [0, 1], [12, 0])}px)`,
            }}
          >
            <AlertTriangle size={17} strokeWidth={2.8} color={TONE_STYLES.amber.main} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: TONE_STYLES.amber.main,
                whiteSpace: "nowrap",
              }}
            >
              untrusted input
            </span>
          </div>
        ) : null}

        {/* Forward lane between object and gate */}
        <svg
          width={FRAME_W}
          height={900}
          viewBox={`0 0 ${FRAME_W} 900`}
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
        >
          <line
            x1={500}
            y1={366}
            x2={584}
            y2={366}
            stroke="rgba(255,255,255,0.22)"
            strokeWidth={3}
            strokeDasharray="7 7"
          />
          <polygon points="598,366 582,357 582,375" fill="rgba(255,255,255,0.28)" />
          {showForwardPulse ? (
            <>
              <line
                x1={500}
                y1={366}
                x2={interpolate(forwardPulse, [0, 1], [500, 592])}
                y2={366}
                stroke={TOKENS.colors.accent}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle
                cx={interpolate(forwardPulse, [0, 1], [500, 592])}
                cy={366}
                r={7}
                fill={TOKENS.colors.accent}
              />
            </>
          ) : null}
          {/* Return lane */}
          <g opacity={laneProgress}>
            <line
              x1={GATE_LEFT + 70}
              y1={GATE_TOP + GATE_H}
              x2={GATE_LEFT + 70}
              y2={788}
              stroke={TONE_STYLES.rose.main}
              strokeWidth={3}
              strokeDasharray="8 7"
              strokeLinecap="round"
              opacity={0.75}
            />
            <line
              x1={GATE_LEFT + 70}
              y1={788}
              x2={280}
              y2={788}
              stroke={TONE_STYLES.rose.main}
              strokeWidth={3}
              strokeDasharray="8 7"
              strokeLinecap="round"
              opacity={0.75}
            />
            <line
              x1={280}
              y1={788}
              x2={280}
              y2={548}
              stroke={TONE_STYLES.rose.main}
              strokeWidth={3}
              strokeDasharray="8 7"
              strokeLinecap="round"
              opacity={0.75}
            />
            <polygon points="280,538 270,556 290,556" fill={TONE_STYLES.rose.main} />
          </g>
        </svg>

        {/* Incoming / retried response object */}
        <div
          style={{
            position: "absolute",
            left: cardLeft,
            top: cardTop,
            width: 420,
            height: 318,
            transform: `scale(${cardScale})`,
            transformOrigin: "top left",
            zIndex: 10,
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${
              fixed ? TONE_STYLES.emerald.border : frame >= retryCue ? TONE_STYLES.rose.border : TONE_STYLES.cyan.border
            }`,
            boxShadow: `0 0 ${fixed ? 26 : 18}px ${
              fixed ? TONE_STYLES.emerald.glow : frame >= retryCue ? TONE_STYLES.rose.glow : TONE_STYLES.cyan.glow
            }, 0 16px 34px rgba(0,0,0,0.38)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 0,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
              backgroundColor: "rgba(255,255,255,0.03)",
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
              response.json
            </span>
            <span
              style={{
                ...pillBase,
                fontSize: 12.5,
                color: TONE_STYLES.cyan.main,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
                borderRadius: 999,
                padding: "3px 10px",
              }}
            >
              <Check size={12} strokeWidth={3.4} />
              SCHEMA-VALID
            </span>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 48,
              bottom: 48,
              padding: "9px 18px",
              boxSizing: "border-box",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              lineHeight: 1.5,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "pre",
            }}
          >
            <div>{"{"}</div>
            <div>{'  "item": "laptop stand",'}</div>
            <div
              style={{
                color: fixed ? TONE_STYLES.emerald.main : frame >= retryCue ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                fontWeight: frame >= retryCue ? 800 : 600,
                backgroundColor: fixed
                  ? `rgba(52,211,153,${0.12 + fixFlash * 0.24})`
                  : frame >= retryCue
                    ? "rgba(251,113,133,0.16)"
                    : "transparent",
                borderRadius: 6,
              }}
            >
              {`  "price": ${price},`}
            </div>
            <div>{'  "quantity": 2,'}</div>
            <div
              style={{
                color: fixed ? TONE_STYLES.emerald.main : frame >= retryCue ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                fontWeight: frame >= retryCue ? 800 : 600,
                backgroundColor: fixed
                  ? `rgba(52,211,153,${0.12 + fixFlash * 0.24})`
                  : frame >= retryCue
                    ? "rgba(251,113,133,0.16)"
                    : "transparent",
                borderRadius: 6,
              }}
            >
              {`  "total": ${total}`}
            </div>
            <div>{"}"}</div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px",
              borderTop: `1px solid ${TOKENS.colors.border}`,
              backgroundColor: footerStyle.bg,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13.5,
                fontWeight: 800,
                color: footerStyle.main,
                whiteSpace: "nowrap",
              }}
            >
              {footerText}
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                color: TOKENS.colors.textSecondary,
                whiteSpace: "nowrap",
              }}
            >
              {frame >= fixCue ? "attempt 2" : "attempt 1"}
            </span>
          </div>
        </div>

        {/* Validation gate */}
        <div
          style={{
            position: "absolute",
            left: GATE_LEFT,
            top: GATE_TOP,
            width: GATE_W,
            height: GATE_H,
            borderRadius: 26,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= validateCue ? gateStyle.main : TOKENS.colors.borderStrong}`,
            boxShadow:
              gateGlow > 0
                ? `0 0 ${gateGlow}px ${gateStyle.glow}, 0 18px 40px rgba(0,0,0,0.34)`
                : "0 18px 40px rgba(0,0,0,0.34)",
            overflow: "hidden",
          }}
        >
          {/* scan beam */}
          {beamActive ? (
            <div
              style={{
                position: "absolute",
                left: 14,
                right: 14,
                top: beamTop - GATE_TOP,
                height: 36,
                borderRadius: 10,
                background:
                  "linear-gradient(180deg, rgba(56,189,248,0) 0%, rgba(56,189,248,0.22) 50%, rgba(56,189,248,0) 100%)",
                pointerEvents: "none",
              }}
            />
          ) : null}
          <div
            style={{
              position: "absolute",
              left: 24,
              right: 24,
              top: 20,
              height: 76,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: gateStyle.bg,
                border: `1.5px solid ${gateStyle.border}`,
              }}
            >
              {recoverableCue <= frame ? (
                <ShieldCheck size={30} strokeWidth={2.4} color={TOKENS.colors.accentEmerald} />
              ) : (
                <ShieldCheck size={30} strokeWidth={2.4} color={frame >= validateCue ? gateStyle.main : TOKENS.colors.textSecondary} />
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                VALIDATION GATE
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13.5, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                app-side checks · schema already valid
              </span>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 24,
              top: 108,
              width: GATE_W - 48,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {GATE_CHECKS.map((check, i) => (
              <GateCheckRow key={check.key} check={check} state={checkStates[i]} frame={frame} />
            ))}
          </div>
        </div>

        {/* Error packet on return lane */}
        {packetOpacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              left: packetX,
              top: packetY,
              transform: "translate(-50%, -50%)",
              zIndex: 12,
              opacity: packetOpacity,
              padding: "9px 18px",
              borderRadius: 999,
              backgroundColor: "rgba(40,18,28,0.96)",
              border: `1.5px solid ${TONE_STYLES.rose.main}`,
              boxShadow: `0 0 24px ${TONE_STYLES.rose.glow}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              color: TONE_STYLES.rose.main,
              whiteSpace: "nowrap",
            }}
          >
            {'{"error": "price must be ≤ 500"}'}
          </div>
        ) : null}

        {/* Database cylinder */}
        <div
          style={{
            position: "absolute",
            left: 1490,
            top: 300,
            width: 180,
            height: 300,
            opacity: 0.78 + 0.22 * Math.min(1, Math.max(0, recoverableSpring)),
          }}
        >
          <svg width={180} height={300} viewBox="0 0 180 300" style={{ overflow: "visible" }}>
            <path
              d="M 10 40 L 10 250 A 80 28 0 0 0 170 250 L 170 40 Z"
              fill={dbActive ? TONE_STYLES.emerald.bg : TOKENS.colors.surface}
              stroke={dbActive ? TONE_STYLES.emerald.main : TOKENS.colors.borderStrong}
              strokeWidth={2.5}
              style={{ filter: dbActive ? `drop-shadow(0 0 18px ${TONE_STYLES.emerald.glow})` : "none" }}
            />
            <path
              d="M 10 112 A 80 28 0 0 0 170 112"
              fill="none"
              stroke={dbActive ? TONE_STYLES.emerald.border : TOKENS.colors.border}
              strokeWidth={2}
            />
            <path
              d="M 10 184 A 80 28 0 0 0 170 184"
              fill="none"
              stroke={dbActive ? TONE_STYLES.emerald.border : TOKENS.colors.border}
              strokeWidth={2}
            />
            <ellipse
              cx={90}
              cy={40}
              rx={80}
              ry={28}
              fill={TOKENS.colors.surfaceElevated}
              stroke={dbActive ? TONE_STYLES.emerald.main : TOKENS.colors.borderStrong}
              strokeWidth={2.5}
            />
            <text
              x={90}
              y={150}
              textAnchor="middle"
              fill={dbActive ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={40}
              fontWeight={800}
            >
              DB
            </text>
            <text
              x={90}
              y={182}
              textAnchor="middle"
              fill={TOKENS.colors.textMuted}
              fontFamily={TOKENS.fonts.mono}
              fontSize={14}
              fontWeight={700}
            >
              records
            </text>
          </svg>
        </div>

        {/* validated stamp above DB */}
        {frame >= arrivalFrame - 2 ? (
          <div
            style={{
              position: "absolute",
              left: 1430,
              top: 226,
              width: 300,
              display: "flex",
              justifyContent: "center",
              opacity: Math.min(1, Math.max(0, stampSpring)),
              transform: `scale(${interpolate(stampSpring, [0, 1], [1.25, 1])}) rotate(${interpolate(
                stampSpring,
                [0, 1],
                [-6, -2]
              )}deg)`,
              transformOrigin: "center center",
            }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 22px",
                borderRadius: 16,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2.5px solid ${TONE_STYLES.emerald.main}`,
                boxShadow: `0 0 28px ${TONE_STYLES.emerald.glow}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
                color: TONE_STYLES.emerald.main,
                whiteSpace: "nowrap",
              }}
            >
              <Check size={28} strokeWidth={3.4} />
              validated
            </span>
          </div>
        ) : null}

        {/* Footer ownership caption */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 842,
            width: FRAME_W,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: TOKENS.colors.accent,
              opacity: fadeIn(frame, syntaxCue, 10),
              transform: `translateY(${interpolate(fadeIn(frame, syntaxCue, 10), [0, 1], [8, 0])}px)`,
            }}
          >
            grammar handles syntax
          </span>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              backgroundColor: TOKENS.colors.textMuted,
              opacity: fadeIn(frame, syntaxCue, 10),
            }}
          />
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: TOKENS.colors.accentEmerald,
              opacity: fadeIn(frame, appCue, 10),
              transform: `translateY(${interpolate(fadeIn(frame, appCue, 10), [0, 1], [8, 0])}px)`,
            }}
          >
            your application owns correctness
          </span>
        </div>
      </div>
    </SceneBeat>
  );
};

/* ------------------------------------------------------------------ */
/* Paragraph 13 — Choose the Enforcement Layer                         */
/* ------------------------------------------------------------------ */

const HOSTED_PROVIDERS: { name: string; detail: string }[] = [
  { name: "OpenAI", detail: "strict: true" },
  { name: "Anthropic · Claude", detail: "output_config" },
  { name: "Gemini", detail: "responseSchema" },
];

const MINI_INTERFACES: { engine: string; tag: string }[] = [
  { engine: "vLLM", tag: "json · regex · choice · grammar" },
  { engine: "llama.cpp", tag: "GBNF" },
  { engine: "Outlines", tag: "FSM" },
];

const EnforcementLayerBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { keepAtEnd: true });

  const hostedCue = cueFrame(clip, "hosted", 95, chapterStartFrame);
  const controlCue = cueFrame(clip, "control", 299, chapterStartFrame);
  const cacheCue = cueFrame(clip, "cache", 205, chapterStartFrame);
  const jsonCue = cueFrame(clip, "json", 364, chapterStartFrame);
  const regexCue = cueFrame(clip, "regex", 390, chapterStartFrame);
  const choicesCue = cueFrame(clip, "choices", 409, chapterStartFrame);
  const grammarsCue = cueFrame(clip, "grammars", 440, chapterStartFrame, 1);
  const guidanceCue = cueFrame(clip, "guidance", 483, chapterStartFrame);
  const llamaCue = cueFrame(clip, "llama", 527, chapterStartFrame);
  const outlinesCue = cueFrame(clip, "outlines", 622, chapterStartFrame);
  const interfacesCue = cueFrame(clip, "interfaces", 751, chapterStartFrame);
  const sameCue = cueFrame(clip, "same", 812, chapterStartFrame);
  const grammarNodeCue = sameCue + 44;
  const maskNodeCue = cueFrame(clip, "masked", 910, chapterStartFrame);
  const chooseCue = cueFrame(clip, "choose", 931, chapterStartFrame);
  const logoCue = cueFrame(clip, "logo", 1001, chapterStartFrame);

  const cacheSpring = springAt(frame, fps, cacheCue, { damping: 16, stiffness: 170, mass: 0.8 });
  const vllmSpring = springAt(frame, fps, controlCue + 4, { damping: 16, stiffness: 160, mass: 0.85 });
  const llamaSpring = springAt(frame, fps, llamaCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const outlinesSpring = springAt(frame, fps, outlinesCue, { damping: 16, stiffness: 160, mass: 0.85 });

  const merge = progressBetween(frame, sameCue, sameCue + 16);
  const topOpacity = 1 - merge;
  const unifiedOpacity = merge;

  const schemaSpring = springAt(frame, fps, sameCue, { damping: 15, stiffness: 170, mass: 0.85 });
  const grammarSpring = springAt(frame, fps, grammarNodeCue, { damping: 15, stiffness: 170, mass: 0.85 });
  const maskSpring = springAt(frame, fps, maskNodeCue, { damping: 15, stiffness: 170, mass: 0.85 });
  const chooseIn = fadeIn(frame, chooseCue, 12);
  const logoOn = frame >= logoCue;
  const logoSwapped = frame >= logoCue + 5;
  const logoScreen = fadeIn(frame, logoCue, 4);
  const swapSpring = springAt(frame, fps, logoCue + 5, { damping: 13, stiffness: 200, mass: 0.7 });

  const vllmTags: { label: string; cue: number }[] = [
    { label: "JSON", cue: jsonCue },
    { label: "regex", cue: regexCue },
    { label: "choice", cue: choicesCue },
    { label: "grammar", cue: grammarsCue },
  ];

  const nodes: {
    key: string;
    number: string;
    title: string;
    sub: string;
    tone: SemanticTone;
    spring: number;
  }[] = [
    { key: "schema", number: "01", title: "SCHEMA", sub: "schema in", tone: "cyan", spring: schemaSpring },
    { key: "grammar", number: "02", title: "GRAMMAR", sub: "grammar compiled", tone: "cyan", spring: grammarSpring },
    { key: "mask", number: "03", title: "MASK", sub: "invalid tokens masked", tone: "emerald", spring: maskSpring },
  ];

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: FRAME_W, height: 900 }}>
        {/* Hosted APIs panel */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 90,
            width: 790,
            height: 610,
            borderRadius: 26,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.borderStrong}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
            padding: 28,
            boxSizing: "border-box",
            opacity: topOpacity,
            transform: `translateY(${-18 * merge}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              }}
            >
              <Cloud size={36} strokeWidth={2.2} color={TOKENS.colors.accent} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                Hosted APIs
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                schema support with no infrastructure
              </span>
            </div>
          </div>

          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
            {HOSTED_PROVIDERS.map((provider, i) => {
              const sp = springAt(frame, fps, hostedCue + i * 6, { damping: 16, stiffness: 175, mass: 0.8 });
              return (
                <div
                  key={provider.name}
                  style={{
                    height: 90,
                    boxSizing: "border-box",
                    borderRadius: 18,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "0 22px",
                    opacity: Math.min(1, Math.max(0, sp)),
                    transform: `translateX(${interpolate(sp, [0, 1], [-22, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: TOKENS.colors.accent,
                        boxShadow: `0 0 12px ${TONE_STYLES.cyan.glow}`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 27,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {provider.name}
                    </span>
                  </div>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: TOKENS.colors.accent,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1px solid ${TONE_STYLES.cyan.border}`,
                      borderRadius: 999,
                      padding: "6px 14px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {provider.detail}
                  </span>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 22,
              height: 96,
              boxSizing: "border-box",
              borderRadius: 18,
              backgroundColor: "rgba(56,189,248,0.06)",
              border: `1.5px dashed ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "0 22px",
              opacity: Math.min(1, Math.max(0, cacheSpring)),
              transform: `translateY(${interpolate(cacheSpring, [0, 1], [16, 0])}px)`,
            }}
          >
            <Database size={28} strokeWidth={2.2} color={TOKENS.colors.accent} />
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                compiled grammars cached for you
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                first request compiles · later requests reuse
              </span>
            </div>
          </div>
        </div>

        {/* Open weight panel */}
        <div
          style={{
            position: "absolute",
            left: 870,
            top: 90,
            width: 790,
            height: 610,
            borderRadius: 26,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.borderStrong}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
            padding: 28,
            boxSizing: "border-box",
            opacity: topOpacity,
            transform: `translateY(${-18 * merge}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 66,
                height: 66,
                borderRadius: 20,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              }}
            >
              <Server size={36} strokeWidth={2.2} color={TOKENS.colors.accent} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                Open weight
              </span>
              <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                you run the model and the stack
              </span>
            </div>
          </div>

          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 14 }}>
            {/* vLLM */}
            <div
              style={{
                minHeight: 186,
                boxSizing: "border-box",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                padding: "16px 22px",
                opacity: Math.min(1, Math.max(0, vllmSpring)),
                transform: `translateX(${interpolate(vllmSpring, [0, 1], [22, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 27, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  vLLM
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                    letterSpacing: "0.06em",
                  }}
                >
                  SERVING ENGINE
                </span>
              </div>
              <div style={{ marginTop: 14, display: "flex", gap: 12, flexWrap: "nowrap" }}>
                {vllmTags.map((tag) => {
                  const tagSp = springAt(frame, fps, tag.cue, { damping: 14, stiffness: 200, mass: 0.65 });
                  return (
                    <span
                      key={tag.label}
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 800,
                        color: TOKENS.colors.accent,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                        borderRadius: 12,
                        padding: "6px 15px",
                        opacity: Math.min(1, Math.max(0, tagSp)),
                        transform: `scale(${interpolate(tagSp, [0, 1], [0.86, 1])})`,
                        display: "inline-block",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {tag.label}
                    </span>
                  );
                })}
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: fadeIn(frame, guidanceCue, 8),
                  whiteSpace: "nowrap",
                }}
              >
                full grammars via XGrammar or Guidance
              </div>
            </div>

            {/* llama.cpp */}
            <div
              style={{
                height: 86,
                boxSizing: "border-box",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                padding: "0 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: Math.min(1, Math.max(0, llamaSpring)),
                transform: `translateX(${interpolate(llamaSpring, [0, 1], [22, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  llama.cpp
                </span>
                <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                  its own grammar format
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1px solid ${TONE_STYLES.emerald.border}`,
                  borderRadius: 999,
                  padding: "6px 15px",
                  whiteSpace: "nowrap",
                }}
              >
                GBNF grammar
              </span>
            </div>

            {/* Outlines */}
            <div
              style={{
                height: 86,
                boxSizing: "border-box",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                padding: "0 22px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: Math.min(1, Math.max(0, outlinesSpring)),
                transform: `translateX(${interpolate(outlinesSpring, [0, 1], [22, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Outlines
                </span>
                <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                  guided generation
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 999,
                  padding: "6px 15px",
                  whiteSpace: "nowrap",
                }}
              >
                FSM
              </span>
            </div>
          </div>
        </div>

        {/* Interfaces: three mini cards */}
        {frame >= interfacesCue - 2 && merge < 1 ? (
          <div style={{ position: "absolute", left: 60, top: 730, width: 1600, display: "flex", gap: 20 }}>
            {MINI_INTERFACES.map((item, i) => {
              const sp = springAt(frame, fps, interfacesCue + i * 5, { damping: 15, stiffness: 180, mass: 0.75 });
              return (
                <div
                  key={item.engine}
                  style={{
                    width: 520,
                    height: 120,
                    boxSizing: "border-box",
                    borderRadius: 20,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                    boxShadow: "0 14px 30px rgba(0,0,0,0.32)",
                    padding: "14px 20px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: Math.min(1, Math.max(0, sp)) * (1 - merge),
                    transform: `translateY(${interpolate(sp, [0, 1], [20, 0]) + 14 * merge}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      {item.engine}
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13.5,
                        fontWeight: 800,
                        color: TOKENS.colors.accent,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1px solid ${TONE_STYLES.cyan.border}`,
                        borderRadius: 999,
                        padding: "4px 12px",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                    }}
                  >
                    <span style={{ color: TOKENS.colors.accent }}>schema</span>
                    <span style={{ color: TOKENS.colors.textMuted }}>→</span>
                    <span style={{ color: TOKENS.colors.accent }}>grammar</span>
                    <span style={{ color: TOKENS.colors.textMuted }}>→</span>
                    <span style={{ color: TOKENS.colors.accentEmerald }}>mask</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : null}

        {/* Unified mental-model strip */}
        {frame >= sameCue - 2 ? (
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 190,
              width: 1600,
              height: 486,
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              boxShadow: "0 20px 44px rgba(0,0,0,0.36)",
              opacity: unifiedOpacity,
              transform: `translateY(${interpolate(merge, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 34,
                top: 26,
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
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.textSecondary,
                }}
              >
                ONE MENTAL MODEL
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                }}
              >
                hosted or self-run
              </span>
            </div>

            <svg
              width={1600}
              height={486}
              viewBox="0 0 1600 486"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
            >
              <SvgLink
                x1={466}
                y1={228}
                x2={572}
                y2={228}
                progress={progressBetween(frame, grammarNodeCue - 6, grammarNodeCue + 10)}
                tone="cyan"
                strokeWidth={4}
                arrow
              />
              <SvgLink
                x1={1026}
                y1={228}
                x2={1132}
                y2={228}
                progress={progressBetween(frame, maskNodeCue - 6, maskNodeCue + 10)}
                tone="cyan"
                strokeWidth={4}
                arrow
              />
            </svg>

            {nodes.map((node, i) => {
              const tone = TONE_STYLES[node.tone];
              const sp = Math.min(1, Math.max(0, node.spring));
              return (
                <div
                  key={node.key}
                  style={{
                    position: "absolute",
                    left: 30 + i * 560,
                    top: 112,
                    width: 420,
                    height: 232,
                    boxSizing: "border-box",
                    borderRadius: 24,
                    backgroundColor: tone.bg,
                    border: `2px solid ${tone.main}`,
                    boxShadow: `0 0 34px ${tone.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    opacity: sp,
                    transform: `translateY(${interpolate(sp, [0, 1], [22, 0])}px) scale(${interpolate(sp, [0, 1], [0.92, 1])})`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.14em",
                      color: tone.main,
                    }}
                  >
                    {node.number}
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 48,
                      fontWeight: 700,
                      letterSpacing: "-0.01em",
                      color: TOKENS.colors.textPrimary,
                      lineHeight: 1,
                    }}
                  >
                    {node.title}
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: tone.main,
                      marginTop: 4,
                    }}
                  >
                    {node.sub}
                  </span>
                </div>
              );
            })}

            {/* Choice bar + badge swap */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 378,
                width: 1600,
                height: 78,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 26,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  opacity: chooseIn,
                  transform: `translateY(${interpolate(chooseIn, [0, 1], [12, 0])}px)`,
                  whiteSpace: "nowrap",
                }}
              >
                Choose based on where the model runs
              </span>
              {logoOn ? (
                <div style={{ position: "relative", width: 270, height: 62, display: "flex", alignItems: "center" }}>
                  {!logoSwapped ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "10px 22px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `1.5px solid ${TONE_STYLES.rose.main}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 800,
                        color: TONE_STYLES.rose.main,
                        opacity: logoScreen,
                        whiteSpace: "nowrap",
                      }}
                    >
                      <X size={22} strokeWidth={3.2} />
                      <span style={{ textDecoration: "line-through", textDecorationThickness: "3px" }}>logo</span>
                    </span>
                  ) : (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "10px 22px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `2px solid ${TONE_STYLES.emerald.main}`,
                        boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 800,
                        color: TONE_STYLES.emerald.main,
                        whiteSpace: "nowrap",
                        transform: `scale(${interpolate(swapSpring, [0, 1], [0.82, 1])})`,
                        opacity: Math.min(1, Math.max(0, swapSpring)),
                      }}
                    >
                      <Check size={22} strokeWidth={3.2} />
                      where it runs
                    </span>
                  )}
                </div>
              ) : null}
            </div>
          </div>
        ) : null}
      </div>
    </SceneBeat>
  );
};

/* ------------------------------------------------------------------ */
/* Chapter shell                                                       */
/* ------------------------------------------------------------------ */

export const ProductionPlaybookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip11 = clips[0];
  const clip12 = clips[1];
  const clip13 = clips[2];

  const beat11 = clipRange(clip11, chapter.startFrame, 0, chapter.durationInFrames);
  const beat12 = clipRange(clip12, chapter.startFrame, 0, chapter.durationInFrames);
  const beat13 = clipRange(clip13, chapter.startFrame, 0, chapter.durationInFrames);

  const thinksCue = cueFrame(clip11, "thinks", 106, chapter.startFrame);
  const scratchpadCue = cueFrame(clip11, "scratchpad", 242, chapter.startFrame);
  const thinkingCue = cueFrame(clip11, "thinking", 551, chapter.startFrame);
  const verdictCue = cueFrame(clip11, "verdict", 781, chapter.startFrame);

  const validateCue = cueFrame(clip12, "validate", 44, chapter.startFrame);
  const untrustedCue = cueFrame(clip12, "untrusted", 320, chapter.startFrame);
  const retryCue = cueFrame(clip12, "retry", 477, chapter.startFrame);
  const recoverableCue = cueFrame(clip12, "recoverable", 728, chapter.startFrame);

  const hostedCue = cueFrame(clip13, "hosted", 95, chapter.startFrame);
  const controlCue = cueFrame(clip13, "control", 299, chapter.startFrame);
  const interfacesCue = cueFrame(clip13, "interfaces", 751, chapter.startFrame);
  const sameCue = cueFrame(clip13, "same", 812, chapter.startFrame);
  const logoCue = cueFrame(clip13, "logo", 1001, chapter.startFrame);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="emerald">
      {/* P11 */}
      <Sfx name="swish" from={thinksCue} volume={0.24} />
      <Sfx name="slide" from={scratchpadCue} volume={0.26} />
      <Sfx name="pop-in" from={thinkingCue} volume={0.26} />
      <Sfx name="success-ding" from={verdictCue} volume={0.26} />

      {/* P12 */}
      <Sfx name="click-subtle" from={validateCue} volume={0.24} />
      <Sfx name="thud-low" from={untrustedCue} volume={0.26} />
      <Sfx name="swish" from={retryCue} volume={0.26} />
      <Sfx name="success-ding" from={recoverableCue} volume={0.26} />

      {/* P13 */}
      <Sfx name="pop-in" from={hostedCue} volume={0.26} />
      <Sfx name="power-up" from={controlCue} durationInFrames={28} volume={0.22} />
      <Sfx name="swish" from={interfacesCue} volume={0.24} />
      <Sfx name="chime-positive" from={sameCue} durationInFrames={34} volume={0.24} />
      <Sfx name="click-subtle" from={logoCue} volume={0.26} />

      <DesignForReasoningBeat
        frame={frame}
        fps={fps}
        clip={clip11}
        chapterStartFrame={chapter.startFrame}
        start={beat11.start}
        end={beat12.start}
      />
      <ValidationGateBeat
        frame={frame}
        fps={fps}
        clip={clip12}
        chapterStartFrame={chapter.startFrame}
        start={beat12.start}
        end={beat13.start}
      />
      <EnforcementLayerBeat
        frame={frame}
        fps={fps}
        clip={clip13}
        chapterStartFrame={chapter.startFrame}
        start={beat13.start}
        end={beat13.end}
      />
    </Stage>
  );
};
