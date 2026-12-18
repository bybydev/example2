import React from "react";
import {
  Brain,
  Lightbulb,
  MessageSquare,
  Sparkles,
} from "lucide-react";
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
import { SvgLink } from "../../ui/diagrams";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ----------------------------- Beat 1 pieces ----------------------------- */

const TokenChip: React.FC<{
  word: string;
  prob: string;
  highlight?: boolean;
}> = ({ word, prob, highlight = false }) => {
  const tone = highlight ? TONE_STYLES.cyan : null;
  return (
    <div
      style={{
        width: 240,
        height: 78,
        borderRadius: 18,
        backgroundColor: highlight ? tone!.bg : TOKENS.colors.surfaceMuted,
        border: `1.5px solid ${highlight ? tone!.main : TOKENS.colors.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 22px",
        boxShadow: highlight ? `0 0 28px ${tone!.glow}` : "0 10px 24px rgba(0,0,0,0.22)",
      }}
    >
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 28,
          fontWeight: 800,
          color: highlight ? tone!.main : TOKENS.colors.textPrimary,
        }}
      >
        {word}
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 700,
          color: highlight ? tone!.main : TOKENS.colors.textMuted,
        }}
      >
        {prob}
      </span>
    </div>
  );
};

/* ----------------------------- Beat 2 pieces ----------------------------- */

const SftGlyph: React.FC<{ lit: number }> = ({ lit }) => {
  const c = TOKENS.colors.accent;
  return (
    <svg width={300} height={110} viewBox="0 0 300 110" style={{ overflow: "visible" }}>
      <rect
        x={6}
        y={26}
        width={96}
        height={56}
        rx={10}
        fill="rgba(245,158,11,0.12)"
        stroke={TOKENS.colors.accentWarm}
        strokeWidth={2}
      />
      <text
        x={54}
        y={60}
        textAnchor="middle"
        fill={TOKENS.colors.accentWarm}
        fontSize={15}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={800}
      >
        prompt
      </text>
      <line
        x1={112}
        y1={54}
        x2={158}
        y2={54}
        stroke={TOKENS.colors.accentEmerald}
        strokeWidth={3}
        strokeLinecap="round"
      />
      <polygon points="170,54 154,46 154,62" fill={TOKENS.colors.accentEmerald} />
      <rect
        x={184}
        y={14}
        width={110}
        height={82}
        rx={12}
        fill={`rgba(52,211,153,${0.12 + 0.12 * Math.min(1, lit)})`}
        stroke={c}
        strokeWidth={2}
        opacity={0.5 + 0.5 * Math.min(1, lit)}
      />
      <line x1={198} y1={40} x2={280} y2={40} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line x1={198} y1={56} x2={264} y2={56} stroke={c} strokeWidth={4} strokeLinecap="round" />
      <line
        x1={198}
        y1={72}
        x2={272}
        y2={72}
        stroke={c}
        strokeWidth={4}
        strokeLinecap="round"
        opacity={0.55}
      />
    </svg>
  );
};

const PrefGlyph: React.FC<{ lit: number }> = ({ lit }) => {
  const a = TOKENS.colors.accentWarm;
  const l = Math.min(1, lit);
  return (
    <svg width={300} height={110} viewBox="0 0 300 110" style={{ overflow: "visible" }}>
      <rect
        x={16}
        y={20}
        width={110}
        height={72}
        rx={12}
        fill="rgba(255,255,255,0.04)"
        stroke="rgba(255,255,255,0.22)"
        strokeWidth={2}
      />
      <text
        x={34}
        y={52}
        fill={TOKENS.colors.textSecondary}
        fontSize={20}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={800}
      >
        A
      </text>
      <line
        x1={32}
        y1={66}
        x2={108}
        y2={66}
        stroke="rgba(255,255,255,0.25)"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <rect
        x={164}
        y={12}
        width={118}
        height={86}
        rx={14}
        fill={`rgba(245,158,11,${0.14 + 0.1 * l})`}
        stroke={a}
        strokeWidth={2.5}
        opacity={0.55 + 0.45 * l}
      />
      <text
        x={186}
        y={48}
        fill={a}
        fontSize={22}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={800}
      >
        B
      </text>
      <circle
        cx={252}
        cy={42}
        r={15}
        fill={`rgba(52,211,153,${0.2 + 0.5 * l})`}
        stroke={TOKENS.colors.accentEmerald}
        strokeWidth={2}
      />
      <path
        d="M 245 42 l 5 6 l 10 -12"
        fill="none"
        stroke={TOKENS.colors.accentEmerald}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1={186}
        y1={72}
        x2={258}
        y2={72}
        stroke={TOKENS.colors.textSecondary}
        strokeWidth={4}
        strokeLinecap="round"
      />
    </svg>
  );
};

const RlGlyph: React.FC<{ lit: number }> = ({ lit }) => {
  const e = TOKENS.colors.accentEmerald;
  const l = Math.min(1, lit);
  return (
    <svg width={300} height={110} viewBox="0 0 300 110" style={{ overflow: "visible" }}>
      <path
        d="M 92 58 A 58 44 0 1 1 148 96"
        fill="none"
        stroke={e}
        strokeWidth={5}
        strokeLinecap="round"
        opacity={0.55 + 0.45 * l}
      />
      <polygon points="90,76 108,60 74,54" fill={e} opacity={0.55 + 0.45 * l} />
      <rect
        x={120}
        y={28}
        width={68}
        height={58}
        rx={14}
        fill="rgba(52,211,153,0.12)"
        stroke={e}
        strokeWidth={2.5}
      />
      <text
        x={154}
        y={56}
        textAnchor="middle"
        fill={e}
        fontSize={14}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={800}
      >
        reward
      </text>
      <text
        x={154}
        y={74}
        textAnchor="middle"
        fill={e}
        fontSize={16}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={800}
      >
        +1
      </text>
      <text
        x={218}
        y={48}
        fill={TOKENS.colors.textSecondary}
        fontSize={13}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={700}
      >
        try · score
      </text>
      <text
        x={218}
        y={70}
        fill={TOKENS.colors.textSecondary}
        fontSize={13}
        fontFamily={TOKENS.fonts.mono}
        fontWeight={700}
      >
        · update
      </text>
    </svg>
  );
};

const StationCard: React.FC<{
  index: string;
  title: string;
  subtitle: string;
  tone: SemanticTone;
  left: number;
  drop: number;
  lit: number;
  glyph: React.ReactNode;
}> = ({ index, title, subtitle, tone, left, drop, lit, glyph }) => {
  const t = TONE_STYLES[tone];
  const visible = Math.max(0, Math.min(1, drop));
  const litP = Math.max(0, Math.min(1, lit));
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: 292,
        width: 420,
        height: 318,
        opacity: visible,
        transform: `translateY(${interpolate(drop, [0, 1], [-30, 0])}px) scale(${interpolate(drop, [0, 1], [0.94, 1])})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 28,
          backgroundColor: TOKENS.colors.surface,
          border: `1.5px solid ${TOKENS.colors.border}`,
          boxShadow: "0 18px 40px rgba(0,0,0,0.3)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 28,
          backgroundColor: t.bg,
          border: `2px solid ${t.main}`,
          boxShadow: `0 0 46px ${t.glow}, 0 18px 40px rgba(0,0,0,0.3)`,
          opacity: litP,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          padding: "24px 28px 18px",
          display: "flex",
          flexDirection: "column",
          gap: 8,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              color: t.main,
              backgroundColor: "rgba(0,0,0,0.22)",
              border: `1px solid ${t.border}`,
              padding: "4px 12px",
              borderRadius: 999,
              letterSpacing: "0.08em",
            }}
          >
            {index}
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TOKENS.colors.textMuted,
            }}
          >
            STATION
          </span>
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 42,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            color: TOKENS.colors.textPrimary,
            lineHeight: 1.05,
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 500,
            color: TOKENS.colors.textSecondary,
            lineHeight: 1.3,
          }}
        >
          {subtitle}
        </div>
        <div style={{ marginTop: "auto", display: "flex", justifyContent: "center" }}>{glyph}</div>
      </div>
    </div>
  );
};

export const BaseVsPostChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [baseClip, stackClip] = clips;

  /* ------------------------- Beat 1: base autocomplete ------------------------- */
  const baseBeat = clipRange(baseClip, chapter.startFrame, 0, chapter.durationInFrames);
  const predictCue = cueFrame(
    baseClip,
    "predict",
    Math.round(baseBeat.duration * 0.14),
    chapter.startFrame
  );
  const questionCue = cueFrame(
    baseClip,
    "question",
    Math.round(baseBeat.duration * 0.74),
    chapter.startFrame,
    1
  );
  const resultCue = cueFrame(
    baseClip,
    "result",
    Math.round(baseBeat.duration * 0.36),
    chapter.startFrame
  );
  const ideaCue = cueFrame(
    baseClip,
    "idea",
    Math.round(baseBeat.duration * 0.55),
    chapter.startFrame
  );
  const stopsCue = cueFrame(
    baseClip,
    "stops",
    Math.round(baseBeat.duration * 0.83),
    chapter.startFrame
  );
  const verdictCue = cueFrame(
    baseClip,
    "autocomplete",
    Math.round(baseBeat.duration * 0.91),
    chapter.startFrame
  );

  const baseWindow = sceneWindow(frame, baseBeat.start, baseBeat.end, { fadeInFrames: 0 });
  const predictP = springAt(frame, fps, predictCue, { damping: 20, stiffness: 120 });
  const questionP = springAt(frame, fps, questionCue, { damping: 14, stiffness: 170, mass: 0.8 });
  const resultP = progressBetween(frame, resultCue, resultCue + 18);
  const ideaP = springAt(frame, fps, ideaCue, { damping: 15, stiffness: 170 });
  const stopsP = springAt(frame, fps, stopsCue, { damping: 15, stiffness: 170 });
  const verdictP = springAt(frame, fps, verdictCue, { damping: 13, stiffness: 180, mass: 0.85 });

  const typeProgress = progressBetween(frame, predictCue, predictCue + 115);
  const lineOne =
    "Paris. The capital of France is Paris, the city on the Seine, and the capital of France is";
  const lineTwo = "The capital of France is Paris. The capital of France is a city, a country, a";
  const lineOneText = lineOne.slice(0, Math.floor(lineOne.length * Math.min(1, typeProgress * 1.35)));
  const lineTwoText = lineTwo.slice(
    0,
    Math.floor(lineTwo.length * Math.max(0, Math.min(1, (typeProgress - 0.35) * 1.6)))
  );
  const blink = Math.floor(frame / 14) % 2 === 0;
  const stampScale = interpolate(verdictP, [0, 1], [1.35, 1]);
  const groupShift = interpolate(predictP, [0, 1], [214, 0]);

  /* ------------------------- Beat 2: the three-layer stack ------------------------- */
  const stackBeat = clipRange(stackClip, chapter.startFrame, 0, chapter.durationInFrames);
  const layersCue = cueFrame(
    stackClip,
    "layers",
    Math.round(stackBeat.duration * 0.27),
    chapter.startFrame
  );
  const examplesCue = cueFrame(
    stackClip,
    "examples",
    Math.round(stackBeat.duration * 0.34),
    chapter.startFrame
  );
  const preferCue = cueFrame(
    stackClip,
    "prefer",
    Math.round(stackBeat.duration * 0.44),
    chapter.startFrame
  );
  const practiceCue = cueFrame(
    stackClip,
    "practice",
    Math.round(stackBeat.duration * 0.59),
    chapter.startFrame
  );
  const mannersCue = cueFrame(
    stackClip,
    "manners",
    Math.round(stackBeat.duration * 0.85),
    chapter.startFrame
  );

  const stackWindow = sceneWindow(frame, stackBeat.start, stackBeat.end, {
    keepAtEnd: true,
    fadeInFrames: 0,
  });
  const layersP = springAt(frame, fps, layersCue, { damping: 19, stiffness: 120 });
  const examplesP = springAt(frame, fps, examplesCue, { damping: 15, stiffness: 170 });
  const preferP = springAt(frame, fps, preferCue, { damping: 15, stiffness: 170 });
  const practiceP = springAt(frame, fps, practiceCue, { damping: 15, stiffness: 170 });
  const mannersP = springAt(frame, fps, mannersCue, {
    damping: 14,
    stiffness: 165,
    mass: 0.8,
  });

  const railProgress = progressBetween(frame, layersCue, layersCue + 26);

  const ride1 = springAt(frame, fps, layersCue + 6, { damping: 20, stiffness: 110 });
  const ride2 = springAt(frame, fps, preferCue - 8, { damping: 20, stiffness: 110 });
  const ride3 = springAt(frame, fps, practiceCue - 8, { damping: 20, stiffness: 110 });

  let chipCenter = 880;
  chipCenter += (400 - 880) * Math.max(0, Math.min(1, ride1));
  chipCenter += (880 - 400) * Math.max(0, Math.min(1, ride2));
  chipCenter += (1360 - 880) * Math.max(0, Math.min(1, ride3));

  const assistantMix = Math.max(0, Math.min(1, mannersP));

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="tick-digital" from={predictCue} volume={0.2} />
      <Sfx name="tick-digital" from={predictCue + 10} volume={0.16} />
      <Sfx name="data-blip" from={resultCue} volume={0.16} />
      <Sfx name="click-subtle" from={ideaCue} volume={0.16} />
      <Sfx name="glitch-short" from={questionCue} volume={0.16} />
      <Sfx name="thud-low" from={verdictCue} volume={0.2} />

      {/* Beat 2 SFX */}
      <Sfx name="slide" from={layersCue} volume={0.2} />
      <Sfx name="pop-in" from={examplesCue} volume={0.22} />
      <Sfx name="click-subtle" from={preferCue} volume={0.18} />
      <Sfx name="power-up" from={practiceCue} volume={0.16} durationInFrames={44} />
      <Sfx name="chime-positive" from={mannersCue} volume={0.24} durationInFrames={50} />

      {/* ================= Beat 1 ================= */}
      <SceneBeat window={baseWindow}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${groupShift}px)`,
            }}
          >
            {/* Prompt strip */}
            <div
              style={{
                position: "absolute",
                left: 330,
                top: 86,
                width: 1100,
                height: 104,
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                boxShadow: "0 18px 40px rgba(0,0,0,0.3)",
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "0 30px",
              }}
            >
              <span
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <MessageSquare size={22} color={TOKENS.colors.accentWarm} />
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.textMuted,
                  position: "absolute",
                  top: -28,
                  left: 8,
                }}
              >
                PROMPT
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 38,
                  fontWeight: 600,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.01em",
                }}
              >
                The capital of France is
              </span>
              <span
                style={{
                  width: 4,
                  height: 42,
                  backgroundColor: TOKENS.colors.accent,
                  borderRadius: 2,
                  opacity: blink ? 1 : 0.25,
                }}
              />
            </div>

            {/* Next-token candidates */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 226,
                width: 1760,
                display: "flex",
                justifyContent: "center",
                gap: 20,
              }}
            >
              <TokenChip word="Paris" prob="0.91" highlight />
              <TokenChip word="the" prob="0.04" />
              <TokenChip word="a" prob="0.02" />
            </div>

            {/* Rambling continuation panel */}
            {predictP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 160,
                  top: 356,
                  width: 1440,
                  height: 430,
                  opacity: Math.min(1, predictP),
                  transform: `translateY(${interpolate(predictP, [0, 1], [26, 0])}px) scale(${interpolate(predictP, [0, 1], [0.97, 1])})`,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 24,
                    backgroundColor: "rgba(17, 24, 41, 0.92)",
                    border: `1.5px solid ${questionP > 0.3 ? "rgba(251,113,133,0.55)" : TOKENS.colors.border}`,
                    boxShadow: `0 24px 52px rgba(0,0,0,0.42), 0 0 ${40 * Math.min(1, questionP)}px ${TOKENS.colors.accentRoseGlow}`,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 28,
                    right: 28,
                    top: 20,
                    display: "flex",
                    alignItems: "center",
                    gap: 9,
                  }}
                >
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: 999,
                      backgroundColor: "rgba(251,113,133,0.8)",
                    }}
                  />
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: 999,
                      backgroundColor: "rgba(245,158,11,0.8)",
                    }}
                  />
                  <span
                    style={{
                      width: 11,
                      height: 11,
                      borderRadius: 999,
                      backgroundColor: "rgba(52,211,153,0.8)",
                    }}
                  />
                  <span
                    style={{
                      marginLeft: 10,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    base-model completion · next-token sampling
                  </span>
                  {resultP > 0.01 ? (
                    <span
                      style={{
                        position: "absolute",
                        right: 0,
                        top: -3,
                        padding: "5px 13px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: TOKENS.colors.accent,
                        whiteSpace: "nowrap",
                        opacity: Math.min(1, resultP),
                        transform: `translateX(${interpolate(Math.min(1, resultP), [0, 1], [14, 0])}px)`,
                      }}
                    >
                      READ A LOT · ABSORBED LANGUAGE + WORLD KNOWLEDGE
                    </span>
                  ) : null}
                </div>

                <div
                  style={{
                    position: "absolute",
                    left: 34,
                    right: 34,
                    top: 74,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 27,
                    lineHeight: 1.62,
                    fontWeight: 600,
                    color: TOKENS.colors.accent,
                  }}
                >
                  <div style={{ minHeight: 44 }}>{lineOneText}</div>
                  <div style={{ minHeight: 44, opacity: 0.82 }}>{lineTwoText}</div>
                  <div
                    style={{
                      marginTop: 12,
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                      opacity: Math.max(0, Math.min(1, questionP)),
                      transform: `translateY(${interpolate(questionP, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <span
                      style={{
                        padding: "6px 16px",
                        borderRadius: 12,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1.5px solid ${TONE_STYLES.amber.border}`,
                        color: TOKENS.colors.accentWarm,
                        fontSize: 25,
                        fontWeight: 700,
                        whiteSpace: "nowrap",
                      }}
                    >
                      Question: What is the capital of France?
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TOKENS.colors.accentRose,
                        whiteSpace: "nowrap",
                      }}
                    >
                      ← ANSWERED WITH A QUESTION
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    left: 34,
                    bottom: 22,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 42,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: Math.max(0, Math.min(1, stopsP)),
                    transform: `rotate(-1.5deg) translateY(${interpolate(Math.max(0, Math.min(1, stopsP)), [0, 1], [10, 0])}px)`,
                  }}
                >
                  prediction continues forever, with no goal
                </div>

                {ideaP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      right: 34,
                      bottom: 24,
                      padding: "9px 16px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: TOKENS.colors.accentWarm,
                      whiteSpace: "nowrap",
                      opacity: Math.min(1, ideaP),
                      transform: `translateY(${interpolate(ideaP, [0, 1], [10, 0])}px)`,
                    }}
                  >
                    NO IDEA WHAT IT IS SUPPOSED TO DO
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Verdict stamp */}
            {verdictP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 990,
                  top: 320,
                  transform: `rotate(-4deg) scale(${stampScale})`,
                  opacity: Math.min(1, verdictP),
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 22px",
                  borderRadius: 16,
                  border: `3px solid ${TOKENS.colors.accentRose}`,
                  backgroundColor: "rgba(19, 27, 46, 0.94)",
                  color: TOKENS.colors.accentRose,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  letterSpacing: "0.07em",
                  boxShadow: `0 0 36px ${TOKENS.colors.accentRoseGlow}`,
                  whiteSpace: "nowrap",
                }}
              >
                AUTOCOMPLETE, NOT AN ASSISTANT
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* ================= Beat 2 ================= */}
      <SceneBeat window={stackWindow}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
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
            THE POST-TRAINING STACK
          </div>

          {/* Rail, ticks and station stems */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              overflow: "visible",
            }}
          >
            <line
              x1={56}
              y1={210}
              x2={1704}
              y2={210}
              stroke="rgba(255,255,255,0.14)"
              strokeWidth={3}
              strokeDasharray="5 6"
              strokeLinecap="round"
            />
            <SvgLink
              x1={56}
              y1={210}
              x2={1704}
              y2={210}
              progress={railProgress}
              tone="cyan"
              strokeWidth={3}
              dashed
              arrow
            />
            {[400, 880, 1360].map((cx, i) => (
              <line
                key={cx}
                x1={cx}
                y1={210}
                x2={cx}
                y2={292}
                stroke={TOKENS.colors.borderStrong}
                strokeWidth={2}
                strokeDasharray="5 6"
                opacity={Math.max(0, Math.min(1, layersP - i * 0.08))}
              />
            ))}
          </svg>

          {/* Stations */}
          <StationCard
            index="01"
            title="SFT"
            subtitle="Imitate thousands of good answers"
            tone="cyan"
            left={190}
            drop={springAt(frame, fps, layersCue + 2, { damping: 17, stiffness: 140 })}
            lit={examplesP}
            glyph={<SftGlyph lit={examplesP} />}
          />
          <StationCard
            index="02"
            title="PREFERENCES"
            subtitle="Learn which of two answers people prefer"
            tone="amber"
            left={670}
            drop={springAt(frame, fps, layersCue + 10, { damping: 17, stiffness: 140 })}
            lit={preferP}
            glyph={<PrefGlyph lit={preferP} />}
          />
          <StationCard
            index="03"
            title="RL"
            subtitle="Practice, score attempts, and improve"
            tone="emerald"
            left={1150}
            drop={springAt(frame, fps, layersCue + 18, { damping: 17, stiffness: 140 })}
            lit={practiceP}
            glyph={<RlGlyph lit={practiceP} />}
          />

          {/* Traveling model chip on the rail */}
          <div
            style={{
              position: "absolute",
              left: chipCenter - 175,
              top: 170,
              width: 350,
              height: 80,
            }}
          >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.cyan.main}`,
                  boxShadow: `0 0 32px ${TONE_STYLES.cyan.glow}, 0 14px 30px rgba(0,0,0,0.32)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  opacity: 1 - assistantMix,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                  }}
                >
                  RAW PREDICTOR
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  next-token machine
                </span>
              </div>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 22,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  boxShadow: `0 0 42px ${TOKENS.colors.accentEmeraldGlow}, 0 14px 30px rgba(0,0,0,0.32)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  opacity: assistantMix,
                  transform: `scale(${interpolate(assistantMix, [0, 1], [0.88, 1])})`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  ASSISTANT
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  trained behavior
                </span>
              </div>
            </div>

          {/* Outcome tags */}
          {mannersP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 700,
                width: 1760,
                display: "flex",
                justifyContent: "center",
                gap: 30,
                opacity: Math.min(1, mannersP),
                transform: `translateY(${interpolate(mannersP, [0, 1], [22, 0])}px)`,
              }}
            >
              {(
                [
                  { label: "MANNERS", tone: "cyan" as SemanticTone, icon: <MessageSquare size={22} /> },
                  { label: "JUDGMENT", tone: "amber" as SemanticTone, icon: <Lightbulb size={22} /> },
                  { label: "REASONING", tone: "emerald" as SemanticTone, icon: <Brain size={22} /> },
                ] as const
              ).map((tag) => {
                const ts = TONE_STYLES[tag.tone];
                return (
                  <div
                    key={tag.label}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "14px 28px",
                      borderRadius: 999,
                      backgroundColor: ts.bg,
                      border: `1.5px solid ${ts.border}`,
                      color: ts.main,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      boxShadow: `0 0 30px ${ts.glow}`,
                    }}
                  >
                    {tag.icon}
                    {tag.label}
                  </div>
                );
              })}
            </div>
          ) : null}

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 800,
              width: 1760,
              textAlign: "center",
              opacity: Math.max(0, Math.min(1, mannersP)),
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: 10,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 700,
              color: TOKENS.colors.textMuted,
            }}
          >
            <Sparkles size={16} color={TOKENS.colors.accentEmerald} />
            each layer solves a different problem
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
