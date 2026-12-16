import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { EquationBlock, texTone } from "../../ui/math";
import { clipRange, cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const OBJECTIVE_TEX =
  String.raw`\text{objective}(\theta) = \mathbb{E}_{x,\,y\sim\pi_\theta}\!\left[r_\phi(x,y)\right] - ` +
  texTone("amber", String.raw`\beta\,\mathrm{KL}\!\left(\pi_\theta \,\|\, \pi_{\mathrm{ref}}\right)`);

const quad = (
  t: number,
  p0: { x: number; y: number },
  p1: { x: number; y: number },
  p2: { x: number; y: number }
) => {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
};

const easeOutCubic = (t: number): number => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);

export const PpoLeashChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip1 = clips[0];
  const clip2 = clips[1];

  const beat1 = clipRange(clip1, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(clip2, chapter.startFrame, 887, chapter.durationInFrames);

  // ---------- Paragraph 6 cues ----------
  const languageCue = cueFrame(clip1, "language", 159, chapter.startFrame);
  const generatesCue = cueFrame(clip1, "generates", 235, chapter.startFrame);
  const gradesCue = cueFrame(clip1, "grades", 296, chapter.startFrame);
  const scoreCue = cueFrame(clip1, "score", 337, chapter.startFrame);
  const loopCue = cueFrame(clip1, "loop", 391, chapter.startFrame);
  const nudgesCue = cueFrame(clip1, "nudges", 536, chapter.startFrame);
  const clippedCue = cueFrame(clip1, "clipped", 700, chapter.startFrame);
  const nameCue = cueFrame(clip1, "name", 804, chapter.startFrame);

  // ---------- Paragraph 7 cues ----------
  const catchCue = cueFrame(clip2, "catch", 31, chapter.startFrame);
  const loopholesCue = cueFrame(clip2, "loopholes", 188, chapter.startFrame);
  const driftCue = cueFrame(clip2, "drift", 265, chapter.startFrame, 0);
  const gibberishCue = cueFrame(clip2, "gibberish", 278, chapter.startFrame);
  const leashCue = cueFrame(clip2, "leash", 371, chapter.startFrame);
  const frozenCue = cueFrame(clip2, "frozen", 411, chapter.startFrame);
  const penaltyCue = cueFrame(clip2, "penalty", 515, chapter.startFrame);
  const tokenCue = cueFrame(clip2, "token", 697, chapter.startFrame);
  const objectiveCue = cueFrame(clip2, "objective", 809, chapter.startFrame);
  const maximizeCue = cueFrame(clip2, "maximize", 850, chapter.startFrame);
  const minusCue = cueFrame(clip2, "minus", 879, chapter.startFrame);
  const timesCue = cueFrame(clip2, "times", 905, chapter.startFrame);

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
  const pLang = springAt(frame, fps, languageCue, { damping: 14, stiffness: 190, mass: 0.75 });
  const pGen = springAt(frame, fps, generatesCue, { damping: 15, stiffness: 170, mass: 0.8 });
  const answerT = easeOutCubic(progressBetween(frame, generatesCue, gradesCue)) * 0.5;
  const forwardP0 = { x: 742, y: 446 };
  const forwardP1 = { x: 1015, y: 110 };
  const forwardP2 = { x: 1288, y: 446 };
  const answerPos = quad(answerT, forwardP0, forwardP1, forwardP2);
  const forwardDraw = progressBetween(frame, generatesCue, generatesCue + 24);
  const forwardEndTangent = { x: forwardP2.x - forwardP1.x, y: forwardP2.y - forwardP1.y };
  const fwdLen = Math.hypot(forwardEndTangent.x, forwardEndTangent.y) || 1;
  const fwdUx = forwardEndTangent.x / fwdLen;
  const fwdUy = forwardEndTangent.y / fwdLen;
  const fwdBase = { x: forwardP2.x - fwdUx * 18, y: forwardP2.y - fwdUy * 18 };
  const forwardArrowPoints = [
    `${forwardP2.x},${forwardP2.y}`,
    `${fwdBase.x - fwdUy * 8},${fwdBase.y + fwdUx * 8}`,
    `${fwdBase.x + fwdUy * 8},${fwdBase.y - fwdUx * 8}`,
  ].join(" ");
  const pGrade = springAt(frame, fps, gradesCue, { damping: 14, stiffness: 160, mass: 0.85 });
  const needleDeg = interpolate(pGrade, [0, 1], [160, 24]);
  const needleRad = (needleDeg * Math.PI) / 180;
  const dialCx = 92;
  const dialCy = 82;
  const dialR = 58;
  const needleX = dialCx + (dialR - 16) * Math.cos(needleRad);
  const needleY = dialCy - (dialR - 16) * Math.sin(needleRad);
  const pLoop = progressBetween(frame, loopCue, loopCue + 30);
  const pNudge = springAt(frame, fps, nudgesCue, { damping: 15, stiffness: 165, mass: 0.85 });
  const pClip = springAt(frame, fps, clippedCue, { damping: 14, stiffness: 190, mass: 0.75 });
  const pLeap = springAt(frame, fps, nameCue, { damping: 16, stiffness: 160, mass: 0.85 });

  const returnP0 = { x: 1288, y: 560 };
  const returnP1 = { x: 940, y: 820 };
  const returnP2 = { x: 550, y: 584 };
  const updateLabelPos = quad(0.28, returnP0, returnP1, returnP2);
  const clampPos = quad(0.62, returnP0, returnP1, returnP2);
  const returnEndTangent = {
    x: returnP2.x - returnP1.x,
    y: returnP2.y - returnP1.y,
  };
  const tangentLen = Math.hypot(returnEndTangent.x, returnEndTangent.y) || 1;
  const endUx = returnEndTangent.x / tangentLen;
  const endUy = returnEndTangent.y / tangentLen;
  const arrowTip = { x: returnP2.x, y: returnP2.y };
  const arrowBase = { x: returnP2.x - endUx * 20, y: returnP2.y - endUy * 20 };
  const arrowPx = -endUy;
  const arrowPy = endUx;
  const returnArrowPoints = [
    `${arrowTip.x},${arrowTip.y}`,
    `${arrowBase.x + arrowPx * 9},${arrowBase.y + arrowPy * 9}`,
    `${arrowBase.x - arrowPx * 9},${arrowBase.y - arrowPy * 9}`,
  ].join(" ");

  // ---------- Beat 2 state ----------
  const pCatch = springAt(frame, fps, catchCue, { damping: 15, stiffness: 160, mass: 0.85 });
  const pDriftCue = springAt(frame, fps, driftCue, { damping: 15, stiffness: 180, mass: 0.75 });
  const driftFade = Math.max(0, 1 - progressBetween(frame, leashCue, leashCue + 16));
  const pLeash = springAt(frame, fps, leashCue, { damping: 15, stiffness: 165, mass: 0.85 });
  const leashDraw = progressBetween(frame, leashCue, leashCue + 28);
  const pToken = springAt(frame, fps, tokenCue, { damping: 12, stiffness: 190, mass: 0.7 });
  const frostPulse = 0.5 + 0.5 * Math.sin(Math.max(0, frame - frozenCue) * 0.14);

  const trailP0 = { x: 580, y: 200 };
  const trailP1 = { x: 820, y: 110 };
  const trailP2 = { x: 1030, y: 196 };
  const trailDraw = progressBetween(frame, catchCue, catchCue + 26);
  const trailPacketT = progressBetween(frame, driftCue, leashCue);
  const trailPacket = quad(trailPacketT, trailP0, trailP1, trailP2);

  const tokenX = interpolate(pToken, [0, 1], [970, 824]);
  const tokenY = interpolate(pToken, [0, 1], [360, 211]);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      {/* ---------- Beat 1 SFX ---------- */}
      <Sfx name="click-subtle" from={languageCue} volume={0.2} durationInFrames={28} />
      <Sfx name="slide" from={generatesCue} volume={0.22} durationInFrames={30} />
      <Sfx name="data-blip" from={gradesCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={loopCue} volume={0.3} />
      <Sfx name="pop-in" from={nudgesCue} volume={0.26} />
      <Sfx name="toggle-on" from={clippedCue} volume={0.22} />
      <Sfx name="pop-in" from={nameCue} volume={0.24} />
      {/* ---------- Beat 2 SFX ---------- */}
      <Sfx name="thud-low" from={catchCue} volume={0.2} durationInFrames={18} />
      <Sfx name="magnetic-snap" from={leashCue} volume={0.3} />
      <Sfx name="click-subtle" from={frozenCue} volume={0.2} durationInFrames={28} />
      <Sfx name="data-blip" from={penaltyCue} volume={0.24} />
      <Sfx name="slide" from={tokenCue} volume={0.2} durationInFrames={24} />
      <Sfx name="pop-in" from={objectiveCue} volume={0.28} />

      {/* ===================== BEAT 1 — Policy, critic, clipped update ===================== */}
      <SceneBeat window={window1}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* SVG overlay: track, forward arc, return arc */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0 }}
          >
            {/* Bare loop track */}
            <ellipse
              cx={890}
              cy={486}
              rx={792}
              ry={336}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={3}
              strokeDasharray="10 14"
            />
            {/* Prompt → Policy arrow */}
            <SvgLink x1={322} y1={486} x2={356} y2={486} tone="cyan" arrow progress={1} />
            {/* Forward generation arc (flush from Policy right edge to Reward Model left edge) */}
            <SvgPathDraw
              d="M 742 446 Q 1015 110 1288 446"
              progress={forwardDraw}
              tone="cyan"
              strokeWidth={3.5}
              opacity={0.75}
            />
            {forwardDraw > 0.92 ? <polygon points={forwardArrowPoints} fill={TONE_STYLES.cyan.main} /> : null}
            {/* Return PPO arc (flush from Reward Model left/bottom to Policy bottom) */}
            <SvgPathDraw
              d="M 1288 560 Q 940 820 550 584"
              progress={pLoop}
              tone="amber"
              strokeWidth={4.5}
            />
            {pLoop > 0.92 ? <polygon points={returnArrowPoints} fill={TONE_STYLES.amber.main} /> : null}
          </svg>

          {/* Prompt card */}
          <div
            style={{
              position: "absolute",
              left: 30,
              top: 420,
              width: 290,
              height: 130,
            }}
          >
            <Card
              tone="cyan"
              padding={0}
              style={{
                width: 290,
                height: 130,
                padding: "16px 20px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                PROMPT
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 23,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                “Explain why the sky is blue.”
              </span>
            </Card>
          </div>

          {/* Policy node */}
          <div
            style={{
              position: "absolute",
              left: 358,
              top: 388,
              width: 384,
              height: 196,
              opacity: 1,
            }}
          >
            <Card
              tone="cyan"
              glow={frame >= languageCue}
              padding={0}
              style={{
                width: 384,
                height: 196,
                padding: "22px 26px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                POLICY
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  The language model
                </span>
                {frame >= languageCue ? (
                  <span
                    style={{
                      ...pop(languageCue),
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 30,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    π<sub style={{ fontSize: 18 }}>θ</sub>
                  </span>
                ) : null}
              </div>
              <span
                style={{
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                  opacity: 0.75 + Math.min(1, pLang) * 0.25,
                }}
              >
                same weights as the chat LLM
              </span>
            </Card>
          </div>

          {/* Reward model node */}
          <div style={{ position: "absolute", left: 1288, top: 380, width: 388, height: 260 }}>
            <Card
              tone="amber"
              glow={frame >= gradesCue}
              padding={0}
              style={{
                width: 388,
                height: 260,
                padding: "18px 24px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 2,
              }}
            >
              <span
                style={{
                  alignSelf: "flex-start",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                REWARD MODEL
              </span>
              <svg width={230} height={140} viewBox="0 0 230 140">
                <path
                  d={`M ${dialCx - dialR} ${dialCy} A ${dialR} ${dialR} 0 0 1 ${dialCx + dialR} ${dialCy}`}
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth={9}
                  strokeLinecap="round"
                />
                <path
                  d={`M ${dialCx - dialR} ${dialCy} A ${dialR} ${dialR} 0 0 1 ${dialCx + dialR} ${dialCy}`}
                  fill="none"
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={9}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - pGrade}
                />
                {[180, 150, 120, 90, 60, 30, 0].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <line
                      key={deg}
                      x1={dialCx + (dialR - 6) * Math.cos(rad)}
                      y1={dialCy - (dialR - 6) * Math.sin(rad)}
                      x2={dialCx + (dialR - 14) * Math.cos(rad)}
                      y2={dialCy - (dialR - 14) * Math.sin(rad)}
                      stroke="rgba(255,255,255,0.3)"
                      strokeWidth={2}
                    />
                  );
                })}
                <line
                  x1={dialCx}
                  y1={dialCy}
                  x2={needleX}
                  y2={needleY}
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={4}
                  strokeLinecap="round"
                />
                <circle cx={dialCx} cy={dialCy} r={7} fill={TONE_STYLES.amber.main} />
              </svg>
              <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                grades the generated answer
              </span>
            </Card>
          </div>

          {/* Generated answer card travelling along the top arc */}
          {frame >= generatesCue ? (
            <div
              style={{
                position: "absolute",
                left: answerPos.x - 160,
                top: answerPos.y - 54,
                width: 320,
                height: 108,
                opacity: Math.min(1, pGen),
                transform: `scale(${interpolate(pGen, [0, 1], [0.86, 1])})`,
              }}
            >
              <Card
                tone="cyan"
                glow={frame >= gradesCue}
                padding={0}
                style={{
                  width: 320,
                  height: 108,
                  padding: "12px 16px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    letterSpacing: "0.09em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  GENERATED ANSWER
                </span>
                <span style={{ fontSize: 17, lineHeight: 1.25, color: TOKENS.colors.textPrimary }}>
                  “Sunlight scatters off air molecules…”
                </span>
              </Card>
              {frame >= gradesCue ? (
                <div style={{ position: "absolute", right: -16, top: -18, ...pop(gradesCue) }}>
                  <Pill
                    tone="amber"
                    size="md"
                    style={{
                      fontSize: 22,
                      backgroundColor: TOKENS.colors.surface,
                      boxShadow: `0 0 20px ${TONE_STYLES.amber.glow}`,
                    }}
                  >
                    +2.7
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* "only reward signal" note under Reward Model */}
          {frame >= scoreCue ? (
            <div
              style={{
                position: "absolute",
                left: 1312,
                top: 656,
                width: 340,
                display: "flex",
                justifyContent: "center",
                ...rise(scoreCue, 10),
              }}
            >
              <Pill tone="amber" size="sm" style={{ fontSize: 15 }}>
                the only reward signal in the loop
              </Pill>
            </div>
          ) : null}

          {/* PPO update label on return arc */}
          {frame >= loopCue ? (
            <div
              style={{
                ...pop(loopCue + 12),
                position: "absolute",
                left: updateLabelPos.x - 92,
                top: updateLabelPos.y - 24,
                width: 184,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  padding: "7px 16px",
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                PPO update
              </span>
            </div>
          ) : null}

          {/* Probability mini-bars panel */}
          {frame >= nudgesCue ? (
            <div
              style={{
                position: "absolute",
                left: 42,
                top: 650,
                width: 452,
                height: 196,
                opacity: Math.min(1, pNudge),
                transform: `translateY(${interpolate(pNudge, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card
                tone="cyan"
                padding={0}
                style={{
                  width: 452,
                  height: 196,
                  padding: "18px 22px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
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
                  POLICY NUDGED BY PPO
                </span>
                {[
                  { label: "high-scoring answer", value: Math.round(interpolate(pNudge, [0, 1], [50, 86])), tone: "emerald" as SemanticTone, arrow: "↑" },
                  { label: "low-scoring answer", value: Math.round(interpolate(pNudge, [0, 1], [50, 18])), tone: "rose" as SemanticTone, arrow: "↓" },
                ].map((row) => {
                  const t = TONE_STYLES[row.tone];
                  return (
                    <div key={row.label} style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "baseline",
                          fontSize: 18,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        <span>{row.label}</span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: t.main,
                          }}
                        >
                          {row.arrow} {row.value}%
                        </span>
                      </div>
                      <div
                        style={{
                          height: 16,
                          borderRadius: 999,
                          backgroundColor: "rgba(255,255,255,0.07)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${row.value}%`,
                            height: "100%",
                            borderRadius: 999,
                            backgroundColor: t.main,
                            boxShadow: `0 0 14px ${t.glow}`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </Card>
            </div>
          ) : null}

          {/* Clamp gate on return arc */}
          {frame >= clippedCue ? (
            <div
              style={{
                position: "absolute",
                left: clampPos.x - 122,
                top: clampPos.y - 34,
                width: 244,
                height: 68,
                opacity: Math.min(1, pClip),
                transform: `scale(${interpolate(pClip, [0, 1], [0.76, 1])})`,
                transformOrigin: "50% 50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 20px",
                  borderRadius: 16,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TOKENS.colors.accent}`,
                  boxShadow: `0 0 26px ${TOKENS.colors.accentGlow}, 0 12px 24px rgba(0,0,0,0.3)`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  [ clamp ]
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Δθ clipped
                </span>
              </div>
            </div>
          ) : null}

          {/* Caveat note */}
          {frame >= nameCue ? (
            <div
              style={{
                position: "absolute",
                left: 1030,
                top: 796,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 44,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                opacity: Math.min(1, pLeap),
                transform: `rotate(-1.5deg) translateY(${interpolate(pLeap, [0, 1], [12, 0])}px)`,
                whiteSpace: "nowrap",
              }}
            >
              careful nudge, not a wild leap
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ===================== BEAT 2 — The KL leash & objective ===================== */}
      <SceneBeat window={window2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* SVG overlay: drift trail + tether */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0 }}
          >
            {/* Drift trail (before leash) */}
            {driftFade > 0.01 ? (
              <g opacity={driftFade}>
                <SvgPathDraw
                  d="M 580 200 Q 820 110 1030 196"
                  progress={trailDraw}
                  tone="rose"
                  strokeWidth={4}
                />
                {frame >= driftCue ? (
                  <>
                    <circle cx={trailPacket.x} cy={trailPacket.y} r={18} fill={TOKENS.colors.accentRoseGlow} />
                    <circle
                      cx={trailPacket.x}
                      cy={trailPacket.y}
                      r={8}
                      fill={TOKENS.colors.accentRose}
                      stroke={TOKENS.colors.textPrimary}
                      strokeWidth={2}
                    />
                  </>
                ) : null}
              </g>
            ) : null}

            {/* Tether */}
            {frame >= leashCue ? (
              <>
                <SvgPathDraw
                  d="M 580 196 Q 880 275 1180 196"
                  progress={leashDraw}
                  tone="cyan"
                  strokeWidth={14}
                  opacity={0.22}
                />
                <SvgPathDraw
                  d="M 580 196 Q 880 275 1180 196"
                  progress={leashDraw}
                  tone="amber"
                  strokeWidth={4.5}
                />
                {leashDraw > 0.04 ? (
                  <>
                    <circle cx={580} cy={196} r={9} fill={TOKENS.colors.accent} stroke={TOKENS.colors.surface} strokeWidth={3} />
                    <circle cx={1180} cy={196} r={9} fill={TOKENS.colors.accent} stroke={TOKENS.colors.surface} strokeWidth={3} />
                  </>
                ) : null}
              </>
            ) : null}
          </svg>

          {/* Policy node */}
          <div style={{ position: "absolute", left: 130, top: 96, width: 450, height: 200 }}>
            <Card
              tone="cyan"
              padding={0}
              style={{
                width: 450,
                height: 200,
                padding: "24px 28px",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                POLICY
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 44,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  lineHeight: 1.1,
                }}
              >
                π<sub style={{ fontSize: 24 }}>θ</sub>
              </span>
              <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                current model · learns toward the critic
              </span>
            </Card>
          </div>

          {/* Tricky answer card + drift artifacts (before leash) */}
          {driftFade > 0.01 ? (
            <>
              {frame >= catchCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 1030,
                    top: 118,
                    width: 610,
                    height: 172,
                    opacity: Math.min(1, pCatch) * driftFade,
                    transform: `translateY(${interpolate(pCatch, [0, 1], [22, 0])}px)`,
                  }}
                >
                  <Card
                    tone="rose"
                    padding={0}
                    style={{
                      width: 610,
                      height: 172,
                      padding: "18px 24px",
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
                        letterSpacing: "0.08em",
                        color: TONE_STYLES.rose.main,
                      }}
                    >
                      TRICKY ANSWER
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 26,
                        fontWeight: 700,
                        lineHeight: 1.2,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      “Purple elephant seven banana…”
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: "auto" }}>
                      {frame >= gibberishCue ? (
                        <span style={pop(gibberishCue)}>
                          <Pill tone="rose" size="sm" style={{ fontSize: 15 }}>
                            gibberish · scores high?
                          </Pill>
                        </span>
                      ) : null}
                      {frame >= loopholesCue ? (
                        <span style={pop(loopholesCue)}>
                          <Pill tone="amber" size="sm" style={{ fontSize: 15 }}>
                            loopholes
                          </Pill>
                        </span>
                      ) : null}
                    </div>
                  </Card>
                </div>
              ) : null}
              {frame >= driftCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 744,
                    top: 74,
                    opacity: Math.min(1, pDriftCue) * driftFade,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TONE_STYLES.rose.main,
                  }}
                >
                  drift →
                </div>
              ) : null}
            </>
          ) : null}

          {/* Reference node */}
          {frame >= leashCue ? (
            <div
              style={{
                position: "absolute",
                left: 1180,
                top: 96,
                width: 450,
                height: 200,
                opacity: Math.min(1, pLeash),
                transform: `translateY(${interpolate(pLeash, [0, 1], [24, 0])}px) scale(${interpolate(
                  pLeash,
                  [0, 1],
                  [0.94, 1]
                )})`,
                transformOrigin: "50% 50%",
              }}
            >
              {frame >= frozenCue ? (
                <div
                  style={{
                    position: "absolute",
                    inset: -10,
                    borderRadius: 32,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    opacity: 0.16 + frostPulse * 0.4,
                    transform: `scale(${1 + frostPulse * 0.012})`,
                    pointerEvents: "none",
                  }}
                />
              ) : null}
              <Card
                tone="cyan"
                glow={frame >= frozenCue}
                padding={0}
                style={{
                  width: 450,
                  height: 200,
                  padding: "24px 28px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 6,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.accent,
                    }}
                  >
                    REFERENCE
                  </span>
                  {frame >= frozenCue ? (
                    <span style={pop(frozenCue)}>
                      <Pill
                        tone="cyan"
                        size="sm"
                        style={{
                          fontSize: 15,
                          boxShadow: `0 0 ${12 + frostPulse * 16}px ${TOKENS.colors.accentGlow}`,
                        }}
                      >
                        ❄ FROZEN
                      </Pill>
                    </span>
                  ) : null}
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 44,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.1,
                  }}
                >
                  π<sub style={{ fontSize: 24 }}>ref</sub>
                </span>
                <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  frozen copy of the supervised model
                </span>
              </Card>
            </div>
          ) : null}

          {/* "the leash" handwritten label */}
          {frame >= leashCue ? (
            <div
              style={{
                ...pop(leashCue + 14),
                position: "absolute",
                left: 0,
                top: 280,
                width: 1760,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 42,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-2deg)",
                }}
              >
                the leash
              </span>
            </div>
          ) : null}

          {/* Penalty toll tag (on "penalty") + drifting token yanked back (on "token") */}
          {frame >= penaltyCue ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 208,
                ...pop(penaltyCue),
              }}
            >
              <Pill tone="rose" size="sm" style={{ fontSize: 16 }}>
                −β·KL tax
              </Pill>
            </div>
          ) : null}
          {frame >= tokenCue ? (
            <div
              style={{
                position: "absolute",
                left: tokenX,
                top: tokenY,
                width: 112,
                height: 46,
                opacity: Math.min(1, pToken * 1.4),
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                boxShadow: `0 0 20px ${TOKENS.colors.accentWarmGlow}, 0 10px 22px rgba(0,0,0,0.3)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
              }}
            >
              token
            </div>
          ) : null}

          {/* Objective equation */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 398,
              width: 1760,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <EquationBlock
              tex={OBJECTIVE_TEX}
              framed
              glow
              tone="amber"
              size={37}
              startFrame={objectiveCue}
              caption="maximize the critic's score, minus a tax for drifting from the reference"
            />
          </div>

          {/* Legend pills synced to the closing sentence */}
          {frame >= objectiveCue ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 660,
                width: 1760,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 20,
              }}
            >
              {frame >= maximizeCue ? (
                <span style={pop(maximizeCue)}>
                  <Pill tone="amber" size="md" style={{ fontSize: 18 }}>
                    E[r<sub>φ</sub>(x, y)] · critic score
                  </Pill>
                </span>
              ) : null}
              {frame >= minusCue ? (
                <span style={pop(minusCue)}>
                  <Pill tone="rose" size="md" style={{ fontSize: 18 }}>
                    − β·KL · leash tax
                  </Pill>
                </span>
              ) : null}
              {frame >= timesCue ? (
                <span style={pop(timesCue)}>
                  <Pill tone="cyan" size="md" style={{ fontSize: 18 }}>
                    KL(π<sub>θ</sub> ‖ π<sub>ref</sub>) · distance from reference
                  </Pill>
                </span>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
