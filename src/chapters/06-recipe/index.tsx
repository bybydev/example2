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
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type LayerDef = {
  step: string;
  title: string;
  desc: string;
  tone: SemanticTone;
  width: number;
  top: number;
};

const LAYERS: LayerDef[] = [
  { step: "00", title: "BASE MODEL", desc: "knowledge", tone: "cyan", width: 760, top: 702 },
  { step: "01", title: "SFT", desc: "examples", tone: "cyan", width: 680, top: 588 },
  { step: "02", title: "PREFERENCES", desc: "judgment", tone: "amber", width: 600, top: 474 },
  { step: "03", title: "RL", desc: "practice", tone: "emerald", width: 520, top: 360 },
  { step: "04", title: "EVALUATE", desc: "measure", tone: "neutral", width: 440, top: 246 },
];

const LayerRow: React.FC<{
  layer: LayerDef;
  appearP: number;
  highlight?: boolean;
  showBranchTag?: number;
}> = ({ layer, appearP, highlight = false, showBranchTag = 0 }) => {
  const p = Math.max(0, Math.min(1.05, appearP));
  if (p <= 0.01) {
    return null;
  }
  const baseTone = TONE_STYLES[layer.tone];
  const t = highlight ? TONE_STYLES.emerald : baseTone;
  const dashed = layer.tone === "neutral";
  const left = 880 - layer.width / 2;
  return (
    <div
      style={{
        position: "absolute",
        left,
        top: layer.top,
        width: layer.width,
        height: 104,
        borderRadius: 24,
        backgroundColor: highlight ? TONE_STYLES.emerald.bg : TOKENS.colors.surface,
        border: `1.5px ${dashed ? "dashed" : "solid"} ${t.border}`,
        boxShadow: highlight
          ? `0 14px 34px rgba(0,0,0,0.3), 0 0 42px ${TOKENS.colors.accentEmeraldGlow}`
          : "0 14px 34px rgba(0,0,0,0.3)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 26px 0 20px",
        boxSizing: "border-box",
        opacity: Math.min(1, p) * (highlight ? 1 : 0.97),
        transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span
          style={{
            width: 52,
            height: 52,
            borderRadius: 16,
            backgroundColor: t.bg,
            border: `1.5px solid ${t.border}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 800,
            color: t.main,
            flexShrink: 0,
          }}
        >
          {layer.step}
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 27,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: highlight ? TOKENS.colors.accentEmerald : TOKENS.colors.textPrimary,
            whiteSpace: "nowrap",
          }}
        >
          {layer.title}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {layer.title === "RL" && showBranchTag > 0.01 ? (
          <span
            style={{
              padding: "5px 12px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: TOKENS.colors.accentEmerald,
              whiteSpace: "nowrap",
              opacity: Math.min(1, showBranchTag),
              transform: `scale(${interpolate(Math.max(0, Math.min(1, showBranchTag)), [0, 1], [0.8, 1])})`,
            }}
          >
            HAS VERIFIER?
          </span>
        ) : null}
        <span
          style={{
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 32,
            fontWeight: 700,
            color: highlight ? TOKENS.colors.accentEmerald : t.main,
            whiteSpace: "nowrap",
          }}
        >
          {layer.desc}
        </span>
      </div>
    </div>
  );
};

const VerifierBranchCard: React.FC<{ appearP: number; frame: number; fps: number; verifierCue: number }> = ({
  appearP,
  frame,
  fps,
  verifierCue,
}) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  const yesP = springAt(frame, fps, verifierCue + 8, { damping: 15, stiffness: 170 });
  const noP = springAt(frame, fps, verifierCue + 22, { damping: 15, stiffness: 170 });
  const bypass = progressBetween(frame, verifierCue + 20, verifierCue + 50);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 1356,
          top: 308,
          width: 316,
          height: 248,
          borderRadius: 24,
          backgroundColor: TOKENS.colors.surface,
          border: `1.5px solid ${TOKENS.colors.borderStrong}`,
          boxShadow: "0 16px 36px rgba(0,0,0,0.3)",
          padding: "20px 22px",
          boxSizing: "border-box",
          opacity: p,
          transform: `translateX(${interpolate(p, [0, 1], [18, 0])}px)`,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: TOKENS.colors.accentWarm,
          }}
        >
          BRANCH POINT
        </div>
        <div
          style={{
            marginTop: 6,
            fontFamily: TOKENS.fonts.display,
            fontSize: 29,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          Has a verifier?
        </div>

        <div
          style={{
            marginTop: 20,
            padding: "12px 14px",
            borderRadius: 16,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            opacity: Math.min(1, Math.max(0, yesP)),
            transform: `translateY(${interpolate(Math.max(0, Math.min(1, yesP)), [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.accentEmerald,
            }}
          >
            YES → RL AT SCALE
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 15,
              color: TOKENS.colors.textSecondary,
            }}
          >
            math, code, proofs
          </div>
        </div>

        <div
          style={{
            marginTop: 12,
            padding: "12px 14px",
            borderRadius: 16,
            border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
            backgroundColor: "rgba(255,255,255,0.02)",
            opacity: Math.min(1, Math.max(0, noP)),
            transform: `translateY(${interpolate(Math.max(0, Math.min(1, noP)), [0, 1], [10, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            NO → SKIP RL
          </div>
          <div
            style={{
              marginTop: 4,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 15,
              color: TOKENS.colors.textMuted,
            }}
          >
            stop at preferences
          </div>
        </div>
      </div>

      {/* dashed bypass around RL for tasks without a verifier */}
      {bypass > 0.01 ? (
        <svg
          width={1760}
          height={972}
          viewBox="0 0 1760 972"
          style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
        >
          <path
            d="M 1244 526 Q 1306 526 1306 436 Q 1306 298 1126 298"
            fill="none"
            stroke={TOKENS.colors.textSecondary}
            strokeWidth={3}
            strokeDasharray="9 9"
            strokeLinecap="round"
            pathLength={1}
            opacity={Math.min(1, bypass * 2.5)}
          />
          {bypass > 0.85 ? (
            <polygon points="1114,298 1134,287 1134,309" fill={TOKENS.colors.textSecondary} />
          ) : null}
        </svg>
      ) : null}
    </>
  );
};

const Flywheel: React.FC<{
  frame: number;
  fps: number;
  flywheelCue: number;
}> = ({ frame, fps, flywheelCue }) => {
  const draw = progressBetween(frame, flywheelCue, flywheelCue + 40);
  if (draw <= 0.01) {
    return null;
  }
  const marching = Math.min(1, Math.max(0, (draw - 0.9) / 0.1));
  const labels: Array<{ text: string; x: number; y: number; delay: number }> = [
    { text: "MEASURE", x: 880, y: 186, delay: 8 },
    { text: "CORRECT", x: 880, y: 886, delay: 14 },
    { text: "RETRAIN", x: 420, y: 536, delay: 20 },
  ];
  return (
    <>
      <svg
        width={1760}
        height={972}
        viewBox="0 0 1760 972"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <rect
          x={420}
          y={186}
          width={920}
          height={700}
          rx={150}
          fill="none"
          stroke="rgba(52, 211, 153, 0.26)"
          strokeWidth={3}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
          opacity={draw > 0 ? 1 : 0}
        />
        {marching > 0.01 ? (
          <rect
            x={420}
            y={186}
            width={920}
            height={700}
            rx={150}
            fill="none"
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={5}
            strokeLinecap="round"
            strokeDasharray="18 30"
            strokeDashoffset={-frame * 1.2}
            opacity={marching * 0.95}
          />
        ) : null}
        {/* direction chevrons on the right side (downward flow) */}
        {[0, 1].map((i) => {
          const cy = 456 + i * 74;
          const p = progressBetween(frame, flywheelCue + 22 + i * 6, flywheelCue + 38 + i * 6);
          return (
            <path
              key={i}
              d={`M 1336 ${cy - 12} L 1348 ${cy} L 1336 ${cy + 12}`}
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity={Math.min(1, Math.max(0, p))}
            />
          );
        })}
      </svg>

      {labels.map((label) => {
        const lp = springAt(frame, fps, flywheelCue + label.delay, { damping: 15, stiffness: 170 });
        if (lp <= 0.01) {
          return null;
        }
        return (
          <div
            key={label.text}
            style={{
              position: "absolute",
              left: label.x,
              top: label.y,
              transform: `translate(-50%, -50%) scale(${interpolate(Math.min(1, lp), [0, 1], [0.82, 1])})`,
              padding: "8px 20px",
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accentEmerald,
              whiteSpace: "nowrap",
              opacity: Math.min(1, lp),
              boxShadow: "0 8px 22px rgba(0,0,0,0.35)",
            }}
          >
            {label.text}
          </div>
        );
      })}
    </>
  );
};

export const RecipeChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip] = clips;

  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const recipeCue = cueFrame(clip, "recipe", Math.round(beat.duration * 0.14), chapter.startFrame);
  const verifierCue = cueFrame(clip, "verifier", Math.round(beat.duration * 0.56), chapter.startFrame);
  const flywheelCue = cueFrame(clip, "flywheel", Math.round(beat.duration * 0.8), chapter.startFrame);
  const beatWindow = sceneWindow(frame, beat.start, beat.end, {
    keepAtEnd: true,
    fadeInFrames: 0,
  });

  const baseMove = springAt(frame, fps, recipeCue, { damping: 18, stiffness: 170 });
  const baseMoveClamped = Math.max(0, Math.min(1, baseMove));
  const baseTop = interpolate(baseMoveClamped, [0, 1], [488, 702]);
  const titleTop = interpolate(baseMoveClamped, [0, 1], [384, 46]);
  const [baseLayer] = LAYERS;
  const stackLayers = LAYERS.slice(1);

  const verifierP = springAt(frame, fps, verifierCue, { damping: 16, stiffness: 150 });
  const branchTagP = progressBetween(frame, verifierCue + 6, verifierCue + 24);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={recipeCue} volume={0.22} />
      <Sfx name="pop-in" from={recipeCue + 8} volume={0.16} />
      <Sfx name="pop-in" from={recipeCue + 14} volume={0.16} />
      <Sfx name="pop-in" from={recipeCue + 20} volume={0.16} />
      <Sfx name="success-ding" from={verifierCue} volume={0.2} />
      <Sfx name="chime-positive" from={flywheelCue} volume={0.18} />

      <SceneBeat window={beatWindow}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Single-line centered title */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: titleTop,
              textAlign: "center",
              fontFamily: TOKENS.fonts.display,
              fontSize: 64,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            The modern recipe
          </div>

          {/* Base layer — already present at frame 0, then slides into the stack */}
          <LayerRow layer={{ ...baseLayer, top: baseTop }} appearP={1} />

          {stackLayers.map((layer, i) => {
            const p = springAt(frame, fps, recipeCue + 8 + i * 6, { damping: 15, stiffness: 160 });
            const isRL = layer.title === "RL";
            const highlight = isRL && verifierP > 0.35;
            return (
              <LayerRow
                key={layer.title}
                layer={layer}
                appearP={p}
                highlight={highlight}
                showBranchTag={isRL ? branchTagP : 0}
              />
            );
          })}

          <VerifierBranchCard
            appearP={verifierP}
            frame={frame}
            fps={fps}
            verifierCue={verifierCue}
          />

          <Flywheel frame={frame} fps={fps} flywheelCue={flywheelCue} />
        </div>
      </SceneBeat>
    </Stage>
  );
};
