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
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { Card, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type ChecklistRow = {
  num: string;
  label: string;
  kicker: string;
  detail: React.ReactNode;
  tone: SemanticTone;
  cue: "conditioned" | "timid" | "healthy" | "decoupled";
};

const ROWS: ChecklistRow[] = [
  {
    num: "01",
    label: "Condition",
    kicker: "SHAPE OF THE VALLEY",
    detail: "Badly conditioned valley? Try momentum or a second-order method",
    tone: "amber",
    cue: "conditioned",
  },
  {
    num: "02",
    label: "Step size",
    kicker: "RATE & SCHEDULE",
    detail: "Too timid or too aggressive? Tune, warm up, or decay",
    tone: "emerald",
    cue: "timid",
  },
  {
    num: "03",
    label: "Noise",
    kicker: "MINIBATCH & BATCH",
    detail: "Is minibatch noise healthy? Scale batch with the step size",
    tone: "cyan",
    cue: "healthy",
  },
  {
    num: "04",
    label: "Adaptivity",
    kicker: "SCALING & DECAY",
    detail: (
      <>
        Using adaptive scaling?{" "}
        <span style={{ color: TOKENS.colors.accentEmerald, fontWeight: 700 }}>
          Decouple weight decay
        </span>
      </>
    ),
    tone: "rose",
    cue: "decoupled",
  },
];

export const RecapAndOutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipP12 = clips[0];
  const beatP12 = clipRange(clipP12, chapter.startFrame, 0, chapter.durationInFrames);

  const p12Window = sceneWindow(frame, beatP12.start, beatP12.end, {
    fadeInFrames: 0,
    keepAtEnd: false,
    fadeOutFrames: 8,
  });

  const cuePlateaus = cueFrame(clipP12, "plateaus", Math.round(beatP12.duration * 0.04), chapter.startFrame);
  const cueExplain = cueFrame(clipP12, "explain", Math.round(beatP12.duration * 0.84), chapter.startFrame);

  const rowCues: Record<ChecklistRow["cue"], number> = {
    conditioned: cueFrame(clipP12, "conditioned", Math.round(beatP12.duration * 0.16), chapter.startFrame),
    timid: cueFrame(clipP12, "timid", Math.round(beatP12.duration * 0.35), chapter.startFrame),
    healthy: cueFrame(clipP12, "healthy", Math.round(beatP12.duration * 0.55), chapter.startFrame),
    decoupled: cueFrame(clipP12, "decoupled", Math.round(beatP12.duration * 0.77), chapter.startFrame),
  };

  const plateausP = springAt(frame, fps, cuePlateaus, { damping: 18, stiffness: 120 });
  const explainP = springAt(frame, fps, cueExplain, { damping: 16, stiffness: 150 });

  const railDraw = progressBetween(frame, cuePlateaus, cuePlateaus + 46);
  const titleIntro = interpolate(frame, [0, 18], [0.985, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="cyan">
      <SceneBeat window={p12Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Single-line centered checklist title */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 46,
              display: "flex",
              justifyContent: "center",
              transform: `translateY(${interpolate(titleIntro, [0, 1], [10, 0])}px) scale(${titleIntro})`,
              transformOrigin: "center top",
            }}
          >
            <SectionTitle
              eyebrow="RECAP · FOUR DIAGNOSTIC QUESTIONS"
              title="When training plateaus, ask four questions"
              tone="cyan"
              align="center"
              style={{ marginBottom: 0 }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 160,
              width: 148,
              height: 4,
              marginLeft: -74,
              borderRadius: 2,
              backgroundColor: TOKENS.colors.accent,
              boxShadow: "0 0 18px rgba(56, 189, 248, 0.45)",
              transform: `scaleX(${Math.max(0.15, plateausP)})`,
              transformOrigin: "center center",
            }}
          />

          {/* Fixed-height checklist stage */}
          <div
            style={{
              position: "absolute",
              left: 240,
              top: 224,
              width: 1280,
              height: 566,
            }}
          >
            {/* Thin horizontal timeline rail (draws on "plateaus") */}
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 0,
                height: 3,
                borderRadius: 2,
                background: `linear-gradient(90deg, ${TOKENS.colors.accent}, ${TOKENS.colors.accentWarm})`,
                opacity: 0.7,
                transform: `scaleX(${railDraw})`,
                transformOrigin: "left center",
              }}
            />

            {ROWS.map((row, idx) => {
              const p = springAt(frame, fps, rowCues[row.cue], { damping: 16, stiffness: 150 });
              if (p <= 0.01) {
                return null;
              }
              const t = TONE_STYLES[row.tone];
              return (
                <div
                  key={row.num}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 28 + idx * 130,
                    width: 1280,
                    height: 116,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px) scale(${interpolate(p, [0, 1], [0.97, 1])})`,
                    transformOrigin: "center center",
                  }}
                >
                  <Card
                    tone={row.tone}
                    padding={0}
                    style={{
                      width: 1280,
                      height: 116,
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      gap: 22,
                      padding: "0 26px",
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 18,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 24,
                        fontWeight: 800,
                        color: t.main,
                      }}
                    >
                      {row.num}
                    </div>
                    <div style={{ width: 222, flexShrink: 0, display: "flex", flexDirection: "column", gap: 3 }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 28,
                          fontWeight: 700,
                          lineHeight: 1.1,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {row.label}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 13,
                          fontWeight: 800,
                          letterSpacing: "0.08em",
                          color: t.main,
                        }}
                      >
                        {row.kicker}
                      </span>
                    </div>
                    <div style={{ width: 1, height: 58, backgroundColor: "rgba(255, 255, 255, 0.12)", flexShrink: 0 }} />
                    <span
                      style={{
                        flex: 1,
                        fontFamily: TOKENS.fonts.sans,
                        fontSize: 24,
                        fontWeight: 500,
                        lineHeight: 1.3,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {row.detail}
                    </span>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Summary bar (mounts on "explain") */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 838,
              display: "flex",
              justifyContent: "center",
            }}
          >
            {explainP > 0.01 ? (
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "16px 36px",
                  borderRadius: 999,
                  backgroundColor: "rgba(52, 211, 153, 0.09)",
                  border: "1.5px solid rgba(52, 211, 153, 0.42)",
                  boxShadow: "0 0 28px rgba(52, 211, 153, 0.16)",
                  ...slideUpStyle(frame, fps, cueExplain, 18),
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Name the problem
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                  →
                </span>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                  pick the tool
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* SFX for paragraph 12 */}
      <Sfx name="slide" from={cuePlateaus} volume={0.18} durationInFrames={30} />
      <Sfx name="pop-in" from={rowCues.conditioned} volume={0.26} />
      <Sfx name="pop-in" from={rowCues.timid} volume={0.26} />
      <Sfx name="pop-in" from={rowCues.healthy} volume={0.26} />
      <Sfx name="pop-in" from={rowCues.decoupled} volume={0.26} />
      <Sfx name="success-ding" from={cueExplain} volume={0.2} durationInFrames={30} />

      {/* Paragraph 13: reusable Spokio Studio outro CTA (enters 10 frames early to crossfade with P12) */}
      <OutroScene
        clip={clips[1]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={Math.max(beatP12.start, beatP12.end - 10)}
      />
    </Stage>
  );
};
