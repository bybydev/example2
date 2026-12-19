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
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const NODE_W = 640;
const NODE_H = 176;

const clamp01 = (value: number): number => Math.min(1, Math.max(0, value));

const NodeIcon: React.FC<{ tone: SemanticTone; kind: "agents" | "science" | "capital" | "rules" }> = ({
  tone,
  kind,
}) => {
  const t = TONE_STYLES[tone];
  if (kind === "agents") {
    return (
      <svg width={58} height={58} viewBox="0 0 58 58">
        <rect x={4} y={8} width={50} height={38} rx={10} fill="none" stroke={t.main} strokeWidth={3} />
        <path d="M14 20 L23 27 L14 34" fill="none" stroke={t.main} strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
        <line x1={28} y1={35} x2={42} y2={35} stroke={t.main} strokeWidth={3.4} strokeLinecap="round" />
        <path d="M36 40 L36 54 L42 49 L47 56 L51 53 L46 47 L53 45 Z" fill={TOKENS.colors.background} stroke={t.main} strokeWidth={2.6} strokeLinejoin="round" />
      </svg>
    );
  }
  if (kind === "science") {
    return (
      <svg width={58} height={58} viewBox="0 0 58 58">
        <path
          d="M22 5 H36 M25 5 V21 L10 47 A4 4 0 0 0 14 53 H44 A4 4 0 0 0 48 47 L33 21 V5"
          fill="none"
          stroke={t.main}
          strokeWidth={3}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M18 39 C24 35, 32 43, 41 37" fill="none" stroke={t.main} strokeWidth={2.8} strokeLinecap="round" />
        <circle cx={26} cy={44} r={2.6} fill={t.main} />
        <circle cx={35} cy={43} r={2} fill={t.main} />
        <circle cx={30} cy={30} r={2} fill={t.main} opacity={0.7} />
      </svg>
    );
  }
  if (kind === "capital") {
    return (
      <svg width={58} height={58} viewBox="0 0 58 58">
        <path d="M6 18 L29 5 L52 18 Z" fill="none" stroke={t.main} strokeWidth={3} strokeLinejoin="round" />
        <line x1={10} y1={24} x2={48} y2={24} stroke={t.main} strokeWidth={3} />
        {[15, 24, 34, 43].map((x) => (
          <line key={x} x1={x} y1={30} x2={x} y2={45} stroke={t.main} strokeWidth={3.4} strokeLinecap="round" />
        ))}
        <line x1={6} y1={51} x2={52} y2={51} stroke={t.main} strokeWidth={3.4} strokeLinecap="round" />
        <circle cx={29} cy={33} r={3} fill={t.main} />
      </svg>
    );
  }
  return (
    <svg width={58} height={58} viewBox="0 0 58 58">
      <line x1={29} y1={5} x2={29} y2={47} stroke={t.main} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M10 16 H48" stroke={t.main} strokeWidth={3.2} strokeLinecap="round" />
      <path d="M10 16 L5 32 A8 8 0 0 0 19 34 Z" fill="none" stroke={t.main} strokeWidth={2.8} strokeLinejoin="round" />
      <path d="M48 16 L43 32 A8 8 0 0 0 57 34 Z" fill="none" stroke={t.main} strokeWidth={2.8} strokeLinejoin="round" transform="translate(-5 0)" />
      <line x1={17} y1={51} x2={41} y2={51} stroke={t.main} strokeWidth={3.4} strokeLinecap="round" />
      <circle cx={29} cy={10} r={4} fill={t.main} />
    </svg>
  );
};

const CornerNode: React.FC<{
  tone: SemanticTone;
  kind: "agents" | "science" | "capital" | "rules";
  eyebrow: string;
  title: string;
  subtitle: string;
  p: number;
  dim: number;
  style: React.CSSProperties;
}> = ({ tone, kind, eyebrow, title, subtitle, p, dim, style }) => {
  if (p <= 0.01) {
    return null;
  }
  const t = TONE_STYLES[tone];
  const opacity = clamp01(p) * interpolate(clamp01(dim), [0, 1], [1, 0.58]);
  const scale = interpolate(p, [0, 1], [0.9, 1]) * interpolate(clamp01(dim), [0, 1], [1, 0.92]);
  const translateY = interpolate(p, [0, 1], [22, 0]);

  return (
    <div
      style={{
        position: "absolute",
        width: NODE_W,
        height: NODE_H,
        boxSizing: "border-box",
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        boxShadow: `0 0 34px ${t.glow}, 0 18px 40px rgba(0, 0, 0, 0.32)`,
        padding: "24px 28px",
        display: "flex",
        alignItems: "center",
        gap: 22,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        ...style,
      }}
    >
      <div
        style={{
          width: 104,
          height: 104,
          flexShrink: 0,
          borderRadius: 22,
          backgroundColor: t.bg,
          border: `1.5px solid ${t.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <NodeIcon tone={tone} kind={kind} />
      </div>
      <div style={{ minWidth: 0 }}>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: t.main,
          }}
        >
          {eyebrow}
        </div>
        <div
          style={{
            marginTop: 5,
            fontFamily: TOKENS.fonts.display,
            fontSize: 35,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            lineHeight: 1.08,
            color: TOKENS.colors.textPrimary,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 7,
            fontSize: 19,
            lineHeight: 1.32,
            color: TOKENS.colors.textSecondary,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>
  );
};

const UnderlineStroke: React.FC<{
  color: string;
  progress: number;
  style?: React.CSSProperties;
}> = ({ color, progress, style }) => (
  <svg
    width="100%"
    height={12}
    viewBox="0 0 200 12"
    preserveAspectRatio="none"
    style={{ position: "absolute", left: 0, bottom: -9, pointerEvents: "none", ...style }}
  >
    <path
      d="M4 7 C 52 2, 112 11, 196 6"
      fill="none"
      stroke={color}
      strokeWidth={5}
      strokeLinecap="round"
      pathLength={1}
      strokeDasharray={1}
      strokeDashoffset={1 - clamp01(progress)}
      style={{ filter: `drop-shadow(0 0 8px ${color})` }}
    />
  </svg>
);

/** Chapter 06 — Four shifts, one question. Spacious corner constellation around the chat→cursor motif. */
export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  const promptsCue = cueFrame(clip, "prompts", 113, chapter.startFrame);
  const theoremsCue = cueFrame(clip, "theorems", 199, chapter.startFrame);
  const institutionsCue = cueFrame(clip, "institutions", 361, chapter.startFrame);
  const rulesCue = cueFrame(clip, "rules", 457, chapter.startFrame);
  const questionCue = cueFrame(clip, "question", 495, chapter.startFrame);
  const controlsCue = cueFrame(clip, "controls", 573, chapter.startFrame);
  const answersCue = cueFrame(clip, "answers", 616, chapter.startFrame);

  const hubIn = progressBetween(frame, beat.start, beat.start + 20);
  const cursorFlip = progressBetween(frame, 8, 38);
  const orbitPhase = (frame * 0.45) % 360;

  const promptsP = springAt(frame, fps, promptsCue, { damping: 13, stiffness: 190, mass: 0.75 });
  const theoremsP = springAt(frame, fps, theoremsCue, { damping: 16, stiffness: 155 });
  const institutionsP = springAt(frame, fps, institutionsCue, { damping: 14, stiffness: 170, mass: 0.8 });
  const rulesP = springAt(frame, fps, rulesCue, { damping: 16, stiffness: 155 });

  const questionP = springAt(frame, fps, questionCue, { damping: 17, stiffness: 145 });
  const controlsP = progressBetween(frame, controlsCue, controlsCue + 16);
  const answersP = progressBetween(frame, answersCue, answersCue + 14);
  const qClamped = clamp01(questionP);
  const hubOpacity = clamp01(hubIn * (1 - qClamped));

  const line1P = progressBetween(frame, promptsCue - 4, promptsCue + 20);
  const line2P = progressBetween(frame, theoremsCue - 4, theoremsCue + 20);
  const line3P = progressBetween(frame, institutionsCue - 4, institutionsCue + 20);
  const line4P = progressBetween(frame, rulesCue - 4, rulesCue + 20);

  const connectors: Array<{
    key: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    tone: SemanticTone;
    progress: number;
  }> = [
    { key: "tl", x1: 880, y1: 420, x2: 700, y2: 252, tone: "cyan", progress: line1P },
    { key: "tr", x1: 880, y1: 420, x2: 1060, y2: 252, tone: "emerald", progress: line2P },
    { key: "bl", x1: 880, y1: 420, x2: 700, y2: 620, tone: "amber", progress: line3P },
    { key: "br", x1: 880, y1: 420, x2: 1060, y2: 620, tone: "rose", progress: line4P },
  ];

  const nodePositions = {
    tl: { left: 60, top: 76 },
    tr: { left: 1060, top: 76 },
    bl: { left: 60, top: 620 },
    br: { left: 1060, top: 620 },
  };

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: win.opacity,
          transform: `translateY(${win.translateY}px)`,
        }}
      >
        <Sfx name="pop-in" from={promptsCue} volume={0.26} />
        <Sfx name="success-ding" from={theoremsCue} volume={0.26} />
        <Sfx name="cash-chime" from={institutionsCue} durationInFrames={32} volume={0.24} />
        <Sfx name="slide" from={rulesCue} volume={0.24} />
        <Sfx name="magnetic-snap" from={questionCue} volume={0.24} />
        <Sfx name="data-blip" from={controlsCue} volume={0.2} />
        <Sfx name="chime-positive" from={answersCue} durationInFrames={32} volume={0.24} />

        {/* Ambient orbital rings behind the centre hub */}
        <svg
          width={520}
          height={520}
          viewBox="0 0 520 520"
          style={{
            position: "absolute",
            left: 620,
            top: 160,
            opacity: 0.6 * (1 - qClamped),
            pointerEvents: "none",
          }}
        >
          <circle cx={260} cy={260} r={236} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
          <circle
            cx={260}
            cy={260}
            r={204}
            fill="none"
            stroke={TOKENS.colors.accent}
            strokeWidth={2.5}
            strokeDasharray="4 18"
            strokeLinecap="round"
            opacity={0.5}
            transform={`rotate(${orbitPhase} 260 260)`}
          />
          <circle
            cx={260}
            cy={260}
            r={164}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={1.5}
            strokeDasharray="2 12"
            transform={`rotate(${-orbitPhase * 0.7} 260 260)`}
          />
        </svg>

        {/* Connector lines from centre hub to corner nodes */}
        <svg
          width={1760}
          height={972}
          viewBox="0 0 1760 972"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
        >
          {connectors.map((c) => {
            const t = TONE_STYLES[c.tone];
            const draw = clamp01(c.progress);
            const opacity = interpolate(qClamped, [0, 1], [1, 0.4]);
            return (
              <line
                key={c.key}
                x1={c.x1}
                y1={c.y1}
                x2={c.x2}
                y2={c.y2}
                stroke={t.main}
                strokeWidth={3.5}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - draw}
                opacity={draw > 0.01 ? opacity : 0}
                style={{ filter: `drop-shadow(0 0 8px ${t.glow})` }}
              />
            );
          })}
        </svg>

        {/* Opening centre hub — chat bubble flipping to action cursor */}
        {hubOpacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              left: 700,
              top: 270,
              width: 360,
              height: 300,
              boxSizing: "border-box",
              borderRadius: 32,
              backgroundColor: "rgba(19, 27, 46, 0.92)",
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              boxShadow: "0 0 48px rgba(56, 189, 248, 0.14), 0 22px 48px rgba(0, 0, 0, 0.4)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              opacity: hubOpacity,
              transform: `scale(${interpolate(hubIn, [0, 1], [0.92, 1]) * interpolate(qClamped, [0, 1], [1, 0.86])})`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.2em",
                color: TOKENS.colors.accent,
                padding: "4px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
              }}
            >
              2026
            </div>

            <svg width={224} height={150} viewBox="0 0 224 150" style={{ marginTop: 4, overflow: "visible" }}>
              {/* chat bubble */}
              <g transform={`translate(${interpolate(cursorFlip, [0, 1], [8, 0])} 0)`}>
                <path
                  d="M28 16 H132 A22 22 0 0 1 154 38 V82 A22 22 0 0 1 132 104 H78 L52 130 V104 H28 A22 22 0 0 1 6 82 V38 A22 22 0 0 1 28 16 Z"
                  fill="rgba(56, 189, 248, 0.12)"
                  stroke={TOKENS.colors.accent}
                  strokeWidth={5}
                  strokeLinejoin="round"
                />
                {[42, 80, 118].map((cx, i) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy={60}
                    r={9}
                    fill={TOKENS.colors.accent}
                    opacity={0.55 + 0.45 * Math.abs(Math.sin((frame - beat.start) * 0.07 + i * 1.2))}
                  />
                ))}
              </g>
              {/* action cursor */}
              <g
                opacity={cursorFlip}
                transform={`translate(${interpolate(cursorFlip, [0, 1], [-18, 0])} ${interpolate(
                  cursorFlip,
                  [0, 1],
                  [18, 0]
                )})`}
              >
                <path
                  d="M158 36 L158 126 L184 101 L206 140 L220 132 L198 94 L234 88 Z"
                  fill={TOKENS.colors.accentWarm}
                  stroke={TOKENS.colors.background}
                  strokeWidth={5}
                  strokeLinejoin="round"
                  style={{ filter: `drop-shadow(0 0 12px ${TOKENS.colors.accentWarmGlow})` }}
                />
              </g>
            </svg>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 25,
                fontWeight: 700,
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
                textAlign: "center",
                color: TOKENS.colors.textPrimary,
              }}
            >
              2026: from chat
              <br />
              to action
            </div>
          </div>
        ) : null}

        {/* Four corner recap nodes */}
        <CornerNode
          tone="cyan"
          kind="agents"
          eyebrow="AGENTS"
          title="From prompts to actions"
          subtitle="Models wrote code and finished real work"
          p={promptsP}
          dim={qClamped}
          style={nodePositions.tl}
        />
        <CornerNode
          tone="emerald"
          kind="science"
          eyebrow="SCIENCE"
          title="Theorems & prizes"
          subtitle="Proved results, won science prizes"
          p={theoremsP}
          dim={qClamped}
          style={nodePositions.tr}
        />
        <CornerNode
          tone="amber"
          kind="capital"
          eyebrow="CAPITAL"
          title="Trillion-dollar labs"
          subtitle="$1.5T IPO · $4T infrastructure"
          p={institutionsP}
          dim={qClamped}
          style={nodePositions.bl}
        />
        <CornerNode
          tone="rose"
          kind="rules"
          eyebrow="RULES"
          title="The public pushed back"
          subtitle="72% too fast · EU AI Act enforced"
          p={rulesP}
          dim={qClamped}
          style={nodePositions.br}
        />

        {/* Closing two-line question lockup */}
        {frame >= questionCue && qClamped > 0.01 ? (
          <div
            style={{
              position: "absolute",
              left: 340,
              top: 292,
              width: 1080,
              height: 252,
              boxSizing: "border-box",
              borderRadius: 32,
              backgroundColor: "rgba(15, 23, 42, 0.94)",
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow:
                "0 0 64px rgba(56, 189, 248, 0.16), 0 0 90px rgba(251, 113, 133, 0.08), 0 24px 56px rgba(0, 0, 0, 0.46)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              opacity: clamp01(questionP),
              transform: `scale(${interpolate(questionP, [0, 1], [0.94, 1])})`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.24em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              <span style={{ width: 24, height: 2, borderRadius: 999, backgroundColor: TOKENS.colors.accent }} />
              THE QUESTION
              <span style={{ width: 24, height: 2, borderRadius: 999, backgroundColor: TOKENS.colors.accentRose }} />
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 55,
                fontWeight: 700,
                lineHeight: 1.14,
                letterSpacing: "-0.025em",
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              Who{" "}
              <span style={{ position: "relative", display: "inline-block", color: TOKENS.colors.accent }}>
                controls
                <UnderlineStroke color={TOKENS.colors.accent} progress={controlsP} />
              </span>{" "}
              what AI does?
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 55,
                fontWeight: 700,
                lineHeight: 1.14,
                letterSpacing: "-0.025em",
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              Who{" "}
              <span style={{ position: "relative", display: "inline-block", color: TOKENS.colors.accentRose }}>
                answers
                <UnderlineStroke color={TOKENS.colors.accentRose} progress={answersP} />
              </span>{" "}
              when it goes wrong?
            </div>
          </div>
        ) : null}
      </div>
    </Stage>
  );
};
