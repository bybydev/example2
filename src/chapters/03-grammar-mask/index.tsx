import React from "react";
import { Check, Database } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CodePanel, SvgLink, SvgPathDraw } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const SCHEMA_LINES: CodeLine[] = [
  { text: "{", tone: "neutral" },
  { text: '  "type": "object",', tone: "cyan" },
  { text: '  "properties": {', tone: "neutral" },
  { text: '    "price": { "type": "number" },', tone: "cyan", highlight: true },
  { text: '    "tags": {', tone: "cyan", highlight: true },
  { text: '      "type": "array",', tone: "emerald" },
  { text: '      "items": { "type": "string" }', tone: "emerald" },
  { text: "    }", tone: "cyan" },
  { text: "  }", tone: "neutral" },
  { text: "}", tone: "neutral" },
];

const GrammarCompileBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { fadeInFrames: 0 });

  const compiledCue = cueFrame(clip, "compiled", 170, chapterStartFrame);
  const recursiveCue = cueFrame(clip, "recursive", 471, chapterStartFrame);
  const legallyCue = cueFrame(clip, "legally", 718, chapterStartFrame);

  const compileSpring = springAt(frame, fps, compiledCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const recursiveSpring = springAt(frame, fps, recursiveCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const mergeSpring = springAt(frame, fps, legallyCue, { damping: 16, stiffness: 170, mass: 0.8 });

  const cardLeft = interpolate(compileSpring, [0, 1], [540, 60]);
  const laneOpacity = compileSpring;
  const loopPulse = 0.65 + 0.35 * Math.sin((frame - recursiveCue) / 5);

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: 1720, height: 900 }}>
        {/* Schema card */}
        <div style={{ position: "absolute", left: cardLeft, top: 150, width: 640 }}>
          <CodePanel
            title="schema.json"
            badge="JSON SCHEMA"
            tone="cyan"
            lines={SCHEMA_LINES}
            fontSize={18}
          />
        </div>

        {/* Compiler block */}
        <div
          style={{
            position: "absolute",
            left: 760,
            top: 216,
            width: 250,
            height: 190,
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TONE_STYLES.amber.border}`,
            boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}, 0 16px 32px rgba(0,0,0,0.32)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 8,
            opacity: compileSpring,
            transform: `translateY(${interpolate(compileSpring, [0, 1], [22, 0])}px) scale(${interpolate(
              compileSpring,
              [0, 1],
              [0.88, 1]
            )})`,
          }}
        >
          <svg
            width={76}
            height={76}
            viewBox="0 0 76 76"
            style={{ transform: `rotate(${frame * 1.8}deg)` }}
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <rect
                key={i}
                x={34}
                y={2}
                width={8}
                height={14}
                rx={2}
                fill={TONE_STYLES.amber.main}
                transform={`rotate(${i * 45} 38 38)`}
              />
            ))}
            <circle cx={38} cy={38} r={22} fill="none" stroke={TONE_STYLES.amber.main} strokeWidth={6} />
            <circle cx={38} cy={38} r={7} fill={TONE_STYLES.cyan.main} />
          </svg>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TONE_STYLES.amber.main,
            }}
          >
            COMPILER
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 700,
              color: TOKENS.colors.textPrimary,
            }}
          >
            schema → grammar
          </span>
        </div>

        {/* Arrows: schema -> compiler and compiler -> grammar */}
        <svg
          width={1720}
          height={900}
          viewBox="0 0 1720 900"
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
        >
          <SvgLink x1={706} y1={314} x2={754} y2={314} progress={compileSpring} tone="amber" strokeWidth={3.5} arrow />
          <SvgLink x1={1016} y1={314} x2={1054} y2={314} progress={laneOpacity} tone="cyan" strokeWidth={3.5} arrow />

          {/* Merge paths into the executable strip */}
          <SvgPathDraw
            d="M 1490 250 C 1550 380, 1580 560, 1520 736"
            progress={mergeSpring}
            tone="cyan"
            strokeWidth={4}
          />
          <SvgPathDraw
            d="M 1520 486 C 1532 576, 1528 652, 1520 736"
            progress={mergeSpring}
            tone="cyan"
            strokeWidth={4}
          />
        </svg>

        {/* Grammar lanes */}
        <div
          style={{
            position: "absolute",
            left: 1060,
            top: 110,
            width: 620,
            opacity: laneOpacity,
            transform: `translateX(${interpolate(laneOpacity, [0, 1], [24, 0])}px)`,
          }}
        >
          <svg width={620} height={540} viewBox="0 0 620 540" style={{ overflow: "visible" }}>
            {/* FSM lane */}
            <text
              x={0}
              y={42}
              fill={TONE_STYLES.cyan.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
              fontWeight={800}
              letterSpacing="0.08em"
            >
              FSM · FLAT SHAPES
            </text>
            <SvgLink x1={70} y1={124} x2={220} y2={124} progress={1} tone="cyan" strokeWidth={3} arrow />
            <SvgLink x1={300} y1={124} x2={430} y2={124} progress={1} tone="cyan" strokeWidth={3} arrow />
            {[
              { cx: 44, cy: 124, label: "{" },
              { cx: 260, cy: 124, label: '"price"' },
              { cx: 494, cy: 124, label: "}" },
            ].map((node) => (
              <g key={node.label}>
                <rect
                  x={node.cx - 44}
                  y={node.cy - 30}
                  width={88}
                  height={60}
                  rx={16}
                  fill={TOKENS.colors.surface}
                  stroke={TONE_STYLES.cyan.border}
                  strokeWidth={2}
                />
                <text
                  x={node.cx}
                  y={node.cy + 7}
                  textAnchor="middle"
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  {node.label}
                </text>
              </g>
            ))}

            {/* CFG lane */}
            <g
              opacity={recursiveSpring}
              transform={`translate(0 ${interpolate(recursiveSpring, [0, 1], [26, 0])})`}
            >
              <text
                x={0}
                y={276}
                fill={TONE_STYLES.amber.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                fontWeight={800}
                letterSpacing="0.08em"
              >
                CFG · RECURSION
              </text>
              <text
                x={620}
                y={276}
                textAnchor="end"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={14}
                fontWeight={700}
              >
                nested / recursive objects
              </text>
              <SvgLink x1={116} y1={390} x2={244} y2={390} progress={1} tone="cyan" strokeWidth={3} arrow />
              <SvgLink x1={364} y1={390} x2={470} y2={390} progress={1} tone="cyan" strokeWidth={3} arrow />
              {[
                { cx: 78, cy: 390, label: "array" },
                { cx: 304, cy: 390, label: "$ref" },
                { cx: 524, cy: 390, label: "end" },
              ].map((node) => (
                <g key={node.label}>
                  <rect
                    x={node.cx - 42}
                    y={node.cy - 30}
                    width={84}
                    height={60}
                    rx={16}
                    fill={node.label === "$ref" ? "rgba(245,158,11,0.12)" : TOKENS.colors.surface}
                    stroke={node.label === "$ref" ? TONE_STYLES.amber.main : TONE_STYLES.cyan.border}
                    strokeWidth={2}
                  />
                  <text
                    x={node.cx}
                    y={node.cy + 7}
                    textAnchor="middle"
                    fill={node.label === "$ref" ? TONE_STYLES.amber.main : TOKENS.colors.textPrimary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={19}
                    fontWeight={800}
                  >
                    {node.label}
                  </text>
                </g>
              ))}
              {/* Self-loop around $ref */}
              <SvgPathDraw
                d="M 274 356 C 250 286, 358 286, 334 356"
                progress={1}
                tone="cyan"
                strokeWidth={3.5}
                opacity={loopPulse}
              />
              <polygon
                points="334,356 322,342 342,344"
                fill={TONE_STYLES.cyan.main}
                opacity={loopPulse}
              />
              <text
                x={304}
                y={314}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={14}
                fontWeight={700}
                opacity={recursiveSpring}
              >
                points back to itself
              </text>
            </g>
          </svg>
        </div>

        {/* Executable constraint strip */}
        <div
          style={{
            position: "absolute",
            left: 120,
            top: 736,
            width: 1540,
            height: 116,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 34px",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.cyan.main}`,
            boxShadow: `0 0 42px ${TONE_STYLES.cyan.glow}, 0 18px 38px rgba(0,0,0,0.38)`,
            opacity: mergeSpring,
            transform: `translateY(${interpolate(mergeSpring, [0, 1], [26, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              GRAMMAR
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 42,
                fontWeight: 700,
                letterSpacing: "-0.01em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              EXECUTABLE CONSTRAINT
            </span>
          </div>
          <span
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 36,
              fontWeight: 700,
              color: TOKENS.colors.accentWarm,
              transform: "rotate(-2deg)",
            }}
          >
            knows what can legally come next
          </span>
        </div>
      </div>
    </SceneBeat>
  );
};

type MaskCell = { t: string; p: number; valid: boolean };
type MaskPhase = { prefix: string; cells: MaskCell[] };

const PHASES: MaskPhase[] = [
  {
    prefix: '{"name":',
    cells: [
      { t: '"Ada"', p: 0.24, valid: true },
      { t: "}", p: 0.05, valid: false },
      { t: '"Lin"', p: 0.17, valid: true },
      { t: ",", p: 0.04, valid: false },
      { t: '"price"', p: 0.035, valid: false },
      { t: '"Sam"', p: 0.12, valid: true },
      { t: "123", p: 0.028, valid: false },
      { t: "true", p: 0.026, valid: false },
      { t: '"Kai"', p: 0.08, valid: true },
      { t: "null", p: 0.024, valid: false },
      { t: "49.99", p: 0.022, valid: false },
      { t: "{", p: 0.02, valid: false },
      { t: "[", p: 0.018, valid: false },
      { t: "]", p: 0.016, valid: false },
      { t: ":", p: 0.014, valid: false },
      { t: ";", p: 0.012, valid: false },
      { t: "name", p: 0.011, valid: false },
      { t: "19", p: 0.01, valid: false },
      { t: "-1", p: 0.009, valid: false },
      { t: "false", p: 0.008, valid: false },
    ],
  },
  {
    prefix: '{"name":"Ada",',
    cells: [
      { t: "}", p: 0.05, valid: false },
      { t: '"price"', p: 0.42, valid: true },
      { t: '"name"', p: 0.03, valid: false },
      { t: '"age"', p: 0.025, valid: false },
      { t: '"id"', p: 0.022, valid: false },
      { t: "49.99", p: 0.02, valid: false },
      { t: '"tags"', p: 0.31, valid: true },
      { t: "19", p: 0.018, valid: false },
      { t: "true", p: 0.016, valid: false },
      { t: "null", p: 0.014, valid: false },
      { t: "{", p: 0.013, valid: false },
      { t: "[", p: 0.012, valid: false },
      { t: "]", p: 0.011, valid: false },
      { t: ":", p: 0.01, valid: false },
      { t: ",", p: 0.009, valid: false },
      { t: ";", p: 0.008, valid: false },
      { t: "0", p: 0.007, valid: false },
      { t: "-1", p: 0.007, valid: false },
      { t: "500", p: 0.006, valid: false },
      { t: '"cost"', p: 0.006, valid: false },
    ],
  },
  {
    prefix: '{"name":"Ada","price":',
    cells: [
      { t: "49.99", p: 0.38, valid: true },
      { t: '"free"', p: 0.03, valid: false },
      { t: "true", p: 0.028, valid: false },
      { t: "19", p: 0.24, valid: true },
      { t: "null", p: 0.02, valid: false },
      { t: "}", p: 0.018, valid: false },
      { t: ",", p: 0.016, valid: false },
      { t: "500", p: 0.14, valid: true },
      { t: ":", p: 0.014, valid: false },
      { t: "{", p: 0.013, valid: false },
      { t: "[", p: 0.012, valid: false },
      { t: '"price"', p: 0.011, valid: false },
      { t: "0", p: 0.08, valid: true },
      { t: '"tags"', p: 0.01, valid: false },
      { t: "name", p: 0.009, valid: false },
      { t: "-", p: 0.008, valid: false },
      { t: ";", p: 0.007, valid: false },
      { t: "]", p: 0.007, valid: false },
      { t: "false", p: 0.006, valid: false },
      { t: "1e9", p: 0.006, valid: false },
    ],
  },
  {
    prefix: '{"name":"Ada","price":49.99',
    cells: [
      { t: ":", p: 0.03, valid: false },
      { t: '"tags"', p: 0.028, valid: false },
      { t: ",", p: 0.44, valid: true },
      { t: "{", p: 0.022, valid: false },
      { t: "[", p: 0.02, valid: false },
      { t: "]", p: 0.018, valid: false },
      { t: "19", p: 0.016, valid: false },
      { t: "true", p: 0.015, valid: false },
      { t: "false", p: 0.014, valid: false },
      { t: "}", p: 0.36, valid: true },
      { t: "null", p: 0.013, valid: false },
      { t: '"price"', p: 0.012, valid: false },
      { t: '"Ada"', p: 0.011, valid: false },
      { t: ";", p: 0.01, valid: false },
      { t: "name", p: 0.01, valid: false },
      { t: "49.99", p: 0.009, valid: false },
      { t: "0", p: 0.008, valid: false },
      { t: "-1", p: 0.008, valid: false },
      { t: '""', p: 0.007, valid: false },
      { t: ":", p: 0.006, valid: false },
    ],
  },
];

const PerTokenMaskBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end);

  const vocabularyCue = cueFrame(clip, "vocabulary", 176, chapterStartFrame);
  const prefixCue = cueFrame(clip, "prefix", 392, chapterStartFrame);
  const maskedCue = cueFrame(clip, "masked", 457, chapterStartFrame);
  const loopCue = cueFrame(clip, "loop", 733, chapterStartFrame);

  const vocabProgress = progressBetween(frame, vocabularyCue, vocabularyCue + 40);
  const vocabOpacity = fadeIn(frame, vocabularyCue, 10);
  const prefixActive = frame >= prefixCue;
  const maskStampSpring = springAt(frame, fps, maskedCue, { damping: 15, stiffness: 180, mass: 0.75 });
  const cursorOn = prefixActive && Math.floor(frame / 14) % 2 === 0;

  const loopStart = loopCue + 6;
  const cycleLen = 44;
  const completedAt = loopStart + 3 * cycleLen;
  const completed = frame >= completedAt;
  const completeSpring = springAt(frame, fps, completedAt, { damping: 15, stiffness: 170, mass: 0.8 });

  let phaseIdx = 0;
  let phaseStart = 0;
  let maskProgress = progressBetween(frame, maskedCue, maskedCue + 22);
  if (frame >= loopStart && !completed) {
    const cycle = Math.min(2, Math.floor((frame - loopStart) / cycleLen));
    phaseIdx = cycle + 1;
    phaseStart = loopStart + cycle * cycleLen;
    maskProgress = progressBetween(frame, phaseStart + 12, phaseStart + 30);
  }
  if (completed) {
    phaseIdx = 3;
    phaseStart = loopStart + 2 * cycleLen;
    maskProgress = 1;
  }

  const phase = PHASES[phaseIdx];
  const phaseFresh = phaseIdx === 0 ? 1 : fadeIn(frame, phaseStart, 7);
  const prefixText = completed ? '{"name":"Ada","price":49.99}' : phase.prefix;
  const cycleLabel = completed
    ? "COMPLETE ✓"
    : phaseIdx === 0
      ? "single step"
      : `cycle ${phaseIdx} / 3`;

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: 1720, height: 900 }}>
        {/* Current prefix */}
        <div
          style={{
            position: "absolute",
            left: 410,
            top: 46,
            width: 900,
            height: 122,
            padding: "16px 28px",
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${prefixActive ? TONE_STYLES.cyan.main : TOKENS.colors.borderStrong}`,
            boxShadow: `0 0 ${prefixActive ? 30 : 12}px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.36)`,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 8,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: prefixActive ? TONE_STYLES.cyan.main : TOKENS.colors.textSecondary,
              }}
            >
              CURRENT PREFIX
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: completed ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
              }}
            >
              {cycleLabel}
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 32,
                fontWeight: 800,
                color: prefixActive ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary,
                whiteSpace: "pre",
              }}
            >
              {prefixText}
            </span>
            {prefixActive ? (
              <span
                style={{
                  display: "inline-block",
                  width: 4,
                  height: 36,
                  marginLeft: 6,
                  borderRadius: 2,
                  backgroundColor: TONE_STYLES.cyan.main,
                  opacity: cursorOn ? 1 : 0.18,
                }}
              />
            ) : null}
          </div>
        </div>

        {/* MASK stamp */}
        <div
          style={{
            position: "absolute",
            left: 1340,
            top: 72,
            width: 230,
            height: 72,
            borderRadius: 18,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `2px solid ${TONE_STYLES.cyan.main}`,
            boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 2,
            opacity: maskStampSpring,
            transform: `scale(${interpolate(maskStampSpring, [0, 1], [1.2, 1])})`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: "0.12em",
              lineHeight: 1,
              color: TOKENS.colors.textPrimary,
            }}
          >
            MASK
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.06em",
              color: TONE_STYLES.cyan.main,
            }}
          >
            invalid tokens → 0.00
          </span>
        </div>

        {/* Vocabulary rail */}
        <div
          style={{
            position: "absolute",
            left: 168,
            top: 222,
            width: 1384,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: vocabOpacity,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            VOCABULARY · 20 sample tokens
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              color: frame >= maskedCue ? TONE_STYLES.rose.main : TOKENS.colors.textMuted,
            }}
          >
            {frame >= maskedCue
              ? "invalid tokens masked · valid tokens keep their scores"
              : "next-token probability for every token"}
          </span>
        </div>

        {/* Token grid */}
        <div
          style={{
            position: "absolute",
            left: 168,
            top: 268,
            width: 1384,
            display: "grid",
            gridTemplateColumns: "repeat(5, 264px)",
            gridAutoRows: 96,
            columnGap: 16,
            rowGap: 14,
            opacity: 1 - completeSpring,
          }}
        >
          {phase.cells.map((cell, idx) => {
            const tone = cell.valid ? TONE_STYLES.cyan : TONE_STYLES.rose;
            const appear =
              phaseIdx === 0
                ? progressBetween(frame, vocabularyCue + idx * 1.2, vocabularyCue + idx * 1.2 + 14)
                : phaseFresh;
            const collapse = cell.valid ? 0 : maskProgress;
            const shownProb = cell.p * appear * (1 - collapse);
            const barWidth = Math.max(0, Math.min(100, (shownProb / 0.5) * 100));
            const maskedAway = collapse > 0.85;
            return (
              <div
                key={`${phaseIdx}-${idx}-${cell.t}`}
                style={{
                  borderRadius: 16,
                  padding: "11px 16px",
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px ${maskedAway ? "dashed" : "solid"} ${
                    maskedAway ? "rgba(251,113,133,0.4)" : cell.valid ? tone.border : TOKENS.colors.border
                  }`,
                  boxShadow: cell.valid && appear > 0.5 ? `0 0 18px ${TONE_STYLES.cyan.glow}` : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  opacity: phaseIdx === 0 ? 1 : phaseFresh,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: maskedAway
                        ? TOKENS.colors.textMuted
                        : phaseIdx === 0 && maskProgress < 0.02
                          ? TOKENS.colors.textPrimary
                          : cell.valid
                            ? TONE_STYLES.cyan.main
                            : TONE_STYLES.rose.main,
                      textDecoration: maskedAway ? "line-through" : "none",
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {cell.t}
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      color: maskedAway ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
                      opacity: appear,
                      minWidth: 44,
                      textAlign: "right",
                    }}
                  >
                    {shownProb.toFixed(2)}
                  </span>
                </div>
                <div
                  style={{
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.07)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${barWidth}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: tone.main,
                      boxShadow: `0 0 10px ${tone.glow}`,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Completed object */}
        <div
          style={{
            position: "absolute",
            left: 168,
            top: 268,
            width: 1384,
            height: 426,
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.emerald.main}`,
            boxShadow: `0 0 44px ${TONE_STYLES.emerald.glow}, 0 18px 38px rgba(0,0,0,0.36)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            opacity: completeSpring,
            transform: `scale(${interpolate(completeSpring, [0, 1], [0.94, 1])})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Check size={34} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TONE_STYLES.emerald.main,
              }}
            >
              GRAMMAR ACCEPTED · OBJECT COMPLETE
            </span>
          </div>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 36,
              fontWeight: 800,
              color: TOKENS.colors.textPrimary,
            }}
          >
            {'{"name":"Ada","price":49.99}'}
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 36,
              fontWeight: 700,
              color: TOKENS.colors.accentWarm,
            }}
          >
            thousands of tiny checks, one token at a time
          </span>
        </div>
      </div>
    </SceneBeat>
  );
};

const SNIPPET = '{"price": 49.99, "cost": 12}';

const CHAR_ROWS: string[][] = [SNIPPET.slice(0, 14).split(""), SNIPPET.slice(14).split("")];

const TOKEN_ROWS: { text: string; tone: "cyan" | "amber" | "emerald" | "rose" | "neutral" }[][] = [
  [
    { text: '{"p', tone: "cyan" },
    { text: "ric", tone: "cyan" },
    { text: 'e":', tone: "amber" },
    { text: " 49", tone: "emerald" },
    { text: ".99", tone: "emerald" },
  ],
  [
    { text: ', "', tone: "neutral" },
    { text: "cos", tone: "amber" },
    { text: 't":', tone: "cyan" },
    { text: " 12", tone: "emerald" },
    { text: "}", tone: "cyan" },
  ],
];

const TokensAndCacheBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { keepAtEnd: true });

  const spanCue = cueFrame(clip, "span", 256, chapterStartFrame);
  const boundariesCue = cueFrame(clip, "boundaries", 385, chapterStartFrame);
  const cachedCue = cueFrame(clip, "cached", 739, chapterStartFrame);
  const dayCue = cueFrame(clip, "day", 818, chapterStartFrame);

  const spanProgress = progressBetween(frame, spanCue, spanCue + 20);
  const boundariesProgress = progressBetween(frame, boundariesCue, boundariesCue + 18);
  const cachedProgress = progressBetween(frame, cachedCue, cachedCue + 34);
  const cachedSpring = springAt(frame, fps, cachedCue, { damping: 16, stiffness: 160, mass: 0.8 });
  const daySpring = springAt(frame, fps, dayCue, { damping: 14, stiffness: 180, mass: 0.7 });

  const seconds = cachedProgress * 10;
  const timerLabel = `${seconds.toFixed(1)}s`;
  const ringCircumference = 2 * Math.PI * 96;
  const ringOffset = ringCircumference * (1 - cachedProgress);
  const highlightSeam = boundariesProgress > 0.05;

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: 1720, height: 900 }}>
        {/* Left: characters vs tokens */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 110,
            width: 820,
            height: 640,
            padding: "24px 28px",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.border}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TONE_STYLES.cyan.main,
            }}
          >
            TOKENIZER
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 21,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            models emit tokens, not characters
          </div>

          {/* Row label */}
          <div style={{ position: "relative", marginTop: 26, height: 26 }}>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.textMuted,
                opacity: 1 - spanProgress,
              }}
            >
              CHARACTERS
            </span>
            <span
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TONE_STYLES.cyan.main,
                opacity: spanProgress,
              }}
            >
              TOKENS
            </span>
          </div>

          {/* Characters / tokens overlay */}
          <div style={{ position: "relative", height: 150, marginTop: 8 }}>
            {/* Character cells */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: 1 - spanProgress,
              }}
            >
              {CHAR_ROWS.map((row, rIdx) => (
                <div key={rIdx} style={{ display: "flex", gap: 5 }}>
                  {row.map((ch, cIdx) => (
                    <div
                      key={`${rIdx}-${cIdx}-${ch}`}
                      style={{
                        width: 38,
                        height: 48,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: 10,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1.5px solid ${TOKENS.colors.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 23,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        whiteSpace: "pre",
                      }}
                    >
                      {ch}
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Token chips */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                display: "flex",
                flexDirection: "column",
                gap: 12,
                opacity: spanProgress,
                transform: `scale(${interpolate(spanProgress, [0, 1], [0.94, 1])})`,
                transformOrigin: "left top",
              }}
            >
              {TOKEN_ROWS.map((row, rIdx) => (
                <div key={rIdx} style={{ display: "flex", gap: 10 }}>
                  {row.map((tok) => {
                    const tone = TONE_STYLES[tok.tone];
                    const cut = tok.text === 'e":' || tok.text === "cos";
                    const cutActive = cut && highlightSeam;
                    return (
                      <div
                        key={tok.text}
                        style={{
                          height: 56,
                          padding: "0 14px",
                          display: "flex",
                          alignItems: "center",
                          borderRadius: 12,
                          backgroundColor: cutActive ? TONE_STYLES.rose.bg : tone.bg,
                          border: `1.5px solid ${cutActive ? TONE_STYLES.rose.main : tone.border}`,
                          boxShadow: cutActive ? `0 0 20px ${TONE_STYLES.rose.glow}` : "none",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 26,
                          fontWeight: 800,
                          color: cutActive ? TONE_STYLES.rose.main : tone.main,
                          whiteSpace: "pre",
                        }}
                      >
                        {tok.text}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Grammar rail re-routing around the seam */}
          <div style={{ marginTop: 18 }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: highlightSeam ? TONE_STYLES.cyan.main : TOKENS.colors.textMuted,
              }}
            >
              GRAMMAR RAIL
            </div>
            <div
              style={{
                position: "relative",
                marginTop: 8,
                height: 132,
                opacity: boundariesProgress,
              }}
            >
              <svg width={764} height={132} viewBox="0 0 764 132" style={{ overflow: "visible" }}>
                <SvgPathDraw
                  d="M 0 84 L 268 84 C 310 84, 308 34, 356 34 C 404 34, 402 84, 444 84 L 764 84"
                  progress={boundariesProgress}
                  tone="cyan"
                  strokeWidth={4}
                />
                <line
                  x1={356}
                  y1={10}
                  x2={356}
                  y2={122}
                  stroke={TONE_STYLES.rose.main}
                  strokeWidth={2.5}
                  strokeDasharray="7 6"
                />
                <circle cx={356} cy={34} r={5} fill={TONE_STYLES.rose.main} />
              </svg>
              <span
                style={{
                  position: "absolute",
                  left: 372,
                  top: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: TONE_STYLES.rose.main,
                  opacity: boundariesProgress,
                }}
              >
                token seam cuts "price" / "cost"
              </span>
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: 96,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: boundariesProgress,
                }}
              >
                the grammar reasons about token boundaries, not just text
              </span>
            </div>
          </div>
        </div>

        {/* Right: compile timer & cache */}
        <div
          style={{
            position: "absolute",
            left: 920,
            top: 110,
            width: 740,
            height: 640,
            padding: "24px 28px",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.border}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.1em",
              color: TONE_STYLES.amber.main,
            }}
          >
            SCHEMA COMPILE &amp; CACHE
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.sans,
              fontSize: 21,
              fontWeight: 600,
              color: TOKENS.colors.textSecondary,
            }}
          >
            compiling a schema costs time — once
          </div>

          {/* Timer ring */}
          <div style={{ position: "relative", margin: "26px auto 0", width: 236, height: 236 }}>
            <svg width={236} height={236} viewBox="0 0 236 236">
              <circle
                cx={118}
                cy={118}
                r={96}
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth={14}
              />
              <circle
                cx={118}
                cy={118}
                r={96}
                fill="none"
                stroke={cachedProgress > 0.98 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}
                strokeWidth={14}
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                transform="rotate(-90 118 118)"
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 54,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: cachedProgress > 0.98 ? TONE_STYLES.emerald.main : TOKENS.colors.textPrimary,
                }}
              >
                {timerLabel}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textSecondary,
                }}
              >
                FIRST REQUEST
              </span>
            </div>
          </div>

          {/* Compile latency notes */}
          <div
            style={{
              marginTop: 20,
              display: "flex",
              justifyContent: "center",
              gap: 34,
              opacity: cachedSpring,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              typical · <span style={{ color: TONE_STYLES.cyan.main }}>&lt; 10s</span>
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 700,
                color: TOKENS.colors.textPrimary,
              }}
            >
              complex · <span style={{ color: TONE_STYLES.amber.main }}>up to 1 min</span>
            </span>
          </div>

          {/* Cache card */}
          <div
            style={{
              position: "absolute",
              left: 28,
              right: 28,
              bottom: 26,
              height: 150,
              padding: "0 24px",
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${
                cachedProgress > 0.6 ? TONE_STYLES.emerald.border : TOKENS.colors.border
              }`,
              boxShadow:
                cachedProgress > 0.6
                  ? `0 0 ${18 + cachedProgress * 22}px ${TONE_STYLES.emerald.glow}`
                  : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor:
                    cachedProgress > 0.6 ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                  border: `1.5px solid ${
                    cachedProgress > 0.6 ? TONE_STYLES.emerald.main : TOKENS.colors.border
                  }`,
                }}
              >
                <Database
                  size={34}
                  strokeWidth={2.2}
                  color={cachedProgress > 0.6 ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  COMPILED GRAMMAR CACHE
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 600,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  first call compiles · every later call reuses it
                </span>
              </div>
            </div>

            {/* 24h badge dropping in on "day" */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                opacity: daySpring,
                transform: `translateY(${interpolate(daySpring, [0, 1], [-34, 0])}px)`,
                padding: "10px 16px",
                borderRadius: 16,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.main}`,
                boxShadow: `0 0 22px ${TONE_STYLES.cyan.glow}`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 32,
                  fontWeight: 800,
                  lineHeight: 1,
                  color: TONE_STYLES.cyan.main,
                }}
              >
                24h
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Anthropic cache
              </span>
            </div>
          </div>
        </div>
      </div>
    </SceneBeat>
  );
};

export const GrammarMaskChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip5 = clips[0];
  const clip6 = clips[1];
  const clip7 = clips[2];

  const beat5 = clipRange(clip5, chapter.startFrame, 0, chapter.durationInFrames);
  const beat6 = clipRange(clip6, chapter.startFrame, 0, chapter.durationInFrames);
  const beat7 = clipRange(clip7, chapter.startFrame, 0, chapter.durationInFrames);

  const compiledCue = cueFrame(clip5, "compiled", 170, chapter.startFrame);
  const recursiveCue = cueFrame(clip5, "recursive", 471, chapter.startFrame);
  const legallyCue = cueFrame(clip5, "legally", 718, chapter.startFrame);

  const vocabularyCue = cueFrame(clip6, "vocabulary", 176, chapter.startFrame);
  const prefixCue = cueFrame(clip6, "prefix", 392, chapter.startFrame);
  const maskedCue = cueFrame(clip6, "masked", 457, chapter.startFrame);
  const loopCue = cueFrame(clip6, "loop", 733, chapter.startFrame);

  const spanCue = cueFrame(clip7, "span", 256, chapter.startFrame);
  const boundariesCue = cueFrame(clip7, "boundaries", 385, chapter.startFrame);
  const cachedCue = cueFrame(clip7, "cached", 739, chapter.startFrame);
  const dayCue = cueFrame(clip7, "day", 818, chapter.startFrame);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="magnetic-snap" from={compiledCue} volume={0.28} />
      <Sfx name="swish" from={recursiveCue} volume={0.26} />
      <Sfx name="success-ding" from={legallyCue} volume={0.26} />

      <Sfx name="tick-digital" from={vocabularyCue} durationInFrames={22} volume={0.22} />
      <Sfx name="click-subtle" from={prefixCue} volume={0.24} />
      <Sfx name="power-down" from={maskedCue} durationInFrames={24} volume={0.22} />
      <Sfx name="data-blip" from={loopCue + 6} volume={0.24} />
      <Sfx name="data-blip" from={loopCue + 6 + 44} volume={0.2} />
      <Sfx name="data-blip" from={loopCue + 6 + 88} volume={0.2} />

      <Sfx name="swish" from={spanCue} volume={0.24} />
      <Sfx name="click-subtle" from={boundariesCue} volume={0.24} />
      <Sfx name="clock-tick" from={cachedCue} durationInFrames={26} volume={0.2} />
      <Sfx name="pop-in" from={dayCue} volume={0.26} />

      <GrammarCompileBeat
        frame={frame}
        fps={fps}
        clip={clip5}
        chapterStartFrame={chapter.startFrame}
        start={beat5.start}
        end={beat6.start}
      />
      <PerTokenMaskBeat
        frame={frame}
        fps={fps}
        clip={clip6}
        chapterStartFrame={chapter.startFrame}
        start={beat6.start}
        end={beat7.start}
      />
      <TokensAndCacheBeat
        frame={frame}
        fps={fps}
        clip={clip7}
        chapterStartFrame={chapter.startFrame}
        start={beat7.start}
        end={beat7.end}
      />
    </Stage>
  );
};
