import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { EquationSteps, texTone } from "../../ui/math";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const DPO_LOSS_TEX =
  String.raw`\mathcal{L}_{\mathrm{DPO}}(\pi_\theta;\pi_{\mathrm{ref}}) = -\,\mathbb{E}_{(x,\,y_w,\,y_l)}\!\left[\log \sigma\!\left(` +
  texTone(
    "emerald",
    String.raw`\beta \log \frac{\pi_\theta(y_w \mid x)}{\pi_{\mathrm{ref}}(y_w \mid x)}`
  ) +
  String.raw` - ` +
  texTone(
    "rose",
    String.raw`\beta \log \frac{\pi_\theta(y_l \mid x)}{\pi_{\mathrm{ref}}(y_l \mid x)}`
  ) +
  String.raw`\right)\right]`;

const CLASSIC_NODES: Array<{
  tag: string;
  title: string;
  sub: string;
  tone: SemanticTone;
}> = [
  { tag: "DATA", title: "Preference pairs", sub: "(prompt, winner, loser)", tone: "neutral" },
  { tag: "STAGE 1", title: "Reward Model", sub: "learns to score answers", tone: "amber" },
  { tag: "STAGE 2", title: "PPO RL loop", sub: "optimize against the critic", tone: "amber" },
  { tag: "OUTPUT", title: "Policy", sub: "updated language model", tone: "cyan" },
];

const NODE_TOP = [44, 166, 288, 410];

export const DpoBeyondChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip1 = clips[0];
  const clip2 = clips[1];

  const beat1 = clipRange(clip1, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(clip2, chapter.startFrame, 1143, chapter.durationInFrames);

  // ---------- Paragraph 10 cues ----------
  const rewardNodeCue = cueFrame(clip1, "reward", 128, chapter.startFrame, 0);
  const rlLoopCue = cueFrame(clip1, "reinforcement", 178, chapter.startFrame, 0);
  const finickyCue = cueFrame(clip1, "finicky", 268, chapter.startFrame);
  const stanfordCue = cueFrame(clip1, "Stanford", 353, chapter.startFrame);
  const middlemanCue = cueFrame(clip1, "middleman", 514, chapter.startFrame);
  const optimizationCue = cueFrame(clip1, "optimization", 591, chapter.startFrame);
  const disappearsCue = cueFrame(clip1, "disappears", 746, chapter.startFrame);
  const preferredCue = cueFrame(clip1, "preferred", 934, chapter.startFrame);
  const rejectedCue = cueFrame(clip1, "rejected", 951, chapter.startFrame);
  const sameCue = cueFrame(clip1, "Same", 1052, chapter.startFrame);

  // ---------- Paragraph 11 cues ----------
  const principlesCue = cueFrame(clip2, "principles", 185, chapter.startFrame);
  const critiqueCue = cueFrame(clip2, "critique", 220, chapter.startFrame);
  const rankCue = cueFrame(clip2, "rank", 236, chapter.startFrame);
  const rlaifCue = cueFrame(clip2, "feedback", 338, chapter.startFrame, 0);
  const mathCue = cueFrame(clip2, "math", 377, chapter.startFrame);
  const correctCue = cueFrame(clip2, "correct", 501, chapter.startFrame);
  const reasoningCue = cueFrame(clip2, "reasoning", 640, chapter.startFrame);
  const awayCue = cueFrame(clip2, "away", 750, chapter.startFrame);
  const rightCue = cueFrame(clip2, "right", 846, chapter.startFrame);
  const preferencesCue = cueFrame(clip2, "Preferences", 871, chapter.startFrame);
  const helpfulCue = cueFrame(clip2, "helpful", 900, chapter.startFrame);
  const harmlessCue = cueFrame(clip2, "harmless", 914, chapter.startFrame);
  const easyCue = cueFrame(clip2, "easy", 933, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end, {
    fadeInFrames: 0,
    fadeOutFrames: 10,
  });
  const window2 = sceneWindow(frame, beat2.start, beat2.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  const rise = (start: number, distance = 18) => {
    const p = springAt(frame, fps, start);
    return {
      opacity: Math.min(1, p),
      transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px)`,
    };
  };
  const pop = (start: number) => {
    const p = springAt(frame, fps, start, { damping: 14, stiffness: 200, mass: 0.7 });
    return {
      display: "inline-block",
      opacity: Math.min(1, p),
      transform: `scale(${interpolate(p, [0, 1], [0.78, 1])})`,
    };
  };

  // ---------- Beat 1 state ----------
  const pMiddle = springAt(frame, fps, middlemanCue, { damping: 17, stiffness: 125, mass: 0.9 });
  const slashP = progressBetween(frame, middlemanCue, middlemanCue + 16);
  const pOpt = springAt(frame, fps, optimizationCue, { damping: 16, stiffness: 155, mass: 0.85 });
  const pSummary = springAt(frame, fps, sameCue, { damping: 16, stiffness: 155, mass: 0.85 });
  const pCitation = springAt(frame, fps, stanfordCue, { damping: 16, stiffness: 160, mass: 0.85 });

  // ---------- Beat 2 state ----------
  const pPrinciples = springAt(frame, fps, principlesCue, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });
  const pRank = springAt(frame, fps, rankCue, { damping: 14, stiffness: 190, mass: 0.75 });
  const pMath = springAt(frame, fps, mathCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const pBanner = springAt(frame, fps, rightCue, { damping: 16, stiffness: 155, mass: 0.85 });
  const pPrefSide = springAt(frame, fps, preferencesCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const pCaveat = springAt(frame, fps, awayCue, {
    damping: 16,
    stiffness: 160,
    mass: 0.85,
  });

  const principlesClamped = Math.min(1, Math.max(0, pPrinciples));
  const mathClamped = Math.min(1, Math.max(0, pMath));
  const laneShift = interpolate(mathClamped, [0, 1], [
    interpolate(principlesClamped, [0, 1], [544, 272]),
    0,
  ]);
  const reasoningPulse = frame >= reasoningCue ? 1 + 0.03 * Math.sin((frame - reasoningCue) * 0.2) : 1;
  const aliveDot = 0.45 + 0.55 * Math.abs(Math.sin(frame * 0.075));

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      {/* ---------- Beat 1 SFX ---------- */}
      <Sfx name="click-subtle" from={finickyCue} volume={0.18} durationInFrames={24} />
      <Sfx name="swish" from={middlemanCue} volume={0.26} durationInFrames={24} />
      <Sfx name="pop-in" from={optimizationCue} volume={0.28} />
      <Sfx name="slide" from={disappearsCue} volume={0.2} durationInFrames={26} />
      <Sfx name="click-subtle" from={rejectedCue} volume={0.2} durationInFrames={28} />
      <Sfx name="chime-positive" from={sameCue} volume={0.24} durationInFrames={36} />
      {/* ---------- Beat 2 SFX ---------- */}
      <Sfx name="slide" from={principlesCue} volume={0.22} durationInFrames={28} />
      <Sfx name="slide" from={mathCue} volume={0.22} durationInFrames={28} />
      <Sfx name="success-ding" from={correctCue} volume={0.28} durationInFrames={30} />
      <Sfx name="data-blip" from={reasoningCue} volume={0.24} />
      <Sfx name="pop-in" from={awayCue} volume={0.22} />
      <Sfx name="chime-positive" from={rightCue} volume={0.24} durationInFrames={36} />

      {/* ===================== BEAT 1 — DPO: skip the middleman ===================== */}
      <SceneBeat window={window1}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Citation top-right (enters when Stanford / 2023 is spoken) */}
          {frame >= stanfordCue ? (
            <div
              style={{
                position: "absolute",
                left: 1200,
                top: 52,
                width: 520,
                textAlign: "right",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.04em",
                color: TOKENS.colors.textSecondary,
                opacity: Math.min(1, pCitation),
                transform: `translateY(${interpolate(pCitation, [0, 1], [10, 0])}px)`,
              }}
            >
              Stanford · Rafailov et al., 2023
            </div>
          ) : null}

          {/* Classic RLHF stack */}
          <div
            style={{
              position: "absolute",
              left: 600,
              top: 150,
              width: 560,
              height: 500,
              transform: `translateX(${interpolate(pMiddle, [0, 1], [0, -524])}px)`,
            }}
          >
            {/* Header */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: 560,
                height: 30,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                CLASSIC RLHF
              </span>
              {frame >= finickyCue ? (
                <span style={pop(finickyCue)}>
                  <Pill tone="rose" size="sm" style={{ fontSize: 14 }}>
                    2 stages · finicky
                  </Pill>
                </span>
              ) : null}
            </div>

            {/* Nodes */}
            {CLASSIC_NODES.map((node, i) => {
              const t = TONE_STYLES[node.tone];
              const isHighlighted =
                (i === 1 && frame >= rewardNodeCue && frame < middlemanCue) ||
                (i === 2 && frame >= rlLoopCue && frame < middlemanCue);
              return (
                <div
                  key={node.title}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: NODE_TOP[i],
                    width: 560,
                    height: 88,
                    boxSizing: "border-box",
                    borderRadius: 18,
                    padding: "12px 20px",
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${
                      isHighlighted
                        ? t.main
                        : node.tone === "neutral"
                          ? TOKENS.colors.border
                          : t.border
                    }`,
                    boxShadow: isHighlighted
                      ? `0 0 28px ${t.glow}, 0 12px 26px rgba(0,0,0,0.3)`
                      : "0 12px 26px rgba(0,0,0,0.28)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: node.tone === "neutral" ? TOKENS.colors.textSecondary : t.main,
                      }}
                    >
                      {node.tag}
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 25,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {node.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: 15,
                      lineHeight: 1.25,
                      color: TOKENS.colors.textSecondary,
                      textAlign: "right",
                      maxWidth: 190,
                    }}
                  >
                    {node.sub}
                  </span>
                </div>
              );
            })}

            {/* Arrows + slash overlay */}
            <svg
              width={560}
              height={500}
              viewBox="0 0 560 500"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
            >
              <SvgLink x1={280} y1={134} x2={280} y2={162} tone="amber" arrow progress={1} />
              <SvgLink x1={280} y1={256} x2={280} y2={284} tone="amber" arrow progress={1} />
              <SvgLink x1={280} y1={378} x2={280} y2={406} tone="cyan" arrow progress={1} />
              {frame >= middlemanCue ? (
                <SvgPathDraw
                  d="M 14 156 L 546 390"
                  progress={slashP}
                  tone="rose"
                  strokeWidth={7}
                  opacity={0.95}
                />
              ) : null}
            </svg>
          </div>

          {/* DPO column */}
          {frame >= optimizationCue ? (
            <div
              style={{
                position: "absolute",
                left: 700,
                top: 118,
                width: 1000,
                opacity: Math.min(1, pOpt),
                transform: `translateY(${interpolate(pOpt, [0, 1], [26, 0])}px)`,
              }}
            >
              {/* Header */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  DPO · DIRECT PREFERENCE OPTIMIZATION
                </span>
                <Pill tone="emerald" size="sm" style={{ fontSize: 14 }}>
                  1 stage
                </Pill>
              </div>

              {/* Compact flow */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 16 }}>
                <div
                  style={{
                    width: 360,
                    height: 96,
                    boxSizing: "border-box",
                    borderRadius: 18,
                    padding: "12px 16px",
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    PREFERENCE PAIR · (x, y<sub>w</sub>, y<sub>l</sub>)
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 21,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    prompt + chosen + rejected
                  </span>
                </div>
                <span style={{ width: 28, textAlign: "center", fontSize: 26, color: TOKENS.colors.accentEmerald }}>
                  →
                </span>
                <div
                  style={{
                    width: 250,
                    height: 96,
                    boxSizing: "border-box",
                    borderRadius: 18,
                    padding: "12px 16px",
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accent,
                    }}
                  >
                    POLICY
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    π<sub style={{ fontSize: 15 }}>θ</sub> alone
                  </span>
                </div>
                <span style={{ width: 28, textAlign: "center", fontSize: 26, color: TOKENS.colors.accentEmerald }}>
                  →
                </span>
                <div
                  style={{
                    width: 250,
                    height: 96,
                    boxSizing: "border-box",
                    borderRadius: 18,
                    padding: "12px 16px",
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 2,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    OBJECTIVE
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    one loss
                  </span>
                </div>
              </div>

              {/* DPO loss equation (enters on "disappears" with comfortable size=24 fit) */}
              {frame >= disappearsCue ? (
                <div
                  style={{
                    marginTop: 20,
                    width: 1000,
                    boxSizing: "border-box",
                    padding: "18px 18px",
                    borderRadius: 20,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    boxShadow:
                      frame >= rejectedCue
                        ? `0 0 ${24 + Math.max(0, 1 - (frame - rejectedCue) / 30) * 22}px ${TONE_STYLES.emerald.glow}`
                        : `0 0 22px ${TONE_STYLES.emerald.glow}`,
                    display: "flex",
                    justifyContent: "center",
                    ...rise(disappearsCue, 18),
                  }}
                >
                  <EquationSteps
                    size={24}
                    gap={10}
                    align="center"
                    steps={[
                      {
                        tex: DPO_LOSS_TEX,
                        startFrame: disappearsCue,
                      },
                    ]}
                  />
                </div>
              ) : null}

              {/* y_w / y_l term callouts */}
              {frame >= preferredCue ? (
                <div
                  style={{
                    marginTop: 14,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  <span style={pop(preferredCue)}>
                    <Pill tone="emerald" size="md" style={{ fontSize: 16 }}>
                      y<sub>w</sub> · preferred → log-ratio up
                    </Pill>
                  </span>
                  {frame >= rejectedCue ? (
                    <span style={pop(rejectedCue)}>
                      <Pill tone="rose" size="md" style={{ fontSize: 16 }}>
                        y<sub>l</sub> · rejected → log-ratio down
                      </Pill>
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Bottom summary bar */}
          {frame >= sameCue ? (
            <div
              style={{
                position: "absolute",
                left: 150,
                top: 762,
                width: 1460,
                height: 96,
                opacity: Math.min(1, pSummary),
                transform: `translateY(${interpolate(pSummary, [0, 1], [20, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 1460,
                  height: 96,
                  boxSizing: "border-box",
                  borderRadius: 22,
                  padding: "0 30px",
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.28)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 34,
                }}
              >
                {[
                  { label: "same preference data", start: sameCue },
                  { label: "no reward model", start: sameCue + 7 },
                  { label: "no rollouts", start: sameCue + 14 },
                ].map((item) =>
                  frame >= item.start ? (
                    <span
                      key={item.label}
                      style={{
                        ...pop(item.start),
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 12,
                      }}
                    >
                      <span
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: TOKENS.colors.accentEmerald,
                        }}
                      >
                        ✓
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 26,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {item.label}
                      </span>
                    </span>
                  ) : null
                )}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== BEAT 2 — The reward-signal map ===================== */}
      <SceneBeat window={window2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Lanes row */}
          <div
            style={{
              position: "absolute",
              left: 76,
              top: 130,
              width: 1608,
              height: 500,
              display: "flex",
              gap: 24,
              transform: `translateX(${laneShift}px)`,
            }}
          >
            {/* ---------- Lane 1: Human preferences ---------- */}
            <div style={{ width: 520, height: 500, flexShrink: 0 }}>
              <Card
                tone="amber"
                padding={0}
                style={{
                  width: 520,
                  height: 500,
                  padding: "20px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    HUMAN PREFERENCES
                  </span>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: TOKENS.colors.accentWarm,
                      opacity: aliveDot,
                      boxShadow: `0 0 14px ${TOKENS.colors.accentWarmGlow}`,
                    }}
                  />
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: 1.14,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Humans compare pairs
                </div>
                <div style={{ position: "relative", flex: 1 }}>
                  {/* Answer A / B mini cards */}
                  {[
                    { label: "A", text: "friendly, thorough", left: 4, top: 8, rot: -2, win: true },
                    { label: "B", text: "terse, blunt", left: 246, top: 16, rot: 2, win: false },
                  ].map((card) => (
                    <div
                      key={card.label}
                      style={{
                        position: "absolute",
                        left: card.left,
                        top: card.top,
                        width: 218,
                        height: 98,
                        boxSizing: "border-box",
                        borderRadius: 16,
                        padding: "12px 14px",
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1.5px solid ${card.win ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                        transform: `rotate(${card.rot}deg)`,
                        display: "flex",
                        flexDirection: "column",
                        gap: 4,
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 800,
                            letterSpacing: "0.08em",
                            color: card.win ? TOKENS.colors.accent : TOKENS.colors.textSecondary,
                          }}
                        >
                          ANSWER {card.label}
                        </span>
                        {card.win ? (
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 14,
                              fontWeight: 800,
                              color: TOKENS.colors.accentEmerald,
                            }}
                          >
                            ✓
                          </span>
                        ) : null}
                      </div>
                      <span style={{ fontSize: 18, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                        {card.text}
                      </span>
                    </div>
                  ))}
                  <svg
                    width={472}
                    height={290}
                    viewBox="0 0 472 290"
                    style={{ position: "absolute", left: 0, top: 0 }}
                  >
                    <SvgLink x1={236} y1={128} x2={236} y2={164} tone="amber" arrow progress={1} />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      left: 54,
                      top: 172,
                      width: 364,
                      height: 78,
                      boxSizing: "border-box",
                      borderRadius: 16,
                      padding: "12px 18px",
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "center",
                      gap: 2,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      PREFERENCE DATA
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 23,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Reward model / DPO
                    </span>
                  </div>
                </div>
                <div style={{ fontSize: 16, lineHeight: 1.35, color: TOKENS.colors.textSecondary, minHeight: 44 }}>
                  slow and costly, but captures rich human judgment.
                </div>
              </Card>
            </div>

            {/* ---------- Lane 2: AI feedback ---------- */}
            <div style={{ width: 520, height: 500, flexShrink: 0 }}>
              {frame >= principlesCue ? (
                <div
                  style={{
                    width: 520,
                    height: 500,
                    opacity: Math.min(1, pPrinciples),
                    transform: `translateY(${interpolate(pPrinciples, [0, 1], [28, 0])}px) scale(${interpolate(
                      pPrinciples,
                      [0, 1],
                      [0.93, 1]
                    )})`,
                    transformOrigin: "50% 60%",
                  }}
                >
                  <Card
                    tone="cyan"
                    padding={0}
                    style={{
                      width: 520,
                      height: 500,
                      padding: "20px 24px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: TOKENS.colors.accent,
                      }}
                    >
                      AI FEEDBACK · CONSTITUTIONAL AI
                    </span>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                        lineHeight: 1.14,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      A written constitution
                    </div>
                    <div style={{ position: "relative", flex: 1 }}>
                      {/* Principles scroll */}
                      <div
                        style={{
                          position: "absolute",
                          left: 0,
                          top: 6,
                          width: 472,
                          height: 112,
                          boxSizing: "border-box",
                          borderRadius: 16,
                          padding: "12px 18px",
                          backgroundColor: TOKENS.colors.surfaceMuted,
                          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                          display: "flex",
                          flexDirection: "column",
                          gap: 5,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 12,
                            fontWeight: 800,
                            letterSpacing: "0.08em",
                            color: TOKENS.colors.accent,
                          }}
                        >
                          PRINCIPLES · “helpful · honest · avoid harm”
                        </span>
                        {["Be helpful and clear", "Be honest about uncertainty", "Avoid harm and refuse unsafe asks"].map(
                          (line, idx) => (
                            <span
                              key={line}
                              style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 8,
                                fontSize: 16,
                                fontWeight: 600,
                                color: TOKENS.colors.textPrimary,
                                opacity: progressBetween(frame, principlesCue + 3 + idx * 4, principlesCue + 12 + idx * 4),
                              }}
                            >
                              <span style={{ color: TOKENS.colors.accent, fontFamily: TOKENS.fonts.mono }}>•</span>
                              {line}
                            </span>
                          )
                        )}
                      </div>
                      <svg
                        width={472}
                        height={290}
                        viewBox="0 0 472 290"
                        style={{ position: "absolute", left: 0, top: 0 }}
                      >
                        <SvgLink x1={236} y1={122} x2={236} y2={150} tone="cyan" arrow progress={1} />
                      </svg>
                      {/* Model critic node */}
                      {frame >= critiqueCue ? (
                        <div
                          style={{
                            position: "absolute",
                            left: 116,
                            top: 152,
                            width: 240,
                            height: 64,
                            ...pop(critiqueCue),
                          }}
                        >
                          <div
                            style={{
                              width: 240,
                              height: 64,
                              boxSizing: "border-box",
                              borderRadius: 14,
                              padding: "8px 14px",
                              backgroundColor: TONE_STYLES.cyan.bg,
                              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                              display: "flex",
                              flexDirection: "column",
                              justifyContent: "center",
                              gap: 2,
                            }}
                          >
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 11,
                                fontWeight: 800,
                                letterSpacing: "0.08em",
                                color: TOKENS.colors.accent,
                              }}
                            >
                              MODEL CRITIC
                            </span>
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.display,
                                fontSize: 20,
                                fontWeight: 700,
                                color: TOKENS.colors.textPrimary,
                              }}
                            >
                              critique + rank
                            </span>
                          </div>
                        </div>
                      ) : null}
                      {/* Own-answer ranking cards */}
                      {frame >= rankCue ? (
                        <>
                          <div
                            style={{
                              position: "absolute",
                              left: 18,
                              top: 230,
                              width: 214,
                              height: 58,
                              boxSizing: "border-box",
                              borderRadius: 14,
                              padding: "8px 12px",
                              backgroundColor: TOKENS.colors.surface,
                              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              opacity: Math.min(1, pRank),
                              transform: `translateY(${interpolate(pRank, [0, 1], [14, 0])}px)`,
                            }}
                          >
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 16,
                                fontWeight: 800,
                                color: TOKENS.colors.accentEmerald,
                              }}
                            >
                              #1
                            </span>
                            <span style={{ fontSize: 16, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                              own answer · ranked first
                            </span>
                          </div>
                          <div
                            style={{
                              position: "absolute",
                              left: 244,
                              top: 230,
                              width: 210,
                              height: 58,
                              boxSizing: "border-box",
                              borderRadius: 14,
                              padding: "8px 12px",
                              backgroundColor: TOKENS.colors.surface,
                              border: `1.5px solid ${TONE_STYLES.rose.border}`,
                              display: "flex",
                              alignItems: "center",
                              gap: 10,
                              opacity: Math.min(1, pRank),
                              transform: `translateY(${interpolate(pRank, [0, 1], [14, 0])}px)`,
                            }}
                          >
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 16,
                                fontWeight: 800,
                                color: TOKENS.colors.accentRose,
                              }}
                            >
                              #2
                            </span>
                            <span style={{ fontSize: 16, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                              own answer · ranked second
                            </span>
                          </div>
                        </>
                      ) : null}
                    </div>
                    <div
                      style={{
                        fontSize: 16,
                        lineHeight: 1.35,
                        color: frame >= rlaifCue ? TOKENS.colors.accent : TOKENS.colors.textSecondary,
                        fontWeight: frame >= rlaifCue ? 700 : 400,
                        minHeight: 44,
                      }}
                    >
                      RLAIF: AI feedback replaces human labelers.
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>

            {/* ---------- Lane 3: Verifiable rewards ---------- */}
            <div style={{ width: 520, height: 500, flexShrink: 0 }}>
              {frame >= mathCue ? (
                <div
                  style={{
                    width: 520,
                    height: 500,
                    opacity: Math.min(1, pMath),
                    transform: `translateY(${interpolate(pMath, [0, 1], [28, 0])}px) scale(${interpolate(
                      pMath,
                      [0, 1],
                      [0.93, 1]
                    )})`,
                    transformOrigin: "50% 60%",
                  }}
                >
                  <Card
                    tone="emerald"
                    padding={0}
                    style={{
                      width: 520,
                      height: 500,
                      padding: "20px 24px",
                      boxSizing: "border-box",
                      display: "flex",
                      flexDirection: "column",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      VERIFIABLE REWARDS
                    </span>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                        lineHeight: 1.14,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Check the final answer
                    </div>
                    <div style={{ position: "relative", flex: 1 }}>
                      {/* Answer card */}
                      <div
                        style={{
                          position: "absolute",
                          left: 34,
                          top: 8,
                          width: 404,
                          height: 118,
                          boxSizing: "border-box",
                          borderRadius: 18,
                          padding: "14px 20px",
                          backgroundColor: TOKENS.colors.surfaceMuted,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 14,
                        }}
                      >
                        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 12,
                              fontWeight: 800,
                              letterSpacing: "0.08em",
                              color: TOKENS.colors.accentEmerald,
                            }}
                          >
                            MATH · CODE · LOGIC
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 26,
                              fontWeight: 700,
                              color: TOKENS.colors.textSecondary,
                            }}
                          >
                            6 × 7 =
                          </span>
                        </div>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 62,
                            fontWeight: 800,
                            lineHeight: 1,
                            letterSpacing: "-0.03em",
                            color: TOKENS.colors.textPrimary,
                          }}
                        >
                          42
                        </span>
                      </div>
                      {/* Checker (stamps in on "correct") */}
                      {frame >= correctCue ? (
                        <div
                          style={{
                            position: "absolute",
                            left: 60,
                            top: 146,
                            width: 352,
                            height: 62,
                            boxSizing: "border-box",
                            borderRadius: 16,
                            padding: "0 18px",
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                            boxShadow: `0 0 22px ${TONE_STYLES.emerald.glow}`,
                            ...pop(correctCue),
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                          }}
                        >
                          <span
                            style={{
                              width: 32,
                              height: 32,
                              borderRadius: "50%",
                              backgroundColor: TOKENS.colors.accentEmerald,
                              color: TOKENS.colors.background,
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 19,
                              fontWeight: 800,
                            }}
                          >
                            ✓
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 21,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                            }}
                          >
                            check final answer → correct
                          </span>
                        </div>
                      ) : null}
                      {/* Reasoning-models tag */}
                      {frame >= reasoningCue ? (
                        <div
                          style={{
                            position: "absolute",
                            left: 14,
                            top: 228,
                            width: 444,
                            display: "flex",
                            justifyContent: "center",
                            ...pop(reasoningCue),
                          }}
                        >
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              padding: "9px 18px",
                              borderRadius: 999,
                              backgroundColor: TOKENS.colors.surface,
                              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                              boxShadow: `0 0 ${14 + reasoningPulse * 6}px ${TONE_STYLES.emerald.glow}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 15,
                              fontWeight: 800,
                              color: TOKENS.colors.accentEmerald,
                              whiteSpace: "nowrap",
                              transform: `scale(${reasoningPulse})`,
                            }}
                          >
                            math · code · logic → reasoning models
                          </span>
                        </div>
                      ) : null}
                    </div>
                    <div style={{ fontSize: 16, lineHeight: 1.35, color: TOKENS.colors.textSecondary, minHeight: 44 }}>
                      RLVR: exact checks give a clean, unhackable signal.
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>
          </div>

          {/* Bottom synthesis banner (opens on "right", reveals Preferences side on "Preferences") */}
          {frame >= rightCue ? (
            <div
              style={{
                position: "absolute",
                left: 76,
                top: 676,
                width: 1608,
                height: 132,
                opacity: Math.min(1, pBanner),
                transform: `translateY(${interpolate(pBanner, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card
                tone="neutral"
                padding={0}
                style={{
                  width: 1608,
                  height: 132,
                  padding: "0 28px",
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                {/* Left: preferences → behavior */}
                <div
                  style={{
                    flex: 1,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    opacity: frame >= preferencesCue ? Math.min(1, pPrefSide) : 0,
                    transform: `translateY(${interpolate(pPrefSide, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <Pill tone="amber" size="sm" style={{ fontSize: 15 }}>
                      Preferences
                    </Pill>
                    <span style={{ fontSize: 22, color: TOKENS.colors.textMuted }}>→</span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 26,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      how it behaves
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {[
                      { label: "helpful", start: helpfulCue },
                      { label: "harmless", start: harmlessCue },
                      { label: "easy to talk to", start: easyCue },
                    ].map((chip) =>
                      frame >= chip.start ? (
                        <span
                          key={chip.label}
                          style={{
                            ...pop(chip.start),
                            padding: "5px 12px",
                            borderRadius: 999,
                            backgroundColor: TONE_STYLES.amber.bg,
                            border: `1px solid ${TONE_STYLES.amber.border}`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 700,
                            color: TOKENS.colors.accentWarm,
                          }}
                        >
                          {chip.label}
                        </span>
                      ) : null
                    )}
                  </div>
                </div>

                <div style={{ width: 1.5, height: 84, backgroundColor: TOKENS.colors.border }} />

                {/* Right: verifiable rewards → correctness */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <Pill tone="emerald" size="sm" style={{ fontSize: 15 }}>
                      Verifiable rewards
                    </Pill>
                    <span style={{ fontSize: 22, color: TOKENS.colors.textMuted }}>→</span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 26,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      what it gets right
                    </span>
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    exact checks for math, code, and logic
                  </span>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Caveat note (enters right when "It never went away." is spoken) */}
          {frame >= awayCue ? (
            <div
              style={{
                position: "absolute",
                left: 76,
                top: 838,
                width: 1608,
                display: "flex",
                justifyContent: "center",
                opacity: Math.min(1, pCaveat),
                transform: `translateY(${interpolate(pCaveat, [0, 1], [10, 0])}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-1.5deg)",
                }}
              >
                It never went away.
              </span>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
