import React from "react";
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
import { SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;

const Reveal: React.FC<{
  frame: number;
  fps: number;
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  distance?: number;
  scaleFrom?: number;
}> = ({ frame, fps, at, children, style, distance = 18, scaleFrom = 1 }) => {
  const p = springAt(frame, fps, at, { damping: 16, stiffness: 150, mass: 0.85 });
  if (p <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px) scale(${interpolate(
          p,
          [0, 1],
          [scaleFrom, 1]
        )})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Panel: React.FC<{
  tone?: SemanticTone;
  glow?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ tone = "neutral", glow = false, children, style }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        boxSizing: "border-box",
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${tone === "neutral" ? TOKENS.colors.border : t.border}`,
        borderRadius: 24,
        boxShadow: glow
          ? `0 0 38px ${t.glow}, 0 20px 42px rgba(0, 0, 0, 0.34)`
          : "0 18px 38px rgba(0, 0, 0, 0.3)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const BeatShell: React.FC<{
  visible: boolean;
  opacity: number;
  translateY: number;
  children: React.ReactNode;
}> = ({ visible, opacity, translateY, children }) => {
  if (!visible) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {children}
    </div>
  );
};

/** Paragraph 5 — Millennium claims & the math backlash (full-canvas equation desk). */
const MillenniumDeskBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const claimsCue = cueFrame(clip, "claims", 24, chapter.startFrame);
  const internalCue = cueFrame(clip, "internal", 140, chapter.startFrame);
  const creditCue = cueFrame(clip, "credit", 440, chapter.startFrame);
  const hypothesisCue = cueFrame(clip, "hypothesis", 640, chapter.startFrame);
  const warnedCue = cueFrame(clip, "warned", 720, chapter.startFrame);

  const sheetP = springAt(frame, fps, claimsCue, { damping: 17, stiffness: 140 });
  const shiftP = springAt(frame, fps, creditCue, { damping: 18, stiffness: 120, mass: 1 });
  const leanP = springAt(frame, fps, internalCue + 4, { damping: 13, stiffness: 190, mass: 0.7 });
  const riemannP = springAt(frame, fps, hypothesisCue, { damping: 16, stiffness: 150 });
  const bannerP = springAt(frame, fps, warnedCue, { damping: 17, stiffness: 140 });
  const slot1P = progressBetween(frame, internalCue, internalCue + 18);
  const slot2P = progressBetween(frame, hypothesisCue, hypothesisCue + 18);

  const sheetX = interpolate(shiftP, [0, 1], [426, 0]);
  const slots = ["01", "02", "03", "04", "05", "06", "07"];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={claimsCue} volume={0.24} />
      <Sfx name="success-ding" from={internalCue} volume={0.26} />
      <Sfx name="data-blip" from={creditCue} volume={0.24} />
      <Sfx name="pop-in" from={hypothesisCue} volume={0.26} />
      <Sfx name="thud-low" from={warnedCue} volume={0.2} />

      {/* Millennium Problems strip */}
      <div
        style={{
          position: "absolute",
          left: 44,
          top: 20,
          width: 1672,
          height: 92,
          opacity: sheetP,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            height: "100%",
          }}
        >
          <div
            style={{
              width: 214,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.1em",
              lineHeight: 1.4,
              color: TOKENS.colors.textSecondary,
              flexShrink: 0,
            }}
          >
            MILLENNIUM PRIZE
            <br />
            PROBLEMS · 7
          </div>
          {slots.map((n, idx) => {
            const lit = idx === 0 ? slot1P : idx === 1 ? slot2P : 0;
            const tone: SemanticTone = idx === 0 ? "cyan" : idx === 1 ? "amber" : "neutral";
            const t = TONE_STYLES[tone];
            const label =
              idx === 0 ? "Navier–Stokes" : idx === 1 ? "Riemann" : "—";
            return (
              <div
                key={n}
                style={{
                  flex: 1,
                  height: 62,
                  borderRadius: 14,
                  backgroundColor:
                    lit > 0.05 ? t.bg : "rgba(255, 255, 255, 0.03)",
                  border: `1.5px solid ${
                    lit > 0.05 ? t.border : TOKENS.colors.border
                  }`,
                  boxShadow: lit > 0.05 ? `0 0 22px ${t.glow}` : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.14em",
                    color: lit > 0.05 ? t.main : TOKENS.colors.textMuted,
                  }}
                >
                  {n}
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color:
                      lit > 0.05 ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                  }}
                >
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Left proof sheet (starts centered, shifts left on "credit") */}
      {sheetP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 44,
            top: 142,
            width: 820,
            height: 492,
            opacity: sheetP,
            transform: `translateX(${sheetX}px) translateY(${interpolate(
              sheetP,
              [0, 1],
              [24, 0]
            )}px)`,
          }}
        >
          <Panel tone="cyan" glow style={{ width: "100%", height: "100%", padding: "30px 34px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accent,
              }}
            >
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accent,
                }}
              />
              SEPTEMBER 2026 · OPENAI INTERNAL SYSTEM
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: TOKENS.fonts.display,
                fontSize: 56,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Navier–Stokes
            </div>
            <div style={{ marginTop: 10, display: "flex", gap: 10 }}>
              <span
                style={{
                  padding: "5px 14px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                }}
              >
                Millennium Prize Problem #1
              </span>
            </div>

            <div
              style={{
                marginTop: 24,
                padding: "28px 26px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${TOKENS.colors.border}`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: "0.01em",
                  color: TOKENS.colors.textPrimary,
                  whiteSpace: "nowrap",
                }}
              >
                ∂u/∂t + (u·∇)u = −∇p + νΔu
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Existence and smoothness of solutions · 3D incompressible flow
              </div>
            </div>

            <div
              style={{
                marginTop: 20,
                fontSize: 19,
                lineHeight: 1.45,
                color: TOKENS.colors.textSecondary,
              }}
            >
              OpenAI said an internal system had solved it — with a proof
              checked in Lean.
            </div>

            {/* Lean stamp */}
            {frame >= internalCue ? (
              <div
                style={{
                  position: "absolute",
                  right: 28,
                  top: 150,
                  opacity: Math.min(1, leanP * 1.4),
                  transform: `scale(${interpolate(leanP, [0, 1], [1.6, 1])}) rotate(-8deg)`,
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "rgba(6, 30, 24, 0.92)",
                  border: `3px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                ✓ LEAN VERIFIED
              </div>
            ) : null}
          </Panel>
        </div>
      ) : null}

      {/* Priority dispute annotation */}
      <Reveal frame={frame} fps={fps} at={creditCue} style={{ left: 44, top: 656 }} distance={14}>
        <div
          style={{
            width: 820,
            height: 104,
            boxSizing: "border-box",
            borderRadius: 18,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `1.5px solid ${TONE_STYLES.rose.border}`,
            padding: "16px 22px",
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            {[0, 1].map((i) => (
              <div
                key={i}
                style={{
                  width: 36,
                  height: 36,
                  marginLeft: i === 0 ? 0 : -10,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                }}
              >
                {i === 0 ? "M1" : "M2"}
              </div>
            ))}
          </div>
          <div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentRose,
              }}
            >
              PRIORITY DISPUTE
            </div>
            <div style={{ marginTop: 4, fontSize: 20, lineHeight: 1.35, color: TOKENS.colors.textPrimary }}>
              Two mathematicians say the models built on their work without credit.
            </div>
          </div>
        </div>
      </Reveal>

      {/* Riemann claim card */}
      <Reveal
        frame={frame}
        fps={fps}
        at={hypothesisCue}
        style={{ left: 904, top: 160 }}
        distance={26}
        scaleFrom={0.95}
      >
        <Panel tone="amber" glow style={{ width: 812, height: 420, padding: "28px 32px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentWarm,
              }}
            >
              NOVEMBER 2026 · CLAUDE-ASSISTED CLAIM
            </span>
            <span
              style={{
                padding: "5px 13px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1px solid ${TONE_STYLES.amber.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
              }}
            >
              CLAIMED · CONTESTED
            </span>
          </div>
          <div
            style={{
              marginTop: 16,
              fontFamily: TOKENS.fonts.display,
              fontSize: 54,
              fontWeight: 700,
              letterSpacing: "-0.025em",
              lineHeight: 1.05,
              color: TOKENS.colors.textPrimary,
            }}
          >
            Riemann hypothesis
          </div>
          <div
            style={{
              marginTop: 22,
              padding: "24px 26px",
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 40,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              ζ(s) = 0 ⇒ Re(s) = ½
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.colors.textMuted,
                lineHeight: 1.4,
                textAlign: "right",
              }}
            >
              ALL NON-TRIVIAL
              <br />
              ZEROS
            </span>
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 20,
              lineHeight: 1.45,
              color: TOKENS.colors.textSecondary,
            }}
          >
            An Anthropic employee said Claude had found a proof — one of the
            seven Millennium Prize Problems.
          </div>
        </Panel>
      </Reveal>

      {/* Fields Medalists banner */}
      <Reveal
        frame={frame}
        fps={fps}
        at={warnedCue}
        style={{ left: 44, top: 786 }}
        distance={18}
      >
        <div
          style={{
            width: 1672,
            height: 118,
            boxSizing: "border-box",
            borderRadius: 20,
            backgroundColor: "rgba(251, 113, 133, 0.08)",
            border: `1.5px solid ${TONE_STYLES.rose.border}`,
            boxShadow: `0 0 30px ${TONE_STYLES.rose.glow}`,
            padding: "18px 26px",
            display: "flex",
            alignItems: "center",
            gap: 22,
            opacity: Math.min(1, bannerP * 1.15),
          }}
        >
          <div
            style={{
              width: 52,
              height: 62,
              borderRadius: 10,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `1.5px solid ${TONE_STYLES.rose.border}`,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 6,
              padding: "0 10px",
              boxSizing: "border-box",
            }}
          >
            {[1, 0.8, 0.9, 0.65].map((w, i) => (
              <div
                key={i}
                style={{
                  height: 3,
                  width: `${w * 100}%`,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accentRose,
                  opacity: 0.8,
                }}
              />
            ))}
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentRose,
              }}
            >
              OPEN LETTER · 28 FIELDS MEDALISTS WARNED
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: TOKENS.fonts.display,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              “A Severe Misalignment of AI in Mathematics”
            </div>
          </div>
          <div
            style={{
              width: 360,
              fontSize: 18,
              lineHeight: 1.35,
              color: TOKENS.colors.textSecondary,
            }}
          >
            Treating unsolved problems as benchmarks risks distorting the field itself.
          </div>
        </div>
      </Reveal>
    </BeatShell>
  );
};

/** Paragraph 6 — AI building AI? (full-canvas recursive-loop diagram). */
const RecursiveLoopBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const strangerCue = cueFrame(clip, "stranger", 26, chapter.startFrame);
  const reportedCue = cueFrame(clip, "reported", 146, chapter.startFrame);
  const engineersCue = cueFrame(clip, "engineers", 256, chapter.startFrame);
  const evaluatorCue = cueFrame(clip, "evaluator", 416, chapter.startFrame);
  const insidersCue = cueFrame(clip, "insiders", 655, chapter.startFrame);

  const loopP = springAt(frame, fps, strangerCue, { damping: 18, stiffness: 130, mass: 0.95 });
  const arcP = progressBetween(frame, reportedCue, reportedCue + 44);
  const barsP = springAt(frame, fps, engineersCue, { damping: 16, stiffness: 150 });
  const evalP = springAt(frame, fps, evaluatorCue, { damping: 18, stiffness: 130 });
  const metrP = springAt(frame, fps, evaluatorCue, { damping: 16, stiffness: 150 });
  const stripP = springAt(frame, fps, insidersCue, { damping: 17, stiffness: 140 });

  const loopShiftX = interpolate(evalP, [0, 1], [-180, 0]);
  const loopScale = interpolate(evalP, [0, 1], [0.94, 1]);
  const cx = 1240;
  const cy = 420;
  const r = 200;
  const circumference = 2 * Math.PI * r;
  const drawP = progressBetween(frame, strangerCue, strangerCue + 32);
  const barGrowP = progressBetween(frame, engineersCue, engineersCue + 24);

  const curveP = progressBetween(frame, evaluatorCue + 4, evaluatorCue + 34);

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={strangerCue} volume={0.24} />
      <Sfx name="pop-in" from={reportedCue} volume={0.26} />
      <Sfx name="data-blip" from={engineersCue} volume={0.24} />
      <Sfx name="success-ding" from={evaluatorCue} volume={0.26} />
      <Sfx name="slide" from={insidersCue} volume={0.24} />

      {/* 8x code shipped card */}
      <Reveal
        frame={frame}
        fps={fps}
        at={engineersCue}
        style={{ left: 44, top: 140 }}
        scaleFrom={0.94}
      >
        <Panel tone="cyan" style={{ width: 520, height: 276, padding: "24px 28px" }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOKENS.colors.accent,
            }}
          >
            ANTHROPIC INSTITUTE · JUNE 2026
          </div>
          <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 14 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 92,
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                color: TOKENS.colors.accent,
              }}
            >
              8×
            </span>
            <span style={{ fontSize: 21, lineHeight: 1.25, color: TOKENS.colors.textPrimary, fontWeight: 600 }}>
              code shipped
              <br />
              per quarter
            </span>
          </div>
          {/* Bar pair */}
          <div
            style={{
              marginTop: 20,
              display: "flex",
              alignItems: "flex-end",
              gap: 22,
              height: 74,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: 54,
                  height: 10,
                  borderRadius: "4px 4px 0 0",
                  backgroundColor: "rgba(255,255,255,0.22)",
                }}
              />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textMuted }}>
                2021–25 avg
              </span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
              <div
                style={{
                  width: 54,
                  height: Math.max(10, 56 * barGrowP * barsP),
                  borderRadius: "4px 4px 0 0",
                  background:
                    "linear-gradient(180deg, rgba(56,189,248,0.95), rgba(56,189,248,0.3))",
                }}
              />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, color: TOKENS.colors.accent }}>
                now
              </span>
            </div>
            <div
              style={{
                flex: 1,
                paddingBottom: 22,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 28,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                lineHeight: 1.05,
              }}
            >
              engineers ship more code
            </div>
          </div>
        </Panel>
      </Reveal>

      {/* METR slope panel */}
      <Reveal
        frame={frame}
        fps={fps}
        at={evaluatorCue}
        style={{ left: 44, top: 446 }}
        distance={22}
      >
        <Panel tone="emerald" glow style={{ width: 620, height: 360, padding: "24px 28px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              METR · INDEPENDENT EVALUATION · NOV 2026
            </span>
          </div>
          <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 12 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 50,
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              ~2× faster
            </span>
            <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
              improvement
            </span>
          </div>
          <div style={{ position: "relative", marginTop: 12, height: 200 }}>
            <svg width={564} height={200} viewBox="0 0 564 200">
              <line x1={20} y1={172} x2={548} y2={172} stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
              <line x1={20} y1={16} x2={20} y2={172} stroke="rgba(255,255,255,0.2)" strokeWidth={1.5} />
              {/* earlier rate reference */}
              <line
                x1={20}
                y1={150}
                x2={300}
                y2={104}
                stroke="rgba(255,255,255,0.28)"
                strokeWidth={2}
                strokeDasharray="6 7"
              />
              {/* new slope */}
              <path
                d="M300 104 L540 20"
                fill="none"
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - curveP}
              />
              <path
                d="M20 150 L300 104"
                fill="none"
                stroke="rgba(52, 211, 153, 0.6)"
                strokeWidth={3}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - curveP}
              />
              <circle cx={300} cy={104} r={7} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
              <circle cx={540} cy={20} r={7} fill={TOKENS.colors.accentEmerald} />
              <text
                x={20}
                y={194}
                fill={TOKENS.colors.textMuted}
                fontFamily="JetBrains Mono, monospace"
                fontSize={14}
                fontWeight={700}
              >
                WELL-SPECIFIED TASKS
              </text>
              <text
                x={412}
                y={60}
                fill={TOKENS.colors.accentEmerald}
                fontFamily="JetBrains Mono, monospace"
                fontSize={16}
                fontWeight={700}
                opacity={evalP}
              >
                ~2× earlier rate
              </text>
            </svg>
          </div>
        </Panel>
      </Reveal>

      {/* Recursive loop */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: CANVAS_W,
          height: 820,
          opacity: loopP,
          transform: `translateX(${loopShiftX}px) scale(${loopScale})`,
          transformOrigin: `${cx}px ${cy}px`,
        }}
      >
        <svg
          width={CANVAS_W}
          height={820}
          viewBox={`0 0 ${CANVAS_W} 820`}
          style={{ position: "absolute", left: 0, top: 0 }}
        >
          {/* faint track */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth={16}
          />
          {/* loop draw */}
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="rgba(56,189,248,0.5)"
            strokeWidth={4}
            strokeDasharray={`${circumference * drawP} ${circumference}`}
            transform={`rotate(-90 ${cx} ${cy})`}
          />
          {/* >80% emerald arc */}
          {arcP > 0.01 ? (
            <circle
              cx={cx}
              cy={cy}
              r={r}
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={16}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={`${0.8 * arcP} 1`}
              transform={`rotate(-90 ${cx} ${cy})`}
              style={{ filter: `drop-shadow(0 0 16px ${TOKENS.colors.accentGlow})` }}
            />
          ) : null}
          {/* directional arrowheads */}
          {[45, 135, 225, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x = cx + Math.cos(rad) * r;
            const y = cy + Math.sin(rad) * r;
            return (
              <circle
                key={deg}
                cx={x}
                cy={y}
                r={8}
                fill={TOKENS.colors.accent}
                stroke={TOKENS.colors.background}
                strokeWidth={3}
              />
            );
          })}
        </svg>

        {/* Loop nodes */}
        <div
          style={{
            position: "absolute",
            left: cx - 88,
            top: cy - r - 38,
            width: 176,
            padding: "12px 18px",
            boxSizing: "border-box",
            borderRadius: 16,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            textAlign: "center",
            fontFamily: TOKENS.fonts.display,
            fontSize: 26,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
          }}
        >
          Claude
        </div>
        <div
          style={{
            position: "absolute",
            left: cx + r - 76,
            top: cy - 26,
            width: 152,
            padding: "12px 10px",
            boxSizing: "border-box",
            borderRadius: 16,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            textAlign: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 22,
            fontWeight: 700,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          code
        </div>
        <div
          style={{
            position: "absolute",
            left: cx - 102,
            top: cy + r - 4,
            width: 204,
            padding: "12px 16px",
            boxSizing: "border-box",
            borderRadius: 16,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            textAlign: "center",
            fontFamily: TOKENS.fonts.display,
            fontSize: 26,
            fontWeight: 700,
            color: TOKENS.colors.textPrimary,
          }}
        >
          engineers
        </div>
        <div
          style={{
            position: "absolute",
            left: cx - r - 82,
            top: cy - 26,
            width: 164,
            padding: "12px 10px",
            boxSizing: "border-box",
            borderRadius: 16,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            textAlign: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            color: TOKENS.colors.accent,
            lineHeight: 1.25,
          }}
        >
          next
          <br />
          Claude
        </div>

        {/* Center label */}
        <div
          style={{
            position: "absolute",
            left: cx - 170,
            top: cy - 96,
            width: 340,
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            SELF-IMPROVEMENT LOOP
          </div>
          {frame >= reportedCue ? (
            <>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 64,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  color: TOKENS.colors.accentEmerald,
                  opacity: arcP,
                  textShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                }}
              >
                &gt;80%
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 17,
                  lineHeight: 1.3,
                  color: TOKENS.colors.textSecondary,
                  opacity: arcP,
                }}
              >
                of Anthropic&apos;s code
                <br />
                written by Claude
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* Pacing the Frontier strip */}
      <Reveal frame={frame} fps={fps} at={insidersCue} style={{ left: 44, top: 812 }} distance={16}>
        <div
          style={{
            width: 1672,
            height: 98,
            boxSizing: "border-box",
            borderRadius: 18,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${TOKENS.colors.border}`,
            padding: "16px 26px",
            display: "flex",
            alignItems: "center",
            gap: 26,
            opacity: Math.min(1, stripP * 1.2),
          }}
        >
          <div style={{ width: 58, height: 64, flexShrink: 0 }}>
            <svg width={58} height={64} viewBox="0 0 58 64">
              <rect x={8} y={4} width={42} height={56} rx={6} fill="none" stroke={TOKENS.colors.textSecondary} strokeWidth={2.5} />
              <path d="M8 20 L34 14 L34 30 Z" fill={TOKENS.colors.textSecondary} opacity={0.7} />
              {[28, 36, 44, 52].map((y) => (
                <line key={y} x1={16} y1={y} x2={42} y2={y} stroke={TOKENS.colors.textMuted} strokeWidth={2.5} strokeLinecap="round" />
              ))}
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 31,
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              Pacing the Frontier
            </div>
            <div style={{ marginTop: 2, fontSize: 17, color: TOKENS.colors.textSecondary }}>
              Open letter from industry insiders · &gt;1,100 signatories
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 7, width: 420 }}>
            {[0.9, 0.72, 0.82, 0.6, 0.86, 0.68].map((w, i) => (
              <div
                key={i}
                style={{
                  height: 4,
                  width: `${w * 100}%`,
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.18)",
                }}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </BeatShell>
  );
};

/** Paragraph 7 — quiet science wins (spacious three-petal constellation). */
const QuietScienceBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  const compoundingCue = cueFrame(clip, "compounding", 68, chapter.startFrame);
  const genomesCue = cueFrame(clip, "genomes", 205, chapter.startFrame);
  const wiringCue = cueFrame(clip, "wiring", 374, chapter.startFrame);
  const atlasCue = cueFrame(clip, "Atlas", 432, chapter.startFrame);
  const mammogramsCue = cueFrame(clip, "mammograms", 721, chapter.startFrame);
  // Anchored to "These" (start of the closing sentence) so the handwritten note
  // and underline settle before the final beat fades out.
  const matterCue = cueFrame(clip, "These", 822, chapter.startFrame);

  const phageP = springAt(frame, fps, compoundingCue, { damping: 17, stiffness: 140 });
  const reframeP = springAt(frame, fps, wiringCue, { damping: 18, stiffness: 130 });
  const genomeP = springAt(frame, fps, genomesCue, { damping: 15, stiffness: 160 });
  const webP = springAt(frame, fps, wiringCue, { damping: 17, stiffness: 140 });
  const atlasP = springAt(frame, fps, atlasCue, { damping: 17, stiffness: 140 });
  const mammoP = springAt(frame, fps, mammogramsCue, { damping: 17, stiffness: 140 });
  const matterP = springAt(frame, fps, matterCue, { damping: 16, stiffness: 150 });
  const ringPhase = frame >= genomesCue ? ((frame - genomesCue) % 46) / 46 : 0;
  const fiberKick = 1 + Math.sin(Math.max(0, frame - genomesCue) * 0.5) * 0.08 * Math.exp(-Math.max(0, frame - genomesCue) / 30);
  const underlineP = progressBetween(frame, matterCue, matterCue + 22);

  const phageLeft = interpolate(reframeP, [0, 1], [630, 36]);
  const phageTop = interpolate(reframeP, [0, 1], [196, 228]);

  const webNodes = [
    { x: 130, y: 96, label: "signal" },
    { x: 330, y: 70, label: "kinase" },
    { x: 450, y: 190, label: "receptor" },
    { x: 320, y: 320, label: "effector" },
    { x: 140, y: 290, label: "nucleus" },
    { x: 60, y: 190, label: "output" },
  ];
  const webLinks: Array<[number, number]> = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 0],
    [0, 3],
    [1, 4],
  ];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={compoundingCue} volume={0.24} />
      <Sfx name="pop-in" from={genomesCue} volume={0.26} />
      <Sfx name="data-blip" from={wiringCue} volume={0.24} />
      <Sfx name="success-ding" from={mammogramsCue} volume={0.26} />
      <Sfx name="chime-positive" from={matterCue} durationInFrames={34} volume={0.24} />

      <div style={{ position: "absolute", top: 10, left: 0, width: "100%" }}>
        <SectionTitle title="The science kept compounding" tone="emerald" style={{ marginBottom: 0 }} />
      </div>

      {/* Left petal — bacteriophage */}
      <div
        style={{
          position: "absolute",
          left: phageLeft,
          top: phageTop,
          width: 500,
          height: 640,
          opacity: phageP,
          transform: `translateY(${interpolate(phageP, [0, 1], [24, 0])}px) scale(${interpolate(
            reframeP,
            [0, 1],
            [1, 0.9]
          )})`,
        }}
      >
        <div
          style={{
            position: "relative",
            width: 500,
            height: 420,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* resistant-strain rings */}
          {frame >= genomesCue
            ? [
                { x: 66, y: 86, label: "resistant strain A" },
                { x: 372, y: 70, label: "resistant strain B" },
                { x: 380, y: 312, label: "resistant strain C" },
              ].map((ring, i) => (
                <div
                  key={ring.label}
                  style={{
                    position: "absolute",
                    left: ring.x,
                    top: ring.y,
                    width: 74,
                    height: 74,
                    opacity: genomeP,
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: 999,
                      border: `2.5px solid ${TOKENS.colors.accentRose}`,
                      opacity: 1 - ringPhase * 0.8,
                      transform: `scale(${0.9 + ringPhase * 0.3})`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 12,
                      borderRadius: 999,
                      border: `2px solid ${TOKENS.colors.accentRose}`,
                      opacity: 0.5,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 20,
                      top: 34,
                      width: 34,
                      height: 4,
                      borderRadius: 4,
                      backgroundColor: TOKENS.colors.accentEmerald,
                      transform: "rotate(-32deg)",
                      opacity: genomeP,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 14,
                      top: 88,
                      width: 78,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 11,
                      fontWeight: 700,
                      color: TOKENS.colors.textMuted,
                      textAlign: "center",
                    }}
                  >
                    {ring.label}
                  </div>
                  <span style={{ display: "none" }}>{i}</span>
                </div>
              ))
            : null}

          <svg width={340} height={360} viewBox="0 0 340 360">
            {/* capsid head */}
            <polygon
              points="170,26 222,58 222,122 170,154 118,122 118,58"
              fill="rgba(52, 211, 153, 0.14)"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={5}
              strokeLinejoin="round"
            />
            <circle cx={170} cy={88} r={18} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
            <circle cx={170} cy={88} r={6} fill={TOKENS.colors.accentEmerald} />
            {/* collar */}
            <rect x={148} y={158} width={44} height={16} rx={5} fill={TOKENS.colors.accentEmerald} />
            {/* sheath */}
            <rect
              x={155}
              y={178}
              width={30}
              height={122}
              rx={8}
              fill="rgba(52, 211, 153, 0.1)"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={4}
            />
            {[196, 214, 232, 250, 268].map((y) => (
              <line key={y} x1={158} y1={y} x2={182} y2={y} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
            ))}
            {/* baseplate */}
            <path d="M136 304 L204 304 L196 320 L144 320 Z" fill={TOKENS.colors.accentEmerald} />
            {/* tail fibers */}
            <g
              transform={`translate(170 318) scale(${fiberKick} ${2 - fiberKick}) translate(-170 -318)`}
            >
              <path d="M140 310 L96 256 L62 286" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M200 310 L244 256 L278 286" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              <path d="M136 316 L84 344" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={4} strokeLinecap="round" />
              <path d="M204 316 L256 344" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={4} strokeLinecap="round" />
            </g>
          </svg>
        </div>
        <div
          style={{
            marginTop: 6,
            padding: "0 34px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: "-0.015em",
              lineHeight: 1.15,
              color: TOKENS.colors.textPrimary,
            }}
          >
            Generative bacteriophage genomes
          </div>
          <div style={{ marginTop: 8, fontSize: 18, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
            Designed to attack bacteria resistant to natural viruses
          </div>
          <div
            style={{
              marginTop: 14,
              display: "inline-block",
              padding: "5px 14px",
              borderRadius: 999,
              border: `1px solid ${TONE_STYLES.emerald.border}`,
              backgroundColor: TONE_STYLES.emerald.bg,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              color: TOKENS.colors.accentEmerald,
            }}
          >
            Science · Aug 2026
          </div>
        </div>
      </div>

      {/* Center petal — AlphaFold Kinome / AlphaGenome Atlas */}
      {frame >= wiringCue ? (
        <div
          style={{
            position: "absolute",
            left: 590,
            top: 196,
            width: 560,
            height: 660,
            opacity: webP,
            transform: `translateY(${interpolate(webP, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ position: "relative", width: 520, height: 380 }}>
            <svg width={520} height={380} viewBox="0 0 520 380" style={{ position: "absolute", inset: 0 }}>
              {webLinks.map(([a, b], i) => (
                <line
                  key={`${a}-${b}`}
                  x1={webNodes[a].x}
                  y1={webNodes[a].y}
                  x2={webNodes[b].x}
                  y2={webNodes[b].y}
                  stroke={TOKENS.colors.accentEmerald}
                  strokeWidth={2.5}
                  opacity={0.55}
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - progressBetween(frame, wiringCue + i * 3, wiringCue + 22 + i * 3)}
                />
              ))}
              {webNodes.map((n, i) => (
                <g key={n.label} opacity={progressBetween(frame, wiringCue + i * 3, wiringCue + 14 + i * 3)}>
                  <circle cx={n.x + 80} cy={n.y + 50} r={36} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} />
                  <circle cx={n.x + 80} cy={n.y + 50} r={14} fill="rgba(52, 211, 153, 0.25)" />
                  <text
                    x={n.x + 80}
                    y={n.y + 50 + 58}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize={15}
                    fontWeight={700}
                  >
                    {n.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
          <div style={{ padding: "0 16px", textAlign: "center" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 30,
                fontWeight: 700,
                letterSpacing: "-0.015em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              AlphaFold Kinome
            </div>
            <div style={{ marginTop: 6, fontSize: 18, color: TOKENS.colors.textSecondary }}>
              mapped the internal wiring of cells
            </div>
          </div>

          {/* AlphaGenome Atlas */}
          <Reveal
            frame={frame}
            fps={fps}
            at={atlasCue}
            style={{ left: 20, top: 458, width: 520 }}
            distance={16}
          >
            <div
              style={{
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                padding: "18px 22px",
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity: Math.min(1, atlasP * 1.2),
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1px solid ${TONE_STYLES.emerald.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width={28} height={28} viewBox="0 0 28 28">
                  <path d="M4 6 C 10 18, 18 10, 24 22 M24 6 C 18 18, 10 10, 4 22" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  ALPHAGENOME ATLAS
                </div>
                <div style={{ marginTop: 3, fontSize: 19, lineHeight: 1.3, color: TOKENS.colors.textPrimary }}>
                  Predicted the impact of <strong>9 billion</strong> genetic changes
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      ) : null}

      {/* Right petal — NHS mammogram stat */}
      <Reveal
        frame={frame}
        fps={fps}
        at={mammogramsCue}
        style={{ left: 1200, top: 222 }}
        distance={28}
        scaleFrom={0.95}
      >
        <div
          style={{
            width: 520,
            height: 620,
            boxSizing: "border-box",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.rose.border}`,
            boxShadow: `0 0 34px ${TONE_STYLES.rose.glow}, 0 20px 40px rgba(0,0,0,0.3)`,
            padding: "26px 28px",
            opacity: Math.min(1, mammoP * 1.2),
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.08em",
              lineHeight: 1.4,
              color: TOKENS.colors.accentRose,
            }}
          >
            BREAST CANCER STUDY · IMPERIAL COLLEGE &amp; NHS
          </div>
          <div
            style={{
              marginTop: 18,
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            <div
              style={{
                position: "relative",
                width: 164,
                height: 164,
                borderRadius: 20,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1.5px solid ${TONE_STYLES.rose.border}`,
                flexShrink: 0,
                overflow: "hidden",
              }}
            >
              <svg width={164} height={164} viewBox="0 0 164 164">
                <path d="M82 18 A64 64 0 0 0 82 146" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={3} opacity={0.75} />
                <path d="M82 34 A48 48 0 0 0 82 130" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2} opacity={0.45} />
                <circle cx={58} cy={72} r={9} fill="rgba(251,113,133,0.3)" stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
                <circle cx={70} cy={98} r={5} fill={TOKENS.colors.accentRose} />
                <path d="M24 24 L140 140 M140 24 L24 140" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} opacity={0.35} strokeDasharray="5 7" />
                <circle cx={88} cy={80} r={30} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                <path d="M74 80 L84 90 L104 68" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 84,
                  fontWeight: 700,
                  lineHeight: 0.95,
                  letterSpacing: "-0.04em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                25%
              </div>
              <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.3, color: TOKENS.colors.textPrimary, fontWeight: 600 }}>
                of interval cancers caught
              </div>
            </div>
          </div>
          <div style={{ marginTop: 20, fontSize: 20, lineHeight: 1.45, color: TOKENS.colors.textSecondary }}>
            AI caught cancers that standard mammograms missed — across{" "}
            <strong style={{ color: TOKENS.colors.textPrimary }}>125,000 women</strong>.
          </div>
          <div
            style={{
              marginTop: 20,
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1px solid ${TONE_STYLES.rose.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TOKENS.colors.accentRose,
              }}
            >
              interval cancers
            </span>
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                color: TOKENS.colors.accentEmerald,
              }}
            >
              Imperial College · NHS
            </span>
          </div>
        </div>
      </Reveal>

      {/* Handwritten closing note */}
      {frame >= matterCue ? (
        <div
          style={{
            position: "absolute",
            left: 560,
            top: 782,
            width: 620,
            textAlign: "center",
            opacity: matterP,
            transform: `translateY(${interpolate(matterP, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 38,
              fontWeight: 700,
              color: TOKENS.colors.accentWarm,
              transform: "rotate(-1.5deg)",
            }}
          >
            the stories that may matter most
          </div>
          <svg width={360} height={16} viewBox="0 0 360 16" style={{ marginTop: 2 }}>
            <path
              d="M6 10 C 80 2, 150 14, 220 7 S 320 4, 354 10"
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={4}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - underlineP}
            />
          </svg>
        </div>
      ) : null}
    </BeatShell>
  );
};

export const ScienceSelfImprovementChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="emerald">
      <MillenniumDeskBeat chapter={chapter} clip={clips[0]} isLast={false} />
      <RecursiveLoopBeat chapter={chapter} clip={clips[1]} isLast={false} />
      <QuietScienceBeat chapter={chapter} clip={clips[2]} isLast />
    </Stage>
  );
};
