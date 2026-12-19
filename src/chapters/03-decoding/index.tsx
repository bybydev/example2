import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SvgPathDraw } from "../../ui/diagrams";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import {
  BeatCanvas,
  HandNote,
  MonoLabel,
  OverlaySvg,
  Panel,
  StepNode,
  appear,
  pop,
} from "../kit";
import type { ChapterComponentProps } from "../index";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

type Lane = {
  answer: string;
  ok: boolean;
  dx?: number;
  dy?: number;
};

const LANES: Lane[] = [
  { answer: "42", ok: true },
  { answer: "36", ok: false, dx: 72, dy: -24 },
  { answer: "42", ok: true },
  { answer: "48", ok: false, dx: 56, dy: 16 },
  { answer: "42", ok: true },
  { answer: "39", ok: false, dx: 86, dy: 24 },
  { answer: "42", ok: true },
];

const HERO_STEPS = [
  { n: "1", title: "Read", sub: "parse the question" },
  { n: "2", title: "Work it out", sub: "write a few steps" },
  { n: "3", title: "Answer", sub: "one shot, no check" },
];

const VOTE_ROWS = [
  { label: "42", votes: "4 votes", widthPct: 100, tone: "emerald" as const },
  { label: "36", votes: "1 vote", widthPct: 25, tone: "rose" as const },
  { label: "48", votes: "1 vote", widthPct: 25, tone: "rose" as const },
  { label: "39", votes: "1 vote", widthPct: 25, tone: "rose" as const },
];

const ROW_TOP = 158;
const ROW_STEP = 82;
const ROW_H = 62;

/**
 * Chapter 03 — Sample, Then Vote.
 * P4: self-consistency — sample 7 chains, wrong ones scatter, correct ones converge to a 4-vote majority.
 * P5: test-time compute as a scaling knob — >4× efficiency and matched-compute 1× vs 14× parameters.
 */
export const DecodingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clipA = clips[0];
  const clipB = clips[1];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(
    clipB,
    chapter.startFrame,
    beatA.end,
    Math.max(1, chapter.durationInFrames - beatA.end)
  );

  // ---- Beat A cues (P4: self-consistency) ----
  const batchCue = cueFrame(clipA, "batch", 175, chapter.startFrame);
  const consistencyCue = cueFrame(clipA, "consistency", 236, chapter.startFrame);
  const voteCue = cueFrame(clipA, "vote", 436, chapter.startFrame);
  const scatterCue = cueFrame(clipA, "scatter", 515, chapter.startFrame);
  const convergeCue = cueFrame(clipA, "converge", 552, chapter.startFrame);
  const gradeCue = cueFrame(clipA, "grade", 605, chapter.startFrame);
  const accuracyCue = cueFrame(clipA, "accuracy", 631, chapter.startFrame);
  const pointsCue = cueFrame(clipA, "points", 673, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatB.start, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });

  const heroOpacity = 1 - fadeIn(frame, batchCue, 10);
  const heroScale = interpolate(fadeIn(frame, batchCue, 12), [0, 1], [1, 0.94]);

  const ideaOpacity =
    fadeIn(frame, consistencyCue, 12) * (1 - fadeIn(frame, convergeCue, 8));
  const votePill = pop(frame, fps, voteCue, 0.78);
  const voteBars = appear(frame, fps, voteCue + 4, { y: 8 });
  const voteBarSpring = clamp01(
    springAt(frame, fps, voteCue + 6, { damping: 16, stiffness: 150, mass: 0.8 })
  );

  const driftMix = progressBetween(frame, scatterCue + 10, scatterCue + 36);
  const wrongDim = 1 - 0.55 * fadeIn(frame, convergeCue, 14);
  const okGlow = fadeIn(frame, convergeCue, 10);

  const tallyAppear = appear(frame, fps, convergeCue, { y: 18 });
  const tallyFill = progressBetween(frame, convergeCue + 6, convergeCue + 28);

  const statAppear = appear(frame, fps, gradeCue, { y: 16 });
  const boostProgress = progressBetween(frame, accuracyCue, pointsCue);
  const boostSpring = clamp01(
    springAt(frame, fps, gradeCue + 4, { damping: 16, stiffness: 130, mass: 0.85 })
  );

  // ---- Beat B cues (P5: test-time compute) ----
  const knobCue = cueFrame(clipB, "knob", 141, chapter.startFrame);
  const efficientCue = cueFrame(clipB, "efficient", 455, chapter.startFrame);
  const fourteenCue = cueFrame(clipB, "fourteen", 612, chapter.startFrame);
  const bottleneckCue = cueFrame(clipB, "bottleneck", 667, chapter.startFrame);

  const windowB = sceneWindow(frame, beatB.start, chapter.durationInFrames, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const knobTurn = progressBetween(frame, beatB.start + 24, Math.max(knobCue + 30, efficientCue - 16));
  const knobAngle = interpolate(knobTurn, [0, 1], [-120, 40]);
  const traceFill = interpolate(knobTurn, [0, 1], [0.16, 0.9]);
  const budgetPct = Math.round(interpolate(knobTurn, [0, 1], [10, 100]));
  const axisLabelOpacity = fadeIn(frame, knobCue, 10);

  const layoutP = clamp01(
    springAt(frame, fps, efficientCue, { damping: 20, stiffness: 110, mass: 0.9 })
  );
  const groupLeft = interpolate(layoutP, [0, 1], [460, 110]);
  const groupTop = interpolate(layoutP, [0, 1], [270, 84]);
  const groupScale = interpolate(layoutP, [0, 1], [1, 0.72]);

  const effOpacity = 1 - fadeIn(frame, fourteenCue, 10);
  const effPanelAppear = appear(frame, fps, efficientCue, { y: 20 });
  const badgeAppear = pop(frame, fps, efficientCue + 8, 0.82);
  const pBest = clamp01(
    springAt(frame, fps, efficientCue + 4, { damping: 16, stiffness: 130, mass: 0.85 })
  );
  const pOpt = clamp01(
    springAt(frame, fps, efficientCue + 10, { damping: 16, stiffness: 130, mass: 0.85 })
  );

  const matchedAppear = appear(frame, fps, fourteenCue, { y: 18 });
  const bottleneckAppear = appear(frame, fps, bottleneckCue, { y: 16 });
  const strikeProgress = progressBetween(frame, bottleneckCue + 2, bottleneckCue + 18);
  const noteAppear = appear(frame, fps, bottleneckCue + 8, { x: 14 });
  const newBottleneckGlow = fadeIn(frame, bottleneckCue + 6, 12);

  const knobTicks = Array.from({ length: 9 }).map((_, i) => {
    const tickAngle = -120 + i * 30;
    const rad = ((tickAngle - 90) * Math.PI) / 180;
    const active = tickAngle <= knobAngle + 4;
    return {
      key: tickAngle,
      x1: 130 + Math.cos(rad) * 86,
      y1: 130 + Math.sin(rad) * 86,
      x2: 130 + Math.cos(rad) * 102,
      y2: 130 + Math.sin(rad) * 102,
      active,
    };
  });

  const mergeCurve = (idx: number) => {
    const y = ROW_TOP + idx * ROW_STEP + ROW_H / 2;
    return `M 762 ${y} C 822 ${y}, 838 330, 898 330`;
  };

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Beat A SFX */}
      <Sfx name="data-blip" from={batchCue} volume={0.26} />
      <Sfx name="pop-in" from={scatterCue} volume={0.26} />
      <Sfx name="success-ding" from={convergeCue} durationInFrames={30} volume={0.28} />
      <Sfx name="scale-up" from={gradeCue} volume={0.28} />
      {/* Beat B SFX */}
      <Sfx name="click-subtle" from={knobCue} volume={0.26} />
      <Sfx name="scale-up" from={efficientCue} volume={0.28} />
      <Sfx name="pop-in" from={fourteenCue} volume={0.26} />
      <Sfx name="marker-draw" from={bottleneckCue} durationInFrames={26} volume={0.26} />

      {/* ================= Beat A: Sample many chains, then vote ================= */}
      <SceneBeat window={windowA}>
        <BeatCanvas>
          {/* Question card (alive at frame 0) */}
          <div style={{ position: "absolute", left: 330, top: 20, width: 1100 }}>
            <Panel tone="neutral" padding={16} style={{ height: 84 }}>
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 18,
                }}
              >
                <MonoLabel tone="cyan" size={15}>
                  Question
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.sans,
                    fontSize: 24,
                    fontWeight: 600,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Q: A grade school math problem
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  solve it several ways
                </span>
              </div>
            </Panel>
          </div>

          {/* Hero: one greedy chain (frame 0 → fades on "batch") */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: heroOpacity,
              transform: `scale(${heroScale})`,
              transformOrigin: "center center",
              pointerEvents: "none",
            }}
          >
            <div style={{ position: "absolute", left: 0, right: 0, top: 300, textAlign: "center" }}>
              <MonoLabel tone="cyan" size={17}>
                One greedy chain
              </MonoLabel>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 19,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                one path → one answer · trust the single greedy decode
              </div>
            </div>
            {HERO_STEPS.map((step, idx) => (
              <div
                key={step.n}
                style={{
                  position: "absolute",
                  left: 200 + idx * 380,
                  top: 380,
                  width: 300,
                }}
              >
                <StepNode
                  index={step.n}
                  title={step.title}
                  sublabel={step.sub}
                  tone="cyan"
                  width={300}
                  style={{ height: 108, boxSizing: "border-box" }}
                />
              </div>
            ))}
            {[0, 1].map((idx) => (
              <div
                key={`hero-arrow-${idx}`}
                style={{
                  position: "absolute",
                  left: 504 + idx * 380,
                  top: 402,
                  width: 72,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 42,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                }}
              >
                →
              </div>
            ))}
            <div
              style={{
                position: "absolute",
                left: 1264,
                top: 402,
                width: 52,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 42,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
              }}
            >
              →
            </div>
            <div
              style={{
                position: "absolute",
                left: 1320,
                top: 394,
                width: 240,
                height: 80,
                borderRadius: 20,
                backgroundColor: "rgba(52, 211, 153, 0.14)",
                border: "2px solid rgba(52, 211, 153, 0.6)",
                boxShadow: "0 0 30px rgba(52, 211, 153, 0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 46,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
              }}
            >
              42
              <span style={{ fontSize: 26 }}>✓</span>
            </div>
          </div>

          {/* Sampled lanes (fan out on "batch", answers resolve on "scatter") */}
          {LANES.map((lane, idx) => {
            const rowTop = ROW_TOP + idx * ROW_STEP;
            const centerY = rowTop + ROW_H / 2;
            const laneAppear = appear(frame, fps, batchCue + idx * 3, { y: 14, x: -10 });
            return (
              <div
                key={`lane-${idx}`}
                style={{
                  position: "absolute",
                  left: 0,
                  top: rowTop,
                  width: 780,
                  height: ROW_H,
                  ...laneAppear,
                }}
              >
                {/* origin dot + stem */}
                <div
                  style={{
                    position: "absolute",
                    left: 132,
                    top: ROW_H / 2 - 6,
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.accent,
                    boxShadow: "0 0 10px rgba(56, 189, 248, 0.5)",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 144,
                    top: ROW_H / 2 - 1,
                    width: 20,
                    height: 2,
                    backgroundColor: "rgba(56, 189, 248, 0.5)",
                  }}
                />
                {/* 3 small cyan steps */}
                {["step 1", "step 2", "step 3"].map((label, sIdx) => (
                  <React.Fragment key={label}>
                    <div
                      style={{
                        position: "absolute",
                        left: 164 + sIdx * 128,
                        top: ROW_H / 2 - 20,
                        width: 112,
                        height: 40,
                        borderRadius: 12,
                        backgroundColor: "rgba(56, 189, 248, 0.1)",
                        border: "1.5px solid rgba(56, 189, 248, 0.45)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                      }}
                    >
                      {label}
                    </div>
                    {sIdx < 2 ? (
                      <div
                        style={{
                          position: "absolute",
                          left: 276 + sIdx * 128,
                          top: ROW_H / 2 - 1,
                          width: 16,
                          height: 2,
                          backgroundColor: "rgba(56, 189, 248, 0.45)",
                        }}
                      />
                    ) : null}
                  </React.Fragment>
                ))}
                {/* stem to answer chip */}
                <div
                  style={{
                    position: "absolute",
                    left: 532,
                    top: ROW_H / 2 - 1,
                    width: 80,
                    height: 2,
                    backgroundColor: "rgba(56, 189, 248, 0.4)",
                  }}
                />
                {/* traveling packet */}
                {(() => {
                  const p = ((frame - (batchCue + idx * 9)) % 44) / 44;
                  if (frame < batchCue + idx * 3 || p < 0) {
                    return null;
                  }
                  return (
                    <div
                      style={{
                        position: "absolute",
                        left: 140 + p * 470,
                        top: ROW_H / 2 - 5,
                        width: 10,
                        height: 10,
                        borderRadius: "50%",
                        backgroundColor: TOKENS.colors.accent,
                        boxShadow: "0 0 12px rgba(56, 189, 248, 0.8)",
                      }}
                    />
                  );
                })()}
                {/* unresolved endpoint placeholder (until "scatter") */}
                <div
                  style={{
                    position: "absolute",
                    left: 620,
                    top: ROW_H / 2 - 19,
                    width: 140,
                    height: 38,
                    borderRadius: 14,
                    border: `1.5px dashed ${TOKENS.colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                    opacity: 1 - fadeIn(frame, scatterCue, 6),
                  }}
                >
                  ···
                </div>
                {/* answer chip resolves on "scatter", drifts if wrong */}
                <div
                  style={{
                    position: "absolute",
                    left: 620,
                    top: ROW_H / 2 - 26,
                    width: 140,
                    height: 52,
                    transform: `translate(${(lane.dx ?? 0) * driftMix}px, ${
                      (lane.dy ?? 0) * driftMix
                    }px) scale(${1 + (lane.ok ? 0.05 * okGlow : 0)})`,
                    opacity: lane.ok ? 1 : wrongDim,
                  }}
                >
                  <div
                    style={{
                      width: 140,
                      height: 52,
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 27,
                      fontWeight: 800,
                      ...appear(frame, fps, scatterCue + idx * 2, { y: 8 }),
                      backgroundColor: lane.ok
                        ? "rgba(52, 211, 153, 0.16)"
                        : "rgba(251, 113, 133, 0.16)",
                      border: `1.5px solid ${
                        lane.ok
                          ? "rgba(52, 211, 153, 0.65)"
                          : "rgba(251, 113, 133, 0.65)"
                      }`,
                      color: lane.ok ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose,
                      boxShadow: lane.ok
                        ? `0 0 ${22 * okGlow}px rgba(52, 211, 153, ${0.35 * okGlow})`
                        : "none",
                    }}
                  >
                    {lane.answer}
                    <span style={{ fontSize: 18 }}>{lane.ok ? "✓" : "✗"}</span>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Merge curves from correct chips into the tally (on "converge") */}
          <OverlaySvg>
            {LANES.map((lane, idx) => {
              if (!lane.ok) {
                return null;
              }
              const prog = progressBetween(
                frame,
                convergeCue + 4 + idx * 2,
                convergeCue + 28 + idx * 2
              );
              return (
                <SvgPathDraw
                  key={`merge-${idx}`}
                  d={mergeCurve(idx)}
                  progress={prog}
                  tone="emerald"
                  strokeWidth={4}
                />
              );
            })}
          </OverlaySvg>

          {/* Right: idea preview before the tally (on "consistency" → "vote") */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 190,
              width: 790,
              opacity: ideaOpacity,
              pointerEvents: "none",
            }}
          >
            <MonoLabel tone="cyan" size={16}>
              The idea
            </MonoLabel>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 60,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.05,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Self-consistency
            </div>
            <div
              style={{
                marginTop: 14,
                fontFamily: TOKENS.fonts.sans,
                fontSize: 22,
                lineHeight: 1.35,
                color: TOKENS.colors.textSecondary,
                maxWidth: 680,
              }}
            >
              Sample several reasoning paths, then take a majority vote on the final answers.
            </div>
            <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 16 }}>
              <Pill tone="cyan">sample ×7</Pill>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 28,
                  fontWeight: 800,
                  color: TOKENS.colors.textMuted,
                }}
              >
                →
              </span>
              <div style={{ ...votePill }}>
                <Pill tone="emerald">majority vote</Pill>
              </div>
            </div>
            <div
              style={{
                marginTop: 22,
                display: "flex",
                alignItems: "flex-end",
                gap: 12,
                height: 72,
                ...voteBars,
              }}
            >
              {[36, 62, 46].map((h, i) => (
                <div
                  key={h}
                  style={{
                    width: 24,
                    height: interpolate(voteBarSpring, [0, 1], [0, h]),
                    borderRadius: "6px 6px 2px 2px",
                    backgroundColor:
                      i === 1 ? TOKENS.colors.accentEmerald : "rgba(52, 211, 153, 0.45)",
                  }}
                />
              ))}
              <span
                style={{
                  marginLeft: 8,
                  alignSelf: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                }}
              >
                agreement wins
              </span>
            </div>
          </div>

          {/* Tally panel (on "converge") */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 140,
              width: 790,
              ...tallyAppear,
            }}
          >
            <Panel tone="emerald" glow padding={24} style={{ height: 370 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="emerald" size={16}>
                  Self-consistency
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  majority vote
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 8 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 88,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    color: TOKENS.colors.accentEmerald,
                    textShadow: "0 0 26px rgba(52, 211, 153, 0.35)",
                  }}
                >
                  42
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 31,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: "50%",
                        backgroundColor: "rgba(52, 211, 153, 0.18)",
                        border: "1.5px solid rgba(52, 211, 153, 0.65)",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 20,
                        fontWeight: 800,
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      ✓
                    </span>
                    4 votes
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    four independent chains agree on 42
                  </span>
                </div>
              </div>
              <div
                style={{
                  marginTop: 16,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                {VOTE_ROWS.map((row) => {
                  const barColor =
                    row.tone === "emerald"
                      ? TOKENS.colors.accentEmerald
                      : TOKENS.colors.accentRose;
                  return (
                    <div
                      key={row.label}
                      style={{ display: "flex", alignItems: "center", gap: 12, height: 28 }}
                    >
                      <span
                        style={{
                          width: 42,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: barColor,
                        }}
                      >
                        {row.label}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 22,
                          borderRadius: 999,
                          backgroundColor: "rgba(255, 255, 255, 0.05)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${row.widthPct * tallyFill}%`,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: barColor,
                            opacity: row.tone === "emerald" ? 1 : 0.7,
                          }}
                        />
                      </div>
                      <span
                        style={{
                          width: 68,
                          textAlign: "right",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {row.votes}
                      </span>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </div>

          {/* Stat callout (on "grade", counts up to "points") */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 540,
              width: 790,
              ...statAppear,
            }}
          >
            <Panel tone="emerald" glow padding={22}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="emerald" size={15}>
                  GSM8K · grade school math
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  PaLM 540B
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 16,
                  marginTop: 4,
                }}
              >
                <AnimatedNumber
                  from={0}
                  to={17.9}
                  progress={boostProgress}
                  decimals={1}
                  prefix="+"
                  suffix=" pts"
                  tone="emerald"
                  size={66}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.sans,
                    fontSize: 20,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  from majority voting
                </span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  marginTop: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    width: 82,
                  }}
                >
                  56.9%
                </span>
                <div
                  style={{
                    width: interpolate(boostSpring, [0, 1], [8, 86]),
                    height: 18,
                    borderRadius: 8,
                    backgroundColor: "rgba(245, 158, 11, 0.2)",
                    border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  →
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 28,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    width: 96,
                  }}
                >
                  74.4%
                </span>
                <div
                  style={{
                    width: interpolate(boostSpring, [0, 1], [8, 190]),
                    height: 24,
                    borderRadius: 8,
                    backgroundColor: "rgba(52, 211, 153, 0.2)",
                    border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                    boxShadow: "0 0 18px rgba(52, 211, 153, 0.22)",
                  }}
                />
              </div>
            </Panel>
          </div>
        </BeatCanvas>
      </SceneBeat>

      {/* ================= Beat B: Thinking time as a scaling knob ================= */}
      <SceneBeat window={windowB}>
        <BeatCanvas>
          {/* Knob + trace group (centered → top-left on "efficient") */}
          <div
            style={{
              position: "absolute",
              left: groupLeft,
              top: groupTop,
              width: 860,
              height: 350,
              transform: `scale(${groupScale})`,
              transformOrigin: "left top",
            }}
          >
            {/* Rotary thinking-budget knob */}
            <svg
              width={260}
              height={260}
              viewBox="0 0 260 260"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
            >
              <circle
                cx={130}
                cy={130}
                r={104}
                fill="rgba(245, 158, 11, 0.07)"
                stroke="rgba(245, 158, 11, 0.2)"
                strokeWidth={18}
              />
              {knobTicks.map((tick) => (
                <line
                  key={tick.key}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={4}
                  strokeLinecap="round"
                  opacity={tick.active ? 0.95 : 0.22}
                />
              ))}
              <circle
                cx={130}
                cy={130}
                r={76}
                fill={TOKENS.colors.surface}
                stroke="rgba(245, 158, 11, 0.45)"
                strokeWidth={2.5}
              />
              <g transform={`rotate(${knobAngle} 130 130)`}>
                <line
                  x1={130}
                  y1={130}
                  x2={130}
                  y2={66}
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={9}
                  strokeLinecap="round"
                />
              </g>
              <circle cx={130} cy={130} r={14} fill={TOKENS.colors.accentWarm} />
              <text
                x={130}
                y={176}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
              >
                {budgetPct}%
              </text>
            </svg>
            <div
              style={{
                position: "absolute",
                left: -50,
                top: 272,
                width: 360,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                thinking budget
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.accentWarm,
                  opacity: axisLabelOpacity,
                }}
              >
                TEST-TIME COMPUTE ↑
              </div>
            </div>

            {/* Reasoning trace bar beside the knob */}
            <div style={{ position: "absolute", left: 330, top: 62, width: 500 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <MonoLabel tone="cyan" size={15}>
                  Reasoning trace
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: axisLabelOpacity,
                  }}
                >
                  more tokens → longer reasoning
                </span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  width: 470,
                  height: 42,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${traceFill * 100}%`,
                    height: "100%",
                    borderRadius: 999,
                    background:
                      "linear-gradient(90deg, rgba(56, 189, 248, 0.55), rgba(56, 189, 248, 0.95))",
                    boxShadow: "0 0 22px rgba(56, 189, 248, 0.35)",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 10,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 600,
                  color: TOKENS.colors.textMuted,
                }}
              >
                <span>short trace</span>
                <span>long trace</span>
              </div>
              <div
                style={{
                  marginTop: 22,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 16px",
                  borderRadius: 999,
                  backgroundColor: "rgba(56, 189, 248, 0.09)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                spend compute on <strong style={{ color: TOKENS.colors.accent }}>thinking longer</strong>
              </div>
            </div>
          </div>

          {/* Efficiency comparison (on "efficient", fades on "fourteen") */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: effOpacity,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 130,
                top: 396,
                width: 1500,
                ...effPanelAppear,
              }}
            >
              <Panel tone="neutral" padding={24} style={{ height: 290 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 30,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Spending compute: two strategies
                  </div>
                  <MonoLabel tone="amber" size={14}>
                    smarter allocation across attempts
                  </MonoLabel>
                </div>
                <div style={{ marginTop: 18 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 19,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    <span>Plain Best-of-N sampling</span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.accentWarm }}>
                      uniform attempts
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      height: 32,
                      borderRadius: 999,
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${pBest * 21}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: "rgba(245, 158, 11, 0.65)",
                        border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                      }}
                    />
                  </div>
                </div>
                <div style={{ marginTop: 16 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 19,
                      fontWeight: 600,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    <span>Compute-optimal allocation</span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.accentEmerald }}>
                      more tokens on harder attempts
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      height: 32,
                      borderRadius: 999,
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${pOpt * 88}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: "rgba(52, 211, 153, 0.72)",
                        border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                        boxShadow: "0 0 20px rgba(52, 211, 153, 0.3)",
                      }}
                    />
                  </div>
                </div>
              </Panel>
            </div>

            {/* >4× efficiency badge */}
            <div
              style={{
                position: "absolute",
                left: 1250,
                top: 96,
                width: 420,
              }}
            >
              <div style={{ ...badgeAppear }}>
                <Panel tone="emerald" glow padding={22}>
                  <MonoLabel tone="emerald" size={14}>
                    Extra test-time compute
                  </MonoLabel>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 92,
                      fontWeight: 800,
                      lineHeight: 1,
                      letterSpacing: "-0.04em",
                      color: TOKENS.colors.accentEmerald,
                      textShadow: "0 0 28px rgba(52, 211, 153, 0.35)",
                      marginTop: 4,
                    }}
                  >
                    &gt;4×
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 18,
                      lineHeight: 1.3,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    more efficient than plain Best-of-N
                  </div>
                </Panel>
              </div>
            </div>
          </div>

          {/* Matched-compute comparison (on "fourteen") */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: 356,
              width: 1500,
              ...matchedAppear,
            }}
          >
            <Panel tone="cyan" padding={22}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <MonoLabel tone="cyan" size={15}>
                  Matched compute budget
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  same total FLOPs
                </span>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 54px 1fr",
                  alignItems: "center",
                  gap: 16,
                  marginTop: 14,
                }}
              >
                <Panel tone="emerald" padding={18} style={{ height: 226 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Pill tone="emerald" size="sm">
                      ✓ Wins at match
                    </Pill>
                    <MonoLabel tone="emerald" size={13}>
                      smaller model
                    </MonoLabel>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 26,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    Smaller model + room to think
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 6 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 68,
                        fontWeight: 800,
                        lineHeight: 1,
                        letterSpacing: "-0.04em",
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      1×
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.sans,
                        fontSize: 20,
                        fontWeight: 600,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      parameters
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    long chain of thought at inference time
                  </div>
                </Panel>

                <div
                  style={{
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  vs
                </div>

                <Panel tone="amber" padding={18} style={{ height: 226 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <MonoLabel tone="amber" size={13}>
                      one forward pass
                    </MonoLabel>
                    <MonoLabel tone="amber" size={13}>
                      larger model
                    </MonoLabel>
                  </div>
                  <div
                    style={{
                      marginTop: 10,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 26,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    One 14× larger model
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginTop: 6 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 68,
                        fontWeight: 800,
                        lineHeight: 1,
                        letterSpacing: "-0.04em",
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      14×
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.sans,
                        fontSize: 20,
                        fontWeight: 600,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      parameters
                    </span>
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    no extra reasoning tokens
                  </div>
                </Panel>
              </div>

              {/* Equal-budget gauge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  marginTop: 16,
                }}
              >
                <MonoLabel tone="emerald" size={14}>
                  smaller + longer
                </MonoLabel>
                <div
                  style={{
                    flex: 1,
                    height: 16,
                    borderRadius: 999,
                    overflow: "hidden",
                    display: "flex",
                    border: `1px solid ${TOKENS.colors.border}`,
                  }}
                >
                  <div style={{ flex: 1, backgroundColor: "rgba(52, 211, 153, 0.75)" }} />
                  <div style={{ flex: 1, backgroundColor: "rgba(245, 158, 11, 0.75)" }} />
                </div>
                <MonoLabel tone="amber" size={14}>
                  14× bigger
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.surfaceElevated,
                    border: `1px solid ${TOKENS.colors.borderStrong}`,
                  }}
                >
                  matched compute
                </span>
              </div>
            </Panel>
          </div>

          {/* Bottom bottleneck strip (on "bottleneck") */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: 738,
              width: 1500,
              ...bottleneckAppear,
            }}
          >
            <Panel tone="neutral" padding={18} style={{ height: 128 }}>
              <div
                style={{
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <MonoLabel tone="amber" size={13}>
                    Old bottleneck
                  </MonoLabel>
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 40,
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    parameters
                    <span
                      style={{
                        position: "absolute",
                        left: -6,
                        right: -6,
                        top: "52%",
                        height: 4,
                        borderRadius: 2,
                        backgroundColor: TOKENS.colors.accentRose,
                        transform: `scaleX(${strikeProgress})`,
                        transformOrigin: "left center",
                      }}
                    />
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 46,
                    fontWeight: 800,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  →
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <MonoLabel tone="emerald" size={13}>
                    New bottleneck
                  </MonoLabel>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 40,
                      fontWeight: 700,
                      lineHeight: 1.1,
                      color: TOKENS.colors.accentEmerald,
                      textShadow: `0 0 ${24 * newBottleneckGlow}px rgba(52, 211, 153, 0.45)`,
                    }}
                  >
                    how long it reasons
                  </span>
                </div>
                <div style={{ marginLeft: "auto", ...noteAppear }}>
                  <HandNote tone="amber" size={44}>
                    the bottleneck moved
                  </HandNote>
                </div>
              </div>
            </Panel>
          </div>
        </BeatCanvas>
      </SceneBeat>
    </Stage>
  );
};
