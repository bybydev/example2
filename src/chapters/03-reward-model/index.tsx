import React from "react";
import { ArrowRight, Check, X } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import { EquationSteps, texTone } from "../../ui/math";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const ANSWERS = [
  {
    label: "A",
    text: "“Totally get it — let's fix this together.”",
  },
  {
    label: "B",
    text: "“Sorry! Try a power cycle and check the cables.”",
  },
  {
    label: "C",
    text: "“1. Power cycle. 2. Check cables. 3. Contact support.”",
  },
  {
    label: "D",
    text: "“Restart your router.”",
  },
];

const FAN_POS = [
  { x: 70, y: 250, rot: -2.4 },
  { x: 490, y: 202, rot: 1.5 },
  { x: 910, y: 262, rot: -1.4 },
  { x: 1330, y: 212, rot: 2.4 },
];

const BT_TEX = String.raw`P(y_w \succ y_l \mid x) = \sigma\!\left(r_\phi(x, y_w) - r_\phi(x, y_l)\right)`;
const LOSS_TEX =
  String.raw`\mathcal{L}(\phi) = -\,\mathbb{E}_{(x,\,y_w,\,y_l)}\!\left[\log ` +
  texTone("amber", String.raw`\sigma`) +
  String.raw`\!\left(r_\phi(x, y_w) - r_\phi(x, y_l)\right)\right]`;

const CURSOR_PATH = "M5 3 L5 28 L12 21 L17 31 L21 29 L16 19 L26 19 Z";

export const RewardModelChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip1 = clips[0];
  const clip2 = clips[1];

  const beat1 = clipRange(clip1, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(clip2, chapter.startFrame, 1017, chapter.durationInFrames);

  // ---------- Paragraph 4 cues ----------
  const differentCue = cueFrame(clip1, "different", 178, chapter.startFrame);
  const labelerCue = cueFrame(clip1, "labeler", 233, chapter.startFrame, 0);
  const aiCue = cueFrame(clip1, "AI", 274, chapter.startFrame);
  const rankedCue = cueFrame(clip1, "ranked", 464, chapter.startFrame);
  const pairwiseCue = cueFrame(clip1, "pairwise", 599, chapter.startFrame);
  const datasetCue = cueFrame(clip1, "dataset", 716, chapter.startFrame);
  const winnersCue = cueFrame(clip1, "winners", 732, chapter.startFrame);
  const losersCue = cueFrame(clip1, "losers", 748, chapter.startFrame);
  const neverCue = cueFrame(clip1, "never", 804, chapter.startFrame);
  const numericCue = cueFrame(clip1, "numeric", 848, chapter.startFrame);
  const explainCue = cueFrame(clip1, "explain", 876, chapter.startFrame);
  const theyCue = cueFrame(clip1, "They", 941, chapter.startFrame, 0);
  const pointedCue = cueFrame(clip1, "pointed", 959, chapter.startFrame);

  // ---------- Paragraph 5 cues ----------
  const teacherCue = cueFrame(clip2, "teacher", 68, chapter.startFrame);
  const readsCue = cueFrame(clip2, "reads", 232, chapter.startFrame);
  const numberCue = cueFrame(clip2, "number", 309, chapter.startFrame);
  const classicCue = cueFrame(clip2, "classic", 385, chapter.startFrame);
  const chanceCue = cueFrame(clip2, "chance", 543, chapter.startFrame);
  const differenceCue = cueFrame(clip2, "difference", 596, chapter.startFrame);
  const gapCue = cueFrame(clip2, "gap", 746, chapter.startFrame);
  const probabilityCue = cueFrame(clip2, "probability", 792, chapter.startFrame);
  const compressedCue = cueFrame(clip2, "compressed", 862, chapter.startFrame);
  const tasteCue = cueFrame(clip2, "taste", 896, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end + 2, {
    fadeInFrames: 0,
    fadeOutFrames: 10,
  });
  const window2 = sceneWindow(frame, beat2.start - 4, beat2.end, {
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
      transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})`,
    };
  };

  // ---------- Beat 1 state ----------
  const pLabeler = springAt(frame, fps, labelerCue, { damping: 16, stiffness: 170, mass: 0.8 });
  const pRank = springAt(frame, fps, rankedCue, { damping: 17, stiffness: 150, mass: 0.85 });
  const pPair = springAt(frame, fps, rankedCue, { damping: 16, stiffness: 165, mass: 0.85 });
  const pPairwise = springAt(frame, fps, pairwiseCue, { damping: 15, stiffness: 180, mass: 0.8 });
  const pWin = springAt(frame, fps, winnersCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const pLose = springAt(frame, fps, losersCue, { damping: 16, stiffness: 160, mass: 0.85 });
  const pDataset = springAt(frame, fps, datasetCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const pNever = springAt(frame, fps, neverCue, { damping: 16, stiffness: 165, mass: 0.85 });
  const pThey = springAt(frame, fps, theyCue, { damping: 16, stiffness: 170, mass: 0.8 });
  const stackFade = Math.max(0, 1 - pDataset * 1.8);
  const pairFade = Math.max(0, 1 - pDataset * 1.8);

  const clickX = 760;
  const clickY = 300;
  const clickStart = theyCue - 12;
  const cursorP = progressBetween(frame, clickStart, pointedCue);
  const cursorX = interpolate(cursorP, [0, 1], [1030, clickX]);
  const cursorY = interpolate(cursorP, [0, 1], [560, clickY]) - Math.sin(cursorP * Math.PI) * 28;
  const cursorOpacity = Math.min(
    interpolate(frame, [clickStart, clickStart + 5], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
    interpolate(frame, [pointedCue + 24, pointedCue + 36], [1, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const cursorBounce =
    frame >= pointedCue
      ? interpolate(frame - pointedCue, [0, 4, 10, 16], [1, 0.86, 1.06, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;
  const ripple = interpolate(frame, [pointedCue, pointedCue + 26], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ---------- Beat 2 state ----------
  const dialP = springAt(frame, fps, numberCue, { damping: 15, stiffness: 140, mass: 0.9 });
  const pNumber = springAt(frame, fps, numberCue, { damping: 14, stiffness: 170, mass: 0.8 });
  const pClassic = springAt(frame, fps, classicCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const classicFade = progressBetween(frame, differenceCue, differenceCue + 12);
  const pChance = springAt(frame, fps, chanceCue, { damping: 16, stiffness: 140, mass: 0.9 });
  const pDiff = springAt(frame, fps, differenceCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const pGapShift = springAt(frame, fps, gapCue, { damping: 17, stiffness: 130, mass: 0.9 });
  const pCaption = springAt(frame, fps, compressedCue, { damping: 16, stiffness: 150, mass: 0.85 });

  // Dial geometry
  const dialCx = 107;
  const dialCy = 108;
  const dialR = 72;
  const needleDeg = interpolate(dialP, [0, 1], [162, 28]);
  const needleRad = (needleDeg * Math.PI) / 180;
  const needleX = dialCx + (dialR - 20) * Math.cos(needleRad);
  const needleY = dialCy - (dialR - 20) * Math.sin(needleRad);
  const dialTicks = [180, 150, 120, 90, 60, 30, 0].map((deg) => {
    const rad = (deg * Math.PI) / 180;
    return {
      x1: dialCx + (dialR - 8) * Math.cos(rad),
      y1: dialCy - (dialR - 8) * Math.sin(rad),
      x2: dialCx + (dialR - 17) * Math.cos(rad),
      y2: dialCy - (dialR - 17) * Math.sin(rad),
    };
  });

  // Bars geometry (container width 1500)
  const zeroX = 620;
  const winnerBarW = 2.7 * 150 * pDiff;
  const loserBarW = 0.6 * 150 * pDiff;
  const winnerEnd = zeroX + winnerBarW;
  const loserStart = zeroX - loserBarW;
  const chancePct = interpolate(pChance, [0, 1], [50, 84]);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      {/* ---------- Beat 1 SFX ---------- */}
      <Sfx name="slide" from={labelerCue} volume={0.22} durationInFrames={28} />
      <Sfx name="magnetic-snap" from={rankedCue} volume={0.3} />
      <Sfx name="data-blip" from={pairwiseCue} volume={0.22} />
      <Sfx name="pop-in" from={datasetCue} volume={0.26} />
      <Sfx name="mouse-click" from={pointedCue} volume={0.3} />
      {/* ---------- Beat 2 SFX ---------- */}
      <Sfx name="pop-in" from={teacherCue} volume={0.28} />
      <Sfx name="tick-digital" from={numberCue} volume={0.26} />
      <Sfx name="slide" from={gapCue} volume={0.22} durationInFrames={30} />
      <Sfx name="magnetic-snap" from={probabilityCue} volume={0.3} />
      <Sfx name="chime-positive" from={compressedCue} volume={0.24} durationInFrames={36} />

      {/* ===================== BEAT 1 — Ranking answers into winners & losers ===================== */}
      <SceneBeat window={window1}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Prompt card */}
          <div style={{ position: "absolute", left: 520, top: 42, width: 720, height: 88 }}>
            <Card
              tone="amber"
              padding={0}
              style={{
                width: 720,
                height: 88,
                padding: "14px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                ONE PROMPT
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 27,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  lineHeight: 1.15,
                }}
              >
                “Write a friendly reply to a frustrated customer.”
              </span>
            </Card>
          </div>

          {/* Answer cards: fanned → ranked stack */}
          {frame < datasetCue + 40 ? (
            <div style={{ position: "absolute", inset: 0, opacity: stackFade }}>
              {ANSWERS.map((answer, i) => {
                const fan = FAN_POS[i];
                const enter = springAt(frame, fps, 26 + i * 12, {
                  damping: 15,
                  stiffness: 170,
                  mass: 0.8,
                });
                const diffPulse =
                  frame >= differentCue
                    ? Math.sin(Math.min(Math.PI, Math.max(0, (frame - differentCue - i * 4) * 0.25))) * 0.04
                    : 0;
                const left = interpolate(pRank, [0, 1], [fan.x, 184]);
                const top = interpolate(pRank, [0, 1], [fan.y, 176 + i * 108]);
                const width = interpolate(pRank, [0, 1], [380, 620]);
                const height = interpolate(pRank, [0, 1], [132, 96]);
                const rot = interpolate(pRank, [0, 1], [fan.rot, 0]);
                const badgeP = springAt(frame, fps, rankedCue + i * 5, {
                  damping: 14,
                  stiffness: 200,
                  mass: 0.7,
                });
                return (
                  <div
                    key={answer.label}
                    style={{
                      position: "absolute",
                      left,
                      top,
                      width,
                      height,
                      boxSizing: "border-box",
                      borderRadius: 18,
                      padding: interpolate(pRank, [0, 1], [16, 13]) + "px 18px",
                      backgroundColor: TOKENS.colors.surface,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      opacity: Math.min(1, enter),
                      transform: `translateY(${interpolate(enter, [0, 1], [22, 0])}px) rotate(${rot}deg) scale(${1 + diffPulse})`,
                    }}
                  >
                    {pRank > 0.05 ? (
                      <span
                        style={{
                          width: 42,
                          height: 42,
                          flexShrink: 0,
                          borderRadius: 12,
                          backgroundColor: i === 0 ? TONE_STYLES.emerald.bg : TONE_STYLES.cyan.bg,
                          border: `1.5px solid ${
                            i === 0 ? TONE_STYLES.emerald.border : TONE_STYLES.cyan.border
                          }`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: i === 0 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main,
                          opacity: Math.min(1, badgeP),
                          transform: `scale(${interpolate(badgeP, [0, 1], [0.6, 1])})`,
                        }}
                      >
                        #{i + 1}
                      </span>
                    ) : null}
                    <div style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 0 }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 12,
                          fontWeight: 800,
                          letterSpacing: "0.1em",
                          color: TOKENS.colors.accent,
                        }}
                      >
                        ANSWER {answer.label}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.sans,
                          fontSize: 19,
                          lineHeight: 1.28,
                          fontWeight: 600,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {answer.text}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : null}

          {/* Human labeler chip — cleanly aligned with Prompt top row, zero overlap with cards below */}
          {frame >= labelerCue ? (
            <div
              style={{
                position: "absolute",
                left: 1290,
                top: 38,
                width: 350,
                opacity: Math.min(1, pLabeler),
                transform: `translateX(${interpolate(pLabeler, [0, 1], [40, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "12px 18px",
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  boxShadow: `0 0 24px ${TONE_STYLES.amber.glow}, 0 12px 26px rgba(0,0,0,0.28)`,
                }}
              >
                <svg width={28} height={28} viewBox="0 0 36 36" style={{ flexShrink: 0 }}>
                  <path
                    d={CURSOR_PATH}
                    fill="#FFFFFF"
                    stroke="#0F172A"
                    strokeWidth={2.4}
                    strokeLinejoin="round"
                  />
                </svg>
                <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    HUMAN LABELER
                  </span>
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary, lineHeight: 1.2 }}>
                    reads answers side by side
                  </span>
                  {frame >= aiCue ? (
                    <span
                      style={{
                        ...rise(aiCue, 6),
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                        marginTop: 2,
                      }}
                    >
                      …or later another AI
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {/* Pairwise pair counter */}
          {frame >= rankedCue && pDataset < 0.7 ? (
            <div
              style={{
                position: "absolute",
                left: 900,
                top: 176,
                width: 740,
                height: 300,
                opacity: Math.min(1, pPair) * pairFade,
                transform: `translateY(${interpolate(pPair, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card
                tone="amber"
                padding={0}
                style={{
                  width: 740,
                  height: 300,
                  padding: "24px 28px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  PAIRWISE COMPARISONS
                </span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 62,
                      fontWeight: 800,
                      lineHeight: 1,
                      color: TOKENS.colors.accentWarm,
                      letterSpacing: "-0.03em",
                    }}
                  >
                    4–9
                  </span>
                  <span style={{ fontSize: 22, color: TOKENS.colors.textSecondary }}>
                    responses per prompt
                  </span>
                </div>
                {frame >= pairwiseCue ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      marginTop: 2,
                      opacity: Math.min(1, pPairwise),
                      transform: `translateY(${interpolate(pPairwise, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <span style={{ fontSize: 26, color: TOKENS.colors.textMuted }}>→</span>
                    <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                      up to
                    </span>
                    <AnimatedNumber
                      from={6}
                      to={36}
                      progress={pPairwise}
                      tone="neutral"
                      size={54}
                      style={{ color: TOKENS.colors.textPrimary, letterSpacing: "-0.03em" }}
                    />
                    <span style={{ fontSize: 22, color: TOKENS.colors.textSecondary }}>
                      pairwise comparisons
                    </span>
                  </div>
                ) : null}
                <span
                  style={{
                    marginTop: "auto",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  C(9, 2) = 36 · InstructGPT labelers ranked 4–9 responses
                </span>
              </Card>
            </div>
          ) : null}

          {/* Winner lane */}
          {frame >= winnersCue ? (
            <div
              style={{
                position: "absolute",
                left: 150,
                top: 176,
                width: 700,
                height: 196,
                opacity: Math.min(1, pWin),
                transform: `translateY(${interpolate(pWin, [0, 1], [24, 0])}px) scale(${interpolate(
                  pWin,
                  [0, 1],
                  [0.94, 1]
                )})`,
                transformOrigin: "50% 50%",
              }}
            >
              <Card
                tone="emerald"
                glow={frame >= pointedCue}
                padding={0}
                style={{
                  width: 700,
                  height: 196,
                  padding: "16px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      #1
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      WINNER
                    </span>
                  </div>
                  {frame >= pointedCue ? (
                    <span style={pop(pointedCue)}>
                      <Pill tone="emerald" size="sm" style={{ fontSize: 16 }}>
                        ✓ this one
                      </Pill>
                    </span>
                  ) : null}
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  {ANSWERS[0].text}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto" }}>
                  <Check size={18} color={TONE_STYLES.emerald.main} strokeWidth={3} />
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    human preferred answer A
                  </span>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Loser lane */}
          {frame >= losersCue ? (
            <div
              style={{
                position: "absolute",
                left: 150,
                top: 390,
                width: 700,
                height: 158,
                opacity: Math.min(1, pLose),
                transform: `translateY(${interpolate(pLose, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card
                tone="rose"
                padding={0}
                style={{
                  width: 700,
                  height: 158,
                  padding: "16px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 10,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: TONE_STYLES.rose.main,
                    }}
                  >
                    #4
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TONE_STYLES.rose.main,
                    }}
                  >
                    LOSER
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 23,
                    fontWeight: 600,
                    lineHeight: 1.25,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  {ANSWERS[3].text}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <X size={17} color={TONE_STYLES.rose.main} strokeWidth={2.8} />
                  <span style={{ fontSize: 16, color: TOKENS.colors.textMuted }}>
                    rejected by the labeler
                  </span>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Preference dataset card */}
          {frame >= datasetCue ? (
            <div
              style={{
                position: "absolute",
                left: 900,
                top: 176,
                width: 740,
                height: 372,
                opacity: Math.min(1, pDataset),
                transform: `translateY(${interpolate(pDataset, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card
                tone="amber"
                padding={0}
                style={{
                  width: 740,
                  height: 372,
                  padding: "18px 26px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  PREFERENCE DATASET
                </span>
                <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <AnimatedNumber
                    to={33000}
                    progress={pDataset}
                    tone="amber"
                    size={50}
                    style={{ letterSpacing: "-0.03em" }}
                  />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 26,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    prompts
                  </span>
                  <span
                    style={{
                      marginLeft: "auto",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    winners · losers
                  </span>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 10,
                    marginTop: 4,
                  }}
                >
                  {Array.from({ length: 12 }).map((_, idx) => {
                    const cellStart = datasetCue + idx * 2 + 8;
                    const cp = springAt(frame, fps, cellStart, {
                      damping: 14,
                      stiffness: 200,
                      mass: 0.65,
                    });
                    return (
                      <div
                        key={idx}
                        style={{
                          height: 54,
                          borderRadius: 12,
                          backgroundColor: "rgba(255,255,255,0.04)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 6,
                          opacity: Math.min(1, cp),
                          transform: `scale(${interpolate(cp, [0, 1], [0.84, 1])})`,
                        }}
                      >
                        <span
                          style={{
                            width: 26,
                            height: 20,
                            borderRadius: 6,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `1px solid ${TONE_STYLES.emerald.border}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 11,
                            fontWeight: 800,
                            color: TONE_STYLES.emerald.main,
                          }}
                        >
                          ✓
                        </span>
                        <span
                          style={{
                            width: 26,
                            height: 20,
                            borderRadius: 6,
                            backgroundColor: TONE_STYLES.rose.bg,
                            border: `1px solid ${TONE_STYLES.rose.border}`,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 11,
                            fontWeight: 800,
                            color: TONE_STYLES.rose.main,
                          }}
                        >
                          ✕
                        </span>
                      </div>
                    );
                  })}
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  one pair per comparison · thousands of prompts
                </span>
              </Card>
            </div>
          ) : null}

          {/* "Never had to do" strip */}
          {frame >= neverCue ? (
            <div
              style={{
                position: "absolute",
                left: 150,
                top: 644,
                width: 1490,
                height: 92,
                opacity: Math.min(1, pNever),
                transform: `translateY(${interpolate(pNever, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 1490,
                  height: 92,
                  boxSizing: "border-box",
                  borderRadius: 20,
                  padding: "0 24px",
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentWarm,
                    width: 320,
                    flexShrink: 0,
                  }}
                >
                  NOTICE WHAT THE HUMAN NEVER DID
                </span>
                {frame >= numericCue ? (
                  <span
                    style={{
                      ...pop(numericCue),
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 18px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <X size={18} color={TOKENS.colors.accentRose} strokeWidth={2.8} />
                    <span style={{ textDecoration: "line-through", textDecorationColor: TOKENS.colors.accentRose }}>
                      assign a numeric score
                    </span>
                  </span>
                ) : null}
                {frame >= explainCue ? (
                  <span
                    style={{
                      ...pop(explainCue),
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 18px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <X size={18} color={TOKENS.colors.accentRose} strokeWidth={2.8} />
                    <span style={{ textDecoration: "line-through", textDecorationColor: TOKENS.colors.accentRose }}>
                      explain exactly why
                    </span>
                  </span>
                ) : null}
                {frame >= pointedCue ? (
                  <span
                    style={{
                      ...rise(pointedCue, 8),
                      marginLeft: "auto",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    they just pointed ✓
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Click ripple + cursor on winner */}
          {ripple > 0 && ripple < 1 ? (
            <div
              style={{
                position: "absolute",
                left: clickX - 34,
                top: clickY - 34,
                width: 68,
                height: 68,
                borderRadius: "50%",
                border: `2.5px solid ${TONE_STYLES.emerald.main}`,
                opacity: 1 - ripple,
                transform: `scale(${1 + ripple * 1.3})`,
                pointerEvents: "none",
              }}
            />
          ) : null}
          {cursorOpacity > 0.01 ? (
            <svg
              width={42}
              height={42}
              viewBox="0 0 36 36"
              style={{
                position: "absolute",
                left: cursorX,
                top: cursorY,
                opacity: cursorOpacity,
                transform: `scale(${cursorBounce})`,
                transformOrigin: "4px 4px",
                filter: "drop-shadow(0 4px 10px rgba(0,0,0,0.45))",
                pointerEvents: "none",
              }}
            >
              <path
                d={CURSOR_PATH}
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth={2.4}
                strokeLinejoin="round"
              />
            </svg>
          ) : null}

          {/* Caveat note */}
          {frame >= theyCue ? (
            <div
              style={{
                position: "absolute",
                left: 910,
                top: 564,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 40,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                opacity: Math.min(1, pThey),
                transform: `rotate(-1.5deg) translateY(${interpolate(
                  pThey,
                  [0, 1],
                  [10, 0]
                )}px)`,
                whiteSpace: "nowrap",
              }}
            >
              no numbers, no essays — just this one ✓
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== BEAT 2 — Reward model & Bradley–Terry loss ===================== */}
      <SceneBeat window={window2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Connector arrows */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0 }}
          >
            <SvgLink x1={446} y1={116} x2={542} y2={116} tone="amber" arrow progress={1} />
            <SvgLink x1={896} y1={116} x2={972} y2={116} tone="amber" arrow progress={1} />
          </svg>

          {/* Winner pair card */}
          <div style={{ position: "absolute", left: 20, top: 40, width: 420, height: 150 }}>
            <Card
              tone="cyan"
              padding={0}
              style={{
                width: 420,
                height: 150,
                padding: "16px 22px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accent,
                }}
              >
                WINNER PAIR · (x, y<sub>w</sub>)
              </span>
              <span style={{ fontSize: 16, lineHeight: 1.3, color: TOKENS.colors.textSecondary }}>
                “Write a friendly reply to a frustrated customer.”
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 21,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                “Totally get it — let's fix this together.”
              </span>
            </Card>
          </div>

          {/* Reward model node */}
          <div style={{ position: "absolute", left: 548, top: 40, width: 344, height: 150 }}>
            <Card
              tone="amber"
              glow={frame >= teacherCue}
              padding={0}
              style={{
                width: 344,
                height: 150,
                padding: "16px 22px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                REWARD MODEL
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                r<sub style={{ fontSize: 20 }}>φ</sub>(x, y)
              </span>
              <span
                style={{
                  fontSize: 16,
                  color: TOKENS.colors.textSecondary,
                  opacity: progressBetween(frame, readsCue - 30, readsCue),
                }}
              >
                reads prompt + response
              </span>
            </Card>
            {frame >= teacherCue ? (
              <div
                style={{
                  position: "absolute",
                  right: -14,
                  top: -16,
                  ...pop(teacherCue),
                }}
              >
                <Pill tone="amber" size="sm" style={{ fontSize: 15, boxShadow: `0 0 18px ${TONE_STYLES.amber.glow}` }}>
                  ★ TEACHER
                </Pill>
              </div>
            ) : null}
          </div>

          {/* Critic dial */}
          <div
            style={{
              position: "absolute",
              left: 976,
              top: 24,
              width: 214,
              height: 190,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <svg width={214} height={140} viewBox="0 0 214 140">
              <path
                d={`M ${dialCx - dialR} ${dialCy} A ${dialR} ${dialR} 0 0 1 ${dialCx + dialR} ${dialCy}`}
                fill="none"
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={10}
                strokeLinecap="round"
              />
              <path
                d={`M ${dialCx - dialR} ${dialCy} A ${dialR} ${dialR} 0 0 1 ${dialCx + dialR} ${dialCy}`}
                fill="none"
                stroke={TONE_STYLES.amber.main}
                strokeWidth={10}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - dialP}
              />
              {dialTicks.map((tick, idx) => (
                <line
                  key={idx}
                  x1={tick.x1}
                  y1={tick.y1}
                  x2={tick.x2}
                  y2={tick.y2}
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth={2}
                />
              ))}
              <line
                x1={dialCx}
                y1={dialCy}
                x2={needleX}
                y2={needleY}
                stroke={TONE_STYLES.amber.main}
                strokeWidth={4}
                strokeLinecap="round"
              />
              <circle cx={dialCx} cy={dialCy} r={8} fill={TONE_STYLES.amber.main} />
              <text
                x={dialCx - dialR}
                y={dialCy + 20}
                textAnchor="middle"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={12}
                fontWeight={700}
              >
                low
              </text>
              <text
                x={dialCx + dialR}
                y={dialCy + 20}
                textAnchor="middle"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={12}
                fontWeight={700}
              >
                high
              </text>
            </svg>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              CRITIC DIAL
            </span>
          </div>

          {/* Scalar readout */}
          <div style={{ position: "absolute", left: 1210, top: 40, width: 530, height: 150 }}>
            <Card
              tone="amber"
              padding={0}
              style={{
                width: 530,
                height: 150,
                padding: "14px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TONE_STYLES.amber.main,
                }}
              >
                PREDICTED REWARD · ONE NUMBER
              </span>
              {frame < numberCue ? (
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 58,
                    fontWeight: 800,
                    lineHeight: 1.1,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  r(x, y) = ?
                </span>
              ) : (
                <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
                  <span
                    style={{
                      opacity: Math.min(1, pNumber * 1.4),
                      transform: `scale(${interpolate(pNumber, [0, 1], [0.8, 1])})`,
                      transformOrigin: "left center",
                      display: "inline-block",
                    }}
                  >
                    <AnimatedNumber
                      from={0}
                      to={2.7}
                      progress={pNumber}
                      decimals={1}
                      prefix="+"
                      tone="amber"
                      size={80}
                    />
                  </span>
                  <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    the predicted reward
                  </span>
                </div>
              )}
            </Card>
          </div>

          {/* Classic Bradley–Terry concept card (tightly grouped below top row — zero 230px void) */}
          {frame >= classicCue && classicFade < 1 ? (
            <div
              style={{
                position: "absolute",
                left: 140,
                top: 286,
                width: 1480,
                height: 280,
                opacity: Math.min(1, pClassic) * (1 - classicFade),
                transform: `translateY(${interpolate(pClassic, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card
                tone="amber"
                padding={0}
                style={{
                  width: 1480,
                  height: 280,
                  padding: "22px 30px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  BRADLEY–TERRY · THE CLASSIC ASSUMPTION
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 26, flex: 1 }}>
                  <div
                    style={{
                      width: 360,
                      padding: "16px 20px",
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TOKENS.colors.accent,
                      }}
                    >
                      ANSWER A · TRULY BETTER
                    </div>
                    <div style={{ marginTop: 6, fontSize: 21, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                      higher reward r(x, y<sub>A</sub>)
                    </div>
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "baseline",
                        fontFamily: TOKENS.fonts.mono,
                      }}
                    >
                      <span style={{ fontSize: 17, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                        P(human picks A over B)
                      </span>
                      <span style={{ fontSize: 30, fontWeight: 800, color: TONE_STYLES.amber.main }}>
                        {Math.round(chancePct)}%
                      </span>
                    </div>
                    <div
                      style={{
                        height: 20,
                        borderRadius: 999,
                        backgroundColor: "rgba(255,255,255,0.07)",
                        border: `1px solid ${TOKENS.colors.border}`,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${chancePct}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES.amber.main,
                          boxShadow: `0 0 16px ${TOKENS.colors.accentWarmGlow}`,
                        }}
                      />
                    </div>
                    <span style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                      grows with the gap r(x, y<sub>A</sub>) − r(x, y<sub>B</sub>)
                    </span>
                  </div>
                  <div
                    style={{
                      width: 300,
                      padding: "16px 20px",
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.rose.main,
                      }}
                    >
                      ANSWER B · WORSE
                    </div>
                    <div style={{ marginTop: 6, fontSize: 21, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                      lower reward r(x, y<sub>B</sub>)
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ) : null}

          {/* Score bars — start tightly below top row, then glide smoothly down as equations enter */}
          {frame >= differenceCue ? (
            <div
              style={{
                position: "absolute",
                left: 130,
                top: 286,
                width: 1500,
                height: 300,
                opacity: Math.min(1, pDiff),
                transform: `translateY(${interpolate(pGapShift, [0, 1], [0, 166])}px)`,
              }}
            >
              {/* zero axis */}
              <div
                style={{
                  position: "absolute",
                  left: zeroX,
                  top: 6,
                  width: 2,
                  height: 196,
                  backgroundColor: "rgba(255,255,255,0.28)",
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: zeroX + 12,
                  top: 198,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                }}
              >
                0
              </span>
              {/* winner label + bar */}
              <span
                style={{
                  position: "absolute",
                  left: zeroX + 4,
                  top: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                WINNER · r(x, y<sub>w</sub>)
              </span>
              <div
                style={{
                  position: "absolute",
                  left: zeroX,
                  top: 40,
                  width: winnerBarW,
                  height: 54,
                  borderRadius: "0 14px 14px 0",
                  background: "linear-gradient(90deg, rgba(245,158,11,0.45), rgba(245,158,11,0.95))",
                  border: `1.5px solid ${TONE_STYLES.amber.main}`,
                  borderLeft: "none",
                  boxShadow: `0 0 26px ${TONE_STYLES.amber.glow}`,
                }}
              />
              {pDiff > 0.4 ? (
                <span
                  style={{
                    position: "absolute",
                    left: winnerEnd + 16,
                    top: 48,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 36,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    opacity: Math.min(1, firmOpacity(pDiff)),
                  }}
                >
                  +2.7
                </span>
              ) : null}
              {/* loser label + bar */}
              <span
                style={{
                  position: "absolute",
                  left: zeroX - 244,
                  top: 102,
                  width: 240,
                  textAlign: "right",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                LOSER · r(x, y<sub>l</sub>)
              </span>
              <div
                style={{
                  position: "absolute",
                  left: loserStart,
                  top: 132,
                  width: loserBarW,
                  height: 54,
                  borderRadius: "14px 0 0 14px",
                  background: "linear-gradient(90deg, rgba(251,113,133,0.95), rgba(251,113,133,0.4))",
                  border: `1.5px solid ${TONE_STYLES.rose.main}`,
                  borderRight: "none",
                  boxShadow: `0 0 22px ${TONE_STYLES.rose.glow}`,
                }}
              />
              {pDiff > 0.4 ? (
                <span
                  style={{
                    position: "absolute",
                    left: loserStart - 104,
                    top: 140,
                    width: 92,
                    textAlign: "right",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 36,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    opacity: Math.min(1, firmOpacity(pDiff)),
                  }}
                >
                  −0.6
                </span>
              ) : null}
              {/* delta bracket */}
              {frame >= differenceCue + 18 ? (
                <>
                  <svg
                    width={1500}
                    height={300}
                    viewBox="0 0 1500 300"
                    style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
                  >
                    <line
                      x1={loserStart}
                      y1={232}
                      x2={winnerEnd}
                      y2={232}
                      stroke={TOKENS.colors.textSecondary}
                      strokeWidth={2.4}
                    />
                    <line
                      x1={loserStart}
                      y1={222}
                      x2={loserStart}
                      y2={242}
                      stroke={TOKENS.colors.textSecondary}
                      strokeWidth={2.4}
                    />
                    <line
                      x1={winnerEnd}
                      y1={222}
                      x2={winnerEnd}
                      y2={242}
                      stroke={TOKENS.colors.textSecondary}
                      strokeWidth={2.4}
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      left: (loserStart + winnerEnd) / 2 - 74,
                      top: 208,
                      width: 148,
                      display: "flex",
                      justifyContent: "center",
                      opacity: progressBetween(frame, differenceCue + 18, differenceCue + 32),
                    }}
                  >
                    <Pill tone="amber" size="md" style={{ fontSize: 22, backgroundColor: TOKENS.colors.surface }}>
                      Δ = 3.3
                    </Pill>
                  </div>
                </>
              ) : null}
            </div>
          ) : null}

          {/* Equations */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 214,
              width: 1760,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <EquationSteps
              size={34}
              gap={14}
              align="center"
              steps={[
                {
                  tex: BT_TEX,
                  startFrame: gapCue,
                  tone: "amber",
                },
                {
                  tex: LOSS_TEX,
                  startFrame: probabilityCue,
                  tone: "amber",
                  highlight: true,
                },
              ]}
            />
          </div>

          {/* Taste caption */}
          {frame >= compressedCue ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 806,
                width: 1760,
                display: "flex",
                justifyContent: "center",
                opacity: Math.min(1, pCaption),
                transform: `translateY(${interpolate(pCaption, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 26px",
                  borderRadius: 20,
                  backgroundColor: "rgba(28, 40, 66, 0.8)",
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                }}
              >
                <Pill tone="amber" size="sm" style={{ fontSize: 17 }}>
                  r<sub>φ</sub>
                </Pill>
                <ArrowRight size={24} color={TOKENS.colors.accentWarm} strokeWidth={2.5} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  a compressed, differentiable stand-in for human taste
                </span>
                <span style={frame >= tasteCue ? pop(tasteCue) : undefined}>
                  <Pill tone="emerald" size="sm" style={{ fontSize: 17 }}>
                    human taste
                  </Pill>
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};

const firmOpacity = (p: number): number => Math.max(0, (p - 0.4) / 0.35);
