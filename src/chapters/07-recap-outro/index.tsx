import React from "react";
import { BookOpen, Check, MessageSquare, Repeat, ThumbsUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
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
import { OutroScene } from "../../ui/OutroScene";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const COLUMNS: Array<{
  step: string;
  label: string;
  glyph: LucideIcon;
  supplies: string;
  desc: string;
  tone: SemanticTone;
}> = [
  {
    step: "01",
    label: "PRETRAINING",
    glyph: BookOpen,
    supplies: "knowledge",
    desc: "absorbs language and world knowledge",
    tone: "cyan",
  },
  {
    step: "02",
    label: "SFT",
    glyph: MessageSquare,
    supplies: "examples",
    desc: "imitates curated demonstrations",
    tone: "cyan",
  },
  {
    step: "03",
    label: "PREFERENCES",
    glyph: ThumbsUp,
    supplies: "judgment",
    desc: "learns what people actually prefer",
    tone: "amber",
  },
  {
    step: "04",
    label: "RL",
    glyph: Repeat,
    supplies: "practice",
    desc: "tries, scores itself, improves",
    tone: "emerald",
  },
];

const COL_LEFT = 96;
const COL_TOP = 172;
const COL_W = 266;
const COL_H = 468;
const COL_GAP = 20;

const ASSISTANT = { left: 1276, top: 172, width: 394, height: 468 } as const;

const colLeft = (i: number): number => COL_LEFT + i * (COL_W + COL_GAP);

const RecapBeat: React.FC<{
  frame: number;
  fps: number;
  knowledgeCue: number;
  examplesCue: number;
  judgmentCue: number;
  practiceCue: number;
  assistantCue: number;
  instructionsCue: number;
  respectsCue: number;
  reasonCue: number;
  sameCue: number;
  weights2Cue: number;
  manufacturedCue: number;
}> = ({
  frame,
  fps,
  knowledgeCue,
  examplesCue,
  judgmentCue,
  practiceCue,
  assistantCue,
  instructionsCue,
  respectsCue,
  reasonCue,
  sameCue,
  weights2Cue,
  manufacturedCue,
}) => {
  const colCues = [knowledgeCue, examplesCue, judgmentCue, practiceCue];
  const reframe = Math.max(0, Math.min(1, springAt(frame, fps, assistantCue, { damping: 20, stiffness: 120 })));
  const assistantP = Math.max(0, Math.min(1, springAt(frame, fps, assistantCue, { damping: 16, stiffness: 150 })));
  const rowCues = [instructionsCue, respectsCue, reasonCue];
  const sameP = Math.max(0, Math.min(1, springAt(frame, fps, sameCue, { damping: 14, stiffness: 170 })));
  const thesisP = Math.max(0, Math.min(1, springAt(frame, fps, weights2Cue, { damping: 16, stiffness: 150 })));
  const beamDraw = progressBetween(frame, weights2Cue, weights2Cue + 28);
  const stampSpring = springAt(frame, fps, weights2Cue + 2, { damping: 13, stiffness: 190 });
  const s = Math.max(0, Math.min(1.12, stampSpring));
  const flowT = frame >= weights2Cue ? ((frame - weights2Cue) % 42) / 42 : 0;
  const manuPulse = frame >= manufacturedCue ? Math.sin(((frame - manufacturedCue) % 28) / 28 * Math.PI) : 0;

  return (
    <>
      {/* Single-line centered title */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 42,
          textAlign: "center",
          fontFamily: TOKENS.fonts.display,
          fontSize: 54,
          fontWeight: 700,
          letterSpacing: "-0.03em",
          lineHeight: 1.05,
          color: TOKENS.colors.textPrimary,
          whiteSpace: "nowrap",
        }}
      >
        What post-training actually does
      </div>

      {/* Four sources — start centered, glide left when the ASSISTANT card arrives */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: 1760,
          height: 972,
          transform: `translateX(${interpolate(reframe, [0, 1], [222, 0])}px)`,
        }}
      >
        {COLUMNS.map((col, i) => {
          const Glyph = col.glyph;
          const t = TONE_STYLES[col.tone];
          const cs = springAt(frame, fps, colCues[i], { damping: 15, stiffness: 150 });
          const lit = Math.max(0, Math.min(1, cs));
          const pulse = lit > 0.01 ? Math.sin(frame / 12 + i * 1.1) : 0;
          const glyphBob = Math.sin(frame / 18 + i * 1.4) * 2.5;
          return (
            <div
              key={col.label}
              style={{
                position: "absolute",
                left: colLeft(i),
                top: COL_TOP,
                width: COL_W,
                height: COL_H,
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${lit > 0.25 ? t.border : TOKENS.colors.border}`,
                boxShadow:
                  lit > 0.05
                    ? `0 16px 36px rgba(0,0,0,0.3), 0 0 ${44 * lit + 14 * Math.max(0, pulse) * lit}px ${t.glow}`
                    : "0 16px 36px rgba(0,0,0,0.28)",
                padding: "26px 24px",
                boxSizing: "border-box",
                transform: `scale(${1 + 0.025 * lit + 0.008 * pulse * lit})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                <span
                  style={{
                    padding: "3px 9px",
                    borderRadius: 8,
                    backgroundColor: t.bg,
                    border: `1px solid ${t.border}`,
                    color: t.main,
                  }}
                >
                  {col.step}
                </span>
                <span style={{ whiteSpace: "nowrap" }}>{col.label}</span>
              </div>

              <div
                style={{
                  marginTop: 30,
                  width: 96,
                  height: 96,
                  borderRadius: 26,
                  backgroundColor: t.bg,
                  border: `1.5px solid ${t.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `translateY(${glyphBob}px) scale(${1 + 0.12 * lit + 0.06 * Math.max(0, pulse) * lit}) rotate(${pulse * 3 * lit}deg)`,
                  boxShadow: lit > 0.05 ? `0 0 ${36 * lit + 14 * Math.max(0, pulse) * lit}px ${t.glow}` : "none",
                }}
              >
                <Glyph size={48} color={t.main} strokeWidth={2.2} />
              </div>

              {lit > 0.01 ? (
                <div
                  style={{
                    opacity: Math.min(1, lit * 1.15),
                    transform: `translateY(${interpolate(lit, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      marginTop: 30,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: t.main,
                    }}
                  >
                    supplies
                  </div>
                  <div
                    style={{
                      marginTop: 2,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 44,
                      fontWeight: 700,
                      letterSpacing: "-0.025em",
                      lineHeight: 1.08,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {col.supplies}
                  </div>
                  <div
                    style={{
                      marginTop: 16,
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 18,
                      lineHeight: 1.35,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    {col.desc}
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* Converging beams from all four columns into ASSISTANT */}
      {beamDraw > 0.01 ? (
        <svg
          width={1760}
          height={972}
          viewBox="0 0 1760 972"
          style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
        >
          {COLUMNS.map((col, i) => {
            const x = colLeft(i) + COL_W / 2;
            const y = COL_TOP + COL_H + 4;
            const path = `M ${x} ${y} C ${x} ${y + 96}, 1350 ${y + 96}, 1450 ${ASSISTANT.top + COL_H + 8}`;
            const color =
              col.tone === "amber"
                ? TOKENS.colors.accentWarm
                : col.tone === "emerald"
                  ? TOKENS.colors.accentEmerald
                  : TOKENS.colors.accent;
            return (
              <g key={col.label}>
                <path
                  d={path}
                  fill="none"
                  stroke={color}
                  strokeWidth={3.5}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - beamDraw}
                  opacity={0.78}
                />
                {beamDraw > 0.85 ? (
                  <circle
                    cx={interpolate(flowT, [0, 1], [x, 1450])}
                    cy={interpolate(flowT, [0, 0.5, 1], [y, y + 52, ASSISTANT.top + COL_H + 8])}
                    r={6}
                    fill={color}
                    opacity={Math.sin(flowT * Math.PI) * 0.95}
                  />
                ) : null}
              </g>
            );
          })}
        </svg>
      ) : null}

      {/* ASSISTANT endpoint card — enters on "assistant" */}
      {assistantP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: ASSISTANT.left,
            top: ASSISTANT.top,
            width: ASSISTANT.width,
            height: ASSISTANT.height,
            borderRadius: 28,
            backgroundColor: thesisP > 0.2 ? "rgba(9, 25, 27, 0.96)" : TOKENS.colors.surface,
            border: `1.5px solid ${thesisP > 0.2 ? TONE_STYLES.emerald.border : TOKENS.colors.borderStrong}`,
            boxShadow:
              thesisP > 0.05
                ? `0 18px 42px rgba(0,0,0,0.34), 0 0 ${56 * thesisP + 18 * manuPulse}px ${TOKENS.colors.accentEmeraldGlow}`
                : "0 18px 42px rgba(0,0,0,0.3)",
            padding: "26px 26px",
            boxSizing: "border-box",
            opacity: Math.min(1, assistantP * 1.4),
            transform: `translateX(${interpolate(assistantP, [0, 1], [26, 0])}px) scale(${interpolate(assistantP, [0, 1], [0.94, 1])})`,
            transformOrigin: "center center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: TOKENS.colors.accentEmerald,
            }}
          >
            <span>OUTPUT</span>
            {sameP > 0.01 ? (
              <span
                style={{
                  padding: "4px 10px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  color: TOKENS.colors.accent,
                  fontSize: 12,
                  letterSpacing: "0.08em",
                  opacity: Math.min(1, sameP),
                  transform: `scale(${interpolate(sameP, [0, 1], [0.84, 1])})`,
                }}
              >
                SAME WEIGHTS
              </span>
            ) : null}
          </div>

          <div
            style={{
              marginTop: 12,
              fontFamily: TOKENS.fonts.display,
              fontSize: 50,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: TOKENS.colors.textPrimary,
            }}
          >
            ASSISTANT
          </div>
          {sameP > 0.01 ? (
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.sans,
                fontSize: 17,
                lineHeight: 1.35,
                color: TOKENS.colors.textSecondary,
                opacity: Math.min(1, sameP),
                transform: `translateY(${interpolate(sameP, [0, 1], [8, 0])}px)`,
              }}
            >
              same base model · new behavior
            </div>
          ) : null}

          <div
            style={{
              marginTop: 26,
              height: 1.5,
              backgroundColor: TOKENS.colors.border,
            }}
          />

          <div style={{ marginTop: 24, display: "flex", flexDirection: "column", gap: 22 }}>
            {[
              "Follows instructions",
              "Respects human preferences",
              "Reasons through hard problems",
            ].map((line, i) => {
              const rowP = Math.max(0, Math.min(1.05, springAt(frame, fps, rowCues[i], { damping: 15, stiffness: 170 })));
              if (rowP <= 0.01) {
                return null;
              }
              return (
                <div
                  key={line}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    opacity: Math.min(1, rowP),
                    transform: `translateX(${interpolate(Math.min(1, rowP), [0, 1], [12, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      boxShadow: `0 0 ${12 + 6 * Math.sin(frame / 16 + i)}px ${TOKENS.colors.accentEmeraldGlow}`,
                    }}
                  >
                    <Check size={22} color={TOKENS.colors.accentEmerald} strokeWidth={3.2} />
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.sans,
                      fontSize: 20,
                      fontWeight: 600,
                      lineHeight: 1.25,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {line}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Thesis stamp — lands on "weights" (not the final word) and pulses on "manufactured" */}
      {s > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            top: 786,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              padding: "16px 38px",
              borderRadius: 20,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `3px solid ${TONE_STYLES.emerald.border}`,
              boxShadow: `0 14px 34px rgba(0,0,0,0.36), 0 0 ${38 + 22 * manuPulse}px ${TOKENS.colors.accentEmeraldGlow}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 38,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.accentEmerald,
              whiteSpace: "nowrap",
              opacity: Math.min(1, s),
              transform: `rotate(-3deg) scale(${interpolate(s, [0, 1], [1.4, 1]) + 0.03 * manuPulse})`,
            }}
          >
            BEHAVIOR MANUFACTURED
          </div>
        </div>
      ) : null}
    </>
  );
};

export const RecapOutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [recapClip, outroClip] = clips;

  const recap = clipRange(recapClip, chapter.startFrame, 0, chapter.durationInFrames);
  const knowledgeCue = cueFrame(
    recapClip,
    "knowledge",
    Math.round(recap.duration * 0.22),
    chapter.startFrame
  );
  const examplesCue = cueFrame(
    recapClip,
    "examples",
    Math.round(recap.duration * 0.32),
    chapter.startFrame
  );
  const judgmentCue = cueFrame(
    recapClip,
    "judgment",
    Math.round(recap.duration * 0.4),
    chapter.startFrame
  );
  const practiceCue = cueFrame(
    recapClip,
    "practice",
    Math.round(recap.duration * 0.5),
    chapter.startFrame
  );
  const assistantCue = cueFrame(
    recapClip,
    "assistant",
    Math.round(recap.duration * 0.6),
    chapter.startFrame
  );
  const instructionsCue = cueFrame(
    recapClip,
    "instructions",
    Math.round(recap.duration * 0.64),
    chapter.startFrame
  );
  const respectsCue = cueFrame(
    recapClip,
    "respects",
    Math.round(recap.duration * 0.7),
    chapter.startFrame
  );
  const reasonCue = cueFrame(
    recapClip,
    "reason",
    Math.round(recap.duration * 0.74),
    chapter.startFrame
  );
  const sameCue = cueFrame(
    recapClip,
    "same",
    Math.round(recap.duration * 0.84),
    chapter.startFrame
  );
  const weights2Cue = cueFrame(
    recapClip,
    "weights",
    Math.round(recap.duration * 0.87),
    chapter.startFrame,
    1
  );
  const manufacturedCue = cueFrame(
    recapClip,
    "manufactured",
    Math.round(recap.duration * 0.93),
    chapter.startFrame
  );
  const recapWindow = sceneWindow(frame, recap.start, recap.end, { fadeInFrames: 0 });
  const outroStart = clipRange(outroClip, chapter.startFrame, 0, chapter.durationInFrames).start;

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="data-blip" from={knowledgeCue} volume={0.18} />
      <Sfx name="data-blip" from={examplesCue} volume={0.16} />
      <Sfx name="data-blip" from={judgmentCue} volume={0.16} />
      <Sfx name="data-blip" from={practiceCue} volume={0.16} />
      <Sfx name="pop-in" from={assistantCue} volume={0.16} />
      <Sfx name="bass-drop" from={weights2Cue + 2} volume={0.18} durationInFrames={26} />
      <Sfx name="chime-positive" from={weights2Cue + 20} volume={0.14} />

      <SceneBeat window={recapWindow}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <RecapBeat
            frame={frame}
            fps={fps}
            knowledgeCue={knowledgeCue}
            examplesCue={examplesCue}
            judgmentCue={judgmentCue}
            practiceCue={practiceCue}
            assistantCue={assistantCue}
            instructionsCue={instructionsCue}
            respectsCue={respectsCue}
            reasonCue={reasonCue}
            sameCue={sameCue}
            weights2Cue={weights2Cue}
            manufacturedCue={manufacturedCue}
          />
        </div>
      </SceneBeat>

      <OutroScene
        clip={outroClip}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={outroStart - 10}
      />
    </Stage>
  );
};
