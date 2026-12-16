import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2, Scale, XCircle } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import { SvgPathDraw } from "../../ui/diagrams";
import type { ChapterComponentProps } from "../index";

const PANEL_HEIGHT = 600;

export const RealityCheckChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const studyCue = cueFrame(clip, "study", 85, chapter.startFrame);
  const legalCue = cueFrame(clip, "legal", 104, chapter.startFrame);
  const retrievalCue = cueFrame(clip, "retrieval", 143, chapter.startFrame, 0);
  const marketedCue = cueFrame(clip, "marketed", 191, chapter.startFrame);
  const statCue = cueFrame(clip, "17", 302, chapter.startFrame);
  const helpsCue = cueFrame(clip, "helped", 386, chapter.startFrame);
  const eliminateCue = cueFrame(clip, "eliminate", 418, chapter.startFrame);
  const mathCue = cueFrame(clip, "Math", 449, chapter.startFrame);
  const changedCue = cueFrame(clip, "changed", 526, chapter.startFrame);
  const irrelevantCue = cueFrame(clip, "irrelevant", 676, chapter.startFrame);
  const reasoningCue = cueFrame(clip, "reasoning", 800, chapter.startFrame);
  const patternsCue = cueFrame(clip, "patterns", 858, chapter.startFrame);
  const benchmarkCue = cueFrame(clip, "benchmark", 956, chapter.startFrame);
  const summariesCue = cueFrame(clip, "summaries", 1048, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const sourceP = springAt(frame, fps, studyCue, { damping: 16, stiffness: 180 });
  const legalP = springAt(frame, fps, legalCue, { damping: 16, stiffness: 170 });
  const retrievalP = springAt(frame, fps, retrievalCue, { damping: 17, stiffness: 150 });
  const marketedP = springAt(frame, fps, marketedCue, { damping: 16, stiffness: 170 });
  const statP = springAt(frame, fps, statCue, { damping: 14, stiffness: 170 });
  const helpsP = springAt(frame, fps, helpsCue, { damping: 16, stiffness: 180 });
  const eliminateP = springAt(frame, fps, eliminateCue, { damping: 16, stiffness: 180 });
  const moveP = springAt(frame, fps, mathCue, { damping: 18, stiffness: 110 });
  const mathP = springAt(frame, fps, mathCue + 4, { damping: 18, stiffness: 130 });
  const changedP = springAt(frame, fps, changedCue, { damping: 16, stiffness: 180 });
  const clauseP = springAt(frame, fps, irrelevantCue, { damping: 14, stiffness: 190 });
  const cliffP = progressBetween(frame, irrelevantCue + 2, irrelevantCue + 26);
  const verdictP = springAt(frame, fps, reasoningCue, { damping: 17, stiffness: 160 });
  const patternsP = springAt(frame, fps, patternsCue, { damping: 16, stiffness: 170 });
  const summaryP = springAt(frame, fps, benchmarkCue, { damping: 17, stiffness: 130 });
  const finalP = springAt(frame, fps, summariesCue, { damping: 13, stiffness: 180 });

  const legalLeft = interpolate(moveP, [0, 1], [581, 0]);
  const legalTop = interpolate(moveP, [0, 1], [141, 186]);
  const legalScale = interpolate(moveP, [0, 1], [1.15, 1]);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="rose">
      <Sfx name="camera-shutter" from={studyCue} volume={0.22} />
      <Sfx name="pop-in" from={legalCue} volume={0.2} />
      <Sfx name="magnetic-snap" from={retrievalCue} volume={0.22} />
      <Sfx name="page-turn" from={marketedCue} volume={0.18} />
      <Sfx name="tick-digital" from={statCue} volume={0.22} />
      <Sfx name="success-ding" from={helpsCue} durationInFrames={26} volume={0.16} />
      <Sfx name="error-buzz" from={eliminateCue} volume={0.13} />
      <Sfx name="scale-down" from={mathCue} volume={0.2} />
      <Sfx name="data-blip" from={changedCue} volume={0.16} />
      <Sfx name="thud-low" from={irrelevantCue} volume={0.2} />
      <Sfx name="error-buzz" from={reasoningCue} volume={0.13} />
      <Sfx name="data-blip" from={benchmarkCue} volume={0.22} />
      <Sfx name="chime-positive" from={summariesCue} durationInFrames={30} volume={0.16} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Legal evidence panel */}
          <div
            style={{
              position: "absolute",
              left: legalLeft,
              top: legalTop,
              width: 520,
              height: PANEL_HEIGHT,
              boxSizing: "border-box",
              transform: `scale(${legalScale})`,
              transformOrigin: "top left",
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              borderRadius: 20,
              padding: "22px 24px",
              boxShadow: "0 24px 54px rgba(0, 0, 0, 0.42)",
              overflow: "hidden",
            }}
          >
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
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                LEGAL RESEARCH
              </span>
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                RAG
              </span>
            </div>

            <div style={{ marginTop: 14 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 58,
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    color: TOKENS.colors.accentRose,
                    opacity: Math.min(1, statP),
                    transform: `translateY(${interpolate(
                      Math.max(0, Math.min(1, statP)),
                      [0, 1],
                      [8, 0]
                    )}px)`,
                    display: "inline-block",
                  }}
                >
                  17–33%
                </span>
                <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  hallucination rate
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  height: 8,
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.07)",
                  border: `1px solid ${TOKENS.colors.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${33 * Math.max(0, Math.min(1, statP))}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.accentRose,
                    boxShadow: `0 0 14px ${TOKENS.colors.accentRoseGlow}`,
                  }}
                />
              </div>
              <div
                style={{
                  position: "relative",
                  marginTop: 6,
                  height: 20,
                  fontSize: 14,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    color: TOKENS.colors.textMuted,
                    opacity: 1 - Math.min(1, marketedP),
                  }}
                >
                  even with retrieval
                </span>
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    color: TOKENS.colors.accentRose,
                    fontWeight: 700,
                    opacity: Math.min(1, marketedP),
                  }}
                >
                  marketed as eliminating hallucinations
                </span>
              </div>
            </div>

            {/* Memo card */}
            <div
              style={{
                position: "relative",
                marginTop: 16,
                height: 196,
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                padding: "14px 16px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                <span>MEMORANDUM</span>
                <span>No. 24-118</span>
              </div>

              <div
                style={{
                  marginTop: 12,
                  padding: "6px 8px",
                  borderRadius: 6,
                  backgroundColor:
                    legalP > 0.01 ? "rgba(251, 113, 133, 0.13)" : "rgba(255, 255, 255, 0.03)",
                  borderLeft: `3px solid ${
                    legalP > 0.01 ? TOKENS.colors.accentRose : TOKENS.colors.border
                  }`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: legalP > 0.01 ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary,
                  }}
                >
                  Halden v. Merrick Systems
                </div>
                <div
                  style={{
                    marginTop: 2,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  412 F.3d 88 (11th Cir. 2019)
                </div>
              </div>

              <div
                style={{
                  marginTop: 12,
                  fontSize: 15,
                  lineHeight: 1.45,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                &quot;The court held that automated systems owe a duty of care when their outputs are
                relied upon in professional settings.&quot;
              </div>

              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  opacity: legalP,
                }}
              >
                <Scale size={22} color={TOKENS.colors.accentRose} strokeWidth={2.2} />
                <span
                  style={{
                    padding: "4px 10px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1px solid ${TONE_STYLES.rose.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  THIS CITATION DOES NOT EXIST
                </span>
              </div>

              <div
                style={{
                  position: "absolute",
                  right: -18,
                  top: 40,
                  padding: "4px 16px",
                  border: `2px solid ${TONE_STYLES.rose.border}`,
                  borderRadius: 6,
                  transform: "rotate(-5deg)",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 11,
                  fontWeight: 900,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentRose,
                  opacity: sourceP * 0.9,
                }}
              >
                TESTED ON 3 TOOLS
              </div>
            </div>

            {/* RAG loop */}
            <div style={{ marginTop: 14, opacity: Math.min(1, retrievalP) }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                {["source docs", "retriever", "model"].map((label, i) => (
                  <React.Fragment key={label}>
                    {i > 0 ? (
                      <span
                        style={{
                          width: 16,
                          textAlign: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          color: TOKENS.colors.textMuted,
                          opacity: Math.min(1, retrievalP),
                        }}
                      >
                        →
                      </span>
                    ) : null}
                    <div
                      style={{
                        flex: 1,
                        height: 46,
                        borderRadius: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1px solid ${TONE_STYLES.cyan.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                        opacity: Math.min(1, retrievalP),
                        transform: `translateY(${interpolate(
                          Math.max(0, Math.min(1, retrievalP)),
                          [0, 1],
                          [8, 0]
                        )}px)`,
                      }}
                    >
                      {label}
                    </div>
                  </React.Fragment>
                ))}
              </div>
              <div
                style={{
                  marginTop: 8,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 800,
                }}
              >
                <span
                  style={{
                    color: TOKENS.colors.accentEmerald,
                    opacity: Math.min(1, helpsP),
                  }}
                >
                  ✓ retrieval helps
                </span>
                <span
                  style={{
                    color: TOKENS.colors.accentRose,
                    opacity: Math.min(1, eliminateP),
                  }}
                >
                  ✗ does not eliminate
                </span>
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                left: 24,
                right: 24,
                bottom: 46,
                padding: "8px 10px",
                borderRadius: 8,
                border: "1px dashed rgba(255,255,255,0.16)",
                fontSize: 14,
                lineHeight: 1.35,
                color: TOKENS.colors.textSecondary,
              }}
            >
              Retrieval reduced errors. It did not remove them.
            </div>

            <div
              style={{
                position: "absolute",
                left: 24,
                bottom: 14,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                color: TOKENS.colors.textMuted,
              }}
            >
              Magesh et al., 2024 · Stanford
            </div>
          </div>

          {/* Math evidence panel */}
          {mathP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 560,
                top: 186,
                width: 520,
                height: PANEL_HEIGHT,
                boxSizing: "border-box",
                padding: "22px 24px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                boxShadow: "0 24px 54px rgba(0, 0, 0, 0.42)",
                opacity: mathP,
                transform: `translateY(${interpolate(mathP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  MATH REASONING
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  GSM-Symbolic
                </span>
              </div>

              <div style={{ position: "relative", marginTop: 18, height: 240 }}>
                <svg
                  width={472}
                  height={240}
                  viewBox="0 0 472 240"
                  style={{ position: "absolute", inset: 0, overflow: "visible" }}
                >
                  {[40, 130, 220].map((y, i) => (
                    <React.Fragment key={y}>
                      <line
                        x1={50}
                        y1={y}
                        x2={452}
                        y2={y}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth={1}
                      />
                      <text
                        x={0}
                        y={y + 5}
                        fill={TOKENS.colors.textMuted}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={11}
                      >
                        {i === 0 ? "100%" : i === 1 ? "50%" : "0%"}
                      </text>
                    </React.Fragment>
                  ))}

                  {/* Standard benchmark line */}
                  <SvgPathDraw
                    d="M 50 66 L 452 66"
                    progress={mathP}
                    tone="emerald"
                    strokeWidth={2.5}
                    opacity={0.55}
                  />

                  {/* Perturbed model line: flat, then the cliff */}
                  <SvgPathDraw
                    d="M 50 78 L 258 86"
                    progress={mathP}
                    tone="rose"
                    strokeWidth={4.5}
                  />
                  <SvgPathDraw
                    d="M 258 86 L 300 206 L 452 212"
                    progress={cliffP}
                    tone="rose"
                    strokeWidth={4.5}
                  />

                  {cliffP > 0.01 ? (
                    <>
                      <line
                        x1={300}
                        y1={86}
                        x2={300}
                        y2={212}
                        stroke={TOKENS.colors.accentRose}
                        strokeWidth={1.5}
                        strokeDasharray="5 6"
                        opacity={cliffP * 0.8}
                      />
                      <circle
                        cx={300}
                        cy={206}
                        r={6}
                        fill={TOKENS.colors.accentRose}
                        opacity={cliffP}
                      />
                    </>
                  ) : null}
                </svg>

                <div
                  style={{
                    position: "absolute",
                    left: 54,
                    top: 36,
                    display: "flex",
                    gap: 16,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 11,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span
                      style={{
                        width: 14,
                        height: 2,
                        backgroundColor: TOKENS.colors.accentEmerald,
                        opacity: 0.6,
                      }}
                    />
                    standard
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <span
                      style={{ width: 14, height: 3, backgroundColor: TOKENS.colors.accentRose }}
                    />
                    perturbed
                  </span>
                </div>

                {cliffP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      padding: "4px 12px",
                      borderRadius: 8,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 28,
                      fontWeight: 900,
                      color: TOKENS.colors.accentRose,
                      opacity: cliffP,
                      transform: `scale(${0.9 + Math.min(1, cliffP) * 0.1})`,
                    }}
                  >
                    −65%
                  </div>
                ) : null}

                {changedP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 54,
                      top: 168,
                      padding: "5px 10px",
                      borderRadius: 6,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 11,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                      opacity: Math.min(1, changedP),
                      transform: `translateY(${interpolate(
                        Math.max(0, Math.min(1, changedP)),
                        [0, 1],
                        [8, 0]
                      )}px)`,
                    }}
                  >
                    numbers changed
                  </div>
                ) : null}

                {clauseP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 320,
                      top: 150,
                      padding: "5px 10px",
                      borderRadius: 6,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 11,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                      opacity: clauseP,
                      transform: `translateY(${interpolate(clauseP, [0, 1], [8, 0])}px)`,
                    }}
                  >
                    + one irrelevant clause
                  </div>
                ) : null}
              </div>

              <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 8 }}>
                <div
                  style={{
                    height: 44,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "0 12px",
                    borderRadius: 10,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1px solid ${TONE_STYLES.rose.border}`,
                    opacity: verdictP,
                    transform: `translateX(${interpolate(verdictP, [0, 1], [-10, 0])}px)`,
                  }}
                >
                  <XCircle size={19} color={TOKENS.colors.accentRose} strokeWidth={2.4} />
                  <span
                    style={{
                      fontSize: 16,
                      color: TOKENS.colors.textPrimary,
                      textDecoration: "line-through",
                      textDecorationColor: TOKENS.colors.accentRose,
                    }}
                  >
                    reasoning from first principles
                  </span>
                </div>
                <div
                  style={{
                    height: 44,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "0 12px",
                    borderRadius: 10,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    opacity: patternsP,
                    transform: `translateX(${interpolate(patternsP, [0, 1], [-10, 0])}px)`,
                  }}
                >
                  <CheckCircle2 size={19} color={TOKENS.colors.accentWarm} strokeWidth={2.4} />
                  <span style={{ fontSize: 16, color: TOKENS.colors.textPrimary }}>
                    matching patterns it has seen
                  </span>
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 24,
                  right: 24,
                  bottom: 46,
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: "1px dashed rgba(255,255,255,0.16)",
                  fontSize: 14,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                The drop follows the wording, not the math.
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 24,
                  bottom: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  color: TOKENS.colors.textMuted,
                }}
              >
                Mirzadeh et al., 2024 · Apple
              </div>
            </div>
          ) : null}

          {/* Summarization evidence panel */}
          {summaryP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1120,
                top: 186,
                width: 600,
                height: PANEL_HEIGHT,
                boxSizing: "border-box",
                padding: "22px 24px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${
                  finalP > 0.01 ? TONE_STYLES.rose.border : TOKENS.colors.borderStrong
                }`,
                boxShadow:
                  finalP > 0.01
                    ? `0 0 34px ${TONE_STYLES.rose.glow}, 0 24px 54px rgba(0,0,0,0.42)`
                    : "0 24px 54px rgba(0, 0, 0, 0.42)",
                opacity: summaryP,
                transform: `translateY(${interpolate(summaryP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.14em",
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  SUMMARIZATION
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  public benchmark
                </span>
              </div>

              <div
                style={{
                  marginTop: 18,
                  display: "grid",
                  gridTemplateColumns: "repeat(6, 1fr)",
                  gap: 7,
                }}
              >
                {Array.from({ length: 30 }).map((_, i) => {
                  const flagged = i === 17;
                  const local = springAt(frame, fps, benchmarkCue + 4 + i, {
                    damping: 18,
                    stiffness: 220,
                  });
                  return (
                    <div
                      key={i}
                      style={{
                        height: 48,
                        borderRadius: 6,
                        padding: "7px 7px",
                        backgroundColor: flagged
                          ? `rgba(251, 113, 133, ${0.1 + Math.min(1, local) * 0.08})`
                          : "rgba(255, 255, 255, 0.035)",
                        border: `1px solid ${
                          flagged ? TONE_STYLES.rose.border : "rgba(255,255,255,0.08)"
                        }`,
                        opacity: 0.25 + Math.min(1, local) * 0.75,
                        display: "flex",
                        flexDirection: "column",
                        gap: 5,
                        position: "relative",
                      }}
                    >
                      <span
                        style={{
                          height: 3,
                          width: "68%",
                          borderRadius: 2,
                          backgroundColor: flagged
                            ? TOKENS.colors.accentRose
                            : "rgba(168, 184, 206, 0.35)",
                        }}
                      />
                      <span
                        style={{
                          height: 3,
                          width: "88%",
                          borderRadius: 2,
                          backgroundColor: flagged
                            ? TOKENS.colors.accentRose
                            : "rgba(168, 184, 206, 0.22)",
                        }}
                      />
                      {flagged ? (
                        <span
                          style={{
                            position: "absolute",
                            right: 5,
                            bottom: 3,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 12,
                            fontWeight: 900,
                            color: TOKENS.colors.accentRose,
                          }}
                        >
                          !
                        </span>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 48,
                    fontWeight: 900,
                    letterSpacing: "-0.04em",
                    lineHeight: 1,
                    color: TOKENS.colors.accentRose,
                    transform: `scale(${1 + Math.max(0, finalP - 1) * 0.35})`,
                    transformOrigin: "left center",
                    display: "inline-block",
                  }}
                >
                  a few %
                </span>
                <span style={{ fontSize: 17, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>
                  of summaries still
                  <br />
                  contain a fabrication
                </span>
              </div>

              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 10px",
                  borderRadius: 8,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  opacity: Math.min(1, summaryP),
                }}
              >
                <AlertTriangle size={16} color={TOKENS.colors.accentRose} strokeWidth={2.4} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  even the best models
                </span>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 24,
                  right: 24,
                  bottom: 46,
                  padding: "8px 10px",
                  borderRadius: 8,
                  border: "1px dashed rgba(255,255,255,0.16)",
                  fontSize: 14,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                A few percent, at scale, is millions of pages.
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 24,
                  bottom: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  color: TOKENS.colors.textMuted,
                }}
              >
                Vectara HHEM leaderboard · 2025 snapshot
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
