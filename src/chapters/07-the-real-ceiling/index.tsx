import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, Bot, CheckCircle2, ShieldCheck } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { NodeBox, SvgPathDraw } from "../../ui/diagrams";
import { clipRange, cueFrame, sceneWindow } from "../../ui/motion";
import { MeterBar, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, glideX, glideY, Reveal, Tag } from "../shared";

export const RealCeilingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);

  // P16 cues
  const comprehensionCue = cueFrame(clipA, "comprehension", 218, chapter.startFrame);
  const driftingCue = cueFrame(clipA, "drifting", 418, chapter.startFrame);
  const midnightCue = cueFrame(clipA, "midnight", 556, chapter.startFrame);
  const dexCue = cueFrame(clipA, "Dex", 697, chapter.startFrame);
  const surveysCue = cueFrame(clipA, "surveys", 896, chapter.startFrame);

  // P17 cues
  const bluntCue = cueFrame(clipB, "blunt", 164, chapter.startFrame);
  const upgradesCue = cueFrame(clipB, "upgrades", 364, chapter.startFrame);
  const migrationsCue = cueFrame(clipB, "migrations", 394, chapter.startFrame);
  const flakyCue = cueFrame(clipB, "flaky", 419, chapter.startFrame);
  const novelCue = cueFrame(clipB, "Novel", 677, chapter.startFrame);
  const securityCue = cueFrame(clipB, "security", 721, chapter.startFrame);
  const ambiguousCue = cueFrame(clipB, "ambiguous", 791, chapter.startFrame);
  const thoughtfulCue = cueFrame(clipB, "thoughtful", 949, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end);
  const windowB = sceneWindow(frame, beatB.start, beatB.end, { keepAtEnd: true });

  // P16 motion: dead-center meters panel (left: 350, w: 980) glides smoothly to left: 40 on "Dex"
  const testsPercent = interpolate(easeBetween(frame, beatA.start + 14, comprehensionCue + 60), [0, 1], [0, 100]);
  const modelPercent = interpolate(easeBetween(frame, driftingCue, driftingCue + 115), [0, 1], [86, 24]);
  const metersX = glideX(frame, dexCue, dexCue + 36, -310);
  const metersScale = interpolate(easeBetween(frame, dexCue, dexCue + 36), [0, 1], [1, 0.88]);

  // P17 motion: hero question glides cleanly to top anchor on "blunt"
  const questionY = glideY(frame, bluntCue, bluntCue + 36, -285);
  const questionScale = interpolate(easeBetween(frame, bluntCue, bluntCue + 36), [0, 1], [1, 0.68]);

  const l34Items = [
    { text: "Dependency upgrades", cue: upgradesCue },
    { text: "Schema migrations", cue: migrationsCue },
    { text: "Flaky-test repairs", cue: flakyCue },
  ];
  const l23Items = [
    { text: "Core product logic", cue: novelCue },
    { text: "Auth & security flows", cue: securityCue },
    { text: "Architecture bets", cue: ambiguousCue },
  ];

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={comprehensionCue} volume={0.3} />
      <Sfx name="scale-down" from={driftingCue} volume={0.26} />
      <Sfx name="error-buzz" from={midnightCue} volume={0.28} />
      <Sfx name="slide" from={dexCue} volume={0.24} />
      <Sfx name="pop-in" from={surveysCue} volume={0.24} />
      <Sfx name="slide" from={bluntCue} volume={0.24} />
      <Sfx name="chime-positive" from={upgradesCue} volume={0.28} />
      <Sfx name="pop-in" from={novelCue} volume={0.28} />
      <Sfx name="marker-draw" from={thoughtfulCue} volume={0.26} />

      {/* ---------- P16: comprehension debt (spacious thesis) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1680 }}>
            <SectionTitle
              eyebrow="THE HIDDEN COST OF LIGHTS-OFF ENGINEERING"
              title="The Hidden Cost: Comprehension Debt"
              tone="amber"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Dead-center meters panel (left: 350, w: 980) -> glides cleanly left on "Dex" */}
          <div
            style={{
              position: "absolute",
              left: 350,
              top: 175,
              width: 980,
              transform: `translateX(${metersX}px) scale(${metersScale})`,
              transformOrigin: "left top",
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            <div style={{ height: 50, display: "flex", alignItems: "center" }}>
              {frame >= comprehensionCue ? (
                <Reveal frame={frame} fps={fps} start={comprehensionCue} distance={14}>
                  <Tag tone="rose" size={22}>
                    COMPREHENSION DEBT — ADDY OSMANI
                  </Tag>
                </Reveal>
              ) : null}
            </div>

            <div
              style={{
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TOKENS.colors.borderStrong}`,
                boxShadow: "0 18px 42px rgba(0,0,0,0.36)",
                padding: "30px 34px",
                display: "flex",
                flexDirection: "column",
                gap: 32,
              }}
            >
              <MeterBar label="Automated tests passing" percent={testsPercent} tone="emerald" height={32} />
              <MeterBar
                label="Team mental model"
                percent={modelPercent}
                tone={frame >= driftingCue + 40 ? "rose" : "amber"}
                height={32}
              />

              {/* Dedicated alert slot below meters (ZERO overlap with Tests Passing bar!) */}
              {frame >= midnightCue ? (
                <Reveal frame={frame} fps={fps} start={midnightCue} distance={14}>
                  <div
                    style={{
                      borderRadius: 16,
                      backgroundColor: "rgba(251,113,133,0.14)",
                      border: `2px solid ${TOKENS.colors.accentRose}`,
                      boxShadow: `0 0 28px ${TOKENS.colors.accentRoseGlow}`,
                      padding: "16px 22px",
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <AlertTriangle size={26} color={TOKENS.colors.accentRose} style={{ flexShrink: 0 }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 800,
                          color: TOKENS.colors.accentRose,
                        }}
                      >
                        02:14 AM · PRODUCTION INCIDENT
                      </span>
                      <span style={{ fontSize: 20, color: TOKENS.colors.textPrimary }}>
                        All checks are green — nobody understands why the system broke
                      </span>
                    </div>
                  </div>
                </Reveal>
              ) : null}
            </div>

            <div style={{ display: "flex", gap: 14, minHeight: 46 }}>
              {frame >= driftingCue ? (
                <Reveal frame={frame} fps={fps} start={driftingCue} distance={12}>
                  <Tag tone="rose" size={19}>
                    <Bot size={19} /> lines shipped ↑ · human understanding ↓
                  </Tag>
                </Reveal>
              ) : null}
            </div>
          </div>

          {/* Grounded evidence cards enter cleanly on the right (x=980..1640) */}
          {frame >= dexCue ? (
            <div style={{ position: "absolute", left: 980, top: 235, width: 660, display: "flex", flexDirection: "column", gap: 26 }}>
              <Reveal frame={frame} fps={fps} start={dexCue} distance={22}>
                <NodeBox
                  tag="DEX HORTHY · HUMANLAYER"
                  title="“Returned to reading code”"
                  subtitle="green test suites still missed deeper maintainability flaws"
                  tone="amber"
                  glow
                  style={{ height: 185 }}
                />
              </Reveal>
              {frame >= surveysCue ? (
                <Reveal frame={frame} fps={fps} start={surveysCue} distance={22}>
                  <NodeBox
                    tag="SONAR 2026 INDUSTRY SURVEY"
                    title="96% don’t fully trust AI code"
                    subtitle="engineers remain reluctant to ship unreviewed AI output"
                    tone="rose"
                    glow
                    style={{ height: 185 }}
                  />
                </Reveal>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P17: the testability rule / 2x2 decision matrix (full-canvas) ---------- */}
      <SceneBeat window={windowB}>
        <div style={BOX_STYLE}>
          {/* Hero question: dead-center opener, glides cleanly to top anchor on "blunt" */}
          <div
            style={{
              position: "absolute",
              left: 190,
              top: 315,
              width: 1300,
              textAlign: "center",
              transform: `translateY(${questionY}px) scale(${questionScale})`,
              transformOrigin: "center top",
              fontFamily: TOKENS.fonts.display,
              fontSize: 62,
              fontWeight: 800,
              lineHeight: 1.22,
              color: TOKENS.colors.accent,
            }}
          >
            “Can an automated check prove this change is right?”
          </div>

          {frame >= bluntCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={bluntCue}
              distance={22}
              style={{ position: "absolute", left: 310, top: 180, width: 1060, height: 550 }}
            >
              <div style={{ position: "relative", width: "100%", height: "100%" }}>
                {/* 2x2 Autonomy Decision Matrix */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gridTemplateRows: "1fr 1fr",
                    width: "100%",
                    height: "100%",
                    borderRadius: 22,
                    overflow: "hidden",
                    border: `2.5px solid ${TOKENS.colors.borderStrong}`,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    boxShadow: "0 20px 48px rgba(0,0,0,0.42)",
                  }}
                >
                  {/* Top-Left: Low Certainty / High Ambiguity (L2-L3 Human-Reviewed) */}
                  <div
                    style={{
                      backgroundColor: frame >= novelCue ? "rgba(245,158,11,0.10)" : "rgba(255,255,255,0.02)",
                      borderRight: `1.5px solid ${TOKENS.colors.border}`,
                      borderBottom: `1.5px solid ${TOKENS.colors.border}`,
                      padding: "24px 28px",
                    }}
                  >
                    {frame >= novelCue ? (
                      <Reveal frame={frame} fps={fps} start={novelCue} distance={14}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                          <Tag tone="amber" size={19}>
                            <ShieldCheck size={19} /> L2–L3 · HUMAN-REVIEWED
                          </Tag>
                          {l23Items.map((item) =>
                            frame >= item.cue ? (
                              <Reveal key={item.text} frame={frame} fps={fps} start={item.cue} distance={10}>
                                <span style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                                  • {item.text}
                                </span>
                              </Reveal>
                            ) : null
                          )}
                        </div>
                      </Reveal>
                    ) : null}
                  </div>

                  {/* Top-Right: High Certainty / High Ambiguity */}
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.015)",
                      borderBottom: `1.5px solid ${TOKENS.colors.border}`,
                      padding: "24px 28px",
                      display: "flex",
                      alignItems: "flex-start",
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted, lineHeight: 1.45 }}>
                      High ambiguity · strong tests → pilot with guardrails
                    </span>
                  </div>

                  {/* Bottom-Left: Low Certainty / Low Ambiguity */}
                  <div
                    style={{
                      backgroundColor: "rgba(255,255,255,0.015)",
                      borderRight: `1.5px solid ${TOKENS.colors.border}`,
                      padding: "24px 28px",
                      display: "flex",
                      alignItems: "flex-end",
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted, lineHeight: 1.45 }}>
                      Low stakes · weak checks → tighten tests first
                    </span>
                  </div>

                  {/* Bottom-Right: High Certainty / Low Ambiguity (L3-L4 Zone) */}
                  <div
                    style={{
                      backgroundColor: frame >= upgradesCue ? "rgba(52,211,153,0.10)" : "rgba(255,255,255,0.02)",
                      padding: "24px 28px",
                    }}
                  >
                    {frame >= upgradesCue ? (
                      <Reveal frame={frame} fps={fps} start={upgradesCue} distance={14}>
                        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
                          <Tag tone="emerald" size={19}>
                            <CheckCircle2 size={19} /> L3–L4 · HIGH AUTONOMY
                          </Tag>
                          {l34Items.map((item) =>
                            frame >= item.cue ? (
                              <Reveal key={item.text} frame={frame} fps={fps} start={item.cue} distance={10}>
                                <span style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                                  • {item.text}
                                </span>
                              </Reveal>
                            ) : null
                          )}
                        </div>
                      </Reveal>
                    ) : null}
                  </div>
                </div>

                {/* Diagonal decision boundary + centered solid-backed frontier badge on "thoughtful" */}
                {frame >= thoughtfulCue ? (
                  <>
                    <svg
                      width={1060}
                      height={550}
                      viewBox="0 0 1060 550"
                      style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
                    >
                      <SvgPathDraw
                        d="M 28 522 L 1032 28"
                        progress={easeBetween(frame, thoughtfulCue, thoughtfulCue + 50)}
                        tone="cyan"
                        strokeWidth={5}
                      />
                    </svg>
                    <div
                      style={{
                        position: "absolute",
                        left: 530,
                        top: 275,
                        transform: "translate(-50%, -50%)",
                      }}
                    >
                      <Reveal frame={frame} fps={fps} start={thoughtfulCue + 20} distance={10}>
                        <span
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            padding: "10px 24px",
                            borderRadius: 999,
                            backgroundColor: TOKENS.colors.background,
                            border: `2.5px solid ${TOKENS.colors.accent}`,
                            boxShadow: `0 0 32px ${TOKENS.colors.accentGlow}, 0 8px 24px rgba(0,0,0,0.55)`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: TOKENS.colors.accent,
                            whiteSpace: "nowrap",
                          }}
                        >
                          Match autonomy to verification certainty
                        </span>
                      </Reveal>
                    </div>
                  </>
                ) : null}

                {/* X-axis label cleanly below matrix */}
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: -44,
                    width: "100%",
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  VERIFICATION CERTAINTY: LOW → HIGH
                </div>

                {/* Y-axis label positioned flush 42px left of the matrix border (center = -222 + 180 = -42) */}
                <div
                  style={{
                    position: "absolute",
                    left: -222,
                    top: 262,
                    width: 360,
                    textAlign: "center",
                    transform: "rotate(-90deg)",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.textSecondary,
                    whiteSpace: "nowrap",
                  }}
                >
                  AMBIGUITY: LOW → HIGH →
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
