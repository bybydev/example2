import React from "react";
import { ArrowDown, Check, User, X } from "lucide-react";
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
import { Latex } from "../../ui/math";
import { NodeBox } from "../../ui/diagrams";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const ANSWER_A = "Because air scatters blue light.";
const ANSWER_B =
  "Sunlight has many colors. Air scatters the shorter blue wavelengths far more than the red ones, so the sky looks blue.";

/* ============================ Beat 1: Rankings → reward model → RLHF loop ============================ */

const AnswerCard: React.FC<{
  letter: string;
  text: string;
  preferredP: number;
  hover: boolean;
}> = ({ letter, text, preferredP, hover }) => {
  const pref = Math.max(0, Math.min(1, preferredP));
  return (
    <div
      style={{
        position: "relative",
        width: 372,
        height: 296,
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${
          pref > 0.05 ? "rgba(245, 158, 11, 0.82)" : TOKENS.colors.border
        }`,
        boxShadow: `0 16px 38px rgba(0,0,0,0.32), 0 0 ${40 * pref}px ${TOKENS.colors.accentWarmGlow}`,
        padding: "20px 22px",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            width: 42,
            height: 42,
            borderRadius: 12,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 21,
            fontWeight: 800,
            color: hover ? TOKENS.colors.accentWarm : TOKENS.colors.textPrimary,
            backgroundColor: hover ? TONE_STYLES.amber.bg : "rgba(255,255,255,0.06)",
            border: `1.5px solid ${hover ? TONE_STYLES.amber.border : TOKENS.colors.border}`,
          }}
        >
          {letter}
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: TOKENS.colors.textMuted,
          }}
        >
          RESPONSE
        </span>
      </div>
      <div
        style={{
          marginTop: 18,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 21,
          lineHeight: 1.42,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {text}
      </div>
      {pref > 0.01 ? (
        <span
          style={{
            position: "absolute",
            right: 18,
            bottom: 18,
            display: "inline-flex",
            alignItems: "center",
            gap: 7,
            padding: "7px 14px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            color: TOKENS.colors.accentWarm,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.08em",
            opacity: Math.min(1, pref),
            transform: `scale(${interpolate(pref, [0, 1], [0.82, 1])})`,
          }}
        >
          <Check size={16} strokeWidth={3} />
          PREFERRED
        </span>
      ) : null}
    </div>
  );
};

const CursorIcon: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg width={size} height={size} viewBox="0 0 36 36" style={{ display: "block" }}>
    <path
      d="M5 3 L5 28 L12 21 L17 31 L21 29 L16 19 L26 19 Z"
      fill="#FFFFFF"
      stroke="#0F172A"
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
  </svg>
);

const RankingRow: React.FC<{
  label: string;
  sub: string;
  appearP: number;
  lit?: number;
}> = ({ label, sub, appearP, lit = 0 }) => {
  const p = Math.max(0, Math.min(1.05, appearP));
  if (p <= 0.01) {
    return null;
  }
  const l = Math.max(0, Math.min(1, lit));
  return (
    <div
      style={{
        width: 250,
        height: 56,
        borderRadius: 16,
        backgroundColor: TONE_STYLES.amber.bg,
        border: `1.5px solid ${l > 0.05 ? TOKENS.colors.accentWarm : TONE_STYLES.amber.border}`,
        boxShadow: l > 0.05 ? `0 0 ${26 * l}px ${TOKENS.colors.accentWarmGlow}` : "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 18px",
        opacity: Math.min(1, p),
        transform: `translateX(${interpolate(p, [0, 1], [34, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1]) + 0.03 * l})`,
      }}
    >
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 22,
          fontWeight: 800,
          color: TOKENS.colors.accentWarm,
        }}
      >
        {label}
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: TOKENS.colors.textSecondary,
        }}
      >
        {sub}
      </span>
    </div>
  );
};

const RewardModelBox: React.FC<{ appearP: number; frame: number }> = ({ appearP, frame }) => {
  const p = Math.max(0, Math.min(1.08, appearP));
  if (p <= 0.01) {
    return null;
  }
  const settle = Math.min(1, p);
  const breathe = 1 + Math.sin(frame / 26) * 0.12;
  return (
    <div
      style={{
        position: "absolute",
        left: 1220,
        top: 146,
        width: 440,
        height: 310,
        borderRadius: 26,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TONE_STYLES.amber.border}`,
        boxShadow: `0 16px 38px rgba(0,0,0,0.34), 0 0 ${38 * settle * breathe}px ${TOKENS.colors.accentWarmGlow}`,
        padding: "22px 26px",
        opacity: Math.min(1, p),
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        REWARD MODEL
      </div>
      <div
        style={{
          marginTop: 4,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 15,
          color: TOKENS.colors.textSecondary,
        }}
      >
        stand-in for human judgment
      </div>
      <div
        style={{
          marginTop: 8,
          display: "flex",
          justifyContent: "center",
          borderBottom: `1px solid ${TOKENS.colors.border}`,
          paddingBottom: 8,
        }}
      >
        <Latex tex={String.raw`r_\phi(x,\, y)`} display size={32} tone="amber" />
      </div>
      <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 10 }}>
        {[
          { label: "B", pct: 0.88, score: "0.88" },
          { label: "A", pct: 0.31, score: "0.31" },
        ].map((row, rowIdx) => {
          const rowBreathe = 1 + Math.sin(frame / 20 + rowIdx * 1.7) * 0.025;
          return (
          <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span
              style={{
                width: 24,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                color: TOKENS.colors.textSecondary,
              }}
            >
              {row.label}
            </span>
            <span
              style={{
                flex: 1,
                height: 14,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.07)",
                border: `1px solid ${TOKENS.colors.border}`,
                overflow: "hidden",
              }}
            >
              <span
                style={{
                  display: "block",
                  height: "100%",
                  width: `${Math.min(100, Math.round(row.pct * 100 * settle * rowBreathe))}%`,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accentWarm,
                }}
              />
            </span>
            <span
              style={{
                width: 44,
                textAlign: "right",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
              }}
            >
              {row.score}
            </span>
          </div>
          );
        })}
      </div>
    </div>
  );
};

const ProxyChip: React.FC<{ appearP: number }> = ({ appearP }) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  return (
    <>
      <svg
        width={1760}
        height={972}
        viewBox="0 0 1760 972"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <line
          x1={1440}
          y1={456}
          x2={1440}
          y2={456 + 26 * Math.min(1, p)}
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={3}
          strokeDasharray="5 6"
          strokeLinecap="round"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 1220,
          top: 482,
          width: 440,
          height: 84,
          borderRadius: 20,
          backgroundColor: "rgba(28, 40, 66, 0.95)",
          border: `1.5px solid ${TONE_STYLES.amber.border}`,
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "0 20px",
          opacity: Math.min(1, p),
          transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
        }}
      >
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: 999,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <User size={22} color={TOKENS.colors.accentWarm} strokeWidth={2.4} />
        </span>
        <div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.06em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            PROXY FOR HUMAN JUDGMENT
          </div>
          <div
            style={{
              marginTop: 3,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: TOKENS.colors.accentRose,
            }}
          >
            approximation · never the target
          </div>
        </div>
      </div>
    </>
  );
};

const LoopNode: React.FC<{
  width: number;
  tag: string;
  title: string;
  tone: SemanticTone;
  appearP: number;
}> = ({ width, tag, title, tone, appearP }) => {
  const t = TONE_STYLES[tone];
  const p = Math.max(0, Math.min(1.06, appearP));
  if (p <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        width,
        height: 86,
        borderRadius: 18,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        boxShadow: `0 10px 24px rgba(0,0,0,0.25), 0 0 ${22 * Math.min(1, p)}px ${t.glow}`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        opacity: Math.min(1, p),
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px) scale(${interpolate(p, [0, 1], [0.93, 1])})`,
      }}
    >
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.textMuted,
        }}
      >
        {tag}
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 19,
          fontWeight: 800,
          letterSpacing: "0.01em",
          color: t.main,
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </span>
    </div>
  );
};

const P6Beat: React.FC<{
  frame: number;
  fps: number;
  rankCue: number;
  pipelineCue: number;
  proxyCue: number;
}> = ({ frame, fps, rankCue, pipelineCue, proxyCue }) => {
  const rankP = springAt(frame, fps, rankCue, { damping: 14, stiffness: 170 });
  const pipelineP = springAt(frame, fps, pipelineCue, { damping: 16, stiffness: 150 });
  const proxyP = springAt(frame, fps, proxyCue, { damping: 15, stiffness: 160 });

  const cursorScale = frame >= rankCue && frame < rankCue + 8 ? 0.84 : 1;
  const cursorBob = Math.sin(frame / 15) * 4;
  const cursorApproach = progressBetween(frame, 24, rankCue - 8);
  const cursorX = interpolate(cursorApproach, [0, 1], [1118, 796]);
  const cursorY = 516 + cursorBob + interpolate(cursorApproach, [0, 1], [-72, 0]);
  const hoverScan = frame < rankCue && Math.floor(frame / 60) % 2 === 0;

  const loopNodes = [
    { x: 210, w: 150, tag: "STEP 1", title: "PROMPT", tone: "cyan" as SemanticTone },
    { x: 402, w: 220, tag: "POLICY", title: "πθ", tone: "cyan" as SemanticTone },
    { x: 664, w: 190, tag: "STEP 2", title: "RESPONSE", tone: "cyan" as SemanticTone },
    { x: 896, w: 230, tag: "STEP 3", title: "REWARD MODEL", tone: "amber" as SemanticTone },
    { x: 1168, w: 150, tag: "STEP 4", title: "SCORE", tone: "amber" as SemanticTone },
    { x: 1360, w: 190, tag: "STEP 5", title: "UPDATE", tone: "emerald" as SemanticTone },
  ];

  const loopAppear = loopNodes.map((_, i) =>
    springAt(frame, fps, pipelineCue + i * 4, { damping: 15, stiffness: 160 })
  );
  const retPathDraw = progressBetween(frame, pipelineCue + 26, pipelineCue + 58);
  const klDraw = progressBetween(frame, pipelineCue + 16, pipelineCue + 40);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 72,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 800,
          letterSpacing: "0.16em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        PREFERENCE TRAINING · HUMAN FEEDBACK
      </div>

      {/* Prompt strip */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 128,
          width: 768,
          height: 66,
          borderRadius: 18,
          backgroundColor: TOKENS.colors.surface,
          border: `1.5px solid ${TOKENS.colors.border}`,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "0 22px",
          boxShadow: "0 12px 28px rgba(0,0,0,0.25)",
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.accentWarm,
            flexShrink: 0,
          }}
        >
          PROMPT
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 27,
            fontWeight: 600,
            color: TOKENS.colors.textPrimary,
          }}
        >
          Why is the sky blue?
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 110,
          top: 212,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.textMuted,
        }}
      >
        SHOW TWO RESPONSES · ASK WHICH IS BETTER
      </div>

      {/* Response cards A and B */}
      <div style={{ position: "absolute", left: 110, top: 246, display: "flex", gap: 24 }}>
        <AnswerCard letter="A" text={ANSWER_A} preferredP={0} hover={hoverScan} />
        <AnswerCard
          letter="B"
          text={ANSWER_B}
          preferredP={rankP}
          hover={frame >= rankCue || rankP > 0.05 || !hoverScan}
        />
      </div>

      {/* Human cursor */}
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          transform: `scale(${cursorScale}) rotate(-8deg)`,
          transformOrigin: "4px 4px",
          filter: "drop-shadow(0 6px 14px rgba(0,0,0,0.45))",
        }}
      >
        <CursorIcon size={46} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 744,
          top: 566,
          fontFamily: TOKENS.fonts.handwritten,
          fontSize: 30,
          fontWeight: 700,
          color: TOKENS.colors.accentWarm,
          transform: "rotate(-4deg)",
        }}
      >
        human pick
      </div>

      {/* Ranking chips flow to reward model */}
      {rankP > 0.01 ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 920,
              top: 244,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color: TOKENS.colors.accentWarm,
              opacity: Math.min(1, rankP),
            }}
          >
            RANKINGS
          </div>
          <div style={{ position: "absolute", left: 920, top: 274, display: "flex", flexDirection: "column", gap: 12 }}>
            {["A > B", "B > C", "A > C"].map((label, i) => {
              const phase = frame < rankCue + 16 ? -4 : ((frame - (rankCue + 16)) / 34) % 3;
              const lit = frame < rankCue + 16 ? 0 : Math.max(0, 1 - Math.abs(phase - i));
              return (
                <RankingRow
                  key={label}
                  label={label}
                  sub="pick"
                  appearP={springAt(frame, fps, rankCue + 4 + i * 6, { damping: 15, stiffness: 170 })}
                  lit={lit}
                />
              );
            })}
          </div>
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
          >
            <line
              x1={1180}
              y1={342}
              x2={interpolate(Math.min(1, rankP), [0, 1], [1180, 1212])}
              y2={342}
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={3.5}
              strokeLinecap="round"
            />
            {rankP > 0.8 ? (
              <polygon points="1218,342 1202,333 1202,351" fill={TOKENS.colors.accentWarm} />
            ) : null}
          </svg>
          <RewardModelBox appearP={rankP} frame={frame} />
        </>
      ) : null}

      <ProxyChip appearP={proxyP} />

      {/* ---------- RLHF optimization loop ---------- */}
      {pipelineP > 0.01 ? (
        <>
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
          >
            {/* forward arrows between nodes */}
            {loopNodes.slice(0, -1).map((node, i) => {
              const next = loopNodes[i + 1];
              const start = node.x + node.w + 6;
              const end = next.x - 6;
              const p = progressBetween(frame, pipelineCue + i * 4 + 4, pipelineCue + i * 4 + 16);
              if (p <= 0) {
                return null;
              }
              return (
                <g key={`arrow-${i}`}>
                  <line
                    x1={start}
                    y1={683}
                    x2={interpolate(p, [0, 1], [start, end - 8])}
                    y2={683}
                    stroke={TOKENS.colors.textSecondary}
                    strokeWidth={3}
                    strokeLinecap="round"
                  />
                  {p > 0.7 ? (
                    <polygon
                      points={`${end},683 ${end - 13},675 ${end - 13},691`}
                      fill={TOKENS.colors.textSecondary}
                      opacity={interpolate(p, [0.7, 1], [0, 1], clamp)}
                    />
                  ) : null}
                </g>
              );
            })}

            {/* return path from UPDATE back to POLICY */}
            <path
              d="M 1455 640 L 1455 598 Q 1455 582 1439 582 L 528 582 Q 512 582 512 598 L 512 632"
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3.5}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - retPathDraw}
              opacity={retPathDraw > 0.001 ? 1 : 0}
            />
            {retPathDraw > 0.95 ? (
              <polygon
                points="512,642 503,626 521,626"
                fill={TOKENS.colors.accentEmerald}
                opacity={Math.min(1, (retPathDraw - 0.95) / 0.05)}
              />
            ) : null}

            {/* KL leash from POLICY to frozen reference */}
            <line
              x1={512}
              y1={726}
              x2={interpolate(klDraw, [0, 1], [512, 540])}
              y2={interpolate(klDraw, [0, 1], [726, 792])}
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={3}
              strokeDasharray="7 6"
              strokeLinecap="round"
              opacity={klDraw > 0.01 ? 1 : 0}
            />
          </svg>

          {loopNodes.map((node, i) => (
            <div key={node.title} style={{ position: "absolute", left: node.x, top: 640 }}>
              <LoopNode
                width={node.w}
                tag={node.tag}
                title={node.title}
                tone={node.tone}
                appearP={loopAppear[i]}
              />
            </div>
          ))}

          {retPathDraw > 0.05 ? (
            <div
              style={{
                position: "absolute",
                left: 884,
                top: 548,
                width: 210,
                height: 34,
                borderRadius: 999,
                backgroundColor: "rgba(19, 27, 46, 0.92)",
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accentEmerald,
                opacity: Math.min(1, retPathDraw * 2),
              }}
            >
              UPDATE π AGAINST r
            </div>
          ) : null}

          {klDraw > 0.01 ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 556,
                  top: 750,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.accentWarm,
                  opacity: Math.min(1, klDraw),
                }}
              >
                KL PENALTY · STAY CLOSE
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 360,
                  top: 796,
                  width: 360,
                  height: 96,
                  borderRadius: 20,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
                  padding: "14px 20px",
                  opacity: Math.min(1, klDraw),
                  transform: `translateY(${interpolate(Math.min(1, klDraw), [0, 1], [14, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  REFERENCE MODEL
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 22,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  frozen SFT copy · anchor
                </div>
              </div>
            </>
          ) : null}

          {pipelineP > 0.01 ? null : null}
        </>
      ) : null}
    </>
  );
};

/* ============================ Beat 2: DPO, overoptimization, proxy vs. target ============================ */

const RLHF_BOXES: Array<{
  top: number;
  tag: string;
  title: string;
  subtitle: string;
  tone: SemanticTone;
}> = [
  { top: 140, tag: "POLICY", title: "πθ · samples responses", subtitle: "frozen reference copy · KL leash", tone: "cyan" },
  { top: 278, tag: "REWARD MODEL", title: "rφ · scores responses", subtitle: "trained on human rankings · a proxy", tone: "amber" },
  { top: 416, tag: "OPTIMIZER", title: "PPO update", subtitle: "pushes πθ toward high scores", tone: "emerald" },
];

const RlhfPanel: React.FC<{ exitP: number }> = ({ exitP }) => {
  const e = Math.max(0, Math.min(1, exitP));
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 140,
        width: 660,
        height: 680,
        borderRadius: 28,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TONE_STYLES.amber.border}`,
        boxShadow: "0 18px 42px rgba(0,0,0,0.32)",
        opacity: 1 - e,
        transform: `translateY(${-18 * e}px) scale(${1 - 0.04 * e})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 26,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        RLHF · CLASSIC RECIPE
      </div>
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 50,
          fontFamily: TOKENS.fonts.display,
          fontSize: 30,
          fontWeight: 700,
          color: TOKENS.colors.textPrimary,
        }}
      >
        Reward model + PPO
      </div>
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 92,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 16,
          color: TOKENS.colors.textSecondary,
        }}
      >
        reinforcement learning from human feedback
      </div>

      {RLHF_BOXES.map((box) => (
        <div key={box.tag} style={{ position: "absolute", left: 34, top: box.top, width: 592 }}>
          <NodeBox
            compact
            tag={box.tag}
            title={box.title}
            subtitle={box.subtitle}
            tone={box.tone}
            style={{ width: 592, height: 104, boxSizing: "border-box" }}
          />
        </div>
      ))}

      <svg
        width={660}
        height={680}
        viewBox="0 0 660 680"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <line x1={330} y1={248} x2={330} y2={264} stroke={TOKENS.colors.textSecondary} strokeWidth={3} strokeLinecap="round" />
        <polygon points="330,274 321,260 339,260" fill={TOKENS.colors.textSecondary} />
        <line x1={330} y1={386} x2={330} y2={402} stroke={TOKENS.colors.textSecondary} strokeWidth={3} strokeLinecap="round" />
        <polygon points="330,412 321,398 339,398" fill={TOKENS.colors.textSecondary} />
      </svg>

      <div
        style={{
          position: "absolute",
          left: 34,
          top: 560,
          width: 592,
          height: 84,
          borderRadius: 18,
          backgroundColor: TONE_STYLES.rose.bg,
          border: `1.5px solid ${TONE_STYLES.rose.border}`,
          padding: "14px 20px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: TOKENS.colors.accentRose,
          }}
        >
          ADDS MOVING PARTS
        </div>
        <div
          style={{
            marginTop: 5,
            fontFamily: TOKENS.fonts.sans,
            fontSize: 16,
            color: TOKENS.colors.textSecondary,
          }}
        >
          separate reward model · rollout sampling · KL tuning
        </div>
      </div>
    </div>
  );
};

const MiniAnswer: React.FC<{
  label: string;
  text: string;
  chosen: boolean;
}> = ({ label, text, chosen }) => {
  const t = chosen ? TONE_STYLES.emerald : TONE_STYLES.rose;
  return (
    <div
      style={{
        width: 350,
        height: 136,
        borderRadius: 18,
        backgroundColor: "rgba(23, 33, 56, 0.9)",
        border: `1.5px solid ${t.border}`,
        padding: "14px 16px",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: t.main,
          }}
        >
          {label}
        </span>
        {chosen ? (
          <Check size={20} color={TOKENS.colors.accentEmerald} strokeWidth={3} />
        ) : (
          <X size={20} color={TOKENS.colors.accentRose} strokeWidth={3} />
        )}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 16,
          lineHeight: 1.35,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const TagPill: React.FC<{
  label: string;
  tone: SemanticTone;
  p: number;
}> = ({ label, tone, p }) => {
  const t = TONE_STYLES[tone];
  const clamped = Math.max(0, Math.min(1.05, p));
  if (clamped <= 0.01) {
    return null;
  }
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "8px 16px",
        borderRadius: 999,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        color: t.main,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 15,
        fontWeight: 800,
        letterSpacing: "0.06em",
        whiteSpace: "nowrap",
        opacity: Math.min(1, clamped),
        transform: `translateY(${interpolate(clamped, [0, 1], [10, 0])}px) scale(${interpolate(clamped, [0, 1], [0.9, 1])})`,
      }}
    >
      {label}
    </span>
  );
};

const DpoPanel: React.FC<{
  exitP: number;
  frame: number;
  fps: number;
  classCue: number;
}> = ({ exitP, frame, fps, classCue }) => {
  const e = Math.max(0, Math.min(1, exitP));
  const props: Array<{ label: string; tone: SemanticTone }> = [
    { label: "STABLE", tone: "cyan" },
    { label: "CHEAP", tone: "amber" },
    { label: "WORKS WELL", tone: "emerald" },
  ];
  return (
    <div
      style={{
        position: "absolute",
        left: 840,
        top: 140,
        width: 820,
        height: 680,
        borderRadius: 28,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TONE_STYLES.amber.border}`,
        boxShadow: "0 18px 42px rgba(0,0,0,0.32)",
        opacity: 1 - e,
        transform: `translateY(${-16 * e}px) scale(${1 - 0.03 * e})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 26,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        DPO · DIRECT
      </div>
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 50,
          fontFamily: TOKENS.fonts.display,
          fontSize: 30,
          fontWeight: 700,
          color: TOKENS.colors.textPrimary,
        }}
      >
        Direct Preference Optimization
      </div>
      <div
        style={{
          position: "absolute",
          left: 34,
          top: 92,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 16,
          color: TOKENS.colors.textSecondary,
        }}
      >
        skip the reward model · skip RL · fit the policy directly
      </div>

      <div style={{ position: "absolute", left: 34, top: 132 }}>
        <MiniAnswer label="y_w · CHOSEN (B)" text="Sunlight has many colors. Air scatters shorter blue wavelengths..." chosen />
      </div>
      <div style={{ position: "absolute", left: 436, top: 132 }}>
        <MiniAnswer label="y_l · REJECTED (A)" text="Because air scatters blue light." chosen={false} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 345,
          top: 278,
          width: 130,
          height: 34,
          borderRadius: 999,
          backgroundColor: TONE_STYLES.amber.bg,
          border: `1.5px solid ${TONE_STYLES.amber.border}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          color: TOKENS.colors.accentWarm,
        }}
      >
        y_w &gt; y_l
      </div>
      <div
        style={{
          position: "absolute",
          left: 398,
          top: 316,
          opacity: 0.8,
        }}
      >
        <ArrowDown size={24} color={TOKENS.colors.textSecondary} strokeWidth={2.6} />
      </div>

      <div
        style={{
          position: "absolute",
          left: 210,
          top: 352,
          width: 400,
          height: 74,
          borderRadius: 20,
          backgroundColor: TONE_STYLES.cyan.bg,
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
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.textMuted,
          }}
        >
          UPDATE THE SAME POLICY
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 25,
            fontWeight: 700,
            color: TOKENS.colors.accent,
          }}
        >
          πθ · single model
        </span>
      </div>

      <div
        style={{
          position: "absolute",
          left: 34,
          top: 476,
          width: 752,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
        }}
      >
        {props.map((item, i) => (
          <TagPill
            key={item.label}
            label={item.label}
            tone={item.tone}
            p={springAt(frame, fps, classCue + 8 + i * 5, { damping: 15, stiffness: 170 })}
          />
        ))}
      </div>
    </div>
  );
};

const DPO_TEX = String.raw`\begin{aligned}
\mathcal{L}_{\text{DPO}} = -\mathbb{E}_{(x,\,y_w,\,y_l)}\Bigg[\log\sigma\Bigg(&\beta\log\frac{\pi_\theta(y_w\mid x)}{\pi_{\text{ref}}(y_w\mid x)}\\
&-\beta\log\frac{\pi_\theta(y_l\mid x)}{\pi_{\text{ref}}(y_l\mid x)}\Bigg)\Bigg]
\end{aligned}`;

const DpoEquation: React.FC<{ appearP: number; frame: number; fps: number; classCue: number }> = ({
  appearP,
  frame,
  fps,
  classCue,
}) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 168,
        width: 660,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
      }}
    >
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        DPO LOSS · CLASSIFICATION
      </div>
      <div style={{ marginTop: 14, padding: "6px 10px", marginLeft: -10 }}>
        <Latex tex={DPO_TEX} display size={25} align="center" color={TOKENS.colors.textPrimary} />
      </div>
      <div
        style={{
          marginTop: 20,
          display: "flex",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          paddingLeft: 4,
        }}
      >
        <TagPill
          label="NO REWARD MODEL"
          tone="emerald"
          p={springAt(frame, fps, classCue + 6, { damping: 15, stiffness: 170 })}
        />
        <TagPill
          label="NO SAMPLING"
          tone="emerald"
          p={springAt(frame, fps, classCue + 11, { damping: 15, stiffness: 170 })}
        />
      </div>
    </div>
  );
};

const PLOT = { left: 70, right: 800, top: 70, bottom: 520 } as const;

const rewardY = (t: number): number => 505 - 330 * t - 30 * t * t;

const qualityY = (t: number): number => {
  if (t <= 0.58) {
    return 505 - 320 * Math.sin((t / 0.58) * (Math.PI / 2));
  }
  return 185 + 240 * Math.pow((t - 0.58) / 0.42, 1.6);
};

const buildCurve = (fn: (t: number) => number): string => {
  const pts: string[] = [];
  for (let i = 0; i <= 32; i += 1) {
    const t = i / 32;
    const x = PLOT.left + (PLOT.right - PLOT.left) * t;
    pts.push(`${x.toFixed(1)},${fn(t).toFixed(1)}`);
  }
  return `M ${pts.join(" L ")}`;
};

const REWARD_PATH = buildCurve(rewardY);
const QUALITY_PATH = buildCurve(qualityY);

const OveroptChart: React.FC<{
  appearP: number;
  frame: number;
  gapCue: number;
}> = ({ appearP, frame, gapCue }) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  const rewardDraw = progressBetween(frame, gapCue + 4, gapCue + 42);
  const qualityDraw = progressBetween(frame, gapCue + 10, gapCue + 54);
  const zoneP = progressBetween(frame, gapCue + 28, gapCue + 50);
  const gapDraw = progressBetween(frame, gapCue + 40, gapCue + 62);
  const zoneX = PLOT.left + (PLOT.right - PLOT.left) * 0.58;
  const bracketX = 730;
  const tBracket = (bracketX - PLOT.left) / (PLOT.right - PLOT.left);
  const rewardGapY = rewardY(tBracket);
  const qualityGapY = qualityY(tBracket);

  return (
    <div
      style={{
        position: "absolute",
        left: 820,
        top: 112,
        width: 840,
        height: 700,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(p, [0, 1], [0.97, 1])})`,
        transformOrigin: "center center",
      }}
    >
      <svg width={840} height={640} viewBox="0 0 840 640" style={{ overflow: "visible" }}>
        <text
          x={20}
          y={38}
          fill={TOKENS.colors.textPrimary}
          fontFamily={TOKENS.fonts.display}
          fontSize={24}
          fontWeight={700}
        >
          Reward vs. true quality
        </text>
        <line x1={432} y1={32} x2={462} y2={32} stroke={TOKENS.colors.accentWarm} strokeWidth={4.5} strokeLinecap="round" />
        <text x={470} y={37} fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>
          REWARD SCORE
        </text>
        <line x1={612} y1={32} x2={642} y2={32} stroke={TOKENS.colors.accentEmerald} strokeWidth={4.5} strokeLinecap="round" />
        <text x={650} y={37} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>
          TRUE QUALITY
        </text>

        {/* axes + grid */}
        <line x1={PLOT.left} y1={PLOT.bottom} x2={PLOT.right} y2={PLOT.bottom} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
        <line x1={PLOT.left} y1={PLOT.bottom} x2={PLOT.left} y2={PLOT.top} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
        {[190, 300, 410].map((y) => (
          <line key={y} x1={PLOT.left} y1={y} x2={PLOT.right} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} strokeDasharray="6 8" />
        ))}
        <text x={PLOT.right} y={558} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700} letterSpacing="0.1em">
          OPTIMIZATION
        </text>
        <text x={PLOT.left + 10} y={58} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700} letterSpacing="0.1em">
          SCORE
        </text>

        {/* overoptimization zone */}
        {zoneP > 0.01 ? (
          <>
            <rect
              x={zoneX}
              y={PLOT.top}
              width={PLOT.right - zoneX}
              height={PLOT.bottom - PLOT.top}
              fill="rgba(251, 113, 133, 0.12)"
              opacity={zoneP}
            />
            <line
              x1={zoneX}
              y1={PLOT.top}
              x2={zoneX}
              y2={PLOT.bottom}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={2.5}
              strokeDasharray="8 7"
              opacity={zoneP}
            />
            <text
              x={zoneX + 14}
              y={PLOT.top + 34}
              fill={TOKENS.colors.accentRose}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
              fontWeight={800}
              letterSpacing="0.08em"
              opacity={zoneP}
            >
              OVEROPTIMIZATION
            </text>
            <text
              x={zoneX + 14}
              y={PLOT.top + 56}
              fill="rgba(251, 113, 133, 0.82)"
              fontFamily={TOKENS.fonts.mono}
              fontSize={13}
              fontWeight={700}
              opacity={zoneP}
            >
              reward ↑ · quality ↓
            </text>
          </>
        ) : null}

        {/* curves */}
        <path
          d={REWARD_PATH}
          fill="none"
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - rewardDraw}
          opacity={rewardDraw > 0 ? 1 : 0}
        />
        <path
          d={QUALITY_PATH}
          fill="none"
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - qualityDraw}
          opacity={qualityDraw > 0 ? 1 : 0}
        />
        {qualityDraw > 0.72 ? (
          <circle
            cx={PLOT.left + (PLOT.right - PLOT.left) * 0.58}
            cy={185}
            r={7 + Math.sin(frame / 12) * 1.5}
            fill={TOKENS.colors.accentEmerald}
            stroke={TOKENS.colors.background}
            strokeWidth={2.5}
            opacity={Math.min(1, (qualityDraw - 0.72) / 0.1)}
          />
        ) : null}

        {/* ambient optimization scanner riding the reward curve during the hold */}
        {frame > gapCue + 62 ? (
          (() => {
            const scanT = 0.2 + 0.8 * (((frame - (gapCue + 62)) % 160) / 160);
            const sx = PLOT.left + (PLOT.right - PLOT.left) * scanT;
            const sy = rewardY(scanT);
            const ring = ((frame - (gapCue + 62)) % 40) / 40;
            return (
              <g>
                <circle cx={sx} cy={sy} r={14} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={2} opacity={(1 - ring) * 0.6} />
                <circle cx={sx} cy={sy} r={8} fill={TOKENS.colors.accentWarm} stroke={TOKENS.colors.background} strokeWidth={2.5} />
              </g>
            );
          })()
        ) : null}

        {/* gap bracket */}
        {gapDraw > 0.01 ? (
          <g opacity={Math.min(1, gapDraw * 1.5) * (0.78 + 0.22 * Math.sin(frame / 11))}>
            <line
              x1={bracketX}
              y1={rewardGapY}
              x2={bracketX}
              y2={interpolate(gapDraw, [0, 1], [rewardGapY, qualityGapY])}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <line x1={bracketX - 9} y1={rewardGapY} x2={bracketX + 9} y2={rewardGapY} stroke={TOKENS.colors.accentRose} strokeWidth={3} strokeLinecap="round" />
            <line
              x1={bracketX - 9}
              y1={interpolate(gapDraw, [0, 1], [rewardGapY, qualityGapY])}
              x2={bracketX + 9}
              y2={interpolate(gapDraw, [0, 1], [rewardGapY, qualityGapY])}
              stroke={TOKENS.colors.accentRose}
              strokeWidth={3}
              strokeLinecap="round"
            />
            <text
              x={bracketX + 14}
              y={(rewardGapY + qualityGapY) / 2 + 5}
              fill={TOKENS.colors.accentRose}
              fontFamily={TOKENS.fonts.mono}
              fontSize={15}
              fontWeight={800}
              letterSpacing="0.08em"
            >
              GAP
            </text>
          </g>
        ) : null}
      </svg>
    </div>
  );
};

const TargetBullseye: React.FC<{
  appearP: number;
  frame: number;
  targetCue: number;
}> = ({ appearP, frame, targetCue }) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  const arrowDraw = progressBetween(frame, targetCue + 2, targetCue + 20);
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 484,
        width: 660,
        height: 360,
        opacity: Math.min(1, p),
        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px) scale(${interpolate(p, [0, 1], [0.94, 1])})`,
        transformOrigin: "center top",
      }}
    >
      <svg width={660} height={340} viewBox="0 0 660 340" style={{ overflow: "visible" }}>
        <circle cx={180} cy={112} r={96} fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth={3} />
        <circle cx={180} cy={112} r={68} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={4} />
        <circle cx={180} cy={112} r={38} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={4} />
        <circle cx={180} cy={112} r={11} fill={TOKENS.colors.accentWarm} />
        <text
          x={180}
          y={244}
          textAnchor="middle"
          fill={TOKENS.colors.accentWarm}
          fontFamily={TOKENS.fonts.mono}
          fontSize={15}
          fontWeight={800}
          letterSpacing="0.1em"
        >
          REAL HUMAN JUDGMENT
        </text>

        {/* Proxy arrow landing off-center */}
        <line
          x1={540}
          y1={26}
          x2={interpolate(arrowDraw, [0, 1], [540, 224])}
          y2={interpolate(arrowDraw, [0, 1], [26, 92])}
          stroke={TOKENS.colors.accentRose}
          strokeWidth={5}
          strokeLinecap="round"
          opacity={arrowDraw > 0 ? 1 : 0}
        />
        {arrowDraw > 0.86 ? (
          <polygon points="236,98 213,76 216,98 205,111" fill={TOKENS.colors.accentRose} />
        ) : null}
        <text
          x={552}
          y={28}
          textAnchor="end"
          fill={TOKENS.colors.accentRose}
          fontFamily={TOKENS.fonts.mono}
          fontSize={16}
          fontWeight={800}
          letterSpacing="0.08em"
          opacity={Math.min(1, arrowDraw * 2)}
        >
          PROXY
        </text>

        <text
          x={330}
          y={292}
          textAnchor="middle"
          fill={TOKENS.colors.accentRose}
          fontFamily={TOKENS.fonts.mono}
          fontSize={28}
          fontWeight={800}
          letterSpacing="0.06em"
        >
          PROXY ≠ TARGET
        </text>
        <text
          x={330}
          y={330}
          textAnchor="middle"
          fill={TOKENS.colors.accentWarm}
          fontFamily={TOKENS.fonts.handwritten}
          fontSize={29}
          fontWeight={700}
        >
          measure against real judgment · stop before the target moves
        </text>
      </svg>
    </div>
  );
};

const P7Beat: React.FC<{
  frame: number;
  fps: number;
  classCue: number;
  gapCue: number;
  targetCue: number;
}> = ({ frame, fps, classCue, gapCue, targetCue }) => {
  const rlhfExit = progressBetween(frame, classCue, classCue + 10);
  const dpoExit = progressBetween(frame, gapCue, gapCue + 10);
  const eqP = springAt(frame, fps, classCue + 8, { damping: 16, stiffness: 150 });
  const chartP = springAt(frame, fps, gapCue + 6, { damping: 16, stiffness: 150 });
  const targetP = springAt(frame, fps, targetCue, { damping: 15, stiffness: 150 });

  return (
    <>
      {rlhfExit < 0.999 ? <RlhfPanel exitP={rlhfExit} /> : null}
      <DpoPanel exitP={dpoExit} frame={frame} fps={fps} classCue={classCue} />
      <DpoEquation appearP={eqP} frame={frame} fps={fps} classCue={classCue} />
      {chartP > 0.01 ? <OveroptChart appearP={chartP} frame={frame} gapCue={gapCue} /> : null}
      <TargetBullseye appearP={targetP} frame={frame} targetCue={targetCue} />
    </>
  );
};

/* ============================ Chapter 04 ============================ */

export const PreferencesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [preferenceClip, dpoClip] = clips;

  const beat1 = clipRange(preferenceClip, chapter.startFrame, 0, chapter.durationInFrames);
  const rankCue = cueFrame(
    preferenceClip,
    "rankings",
    Math.round(beat1.duration * 0.44),
    chapter.startFrame
  );
  const pipelineCue = cueFrame(
    preferenceClip,
    "pipeline",
    Math.round(beat1.duration * 0.74),
    chapter.startFrame
  );
  const proxyCue = cueFrame(
    preferenceClip,
    "parts",
    Math.round(beat1.duration * 0.9),
    chapter.startFrame
  );
  const beat1Window = sceneWindow(frame, beat1.start, beat1.end, { fadeInFrames: 0 });

  /* ---------- Beat 2: DPO, overoptimization, proxy vs. target ---------- */
  const beat2 = clipRange(dpoClip, chapter.startFrame, 0, chapter.durationInFrames);
  const classCue = cueFrame(
    dpoClip,
    "classification",
    Math.round(beat2.duration * 0.17),
    chapter.startFrame
  );
  const gapCue = cueFrame(
    dpoClip,
    "gap",
    Math.round(beat2.duration * 0.52),
    chapter.startFrame
  );
  const targetCue = cueFrame(
    dpoClip,
    "human",
    Math.round(beat2.duration * 0.88),
    chapter.startFrame
  );
  const beat2Window = sceneWindow(frame, beat2.start, beat2.end, {
    keepAtEnd: true,
    fadeInFrames: 0,
  });

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      <Sfx name="mouse-click" from={rankCue} volume={0.22} />
      <Sfx name="data-blip" from={rankCue + 4} volume={0.18} />
      <Sfx name="magnetic-snap" from={pipelineCue} volume={0.2} />
      <Sfx name="thud-low" from={proxyCue} volume={0.2} />
      <Sfx name="swish" from={classCue} volume={0.2} />
      <Sfx name="glitch-short" from={gapCue} volume={0.16} />
      <Sfx name="error-buzz" from={targetCue} volume={0.13} durationInFrames={24} />

      <SceneBeat window={beat1Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <P6Beat
            frame={frame}
            fps={fps}
            rankCue={rankCue}
            pipelineCue={pipelineCue}
            proxyCue={proxyCue}
          />
        </div>
      </SceneBeat>

      <SceneBeat window={beat2Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <P7Beat
            frame={frame}
            fps={fps}
            classCue={classCue}
            gapCue={gapCue}
            targetCue={targetCue}
          />
        </div>
      </SceneBeat>
    </Stage>
  );
};
