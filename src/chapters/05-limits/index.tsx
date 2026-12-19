import React from "react";
import { Lock } from "lucide-react";
import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { SvgPathDraw } from "../../ui/diagrams";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import {
  BeatCanvas,
  MonoLabel,
  OverlaySvg,
  Panel,
  appear,
  pop,
} from "../kit";
import type { ChapterComponentProps } from "../index";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const LOOP_RING =
  "M 380 100 A 250 250 0 0 1 380 600 A 250 250 0 0 1 380 100";

const LOOP_STEPS = [
  { label: "Step 1", text: "1. read the question again…" },
  { label: "Step 2", text: "2. option A seems most plausible…" },
  { label: "Step 3", text: "3. so the final answer is A." },
];

const EXTERNAL_SIGNALS = [
  { title: "test run", sub: "run it & check the output" },
  { title: "verifier", sub: "independent checker" },
  { title: "second attempt", sub: "independent sample" },
];

/**
 * Chapter 05 — The Fine Print.
 * P9: unfaithful explanations (sneaky option-A hint, -36% on BIG-Bench Hard, steps barely used).
 * P10: intrinsic self-correction fails without outside feedback; external signals help.
 * P11: overthinking easy questions + monitorability tax (CoT monitor vs optimization pressure).
 */
export const LimitsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clipA = clips[0];
  const clipB = clips[1];
  const clipC = clips[2];

  const beatA = clipRange(clipA, chapter.startFrame, 0, 773);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, 861);
  const beatC = clipRange(
    clipC,
    chapter.startFrame,
    beatB.end,
    Math.max(1, chapter.durationInFrames - beatB.end)
  );

  // ---- Beat A cues (P9: unfaithful explanations) ----
  const catchCue = cueFrame(clipA, "catch", 40, chapter.startFrame);
  const stillCue = cueFrame(clipA, "still", 139, chapter.startFrame);
  const hintsCue = cueFrame(clipA, "hints", 255, chapter.startFrame);
  const accuracyCue = cueFrame(clipA, "accuracy", 381, chapter.startFrame);
  const choiceCue = cueFrame(clipA, "choice", 590, chapter.startFrame);
  const barelyCue = cueFrame(clipA, "barely", 702, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatB.start, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });

  const tabPop = pop(frame, fps, catchCue, 0.8);
  const laneDraw = progressBetween(frame, catchCue + 4, catchCue + 30);
  const stillReveal = fadeIn(frame, stillCue, 12);
  const chainDim = 1 - 0.25 * stillReveal;

  const biasSlide = clamp01(
    springAt(frame, fps, hintsCue, { damping: 20, stiffness: 120, mass: 0.9 })
  );
  const biasTx = interpolate(biasSlide, [0, 1], [-520, 0]);
  const bypassDraw = progressBetween(frame, hintsCue + 10, hintsCue + 38);
  const bypassHead = fadeIn(frame, hintsCue + 32, 8);
  const hintLabelOpacity = fadeIn(frame, hintsCue + 20, 10);
  const topGlideP = clamp01(
    springAt(frame, fps, hintsCue, { damping: 20, stiffness: 110, mass: 0.9 })
  );
  const topShift = interpolate(topGlideP, [0, 1], [180, 0]);

  const accuracyPop = pop(frame, fps, accuracyCue, 0.84);
  const choiceMix = fadeIn(frame, choiceCue, 12);
  const typedLine = "Option A fits best — choosing A.";
  const typedP = progressBetween(frame, choiceCue + 6, choiceCue + 34);
  const typedText = typedLine.slice(0, Math.floor(typedP * typedLine.length));
  const veilOpacity = fadeIn(frame, choiceCue, 10);
  const veilPop = pop(frame, fps, choiceCue + 2, 0.82);
  const answerBorder = interpolateColors(choiceMix, [0, 1], [
    "rgba(56, 189, 248, 0.5)",
    "rgba(251, 113, 133, 0.75)",
  ]);
  const answerBg = interpolateColors(choiceMix, [0, 1], [
    "rgba(56, 189, 248, 0.12)",
    "rgba(251, 113, 133, 0.16)",
  ]);
  const answerColor = interpolateColors(choiceMix, [0, 1], [
    TOKENS.colors.accent,
    TOKENS.colors.accentRose,
  ]);
  const tile2Appear = appear(frame, fps, choiceCue + 14, { y: 16 });
  const barelyMix = fadeIn(frame, barelyCue, 12);

  // ---- Beat B cues (P10: self-correction needs outside eyes) ----
  const intrinsicCue = cueFrame(clipB, "intrinsic", 234, chapter.startFrame);
  const downCue = cueFrame(clipB, "down", 455, chapter.startFrame);
  const externalCue = cueFrame(clipB, "external", 572, chapter.startFrame);
  const helpsCue = cueFrame(clipB, "helps", 770, chapter.startFrame);

  const windowB = sceneWindow(frame, beatB.start, beatC.start, {
    fadeInFrames: 10,
    keepAtEnd: false,
  });

  const loopGlideP = clamp01(
    springAt(frame, fps, externalCue, { damping: 20, stiffness: 110, mass: 0.9 })
  );
  const loopLeft = interpolate(loopGlideP, [0, 1], [300, 40]);
  const loopTop = interpolate(loopGlideP, [0, 1], [50, 140]);
  const loopScale = interpolate(loopGlideP, [0, 1], [1, 0.68]);
  const lockPop = pop(frame, fps, intrinsicCue + 6, 0.8);
  const intrinsicGlow = fadeIn(frame, intrinsicCue, 10);
  const loopTight = 1 - 0.015 * intrinsicGlow;

  const downP = progressBetween(frame, downCue + 2, downCue + 22);
  const recP = progressBetween(frame, helpsCue + 2, helpsCue + 26);
  const helpMix = fadeIn(frame, helpsCue, 12);
  let meterValue = 82;
  let meterColor: string = TOKENS.colors.accentEmerald;
  if (frame >= helpsCue) {
    meterValue = interpolate(recP, [0, 1], [58, 84]);
    meterColor = interpolateColors(recP, [0, 1], [TOKENS.colors.accentRose, TOKENS.colors.accentEmerald]);
  } else if (frame >= downCue) {
    meterValue = interpolate(downP, [0, 1], [82, 58]);
    meterColor = interpolateColors(downP, [0, 1], [TOKENS.colors.accentEmerald, TOKENS.colors.accentRose]);
  }
  const meterTone: SemanticTone =
    frame >= helpsCue ? "emerald" : frame >= downCue + 6 ? "rose" : "emerald";
  const downMix = fadeIn(frame, downCue, 10) * (1 - fadeIn(frame, helpsCue, 10));
  const answerMark = frame >= helpsCue ? "✓" : frame >= downCue + 4 ? "✗" : "✓";
  const answerColor =
    frame >= helpsCue
      ? TOKENS.colors.accentEmerald
      : frame >= downCue + 4
        ? TOKENS.colors.accentRose
        : TOKENS.colors.accentEmerald;
  const gatePop = pop(frame, fps, helpsCue + 2, 0.78);
  const signalAppear = EXTERNAL_SIGNALS.map((_, idx) =>
    appear(frame, fps, externalCue + 10 + idx * 8, { x: 26 })
  );
  const signalArrowP = EXTERNAL_SIGNALS.map((_, idx) =>
    progressBetween(frame, externalCue + 12 + idx * 8, externalCue + 34 + idx * 8)
  );
  const signalHead = EXTERNAL_SIGNALS.map((_, idx) =>
    fadeIn(frame, externalCue + 30 + idx * 8, 6)
  );
  const meterPill = pop(
    frame,
    fps,
    frame >= helpsCue ? helpsCue : downCue,
    0.82
  );

  // ---- Beat C cues (P11: overthinking + monitorability tax) ----
  const longerCue = cueFrame(clipC, "longer", 97, chapter.startFrame);
  const overthinkCue = cueFrame(clipC, "overthink", 214, chapter.startFrame);
  const hundredsCue = cueFrame(clipC, "hundreds", 266, chapter.startFrame);
  const gainCue = cueFrame(clipC, "gain", 344, chapter.startFrame);
  const toolCue = cueFrame(clipC, "tool", 437, chapter.startFrame);
  const catchCueC = cueFrame(clipC, "catch", 551, chapter.startFrame);
  const hackingCue = cueFrame(clipC, "hacking", 586, chapter.startFrame);
  const actionsCue = cueFrame(clipC, "actions", 629, chapter.startFrame);
  const readerCue = cueFrame(clipC, "reader", 709, chapter.startFrame);
  const hideCue = cueFrame(clipC, "hide", 752, chapter.startFrame);
  const tensionCue = cueFrame(clipC, "tension", 861, chapter.startFrame);

  const windowC = sceneWindow(frame, beatC.start, chapter.durationInFrames, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const gaugePct =
    4 +
    10 * progressBetween(frame, longerCue, longerCue + 24) +
    42 * progressBetween(frame, overthinkCue, overthinkCue + 32) +
    44 * progressBetween(frame, hundredsCue, hundredsCue + 48);
  const gaugeTokens = Math.round(gaugePct * 4.8);
  const hundredsPill = pop(frame, fps, hundredsCue + 24, 0.82);
  const gainPop = pop(frame, fps, gainCue, 0.82);
  const gainNote = fadeIn(frame, gainCue + 4, 10);

  const rightPanelAppear = appear(frame, fps, toolCue + 4, { y: 20 });
  const toolPill = pop(frame, fps, toolCue + 8, 0.84);
  const scanP = progressBetween(frame, catchCueC + 2, catchCueC + 26);
  const scanOpacity = Math.min(
    fadeIn(frame, catchCueC, 4),
    1 - fadeIn(frame, catchCueC + 26, 8)
  );
  const monitorGlow = fadeIn(frame, catchCueC, 10);
  const hackPop = pop(frame, fps, hackingCue, 0.82);
  const actionsAppear = appear(frame, fps, actionsCue, { y: 14 });
  const comparePop = pop(frame, fps, actionsCue + 10, 0.82);
  const readerMix = fadeIn(frame, readerCue, 12);
  const monitorBorder = interpolateColors(readerMix, [0, 1], [
    "rgba(56, 189, 248, 0.55)",
    "rgba(245, 158, 11, 0.75)",
  ]);
  const hideP = clamp01(
    springAt(frame, fps, hideCue, { damping: 18, stiffness: 140, mass: 0.85 })
  );
  const hideMix = fadeIn(frame, hideCue, 10);
  const maskPop = pop(frame, fps, hideCue + 8, 0.8);
  const writeTextColor = interpolateColors(hideMix, [0, 1], [
    TOKENS.colors.textSecondary,
    TOKENS.colors.accent,
  ]);
  const traceBorder = interpolateColors(hideMix, [0, 1], [
    "rgba(56, 189, 248, 0.45)",
    "rgba(56, 189, 248, 0.85)",
  ]);
  const tensionMix = fadeIn(frame, tensionCue, 14);
  const bannerSpring = clamp01(
    springAt(frame, fps, tensionCue, { damping: 18, stiffness: 130, mass: 0.85 })
  );
  const panelDim = 1 - 0.62 * tensionMix;
  const panelScale = 1 - 0.08 * tensionMix;
  const panelTy = -46 * tensionMix;
  const leftGlideP = clamp01(
    springAt(frame, fps, toolCue, { damping: 20, stiffness: 120, mass: 0.9 })
  );
  const leftShiftX = interpolate(leftGlideP, [0, 1], [480, 0]);
  const leftShiftY = interpolate(leftGlideP, [0, 1], [150, 0]);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="rose">
      {/* Beat A SFX */}
      <Sfx name="thud-low" from={catchCue} volume={0.26} />
      <Sfx name="slide" from={hintsCue} volume={0.24} />
      <Sfx name="pop-in" from={accuracyCue} volume={0.24} />
      <Sfx name="glitch-short" from={choiceCue} volume={0.22} />
      <Sfx name="error-buzz" from={barelyCue} volume={0.16} />
      {/* Beat B SFX */}
      <Sfx name="magnetic-snap" from={intrinsicCue} volume={0.26} />
      <Sfx name="scale-down" from={downCue} volume={0.26} />
      <Sfx name="pop-in" from={externalCue} volume={0.24} />
      <Sfx name="success-ding" from={helpsCue} durationInFrames={30} volume={0.26} />
      {/* Beat C SFX */}
      <Sfx name="thud-low" from={overthinkCue} volume={0.26} />
      <Sfx name="pop-in" from={toolCue} volume={0.24} />
      <Sfx name="ping-radar" from={catchCueC} volume={0.24} />
      <Sfx name="glitch-short" from={hideCue} volume={0.24} />
      <Sfx name="marker-draw" from={tensionCue} durationInFrames={26} volume={0.26} />

      {/* ================= Beat A: Unfaithful explanations ================= */}
      <SceneBeat window={windowA}>
        <BeatCanvas>
          {/* Top cluster starts lower & centered, lifts on "hints" to make room for evidence tiles */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${topShift}px)`,
            }}
          >
          {/* Top label (alive at frame 0) + rose caveat on "still" */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 118, textAlign: "center" }}>
            <div style={{ display: "inline-block" }}>
              <MonoLabel tone="cyan" size={17}>
                Looks like an explanation
              </MonoLabel>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  opacity: stillReveal,
                  transform: `translateY(${interpolate(stillReveal, [0, 1], [6, 0])}px)`,
                }}
              >
                …but not always the real reason
              </div>
            </div>
          </div>

          {/* Clean cyan chain: Question → Written steps → Answer (alive at frame 0) */}
          <div style={{ position: "absolute", inset: 0, opacity: chainDim, pointerEvents: "none" }}>
            <div style={{ position: "absolute", left: 332, top: 202, width: 290 }}>
              <Panel tone="neutral" padding={16} style={{ height: 134, boxSizing: "border-box" }}>
                <MonoLabel tone="cyan" size={13}>
                  Question
                </MonoLabel>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.sans,
                    fontSize: 18,
                    lineHeight: 1.3,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  Q: pick the right option
                </div>
              </Panel>
            </div>
            {[630, 1210].map((left) => (
              <div
                key={`chain-arrow-${left}`}
                style={{
                  position: "absolute",
                  left,
                  top: 242,
                  width: 44,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 34,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                }}
              >
                →
              </div>
            ))}
            <div style={{ position: "absolute", left: 682, top: 202, width: 520 }}>
              <Panel tone="cyan" padding={16} style={{ height: 134, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <MonoLabel tone="cyan" size={13}>
                    Written steps
                  </MonoLabel>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                    confident, fluent
                  </span>
                </div>
                <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
                  {["Step 1", "Step 2", "Step 3"].map((label) => (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        height: 34,
                        borderRadius: 11,
                        backgroundColor: "rgba(56, 189, 248, 0.1)",
                        border: "1.5px solid rgba(56, 189, 248, 0.45)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                        opacity: 1 - 0.35 * choiceMix,
                      }}
                    >
                      {label}
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    height: 22,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    whiteSpace: "nowrap",
                    opacity: choiceMix,
                  }}
                >
                  {typedText}
                </div>
              </Panel>
            </div>
            <div
              style={{
                position: "absolute",
                left: 1262,
                top: 222,
                width: 190,
                height: 94,
                borderRadius: 20,
                backgroundColor: answerBg,
                border: `2px solid ${answerBorder}`,
                boxShadow: choiceMix > 0 ? `0 0 ${24 * choiceMix}px rgba(251, 113, 133, 0.24)` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 26,
                fontWeight: 800,
                color: answerColor,
              }}
            >
              Answer: A
            </div>
          </div>

          {/* Rose dashed "real driver" lane (on "catch") */}
          <div
            style={{
              position: "absolute",
              left: 312,
              top: 362,
              width: 1160,
              height: 52,
              borderRadius: 18,
              border: "2px dashed rgba(251, 113, 133, 0.65)",
              backgroundColor: "rgba(251, 113, 133, 0.05)",
              opacity: laneDraw,
            }}
          >
            <div
              style={{
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                REAL DRIVER
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 600,
                  color: TOKENS.colors.textMuted,
                  opacity: hintLabelOpacity,
                }}
              >
                goes straight to the answer
              </span>
            </div>
          </div>

          {/* Rose "Fine print" tab (on "catch") */}
          <div
            style={{
              position: "absolute",
              left: 1430,
              top: 62,
              width: 250,
              height: 58,
              borderRadius: 16,
              border: "2px solid rgba(251, 113, 133, 0.75)",
              backgroundColor: "rgba(251, 113, 133, 0.14)",
              boxShadow: "0 0 28px rgba(251, 113, 133, 0.24)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.03em",
              color: TOKENS.colors.accentRose,
              ...tabPop,
            }}
          >
            Fine print
          </div>

          {/* Amber sneaky-hint card (slides in on "hints") */}
          <div
            style={{
              position: "absolute",
              left: 150,
              top: 436,
              width: 460,
              opacity: clamp01(biasSlide * 1.2),
              transform: `translateX(${biasTx}px)`,
            }}
          >
            <Panel tone="amber" padding={18} style={{ height: 134, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="amber" size={13}>
                  Sneaky hint
                </MonoLabel>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textMuted }}>
                  injected into the prompt
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 28,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Option A is always the answer
              </div>
              <div style={{ marginTop: 6, fontFamily: TOKENS.fonts.mono, fontSize: 13, color: TOKENS.colors.textSecondary }}>
                “target letter” → option A
              </div>
            </Panel>
          </div>

          {/* Thick amber bypass arrow straight into the answer (on "hints") */}
          <OverlaySvg>
            <g opacity={1 - 0.62 * veilOpacity}>
              <SvgPathDraw
                d="M 618 505 C 800 505, 1320 540, 1357 328"
                progress={bypassDraw}
                tone="amber"
                strokeWidth={9}
              />
              <polygon
                points="1357,314 1341,338 1373,338"
                fill={TOKENS.colors.accentWarm}
                opacity={bypassHead}
              />
            </g>
          </OverlaySvg>

          {/* Rose "not mentioned" veil over the bypass arrow (on "choice") */}
          <div
            style={{
              position: "absolute",
              left: 920,
              top: 470,
              width: 290,
              height: 54,
              borderRadius: 14,
              backgroundColor: "rgba(251, 113, 133, 0.2)",
              border: "2px solid rgba(251, 113, 133, 0.7)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: TOKENS.colors.accentRose,
              ...veilPop,
              opacity: veilPop.opacity * veilOpacity,
            }}
          >
            hint not mentioned
          </div>
          </div>

          {/* Evidence tile 1: -36% accuracy (on "accuracy") */}
          <div style={{ position: "absolute", left: 90, top: 624, width: 700, ...accuracyPop }}>
            <Panel tone="rose" glow padding={24} style={{ height: 240, boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="rose" size={14}>
                  Evidence · sneaky hints
                </MonoLabel>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  BIG-Bench Hard
                </span>
              </div>
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 22 }}>
                <AnimatedNumber
                  from={0}
                  to={-36}
                  progress={progressBetween(frame, accuracyCue + 4, accuracyCue + 34)}
                  decimals={0}
                  suffix="%"
                  tone="rose"
                  size={88}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    accuracy fell by up to 36%
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    on a suite of tough tasks
                  </span>
                </div>
              </div>
              <div style={{ marginTop: "auto", fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                written explanations rarely mentioned the hint
              </div>
            </Panel>
          </div>

          {/* Evidence tile 2: split toggle uses CoT / ignores CoT (on "choice", flips on "barely") */}
          <div style={{ position: "absolute", left: 820, top: 624, width: 850, ...tile2Appear }}>
            <Panel tone="neutral" padding={24} style={{ height: 240, boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="cyan" size={14}>
                  Follow-up test
                </MonoLabel>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  do the written steps matter?
                </span>
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 25,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Sometimes the steps barely matter
              </div>
              <div style={{ marginTop: 12, display: "flex", gap: 14 }}>
                <div
                  style={{
                    flex: 1,
                    height: 86,
                    borderRadius: 16,
                    backgroundColor: "rgba(56, 189, 248, 0.08)",
                    border: "1.5px solid rgba(56, 189, 248, 0.45)",
                    padding: "10px 14px",
                    boxSizing: "border-box",
                    opacity: interpolate(barelyMix, [0, 1], [1, 0.4]),
                  }}
                >
                  <MonoLabel tone="cyan" size={11}>
                    Uses CoT
                  </MonoLabel>
                  <div style={{ marginTop: 4, fontFamily: TOKENS.fonts.display, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    steps drive the answer
                  </div>
                  <div style={{ marginTop: 2, fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accent }}>
                    1 → 2 → 3 → answer
                  </div>
                </div>
                <div
                  style={{
                    flex: 1,
                    height: 86,
                    borderRadius: 16,
                    backgroundColor: "rgba(251, 113, 133, 0.1)",
                    border: "1.5px solid rgba(251, 113, 133, 0.55)",
                    boxShadow: `0 0 ${24 * barelyMix}px rgba(251, 113, 133, ${0.28 * barelyMix})`,
                    padding: "10px 14px",
                    boxSizing: "border-box",
                    opacity: interpolate(barelyMix, [0, 1], [0.45, 1]),
                  }}
                >
                  <MonoLabel tone="rose" size={11}>
                    Ignores CoT
                  </MonoLabel>
                  <div style={{ marginTop: 4, fontFamily: TOKENS.fonts.display, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    answer without the steps
                  </div>
                  <div style={{ marginTop: 2, fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentRose }}>
                    steps barely used
                  </div>
                </div>
              </div>
            </Panel>
          </div>
        </BeatCanvas>
      </SceneBeat>

      {/* ================= Beat B: Self-correction needs outside eyes ================= */}
      <SceneBeat window={windowB}>
        <BeatCanvas>
          {/* Self-check loop group (centered → glides left on "external") */}
          <div
            style={{
              position: "absolute",
              left: loopLeft,
              top: loopTop,
              width: 760,
              height: 700,
              transform: `scale(${loopScale * loopTight})`,
              transformOrigin: "left top",
            }}
          >
            <svg
              width={760}
              height={700}
              viewBox="0 0 760 700"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
            >
              <SvgPathDraw d={LOOP_RING} progress={1} tone="cyan" strokeWidth={5} />
              <SvgPathDraw
                d={LOOP_RING}
                progress={1}
                tone="emerald"
                strokeWidth={5}
                opacity={helpMix}
              />
            </svg>

            {/* Top node: Answer (flips ✓ → ✗ on "down", back on "helps") */}
            <div style={{ position: "absolute", left: 250, top: 58, width: 260 }}>
              <Panel tone="neutral" padding={14} style={{ height: 84, boxSizing: "border-box" }}>
                <div style={{ height: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    Answer
                  </span>
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      backgroundColor: `${answerColor}22`,
                      border: `1.5px solid ${answerColor}`,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: answerColor,
                    }}
                  >
                    {answerMark}
                  </span>
                </div>
              </Panel>
            </div>

            {/* Bottom-right node: Check your work */}
            <div style={{ position: "absolute", left: 432, top: 487, width: 250 }}>
              <Panel tone="neutral" padding={14} style={{ height: 80, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 22, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Check your work
                </span>
                <span style={{ marginTop: 2, fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  same model, same info
                </span>
              </Panel>
            </div>

            {/* Bottom-left node: Answer again */}
            <div style={{ position: "absolute", left: 78, top: 487, width: 250 }}>
              <Panel tone="neutral" padding={14} style={{ height: 80, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 22, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Answer again
                </span>
                <span style={{ marginTop: 2, fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  no new information
                </span>
              </Panel>
            </div>

            {/* Center badge: ? → ✓ */}
            <div
              style={{
                position: "absolute",
                left: 308,
                top: 278,
                width: 144,
                height: 144,
                borderRadius: "50%",
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${interpolateColors(helpMix, [0, 1], [
                  "rgba(56, 189, 248, 0.55)",
                  "rgba(52, 211, 153, 0.8)",
                ])}`,
                boxShadow: `0 0 ${34 * helpMix}px rgba(52, 211, 153, ${0.35 * helpMix})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 72,
                fontWeight: 800,
                color: interpolateColors(helpMix, [0, 1], [
                  TOKENS.colors.accent,
                  TOKENS.colors.accentEmerald,
                ]),
              }}
            >
              {frame >= helpsCue ? "✓" : "?"}
            </div>

            {/* Amber "no outside feedback" lock pill (on "intrinsic") */}
            <div
              style={{
                position: "absolute",
                left: 210,
                top: 436,
                width: 340,
                display: "flex",
                justifyContent: "center",
                ...lockPop,
                opacity: lockPop.opacity * (1 - helpMix),
              }}
            >
              <Pill tone="amber" size="sm">
                <Lock size={14} strokeWidth={2.6} color={TOKENS.colors.accentWarm} />
                no outside feedback
              </Pill>
            </div>

            {/* Emerald outside-judge gate badge (on "helps") */}
            <div
              style={{
                position: "absolute",
                left: 295,
                top: 572,
                width: 170,
                display: "flex",
                justifyContent: "center",
                ...gatePop,
              }}
            >
              <Pill tone="emerald" size="sm">
                ✓ outside judge
              </Pill>
            </div>
          </div>

          {/* Accuracy meter beside the loop (drops on "down", recovers on "helps") */}
          <div style={{ position: "absolute", left: 1280, top: 200, width: 420 }}>
            <Panel tone="neutral" padding={24}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone={meterTone} size={14}>
                  Accuracy · self-check
                </MonoLabel>
                <div
                  style={{
                    height: 32,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                  }}
                >
                  {frame >= helpsCue ? (
                    <div style={meterPill}>
                      <Pill tone="emerald" size="sm">
                        ✓ recovered
                      </Pill>
                    </div>
                  ) : frame >= downCue ? (
                    <div style={meterPill}>
                      <Pill tone="rose" size="sm">
                        ↓ lower
                      </Pill>
                    </div>
                  ) : null}
                </div>
              </div>
              <div
                style={{
                  marginTop: 12,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 68,
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  color: meterColor,
                  textShadow: `0 0 26px ${meterColor}44`,
                }}
              >
                {Math.round(meterValue)}%
              </div>
              <div
                style={{
                  marginTop: 12,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: `1px solid ${TOKENS.colors.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${meterValue}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: meterColor,
                    boxShadow: `0 0 18px ${meterColor}66`,
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 14,
                  minHeight: 52,
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 18,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                {frame >= helpsCue
                  ? "Outside feedback helps: a test run, verifier, or second attempt can tell right from wrong."
                  : frame >= downCue
                    ? "A confident model can talk itself out of a correct answer."
                    : "Checking its own work with no outside signal."}
              </div>
            </Panel>
          </div>

          {/* External signal heading (on "external") */}
          <div
            style={{
              position: "absolute",
              left: 780,
              top: 86,
              width: 470,
              ...appear(frame, fps, externalCue + 2, { y: 8 }),
            }}
          >
            <MonoLabel tone="emerald" size={14}>
              External signals are different
            </MonoLabel>
          </div>

          {/* Arrows from the loop to the three external signal nodes (on "external") */}
          <OverlaySvg>
            {[
              "M 470 318 C 600 318, 610 202, 762 202",
              "M 478 378 C 600 378, 650 368, 762 368",
              "M 470 438 C 600 438, 610 534, 762 534",
            ].map((d, idx) => (
              <g key={`sig-arrow-${idx}`}>
                <SvgPathDraw d={d} progress={signalArrowP[idx]} tone="emerald" strokeWidth={4} />
              </g>
            ))}
            {[
              { y: 202, points: "774,202 756,193 756,211" },
              { y: 368, points: "774,368 756,359 756,377" },
              { y: 534, points: "774,534 756,525 756,543" },
            ].map((head, idx) => (
              <polygon
                key={`sig-head-${idx}`}
                points={head.points}
                fill={TOKENS.colors.accentEmerald}
                opacity={signalHead[idx]}
              />
            ))}
          </OverlaySvg>

          {/* Three emerald external signal nodes (on "external") */}
          {EXTERNAL_SIGNALS.map((sig, idx) => (
            <div
              key={sig.title}
              style={{
                position: "absolute",
                left: 780,
                top: [150, 316, 482][idx],
                width: 470,
                ...signalAppear[idx],
              }}
            >
              <Panel tone="emerald" padding={16} style={{ height: 104, boxSizing: "border-box" }}>
                <div style={{ height: "100%", display: "flex", alignItems: "center", gap: 16 }}>
                  <span
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      backgroundColor: "rgba(52, 211, 153, 0.16)",
                      border: "1.5px solid rgba(52, 211, 153, 0.6)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: TOKENS.colors.accentEmerald,
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      {sig.title}
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                      {sig.sub}
                    </div>
                  </div>
                </div>
              </Panel>
            </div>
          ))}
        </BeatCanvas>
      </SceneBeat>

      {/* ================= Beat C: Overthinking & the monitorability tax ================= */}
      <SceneBeat window={windowC}>
        <BeatCanvas>
          {/* Left half: overthinking an easy question */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 800,
              height: 660,
              opacity: panelDim,
              transform: `translate(${leftShiftX}px, ${leftShiftY + panelTy}px) scale(${panelScale})`,
              transformOrigin: "center top",
            }}
          >
            <div style={{ position: "absolute", left: 80, top: 110, width: 640 }}>
              <Panel tone="neutral" padding={24}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <MonoLabel tone="amber" size={13}>
                    Easy question
                  </MonoLabel>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                    should take one step
                  </span>
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 60,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  2 + 3 = ?
                </div>
              </Panel>
            </div>

            <div style={{ position: "absolute", left: 80, top: 300, width: 640 }}>
              <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between" }}>
                <MonoLabel tone="amber" size={14}>
                  Tokens spent thinking
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {gaugeTokens} tokens
                </span>
              </div>
              <div
                style={{
                  marginTop: 10,
                  height: 46,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${gaugePct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background:
                      "linear-gradient(90deg, rgba(245, 158, 11, 0.55), rgba(245, 158, 11, 0.96))",
                    boxShadow: "0 0 22px rgba(245, 158, 11, 0.35)",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 12,
                  minHeight: 36,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  for 2 + 3
                </span>
                <div style={hundredsPill}>
                  <Pill tone="amber" size="sm">
                    hundreds of extra tokens
                  </Pill>
                </div>
              </div>
            </div>

            <div style={{ position: "absolute", left: 80, top: 500, display: "flex", alignItems: "center", gap: 18 }}>
              <div style={gainPop}>
                <div
                  style={{
                    width: 104,
                    height: 56,
                    borderRadius: 16,
                    border: "1.5px solid rgba(52, 211, 153, 0.65)",
                    backgroundColor: "rgba(52, 211, 153, 0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  = 5
                </div>
              </div>
              <div style={{ opacity: gainNote }}>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  correct…
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 600, color: TOKENS.colors.textMuted }}>
                  …for very little gain
                </div>
              </div>
            </div>
          </div>

          {/* Right half: CoT monitor vs optimization pressure */}
          <div
            style={{
              position: "absolute",
              left: 800,
              top: 0,
              width: 900,
              height: 660,
              opacity: panelDim,
              transform: `translateY(${panelTy}px) scale(${panelScale})`,
              transformOrigin: "center top",
            }}
          >
            <div style={{ position: "absolute", left: 0, top: 104, width: 900, ...rightPanelAppear }}>
              <Panel tone="neutral" padding={24}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <MonoLabel tone="cyan" size={14}>
                    Safety tool · chain-of-thought monitor
                  </MonoLabel>
                  <div style={toolPill}>
                    <Pill tone="emerald" size="sm">
                      reads the trace
                    </Pill>
                  </div>
                </div>

                {/* Trace box + monitor + hidden hack */}
                <div style={{ position: "relative", width: 852, height: 220, marginTop: 18 }}>
                  {/* Amber optimization-pressure bar (on "hide") */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: -4,
                      width: 520,
                      height: 38,
                      borderRadius: 12,
                      backgroundColor: "rgba(245, 158, 11, 0.9)",
                      border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                      boxShadow: "0 0 26px rgba(245, 158, 11, 0.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.03em",
                      color: TOKENS.colors.background,
                      opacity: hideMix,
                      transform: `translateY(${interpolate(hideP, [0, 1], [-52, 0])}px)`,
                      zIndex: 4,
                    }}
                  >
                    optimization pressure ↓
                  </div>

                  {/* Written trace box */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      width: 520,
                      height: 128,
                      borderRadius: 16,
                      backgroundColor: "rgba(56, 189, 248, 0.06)",
                      border: `1.5px solid ${traceBorder}`,
                      boxShadow: `0 0 ${26 * hideMix}px rgba(56, 189, 248, ${0.24 * hideMix})`,
                      padding: "16px 18px",
                      boxSizing: "border-box",
                      overflow: "hidden",
                    }}
                  >
                    {LOOP_STEPS.map((step, idx) => (
                      <div
                        key={step.label}
                        style={{
                          marginTop: idx === 0 ? 0 : 8,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 600,
                          color: writeTextColor,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {step.text}
                      </div>
                    ))}
                    <div style={{ position: "absolute", right: 12, top: 12, ...maskPop }}>
                      <Pill tone="cyan" size="sm">
                        written: looks clean ✓
                      </Pill>
                    </div>
                    {/* Scanner beam (on "catch") */}
                    <div
                      style={{
                        position: "absolute",
                        left: interpolate(scanP, [0, 1], [-20, 500]),
                        top: 0,
                        width: 26,
                        height: 128,
                        background:
                          "linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.6), transparent)",
                        opacity: scanOpacity,
                        pointerEvents: "none",
                      }}
                    />
                  </div>

                  {/* Monitor node */}
                  <div
                    style={{
                      position: "absolute",
                      left: 560,
                      top: 0,
                      width: 292,
                      height: 128,
                      borderRadius: 18,
                      backgroundColor: "rgba(56, 189, 248, 0.1)",
                      border: `2px solid ${monitorBorder}`,
                      boxShadow: `0 0 ${22 + 14 * monitorGlow}px rgba(56, 189, 248, ${0.16 + 0.22 * monitorGlow})`,
                      padding: 16,
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: "50%",
                          border: `2.5px solid ${TOKENS.colors.accent}`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <span
                          style={{
                            width: 9,
                            height: 9,
                            borderRadius: "50%",
                            backgroundColor: TOKENS.colors.accent,
                          }}
                        />
                      </span>
                      <MonoLabel tone="cyan" size={13}>
                        CoT monitor
                      </MonoLabel>
                    </div>
                    <div style={{ marginTop: 6, fontFamily: TOKENS.fonts.display, fontSize: 21, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      reads the written trace
                    </div>
                    <div style={{ marginTop: 3, fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                      catches cheating &amp; reward hacking
                    </div>
                  </div>

                  {/* Flagged rose reward-hack node (on "hacking") */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 148,
                      width: 400,
                      height: 72,
                      borderRadius: 16,
                      backgroundColor: "rgba(251, 113, 133, 0.12)",
                      border: "1.5px solid rgba(251, 113, 133, 0.65)",
                      boxShadow: "0 0 24px rgba(251, 113, 133, 0.26)",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "0 16px",
                      boxSizing: "border-box",
                      ...hackPop,
                      opacity: hackPop.opacity * interpolate(hideMix, [0, 1], [1, 0.45]),
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      ⚠
                    </span>
                    <div>
                      <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 21, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        reward hack
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                        hidden intent in the trace
                      </div>
                    </div>
                  </div>

                  {/* Clean mask covering the hack (on "hide") */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 148,
                      width: 400,
                      height: 72,
                      borderRadius: 16,
                      backgroundColor: "rgba(19, 27, 46, 0.86)",
                      border: "2px dashed rgba(56, 189, 248, 0.65)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                      ...maskPop,
                    }}
                  >
                    clean mask over the intent
                  </div>
                </div>

                {/* Actions-only comparison row (on "actions") */}
                <div
                  style={{
                    marginTop: 18,
                    display: "flex",
                    alignItems: "stretch",
                    gap: 16,
                    ...actionsAppear,
                  }}
                >
                  <div
                    style={{
                      width: 520,
                      height: 88,
                      borderRadius: 16,
                      border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
                      backgroundColor: "rgba(255, 255, 255, 0.03)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 18px",
                      boxSizing: "border-box",
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: TOKENS.colors.textMuted }}>
                        actions only
                      </div>
                      <div style={{ marginTop: 3, fontFamily: TOKENS.fonts.sans, fontSize: 17, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                        watches what the model does
                      </div>
                    </div>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      ✗ missed it
                    </span>
                  </div>
                  <div style={{ width: 316, display: "flex", alignItems: "center", justifyContent: "center", ...comparePop }}>
                    <Pill tone="emerald" size="sm">
                      CoT monitor: catches more
                    </Pill>
                  </div>
                </div>
              </Panel>
            </div>
          </div>

          {/* Monitorability-tax balance banner (on "tension") */}
          <div
            style={{
              position: "absolute",
              left: 250,
              top: 300,
              width: 1260,
              opacity: tensionMix,
              transform: `translateY(${interpolate(bannerSpring, [0, 1], [24, 0])}px) scale(${interpolate(bannerSpring, [0, 1], [0.92, 1])})`,
              transformOrigin: "center center",
              zIndex: 8,
            }}
          >
            <Panel tone="amber" glow padding={28} style={{ boxSizing: "border-box" }}>
              <div style={{ textAlign: "center" }}>
                <MonoLabel tone="amber" size={15}>
                  The trade-off
                </MonoLabel>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 58,
                    fontWeight: 800,
                    lineHeight: 1.05,
                    letterSpacing: "-0.025em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  the monitorability tax
                </div>
              </div>

              <div
                style={{
                  marginTop: 22,
                  display: "flex",
                  alignItems: "stretch",
                  justifyContent: "center",
                  gap: 20,
                }}
              >
                {/* Left pan: monitorable CoT */}
                <div
                  style={{
                    flex: 1,
                    height: 154,
                    borderRadius: 20,
                    backgroundColor: "rgba(56, 189, 248, 0.1)",
                    border: "2px solid rgba(56, 189, 248, 0.6)",
                    boxShadow: "0 0 26px rgba(56, 189, 248, 0.18)",
                    padding: "18px 22px",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <MonoLabel tone="cyan" size={13}>
                      Left pan · readable
                    </MonoLabel>
                    <Pill tone="cyan" size="sm">
                      ✓ safety tool
                    </Pill>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    monitorable CoT
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      lineHeight: 1.32,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    The written steps stay honest enough to read, catch cheating, and flag bad intent.
                  </div>
                </div>

                {/* Balance glyph */}
                <div
                  style={{
                    width: 176,
                    flexShrink: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  <svg width={150} height={104} viewBox="0 0 150 104" style={{ overflow: "visible" }}>
                    <line x1={75} y1={30} x2={75} y2={92} stroke={TOKENS.colors.accentWarm} strokeWidth={4} strokeLinecap="round" />
                    <line x1={44} y1={94} x2={106} y2={94} stroke={TOKENS.colors.accentWarm} strokeWidth={5} strokeLinecap="round" />
                    <line x1={18} y1={30} x2={132} y2={38} stroke={TOKENS.colors.accentWarm} strokeWidth={4} strokeLinecap="round" />
                    <circle cx={75} cy={33} r={7} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentWarm} strokeWidth={3.5} />
                    <line x1={18} y1={30} x2={4} y2={60} stroke={TOKENS.colors.accent} strokeWidth={2.5} />
                    <line x1={18} y1={30} x2={32} y2={60} stroke={TOKENS.colors.accent} strokeWidth={2.5} />
                    <path d="M 0 60 Q 18 78 36 60 Z" fill="rgba(56, 189, 248, 0.28)" stroke={TOKENS.colors.accent} strokeWidth={3} />
                    <line x1={132} y1={38} x2={118} y2={72} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
                    <line x1={132} y1={38} x2={146} y2={72} stroke={TOKENS.colors.accentRose} strokeWidth={2.5} />
                    <path d="M 114 72 Q 132 90 150 72 Z" fill="rgba(251, 113, 133, 0.26)" stroke={TOKENS.colors.accentRose} strokeWidth={3} />
                  </svg>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    tension
                  </span>
                </div>

                {/* Right pan: optimization pressure */}
                <div
                  style={{
                    flex: 1,
                    height: 154,
                    borderRadius: 20,
                    backgroundColor: "rgba(251, 113, 133, 0.1)",
                    border: "2px solid rgba(251, 113, 133, 0.6)",
                    boxShadow: "0 0 26px rgba(245, 158, 11, 0.16)",
                    padding: "18px 22px",
                    boxSizing: "border-box",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <MonoLabel tone="rose" size={13}>
                      Right pan · pressure
                    </MonoLabel>
                    <Pill tone="amber" size="sm">
                      ⚠ obfuscation
                    </Pill>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    optimization pressure
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      lineHeight: 1.32,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    Train hard against the reader and the model learns to hide intent, writing clean steps while misbehaving.
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span>Readable reasoning is a resource —</span>
                <span style={{ color: TOKENS.colors.accentWarm }}>and training can take it away.</span>
              </div>
            </Panel>
          </div>
        </BeatCanvas>
      </SceneBeat>
    </Stage>
  );
};
