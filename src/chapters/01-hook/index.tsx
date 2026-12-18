import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle2, FileText } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, progressBetween, sceneWindow, slideUpStyle, springAt } from "../../ui/motion";
import { Card, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import { CodePanel } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const RUN_LINES: CodeLine[] = [
  { text: "// evals/run.ts", tone: "neutral" },
  { text: "" },
  { text: 'const cases = load("evals/cases.json");', tone: "cyan" },
  { text: "" },
  { text: "for (const c of cases) {", tone: "neutral" },
  { text: "  const out = await run(c.input);", tone: "amber" },
  { text: "  assert(grade(out, c.expected));", tone: "emerald", highlight: true },
  { text: "}", tone: "neutral" },
];

const LEADERBOARD_ROWS: Array<{ label: string; value: number; score: string }> = [
  { label: "MMLU · knowledge", value: 90, score: "90%" },
  { label: "GPQA · science", value: 65, score: "65%" },
  { label: "SWE-bench Verified", value: 80, score: "80%" },
];

const MiniRow: React.FC<{ label: string; tone: SemanticTone }> = ({ label, tone }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "9px 12px",
        borderRadius: 12,
        backgroundColor: "rgba(255, 255, 255, 0.035)",
        border: `1px solid ${TOKENS.colors.border}`,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 15,
        fontWeight: 600,
        color: TOKENS.colors.textSecondary,
      }}
    >
      <span style={{ width: 8, height: 8, borderRadius: 999, backgroundColor: t.main, flexShrink: 0 }} />
      <span>{label}</span>
    </div>
  );
};

/**
 * 01-hook — Spacious thesis beat.
 * Opens frame-0 alive on the 2026 leaderboard-shutdown story, then reframes into the
 * benchmark-vs-eval distinction. Last frame stays calm under the brand sting wipe-in.
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const shutCue = cueFrame(clip, "shut", 68, chapter.startFrame);
  const codeCue = cueFrame(clip, "code", 262, chapter.startFrame);
  const dashboardCue = cueFrame(clip, "dashboard", 414, chapter.startFrame);
  const benchmarkCue = cueFrame(clip, "benchmark", 572, chapter.startFrame);
  const productCue = cueFrame(clip, "product", 750, chapter.startFrame);
  const honestCue = cueFrame(clip, "small", 876, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const heroScale = interpolate(frame, [beat.start, beat.start + 18], [0.985, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Right-panel phase transitions
  const boardExit = progressBetween(frame, dashboardCue - 2, dashboardCue + 10);
  const codeEnter = springAt(frame, fps, dashboardCue);
  const codeExit = progressBetween(frame, benchmarkCue - 2, benchmarkCue + 10);
  const splitEnter = springAt(frame, fps, benchmarkCue);

  // Stamp slam on "shut"
  const stampSpring = springAt(frame, fps, shutCue, { damping: 13, stiffness: 220 });
  const stampVisible = frame >= shutCue;
  const codeNoteSpring = springAt(frame, fps, codeCue, { damping: 14, stiffness: 190 });

  // Eval card "product" confirmation
  const productSpring = springAt(frame, fps, productCue, { damping: 14, stiffness: 170 });

  const codeReveal = progressBetween(frame, dashboardCue, dashboardCue + 34);
  const honestStyle = slideUpStyle(frame, fps, honestCue, 14);

  const shutActive = frame >= shutCue;

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="thud-low" from={shutCue} volume={0.34} />
      <Sfx name="data-blip" from={codeCue} volume={0.22} />
      <Sfx name="slide" from={dashboardCue} volume={0.24} />
      <Sfx name="magnetic-snap" from={benchmarkCue} volume={0.28} />
      <Sfx name="success-ding" from={productCue} durationInFrames={30} volume={0.28} />
      <Sfx name="pop-in" from={honestCue} volume={0.24} />

      <SceneBeat window={window} align="center">
        <div
          style={{
            width: 1660,
            display: "grid",
            gridTemplateColumns: "720px 760px",
            gap: 180,
            alignItems: "center",
            transform: `scale(${heroScale})`,
            transformOrigin: "center center",
          }}
        >
          {/* LEFT — Title block + thesis lines */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
            <Pill tone="cyan" size="md" style={{ letterSpacing: "0.12em" }}>
              THE 2026 SHIFT
            </Pill>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 100,
                fontWeight: 700,
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              AI <span style={{ color: TOKENS.colors.accent }}>Evals</span>
              <br />
              Explained
            </div>

            <div
              style={{
                width: 660,
                height: 120,
                position: "relative",
                marginTop: 8,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  fontSize: 28,
                  lineHeight: 1.35,
                  color: TOKENS.colors.textSecondary,
                  ...slideUpStyle(frame, fps, benchmarkCue, 16),
                }}
              >
                A benchmark scores a model on{" "}
                <span style={{ color: TONE_STYLES.rose.main, fontWeight: 700 }}>someone else&apos;s test</span>.
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 52,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 38,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                  ...slideUpStyle(frame, fps, productCue, 16),
                }}
              >
                An eval proves <span style={{ color: TOKENS.colors.accentEmerald }}>your product</span> works.
              </div>
            </div>

            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 52,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                transformOrigin: "left center",
                ...honestStyle,
                transform: `${honestStyle.transform} rotate(-2deg)`,
              }}
            >
              small + honest — you can trust it
            </div>
          </div>

          {/* RIGHT — Transforming panel: leaderboard → code → benchmark/eval split */}
          <div style={{ position: "relative", width: 760, height: 600 }}>
            {/* A. Leaderboard */}
            {boardExit < 1 ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: 1 - boardExit,
                  transform: `translateY(${interpolate(boardExit, [0, 1], [0, -26])}px) scale(${interpolate(boardExit, [0, 1], [1, 0.96])})`,
                  zIndex: 1,
                }}
              >
                <Card
                  tone={shutActive ? "rose" : "cyan"}
                  glow
                  padding={36}
                  style={{ height: "100%", display: "flex", flexDirection: "column", gap: 22 }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Pill tone={shutActive ? "rose" : "cyan"} size="sm">
                      LEADERBOARD
                    </Pill>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      FIXED TEST
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 36,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    How smart is the model?
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 6 }}>
                    {LEADERBOARD_ROWS.map((row) => (
                      <MeterBar
                        key={row.label}
                        label={row.label}
                        percent={row.value}
                        valueLabel={row.score}
                        tone={shutActive ? "rose" : "emerald"}
                        height={22}
                      />
                    ))}
                  </div>

                  {/* Offline stamp */}
                  {stampVisible ? (
                    <div
                      style={{
                        position: "absolute",
                        left: "50%",
                        top: "56%",
                        opacity: Math.min(1, stampSpring),
                        transform: `translate(-50%, -50%) rotate(-7deg) scale(${interpolate(stampSpring, [0, 1], [2.4, 1])})`,
                        border: `5px solid ${TONE_STYLES.rose.main}`,
                        borderRadius: 18,
                        backgroundColor: "rgba(19, 27, 46, 0.9)",
                        padding: "18px 30px",
                        textAlign: "center",
                        boxShadow: `0 0 44px ${TONE_STYLES.rose.glow}`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 58,
                          fontWeight: 700,
                          letterSpacing: "0.02em",
                          lineHeight: 1,
                          color: TONE_STYLES.rose.main,
                        }}
                      >
                        SHUT DOWN
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 700,
                          letterSpacing: "0.1em",
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        NOV 30, 2026
                      </div>
                    </div>
                  ) : null}
                </Card>

                {/* "move them into code" annotation on "code" */}
                {frame >= codeCue ? (
                  <div
                    style={{
                      position: "absolute",
                      left: "50%",
                      bottom: 28,
                      transform: `translateX(-50%) translateY(${interpolate(codeNoteSpring, [0, 1], [14, 0])}px)`,
                      opacity: Math.min(1, codeNoteSpring),
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 22px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      boxShadow: `0 0 28px ${TONE_STYLES.cyan.glow}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      letterSpacing: "0.02em",
                      color: TOKENS.colors.accent,
                      whiteSpace: "nowrap",
                      zIndex: 4,
                    }}
                  >
                    evals <span style={{ color: TOKENS.colors.textSecondary }}>→</span> into code
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* B. Evals move into code */}
            {codeEnter > 0.01 && codeExit < 1 ? (
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 90,
                  width: 760,
                  opacity: Math.min(1, codeEnter) * (1 - codeExit),
                  transform: `translateY(${interpolate(codeEnter, [0, 1], [26, 0]) + interpolate(codeExit, [0, 1], [0, -20])}px)`,
                  zIndex: 2,
                }}
              >
                <CodePanel
                  title="evals/run.ts"
                  badge="NOW IN CODE"
                  tone="cyan"
                  lines={RUN_LINES}
                  revealProgress={codeReveal}
                  fontSize={23}
                />
              </div>
            ) : null}

            {/* C. Benchmark vs Eval split */}
            {splitEnter > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 20,
                  opacity: Math.min(1, splitEnter),
                  transform: `translateY(${interpolate(splitEnter, [0, 1], [22, 0])}px)`,
                  zIndex: 3,
                }}
              >
                {/* Benchmark */}
                <Card
                  tone="rose"
                  padding={26}
                  style={{ width: 360, height: 470, display: "flex", flexDirection: "column", gap: 14 }}
                >
                  <Pill tone="rose" size="sm">
                    BENCHMARK
                  </Pill>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <FileText size={30} color={TONE_STYLES.rose.main} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 30,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        lineHeight: 1.1,
                      }}
                    >
                      Someone else&apos;s test
                    </span>
                  </div>
                  <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary, lineHeight: 1.4 }}>
                    A fixed public exam, written before your product existed.
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    <MiniRow label="MMLU · 90%" tone="rose" />
                    <MiniRow label="GPQA · 65%" tone="rose" />
                    <MiniRow label="SWE-bench · 80%" tone="rose" />
                  </div>
                  <div
                    style={{
                      marginTop: "auto",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TONE_STYLES.rose.main,
                    }}
                  >
                    scores a model
                  </div>
                </Card>

                {/* Eval */}
                <Card
                  tone="emerald"
                  glow={frame >= productCue}
                  padding={26}
                  style={{
                    width: 380,
                    height: 470,
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                    transform: `scale(${frame >= productCue ? interpolate(productSpring, [0, 1], [0.97, 1.03]) : 1})`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Pill tone="emerald" size="sm">
                      EVAL
                    </Pill>
                    <span
                      style={{
                        opacity: frame >= productCue ? Math.min(1, productSpring) : 0,
                        transform: `scale(${interpolate(productSpring, [0, 1], [0.5, 1])})`,
                        display: "inline-flex",
                      }}
                    >
                      <CheckCircle2 size={34} color={TONE_STYLES.emerald.main} strokeWidth={2.6} />
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <CheckCircle2 size={30} color={TONE_STYLES.emerald.main} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 30,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        lineHeight: 1.1,
                      }}
                    >
                      Your product, your cases
                    </span>
                  </div>
                  <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary, lineHeight: 1.4 }}>
                    Real inputs from production, with a grader you have calibrated.
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 8 }}>
                    <MiniRow label="real ticket · refund policy" tone="emerald" />
                    <MiniRow label="missing order · edge case" tone="emerald" />
                    <MiniRow label="angry customer · tone" tone="emerald" />
                  </div>
                  <div
                    style={{
                      marginTop: "auto",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    proves it works
                  </div>
                </Card>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
