import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { clipRange, cueFrame, progressBetween, sceneWindow, slideUpStyle, springAt } from "../../ui/motion";
import { Card, GaugeRing, Pill, SceneBeat } from "../../ui/primitives";
import { NodeBox, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CURVE_PATH =
  "M 70 486 C 260 470 430 430 560 340 C 680 255 780 160 930 60";

const StatusRow: React.FC<{
  tone: "emerald" | "rose";
  label: string;
  value: string;
  icon: React.ReactNode;
  opacity: number;
  translateY: number;
}> = ({ tone, label, value, icon, opacity, translateY }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        padding: "14px 18px",
        borderRadius: 16,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {icon}
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          {label}
        </span>
      </div>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 800,
          color: t.main,
          letterSpacing: "0.06em",
        }}
      >
        {value}
      </span>
    </div>
  );
};

/**
 * 02-benchmarks — Two full-canvas diagram beats (no SectionTitle):
 * P2: fixed-test anatomy and the hidden production failure.
 * P3: the moving task horizon vs. a benchmark that stayed green.
 */
export const BenchmarksChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fixedClip = clips[0];
  const targetClip = clips[1];
  const beat1 = clipRange(fixedClip, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(targetClip, chapter.startFrame, 0, chapter.durationInFrames);

  // P2 — The Fixed Test
  const narrowCue = cueFrame(fixedClip, "narrow", 95, chapter.startFrame);
  const squeezedCue = cueFrame(fixedClip, "squeezed", 217, chapter.startFrame);
  const subjectsCue = cueFrame(fixedClip, "subjects", 350, chapter.startFrame);
  const graduateCue = cueFrame(fixedClip, "graduate", 372, chapter.startFrame);
  const codingCue = cueFrame(fixedClip, "coding", 500, chapter.startFrame);
  const hiddenCue = cueFrame(fixedClip, "not", 616, chapter.startFrame);
  const hideCue = cueFrame(fixedClip, "hide", 730, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end);
  const slideP = progressBetween(frame, narrowCue, narrowCue + 22);
  const slideX = interpolate(slideP, [0, 1], [635, 0]);
  const funnelProgress = progressBetween(frame, narrowCue + 4, narrowCue + 32);
  const squeezedSpring = springAt(frame, fps, squeezedCue, { damping: 15, stiffness: 180 });
  const squeezedNoteStyle = slideUpStyle(frame, fps, squeezedCue, 14);
  const hiddenNoteStyle = slideUpStyle(frame, fps, hiddenCue, 14);
  const hideSpring = springAt(frame, fps, hideCue, { damping: 15, stiffness: 180 });
  const hideActive = frame >= hideCue;

  // P3 — The Moving Target
  const horizonCue = cueFrame(targetClip, "horizon", 220, chapter.startFrame);
  const workflowCue = cueFrame(targetClip, "workflow", 475, chapter.startFrame);
  const postmortemCue = cueFrame(targetClip, "postmortem", 675, chapter.startFrame);
  const admittedCue = cueFrame(targetClip, "admitted", 592, chapter.startFrame);
  const sensitiveCue = cueFrame(targetClip, "sensitive", 757, chapter.startFrame);
  const greenCue = cueFrame(targetClip, "reporting", 790, chapter.startFrame);

  const window2 = sceneWindow(frame, beat2.start, beat2.end, { keepAtEnd: true });
  // Curve grows continuously from beat start until the postmortem freezes it.
  const introP = progressBetween(frame, beat2.start + 2, horizonCue);
  const p1 = progressBetween(frame, horizonCue, workflowCue);
  const p2 = progressBetween(frame, workflowCue, postmortemCue);
  const curveProgress = 0.1 + 0.26 * introP + 0.28 * p1 + 0.36 * p2;
  const markerOpacity = progressBetween(frame, horizonCue, horizonCue + 12);
  const postSpring = springAt(frame, fps, postmortemCue, { damping: 16, stiffness: 150 });
  const quoteStyle = slideUpStyle(frame, fps, admittedCue, 14);
  const sensitiveSpring = springAt(frame, fps, sensitiveCue, { damping: 13, stiffness: 210 });
  const greenRowA = springAt(frame, fps, greenCue, { damping: 15, stiffness: 190 });
  const greenRowB = springAt(frame, fps, greenCue + 6, { damping: 15, stiffness: 190 });

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="amber">
      {/* P2 SFX */}
      <Sfx name="swish" from={narrowCue} volume={0.24} />
      <Sfx name="marker-draw" from={squeezedCue} volume={0.22} />
      <Sfx name="data-blip" from={subjectsCue} volume={0.26} />
      <Sfx name="data-blip" from={graduateCue} volume={0.26} />
      <Sfx name="data-blip" from={codingCue} volume={0.26} />
      <Sfx name="click-subtle" from={hiddenCue} volume={0.22} />
      <Sfx name="error-buzz" from={hideCue} volume={0.3} />
      {/* P3 SFX */}
      <Sfx name="tick-digital" from={horizonCue} volume={0.24} />
      <Sfx name="scale-up" from={workflowCue} volume={0.26} />
      <Sfx name="page-turn" from={postmortemCue} volume={0.28} />
      <Sfx name="tape-stop" from={greenCue} durationInFrames={36} volume={0.26} />

      {/* ============ P2 — The Fixed Test ============ */}
      <SceneBeat window={window1} align="center">
        <div style={{ position: "relative", width: 1700, height: 830 }}>
          {/* Fixed-test card (starts centered, glides left on "narrow") */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 125,
              width: 430,
              transform: `translateX(${slideX}px)`,
              zIndex: 2,
            }}
          >
            <Card
              tone={hideActive ? "rose" : "cyan"}
              glow={!hideActive}
              padding={28}
              style={{ height: 580, display: "flex", flexDirection: "column", gap: 12 }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Pill tone={hideActive ? "rose" : "cyan"} size="sm">
                  FIXED TEST
                </Pill>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.textMuted,
                    letterSpacing: "0.06em",
                  }}
                >
                  PUBLIC BENCHMARK
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 29,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                How smart is the model?
              </div>

              <div style={{ display: "flex", justifyContent: "center", marginTop: 4 }}>
                <GaugeRing
                  percent={92}
                  tone={hideActive ? "rose" : "emerald"}
                  size={236}
                  strokeWidth={18}
                  label={hideActive ? "blind to your failure" : "public score"}
                />
              </div>

              <div
                style={{
                  marginTop: 6,
                  fontSize: 20,
                  lineHeight: 1.4,
                  color: hideActive ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
                  fontWeight: hideActive ? 700 : 500,
                }}
              >
                {hideActive
                  ? "Written before your product existed."
                  : "A fixed exam that compares models."}
              </div>

              <div
                style={{
                  marginTop: "auto",
                  display: "flex",
                  gap: 8,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.textMuted,
                }}
              >
                <span>MMLU</span>
                <span>·</span>
                <span>GPQA</span>
                <span>·</span>
                <span>SWE-bench Verified</span>
              </div>
            </Card>
          </div>

          {/* Narrow funnel */}
          <svg
            width={150}
            height={480}
            viewBox="0 0 140 480"
            style={{
              position: "absolute",
              left: 452,
              top: 190,
              overflow: "visible",
              transform: `scaleX(${interpolate(squeezedSpring, [0, 1], [1, 0.82])})`,
              transformOrigin: "center center",
            }}
          >
            <SvgPathDraw
              d="M 14 10 L 126 10 L 86 180 L 86 450 L 54 450 L 54 180 Z"
              progress={funnelProgress}
              tone="amber"
              strokeWidth={4}
            />
          </svg>

          {/* "squeezed hard" annotation on "squeezed" */}
          {frame >= squeezedCue ? (
            <div
              style={{
                position: "absolute",
                left: 470,
                top: 700,
                width: 420,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 50,
                fontWeight: 700,
                lineHeight: 1.05,
                color: TONE_STYLES.amber.main,
                transform: `${squeezedNoteStyle.transform} rotate(-3deg)`,
                transformOrigin: "left center",
                opacity: squeezedNoteStyle.opacity,
                zIndex: 4,
              }}
            >
              squeezed hard
            </div>
          ) : null}

          {/* Benchmark output chips */}
          <div
            style={{
              position: "absolute",
              left: 630,
              top: 180,
              width: 1030,
              display: "flex",
              flexDirection: "column",
              gap: 22,
            }}
          >
            <div style={{ ...slideUpStyle(frame, fps, subjectsCue, 20) }}>
              <NodeBox
                tag="MMLU · MULTITASK KNOWLEDGE"
                title="57 subjects on one fixed exam"
                subtitle="A static model-comparison score — saturated, and not about your traffic."
                tone="amber"
                compact
              />
            </div>
            <div style={{ ...slideUpStyle(frame, fps, graduateCue, 20) }}>
              <NodeBox
                tag="GPQA · GRADUATE-LEVEL SCIENCE"
                title="448 questions built to be hard to search"
                subtitle="Domain PhDs score about 65% — it ranks models, it does not grade your feature."
                tone="amber"
                compact
              />
            </div>
            <div style={{ ...slideUpStyle(frame, fps, codingCue, 20) }}>
              <NodeBox
                tag="SWE-BENCH VERIFIED · CODING"
                title="500 human-filtered coding tasks"
                subtitle="A strong selection signal for models. Still someone else's test."
                tone="amber"
                compact
              />
            </div>
          </div>

          {/* "not your release criteria" stamp on "not" */}
          {frame >= hiddenCue ? (
            <div
              style={{
                position: "absolute",
                left: 900,
                top: 588,
                width: 640,
                display: "flex",
                justifyContent: "center",
                zIndex: 5,
                ...hiddenNoteStyle,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 24px",
                  borderRadius: 18,
                  border: `3px solid ${TONE_STYLES.rose.main}`,
                  backgroundColor: "rgba(19, 27, 46, 0.88)",
                  boxShadow: `0 0 30px ${TONE_STYLES.rose.glow}`,
                  transform: "rotate(-2.5deg)",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TONE_STYLES.rose.main,
                  whiteSpace: "nowrap",
                }}
              >
                NOT A RELEASE GATE
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.02em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  model-selection only
                </span>
              </div>
            </div>
          ) : null}

          {/* Hidden failure card overlapping the fixed-test card */}
          {frame >= hideCue ? (
            <div
              style={{
                position: "absolute",
                left: 18,
                top: 318,
                width: 470,
                opacity: Math.min(1, hideSpring),
                transform: `translateY(${interpolate(hideSpring, [0, 1], [26, 0])}px) scale(${interpolate(hideSpring, [0, 1], [0.94, 1])})`,
                zIndex: 6,
              }}
            >
              <Card tone="rose" glow padding={26}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                  <AlertTriangle size={26} color={TONE_STYLES.rose.main} />
                  <Pill tone="rose" size="sm">
                    HIDDEN FAILURE
                  </Pill>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Wrong refund approved
                </div>
                <div style={{ marginTop: 8, fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                  The benchmark never contained this ticket — the score could not see it.
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ============ P3 — The Moving Target ============ */}
      <SceneBeat window={window2} align="center">
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          {/* Chart header */}
          <div style={{ position: "absolute", left: 72, top: 58, display: "flex", alignItems: "center", gap: 16 }}>
            <Pill tone="cyan" size="md">
              TASK HORIZON
            </Pill>
            <span style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>
              human-expert task length an agent can complete
            </span>
          </div>

          {/* Chart */}
          <svg
            width={1000}
            height={600}
            viewBox="0 0 1000 600"
            style={{ position: "absolute", left: 40, top: 130, overflow: "visible" }}
          >
            {/* Structural axes */}
            <line x1={70} y1={500} x2={960} y2={500} stroke="rgba(255,255,255,0.16)" strokeWidth={2} />
            <line x1={70} y1={500} x2={70} y2={50} stroke="rgba(255,255,255,0.16)" strokeWidth={2} />

            {/* Glow + main curve */}
            <SvgPathDraw d={CURVE_PATH} progress={curveProgress} tone="cyan" strokeWidth={16} opacity={0.14} />
            <SvgPathDraw d={CURVE_PATH} progress={curveProgress} tone="cyan" strokeWidth={5} />

            {/* Period markers — light up as the curve reaches each one */}
            <g>
              <circle
                cx={430}
                cy={414}
                r={7}
                fill={TOKENS.colors.accent}
                stroke={TOKENS.colors.background}
                strokeWidth={2}
                opacity={progressBetween(curveProgress, 0.355, 0.385)}
              />
              <circle
                cx={620}
                cy={294}
                r={7}
                fill={TOKENS.colors.accent}
                stroke={TOKENS.colors.background}
                strokeWidth={2}
                opacity={progressBetween(curveProgress, 0.585, 0.615)}
              />
              <circle
                cx={820}
                cy={142}
                r={7}
                fill={TOKENS.colors.accent}
                stroke={TOKENS.colors.background}
                strokeWidth={2}
                opacity={progressBetween(curveProgress, 0.84, 0.87)}
              />
            </g>

            {/* Axis labels */}
            <g
              opacity={markerOpacity}
              fontFamily={TOKENS.fonts.mono}
              fontSize={17}
              fontWeight={700}
              fill={TOKENS.colors.textSecondary}
            >
              <text x={78} y={532}>
                minutes
              </text>
              <text x={392} y={532}>
                hours
              </text>
              <text x={742} y={532}>
                days
              </text>
            </g>
          </svg>

          {/* Doubling chip */}
          <div
            style={{
              position: "absolute",
              left: 468,
              top: 232,
              ...slideUpStyle(frame, fps, horizonCue, 16),
            }}
          >
            <Pill tone="amber" size="md">
              ×2 every ~7 months
            </Pill>
          </div>

          {/* Workflow extension */}
          <div
            style={{
              position: "absolute",
              left: 420,
              top: 678,
              display: "flex",
              alignItems: "center",
              gap: 14,
              ...slideUpStyle(frame, fps, workflowCue, 18),
            }}
          >
            <span style={{ width: 56, height: 3, backgroundColor: TONE_STYLES.amber.main, borderRadius: 999 }} />
            <Pill tone="amber" size="md">
              your workflow · longer, more agentic
            </Pill>
          </div>

          {/* Postmortem card */}
          {frame >= postmortemCue ? (
            <div
              style={{
                position: "absolute",
                left: 1060,
                top: 140,
                width: 660,
                opacity: Math.min(1, postSpring),
                transform: `translateY(${interpolate(postSpring, [0, 1], [26, 0])}px)`,
              }}
            >
              <Card
                tone="rose"
                glow
                padding={28}
                style={{ height: 470, display: "flex", flexDirection: "column", gap: 10 }}
              >
                <Pill tone="rose" size="sm">
                  ANTHROPIC POSTMORTEM · SEP 2025
                </Pill>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 33,
                    fontWeight: 700,
                    lineHeight: 1.18,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Standard evals missed a real regression
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, ...quoteStyle }}>
                  <div
                    style={{
                      fontSize: 21,
                      lineHeight: 1.45,
                      color: TOKENS.colors.textSecondary,
                      fontStyle: "italic",
                    }}
                  >
                    “The evaluations we ran simply didn&apos;t capture the degradation users were reporting.”
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 600,
                      color: TOKENS.colors.textMuted,
                      letterSpacing: "0.04em",
                    }}
                  >
                    — Anthropic Engineering
                  </div>
                </div>

                {frame >= sensitiveCue ? (
                  <div
                    style={{
                      alignSelf: "flex-start",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "6px 12px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1px solid ${TONE_STYLES.rose.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: TONE_STYLES.rose.main,
                      opacity: Math.min(1, sensitiveSpring),
                      transform: `translateY(${interpolate(sensitiveSpring, [0, 1], [10, 0])}px)`,
                    }}
                  >
                    not sensitive to what users reported
                  </div>
                ) : null}

                <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 12 }}>
                  <StatusRow
                    tone="emerald"
                    label="BENCHMARK"
                    value="GREEN"
                    icon={<CheckCircle2 size={26} color={TONE_STYLES.emerald.main} />}
                    opacity={frame >= greenCue ? Math.min(1, greenRowA) : 0}
                    translateY={interpolate(greenRowA, [0, 1], [14, 0])}
                  />
                  <StatusRow
                    tone="rose"
                    label="PRODUCT"
                    value="DEGRADED"
                    icon={<AlertTriangle size={26} color={TONE_STYLES.rose.main} />}
                    opacity={frame >= greenCue + 6 ? Math.min(1, greenRowB) : 0}
                    translateY={interpolate(greenRowB, [0, 1], [14, 0])}
                  />
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
