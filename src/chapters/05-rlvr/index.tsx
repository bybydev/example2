import React from "react";
import { Bug, Check, KeyRound } from "lucide-react";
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

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/* ============================ Beat 1: Verifiers change the game ============================ */

const TastePanel: React.FC<{ tasteP: number; frame: number }> = ({ tasteP, frame }) => {
  const p = Math.max(0, Math.min(1, tasteP));
  const needleAngle = interpolate(p, [0, 1], [-8, 34]) + Math.sin(frame / 24) * 1.6;
  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 112,
        width: 420,
        height: 600,
        borderRadius: 28,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TONE_STYLES.amber.border}`,
        boxShadow: "0 18px 42px rgba(0,0,0,0.32)",
        transform: `translateX(${interpolate(p, [0, 1], [0, -14])}px) scale(${interpolate(p, [0, 1], [1, 0.95])})`,
        transformOrigin: "left center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 26,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        PREFERENCE TRAINING
      </div>
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 50,
          fontFamily: TOKENS.fonts.display,
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: TOKENS.colors.textPrimary,
        }}
      >
        Goal: taste
      </div>
      <svg
        width={368}
        height={250}
        viewBox="0 0 368 250"
        style={{ position: "absolute", left: 26, top: 122, overflow: "visible" }}
      >
        <path
          d="M 28 206 A 156 156 0 0 1 340 206"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={18}
          strokeLinecap="round"
        />
        <path
          d="M 28 206 A 156 156 0 0 1 340 206"
          fill="none"
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={7}
          strokeLinecap="round"
          strokeDasharray="4 16"
          opacity={0.7}
        />
        {[-60, -30, 0, 30, 60].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          return (
            <line
              key={deg}
              x1={184 + Math.cos(rad) * 128}
              y1={206 + Math.sin(rad) * 128}
              x2={184 + Math.cos(rad) * 108}
              y2={206 + Math.sin(rad) * 108}
              stroke={TOKENS.colors.textMuted}
              strokeWidth={3}
              strokeLinecap="round"
            />
          );
        })}
        <g transform={`rotate(${needleAngle} 184 206)`}>
          <line
            x1={184}
            y1={206}
            x2={184}
            y2={78}
            stroke={TOKENS.colors.textPrimary}
            strokeWidth={5}
            strokeLinecap="round"
          />
          <polygon points="184,64 174,88 194,88" fill={TOKENS.colors.accentWarm} />
        </g>
        <circle cx={184} cy={206} r={16} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.accentWarm} strokeWidth={3} />
        <circle cx={184} cy={206} r={5} fill={TOKENS.colors.accentWarm} />
        <text
          x={36}
          y={238}
          fill={TOKENS.colors.textMuted}
          fontFamily={TOKENS.fonts.mono}
          fontSize={13}
          fontWeight={700}
        >
          NO SINGLE RIGHT ANSWER
        </text>
        <text
          x={332}
          y={238}
          textAnchor="end"
          fill={TOKENS.colors.accentWarm}
          fontFamily={TOKENS.fonts.mono}
          fontSize={13}
          fontWeight={800}
        >
          HUMAN SCORES
        </text>
      </svg>
      <div
        style={{
          position: "absolute",
          left: 26,
          right: 26,
          top: 420,
          display: "flex",
          flexDirection: "column",
          gap: 14,
        }}
      >
        <div
          style={{
            padding: "16px 18px",
            borderRadius: 18,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            fontFamily: TOKENS.fonts.sans,
            fontSize: 18,
            lineHeight: 1.35,
            color: TOKENS.colors.textPrimary,
          }}
        >
          Ask people which answer is better. Their rankings become the reward signal.
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: TOKENS.colors.textSecondary,
          }}
        >
          <span style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: TOKENS.colors.accentWarm }} />
          A/B choices · slow · subjective
        </div>
      </div>
    </div>
  );
};

const VerifierCard: React.FC<{
  glyph: string;
  title: string;
  subtitle: string;
  problem: string;
  result: string;
  resultSub: string;
  verifyLabel: string;
  cueP: number;
  cue: number;
  frame: number;
  fps: number;
}> = ({ glyph, title, subtitle, problem, result, resultSub, verifyLabel, cueP, cue, frame, fps }) => {
  const p = Math.max(0, Math.min(1, cueP));
  const done = p > 0.01;
  const cardP = springAt(frame, fps, cue, { damping: 15, stiffness: 160 });
  return (
    <div
      style={{
        position: "relative",
        width: 336,
        height: 372,
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${done ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
        boxShadow: done
          ? `0 16px 36px rgba(0,0,0,0.32), 0 0 ${30 * p}px ${TOKENS.colors.accentEmeraldGlow}`
          : "0 16px 36px rgba(0,0,0,0.28)",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 22,
          top: 20,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span
          style={{
            width: 44,
            height: 44,
            borderRadius: 14,
            backgroundColor: done ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.06)",
            border: `1.5px solid ${done ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 19,
            fontWeight: 800,
            color: done ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary,
          }}
        >
          {glyph}
        </span>
        <div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TOKENS.colors.textMuted,
            }}
          >
            VERIFIER
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 26,
              fontWeight: 700,
              lineHeight: 1.1,
              color: TOKENS.colors.textPrimary,
            }}
          >
            {title}
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 20,
          top: 24,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 14,
          color: TOKENS.colors.textSecondary,
        }}
      >
        {subtitle}
      </div>

      <div
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          top: 98,
          height: 1,
          backgroundColor: TOKENS.colors.border,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          top: 118,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 21,
          fontWeight: 700,
          lineHeight: 1.4,
          color: TOKENS.colors.textPrimary,
          whiteSpace: "pre-wrap",
        }}
      >
        {problem}
      </div>

      {cardP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 22,
            right: 22,
            top: 196,
            padding: "14px 16px",
            borderRadius: 16,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            opacity: Math.max(0, Math.min(1, cardP)),
            transform: `translateY(${interpolate(cardP, [0, 1], [12, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              fontWeight: 800,
              color: TOKENS.colors.accentEmerald,
              lineHeight: 1.3,
            }}
          >
            {result}
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            {resultSub}
          </div>
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 22,
          right: 22,
          bottom: 22,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            width: 54,
            height: 54,
            borderRadius: 16,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: done ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.03)",
            border: `2px ${done ? "solid" : "dashed"} ${done ? TONE_STYLES.emerald.border : TOKENS.colors.borderStrong}`,
            transform: `scale(${interpolate(Math.min(1.1, cardP), [0, 1], [0.82, 1])})`,
            opacity: done ? Math.max(0.55, p) : 1,
          }}
        >
          {done ? (
            <Check size={28} color={TOKENS.colors.accentEmerald} strokeWidth={3.2} />
          ) : (
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.textMuted }}>
              ?
            </span>
          )}
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: done ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
          }}
        >
          {done ? verifyLabel : "CHECK SLOT"}
        </span>
      </div>
    </div>
  );
};

const ATTEMPT_STRATEGIES = [
  { label: "strategy A", score: 1 },
  { label: "strategy B", score: 0 },
  { label: "strategy C", score: 0 },
  { label: "strategy D", score: 1 },
  { label: "strategy E", score: 0 },
  { label: "strategy F", score: 1 },
];

const AttemptFan: React.FC<{
  frame: number;
  fps: number;
  attemptsCue: number;
  appearP: number;
}> = ({ frame, fps, attemptsCue, appearP }) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  const promptSpring = springAt(frame, fps, attemptsCue, { damping: 15, stiffness: 160 });
  const bracketDraw = progressBetween(frame, attemptsCue + 34, attemptsCue + 58);
  const policyP = springAt(frame, fps, attemptsCue + 42, { damping: 15, stiffness: 150 });
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 600,
          top: 504,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentEmerald,
          opacity: p,
        }}
      >
        MANY ATTEMPTS · AUTO-SCORED
      </div>

      <div
        style={{
          position: "absolute",
          left: 600,
          top: 630,
          width: 220,
          height: 86,
          borderRadius: 20,
          backgroundColor: TONE_STYLES.cyan.bg,
          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          opacity: Math.min(1, Math.max(0, promptSpring)),
          transform: `translateY(${interpolate(promptSpring, [0, 1], [14, 0])}px)`,
        }}
      >
        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 800, letterSpacing: "0.14em", color: TOKENS.colors.textMuted }}>
          SAME PROMPT
        </span>
        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 700, color: TOKENS.colors.accent }}>
          policy samples
        </span>
      </div>

      <svg
        width={1760}
        height={972}
        viewBox="0 0 1760 972"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        {ATTEMPT_STRATEGIES.map((_, i) => {
          const rowY = 569 + i * 52;
          const draw = progressBetween(frame, attemptsCue + 4 + i * 2, attemptsCue + 16 + i * 2);
          const beadT = frame > attemptsCue + 24 ? ((frame - attemptsCue - 24 + i * 9) % 54) / 54 : -1;
          return (
            <React.Fragment key={`fan-${i}`}>
              <line
                x1={820}
                y1={673}
                x2={interpolate(draw, [0, 1], [820, 926])}
                y2={interpolate(draw, [0, 1], [673, rowY])}
                stroke="rgba(56, 189, 248, 0.5)"
                strokeWidth={2.5}
                strokeLinecap="round"
                opacity={draw > 0 ? 1 : 0}
              />
              {draw > 0.95 && beadT >= 0 ? (
                <circle
                  cx={interpolate(beadT, [0, 1], [820, 926])}
                  cy={interpolate(beadT, [0, 1], [673, rowY])}
                  r={4}
                  fill={TOKENS.colors.accent}
                  opacity={Math.sin(beadT * Math.PI)}
                />
              ) : null}
            </React.Fragment>
          );
        })}

        {/* score bracket into policy update */}
        {bracketDraw > 0.01 ? (
          <g opacity={Math.min(1, bracketDraw * 2)}>
            {ATTEMPT_STRATEGIES.map((_, i) => {
              const rowY = 569 + i * 52;
              return (
                <line
                  key={`tick-${i}`}
                  x1={1348}
                  y1={rowY}
                  x2={1384}
                  y2={rowY}
                  stroke={TOKENS.colors.accentEmerald}
                  strokeWidth={2.5}
                  strokeLinecap="round"
                />
              );
            })}
            <line
              x1={1384}
              y1={569}
              x2={1384}
              y2={interpolate(bracketDraw, [0.35, 1], [569, 829], clamp)}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={2.5}
              strokeLinecap="round"
            />
            <line
              x1={1384}
              y1={673}
              x2={interpolate(bracketDraw, [0.55, 1], [1384, 1412], clamp)}
              y2={673}
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3}
              strokeLinecap="round"
            />
            {bracketDraw > 0.9 ? (
              <polygon points="1420,673 1404,664 1404,682" fill={TOKENS.colors.accentEmerald} />
            ) : null}
          </g>
        ) : null}
      </svg>

      {ATTEMPT_STRATEGIES.map((item, i) => {
        const rowY = 548 + i * 52;
        const chipP = springAt(frame, fps, attemptsCue + 4 + i * 2, { damping: 15, stiffness: 170 });
        const scoreP = springAt(frame, fps, attemptsCue + 16 + i * 3, { damping: 13, stiffness: 180 });
        if (chipP <= 0.01) {
          return null;
        }
        const good = item.score === 1;
        const wavePhase = frame < attemptsCue + 58 ? -8 : ((frame - attemptsCue - 58) / 30) % 6;
        const rowLit = frame < attemptsCue + 58 ? 0 : Math.max(0, 1 - Math.abs(wavePhase - i));
        const scoreLit = 1 + Math.sin(frame / 14 + i * 1.1) * 0.04;
        return (
          <React.Fragment key={item.label}>
            <div
              style={{
                position: "absolute",
                left: 930,
                top: rowY,
                width: 340,
                height: 42,
                borderRadius: 12,
                backgroundColor: rowLit > 0.05 ? TONE_STYLES.cyan.bg : TOKENS.colors.surface,
                border: `1.5px solid ${rowLit > 0.05 ? TOKENS.colors.accent : TOKENS.colors.border}`,
                boxShadow: rowLit > 0.05 ? `0 0 ${22 * rowLit}px ${TOKENS.colors.accentGlow}` : "none",
                display: "flex",
                alignItems: "center",
                padding: "0 16px",
                boxSizing: "border-box",
                opacity: Math.min(1, chipP),
                transform: `translateX(${interpolate(chipP, [0, 1], [-18, 0])}px) scale(${1 + 0.025 * rowLit})`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                {item.label}
              </span>
            </div>
            {scoreP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 1288,
                  top: rowY + 2,
                  width: 56,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: good ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                  border: `1.5px solid ${good ? TONE_STYLES.emerald.border : TONE_STYLES.rose.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 800,
                  color: good ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose,
                  opacity: Math.min(1, scoreP),
                  transform: `scale(${interpolate(scoreP, [0, 1], [1.35, 1]) * scoreLit})`,
                  boxShadow: rowLit > 0.05 ? `0 0 ${18 * rowLit}px ${good ? TOKENS.colors.accentEmeraldGlow : TOKENS.colors.accentRoseGlow}` : "none",
                }}
              >
                {item.score}
              </div>
            ) : null}
          </React.Fragment>
        );
      })}

      {policyP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 1420,
            top: 628,
            width: 250,
            height: 90,
            borderRadius: 20,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 3,
            opacity: Math.min(1, policyP),
            transform: `translateX(${interpolate(policyP, [0, 1], [14, 0])}px) scale(${1 + 0.015 * Math.sin(frame / 18)})`,
            boxShadow: `0 0 ${28 + 10 * Math.sin(frame / 18)}px ${TOKENS.colors.accentEmeraldGlow}`,
          }}
        >
          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 800, letterSpacing: "0.12em", color: TOKENS.colors.textMuted }}>
            LEARN FROM SCORES
          </span>
          <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
            policy update
          </span>
        </div>
      ) : null}
    </>
  );
};

const P8Beat: React.FC<{
  frame: number;
  fps: number;
  tasteCue: number;
  mathCue: number;
  codeCue: number;
  proofCue: number;
  programCue: number;
  successCue: number;
  attemptsCue: number;
}> = ({ frame, fps, tasteCue, mathCue, codeCue, proofCue, programCue, successCue, attemptsCue }) => {
  const tasteP = springAt(frame, fps, tasteCue, { damping: 16, stiffness: 150 });
  const mathP = springAt(frame, fps, mathCue, { damping: 15, stiffness: 160 });
  const codeP = springAt(frame, fps, codeCue, { damping: 15, stiffness: 160 });
  const proofP = springAt(frame, fps, proofCue, { damping: 15, stiffness: 160 });
  const attemptsP = springAt(frame, fps, attemptsCue, { damping: 15, stiffness: 150 });
  const programP = springAt(frame, fps, programCue, { damping: 15, stiffness: 165 });
  const successP = springAt(frame, fps, successCue, { damping: 14, stiffness: 175 });
  const tasteUnit = Math.max(0, Math.min(1, tasteP));
  const scanT = frame > proofCue + 30 ? ((frame - proofCue - 30) % 120) / 120 : -1;

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 72,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        PREFERENCE · GOAL = TASTE
      </div>

      {/* Program verifier strip — appears on "program", success rule on "success" */}
      {programP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 1040,
            top: 62,
            width: 640,
            height: 44,
            borderRadius: 14,
            backgroundColor: "rgba(15, 23, 42, 0.72)",
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "0 18px",
            boxSizing: "border-box",
            opacity: Math.min(1, programP),
            transform: `translateY(${interpolate(Math.max(0, Math.min(1, programP)), [0, 1], [10, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: TOKENS.colors.textMuted,
            }}
          >
            PROGRAM
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 700,
              color: TOKENS.colors.accent,
              whiteSpace: "nowrap",
            }}
          >
            score(answer) → verify(answer)
          </span>
          <span
            style={{
              width: 2,
              height: 18,
              backgroundColor: TOKENS.colors.accent,
              opacity: Math.floor(frame / 10) % 2 === 0 ? 1 : 0.2,
            }}
          />
          {successP > 0.01 ? (
            <span
              style={{
                marginLeft: "auto",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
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
                opacity: Math.min(1, successP),
                transform: `scale(${interpolate(Math.max(0, Math.min(1, successP)), [0, 1], [0.82, 1])})`,
              }}
            >
              ✓ SUCCESS / FAILURE → REWARD
            </span>
          ) : null}
        </div>
      ) : null}

      {tasteP > 0.01 ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 536,
              top: 56,
              width: 46,
              height: 46,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 800,
              color: TOKENS.colors.textSecondary,
              opacity: Math.min(1, tasteP),
              transform: `scale(${interpolate(tasteP, [0, 1], [0.7, 1])})`,
            }}
          >
            vs
          </div>
          <div
            style={{
              position: "absolute",
              left: 600,
              top: 64,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: TOKENS.colors.accentEmerald,
              opacity: Math.min(1, tasteP),
              transform: `translateX(${interpolate(tasteP, [0, 1], [-12, 0])}px)`,
            }}
          >
            VERIFIABLE REWARDS · GOAL = TRUTH
          </div>
        </>
      ) : null}

      <TastePanel tasteP={tasteP} frame={frame} />

      <div
        style={{
          position: "absolute",
          left: 600,
          top: 112,
          width: 1080,
          display: "flex",
          gap: 36,
          transformOrigin: "left top",
          transform: `translateX(${interpolate(tasteUnit, [0, 1], [18, 0])}px) scale(${interpolate(tasteUnit, [0, 1], [0.95, 1])})`,
        }}
      >
        <VerifierCard
          glyph="∑"
          title="MATH"
          subtitle="right answer?"
          problem={"2x + 3 = 11"}
          result={"2x = 8  →  x = 4"}
          resultSub="one exact numeric value"
          verifyLabel="CHECKED"
          cueP={mathP}
          cue={mathCue}
          frame={frame}
          fps={fps}
        />
        <VerifierCard
          glyph="{ }"
          title="CODE"
          subtitle="tests pass?"
          problem={"assert add(2, 2) == 4"}
          result={"2 passed · 0 failed"}
          resultSub="run it against the test suite"
          verifyLabel="TESTS PASS"
          cueP={codeP}
          cue={codeCue}
          frame={frame}
          fps={fps}
        />
        <VerifierCard
          glyph="∀"
          title="PROOF"
          subtitle="checkable steps?"
          problem={"n = 2k  ⇒  n² = 4k²"}
          result={"4 · k²  →  even ✓"}
          resultSub="every step can be verified"
          verifyLabel="VERIFIED"
          cueP={proofP}
          cue={proofCue}
          frame={frame}
          fps={fps}
        />
      </div>

      {scanT >= 0 ? (
        <div
          style={{
            position: "absolute",
            left: 600 + scanT * 1080 - 44,
            top: 116,
            width: 88,
            height: 364,
            borderRadius: 22,
            background:
              "linear-gradient(90deg, rgba(52,211,153,0) 0%, rgba(52,211,153,0.14) 50%, rgba(52,211,153,0) 100%)",
            pointerEvents: "none",
          }}
        />
      ) : null}

      <AttemptFan frame={frame} fps={fps} attemptsCue={attemptsCue} appearP={attemptsP} />
    </>
  );
};

/* ============================ Beat 2: GRPO & R1-Zero ============================ */

const GROUP = [
  { ans: "x = 4", score: 1 },
  { ans: "x = 5", score: 0 },
  { ans: "x = 4", score: 1 },
  { ans: "x = 7", score: 0 },
  { ans: "x = 2", score: 0 },
  { ans: "x = 4", score: 1 },
  { ans: "x = 9", score: 0 },
  { ans: "x = 6", score: 0 },
];

const TRACE_LINES = [
  "2x + 3 = 11",
  "subtract 3 from both sides",
  "2x = 8",
  "wait — check step 2",
  "divide by 2",
  "x = 4 ✓",
];

const TRACE_NODES: Array<{ label: string; tone: SemanticTone }> = [
  { label: "wait", tone: "amber" },
  { label: "check", tone: "cyan" },
  { label: "retry", tone: "amber" },
];

const GroupPanel: React.FC<{
  frame: number;
  fps: number;
  sampleCue: number;
  scoreCue: number;
  baselineCue: number;
  compressP: number;
  rewardedP: number;
}> = ({ frame, fps, sampleCue, scoreCue, baselineCue, compressP, rewardedP }) => {
  const c = Math.max(0, Math.min(1, compressP));
  const baseLine = progressBetween(frame, baselineCue - 22, baselineCue + 2);
  const advFormulaP = springAt(frame, fps, baselineCue + 18, { damping: 15, stiffness: 170 });
  const mean = 3 / 8;
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 64,
        width: 780,
        height: 850,
        transformOrigin: "left top",
        transform: `scale(${interpolate(c, [0, 1], [1, 0.78])})`,
      }}
    >
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accent,
        }}
      >
        GRPO · GROUP RELATIVE
      </div>

      <div
        style={{
          marginTop: 18,
          width: 700,
          height: 70,
          borderRadius: 18,
          backgroundColor: TOKENS.colors.surface,
          border: `1.5px solid ${TOKENS.colors.border}`,
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "0 24px",
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.accent,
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
          Solve 2x + 3 = 11
        </span>
      </div>

      <div
        style={{
          marginTop: 12,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "0.12em",
          color: TOKENS.colors.textMuted,
        }}
      >
        SAMPLE A GROUP OF 8 ANSWERS · SCORE EACH
      </div>

      <div
        style={{
          marginTop: 18,
          display: "flex",
          flexWrap: "wrap",
          gap: 14,
          width: 716,
        }}
      >
        {GROUP.map((item, i) => {
          const chipP = springAt(frame, fps, sampleCue - 18 + i * 5, { damping: 15, stiffness: 160 });
          const scoreP = springAt(frame, fps, scoreCue + i * 3, { damping: 14, stiffness: 175 });
          const advP = springAt(frame, fps, baselineCue + 4 + i * 2, { damping: 15, stiffness: 165 });
          const good = item.score === 1;
          const adv = item.score - mean;
          const groupWave = frame < baselineCue + 48 ? -8 : ((frame - baselineCue - 48) / 26) % 8;
          const chipLit = frame < baselineCue + 48 ? 0 : Math.max(0, 1 - Math.abs(groupWave - i) * 0.9);
          return (
            <div
              key={`${item.ans}-${i}`}
              style={{
                position: "relative",
                width: 164,
                height: 108,
                borderRadius: 18,
                backgroundColor: chipLit > 0.05 ? (good ? TONE_STYLES.emerald.bg : "rgba(56, 189, 248, 0.12)") : TOKENS.colors.surface,
                border: `1.5px solid ${
                  chipLit > 0.05
                    ? good
                      ? TOKENS.colors.accentEmerald
                      : TOKENS.colors.accent
                    : scoreP > 0.4
                      ? good
                        ? TONE_STYLES.emerald.border
                        : TOKENS.colors.border
                      : TOKENS.colors.border
                }`,
                boxShadow: chipLit > 0.05 ? `0 0 ${22 * chipLit}px ${good ? TOKENS.colors.accentEmeraldGlow : TOKENS.colors.accentGlow}` : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: Math.min(1, chipP),
                transform: `translateY(${interpolate(chipP, [0, 1], [14, 0])}px) scale(${1 + 0.03 * chipLit})`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                {item.ans}
              </span>
              {scoreP > 0.01 ? (
                <span
                  style={{
                    position: "absolute",
                    right: -8,
                    top: -10,
                    minWidth: 34,
                    height: 34,
                    padding: "0 7px",
                    borderRadius: 10,
                    backgroundColor: good ? TONE_STYLES.emerald.bg : TONE_STYLES.rose.bg,
                    border: `1.5px solid ${good ? TONE_STYLES.emerald.border : TONE_STYLES.rose.border}`,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    color: good ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose,
                    opacity: Math.min(1, scoreP),
                    transform: `scale(${interpolate(scoreP, [0, 1], [1.3, 1])})`,
                    boxSizing: "border-box",
                  }}
                >
                  {item.score}
                </span>
              ) : null}
              {advP > 0.01 ? (
                <span
                  style={{
                    position: "absolute",
                    bottom: -13,
                    left: "50%",
                    padding: "2px 9px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.surfaceElevated,
                    border: `1px solid ${good ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    color: good ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose,
                    whiteSpace: "nowrap",
                    opacity: Math.min(1, advP),
                    transform: `translateX(-50%) translateY(${interpolate(advP, [0, 1], [8, 0])}px)`,
                  }}
                >
                  {adv > 0 ? "+" : ""}
                  {adv.toFixed(2)}
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      <div style={{ position: "relative", marginTop: 34, width: 716, height: 44 }}>
        {baseLine > 0.01 ? (
          <>
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 20,
                height: 0,
                width: `${baseLine * 100}%`,
                borderTop: `2.5px dashed ${TOKENS.colors.accent}`,
              }}
            />
            <div
              style={{
                position: "absolute",
                right: 0,
                top: 0,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: TOKENS.colors.accent,
                opacity: Math.min(1, baseLine * 2),
              }}
            >
              GROUP BASELINE = 0.375
            </div>
          </>
        ) : null}
      </div>

      <div
        style={{
          marginTop: 14,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          padding: "14px 22px",
          borderRadius: 18,
          backgroundColor: TONE_STYLES.cyan.bg,
          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 20,
          fontWeight: 800,
          color: TOKENS.colors.accent,
          opacity: Math.min(1, Math.max(0, advFormulaP)),
          transform: `translateY(${interpolate(Math.max(0, Math.min(1, advFormulaP)), [0, 1], [10, 0])}px)`,
        }}
      >
        advantage = score − group baseline
      </div>

      {rewardedP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 742,
            top: 706,
            padding: "10px 18px",
            borderRadius: 16,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: TOKENS.colors.accentEmerald,
            whiteSpace: "nowrap",
            opacity: Math.min(1, rewardedP),
            transform: `translateX(${interpolate(rewardedP, [0, 1], [-14, 0])}px)`,
          }}
        >
          POLICY UPDATE ↑
        </div>
      ) : null}
    </div>
  );
};

const ValueNetworkPanel: React.FC<{ frame: number; baselineCue: number; exitP: number }> = ({
  frame,
  baselineCue,
  exitP,
}) => {
  const e = Math.max(0, Math.min(1, exitP));
  const strike = progressBetween(frame, baselineCue + 12, baselineCue + 30);
  return (
    <div
      style={{
        position: "absolute",
        left: 960,
        top: 210,
        width: 440,
        height: 196,
        borderRadius: 24,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
        opacity: 1 - e,
        transform: `translateY(${-14 * e}px) scale(${1 - 0.04 * e})`,
        boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 24,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.textSecondary,
        }}
      >
        VALUE NETWORK
      </div>
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 54,
          fontFamily: TOKENS.fonts.display,
          fontSize: 34,
          fontWeight: 700,
          color: TOKENS.colors.textPrimary,
        }}
      >
        V(s) · a critic
      </div>
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 112,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 17,
          color: TOKENS.colors.textSecondary,
        }}
      >
        extra model · extra memory · extra compute
      </div>
      {strike > 0.01 ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 14,
              top: 96,
              width: `${strike * 92}%`,
              height: 5,
              borderRadius: 99,
              backgroundColor: TOKENS.colors.accentRose,
            }}
          />
          <span
            style={{
              position: "absolute",
              right: 18,
              top: -16,
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `1.5px solid ${TONE_STYLES.rose.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.accentRose,
              opacity: Math.min(1, strike * 2),
            }}
          >
            REMOVED
          </span>
        </>
      ) : null}
    </div>
  );
};

const R1ZeroPanel: React.FC<{
  frame: number;
  traceCue: number;
  selfCue: number;
  backCue: number;
  rewardedCue: number;
  appearP: number;
}> = ({ frame, traceCue, selfCue, backCue, rewardedCue, appearP }) => {
  const p = Math.max(0, Math.min(1, appearP));
  if (p <= 0.01) {
    return null;
  }
  const gateOpen = progressBetween(frame, rewardedCue + 2, rewardedCue + 20);
  const loopDraw = progressBetween(frame, backCue + 34, backCue + 62);
  const nodesLabelP = progressBetween(frame, selfCue, selfCue + 12);
  const pulse = (frame % 44) / 44;
  return (
    <div
      style={{
        position: "absolute",
        left: 890,
        top: 66,
        width: 770,
        height: 850,
        borderRadius: 28,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TONE_STYLES.amber.border}`,
        boxShadow: `0 18px 42px rgba(0,0,0,0.32), 0 0 ${34 * p}px ${TOKENS.colors.accentWarmGlow}`,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [22, 0])}px) scale(${interpolate(p, [0, 1], [0.96, 1])})`,
        transformOrigin: "center center",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 24,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        DEEPSEEK · 2025
      </div>
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 48,
          fontFamily: TOKENS.fonts.display,
          fontSize: 38,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: TOKENS.colors.textPrimary,
        }}
      >
        R1-Zero · pure RL
      </div>
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 98,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 16,
          color: TOKENS.colors.textSecondary,
        }}
      >
        no supervised reasoning data · only final-answer rewards
      </div>

      {/* Thought trace window */}
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 140,
          width: 710,
          height: 356,
          borderRadius: 20,
          backgroundColor: "rgba(15, 23, 42, 0.72)",
          border: `1px solid ${TOKENS.colors.border}`,
          padding: "20px 24px",
          boxSizing: "border-box",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: TOKENS.colors.textMuted,
          }}
        >
          THOUGHT TRACE · SELF-GENERATED
        </div>
        {TRACE_LINES.map((line, i) => {
          const lineP = progressBetween(frame, traceCue + i * 8, traceCue + 18 + i * 8);
          const isCheckLine = i === 3;
          return (
            <div
              key={line}
              style={{
                marginTop: i === 0 ? 18 : 11,
                display: "flex",
                alignItems: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                fontWeight: 700,
                color: isCheckLine ? TOKENS.colors.accentWarm : TOKENS.colors.textPrimary,
                opacity: Math.min(1, Math.max(0, lineP)),
                transform: `translateX(${interpolate(Math.max(0, Math.min(1, lineP)), [0, 1], [-18, 0])}px)`,
              }}
            >
              <span style={{ color: TOKENS.colors.textMuted, fontSize: 16, width: 26 }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              {line}
            </div>
          );
        })}
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: 3,
            backgroundColor: "rgba(56, 189, 248, 0.25)",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: `${pulse * 100}%`,
            bottom: -1,
            width: 120,
            height: 5,
            marginLeft: -60,
            borderRadius: 99,
            backgroundColor: TOKENS.colors.accent,
            opacity: 0.7,
          }}
        />
      </div>

      {/* Emergent behaviours */}
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 516,
          display: "flex",
          alignItems: "center",
          gap: 14,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: TOKENS.colors.textMuted,
            opacity: Math.min(1, nodesLabelP),
          }}
        >
          EMERGENT, NOT TAUGHT:
        </span>
        {TRACE_NODES.map((node, i) => {
          const t = TONE_STYLES[node.tone];
          const nP = progressBetween(frame, selfCue + i * 8, selfCue + 18 + i * 8);
          return (
            <span
              key={node.label}
              style={{
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: t.bg,
                border: `1.5px solid ${t.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                color: t.main,
                opacity: Math.min(1, Math.max(0, nP)),
                transform: `scale(${interpolate(Math.max(0, Math.min(1, nP)), [0, 1], [0.8, 1])})`,
              }}
            >
              {node.label}
            </span>
          );
        })}
      </div>

      {/* Reward gate */}
      <div
        style={{
          position: "absolute",
          left: 30,
          top: 596,
          width: 710,
          height: 130,
          borderRadius: 22,
          backgroundColor: "rgba(15, 23, 42, 0.6)",
          border: `1.5px dashed ${TOKENS.colors.borderStrong}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 26px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: 22,
              backgroundColor: gateOpen > 0.2 ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceElevated,
              border: `1.5px solid ${gateOpen > 0.2 ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                border: `5px solid ${gateOpen > 0.2 ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted}`,
                borderTopColor: "transparent",
                transform: `translateX(${interpolate(gateOpen, [0, 1], [0, 26])}px) rotate(${gateOpen > 0.1 ? -24 : 0}deg)`,
                boxSizing: "border-box",
              }}
            />
          </div>
          <div>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TOKENS.colors.textMuted,
              }}
            >
              REWARD GATE
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: TOKENS.fonts.display,
                fontSize: 28,
                fontWeight: 700,
                color: gateOpen > 0.2 ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary,
              }}
            >
              answer correct? → 1 : 0
            </div>
          </div>
        </div>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "10px 18px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.emerald.bg,
            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
            color: TOKENS.colors.accentEmerald,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 800,
            opacity: Math.min(1, gateOpen),
            transform: `scale(${interpolate(gateOpen, [0, 1], [0.85, 1])})`,
          }}
        >
          <Check size={20} strokeWidth={3.2} /> CORRECT
        </span>
      </div>

      {/* loop arrow on the trace */}
      <svg
        width={770}
        height={850}
        viewBox="0 0 770 850"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <path
          d="M 672 470 Q 736 480 728 420 Q 722 372 672 372"
          fill="none"
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={3.5}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - loopDraw}
          opacity={loopDraw > 0 ? 1 : 0}
        />
        {loopDraw > 0.9 ? (
          <polygon points="662,388 678,370 678,390" fill={TOKENS.colors.accentWarm} />
        ) : null}
      </svg>
    </div>
  );
};

const P9Beat: React.FC<{
  frame: number;
  fps: number;
  sampleCue: number;
  scoreCue: number;
  baselineCue: number;
  r1Cue: number;
  traceCue: number;
  selfCue: number;
  backCue: number;
  rewardedCue: number;
}> = ({ frame, fps, sampleCue, scoreCue, baselineCue, r1Cue, traceCue, selfCue, backCue, rewardedCue }) => {
  const compressP = progressBetween(frame, r1Cue, r1Cue + 20);
  const valExit = progressBetween(frame, r1Cue, r1Cue + 14);
  const r1P = springAt(frame, fps, r1Cue + 4, { damping: 15, stiffness: 150 });
  const rewardedP = progressBetween(frame, rewardedCue + 14, rewardedCue + 36);
  return (
    <>
      <GroupPanel
        frame={frame}
        fps={fps}
        sampleCue={sampleCue}
        scoreCue={scoreCue}
        baselineCue={baselineCue}
        compressP={compressP}
        rewardedP={rewardedP}
      />
      {valExit < 0.999 ? (
        <ValueNetworkPanel frame={frame} baselineCue={baselineCue} exitP={valExit} />
      ) : null}
      {r1Cue > 0 && frame >= r1Cue + 4 ? (
        <R1ZeroPanel
          frame={frame}
          traceCue={traceCue}
          selfCue={selfCue}
          backCue={backCue}
          rewardedCue={rewardedCue}
          appearP={r1P}
        />
      ) : null}
    </>
  );
};

/* ============================ Beat 3: Distillation & reward limits ============================ */

const R1ModelCard: React.FC<{ frame: number }> = ({ frame }) => {
  const breathe = 1 + Math.sin(frame / 22) * 0.015;
  return (
    <div
      style={{
        position: "absolute",
        left: 110,
        top: 86,
        width: 370,
        height: 400,
        borderRadius: 30,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TONE_STYLES.amber.border}`,
        boxShadow: `0 20px 46px rgba(0,0,0,0.34), 0 0 54px ${TOKENS.colors.accentWarmGlow}`,
        transform: `scale(${breathe})`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.16em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        TEACHER · REASONER
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: 108,
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1,
          color: TOKENS.colors.textPrimary,
        }}
      >
        R1
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          fontWeight: 700,
          color: TOKENS.colors.textSecondary,
        }}
      >
        long chains of thought
      </span>
      <div
        style={{
          marginTop: 6,
          display: "flex",
          gap: 8,
        }}
      >
        {[0, 1, 2, 3, 4].map((i) => {
          const lit = (Math.floor(frame / 8) + i) % 5 < 3;
          return (
            <span
              key={i}
              style={{
                width: 26,
                height: 8,
                borderRadius: 99,
                backgroundColor: lit ? TOKENS.colors.accentWarm : "rgba(255,255,255,0.12)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const SmallModelCard: React.FC<{ litP: number; frame: number }> = ({ litP, frame }) => {
  const p = Math.max(0, Math.min(1, litP));
  return (
    <div
      style={{
        position: "absolute",
        left: 1200,
        top: 116,
        width: 440,
        height: 340,
        borderRadius: 28,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${p > 0.2 ? TONE_STYLES.emerald.border : TOKENS.colors.borderStrong}`,
        boxShadow:
          p > 0.05
            ? `0 18px 42px rgba(0,0,0,0.32), 0 0 ${46 * p}px ${TOKENS.colors.accentEmeraldGlow}`
            : "0 18px 42px rgba(0,0,0,0.28)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 24,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: p > 0.2 ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
        }}
      >
        STUDENT · SMALL MODEL
      </div>
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 58,
          fontFamily: TOKENS.fonts.display,
          fontSize: 46,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: TOKENS.colors.textPrimary,
        }}
      >
        1.5B params
      </div>
      <div
        style={{
          position: "absolute",
          left: 28,
          top: 122,
          fontFamily: TOKENS.fonts.sans,
          fontSize: 17,
          color: TOKENS.colors.textSecondary,
        }}
      >
        imitates the reasoning style, not just the answer
      </div>

      <div
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          top: 176,
          height: 2,
          backgroundColor: TOKENS.colors.border,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 28,
          right: 28,
          top: 196,
          display: "flex",
          alignItems: "flex-end",
          gap: 10,
          height: 106,
        }}
      >
        {[0.42, 0.5, 0.46, 0.62, 0.7, 0.78, 0.9].map((h, i) => {
          const barP = Math.max(0, Math.min(1, p));
          const wobble = 1 + Math.sin(frame / 18 + i) * 0.02;
          return (
            <span
              key={i}
              style={{
                flex: 1,
                height: `${h * 100 * barP * wobble}%`,
                minHeight: 3,
                borderRadius: 8,
                backgroundColor:
                  i >= 4 ? TOKENS.colors.accentEmerald : "rgba(52, 211, 153, 0.38)",
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

const FunnelFlow: React.FC<{ frame: number; distillCue: number }> = ({ frame, distillCue }) => {
  const draw = progressBetween(frame, distillCue, distillCue + 26);
  const flow = ((frame - distillCue) % 36) / 36;
  return (
    <>
      <svg
        width={1760}
        height={972}
        viewBox="0 0 1760 972"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        <path
          d="M 508 226 L 700 226 L 660 330 L 838 330"
          fill="none"
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
          opacity={draw > 0.01 ? 1 : 0}
        />
        <path
          d="M 508 286 Q 636 286 700 286"
          fill="none"
          stroke="rgba(245, 158, 11, 0.5)"
          strokeWidth={3}
          strokeDasharray="8 9"
          strokeLinecap="round"
          opacity={draw > 0.4 ? 1 : 0}
        />
        <path
          d="M 508 346 L 700 346 L 660 442 L 838 442"
          fill="none"
          stroke={TOKENS.colors.accentWarm}
          strokeWidth={4}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
          opacity={draw > 0.01 ? 1 : 0}
        />
        <path
          d="M 838 386 L 1180 386"
          fill="none"
          stroke={TOKENS.colors.accentEmerald}
          strokeWidth={4}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
          opacity={draw > 0.01 ? 1 : 0}
        />
        {draw > 0.9 ? (
          <polygon points="1192,386 1172,375 1172,397" fill={TOKENS.colors.accentEmerald} />
        ) : null}
        {draw > 0.5
          ? [0, 1, 2, 3].map((i) => {
              const t = (flow + i * 0.25) % 1;
              return (
                <circle
                  key={i}
                  cx={interpolate(t, [0, 1], [850, 1170])}
                  cy={386}
                  r={7}
                  fill={TOKENS.colors.accentEmerald}
                  opacity={Math.sin(t * Math.PI) * 0.95}
                />
              );
            })
          : null}
      </svg>

      <div
        style={{
          position: "absolute",
          left: 792,
          top: 196,
          width: 180,
          height: 208,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          opacity: Math.min(1, Math.max(0, draw)),
        }}
      >
        <div
          style={{
            width: 126,
            height: 126,
            borderRadius: 28,
            backgroundColor: TONE_STYLES.amber.bg,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: TOKENS.colors.accentWarm,
            transform: "rotate(45deg)",
          }}
        >
          <span style={{ transform: "rotate(-45deg)" }}>DISTILL</span>
        </div>
        <div
          style={{
            marginTop: 10,
            padding: "6px 14px",
            borderRadius: 999,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1px solid ${TOKENS.colors.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: TOKENS.colors.textSecondary,
            whiteSpace: "nowrap",
          }}
        >
          TRACES → SMALL MODEL
        </div>
      </div>
    </>
  );
};

const RewardHackPanel: React.FC<{ frame: number; fps: number; gamedCue: number }> = ({
  frame,
  fps,
  gamedCue,
}) => {
  const stampP = springAt(frame, fps, gamedCue + 12, { damping: 13, stiffness: 190 });
  const slip = progressBetween(frame, gamedCue + 4, gamedCue + 34);
  const fakeKey = progressBetween(frame, gamedCue + 2, gamedCue + 20);
  const s = Math.max(0, Math.min(1.1, stampP));
  return (
    <div
      style={{
        position: "absolute",
        left: 100,
        top: 552,
        width: 760,
        height: 372,
        borderRadius: 26,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TOKENS.colors.border}`,
        boxShadow: "0 16px 38px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 22,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentRose,
        }}
      >
        FAILURE MODE 01 · REWARDS CAN BE GAMED
      </div>

      {/* Verifier gate */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 96,
          width: 250,
          height: 170,
          borderRadius: 22,
          backgroundColor: TONE_STYLES.cyan.bg,
          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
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
          VERIFIER
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 28,
            fontWeight: 700,
            color: TOKENS.colors.accent,
          }}
        >
          reward gate
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 800,
            color: TOKENS.colors.textPrimary,
          }}
        >
          ✓ looks correct?
        </span>
      </div>

      {/* Fake key */}
      <div
        style={{
          position: "absolute",
          left: 356,
          top: 66,
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "8px 14px",
          borderRadius: 12,
          backgroundColor: TONE_STYLES.amber.bg,
          border: `1.5px solid ${TONE_STYLES.amber.border}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          color: TOKENS.colors.accentWarm,
          opacity: Math.min(1, Math.max(0, fakeKey)),
          transform: `translateX(${interpolate(Math.max(0, Math.min(1, fakeKey)), [0, 1], [26, 0])}px)`,
        }}
      >
        <KeyRound size={18} color={TOKENS.colors.accentWarm} strokeWidth={2.6} />
        FAKE KEY · hard-coded answer
      </div>

      <svg
        width={760}
        height={372}
        viewBox="0 0 760 372"
        style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}
      >
        {/* slip-around arc */}
        <path
          d="M 190 296 Q 300 356 430 316 Q 520 286 560 226"
          fill="none"
          stroke={TOKENS.colors.accentRose}
          strokeWidth={4}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - slip}
          opacity={slip > 0.01 ? 1 : 0}
        />
        {slip > 0.9 ? (
          <polygon points="568,214 544,222 558,238" fill={TOKENS.colors.accentRose} />
        ) : null}
      </svg>

      <span
        style={{
          position: "absolute",
          left: 120,
          top: 292,
          padding: "8px 16px",
          borderRadius: 999,
          backgroundColor: TOKENS.colors.surfaceElevated,
          border: `1px solid ${TOKENS.colors.border}`,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          color: TOKENS.colors.textPrimary,
          whiteSpace: "nowrap",
        }}
      >
        model slips around the verifier
      </span>

      {s > 0.01 ? (
        <div
          style={{
            position: "absolute",
            right: 34,
            top: 112,
            padding: "12px 22px",
            borderRadius: 16,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `3px solid ${TONE_STYLES.rose.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 27,
            fontWeight: 800,
            letterSpacing: "0.06em",
            color: TOKENS.colors.accentRose,
            opacity: Math.min(1, s),
            transform: `rotate(-7deg) scale(${interpolate(s, [0, 1], [1.35, 1])})`,
            boxShadow: `0 0 30px ${TOKENS.colors.accentRoseGlow}`,
          }}
        >
          REWARD HACK
        </div>
      ) : null}
    </div>
  );
};

const ShortcutPanel: React.FC<{ frame: number; fps: number; shortcutCue: number }> = ({
  frame,
  fps,
  shortcutCue,
}) => {
  const testP = springAt(frame, fps, shortcutCue + 4, { damping: 15, stiffness: 170 });
  const meterP = springAt(frame, fps, shortcutCue + 14, { damping: 15, stiffness: 160 });
  const bugP = springAt(frame, fps, shortcutCue + 10, { damping: 13, stiffness: 180 });
  return (
    <div
      style={{
        position: "absolute",
        left: 900,
        top: 552,
        width: 760,
        height: 372,
        borderRadius: 26,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TOKENS.colors.border}`,
        boxShadow: "0 16px 38px rgba(0,0,0,0.3)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 26,
          top: 22,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentRose,
        }}
      >
        FAILURE MODE 02 · SHORTCUTS
      </div>

      <div
        style={{
          position: "absolute",
          left: 30,
          top: 74,
          width: 300,
          height: 210,
          borderRadius: 22,
          backgroundColor: "rgba(15, 23, 42, 0.66)",
          border: `1.5px solid ${TOKENS.colors.border}`,
          padding: "18px 22px",
          boxSizing: "border-box",
          overflow: "hidden",
          opacity: Math.min(1, Math.max(0, testP)),
          transform: `scale(${interpolate(Math.max(0, Math.min(1, testP)), [0, 1], [0.92, 1])})`,
          transformOrigin: "left top",
        }}
      >
        {testP > 0.85 ? (
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: ((frame - shortcutCue) % 110) / 110 * 240 - 30,
              height: 34,
              background:
                "linear-gradient(180deg, rgba(52,211,153,0) 0%, rgba(52,211,153,0.16) 50%, rgba(52,211,153,0) 100%)",
              pointerEvents: "none",
            }}
          />
        ) : null}
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.textMuted,
          }}
        >
          TEST CARD
        </div>
        <div
          style={{
            marginTop: 18,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          <Check size={22} strokeWidth={3.2} /> 100% PASS
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          <Check size={22} strokeWidth={3.2} /> 100% PASS
        </div>
        <div
          style={{
            marginTop: 12,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            fontWeight: 700,
            color: TOKENS.colors.accentEmerald,
          }}
        >
          <Check size={22} strokeWidth={3.2} /> 100% PASS
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 376,
          top: 74,
          width: 352,
          height: 210,
          borderRadius: 22,
          backgroundColor: "rgba(15, 23, 42, 0.66)",
          border: `1.5px solid ${TOKENS.colors.border}`,
          padding: "18px 22px",
          boxSizing: "border-box",
          opacity: Math.min(1, Math.max(0, meterP)),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.12em",
            color: TOKENS.colors.textMuted,
          }}
        >
          <span>SKILL METER</span>
          <span
            style={{
              padding: "3px 10px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `1px solid ${TONE_STYLES.rose.border}`,
              color: TOKENS.colors.accentRose,
              fontSize: 12,
            }}
          >
            HOLLOW
          </span>
        </div>
        <div
          style={{
            marginTop: 26,
            width: 250,
            height: 46,
            borderRadius: 999,
            border: `2.5px dashed ${TOKENS.colors.borderStrong}`,
            backgroundColor: "rgba(255,255,255,0.02)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <span
            style={{
              position: "absolute",
              left: 14,
              top: 13,
              width: 16,
              height: 16,
              borderRadius: 99,
              border: `2px solid ${TOKENS.colors.borderStrong}`,
            }}
          />
          {meterP > 0.8 ? (
            <span
              style={{
                position: "absolute",
                left: 14 + (((frame - shortcutCue) % 96) / 96) * 204,
                top: 14,
                width: 14,
                height: 14,
                borderRadius: 99,
                backgroundColor: TOKENS.colors.accentRose,
                opacity: 0.78,
              }}
            />
          ) : null}
        </div>
        <div
          style={{
            marginTop: 20,
            fontFamily: TOKENS.fonts.sans,
            fontSize: 16,
            lineHeight: 1.35,
            color: TOKENS.colors.textSecondary,
          }}
        >
          passes the reward check without learning the reasoning
        </div>
      </div>

      {bugP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 262,
            top: 52,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 12px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `1.5px solid ${TONE_STYLES.rose.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            color: TOKENS.colors.accentRose,
            opacity: Math.min(1, bugP),
            transform: `scale(${interpolate(bugP, [0, 1], [0.8, 1])}) rotate(${Math.sin(frame / 11) * 2.5}deg)`,
          }}
        >
          <Bug size={16} color={TOKENS.colors.accentRose} strokeWidth={2.8} />
          BUG IN VERIFIER
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: 30,
          right: 30,
          bottom: 26,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: TOKENS.colors.accentRose,
          opacity: Math.min(1, Math.max(0, meterP)),
        }}
      >
        PASSES THE TEST, MISSES THE SKILL
      </div>
    </div>
  );
};

const P10Beat: React.FC<{
  frame: number;
  fps: number;
  distillCue: number;
  gamedCue: number;
  shortcutCue: number;
}> = ({ frame, fps, distillCue, gamedCue, shortcutCue }) => {
  const litP = progressBetween(frame, distillCue + 24, distillCue + 48);
  const gamedP = springAt(frame, fps, gamedCue, { damping: 16, stiffness: 150 });
  const shortcutP = springAt(frame, fps, shortcutCue, { damping: 16, stiffness: 150 });
  const lowerOut = progressBetween(frame, gamedCue + 2, gamedCue + 14);
  const shrink = interpolate(lowerOut, [0, 1], [1, 0.9]);
  const lowerShift = interpolate(lowerOut, [0, 1], [0, -14]);
  const shortcutIn = progressBetween(frame, shortcutCue, shortcutCue + 16);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 44,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.14em",
          color: TOKENS.colors.accentWarm,
        }}
      >
        DISTILLATION · HOW POST-TRAINING COMPOUNDS
      </div>

      <R1ModelCard frame={frame} />
      <FunnelFlow frame={frame} distillCue={distillCue} />
      <SmallModelCard litP={litP} frame={frame} />

      {gamedP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 100,
            top: 552,
            width: 760,
            height: 372,
            transformOrigin: "center top",
            transform: `translateY(${interpolate(gamedP, [0, 1], [22, 0]) + lowerShift * 0.4}px) scale(${Math.min(1, gamedP) * shrink})`,
            opacity: Math.min(1, gamedP) * (1 - shortcutIn * 0.14),
          }}
        >
          <RewardHackPanel frame={frame} fps={fps} gamedCue={gamedCue} />
        </div>
      ) : null}

      {shortcutP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 900,
            top: 552,
            width: 760,
            height: 372,
            transformOrigin: "center top",
            transform: `translateY(${interpolate(shortcutP, [0, 1], [22, 0])}px) scale(${interpolate(shortcutP, [0, 1], [0.94, 1])})`,
            opacity: Math.min(1, shortcutP),
          }}
        >
          <ShortcutPanel frame={frame} fps={fps} shortcutCue={shortcutCue} />
        </div>
      ) : null}
    </>
  );
};

/* ============================ Chapter 05 ============================ */

export const RlvrChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [verifierClip, grpoClip, distillClip] = clips;

  /* ---------- Beat 1: verifiers ---------- */
  const beat1 = clipRange(verifierClip, chapter.startFrame, 0, chapter.durationInFrames);
  const tasteCue = cueFrame(verifierClip, "taste", Math.round(beat1.duration * 0.1), chapter.startFrame);
  const mathCue = cueFrame(verifierClip, "checked", Math.round(beat1.duration * 0.21), chapter.startFrame);
  const codeCue = cueFrame(verifierClip, "tests", Math.round(beat1.duration * 0.27), chapter.startFrame);
  const proofCue = cueFrame(verifierClip, "verified", Math.round(beat1.duration * 0.32), chapter.startFrame);
  const programCue = cueFrame(
    verifierClip,
    "program",
    Math.round(beat1.duration * 0.54),
    chapter.startFrame
  );
  const successCue = cueFrame(
    verifierClip,
    "success",
    Math.round(beat1.duration * 0.56),
    chapter.startFrame
  );
  const attemptsCue = cueFrame(
    verifierClip,
    "attempts",
    Math.round(beat1.duration * 0.66),
    chapter.startFrame,
    0
  );
  const beat1Window = sceneWindow(frame, beat1.start, beat1.end, { fadeInFrames: 0 });

  /* ---------- Beat 2: GRPO & R1-Zero ---------- */
  const beat2 = clipRange(grpoClip, chapter.startFrame, 0, chapter.durationInFrames);
  const sampleCue = cueFrame(grpoClip, "samples", Math.round(beat2.duration * 0.184), chapter.startFrame);
  const scoreCue = cueFrame(grpoClip, "score", Math.round(beat2.duration * 0.25), chapter.startFrame);
  const baselineCue = cueFrame(grpoClip, "baseline", Math.round(beat2.duration * 0.3), chapter.startFrame);
  const r1Cue = cueFrame(grpoClip, "R1", Math.round(beat2.duration * 0.59), chapter.startFrame, 1);
  const traceCue = cueFrame(grpoClip, "Long", Math.round(beat2.duration * 0.73), chapter.startFrame);
  const selfCue = cueFrame(grpoClip, "self", Math.round(beat2.duration * 0.82), chapter.startFrame);
  const backCue = cueFrame(grpoClip, "backtracking", Math.round(beat2.duration * 0.85), chapter.startFrame);
  const rewardedCue = cueFrame(grpoClip, "reason", Math.round(beat2.duration * 0.91), chapter.startFrame);
  const beat2Window = sceneWindow(frame, beat2.start, beat2.end, { fadeInFrames: 0 });

  /* ---------- Beat 3: Distillation & limits ---------- */
  const beat3 = clipRange(distillClip, chapter.startFrame, 0, chapter.durationInFrames);
  const distillCue = cueFrame(distillClip, "distillation", Math.round(beat3.duration * 0.19), chapter.startFrame);
  const gamedCue = cueFrame(distillClip, "gamed", Math.round(beat3.duration * 0.43), chapter.startFrame);
  const shortcutCue = cueFrame(distillClip, "shortcut", Math.round(beat3.duration * 0.63), chapter.startFrame);
  const beat3Window = sceneWindow(frame, beat3.start, beat3.end, {
    keepAtEnd: true,
    fadeInFrames: 0,
  });

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="click-subtle" from={tasteCue} volume={0.16} />
      <Sfx name="data-blip" from={mathCue} volume={0.16} />
      <Sfx name="click-subtle" from={codeCue} volume={0.16} />
      <Sfx name="success-ding" from={proofCue} volume={0.2} />
      <Sfx name="click-subtle" from={programCue} volume={0.16} />
      <Sfx name="data-blip" from={successCue} volume={0.16} />
      <Sfx name="data-blip" from={attemptsCue + 4} volume={0.17} />
      <Sfx name="tick-digital" from={baselineCue} volume={0.18} />
      <Sfx name="slide" from={r1Cue} volume={0.16} />
      <Sfx name="swish" from={backCue} volume={0.2} />
      <Sfx name="scale-up" from={rewardedCue} volume={0.2} />
      <Sfx name="slide" from={distillCue} volume={0.18} />
      <Sfx name="glitch-short" from={gamedCue} volume={0.17} />
      <Sfx name="error-buzz" from={shortcutCue} volume={0.15} durationInFrames={26} />

      <SceneBeat window={beat1Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <P8Beat
            frame={frame}
            fps={fps}
            tasteCue={tasteCue}
            mathCue={mathCue}
            codeCue={codeCue}
            proofCue={proofCue}
            programCue={programCue}
            successCue={successCue}
            attemptsCue={attemptsCue}
          />
        </div>
      </SceneBeat>

      <SceneBeat window={beat2Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <P9Beat
            frame={frame}
            fps={fps}
            sampleCue={sampleCue}
            scoreCue={scoreCue}
            baselineCue={baselineCue}
            r1Cue={r1Cue}
            traceCue={traceCue}
            selfCue={selfCue}
            backCue={backCue}
            rewardedCue={rewardedCue}
          />
        </div>
      </SceneBeat>

      <SceneBeat window={beat3Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <P10Beat
            frame={frame}
            fps={fps}
            distillCue={distillCue}
            gamedCue={gamedCue}
            shortcutCue={shortcutCue}
          />
        </div>
      </SceneBeat>
    </Stage>
  );
};
