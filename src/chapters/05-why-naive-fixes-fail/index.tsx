import React from "react";
import { RotateCcw, Search, ShieldAlert } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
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

const NEEDLE_IDX = 17; // Step 18 (0-based 17) inside 100-step 20x5 trace

export const NaiveFixesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip11 = clips[0];
  const clip12 = clips[1];
  const b11 = clipRange(clip11, chapter.startFrame, 0, chapter.durationInFrames);
  const b12 = clipRange(clip12, chapter.startFrame, 0, chapter.durationInFrames);

  // P11 cues
  const reflectionCue = cueFrame(clip11, "reflection", 167, chapter.startFrame);
  const inspectCue = cueFrame(clip11, "inspect", 308, chapter.startFrame);
  const pinpointedCue = cueFrame(clip11, "pinpointed", 527, chapter.startFrame);
  const sprawlingCue = cueFrame(clip11, "sprawling", 760, chapter.startFrame);
  const singleCue = cueFrame(clip11, "single", 813, chapter.startFrame);

  // P12 cues
  const snapshotsCue = cueFrame(clip12, "snapshots", 121, chapter.startFrame);
  const catchCue = cueFrame(clip12, "catch", 327, chapter.startFrame);
  const localCue = cueFrame(clip12, "local", 428, chapter.startFrame);
  const policyCue = cueFrame(clip12, "policy", 710, chapter.startFrame);
  const invalidatingCue = cueFrame(clip12, "invalidating", 766, chapter.startFrame);

  const w11 = sceneWindow(frame, b11.start, b11.end);
  const w12 = sceneWindow(frame, b12.start, b12.end, { keepAtEnd: true });

  // P11 motion
  const reflectionP = springAt(frame, fps, reflectionCue);
  const inspectP = springAt(frame, fps, inspectCue);
  const pinpointEnterP = springAt(frame, fps, pinpointedCue);
  const pinpointBarP = progressBetween(frame, pinpointedCue + 6, pinpointedCue + 58);
  const sprawlP = springAt(frame, fps, sprawlingCue);
  const singleP = springAt(frame, fps, singleCue);
  const needlePulse = pulse(frame, singleCue, 42);

  // P12 motion
  const snapP = progressBetween(frame, snapshotsCue, snapshotsCue + 54);
  const catchP = springAt(frame, fps, catchCue);
  const localP = springAt(frame, fps, localCue);
  const policyP = springAt(frame, fps, policyCue);
  const replayP = progressBetween(frame, invalidatingCue, invalidatingCue + 78);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={reflectionCue} volume={0.3} />
      <Sfx name="click-subtle" from={inspectCue} volume={0.26} />
      <Sfx name="thud-low" from={pinpointedCue} volume={0.34} />
      <Sfx name="data-blip" from={sprawlingCue} volume={0.3} />
      <Sfx name="marker-draw" from={singleCue} durationInFrames={40} volume={0.3} />
      <Sfx name="slide" from={snapshotsCue} volume={0.28} />
      <Sfx name="ping-radar" from={catchCue} volume={0.26} />
      <Sfx name="pop-in" from={localCue} volume={0.32} />
      <Sfx name="error-buzz" from={policyCue} volume={0.34} />
      <Sfx name="glitch-short" from={invalidatingCue} volume={0.34} />

      {/* ---- P11: Self-Grading Blind Spot ---- */}
      <SceneBeat window={w11}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left column (starts centered via translateX 440, glides smoothly to left=40 on "pinpointed") */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 64,
              width: 800,
              transform: `translateX(${interpolate(pinpointEnterP, [0, 1], [440, 0])}px)`,
            }}
          >
            <Pill tone="amber" size="lg">
              INTUITIVE PATCH 1 · SELF-CRITIQUE &amp; LLM JUDGES
            </Pill>

            {/* Agent + Reflection Loop + Frontier Judge card (always alive from frame 0) */}
            <div style={{ marginTop: 24 }}>
              <Card tone="amber" padding={24}>
                <div style={{ position: "relative", height: 158 }}>
                  {/* Agent Box */}
                  <div
                    style={{
                      position: "absolute",
                      left: 16,
                      top: 44,
                      width: 240,
                      height: 98,
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2.5px solid ${AMBER}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      Coding Agent
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: AMBER, marginTop: 3 }}>
                      {reflectionP > 0.2 ? "“double-check work”" : "running long trace"}
                    </span>
                  </div>

                  {/* Self-reflection loop SVG curving cleanly OVER Agent + arrow to Judge */}
                  <svg width={752} height={158} viewBox="0 0 752 158" style={{ position: "absolute", inset: 0 }}>
                    {reflectionP > 0.01 ? (
                      <>
                        {/* Self-loop arching over top of Agent box (x: 80 -> 190) */}
                        <SvgPathDraw
                          d="M 190 42 C 190 4, 82 4, 82 36"
                          progress={reflectionP}
                          tone="amber"
                          strokeWidth={3.5}
                        />
                        {reflectionP > 0.85 ? (
                          <polygon points="75,32 89,32 82,44" fill={AMBER} />
                        ) : null}
                        <text
                          x={136}
                          y={16}
                          textAnchor="middle"
                          fill={AMBER}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={14}
                          fontWeight={800}
                          opacity={reflectionP}
                        >
                          SELF-CRITIQUE ↺
                        </text>
                      </>
                    ) : null}

                    {inspectP > 0.01 ? (
                      <>
                        <SvgLink x1={262} y1={93} x2={466} y2={93} progress={inspectP} tone="cyan" strokeWidth={3} arrow />
                        <text
                          x={364}
                          y={78}
                          textAnchor="middle"
                          fill={CYAN}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={15}
                          fontWeight={700}
                          opacity={inspectP}
                        >
                          100-step log
                        </text>
                      </>
                    ) : null}
                  </svg>

                  {/* Separate LLM Judge Box (enters on "inspect") */}
                  {inspectP > 0.01 ? (
                    <div
                      style={{
                        position: "absolute",
                        left: 472,
                        top: 44,
                        width: 260,
                        height: 98,
                        borderRadius: 16,
                        backgroundColor: TOKENS.colors.surfaceElevated,
                        border: `2px solid ${CYAN}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: inspectP,
                        transform: `translateX(${interpolate(inspectP, [0, 1], [24, 0])}px)`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <Search size={20} color={CYAN} />
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                          LLM Judge
                        </span>
                      </div>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                        inspects full transcript
                      </span>
                    </div>
                  ) : null}
                </div>

                <div style={{ marginTop: 10, fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                  {inspectP > 0.2
                    ? "both approaches struggle to isolate the earliest silent fault"
                    : "intuitive fix: ask the model to review its own reasoning"}
                </div>
              </Card>
            </div>

            {/* Transcript CodePanel (enters on "inspect") */}
            {inspectP > 0.01 ? (
              <div
                style={{
                  marginTop: 22,
                  opacity: inspectP,
                  transform: `translateY(${interpolate(inspectP, [0, 1], [20, 0])}px)`,
                }}
              >
                <CodePanel
                  title="trajectory_trace.log · frontier judge scan"
                  badge="100 STEPS"
                  tone="amber"
                  lines={[
                    { text: "  step 001 · inspect repo structure ✓", tone: "neutral" },
                    { text: "  step 018 · silent assumption: schema_v1", tone: "amber", highlight: true },
                    { text: "  step 042 · migration generated from v1", tone: "neutral" },
                    { text: "  step 077 · tests patched to pass", tone: "neutral" },
                    { text: "  step 100 · agent declares “complete”", tone: "neutral" },
                  ]}
                  revealProgress={inspectP}
                  fontSize={19}
                />
              </div>
            ) : null}
          </div>

          {/* Right column: Traverse Localization Bars + Compact 20x5 Needle Grid (ONLY mounts on "pinpointed"!) */}
          {pinpointEnterP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 896,
                top: 64,
                width: 824,
                opacity: pinpointEnterP,
                transform: `translateX(${interpolate(pinpointEnterP, [0, 1], [48, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  First-Mistake Localization
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                  Traverse benchmark
                </span>
              </div>

              {/* MeterBars + clean non-colliding 33% ceiling line */}
              <div
                style={{
                  position: "relative",
                  marginTop: 24,
                  paddingBottom: 34,
                  display: "flex",
                  flexDirection: "column",
                  gap: 24,
                }}
              >
                <MeterBar
                  label="Gemini 3.1 Pro · SWE-bench"
                  percent={26.8 * pinpointBarP}
                  tone="amber"
                  valueLabel={`${(26.8 * pinpointBarP).toFixed(1)}%`}
                />
                <MeterBar
                  label="GPT-5.5 · TerminalBench"
                  percent={32.3 * pinpointBarP}
                  tone="amber"
                  valueLabel={`${(32.3 * pinpointBarP).toFixed(1)}%`}
                />
                {/* Dashed 33% vertical ceiling line */}
                <div
                  style={{
                    position: "absolute",
                    left: "33%",
                    top: 32,
                    bottom: 24,
                    borderLeft: `2.5px dashed ${ROSE}`,
                    opacity: pinpointBarP,
                  }}
                />
                {/* Label positioned cleanly BELOW the bars (zero collision with title!) */}
                <div
                  style={{
                    position: "absolute",
                    left: "33%",
                    bottom: 0,
                    transform: "translateX(-50%)",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    color: ROSE,
                    opacity: pinpointBarP,
                    whiteSpace: "nowrap",
                  }}
                >
                  ▲ 33% ceiling (1 in 3)
                </div>
              </div>

              {/* Compact 20x5 100-step trace grid (height: 174px — fits comfortably inside 880!) */}
              {sprawlP > 0.01 ? (
                <div
                  style={{
                    marginTop: 26,
                    opacity: sprawlP,
                    transform: `translateY(${interpolate(sprawlP, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TOKENS.colors.border}`,
                    borderRadius: 18,
                    padding: "20px 24px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginBottom: 14 }}>
                    <span>100-STEP TRACE · SPOT STEP #18</span>
                    <span style={{ color: ROSE, fontWeight: 800 }}>1 poisoned step / 100</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(20, 32px)", gap: 7 }}>
                    {Array.from({ length: 100 }, (_, i) => {
                      const isNeedle = i === NEEDLE_IDX;
                      const cellP = springAt(frame, fps, stagger(sprawlingCue, Math.floor(i / 4), 1));
                      return (
                        <div
                          key={i}
                          style={{
                            width: 32,
                            height: 32,
                            borderRadius: 6,
                            backgroundColor: isNeedle ? ROSE : "rgba(255,255,255,0.08)",
                            border: `1.5px solid ${isNeedle ? ROSE : TOKENS.colors.border}`,
                            boxShadow: isNeedle
                              ? `0 0 ${14 + needlePulse * 14}px ${TONE_STYLES.rose.glow}`
                              : "none",
                            opacity: cellP,
                          }}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : null}

              {/* Stamp enters on "single" (5.8s remaining) */}
              {singleP > 0.01 ? (
                <div
                  style={{
                    marginTop: 22,
                    opacity: singleP,
                    transform: `scale(${interpolate(singleP, [0, 1], [0.9, 1])})`,
                    transformOrigin: "left center",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 12,
                    border: `2.5px solid ${ROSE}`,
                    borderRadius: 14,
                    padding: "12px 22px",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 900,
                    color: ROSE,
                    backgroundColor: TONE_STYLES.rose.bg,
                  }}
                >
                  <ShieldAlert size={24} color={ROSE} />
                  <span>NEEDLE-IN-A-TRAJECTORY BLINDNESS</span>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P12: Why Naive Checkpoints Replay Poisoned Plans ---- */}
      <SceneBeat window={w12}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left column (starts centered via translateX 440, glides to left=40 on "local") */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 56,
              width: 800,
              transform: `translateX(${interpolate(localP, [0, 1], [440, 0])}px)`,
            }}
          >
            <Pill tone="amber" size="lg">
              INTUITIVE PATCH 2 · AUTOMATIC DISK CHECKPOINTS
            </Pill>

            {/* Rewind diagram */}
            <div style={{ display: "flex", alignItems: "center", marginTop: 26 }}>
              <div
                style={{
                  width: 340,
                  height: 176,
                  borderRadius: 18,
                  backgroundColor: snapP > 0.55 ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                  border: `2.5px solid ${snapP > 0.55 ? EMERALD : ROSE}`,
                  padding: "20px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: snapP > 0.55 ? EMERALD : ROSE }}>
                  {snapP > 0.55 ? "Workspace Restored ✓" : "Crashed Workspace ✕"}
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  {snapP > 0.55 ? "disk rewound to clean state" : "tool call corrupted a file"}
                </span>
              </div>

              <svg width={180} height={176} viewBox="0 0 180 176">
                <SvgLink x1={164} y1={88} x2={16} y2={88} progress={snapP} tone="cyan" arrow strokeWidth={4} />
                <text x={90} y={64} textAnchor="middle" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800} opacity={snapP > 0.05 ? 1 : 0}>
                  REWIND
                </text>
              </svg>

              <div
                style={{
                  width: 280,
                  height: 176,
                  borderRadius: 18,
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `2px solid ${TOKENS.colors.borderStrong}`,
                  padding: "20px 24px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <RotateCcw size={22} color={CYAN} />
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Git Snapshot
                  </span>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: EMERALD, marginTop: 8 }}>
                  checkpoint ✓ saved
                </span>
              </div>
            </div>

            {/* Catch alert (enters on "catch" -> bridges to "local") */}
            {catchP > 0.01 && policyP < 0.05 ? (
              <div style={{ marginTop: 28, opacity: catchP, transform: `translateY(${interpolate(catchP, [0, 1], [14, 0])}px)` }}>
                <Pill tone="rose" size="md">
                  THE CATCH: WHAT IF THE BUG ISN&apos;T IN A FILE?
                </Pill>
              </div>
            ) : null}

            {/* Two-tier Plan vs Disk architecture (enters on "policy") */}
            {policyP > 0.01 ? (
              <div
                style={{
                  marginTop: 32,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: policyP,
                  transform: `translateY(${interpolate(policyP, [0, 1], [20, 0])}px)`,
                }}
              >
                <div
                  style={{
                    height: 112,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2.5px solid ${ROSE}`,
                    boxShadow: `0 0 28px ${TONE_STYLES.rose.glow}`,
                    padding: "0 26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: AMBER }}>
                      HIGH-LEVEL PLAN / POLICY
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      still holds the flawed mental model
                    </div>
                  </div>
                  <Pill tone="rose" size="sm">OUTSIDE SNAPSHOT ✕</Pill>
                </div>

                {/* Snapshot boundary line */}
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ flex: 1, borderTop: `2px dashed ${CYAN}` }} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: CYAN }}>
                    CHECKPOINT BOUNDARY (DISK ONLY)
                  </span>
                  <div style={{ flex: 1, borderTop: `2px dashed ${CYAN}` }} />
                </div>

                <div
                  style={{
                    height: 112,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2.5px solid ${CYAN}`,
                    padding: "0 26px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 800, color: CYAN }}>
                      DISK STATE
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      files, git index, working tree
                    </div>
                  </div>
                  <Pill tone="emerald" size="sm">REWINDS CLEANLY ✓</Pill>
                </div>
              </div>
            ) : null}
          </div>

          {/* Right column: 35 vs 56 Breakdown + Replay Rail (ONLY mounts on "local"!) */}
          {localP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 896,
                top: 120,
                width: 824,
                opacity: localP,
                transform: `translateX(${interpolate(localP, [0, 1], [50, 0])}px)`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary, marginBottom: 18 }}>
                Would a local checkpoint fix it?
              </div>

              <StackedBar
                headerLeft="arXiv:2611.13254 · 95 FAILED RUNS"
                headerRight="35 vs. 56 split"
                borderTone="amber"
                height={146}
                segments={[
                  { label: "35 FIXED", sublabel: "local rollback", widthPct: 36.8 * localP, tone: "emerald" },
                  { label: "56 PLAN FAULTS", sublabel: "unchanged policy", widthPct: 58.9 * localP, tone: "rose" },
                  { label: "4", widthPct: 4.3 * localP, tone: "neutral", dashed: true },
                ]}
              />

              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 14 }}>
                backups repair corrupted files — not a poisoned plan
              </div>

              {/* Replay Rail (enters on "invalidating") */}
              {replayP > 0.01 ? (
                <div
                  style={{
                    marginTop: 42,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    borderRadius: 20,
                    padding: "20px 24px",
                    opacity: Math.min(1, replayP * 3),
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: ROSE, marginBottom: 8 }}>
                    REPLAY: SAME POISONED PLAN → SAME DERAILMENT
                  </div>
                  <svg width={776} height={220} viewBox="0 0 776 220">
                    {/* Main emerald rail */}
                    <line x1={26} y1={56} x2={750} y2={56} stroke={EMERALD} strokeWidth={6} strokeLinecap="round" opacity={0.45} />
                    {/* Rewind arc back to Step 18 */}
                    <path d="M 380 42 C 330 8, 230 8, 190 42" fill="none" stroke={CYAN} strokeWidth={3} strokeDasharray="6 5" />
                    <text x={285} y={20} textAnchor="middle" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                      DISK REWOUND
                    </text>

                    {/* Rewound agent node */}
                    <circle cx={180} cy={56} r={13} fill={AMBER} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                    <text x={180} y={96} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                      SAME PLAN
                    </text>

                    {/* Identical rose derailed spur */}
                    <SvgPathDraw d="M 180 56 C 390 62, 480 166, 742 178" progress={replayP} tone="rose" strokeWidth={7} />
                    <text x={556} y={142} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={900}>
                      identical derailment ↺
                    </text>
                  </svg>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
