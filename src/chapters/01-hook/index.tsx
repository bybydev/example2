import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { AnimatedNumber, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import {
  BeatCanvas,
  Caret,
  HandNote,
  MonoLabel,
  Panel,
  StepNode,
  appear,
  pop,
} from "../kit";
import type { ChapterComponentProps } from "../index";

/**
 * Chapter 01 — Hook (spacious thesis beat).
 * One paragraph: the six-word prompt jump (10.4% → 40.7%) + the twist that the
 * written chain is a computation aid, not guaranteed inner truth.
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const promptCue = cueFrame(clip, "prompt", 104, chapter.startFrame);
  const benchmarkCue = cueFrame(clip, "benchmark", 182, chapter.startFrame);
  const jumpedCue = cueFrame(clip, "jumped", 250, chapter.startFrame);
  const weightsCue = cueFrame(clip, "weights", 388, chapter.startFrame);
  const tuningCue = cueFrame(clip, "tuning", 420, chapter.startFrame);
  const twistCue = cueFrame(clip, "twist", 500, chapter.startFrame);
  const gapCue = cueFrame(clip, "gap", 716, chapter.startFrame);

  // Frame 0 is already visually alive (fadeInFrames: 0) and holds calmly under the brand sting.
  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const promptSnap = Math.min(1, springAt(frame, fps, promptCue, { damping: 14, stiffness: 160 }));
  const promptScale = interpolate(promptSnap, [0, 1], [0.965, 1]);
  const highlightBoost = 0.45 + 0.55 * fadeIn(frame, promptCue, 10);

  const jumpedSpring = springAt(frame, fps, jumpedCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const countProgress = progressBetween(frame, jumpedCue + 4, jumpedCue + 44);
  const twistAppear = Math.min(1, springAt(frame, fps, twistCue, { damping: 16, stiffness: 170 }));
  const lensOpacity = fadeIn(frame, twistCue, 10);
  const noteReveal = fadeIn(frame, gapCue, 14);
  const noteSlide = interpolate(
    springAt(frame, fps, gapCue, { damping: 18, stiffness: 130 }),
    [0, 1],
    [18, 0]
  );

  const steps = [
    { n: "1", title: "Find unit price", sub: "$18 base price" },
    { n: "2", title: "Apply 25% off", sub: "25% of $18 = $4.50" },
    { n: "3", title: "Subtract", sub: "$18 − $4.50 = $13.50" },
  ];

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={promptCue} volume={0.3} />
      <Sfx name="data-blip" from={benchmarkCue} volume={0.26} />
      <Sfx name="scale-up" from={jumpedCue} volume={0.3} />
      <Sfx name="tape-stop" from={twistCue} durationInFrames={28} volume={0.24} />
      <Sfx name="marker-draw" from={gapCue} durationInFrames={26} volume={0.26} />

      <SceneBeat window={window}>
        <BeatCanvas>
          {/* Single-line hero title, anchored at frame 0 */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 18,
              textAlign: "center",
            }}
          >
            <h1
              style={{
                margin: 0,
                fontFamily: TOKENS.fonts.display,
                fontSize: 62,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Chain of Thought, Explained
            </h1>
          </div>

          {/* Prompt card (alive at frame 0, snaps into focus on "prompt") */}
          <div
            style={{
              position: "absolute",
              left: 430,
              top: 168,
              width: 900,
              transform: `scale(${promptScale})`,
              transformOrigin: "center center",
            }}
          >
            <Panel tone="cyan" glow padding={26}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <MonoLabel tone="cyan" size={16}>
                  Prompt
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 600,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  2022 · zero-shot
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 24,
                  color: TOKENS.colors.textSecondary,
                  marginBottom: 14,
                }}
              >
                Q: A shirt costs $18. It is discounted by 25%. What is the new price?
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "10px 18px",
                  borderRadius: 14,
                  backgroundColor: `rgba(56, 189, 248, ${0.1 + 0.14 * highlightBoost})`,
                  border: `2px solid rgba(56, 189, 248, ${0.45 + 0.45 * highlightBoost})`,
                  boxShadow: `0 0 ${24 * highlightBoost}px rgba(56, 189, 248, ${0.25 * highlightBoost})`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 27,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    letterSpacing: "-0.01em",
                  }}
                >
                  Let&apos;s think step by step.
                </span>
                <Caret frame={frame} color={TOKENS.colors.accent} />
              </div>
            </Panel>
          </div>

          {/* Step-chain label (on "benchmark") */}
          <div
            style={{
              position: "absolute",
              left: 132,
              top: 424,
              ...appear(frame, fps, benchmarkCue, { y: 10 }),
            }}
          >
            <MonoLabel tone="cyan" size={17}>
              GSM8K · grade school math problems
            </MonoLabel>
          </div>

          {/* Three cyan reasoning steps grow beneath the prompt card (on "benchmark") */}
          {steps.map((step, idx) => {
            const start = benchmarkCue + idx * 6;
            return (
              <React.Fragment key={step.n}>
                <div
                  style={{
                    position: "absolute",
                    left: 130 + idx * 300,
                    top: 462,
                    width: 240,
                    ...appear(frame, fps, start, { y: 20 }),
                  }}
                >
                  <StepNode
                    index={step.n}
                    title={step.title}
                    sublabel={step.sub}
                    tone="cyan"
                    width={240}
                    compact
                    style={{ height: 104, boxSizing: "border-box" }}
                  />
                </div>
                {idx < steps.length - 1 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 374 + idx * 300,
                      top: 492,
                      width: 52,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 28,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                      opacity: fadeIn(frame, start + 6, 8),
                    }}
                  >
                    →
                  </div>
                ) : null}
              </React.Fragment>
            );
          })}

          {/* Accuracy strip (on "jumped") */}
          <div
            style={{
              position: "absolute",
              left: 1024,
              top: 430,
              width: 620,
              ...pop(frame, fps, jumpedCue, 0.86),
              transform: `translateY(${interpolate(jumpedSpring, [0, 1], [16, 0])}px) scale(${interpolate(
                jumpedSpring,
                [0, 1],
                [0.92, 1]
              )})`,
            }}
          >
            <Panel tone="emerald" glow padding={22}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <MonoLabel tone="emerald" size={15}>
                  Accuracy · grade school math
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: fadeIn(frame, weightsCue, 8),
                  }}
                >
                  same weights
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <AnimatedNumber
                  to={10.4}
                  progress={1}
                  decimals={1}
                  suffix="%"
                  tone="amber"
                  size={44}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                    padding: "0 4px",
                  }}
                >
                  →
                </span>
                <AnimatedNumber
                  from={10.4}
                  to={40.7}
                  progress={countProgress}
                  decimals={1}
                  suffix="%"
                  tone="emerald"
                  size={62}
                />
              </div>
              <div
                style={{
                  marginTop: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 17,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span>“Let&apos;s think step by step”</span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                    opacity: fadeIn(frame, tuningCue, 8),
                  }}
                >
                  no fine-tuning · 0 weight updates
                </span>
              </div>
            </Panel>
          </div>

          {/* Rose lens over the written chain (on "twist") */}
          <div
            style={{
              position: "absolute",
              left: 108,
              top: 446,
              width: 880,
              height: 136,
              borderRadius: 24,
              border: "2.5px dashed rgba(251, 113, 133, 0.85)",
              backgroundColor: "rgba(251, 113, 133, 0.06)",
              boxShadow: "0 0 34px rgba(251, 113, 133, 0.2)",
              opacity: lensOpacity,
              transform: `scale(${interpolate(twistAppear, [0, 1], [1.04, 1])})`,
              transformOrigin: "center center",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 236,
              top: 598,
              width: 600,
              display: "flex",
              justifyContent: "center",
              opacity: lensOpacity,
              transform: `translateY(${interpolate(twistAppear, [0, 1], [12, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "9px 20px",
                borderRadius: 999,
                backgroundColor: "rgba(251, 113, 133, 0.14)",
                border: "1.5px solid rgba(251, 113, 133, 0.55)",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                fontWeight: 800,
                letterSpacing: "0.02em",
                color: TOKENS.colors.accentRose,
                whiteSpace: "nowrap",
              }}
            >
              written rationale <span style={{ fontSize: 22 }}>≠</span> real reason
            </div>
          </div>

          {/* Handwritten thesis note (on "gap") */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 702,
              display: "flex",
              justifyContent: "center",
              opacity: noteReveal,
              transform: `translateY(${noteSlide}px)`,
            }}
          >
            <HandNote tone="amber" size={56} style={{ textAlign: "center" }}>
              a computation aid, not a confession
            </HandNote>
          </div>
        </BeatCanvas>
      </SceneBeat>
    </Stage>
  );
};
