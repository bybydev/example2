import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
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
import { Card, GaugeRing, Pill, SceneBeat } from "../../ui/primitives";
import { SvgLink } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const TicketIcon: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8.5A2.5 2.5 0 0 1 5.5 6h13A2.5 2.5 0 0 1 21 8.5v1.2a2.3 2.3 0 0 0 0 4.6v1.2a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 15.5v-1.2a2.3 2.3 0 0 0 0-4.6V8.5Z" />
    <path d="M14.5 6.5v11" strokeDasharray="2.5 3" />
  </svg>
);

const AnswerIcon: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4.5h14a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-7l-4.5 3.5v-3.5H5A1.5 1.5 0 0 1 3.5 15V6A1.5 1.5 0 0 1 5 4.5Z" />
    <path d="m8 10 2.2 2.2L16 7" />
  </svg>
);

const RuleIcon: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3.5 19 6v5.4c0 4.2-2.8 7.3-7 9.1-4.2-1.8-7-4.9-7-9.1V6l7-2.5Z" />
    <path d="m8.5 12 2.4 2.4 4.6-4.8" />
  </svg>
);

const ThresholdIcon: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 8h16M4 16h16" />
    <path d="M12 5.5v5M12 13.5v5" />
    <circle cx={12} cy={8} r={2.2} fill={color} stroke="none" />
    <circle cx={12} cy={16} r={2.2} fill={color} stroke="none" />
  </svg>
);

const FolderIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M3.5 7A2.5 2.5 0 0 1 6 4.5h4l2 2h6A2.5 2.5 0 0 1 20.5 9v8A2.5 2.5 0 0 1 18 19.5H6A2.5 2.5 0 0 1 3.5 17V7Z" />
  </svg>
);

const PipelineSlot: React.FC<{
  index: number;
  label: string;
  title: string;
  detail: string;
  tone: SemanticTone;
  cue: number;
  frame: number;
  fps: number;
  icon: React.ReactNode;
}> = ({ index, label, title, detail, tone, cue, frame, fps, icon }) => {
  const t = TONE_STYLES[tone];
  const fill = springAt(frame, fps, cue, { damping: 16, stiffness: 190 });
  const active = frame >= cue;

  return (
    <div
      style={{
        width: 386,
        height: 318,
        boxSizing: "border-box",
        borderRadius: 24,
        padding: 26,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        position: "relative",
        backgroundColor: active ? t.bg : "rgba(255, 255, 255, 0.025)",
        border: active ? `2px solid ${t.main}` : "2px dashed rgba(255, 255, 255, 0.2)",
        boxShadow: active ? `0 0 36px ${t.glow}, 0 16px 36px rgba(0, 0, 0, 0.3)` : "none",
        transform: active
          ? `translateY(${interpolate(fill, [0, 1], [18, 0])}px) scale(${interpolate(fill, [0, 1], [0.95, 1])})`
          : undefined,
      }}
    >
      {active ? (
        <>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: t.main,
            }}
          >
            {index} · {label}
          </div>
          <div style={{ color: t.main, height: 36, display: "flex", alignItems: "center" }}>{icon}</div>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 31,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            {title}
          </div>
          <div style={{ fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>{detail}</div>
        </>
      ) : (
        <>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.textMuted,
            }}
          >
            0{index}
          </div>
          <div
            style={{
              margin: "auto",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 68,
              fontWeight: 800,
              color: "rgba(255, 255, 255, 0.08)",
            }}
          >
            ?
          </div>
        </>
      )}
    </div>
  );
};

const MessyTicket: React.FC<{
  tag: string;
  line: string;
  detail: string;
  tone: SemanticTone;
  rotate: number;
  opacity: number;
  offsetX: number;
  zIndex: number;
}> = ({ tag, line, detail, tone, rotate, opacity, offsetX, zIndex }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        position: "absolute",
        top: 26,
        width: 280,
        height: 218,
        boxSizing: "border-box",
        padding: 22,
        borderRadius: 22,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        boxShadow: `0 0 26px ${t.glow}, 0 16px 32px rgba(0, 0, 0, 0.34)`,
        transform: `translateX(${offsetX}px) rotate(${rotate}deg) scale(${interpolate(opacity, [0, 1], [0.9, 1])})`,
        opacity: Math.min(1, opacity),
        display: "flex",
        flexDirection: "column",
        gap: 10,
        zIndex,
      }}
    >
      <Pill tone={tone} size="sm">
        {tag}
      </Pill>
      <div
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: 24,
          fontWeight: 700,
          lineHeight: 1.15,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {line}
      </div>
      <div style={{ fontSize: 16, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>{detail}</div>
    </div>
  );
};

/**
 * 03-anatomy — Two beats:
 * P4: Four-part eval anatomy expanded on a spacious centered pipeline.
 * P5: Support-bot worked example: messy tickets, task, citation, 95% + 0 wrong approvals.
 */
export const AnatomyChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const partsClip = clips[0];
  const exampleClip = clips[1];
  const beat1 = clipRange(partsClip, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(exampleClip, chapter.startFrame, 0, chapter.durationInFrames);

  // P4 — Four Parts
  const experimentCue = cueFrame(partsClip, "experiment", 62, chapter.startFrame);
  const datasetCue = cueFrame(partsClip, "dataset", 175, chapter.startFrame);
  const taskSlotCue = cueFrame(partsClip, "task", 270, chapter.startFrame);
  const graderCue = cueFrame(partsClip, "grader", 360, chapter.startFrame);
  const thresholdCue = cueFrame(partsClip, "threshold", 450, chapter.startFrame);
  const folderCue = cueFrame(partsClip, "folder", 560, chapter.startFrame);
  const failuresCue = cueFrame(partsClip, "choosing", 640, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end);
  const expSpring = springAt(frame, fps, experimentCue, { damping: 17, stiffness: 150 });
  const headerY = interpolate(expSpring, [0, 1], [290, 0]);
  const pillFontSize = interpolate(expSpring, [0, 1], [58, 24]);
  const titleOpacity = progressBetween(frame, experimentCue + 2, experimentCue + 16);
  const slotsOpacity = Math.min(1, expSpring);
  const underlineProgress = progressBetween(frame, failuresCue, failuresCue + 20);
  const folderStyle = slideUpStyle(frame, fps, folderCue, 18);
  const failuresStyle = slideUpStyle(frame, fps, failuresCue, 16);

  // P5 — Support-Bot Example
  const refundsCue = cueFrame(exampleClip, "refunds", 150, chapter.startFrame);
  const ticketsCue = cueFrame(exampleClip, "tickets", 230, chapter.startFrame);
  const taskCue = cueFrame(exampleClip, "task", 388, chapter.startFrame);
  const citationCue = cueFrame(exampleClip, "citation", 450, chapter.startFrame);
  const specificCue = cueFrame(exampleClip, "specific", 790, chapter.startFrame);
  const ninetyCue = cueFrame(exampleClip, "ninety", 590, chapter.startFrame);
  const approvalsCue = cueFrame(exampleClip, "approvals", 640, chapter.startFrame);

  const window2 = sceneWindow(frame, beat2.start, beat2.end, { keepAtEnd: true });
  const refundSpring = springAt(frame, fps, refundsCue, { damping: 16, stiffness: 175 });
  const ticketsSpring = springAt(frame, fps, ticketsCue, { damping: 15, stiffness: 170 });
  const reframeSpring = springAt(frame, fps, ninetyCue, { damping: 16, stiffness: 150 });
  const taskSpring = springAt(frame, fps, taskCue, { damping: 16, stiffness: 170 });
  const citeSpring = springAt(frame, fps, citationCue, { damping: 16, stiffness: 170 });
  const specificStyle = slideUpStyle(frame, fps, specificCue, 16);
  const ninetySpring = springAt(frame, fps, ninetyCue, { damping: 15, stiffness: 155 });
  const gaugeProgress = progressBetween(frame, ninetyCue, ninetyCue + 26);
  const linkProgress = progressBetween(frame, citationCue + 6, citationCue + 24);
  const approvalsSpring = springAt(frame, fps, approvalsCue, { damping: 11, stiffness: 220 });
  const approvalsEmerald = frame >= approvalsCue + 8;
  const approvalsTone = approvalsEmerald ? TONE_STYLES.emerald : TONE_STYLES.rose;
  const counterOpacity = frame >= ticketsCue ? Math.min(1, ticketsSpring) : 0;
  const leftShift = interpolate(reframeSpring, [0, 1], [410, 0]);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* P4 SFX */}
      <Sfx name="pop-in" from={experimentCue} volume={0.26} />
      <Sfx name="slide" from={datasetCue} volume={0.24} />
      <Sfx name="click-subtle" from={taskSlotCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={graderCue} volume={0.26} />
      <Sfx name="tick-digital" from={thresholdCue} volume={0.24} />
      <Sfx name="data-blip" from={folderCue} volume={0.24} />
      <Sfx name="marker-draw" from={failuresCue} volume={0.24} />
      {/* P5 SFX */}
      <Sfx name="page-turn" from={refundsCue} volume={0.26} />
      <Sfx name="slide" from={ticketsCue} volume={0.26} />
      <Sfx name="click-subtle" from={taskCue} volume={0.24} />
      <Sfx name="magnetic-snap" from={citationCue} volume={0.26} />
      <Sfx name="scale-up" from={ninetyCue} volume={0.26} />
      <Sfx name="success-ding" from={approvalsCue} durationInFrames={30} volume={0.28} />
      <Sfx name="marker-draw" from={specificCue} volume={0.22} />

      {/* ============ P4 — Four Parts ============ */}
      <SceneBeat window={window1} align="center">
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 34,
              width: 1760,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 12,
              transform: `translateY(${headerY}px)`,
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "12px 32px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 44px ${TONE_STYLES.cyan.glow}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: pillFontSize,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TONE_STYLES.cyan.main,
                lineHeight: 1.1,
                transform: `scale(${1 + 0.025 * Math.sin(frame * 0.15)})`,
                transformOrigin: "center center",
              }}
            >
              EVAL
            </div>
            <div
              style={{
                opacity: titleOpacity,
                transform: `translateY(${interpolate(titleOpacity, [0, 1], [12, 0])}px)`,
                fontFamily: TOKENS.fonts.display,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              A tiny experiment with <span style={{ color: TONE_STYLES.cyan.main }}>four parts</span>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 236,
              width: 1760,
              display: "flex",
              justifyContent: "center",
              gap: 28,
              opacity: slotsOpacity,
              transform: `translateY(${interpolate(expSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <PipelineSlot
              index={1}
              label="DATASET"
              title="Real inputs"
              detail="Drawn from the traffic you actually serve."
              tone="cyan"
              cue={datasetCue}
              frame={frame}
              fps={fps}
              icon={<TicketIcon size={32} />}
            />
            <PipelineSlot
              index={2}
              label="TASK"
              title="Answer + cite policy"
              detail="The exact job your system must do per input."
              tone="cyan"
              cue={taskSlotCue}
              frame={frame}
              fps={fps}
              icon={<AnswerIcon size={32} />}
            />
            <PipelineSlot
              index={3}
              label="GRADER"
              title="Pass / fail rule"
              detail="The rule that decides whether output passed."
              tone="emerald"
              cue={graderCue}
              frame={frame}
              fps={fps}
              icon={<RuleIcon size={32} />}
            />
            <PipelineSlot
              index={4}
              label="THRESHOLD"
              title="Ship / stop line"
              detail="The score that separates ship from stop."
              tone="amber"
              cue={thresholdCue}
              frame={frame}
              fps={fps}
              icon={<ThresholdIcon size={32} />}
            />
          </div>

          {/* Handwritten underlines on slots 1 and 3 at "failures" */}
          <div
            style={{
              position: "absolute",
              left: 66,
              top: 564,
              width: 386,
              height: 5,
              borderRadius: 999,
              backgroundColor: TONE_STYLES.amber.main,
              transformOrigin: "left center",
              transform: `scaleX(${underlineProgress})`,
              opacity: underlineProgress,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 894,
              top: 564,
              width: 386,
              height: 5,
              borderRadius: 999,
              backgroundColor: TONE_STYLES.amber.main,
              transformOrigin: "left center",
              transform: `scaleX(${underlineProgress})`,
              opacity: underlineProgress,
            }}
          />

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 632,
              width: 1760,
              display: "flex",
              justifyContent: "center",
              ...folderStyle,
            }}
          >
            <Pill tone="cyan" size="lg" style={{ gap: 12 }}>
              <FolderIcon size={28} color={TOKENS.colors.accent} />
              evals/ · 42 cases
            </Pill>
          </div>

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 728,
              width: 1760,
              textAlign: "center",
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 52,
              fontWeight: 700,
              color: TONE_STYLES.amber.main,
              transform: `${failuresStyle.transform} rotate(-1.5deg)`,
              opacity: failuresStyle.opacity,
            }}
          >
            pick failures you care about
          </div>
        </div>
      </SceneBeat>

      {/* ============ P5 — Support-Bot Example ============ */}
      <SceneBeat window={window2} align="center">
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          {/* Left workspace (starts centered, reframes left on citation) */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 40,
              width: 860,
              height: 780,
              transform: `translateX(${leftShift}px)`,
            }}
          >
            {/* 200 real tickets counter */}
            <div
              style={{
                position: "absolute",
                left: 48,
                top: 0,
                opacity: counterOpacity,
                transform: `translateY(${interpolate(ticketsSpring, [0, 1], [-12, 0])}px)`,
              }}
            >
              <Pill tone="cyan" size="md">
                200 real tickets
              </Pill>
            </div>

            {/* Ticket stack */}
            <div style={{ position: "absolute", left: 0, top: 54, width: 860, height: 260 }}>
              {frame >= ticketsCue ? (
                <>
                  <div style={{ position: "absolute", left: 26, top: 0 }}>
                    <MessyTicket
                      tag="ANGRY CUSTOMER"
                      line="“This is ridiculous.”"
                      detail="Tone is heated; refund still needs policy check."
                      tone="rose"
                      rotate={-7}
                      opacity={ticketsSpring}
                      offsetX={interpolate(ticketsSpring, [0, 1], [-70, 0])}
                      zIndex={1}
                    />
                  </div>
                  <div style={{ position: "absolute", left: 562, top: 0 }}>
                    <MessyTicket
                      tag="POLICY EDGE CASE"
                      line="“Refund §4 exception.”"
                      detail="Order outside the standard 30-day window."
                      tone="amber"
                      rotate={7}
                      opacity={ticketsSpring}
                      offsetX={interpolate(ticketsSpring, [0, 1], [70, 0])}
                      zIndex={1}
                    />
                  </div>
                </>
              ) : null}

              {/* Main ticket / refund request card */}
              <div style={{ position: "absolute", left: 190, top: 8, width: 480, height: 250, zIndex: 2 }}>
                {frame < refundsCue ? (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      boxSizing: "border-box",
                      padding: 28,
                      borderRadius: 24,
                      backgroundColor: TOKENS.colors.surface,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      boxShadow: `0 0 36px ${TONE_STYLES.rose.glow}, 0 18px 36px rgba(0, 0, 0, 0.34)`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <TicketIcon size={30} color={TONE_STYLES.rose.main} />
                      <Pill tone="rose" size="sm">
                        SUPPORT TICKET
                      </Pill>
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 31,
                        fontWeight: 700,
                        lineHeight: 1.18,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      “Where is my refund? This is ridiculous.”
                    </div>
                    <div style={{ marginTop: "auto", fontSize: 18, color: TOKENS.colors.textSecondary }}>
                      Raw customer message · no structure yet
                    </div>
                  </div>
                ) : (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      boxSizing: "border-box",
                      padding: 28,
                      borderRadius: 24,
                      backgroundColor: TOKENS.colors.surface,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      boxShadow: `0 0 36px ${TONE_STYLES.cyan.glow}, 0 18px 36px rgba(0, 0, 0, 0.34)`,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                      opacity: Math.min(1, refundSpring),
                      transform: `perspective(1000px) rotateY(${interpolate(refundSpring, [0, 1], [82, 0])}deg)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Pill tone="cyan" size="sm">
                        REFUND REQUEST
                      </Pill>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                        order #___
                      </span>
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 33,
                        fontWeight: 700,
                        lineHeight: 1.15,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Can I get a refund for order #4471?
                    </div>
                    <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TONE_STYLES.cyan.main }}>
                        ???
                      </span>
                      <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                        missing order number · messed-up details
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Task strip — enters on "task" */}
            {frame >= taskCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: 334,
                  width: 800,
                  opacity: Math.min(1, taskSpring),
                  transform: `translateY(${interpolate(taskSpring, [0, 1], [18, 0])}px)`,
                }}
              >
              <div
                style={{
                  height: 92,
                  boxSizing: "border-box",
                  padding: "18px 22px",
                  borderRadius: 20,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                <Pill tone="cyan" size="sm">
                  TASK
                </Pill>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 25,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    flex: 1,
                  }}
                >
                  Correct refund decision + cite policy
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    padding: "5px 10px",
                    borderRadius: 999,
                    whiteSpace: "nowrap",
                  }}
                >
                  cite policy §4
                </span>
              </div>
              </div>
            ) : null}

            {/* Policy snippet panel */}
            <div
              style={{
                position: "absolute",
                left: 30,
                top: 470,
                width: 800,
                opacity: Math.min(1, citeSpring),
                transform: `translateY(${interpolate(citeSpring, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card tone="neutral" padding={24} style={{ height: 256, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                  <Pill tone="amber" size="sm">
                    POLICY SNIPPET · §4 REFUNDS
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    policy.md
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    lineHeight: 1.65,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  <div>Refund approved only if:</div>
                  <div style={{ color: TOKENS.colors.textPrimary }}>1. order is within 30 days</div>
                  <div style={{ color: TOKENS.colors.textPrimary }}>2. payment cleared</div>
                  <div style={{ color: TONE_STYLES.cyan.main }}>3. reply cites policy §4</div>
                </div>
              </Card>
            </div>

            {/* Citation link from task strip to policy panel */}
            <svg
              width={860}
              height={780}
              viewBox="0 0 860 780"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
            >
              <SvgLink
                x1={776}
                y1={426}
                x2={776}
                y2={468}
                progress={linkProgress}
                tone="cyan"
                strokeWidth={3}
                arrow
              />
            </svg>
          </div>

          {/* Right scorecard — enters on "ninety" */}
          {frame >= ninetyCue ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 110,
                width: 740,
                opacity: Math.min(1, ninetySpring),
                transform: `translateX(${interpolate(ninetySpring, [0, 1], [34, 0])}px) scale(${interpolate(ninetySpring, [0, 1], [0.96, 1])})`,
              }}
            >
              <Card
                tone="emerald"
                glow
                padding={34}
                style={{ height: 620, boxSizing: "border-box", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}
              >
                <div style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="emerald" size="sm">
                    THRESHOLD
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textMuted, letterSpacing: "0.06em" }}>
                    SCORECARD
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 31,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Pass line for refund replies
                </div>

                <div style={{ marginTop: 4 }}>
                  <GaugeRing
                    percent={95}
                    progress={gaugeProgress}
                    tone="emerald"
                    size={266}
                    strokeWidth={20}
                    label="refund accuracy required"
                  />
                </div>

                <div style={{ marginTop: "auto", minHeight: 66, display: "flex", alignItems: "center" }}>
                  {frame >= approvalsCue ? (
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "14px 28px",
                        borderRadius: 999,
                        backgroundColor: approvalsTone.bg,
                        border: `2px solid ${approvalsTone.main}`,
                        boxShadow: `0 0 30px ${approvalsTone.glow}`,
                        opacity: Math.min(1, approvalsSpring),
                        transform: `translateY(${interpolate(approvalsSpring, [0, 1], [18, 0])}px) scale(${interpolate(approvalsSpring, [0, 1], [1.35, 1])})`,
                      }}
                    >
                      {approvalsEmerald ? (
                        <CheckCircle2 size={30} color={approvalsTone.main} strokeWidth={2.6} />
                      ) : (
                        <AlertTriangle size={30} color={approvalsTone.main} strokeWidth={2.6} />
                      )}
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 31,
                          fontWeight: 700,
                          color: approvalsTone.main,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        0 wrong approvals
                      </span>
                    </div>
                  ) : null}
                </div>
              </Card>
            </div>
          ) : null}

          {/* Handwritten closing note on "specific" */}
          {frame >= specificCue ? (
            <div
              style={{
                position: "absolute",
                left: 1040,
                top: 748,
                width: 640,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 46,
                fontWeight: 700,
                lineHeight: 1.05,
                color: TONE_STYLES.amber.main,
                transform: `${specificStyle.transform} rotate(-2.5deg)`,
                transformOrigin: "left center",
                opacity: specificStyle.opacity,
              }}
            >
              specific enough to defend
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
