import React from "react";
import { Lock, ShieldCheck, SlidersHorizontal, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";

const CLASSES = ["Dog", "Wolf", "Fox", "Cat", "Tractor"] as const;
const HARD_PROBS = [100, 0, 0, 0, 0];
const SOFT_PROBS = [85, 10, 4, 0.9, 0.01];
const RAW_LOGITS = [10.0, 2.6, 1.5, 0.4, -3.5];

const softmaxWithTemp = (logits: number[], temp: number): number[] => {
  const scaled = logits.map((z) => z / Math.max(0.5, temp));
  const maxVal = Math.max(...scaled);
  const exps = scaled.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => (e / sum) * 100);
};

export const DarkKnowledgeChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c4 = clips[0];
  const c5 = clips[1];
  const c6 = clips[2];

  const r4 = clipRange(c4, chapter.startFrame, 0, 1100);
  const r5 = clipRange(c5, chapter.startFrame, r4.end, 1100);
  const r6 = clipRange(c6, chapter.startFrame, r5.end, 1100);

  const w4 = sceneWindow(frame, r4.start, r4.end);
  const w5 = sceneWindow(frame, r5.start, r5.end);
  const w6 = sceneWindow(frame, r6.start, r6.end, { keepAtEnd: true });

  // Beat 4 cues
  const retrieverCue = cueFrame(c4, "retriever", Math.round(r4.duration * 0.12), chapter.startFrame);
  const spikeCue = cueFrame(c4, "spike", Math.round(r4.duration * 0.30), chapter.startFrame);
  const wolfCue = cueFrame(c4, "wolf", Math.round(r4.duration * 0.52), chapter.startFrame);
  const tractorCue = cueFrame(c4, "tractor", Math.round(r4.duration * 0.64), chapter.startFrame);
  const darkCue = cueFrame(c4, "dark", Math.round(r4.duration * 0.76), chapter.startFrame);
  const similarityCue = cueFrame(c4, "similarity", Math.round(r4.duration * 0.87), chapter.startFrame);

  // Beat 5 cues
  const overconfidentCue = cueFrame(c5, "overconfident", Math.round(r5.duration * 0.11), chapter.startFrame);
  const noiseCue = cueFrame(c5, "noise", Math.round(r5.duration * 0.34), chapter.startFrame);
  const knobCue = cueFrame(c5, "knob", Math.round(r5.duration * 0.45), chapter.startFrame);
  const divideCue = cueFrame(c5, "divide", Math.round(r5.duration * 0.56), chapter.startFrame);
  const softensCue = cueFrame(c5, "softens", Math.round(r5.duration * 0.70), chapter.startFrame);
  const buriedCue = cueFrame(c5, "buried", Math.round(r5.duration * 0.80), chapter.startFrame);
  const photographCue = cueFrame(c5, "photograph", Math.round(r5.duration * 0.90), chapter.startFrame);

  // Beat 6 cues
  const frozenCue = cueFrame(c6, "frozen", Math.round(r6.duration * 0.14), chapter.startFrame);
  const divergenceCue = cueFrame(c6, "divergence", Math.round(r6.duration * 0.30), chapter.startFrame);
  const entropyCue = cueFrame(c6, "entropy", Math.round(r6.duration * 0.50), chapter.startFrame);
  const mistakesCue = cueFrame(c6, "mistakes", Math.round(r6.duration * 0.66), chapter.startFrame);
  const blendsCue = cueFrame(c6, "blends", Math.round(r6.duration * 0.76), chapter.startFrame);
  const regularizerCue = cueFrame(c6, "regularizer", Math.round(r6.duration * 0.88), chapter.startFrame);

  // Beat 4 anims
  const hardBarFill = progressBetween(frame, spikeCue - 4, spikeCue + 18);
  const softBarFill = progressBetween(frame, wolfCue - 12, wolfCue + 24);
  const darkBracket = springAt(frame, fps, darkCue);
  const simWeb = fadeIn(frame, similarityCue, 16);

  // Beat 5 live softmax temperature math
  const tempProgress = progressBetween(frame, softensCue - 4, softensCue + 36);
  const currentTemp = interpolate(tempProgress, [0, 1], [1.0, 4.0]);
  const liveProbs = softmaxWithTemp(RAW_LOGITS, currentTemp);
  const knobReveal = springAt(frame, fps, knobCue);
  const buriedZoom = fadeIn(frame, buriedCue, 14);
  const photoBadge = fadeIn(frame, photographCue, 14);

  // Beat 6 anims
  const forwardFlow = progressBetween(frame, frozenCue, frozenCue + 22);
  const klActive = progressBetween(frame, divergenceCue, divergenceCue + 18);
  const ceActive = progressBetween(frame, entropyCue, entropyCue + 18);
  const blendActive = progressBetween(frame, blendsCue, blendsCue + 20);
  const regWin = springAt(frame, fps, regularizerCue);
  const pkt1 = pulse(frame, frozenCue + 6, 40);
  const pkt2 = pulse(frame, divergenceCue + 6, 44);

  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;
  const emerald = TONE_STYLES.emerald;
  const rose = TONE_STYLES.rose;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 4 SFX */}
      <Sfx name="pop-in" from={retrieverCue} volume={0.3} />
      <Sfx name="thud-low" from={spikeCue} volume={0.28} />
      <Sfx name="scale-up" from={wolfCue} durationInFrames={32} volume={0.26} />
      <Sfx name="click-subtle" from={tractorCue} volume={0.28} />
      <Sfx name="chime-positive" from={darkCue} durationInFrames={40} volume={0.28} />
      <Sfx name="marker-draw" from={similarityCue} volume={0.26} />

      {/* Beat 5 SFX */}
      <Sfx name="thud-low" from={overconfidentCue} volume={0.26} />
      <Sfx name="glitch-short" from={noiseCue} volume={0.24} />
      <Sfx name="pop-in" from={knobCue} volume={0.3} />
      <Sfx name="click-subtle" from={divideCue} volume={0.28} />
      <Sfx name="scale-up" from={softensCue} durationInFrames={38} volume={0.28} />
      <Sfx name="chime-positive" from={buriedCue} durationInFrames={36} volume={0.26} />
      <Sfx name="marker-draw" from={photographCue} volume={0.24} />

      {/* Beat 6 SFX */}
      <Sfx name="magnetic-snap" from={frozenCue} volume={0.3} />
      <Sfx name="data-blip" from={divergenceCue} volume={0.28} />
      <Sfx name="pop-in" from={entropyCue} volume={0.3} />
      <Sfx name="click-subtle" from={mistakesCue} volume={0.28} />
      <Sfx name="slide" from={blendsCue} durationInFrames={28} volume={0.26} />
      <Sfx name="success-ding" from={regularizerCue} durationInFrames={32} volume={0.28} />

      {/* BEAT 4: Hard Labels vs. Dark Knowledge (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w4}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            height: 880,
          }}
        >
          {/* Input Sample Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              padding: "12px 28px",
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= retrieverCue ? cyan.main : TOKENS.colors.border}`,
              boxShadow: frame >= retrieverCue ? `0 0 28px ${cyan.glow}` : "none",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: cyan.main,
              }}
            >
              INPUT IMAGE
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 28,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              Golden Retriever
            </span>
          </div>

          {/* Twin Open-Canvas Histograms */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 72,
              width: "100%",
              alignItems: "end",
            }}
          >
            {/* LEFT: Hard One-Hot Target */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                paddingRight: 28,
                borderRight: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: rose.main,
                      letterSpacing: "0.08em",
                    }}
                  >
                    STANDARD DATASET
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 36,
                      fontWeight: 700,
                    }}
                  >
                    Hard Target (One-Hot)
                  </div>
                </div>
                <Pill tone="rose" size="sm">
                  Binary Signal
                </Pill>
              </div>

              <div
                style={{
                  height: 390,
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: 18,
                  alignItems: "end",
                  padding: "20px 12px 12px",
                  borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
                }}
              >
                {CLASSES.map((cls, idx) => {
                  const pct = HARD_PROBS[idx] * hardBarFill;
                  const barH = Math.max(4, (pct / 100) * 300);
                  return (
                    <div
                      key={cls}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: idx === 0 ? rose.main : TOKENS.colors.textMuted,
                        }}
                      >
                        {idx === 0 ? `${Math.round(pct)}%` : "0%"}
                      </span>
                      <div
                        style={{
                          width: "76%",
                          height: barH,
                          borderRadius: "10px 10px 2px 2px",
                          backgroundColor: idx === 0 ? rose.main : "rgba(255,255,255,0.1)",
                          boxShadow: idx === 0 ? `0 0 28px ${rose.glow}` : "none",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {cls}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  textAlign: "center",
                  fontSize: 22,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Tells you <strong style={{ color: rose.main }}>what</strong> — zero information on
                how concepts relate.
              </div>
            </div>

            {/* RIGHT: Teacher Soft Distribution + Dark Knowledge Bracket */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                position: "relative",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: cyan.main,
                      letterSpacing: "0.08em",
                    }}
                  >
                    TRAINED TEACHER OUTPUT
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 36,
                      fontWeight: 700,
                    }}
                  >
                    Soft Probability Targets
                  </div>
                </div>
                <Pill tone="emerald" size="sm">
                  <Sparkles size={15} />
                  Rich Geometry
                </Pill>
              </div>

              <div
                style={{
                  position: "relative",
                  height: 390,
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: 18,
                  alignItems: "end",
                  padding: "20px 12px 12px",
                  borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
                }}
              >
                {CLASSES.map((cls, idx) => {
                  const targetPct = SOFT_PROBS[idx];
                  const pct = targetPct * softBarFill;
                  // Slight visual lift for small non-zero bars so dark knowledge is clearly legible
                  const barH =
                    idx === 0
                      ? Math.max(8, (pct / 100) * 300)
                      : idx === 1
                        ? Math.max(8, softBarFill * 126)
                        : idx === 2
                          ? Math.max(6, softBarFill * 76)
                          : idx === 3
                            ? Math.max(6, softBarFill * 34)
                            : 5;
                  const isSecondary = idx >= 1 && idx <= 3;
                  const isTractor = idx === 4;
                  const barColor =
                    idx === 0
                      ? cyan.main
                      : isSecondary
                        ? emerald.main
                        : frame >= tractorCue
                          ? amber.main
                          : TOKENS.colors.textMuted;

                  return (
                    <div
                      key={cls}
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: barColor,
                        }}
                      >
                        {isTractor
                          ? "0.001%"
                          : idx === 3
                            ? "0.9%"
                            : `${Math.round(pct)}%`}
                      </span>
                      <div
                        style={{
                          width: "76%",
                          height: barH,
                          borderRadius: "10px 10px 2px 2px",
                          backgroundColor: barColor,
                          boxShadow:
                            isSecondary && darkBracket > 0.2
                              ? `0 0 28px ${emerald.glow}`
                              : idx === 0
                                ? `0 0 24px ${cyan.glow}`
                                : "none",
                        }}
                      />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color:
                            isTractor && frame >= tractorCue
                              ? amber.main
                              : TOKENS.colors.textSecondary,
                        }}
                      >
                        {cls}
                      </span>
                    </div>
                  );
                })}

                {/* Glowing Dark Knowledge Spotlight Box over Wolf / Fox / Cat */}
                {darkBracket > 0.02 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: "21%",
                      width: "58%",
                      bottom: 46,
                      height: 195,
                      borderRadius: 18,
                      border: `2px dashed ${emerald.main}`,
                      backgroundColor: "rgba(52, 211, 153, 0.08)",
                      opacity: darkBracket,
                      pointerEvents: "none",
                      display: "flex",
                      justifyContent: "center",
                      paddingTop: 10,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.handwritten,
                        fontSize: 34,
                        fontWeight: 700,
                        color: emerald.main,
                      }}
                    >
                      “Dark Knowledge”
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Similarity Map Strip */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  opacity: 0.25 + simWeb * 0.75,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                }}
              >
                <span style={{ color: cyan.main, fontWeight: 800 }}>Dog</span>
                <span style={{ color: emerald.main }}>≈ Wolf ≈ Fox</span>
                <span style={{ color: TOKENS.colors.textMuted }}>· · · · ·</span>
                <span style={{ color: amber.main }}>≠ Tractor</span>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 5: Live Softmax Temperature Morph (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w5}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 880,
            padding: "4px 0",
          }}
        >
          {/* Open-Canvas Formula + Interactive Temperature Slider */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 48,
              padding: "16px 28px",
              borderRadius: 24,
              backgroundColor: "rgba(23, 33, 56, 0.7)",
              border: `1.5px solid ${frame >= knobCue ? cyan.border : TOKENS.colors.border}`,
            }}
          >
            {/* Formula */}
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 700,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <span style={{ color: TOKENS.colors.textSecondary }}>pᵢ =</span>
              <span>
                exp(zᵢ{" "}
                <span
                  style={{
                    color: frame >= divideCue ? cyan.main : TOKENS.colors.textPrimary,
                    backgroundColor: frame >= divideCue ? cyan.bg : "transparent",
                    padding: "2px 10px",
                    borderRadius: 10,
                    border: frame >= divideCue ? `1.5px solid ${cyan.border}` : "none",
                  }}
                >
                  / T
                </span>
                )
              </span>
              <span style={{ color: TOKENS.colors.textMuted }}>/ Σ exp(zⱼ / T)</span>
            </div>

            {/* Temperature Dial / Slider */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                minWidth: 460,
                opacity: 0.4 + knobReveal * 0.6,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <SlidersHorizontal size={24} color={cyan.main} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  TEMP
                </span>
              </div>
              <div
                style={{
                  position: "relative",
                  flex: 1,
                  height: 14,
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.1)",
                }}
              >
                <div
                  style={{
                    width: `${interpolate(currentTemp, [1, 4], [12, 100])}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${amber.main}, ${cyan.main})`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: `${interpolate(currentTemp, [1, 4], [12, 100])}%`,
                    top: -9,
                    width: 32,
                    height: 32,
                    marginLeft: -16,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.textPrimary,
                    border: `4px solid ${cyan.main}`,
                    boxShadow: `0 0 22px ${cyan.glow}`,
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 34,
                  fontWeight: 800,
                  color: tempProgress > 0.2 ? cyan.main : amber.main,
                  minWidth: 112,
                  textAlign: "right",
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                T = {currentTemp.toFixed(1)}
              </span>
            </div>
          </div>

          {/* Live Morphing Probability Distribution */}
          <div
            style={{
              position: "relative",
              height: 490,
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 36,
              alignItems: "end",
              padding: "30px 60px 18px",
              borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
            }}
          >
            {CLASSES.map((cls, idx) => {
              const prob = liveProbs[idx];
              // Smooth visual scale so 0.05% looks like a flat sliver while 10-20% rises cleanly
              const visualH = Math.max(5, Math.min(390, (prob / 100) * 380 + (prob > 1 ? 36 : 0)));
              const isRunnerUp = idx >= 1 && idx <= 3;
              const isOverconfidentPeak = idx === 0 && tempProgress < 0.2 && frame >= overconfidentCue;
              const barColor = isOverconfidentPeak
                ? rose.main
                : idx === 0
                  ? cyan.main
                  : isRunnerUp && tempProgress > 0.25
                    ? emerald.main
                    : TOKENS.colors.textMuted;

              return (
                <div
                  key={cls}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      fontVariantNumeric: "tabular-nums",
                      color: barColor,
                    }}
                  >
                    {prob >= 10
                      ? `${prob.toFixed(1)}%`
                      : prob >= 0.5
                        ? `${prob.toFixed(1)}%`
                        : `${prob.toFixed(2)}%`}
                  </span>
                  <div
                    style={{
                      width: "68%",
                      height: visualH,
                      borderRadius: "14px 14px 3px 3px",
                      backgroundColor: barColor,
                      boxShadow:
                        isRunnerUp && buriedZoom > 0.2
                          ? `0 0 32px ${emerald.glow}`
                          : isOverconfidentPeak
                            ? `0 0 32px ${rose.glow}`
                            : "none",
                    }}
                  />
                  <div style={{ textAlign: "center" }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 26,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {cls}
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      z = {RAW_LOGITS[idx].toFixed(1)}
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Noise warning badge at T=1 */}
            {frame >= noiseCue && tempProgress < 0.35 ? (
              <div
                style={{
                  position: "absolute",
                  left: "30%",
                  bottom: 130,
                  padding: "10px 20px",
                  borderRadius: 14,
                  backgroundColor: rose.bg,
                  border: `1.5px solid ${rose.main}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: rose.main,
                }}
              >
                Squashed into rounding noise at T = 1.0
              </div>
            ) : null}

            {/* Lifted runner-up highlight at T=4 */}
            {buriedZoom > 0.05 ? (
              <div
                style={{
                  position: "absolute",
                  left: "24%",
                  width: "54%",
                  bottom: 100,
                  height: 210,
                  borderRadius: 22,
                  border: `2px solid ${emerald.main}`,
                  backgroundColor: "rgba(52, 211, 153, 0.07)",
                  opacity: buriedZoom,
                  pointerEvents: "none",
                  display: "flex",
                  justifyContent: "flex-end",
                  padding: "12px 18px",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    color: emerald.main,
                  }}
                >
                  RUNNER-UP SIGNAL RESCUED ✓
                </span>
              </div>
            ) : null}
          </div>

          {/* Bottom Analogy Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 20px",
            }}
          >
            <div style={{ display: "flex", gap: 14 }}>
              <Pill tone={tempProgress < 0.3 ? "rose" : "neutral"} size="md">
                T = 1.0 · Overconfident Peak
              </Pill>
              <Pill tone={tempProgress >= 0.3 ? "emerald" : "neutral"} size="md">
                T = 2 – 5 · Soft, Legible Tails
              </Pill>
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 36,
                fontWeight: 700,
                color: cyan.main,
                opacity: 0.2 + photoBadge * 0.8,
              }}
            >
              “Like turning up contrast in a dim photograph”
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 6: Dual Loss Function Dataflow (Full-Canvas, No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w6}>
        <div style={{ position: "relative", width: 1760, height: 870 }}>
          {/* SVG Wiring Layer */}
          <svg
            width={1760}
            height={870}
            viewBox="0 0 1760 870"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Input -> Teacher & Student */}
            <SvgLink x1={245} y1={355} x2={370} y2={195} progress={forwardFlow} tone="amber" strokeWidth={3.5} arrow />
            <SvgLink x1={245} y1={355} x2={370} y2={495} progress={forwardFlow} tone="cyan" strokeWidth={3.5} arrow />

            {/* Teacher -> Softmax(T) -> KL Loss */}
            <SvgLink x1={700} y1={195} x2={820} y2={195} progress={forwardFlow} tone="amber" strokeWidth={3} arrow />
            <SvgLink x1={1035} y1={195} x2={1155} y2={285} progress={klActive} tone="cyan" strokeWidth={3.5} arrow />

            {/* Student -> Softmax(T) -> KL Loss */}
            <SvgLink x1={700} y1={465} x2={820} y2={415} progress={klActive} tone="cyan" strokeWidth={3} arrow />
            <SvgLink x1={1035} y1={415} x2={1155} y2={335} progress={klActive} tone="cyan" strokeWidth={3.5} arrow />

            {/* Student -> Softmax(1) -> CE Loss */}
            <SvgLink x1={700} y1={525} x2={820} y2={585} progress={ceActive} tone="emerald" strokeWidth={3} arrow />
            <SvgLink x1={1035} y1={585} x2={1155} y2={615} progress={ceActive} tone="emerald" strokeWidth={3.5} arrow />

            {/* True Labels -> CE Loss */}
            <SvgLink x1={700} y1={735} x2={1155} y2={665} progress={ceActive} tone="emerald" strokeWidth={3} dashed arrow />

            {/* KL + CE -> Combined Total Loss */}
            <SvgLink x1={1430} y1={310} x2={1505} y2={440} progress={blendActive} tone="cyan" strokeWidth={3.5} arrow />
            <SvgLink x1={1430} y1={635} x2={1505} y2={505} progress={blendActive} tone="emerald" strokeWidth={3.5} arrow />

            {/* Moving Signal Packets */}
            {frame >= frozenCue + 6 ? (
              <>
                <SvgPacket x1={245} y1={355} x2={370} y2={195} progress={pkt1} tone="amber" radius={7} />
                <SvgPacket x1={245} y1={355} x2={370} y2={495} progress={pkt1} tone="cyan" radius={7} />
              </>
            ) : null}
            {frame >= divergenceCue + 6 ? (
              <SvgPacket x1={1035} y1={195} x2={1155} y2={285} progress={pkt2} tone="cyan" radius={7} />
            ) : null}
          </svg>

          {/* Column 1: Input x */}
          <NodeBox
            title="Input Batch (x)"
            subtitle="Same example fed to both"
            tag="SHARED INPUT"
            tone="neutral"
            style={{ position: "absolute", left: 20, top: 290, width: 225 }}
          />

          {/* Column 2: Frozen Teacher, Active Student, Ground Truth */}
          <NodeBox
            title="Frozen Teacher"
            subtitle="Weights locked · No gradients"
            tag="TEACHER"
            tone="amber"
            glow={frame >= frozenCue}
            style={{ position: "absolute", left: 375, top: 120, width: 325 }}
          >
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8, color: amber.main, fontFamily: TOKENS.fonts.mono, fontSize: 14 }}>
              <Lock size={15} />
              <span>eval() · torch.no_grad()</span>
            </div>
          </NodeBox>

          <NodeBox
            title="Active Student"
            subtitle="Compact network · Updating"
            tag="STUDENT"
            tone="cyan"
            glow={frame >= frozenCue}
            style={{ position: "absolute", left: 375, top: 425, width: 325 }}
          />

          <NodeBox
            title="True Dataset Labels (y)"
            subtitle="Prevents copying teacher errors"
            tag="GROUND TRUTH"
            tone="emerald"
            glow={frame >= mistakesCue}
            dim={frame < entropyCue}
            compact
            style={{ position: "absolute", left: 375, top: 685, width: 325 }}
          />

          {/* Column 3: Softmax Stages */}
          <NodeBox
            title="Softmax (T)"
            subtitle="Soft Targets P_T"
            tone="amber"
            compact
            style={{ position: "absolute", left: 825, top: 145, width: 210 }}
          />
          <NodeBox
            title="Softmax (T)"
            subtitle="Soft Preds P_S"
            tone="cyan"
            compact
            dim={frame < divergenceCue}
            style={{ position: "absolute", left: 825, top: 365, width: 210 }}
          />
          <NodeBox
            title="Softmax (T = 1)"
            subtitle="Crisp Preds"
            tone="emerald"
            compact
            dim={frame < entropyCue}
            style={{ position: "absolute", left: 825, top: 535, width: 210 }}
          />

          {/* Column 4: Dual Losses */}
          <NodeBox
            title="Distillation Loss"
            subtitle="T² · KL(P_T ‖ P_S)"
            tag="SOFT GEOMETRY"
            tone="cyan"
            glow={frame >= divergenceCue}
            dim={frame < divergenceCue}
            style={{ position: "absolute", left: 1160, top: 235, width: 270 }}
          />
          <NodeBox
            title="Cross-Entropy"
            subtitle="CE(y_true, P_S)"
            tag="HARD ANCHOR"
            tone="emerald"
            glow={frame >= entropyCue}
            dim={frame < entropyCue}
            style={{ position: "absolute", left: 1160, top: 560, width: 270 }}
          >
            {frame >= mistakesCue ? (
              <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 6, color: emerald.main, fontFamily: TOKENS.fonts.mono, fontSize: 13 }}>
                <ShieldCheck size={15} />
                <span>Guards teacher mistakes</span>
              </div>
            ) : null}
          </NodeBox>

          {/* Column 5: Combined Objective */}
          <div
            style={{
              position: "absolute",
              left: 1508,
              top: 385,
              width: 240,
              padding: "24px 20px",
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `2px solid ${blendActive > 0.2 ? cyan.main : TOKENS.colors.border}`,
              boxShadow: blendActive > 0.2 ? `0 0 36px ${cyan.glow}` : "none",
              opacity: 0.35 + blendActive * 0.65,
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: cyan.main }}>
              TOTAL LOSS
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, marginTop: 10, lineHeight: 1.4 }}>
              α·L_KD
              <br />+ (1−α)·L_CE
            </div>
          </div>

          {/* Bottom Regularizer Win Banner */}
          <div
            style={{
              position: "absolute",
              left: 825,
              right: 20,
              bottom: 18,
              padding: "16px 26px",
              borderRadius: 18,
              backgroundColor: emerald.bg,
              border: `1.5px solid ${emerald.main}`,
              opacity: regWin,
              transform: `translateY(${interpolate(regWin, [0, 1], [14, 0])}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
              Soft targets act as a rich regularizer
            </span>
            <Pill tone="emerald" size="sm">
              Generalizes better than plain data
            </Pill>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
