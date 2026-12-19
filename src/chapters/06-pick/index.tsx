import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const popStyle = (
  frame: number,
  fps: number,
  start: number,
  dy = 18,
  scaleFrom = 0.95
): React.CSSProperties => {
  const p = springAt(frame, fps, start, { damping: 15, stiffness: 170, mass: 0.8 });
  return {
    opacity: Math.min(1, Math.max(0, p)),
    transform: `translateY(${interpolate(p, [0, 1], [dy, 0])}px) scale(${interpolate(
      p,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const ROW_HEIGHT = 120;
const ROW_STEP = 144;
const CONTENT_X = 630;
const TASK_CHIPS = ["summaries", "rewriting", "extraction"] as const;

const ChecklistRow: React.FC<{
  index: string;
  title: string;
  subtitle?: string;
  accentTone: SemanticTone;
  children?: React.ReactNode;
  style?: React.CSSProperties;
  titleColor?: string;
}> = ({ index, title, subtitle, accentTone, children, style, titleColor }) => {
  const tone = TONE_STYLES[accentTone];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 1760,
        height: ROW_HEIGHT,
        boxSizing: "border-box",
        borderRadius: 24,
        backgroundColor: "rgba(28, 40, 66, 0.72)",
        border: `1.5px solid ${
          accentTone === "rose" ? TONE_STYLES.rose.border : TOKENS.colors.border
        }`,
        boxShadow:
          accentTone === "rose"
            ? `0 0 32px ${tone.glow}, 0 14px 30px rgba(0, 0, 0, 0.26)`
            : "0 14px 30px rgba(0, 0, 0, 0.24)",
        ...style,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 0,
          height: ROW_HEIGHT,
          width: 52,
          display: "flex",
          alignItems: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 26,
          fontWeight: 800,
          color: tone.main,
        }}
      >
        {index}
      </div>
      <div
        style={{
          position: "absolute",
          left: 88,
          top: 0,
          width: CONTENT_X - 88 - 24,
          height: ROW_HEIGHT,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 2,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: titleColor ?? TOKENS.colors.textPrimary,
            whiteSpace: "nowrap",
          }}
        >
          {title}
        </span>
        {subtitle ? (
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 700,
              color: tone.main,
              whiteSpace: "nowrap",
            }}
          >
            {subtitle}
          </span>
        ) : null}
      </div>
      {children}
    </div>
  );
};

const MiniSpeedometer: React.FC<{ progress: number }> = ({ progress }) => {
  const angle = interpolate(clamp01(progress), [0, 1], [-64, 56]);
  return (
    <svg width={132} height={78} viewBox="0 0 132 78" style={{ flexShrink: 0 }}>
      <path
        d="M 14 68 A 52 52 0 0 1 118 68"
        fill="none"
        stroke="rgba(255, 255, 255, 0.14)"
        strokeWidth={10}
        strokeLinecap="round"
      />
      <path
        d="M 14 68 A 52 52 0 0 1 70 17"
        fill="none"
        stroke={TOKENS.colors.accent}
        strokeWidth={10}
        strokeLinecap="round"
        opacity={0.35 + 0.65 * clamp01(progress)}
      />
      <path
        d="M 14 68 A 52 52 0 0 1 44 25"
        fill="none"
        stroke={TOKENS.colors.accent}
        strokeWidth={10}
        strokeLinecap="round"
        opacity={clamp01(progress)}
      />
      <g transform={`rotate(${angle} 66 68)`}>
        <line
          x1={66}
          y1={68}
          x2={66}
          y2={24}
          stroke={TOKENS.colors.textPrimary}
          strokeWidth={3.5}
          strokeLinecap="round"
        />
      </g>
      <circle cx={66} cy={68} r={6} fill={TOKENS.colors.accent} />
    </svg>
  );
};

export const PickChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p12 = clips[0];
  const p13 = clips[1];
  const b1 = clipRange(p12, chapter.startFrame, 0, 544);
  const b2 = clipRange(p13, chapter.startFrame, 544, 767);

  const cJob = cueFrame(p12, "job", 83, chapter.startFrame);
  const cLeaderboard = cueFrame(p12, "leaderboard", 106, chapter.startFrame);
  const cComfortably = cueFrame(p12, "comfortably", 498, chapter.startFrame);

  const cQuant = cueFrame(p13, "quant", 44, chapter.startFrame);
  const cMeasure = cueFrame(p13, "measure", 208, chapter.startFrame);
  const cRunner = cueFrame(p13, "runner", 328, chapter.startFrame);
  const cSpills = cueFrame(p13, "spills", 622, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 10, fadeOutFrames: 1 });
  const win2 = sceneWindow(frame, b2.start, b2.end, { fadeInFrames: 0, keepAtEnd: true });

  const jobP = progressBetween(frame, cJob, cJob + 18);
  const strikeP = progressBetween(frame, cLeaderboard + 4, cLeaderboard + 22);
  const quantP = clamp01(springAt(frame, fps, cQuant, { damping: 15, stiffness: 160, mass: 0.8 }));
  const measureP = progressBetween(frame, cMeasure + 2, cMeasure + 26);
  const spillsP = clamp01(springAt(frame, fps, cSpills, { damping: 15, stiffness: 160, mass: 0.8 }));

  const renderChecklist = () => (
    <div style={{ position: "relative", width: 1760, height: 700 }}>
      {/* ---------------- Row 01: task first (alive at frame 0) ---------------- */}
      <div style={{ position: "absolute", left: 0, top: 0, width: 1760, height: ROW_HEIGHT }}>
        <ChecklistRow index="01" title="Start with the task" accentTone="cyan">
          {/* Task chips */}
          <div
            style={{
              position: "absolute",
              left: CONTENT_X,
              top: 38,
              height: 44,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            {TASK_CHIPS.map((chip, idx) => {
              const chipP = progressBetween(frame, cJob + idx * 3, cJob + 14 + idx * 3);
              const lifted = clamp01(chipP);
              return (
                <span
                  key={chip}
                  style={{
                    height: 44,
                    padding: "0 20px",
                    boxSizing: "border-box",
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    backgroundColor: `rgba(56, 189, 248, ${0.04 + 0.1 * lifted})`,
                    border: `1.5px solid rgba(56, 189, 248, ${0.16 + 0.36 * lifted})`,
                    color:
                      lifted > 0.5 ? TOKENS.colors.accent : TOKENS.colors.textSecondary,
                    boxShadow:
                      lifted > 0.5
                        ? `0 0 ${16 * lifted}px ${TONE_STYLES.cyan.glow}`
                        : "none",
                    transform: `scale(${1 + 0.05 * Math.sin(lifted * Math.PI)})`,
                  }}
                >
                  {chip}
                </span>
              );
            })}
          </div>

          {/* Leaderboard caveat */}
          {frame >= cLeaderboard ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 1088,
                  top: 36,
                  width: 280,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  whiteSpace: "nowrap",
                  transform: "rotate(-3deg)",
                  transformOrigin: "left center",
                  ...popStyle(frame, fps, cLeaderboard + 4, 10, 0.92),
                }}
              >
                not the leaderboard
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 1400,
                  top: 12,
                  width: 336,
                  height: 96,
                  boxSizing: "border-box",
                  borderRadius: 16,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${
                    strikeP > 0.5 ? TONE_STYLES.rose.border : TOKENS.colors.border
                  }`,
                  padding: "10px 16px",
                  ...popStyle(frame, fps, cLeaderboard, 14, 0.94),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    LEADERBOARD
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    #1 · #2 · #3
                  </span>
                </div>
                {[86, 68, 54].map((w, i) => (
                  <div
                    key={w}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: i === 0 ? 8 : 5,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                        width: 16,
                      }}
                    >
                      {i + 1}
                    </span>
                    <span
                      style={{
                        width: w,
                        height: 9,
                        borderRadius: 4,
                        backgroundColor: "rgba(168, 184, 206, 0.35)",
                      }}
                    />
                  </div>
                ))}
                <div
                  style={{
                    position: "absolute",
                    left: 12,
                    top: 44,
                    width: 290,
                    height: 4,
                    borderRadius: 2,
                    backgroundColor: TOKENS.colors.accentRose,
                    boxShadow: `0 0 12px ${TONE_STYLES.rose.glow}`,
                    transform: `scaleX(${strikeP}) rotate(-7deg)`,
                    transformOrigin: "left center",
                  }}
                />
              </div>
            </>
          ) : null}
        </ChecklistRow>
      </div>

      {/* ---------------- Row 02: fit all weights comfortably ---------------- */}
      {frame >= cComfortably ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: ROW_STEP,
            width: 1760,
            height: ROW_HEIGHT,
            ...popStyle(frame, fps, cComfortably, 20, 0.97),
          }}
        >
          <ChecklistRow index="02" title="Fit all weights comfortably" accentTone="cyan">
            {/* Memory-fit mini bar */}
            <div
              style={{
                position: "absolute",
                left: CONTENT_X,
                top: 42,
                width: 700,
                height: 44,
                borderRadius: 14,
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: `1px solid ${TOKENS.colors.border}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: "58%",
                  borderRadius: 12,
                  backgroundColor: "rgba(56, 189, 248, 0.22)",
                  border: `2px solid ${TOKENS.colors.accent}`,
                  boxShadow: `0 0 18px ${TONE_STYLES.cyan.glow}`,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 16,
                  boxSizing: "border-box",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    whiteSpace: "nowrap",
                  }}
                >
                  weights + cache + headroom
                </span>
              </div>
            </div>
            {/* Ceiling line */}
            <div
              style={{
                position: "absolute",
                left: CONTENT_X + 700,
                top: 26,
                height: 76,
                borderLeft: `2px dashed ${TOKENS.colors.accentRose}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 1352,
                top: 26,
                width: 370,
                display: "flex",
                flexDirection: "column",
                gap: 4,
              }}
            >
              <div>
                <Pill tone="emerald" size="sm">
                  ~60% · room to breathe
                </Pill>
              </div>
              <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                under the memory ceiling, before overhead
              </span>
            </div>
          </ChecklistRow>
        </div>
      ) : null}

      {/* ---------------- Row 03: quant + context + measure ---------------- */}
      {frame >= cQuant ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: ROW_STEP * 2,
            width: 1760,
            height: ROW_HEIGHT,
            opacity: quantP,
            transform: `translateY(${interpolate(quantP, [0, 1], [20, 0])}px)`,
          }}
        >
          <ChecklistRow index="03" title="Pick a quant + dial context" accentTone="amber">
            {/* Q4_K_M chip */}
            <div
              style={{
                position: "absolute",
                left: CONTENT_X,
                top: 34,
                width: 156,
                height: 52,
                boxSizing: "border-box",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                boxShadow: `0 0 18px ${TONE_STYLES.amber.glow}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 1,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                  lineHeight: 1.05,
                }}
              >
                Q4_K_M
              </span>
              <span style={{ fontSize: 12, color: TOKENS.colors.textSecondary }}>
                4-bit mixed
              </span>
            </div>

            {/* Context slider */}
            <div
              style={{
                position: "absolute",
                left: 806,
                top: 30,
                width: 270,
                height: 60,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span>context length</span>
                <span style={{ color: TOKENS.colors.accent }}>dial to the task</span>
              </div>
              <div
                style={{
                  position: "relative",
                  marginTop: 12,
                  width: 270,
                  height: 12,
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.08)",
                  border: `1px solid ${TOKENS.colors.border}`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: "42%",
                    borderRadius: 999,
                    backgroundColor: "rgba(56, 189, 248, 0.75)",
                    boxShadow: `0 0 12px ${TONE_STYLES.cyan.glow}`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: "calc(42% - 11px)",
                    top: -6,
                    width: 22,
                    height: 22,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.textPrimary,
                    boxShadow: "0 0 10px rgba(255, 255, 255, 0.35)",
                  }}
                />
              </div>
              <div
                style={{
                  marginTop: 7,
                  display: "flex",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  color: TOKENS.colors.textMuted,
                }}
              >
                <span>4K</span>
                <span>32K</span>
              </div>
            </div>

            {/* Measure gauge */}
            {frame >= cMeasure ? (
              <div
                style={{
                  position: "absolute",
                  left: 1146,
                  top: 20,
                  width: 580,
                  height: 80,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  ...popStyle(frame, fps, cMeasure, 14, 0.94),
                }}
              >
                <MiniSpeedometer progress={measureP} />
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                      whiteSpace: "nowrap",
                    }}
                  >
                    t/s on your prompt
                  </span>
                  <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    your machine · your prompt · your quant
                  </span>
                </div>
              </div>
            ) : null}
          </ChecklistRow>
        </div>
      ) : null}

      {/* ---------------- Row 04: choose a runner ---------------- */}
      {frame >= cRunner ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: ROW_STEP * 3,
            width: 1760,
            height: ROW_HEIGHT,
            ...popStyle(frame, fps, cRunner, 20, 0.97),
          }}
        >
          <ChecklistRow index="04" title="Choose a runner" accentTone="cyan">
            <div
              style={{
                position: "absolute",
                left: CONTENT_X,
                top: 34,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              {[
                { name: "LM Studio", role: "desktop chat", tone: "cyan" as const },
                { name: "Ollama", role: "local server", tone: "cyan" as const },
                { name: "llama.cpp", role: "direct control", tone: "amber" as const },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    width: 348,
                    height: 52,
                    boxSizing: "border-box",
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES[item.tone].bg,
                    border: `1.5px solid ${TONE_STYLES[item.tone].border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: TONE_STYLES[item.tone].main,
                    }}
                  >
                    {item.name}
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
                    {item.role}
                  </span>
                </div>
              ))}
            </div>
          </ChecklistRow>
        </div>
      ) : null}

      {/* ---------------- Row 05: spill fix ---------------- */}
      {frame >= cSpills ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: ROW_STEP * 4,
            width: 1760,
            height: ROW_HEIGHT,
            ...popStyle(frame, fps, cSpills, 20, 0.97),
          }}
        >
          <ChecklistRow
            index="05"
            title="If it spills"
            subtitle="→ reduce size or context until it fits"
            accentTone="rose"
            titleColor={TOKENS.colors.accentRose}
          >
            {/* Overflow memory bar */}
            <div
              style={{
                position: "absolute",
                left: CONTENT_X,
                top: 40,
                width: 600,
                height: 44,
                borderRadius: 14,
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: `1px solid ${TOKENS.colors.border}`,
                overflow: "visible",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 480,
                  height: 42,
                  borderRadius: 12,
                  backgroundColor: "rgba(245, 158, 11, 0.16)",
                  border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 480,
                  top: 0,
                  width: 106,
                  height: 42,
                  boxSizing: "border-box",
                  borderRadius: "0 12px 12px 0",
                  backgroundColor: "rgba(251, 113, 133, 0.24)",
                  border: `2px solid ${TOKENS.colors.accentRose}`,
                  boxShadow: `0 0 20px ${TONE_STYLES.rose.glow}`,
                  backgroundImage:
                    "repeating-linear-gradient(45deg, rgba(251, 113, 133, 0.35) 0 7px, rgba(251, 113, 133, 0.08) 7px 14px)",
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 480,
                  top: -14,
                  height: 70,
                  borderLeft: `2px dashed ${TOKENS.colors.accentRose}`,
                }}
              />
              <span
                style={{
                  position: "absolute",
                  left: 480,
                  top: -34,
                  transform: "translateX(-50%)",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                  whiteSpace: "nowrap",
                }}
              >
                fast memory ceiling
              </span>
            </div>

            {/* Spill fix */}
            <div
              style={{
                position: "absolute",
                left: 1280,
                top: 24,
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: spillsP,
                transform: `translateX(${interpolate(spillsP, [0, 1], [14, 0])}px)`,
              }}
            >
              <svg width={42} height={42} viewBox="0 0 42 42" style={{ flexShrink: 0 }}>
                <circle
                  cx={21}
                  cy={21}
                  r={18}
                  fill="none"
                  stroke={TOKENS.colors.accentEmerald}
                  strokeWidth={2.5}
                />
                <path
                  d="M 21 11 V 29 M 14 22 L 21 29 L 28 22"
                  fill="none"
                  stroke={TOKENS.colors.accentEmerald}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    whiteSpace: "nowrap",
                  }}
                >
                  reduce size or context
                </span>
                <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                  until it fits back in fast memory
                </span>
              </div>
            </div>
          </ChecklistRow>
        </div>
      ) : null}
    </div>
  );

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={cJob} volume={0.26} />
      <Sfx name="pop-out" from={cLeaderboard} volume={0.24} />
      <Sfx name="slide" from={cComfortably} volume={0.24} />
      <Sfx name="data-blip" from={cQuant} volume={0.26} />
      <Sfx name="tick-digital" from={cMeasure} volume={0.26} />
      <Sfx name="magnetic-snap" from={cRunner} volume={0.26} />
      <Sfx name="error-buzz" from={cSpills} volume={0.24} />

      <SceneBeat window={win1}>
        <SectionTitle title="How to pick a local model" tone="cyan" />
        {renderChecklist()}
      </SceneBeat>
      <SceneBeat window={win2}>
        <SectionTitle title="How to pick a local model" tone="cyan" />
        {renderChecklist()}
      </SceneBeat>
    </Stage>
  );
};
