import React from "react";
import { Check, Cpu, Laptop, Server, Sparkles, X } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0];
  const r1 = clipRange(c1, chapter.startFrame, 0, chapter.durationInFrames);
  const w1 = sceneWindow(frame, r1.start, r1.end, { keepAtEnd: true });

  const datacenterCue = cueFrame(c1, "datacenter", Math.round(r1.duration * 0.14), chapter.startFrame);
  const laptopCue = cueFrame(c1, "laptop", Math.round(r1.duration * 0.30), chapter.startFrame);
  const zippingCue = cueFrame(c1, "zipping", Math.round(r1.duration * 0.45), chapter.startFrame);
  const knowledgeCue = cueFrame(c1, "knowledge", Math.round(r1.duration * 0.58), chapter.startFrame);
  const studentCue = cueFrame(c1, "student", Math.round(r1.duration * 0.72), chapter.startFrame);
  const reasonsCue = cueFrame(c1, "reasons", Math.round(r1.duration * 0.85), chapter.startFrame);

  const rackActive = progressBetween(frame, datacenterCue, datacenterCue + 18);
  const laptopActive = progressBetween(frame, laptopCue, laptopCue + 18);
  const zipStrike = springAt(frame, fps, zippingCue, { damping: 14, stiffness: 180 });
  const zipFadeOut = interpolate(frame, [knowledgeCue - 4, knowledgeCue + 10], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const beamProgress = progressBetween(frame, knowledgeCue, knowledgeCue + 24);
  const packetLoop = pulse(frame, studentCue, 36);
  const packetLoop2 = pulse(frame, studentCue + 18, 36);
  const noteOpacity = fadeIn(frame, reasonsCue, 14);

  const amber = TONE_STYLES.amber;
  const cyan = TONE_STYLES.cyan;
  const emerald = TONE_STYLES.emerald;
  const rose = TONE_STYLES.rose;

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="thud-low" from={datacenterCue} volume={0.28} />
      <Sfx name="pop-in" from={laptopCue} volume={0.32} />
      <Sfx name="error-buzz" from={zippingCue} volume={0.28} />
      <Sfx name="chime-positive" from={knowledgeCue} durationInFrames={42} volume={0.28} />
      <Sfx name="data-blip" from={studentCue} volume={0.26} />
      <Sfx name="marker-draw" from={reasonsCue} volume={0.26} />

      <SceneBeat window={w1}>
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "12px 0 8px",
          }}
        >
          {/* Crisp Single-Line Title */}
          <div style={{ textAlign: "center" }}>
            <h1
              style={{
                margin: 0,
                fontFamily: TOKENS.fonts.display,
                fontSize: 66,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              AI Distillation
            </h1>
          </div>

          {/* Open-Canvas Architectural Scale Contrast */}
          <div style={{ position: "relative", width: 1760, height: 610, margin: "0 auto" }}>
            {/* Connecting SVG Layer */}
            <svg
              width={1760}
              height={610}
              viewBox="0 0 1760 610"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              {/* Soft background guide track */}
              <line
                x1={560}
                y1={285}
                x2={1200}
                y2={285}
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={2}
                strokeDasharray="8 8"
              />

              {/* Three parallel behavior-transfer beams */}
              <SvgLink
                x1={560}
                y1={235}
                x2={1195}
                y2={255}
                progress={beamProgress}
                tone="amber"
                strokeWidth={3}
                arrow
                opacity={0.75}
              />
              <SvgLink
                x1={560}
                y1={285}
                x2={1195}
                y2={285}
                progress={beamProgress}
                tone="cyan"
                strokeWidth={4.5}
                arrow
              />
              <SvgLink
                x1={560}
                y1={335}
                x2={1195}
                y2={315}
                progress={beamProgress}
                tone="emerald"
                strokeWidth={3}
                arrow
                opacity={0.8}
              />

              {frame >= studentCue ? (
                <>
                  <SvgPacket
                    x1={560}
                    y1={235}
                    x2={1195}
                    y2={255}
                    progress={packetLoop}
                    tone="amber"
                    radius={7}
                    label="Logits"
                  />
                  <SvgPacket
                    x1={560}
                    y1={285}
                    x2={1195}
                    y2={285}
                    progress={packetLoop2}
                    tone="cyan"
                    radius={9}
                    label="Reasoning"
                  />
                  <SvgPacket
                    x1={560}
                    y1={335}
                    x2={1195}
                    y2={315}
                    progress={packetLoop}
                    tone="emerald"
                    radius={7}
                    label="Habits"
                  />
                </>
              ) : null}
            </svg>

            {/* LEFT: Frontier Datacenter Teacher Rack */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 40,
                width: 480,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                opacity: 0.42 + rackActive * 0.58,
              }}
            >
              <Pill tone="amber" size="md">
                <Server size={18} />
                FRONTIER TEACHER
              </Pill>

              {/* Custom GPU Cluster Rack SVG */}
              <div
                style={{
                  position: "relative",
                  width: 390,
                  height: 310,
                  borderRadius: 28,
                  background:
                    rackActive > 0.2
                      ? `radial-gradient(circle at 50% 40%, ${amber.glow}, rgba(28, 40, 66, 0.72) 72%)`
                      : "rgba(28, 40, 66, 0.45)",
                  border: `2px solid ${rackActive > 0.2 ? amber.border : TOKENS.colors.border}`,
                  boxShadow: rackActive > 0.2 ? `0 0 46px ${amber.glow}` : "none",
                  padding: "24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                {[0, 1, 2, 3].map((row) => (
                  <div
                    key={row}
                    style={{
                      height: 48,
                      borderRadius: 12,
                      backgroundColor: "rgba(15, 23, 42, 0.78)",
                      border: `1px solid ${rackActive > 0.2 ? amber.border : "rgba(255,255,255,0.08)"}`,
                      padding: "0 16px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Cpu size={18} color={amber.main} />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        NODE-0{row + 1} · 2× H100
                      </span>
                    </div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {[0, 1, 2].map((led) => (
                        <span
                          key={led}
                          style={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            backgroundColor: amber.main,
                            opacity:
                              0.45 +
                              0.55 *
                                Math.abs(Math.sin((frame + row * 11 + led * 7) * 0.14)),
                          }}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ textAlign: "center" }}>
                <AnimatedNumber
                  to={671}
                  progress={rackActive}
                  suffix="B"
                  tone="amber"
                  size={54}
                />
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  parameters · Datacenter Rack
                </div>
              </div>

              {/* Same Math Puzzle Solved */}
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: "rgba(245, 158, 11, 0.12)",
                  border: `1px solid ${amber.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                <span>∫ x·eˣ dx = (x−1)eˣ</span>
                <Check size={18} color={emerald.main} strokeWidth={3} />
              </div>
            </div>

            {/* CENTER OVERLAY: .ZIP Myth Crossed Out → Behavior Transfer Badge */}
            <div
              style={{
                position: "absolute",
                left: 690,
                top: 165,
                width: 380,
                height: 240,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* ZIP Myth Badge (visible until knowledgeCue) */}
              {zipFadeOut > 0.02 ? (
                <div
                  style={{
                    position: "relative",
                    opacity: (0.45 + (frame >= zippingCue ? 0.55 : 0)) * zipFadeOut,
                    padding: "20px 30px",
                    borderRadius: 22,
                    backgroundColor: frame >= zippingCue ? rose.bg : "rgba(28, 40, 66, 0.6)",
                    border: `2px solid ${frame >= zippingCue ? rose.border : TOKENS.colors.border}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 28,
                      fontWeight: 800,
                      color: frame >= zippingCue ? rose.main : TOKENS.colors.textSecondary,
                    }}
                  >
                    weights.zip
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 17,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    Not file compression
                  </span>

                  {frame >= zippingCue ? (
                    <div
                      style={{
                        position: "absolute",
                        inset: -10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transform: `scale(${interpolate(zipStrike, [0, 1], [1.6, 1])})`,
                        opacity: zipStrike,
                      }}
                    >
                      <X size={118} color={rose.main} strokeWidth={3.2} />
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Knowledge Distillation Core Badge (activates on knowledgeCue) */}
              {beamProgress > 0.05 ? (
                <div
                  style={{
                    position: "absolute",
                    opacity: beamProgress,
                    transform: `translateY(${interpolate(beamProgress, [0, 1], [14, 0])}px)`,
                    padding: "12px 24px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.background,
                    border: `2px solid ${cyan.main}`,
                    boxShadow: `0 0 32px ${cyan.glow}`,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    color: cyan.main,
                  }}
                >
                  <Sparkles size={20} color={emerald.main} />
                  KNOWLEDGE DISTILLATION
                </div>
              ) : null}
            </div>

            {/* RIGHT: Compact Local Laptop Student */}
            <div
              style={{
                position: "absolute",
                right: 60,
                top: 40,
                width: 480,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
                opacity: 0.42 + laptopActive * 0.58,
              }}
            >
              <Pill tone="cyan" size="md">
                <Laptop size={18} />
                NIMBLE STUDENT
              </Pill>

              {/* Compact Laptop Visual */}
              <div
                style={{
                  width: 390,
                  height: 310,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 310,
                    height: 206,
                    borderRadius: "20px 20px 8px 8px",
                    background:
                      laptopActive > 0.2
                        ? `radial-gradient(circle at 50% 45%, ${cyan.glow}, rgba(23, 33, 56, 0.9) 74%)`
                        : "rgba(23, 33, 56, 0.65)",
                    border: `2.5px solid ${laptopActive > 0.2 ? cyan.main : TOKENS.colors.border}`,
                    boxShadow: laptopActive > 0.2 ? `0 0 42px ${cyan.glow}` : "none",
                    padding: 22,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      color: cyan.main,
                    }}
                  >
                    <span>LOCAL RUNTIME</span>
                    <span style={{ color: emerald.main }}>● 100× SMALLER</span>
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      lineHeight: 1.5,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <div>&gt; solve(math_puzzle)</div>
                    <div style={{ color: cyan.main }}>step 1: by parts u=x</div>
                    <div style={{ color: emerald.main }}>✓ verified: (x−1)eˣ</div>
                  </div>
                </div>
                {/* Laptop Base */}
                <div
                  style={{
                    width: 374,
                    height: 18,
                    borderRadius: "2px 2px 14px 14px",
                    backgroundColor: "#2B3C5E",
                    border: `1.5px solid ${laptopActive > 0.2 ? cyan.border : TOKENS.colors.border}`,
                  }}
                />
              </div>

              <div style={{ textAlign: "center" }}>
                <AnimatedNumber
                  to={7}
                  progress={laptopActive}
                  suffix="B"
                  tone="cyan"
                  size={54}
                />
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  parameters · Runs on Laptop
                </div>
              </div>

              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "8px 18px",
                  borderRadius: 999,
                  backgroundColor: emerald.bg,
                  border: `1px solid ${emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                <span>∫ x·eˣ dx = (x−1)eˣ</span>
                <Check size={18} color={emerald.main} strokeWidth={3} />
              </div>
            </div>
          </div>

          {/* Handwritten Thesis Annotation */}
          <div
            style={{
              textAlign: "center",
              opacity: 0.25 + noteOpacity * 0.75,
              transform: `translateY(${interpolate(noteOpacity, [0, 1], [10, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 44,
                fontWeight: 700,
                color: emerald.main,
              }}
            >
              “Train a nimble student to imitate how the giant thinks, guesses, and reasons.”
            </span>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
