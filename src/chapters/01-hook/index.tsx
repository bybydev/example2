import React from "react";
import {
  BookOpen,
  Brain,
  Check,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const BigPanel: React.FC<{
  side: "left" | "right";
  label: string;
  sublabel: string;
  number: string;
  tone: SemanticTone;
  offsetX: number;
  scale: number;
  experimentP: number;
  wonP: number;
  note: string;
  noteTone: SemanticTone;
}> = ({
  side,
  label,
  sublabel,
  number,
  tone,
  offsetX,
  scale,
  experimentP,
  wonP,
  note,
  noteTone,
}) => {
  const t = TONE_STYLES[tone];
  const noteStyle = TONE_STYLES[noteTone];
  return (
    <div
      style={{
        position: "absolute",
        left: side === "left" ? 220 : 960,
        top: 176,
        width: 580,
        height: 448,
        transform: `translateX(${offsetX}px) scale(${scale})`,
        transformOrigin: side === "left" ? "right center" : "left center",
        backgroundColor: TOKENS.colors.surface,
        border: `2px solid ${tone === "cyan" ? t.border : t.border}`,
        borderRadius: 30,
        padding: "34px 38px",
        boxShadow: `0 0 60px ${t.glow}, 0 22px 48px rgba(0,0,0,0.38)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: t.main,
            backgroundColor: t.bg,
            border: `1px solid ${t.border}`,
            padding: "6px 14px",
            borderRadius: 999,
          }}
        >
          {label}
        </span>
        {side === "left" ? (
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TOKENS.colors.textMuted,
              letterSpacing: "0.06em",
              opacity: experimentP,
              transform: `translateY(${interpolate(experimentP, [0, 1], [8, 0])}px)`,
              whiteSpace: "nowrap",
            }}
          >
            FINE-TUNED ON HUMAN FEEDBACK
          </span>
        ) : null}
      </div>

      <div>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 142,
            fontWeight: 800,
            letterSpacing: "-0.055em",
            lineHeight: 0.95,
            color: t.main,
          }}
        >
          {number}
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 23,
            fontWeight: 600,
            color: TOKENS.colors.textSecondary,
            lineHeight: 1.3,
          }}
        >
          {sublabel}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 700,
          color: noteStyle.main,
          opacity: wonP,
          transform: `translateY(${interpolate(wonP, [0, 1], [10, 0])}px)`,
        }}
      >
        <span
          style={{
            width: 26,
            height: 26,
            borderRadius: 999,
            backgroundColor: noteStyle.bg,
            border: `1.5px solid ${noteStyle.border}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {side === "left" ? (
            <Check size={16} color={noteStyle.main} strokeWidth={3} />
          ) : (
            <span
              style={{
                width: 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: noteStyle.main,
              }}
            />
          )}
        </span>
        {note}
      </div>
    </div>
  );
};

/** Preference needle: 0 = centered, 1 = swung toward the emerald (left) side. */
const PreferenceMeter: React.FC<{
  visibleP: number;
  wonP: number;
}> = ({ visibleP, wonP }) => {
  const needleAngle = interpolate(wonP, [0, 1], [0, -32]);
  return (
    <div
      style={{
        position: "absolute",
        left: 800,
        top: 236,
        width: 160,
        height: 330,
        opacity: visibleP,
        transform: `scale(${interpolate(visibleP, [0, 1], [0.86, 1])})`,
      }}
    >
      <svg width={160} height={330} viewBox="0 0 160 330" style={{ overflow: "visible" }}>
        {/* Arc */}
        <path
          d="M 22 196 A 68 68 0 0 1 138 196"
          fill="none"
          stroke="rgba(255,255,255,0.16)"
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M 22 196 A 68 68 0 0 1 80 128"
          fill="none"
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={10}
          strokeLinecap="round"
          opacity={0.25 + 0.75 * wonP}
        />
        <circle cx={46} cy={164} r={5} fill={TOKENS.colors.accentEmerald} opacity={0.5 + 0.5 * wonP} />
        <circle cx={114} cy={164} r={5} fill={TOKENS.colors.accentWarm} opacity={0.8} />

        {/* Needle */}
        <g transform={`rotate(${needleAngle} 80 214)`}>
          <line
            x1={80}
            y1={214}
            x2={80}
            y2={118}
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <circle cx={80} cy={214} r={12} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
        </g>

        <text
          x={80}
          y={48}
          textAnchor="middle"
          fill={wonP > 0.4 ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary}
          fontFamily={TOKENS.fonts.mono}
          fontSize={17}
          fontWeight={800}
          letterSpacing="0.08em"
        >
          {wonP > 0.4 ? "PREFERRED" : "CHOICE"}
        </text>
        <text
          x={80}
          y={286}
          textAnchor="middle"
          fill={TOKENS.colors.textMuted}
          fontFamily={TOKENS.fonts.mono}
          fontSize={14}
          fontWeight={700}
          letterSpacing="0.08em"
        >
          HUMAN EVALS
        </text>
      </svg>
    </div>
  );
};

const SliderCard: React.FC<{
  label: string;
  title: string;
  icon: React.ReactNode;
  tone: SemanticTone;
  level: number;
  progress: number;
  appear: number;
  pulse: number;
}> = ({ label, title, icon, tone, level, progress, appear, pulse }) => {
  const t = TONE_STYLES[tone];
  const fillPct = interpolate(progress, [0, 1], [8, level]);
  const knob = Math.max(0, Math.min(1, fillPct / 100));
  const hl = Math.max(0, Math.min(1, pulse));
  return (
    <div
      style={{
        position: "absolute",
        left: 200 + 470 * (tone === "cyan" ? 0 : tone === "amber" ? 1 : 2),
        top: 452,
        width: 420,
        height: 232,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${hl > 0.05 ? t.main : t.border}`,
        borderRadius: 26,
        padding: "26px 30px",
        boxShadow: `0 0 ${40 + 26 * hl}px ${t.glow}, 0 18px 40px rgba(0,0,0,0.3)`,
        opacity: appear,
        transform: `translateY(${interpolate(appear, [0, 1], [26, 0])}px) scale(${1 + 0.03 * hl})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            color: t.main,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          {icon}
          {label}
        </span>
      </div>
      <div
        style={{
          marginTop: 14,
          fontFamily: TOKENS.fonts.display,
          fontSize: 34,
          fontWeight: 700,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {title}
      </div>
      <div
        style={{
          position: "absolute",
          left: 30,
          right: 30,
          bottom: 34,
          height: 16,
          borderRadius: 999,
          backgroundColor: "rgba(255,255,255,0.08)",
          border: `1px solid ${TOKENS.colors.border}`,
        }}
      >
        <div
          style={{
            width: `${fillPct}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${t.border}, ${t.main})`,
            boxShadow: `0 0 18px ${t.glow}`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${knob * 100}%`,
            width: 28,
            height: 28,
            borderRadius: 999,
            backgroundColor: TOKENS.colors.textPrimary,
            border: `4px solid ${t.main}`,
            transform: "translate(-50%, -50%)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.4)",
          }}
        />
      </div>
    </div>
  );
};

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const experimentCue = cueFrame(
    clip,
    "experiment",
    Math.round(beat.duration * 0.06),
    chapter.startFrame
  );
  const compareCue = cueFrame(
    clip,
    "compare",
    Math.round(beat.duration * 0.27),
    chapter.startFrame
  );
  const wonCue = cueFrame(clip, "won", Math.round(beat.duration * 0.43), chapter.startFrame);
  const behaveCue = cueFrame(clip, "behave", Math.round(beat.duration * 0.6), chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const experimentP = springAt(frame, fps, experimentCue, { damping: 20, stiffness: 150 });
  const compareP = springAt(frame, fps, compareCue, { damping: 18, stiffness: 140 });
  const wonP = springAt(frame, fps, wonCue, { damping: 13, stiffness: 170, mass: 0.8 });
  const behaveP = springAt(frame, fps, behaveCue, { damping: 20, stiffness: 130 });

  const clashOpacity = interpolate(behaveP, [0, 0.5], [1, 0], clamp);
  const clashScale = interpolate(behaveP, [0, 0.6], [1, 0.9], clamp);
  const machineOpacity = interpolate(behaveP, [0, 0.45], [0, 1], clamp);
  const machineY = interpolate(behaveP, [0, 1], [36, 0]);

  const stampScale = interpolate(wonP, [0, 1], [1.35, 1]);
  const leftOffset = interpolate(compareP, [0, 1], [0, -62]);
  const rightOffset = interpolate(compareP, [0, 1], [0, 62]);
  const panelScale = interpolate(compareP, [0, 1], [1, 0.97]);

  const sliderProgress = (index: number) =>
    springAt(frame, fps, behaveCue + 10 + index * 9, { damping: 17, stiffness: 130 });

  const phaseCue = cueFrame(clip, "second", Math.round(beat.duration * 0.59), chapter.startFrame);
  const personalityCue = cueFrame(clip, "personality", Math.round(beat.duration * 0.74), chapter.startFrame);
  const reliabilityCue = cueFrame(clip, "reliability", Math.round(beat.duration * 0.76), chapter.startFrame);
  const reasoningCue = cueFrame(clip, "reasoning", Math.round(beat.duration * 0.8), chapter.startFrame);
  const productCue = cueFrame(clip, "dependable", Math.round(beat.duration * 0.91), chapter.startFrame);

  const highlightAt = (cue: number): number => {
    const pulseLen = 30;
    if (cue <= 0 || frame < cue || frame > cue + pulseLen) {
      return 0;
    }
    const dt = frame - cue;
    const sp = Math.min(1, springAt(frame, fps, cue, { damping: 13, stiffness: 170 }));
    return sp * Math.sin((dt / pulseLen) * Math.PI);
  };
  const phaseHl = highlightAt(phaseCue);
  const sliderHl = [
    highlightAt(personalityCue),
    highlightAt(reliabilityCue),
    highlightAt(reasoningCue),
  ];
  const productHl = highlightAt(productCue);
  const railBead = frame >= behaveCue ? ((frame - behaveCue) % 44) / 44 : 0;

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="camera-shutter" from={experimentCue} volume={0.2} durationInFrames={40} />
      <Sfx name="swish" from={compareCue} volume={0.16} />
      <Sfx name="chime-positive" from={wonCue} volume={0.24} durationInFrames={54} />
      <Sfx name="magnetic-snap" from={behaveCue} volume={0.24} />

      <SceneBeat window={window}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            fontFamily: TOKENS.fonts.sans,
          }}
        >
          {/* ---------- PHASE A: the 1.3B vs 175B clash ---------- */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: clashOpacity,
              transform: `scale(${clashScale})`,
              transformOrigin: "center center",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 88,
                width: 1760,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 700,
                letterSpacing: "0.16em",
                color: TOKENS.colors.textMuted,
              }}
            >
              HEAD TO HEAD · HUMAN PREFERENCE EVALUATIONS
            </div>

            <BigPanel
              side="left"
              label="OPENAI · INSTRUCTGPT"
              sublabel="1.3 billion parameters · taught with human feedback"
              number="1.3B"
              tone="cyan"
              offsetX={leftOffset}
              scale={panelScale}
              experimentP={experimentP}
              wonP={wonP}
              note="PREFERRED BY HUMAN RATERS"
              noteTone="emerald"
            />
            <BigPanel
              side="right"
              label="OPENAI · GPT-3"
              sublabel="175 billion parameters · pretrained only"
              number="175B"
              tone="amber"
              offsetX={rightOffset}
              scale={panelScale}
              experimentP={experimentP}
              wonP={wonP}
              note="MUCH LARGER, STILL PREFERRED LESS"
              noteTone="amber"
            />

            {/* VS medallion */}
            <div
              style={{
                position: "absolute",
                left: 830,
                top: 142,
                width: 100,
                height: 100,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.background,
                border: `2px solid ${TOKENS.colors.borderStrong}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.display,
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "0.04em",
                color: TOKENS.colors.textPrimary,
                transform: `scale(${interpolate(compareP, [0, 1], [1, 0.82])})`,
                opacity: interpolate(compareP, [0, 1], [1, 0.25]),
                boxShadow: "0 12px 30px rgba(0,0,0,0.4)",
              }}
            >
              VS
            </div>

            {compareP > 0.01 ? (
              <PreferenceMeter visibleP={compareP} wonP={wonP} />
            ) : null}

            {/* Emerald preferred stamp on the small model */}
            <div
              style={{
                position: "absolute",
                left: 252,
                top: 648,
                transform: `rotate(-4deg) scale(${stampScale})`,
                opacity: wonP,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 20px",
                borderRadius: 14,
                border: `3px solid ${TOKENS.colors.accentEmerald}`,
                backgroundColor: "rgba(52, 211, 153, 0.16)",
                color: TOKENS.colors.accentEmerald,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: "0.08em",
                boxShadow: `0 0 34px ${TOKENS.colors.accentEmeraldGlow}`,
              }}
            >
              <Check size={24} strokeWidth={3} />
              WON ON HUMAN PREFERENCE
            </div>
          </div>

          {/* ---------- PHASE B: behavior is manufactured ---------- */}
          {machineOpacity > 0.005 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: machineOpacity,
                transform: `translateY(${machineY}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 78,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  letterSpacing: "0.16em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                AFTER PRETRAINING
              </div>

              {/* Rail: raw model → post-training → assistant */}
              <div
                style={{
                  position: "absolute",
                  left: 310,
                  top: 150,
                  width: 280,
                  height: 92,
                  borderRadius: 20,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                  }}
                >
                  RAW MODEL
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textMuted }}>
                  next-token predictor
                </span>
              </div>

              <svg
                width={80}
                height={110}
                viewBox="0 0 80 110"
                style={{ position: "absolute", left: 590, top: 140, overflow: "visible" }}
              >
                <line x1={4} y1={56} x2={64} y2={56} stroke={TOKENS.colors.accentEmerald} strokeWidth={3.5} strokeLinecap="round" />
                <polygon points="76,56 60,48 60,64" fill={TOKENS.colors.accentEmerald} />
                <circle
                  cx={6 + railBead * 54}
                  cy={56}
                  r={4.5}
                  fill={TOKENS.colors.accentEmerald}
                  opacity={Math.sin(railBead * Math.PI)}
                />
              </svg>

              <div
                style={{
                  position: "absolute",
                  left: 670,
                  top: 140,
                  width: 420,
                  height: 116,
                  borderRadius: 26,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: `0 0 ${52 + 26 * phaseHl}px ${TOKENS.colors.accentEmeraldGlow}, 0 18px 40px rgba(0,0,0,0.32)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  transform: `scale(${1 + 0.025 * phaseHl})`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 38,
                    fontWeight: 800,
                    letterSpacing: "-0.01em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  POST-TRAINING
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  SFT · PREFERENCES · RL
                </span>
              </div>

              <svg
                width={80}
                height={110}
                viewBox="0 0 80 110"
                style={{ position: "absolute", left: 1090, top: 140, overflow: "visible" }}
              >
                <line x1={4} y1={56} x2={64} y2={56} stroke={TOKENS.colors.accentEmerald} strokeWidth={3.5} strokeLinecap="round" />
                <polygon points="76,56 60,48 60,64" fill={TOKENS.colors.accentEmerald} />
                <circle
                  cx={6 + ((railBead + 0.5) % 1) * 54}
                  cy={56}
                  r={4.5}
                  fill={TOKENS.colors.accentEmerald}
                  opacity={Math.sin(((railBead + 0.5) % 1) * Math.PI)}
                />
              </svg>

              <div
                style={{
                  position: "absolute",
                  left: 1170,
                  top: 150,
                  width: 280,
                  height: 92,
                  borderRadius: 20,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 3,
                  boxShadow: `0 0 34px ${TOKENS.colors.accentEmeraldGlow}`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  ASSISTANT
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
                  follows &amp; reasons
                </span>
              </div>

              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 302,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 68,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-1.6deg)",
                  textShadow: "0 8px 24px rgba(0,0,0,0.35)",
                }}
              >
                behavior is manufactured here
              </div>

              <SliderCard
                label="PERSONALITY"
                title="Tone &amp; style"
                icon={<Sparkles size={22} />}
                tone="cyan"
                level={78}
                progress={sliderProgress(0)}
                appear={interpolate(behaveP, [0, 1], [0.55, 1], clamp)}
                pulse={sliderHl[0]}
              />
              <SliderCard
                label="RELIABILITY"
                title="Follows through"
                icon={<ShieldCheck size={22} />}
                tone="amber"
                level={66}
                progress={sliderProgress(1)}
                appear={interpolate(behaveP, [0, 1], [0.55, 1], clamp)}
                pulse={sliderHl[1]}
              />
              <SliderCard
                label="REASONING"
                title="Thinks first"
                icon={<Brain size={22} />}
                tone="emerald"
                level={86}
                progress={sliderProgress(2)}
                appear={interpolate(behaveP, [0, 1], [0.55, 1], clamp)}
                pulse={sliderHl[2]}
              />

              {/* Small context hint on what the base model lacked */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 730,
                  width: 1760,
                  display: "flex",
                  justifyContent: "center",
                  gap: 18,
                  opacity: interpolate(behaveP, [0.2, 0.8], [0, 1], clamp),
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: `1px solid ${TOKENS.colors.border}`,
                    backgroundColor: "rgba(19, 27, 46, 0.7)",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  <BookOpen size={17} color={TOKENS.colors.accent} />
                  PRETRAINING → KNOWLEDGE
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: `1px solid ${TONE_STYLES.emerald.border}`,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  <Terminal size={17} />
                  POST-TRAINING → BEHAVIOR
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: `1px solid ${productHl > 0.05 ? TOKENS.colors.accent : TONE_STYLES.cyan.border}`,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    boxShadow: productHl > 0.05 ? `0 0 ${26 * productHl}px ${TOKENS.colors.accentGlow}` : "none",
                    transform: `scale(${1 + 0.06 * productHl})`,
                  }}
                >
                  <MessageSquare size={17} />
                  DEMO → PRODUCT
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
