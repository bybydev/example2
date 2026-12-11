import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Card, MeterBar, Pill, SceneBeat, StackedBar } from "../../ui/primitives";
import { CodePanel, SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const GRID_NEEDLE = 37;

export const NaiveFixesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip11 = clips[0];
  const clip12 = clips[1];
  const b11 = clipRange(clip11, chapter.startFrame, 0, chapter.durationInFrames);
  const b12 = clipRange(clip12, chapter.startFrame, 0, chapter.durationInFrames);

  const reflectionCue = cueFrame(clip11, "reflection", 167, chapter.startFrame);
  const pinpointedCue = cueFrame(clip11, "pinpointed", 527, chapter.startFrame);
  const sprawlingCue = cueFrame(clip11, "sprawling", 760, chapter.startFrame);
  const dramaticallyCue = cueFrame(clip11, "dramatically", 907, chapter.startFrame);

  const snapshotsCue = cueFrame(clip12, "snapshots", 121, chapter.startFrame);
  const localCue = cueFrame(clip12, "local", 428, chapter.startFrame);
  const policyCue = cueFrame(clip12, "policy", 710, chapter.startFrame);
  const invalidatingCue = cueFrame(clip12, "invalidating", 766, chapter.startFrame);

  const w11 = sceneWindow(frame, b11.start, b11.end);
  const w12 = sceneWindow(frame, b12.start, b12.end, { keepAtEnd: true });

  const reflectionP = springAt(frame, fps, reflectionCue);
  const pinpointP = progressBetween(frame, pinpointedCue, pinpointedCue + 55);
  const sprawlP = springAt(frame, fps, sprawlingCue);
  const dramP = springAt(frame, fps, dramaticallyCue);

  const snapP = progressBetween(frame, snapshotsCue, snapshotsCue + 60);
  const localP = springAt(frame, fps, localCue);
  const policyP = springAt(frame, fps, policyCue);
  const replayP = progressBetween(frame, invalidatingCue, invalidatingCue + 90);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={reflectionCue} volume={0.32} />
      <Sfx name="thud-low" from={pinpointedCue} volume={0.34} />
      <Sfx name="data-blip" from={sprawlingCue} volume={0.32} />
      <Sfx name="marker-draw" from={dramaticallyCue} durationInFrames={40} volume={0.3} />
      <Sfx name="slide" from={snapshotsCue} volume={0.28} />
      <Sfx name="pop-in" from={localCue} volume={0.32} />
      <Sfx name="error-buzz" from={policyCue} volume={0.34} />
      <Sfx name="glitch-short" from={invalidatingCue} volume={0.34} />

      {/* ---- P11: self-grading blind spot ---- */}
      <SceneBeat window={w11}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 40, top: 70, width: 820 }}>
            <Pill tone="amber" size="lg">
              INTUITIVE PATCH 1 · “DOUBLE-CHECK YOUR WORK”
            </Pill>
            {reflectionP > 0.01 ? (
              <div style={{ opacity: reflectionP, marginTop: 26 }}>
                <Card tone="amber" padding={24}>
                  <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                    <div
                      style={{
                        width: 150,
                        height: 92,
                        borderRadius: 16,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `2px solid ${AMBER}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 800, color: TOKENS.colors.textPrimary }}>Agent</span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: AMBER }}>grades itself</span>
                    </div>
                    <svg width={210} height={120} viewBox="0 0 210 120">
                      <SvgPathDraw
                        d="M 30 95 C 30 25, 180 25, 180 95 C 180 118, 120 122, 88 112"
                        progress={reflectionP}
                        tone="amber"
                        strokeWidth={3.5}
                      />
                      <polygon points="76,106 96,116 78,124" fill={AMBER} />
                    </svg>
                    <div
                      style={{
                        width: 200,
                        height: 92,
                        borderRadius: 16,
                        backgroundColor: TOKENS.colors.surfaceElevated,
                        border: `2px solid ${TOKENS.colors.borderStrong}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 22, fontWeight: 800, color: TOKENS.colors.textPrimary }}>LLM judge</span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>reads transcript</span>
                    </div>
                  </div>
                  <div style={{ marginTop: 16, fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                    reflection loop ↺ same agent, same blind spot
                  </div>
                </Card>
                <div style={{ marginTop: 22, opacity: reflectionP, transform: `translateY(${interpolate(reflectionP, [0, 1], [24, 0])}px)` }}>
                  <CodePanel
                    title="frontier judge · scanning the trace"
                    badge="100 STEPS"
                    tone="amber"
                    lines={[
                      { text: "  step 001 · read repo ✓", tone: "neutral" },
                      { text: "  step 018 · assumption: schema v1", tone: "amber", highlight: true },
                      { text: "  step 042 · migration applied", tone: "neutral" },
                      { text: "  step 077 · tests still green?", tone: "neutral" },
                      { text: "  step 100 · “done” declared", tone: "neutral" },
                    ]}
                    revealProgress={reflectionP}
                    fontSize={19}
                  />
                </div>
              </div>
            ) : null}
          </div>

          <div style={{ position: "absolute", right: 40, top: 70, width: 780 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                First-mistake localization
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textMuted }}>Traverse benchmark</span>
            </div>
            <div style={{ position: "relative", marginTop: 26, display: "flex", flexDirection: "column", gap: 30 }}>
              <MeterBar label="Gemini 3.1 Pro · SWE-bench" percent={26.8 * pinpointP} tone="amber" valueLabel={`${(26.8 * pinpointP).toFixed(1)}%`} />
              <MeterBar label="GPT-5.5 · TerminalBench" percent={32.3 * pinpointP} tone="amber" valueLabel={`${(32.3 * pinpointP).toFixed(1)}%`} />
              <div
                style={{
                  position: "absolute",
                  left: `33%`,
                  top: 34,
                  bottom: 4,
                  borderLeft: `2.5px dashed ${ROSE}`,
                  opacity: pinpointP,
                }}
              />
              <div style={{ position: "absolute", left: "33%", top: -36, transform: "translateX(10px)", fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: ROSE, opacity: pinpointP }}>
                33% ceiling
              </div>
            </div>
            <div style={{ marginTop: 30, opacity: sprawlP }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary, marginBottom: 12 }}>
                100-step trace — one quiet poisoned assumption
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 34px)", gap: 7 }}>
                {Array.from({ length: 100 }, (_, i) => (
                  <div
                    key={i}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 7,
                      backgroundColor: i === GRID_NEEDLE ? ROSE : "rgba(255,255,255,0.09)",
                      border: `1.5px solid ${i === GRID_NEEDLE ? ROSE : TOKENS.colors.border}`,
                      boxShadow: i === GRID_NEEDLE ? `0 0 16px ${TONE_STYLES.rose.glow}` : "none",
                      opacity: 0.35 + 0.65 * springAt(frame, fps, stagger(sprawlingCue, i, 1)),
                    }}
                  />
                ))}
              </div>
              {dramP > 0.01 ? (
                <div
                  style={{
                    marginTop: 18,
                    opacity: dramP,
                    transform: `scale(${interpolate(dramP, [0, 1], [0.85, 1])})`,
                    alignSelf: "flex-start",
                    border: `3px solid ${ROSE}`,
                    borderRadius: 14,
                    padding: "10px 20px",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 900,
                    color: ROSE,
                    backgroundColor: "rgba(251,113,133,0.1)",
                  }}
                >
                  NEEDLE-IN-A-TRAJECTORY BLINDNESS
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ---- P12: replayed plans ---- */}
      <SceneBeat window={w12}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 40, top: 50 }}>
            <Pill tone="amber" size="lg">
              INTUITIVE PATCH 2 · DISK CHECKPOINTS
            </Pill>
          </div>

          <div style={{ position: "absolute", left: 40, top: 170, width: 800 }}>
            <div style={{ display: "flex", gap: 18, alignItems: "stretch" }}>
              <div
                style={{
                  flex: 1,
                  height: 190,
                  borderRadius: 18,
                  backgroundColor: frame >= snapshotsCue ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                  border: `2.5px solid ${frame >= snapshotsCue ? EMERALD : ROSE}`,
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 27, fontWeight: 800, color: frame >= snapshotsCue ? EMERALD : ROSE }}>
                  {frame >= snapshotsCue ? "Workspace restored ✓" : "Crashed workspace ✕"}
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  {frame >= snapshotsCue ? "disk rewound to last snapshot" : "tool call corrupted a file"}
                </span>
              </div>
              <svg width={170} height={190} viewBox="0 0 170 190">
                <SvgLink x1={150} y1={95} x2={20} y2={95} progress={snapP} tone="cyan" arrow strokeWidth={4} />
                <text x={85} y={70} textAnchor="middle" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
                  REWIND
                </text>
              </svg>
              <div
                style={{
                  width: 240,
                  height: 190,
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `2px solid ${TOKENS.colors.borderStrong}`,
                  padding: 20,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>Git snapshot</span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted, marginTop: 8 }}>checkpoint ✓ clean</span>
              </div>
            </div>

            {policyP > 0.01 ? (
              <div style={{ marginTop: 26, display: "flex", flexDirection: "column", gap: 14, opacity: policyP }}>
                <div
                  style={{
                    height: 104,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2.5px solid ${AMBER}`,
                    boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}`,
                    padding: "0 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: AMBER }}>HIGH-LEVEL PLAN / POLICY</span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: ROSE }}>POISONED — outside snapshot ✕</span>
                </div>
                <div style={{ textAlign: "center", fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                  ↓ checkpoint restores only what is below ↓
                </div>
                <div
                  style={{
                    height: 104,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2.5px solid ${CYAN}`,
                    padding: "0 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: CYAN }}>DISK STATE</span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: EMERALD }}>rewinds cleanly ✓</span>
                </div>
              </div>
            ) : null}
          </div>

          <div style={{ position: "absolute", right: 40, top: 170, width: 780 }}>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary, marginBottom: 18 }}>
              Would a checkpoint alone fix it?
            </div>
            {localP > 0.01 ? (
              <div style={{ opacity: localP }}>
                <StackedBar
                  headerLeft="arXiv:2611.13254 · 95 FAILED RUNS"
                  headerRight="checkpoint alone?"
                  borderTone="amber"
                  height={150}
                  segments={[
                    { label: "35 FIXED", sublabel: "local checkpoint", widthPct: 36.8 * localP, tone: "emerald" },
                    { label: "56 PLAN FAULTS", sublabel: "restore replays error", widthPct: 58.9 * localP, tone: "rose" },
                  ]}
                />
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 14 }}>
                  backups help when a file breaks — not when the plan is wrong
                </div>
              </div>
            ) : null}

            {replayP > 0.01 ? (
              <div style={{ marginTop: 40, opacity: replayP }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: ROSE, marginBottom: 12 }}>
                  REPLAY: SAME PLAN → SAME DERAILMENT
                </div>
                <svg width={780} height={250} viewBox="0 0 780 250">
                  <line x1={30} y1={60} x2={750} y2={60} stroke={EMERALD} strokeWidth={6} strokeLinecap="round" />
                  <circle cx={180} cy={60} r={13} fill={AMBER} />
                  <text x={180} y={96} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                    rewound agent
                  </text>
                  <SvgPathDraw d="M 180 60 C 420 70, 500 170, 740 185" progress={replayP} tone="rose" strokeWidth={6} />
                  <text x={560} y={150} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                    identical derailment ↺
                  </text>
                </svg>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
