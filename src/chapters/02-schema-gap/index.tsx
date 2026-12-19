import React from "react";
import { Check, Lock, X } from "lucide-react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CheckRow, SvgLink, SvgPacket } from "../../ui/diagrams";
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

type Tone = "cyan" | "amber" | "emerald" | "rose" | "neutral";

const BARS: { token: string; base: number; nudged: number; tone: Tone; fence?: boolean }[] = [
  { token: '"price":', base: 0.34, nudged: 0.4, tone: "cyan" },
  { token: "{", base: 0.22, nudged: 0.27, tone: "cyan" },
  { token: "The", base: 0.21, nudged: 0.18, tone: "neutral" },
  { token: "```json", base: 0.13, nudged: 0.09, tone: "rose", fence: true },
  { token: "def", base: 0.1, nudged: 0.06, tone: "neutral" },
];

const BEAT2_ROW_TOP = 236;
const BEAT2_ROW_H = 66;
const BEAT2_ROW_STEP = 78;

const SoftConstraintsBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { fadeInFrames: 0 });

  const objectiveCue = cueFrame(clip, "objective", 197, chapterStartFrame);
  const nudgesCue = cueFrame(clip, "nudges", 406, chapterStartFrame);
  const samplingCue = cueFrame(clip, "sampling", 645, chapterStartFrame);

  const settle = progressBetween(frame, objectiveCue, objectiveCue + 24);
  const nudge = progressBetween(frame, nudgesCue, nudgesCue + 22);
  const objectiveOpacity = fadeIn(frame, objectiveCue, 10);
  const nudgesGlow = springAt(frame, fps, nudgesCue, { damping: 16, stiffness: 150 });
  const nudgeNoteOpacity = fadeIn(frame, nudgesCue + 4, 12);

  const rollLinear = progressBetween(frame, samplingCue, samplingCue + 28);
  const roll = interpolate(rollLinear, [0, 1], [0, 1], {
    easing: Easing.out(Easing.cubic),
  });
  const sampled = frame >= samplingCue + 26;
  const sampledOpacity = fadeIn(frame, samplingCue + 26, 8);
  const outputSpring = springAt(frame, fps, samplingCue + 26, {
    damping: 15,
    stiffness: 180,
    mass: 0.75,
  });

  const fenceRow = 3;
  const dieTop =
    BEAT2_ROW_TOP + interpolate(roll, [0, 1], [0, fenceRow * BEAT2_ROW_STEP]) + BEAT2_ROW_H / 2 - 30;

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: 1720, height: 900 }}>
        {/* Prompt bubble */}
        <div
          style={{
            position: "absolute",
            left: 370,
            top: 24,
            width: 980,
            height: 128,
            padding: "16px 26px",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${nudge > 0.05 ? TONE_STYLES.cyan.main : TOKENS.colors.borderStrong}`,
            boxShadow: `0 0 ${18 + nudgesGlow * 36}px ${TONE_STYLES.cyan.glow}, 0 14px 30px rgba(0,0,0,0.32)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              PROMPT
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 30,
                fontWeight: 700,
                color: TONE_STYLES.amber.main,
                opacity: nudgeNoteOpacity,
                lineHeight: 1,
              }}
            >
              soft constraint
            </span>
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 24,
              fontWeight: 600,
              color: TOKENS.colors.textPrimary,
            }}
          >
            {'Return JSON: {"price": number, "currency": string}'}
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 600,
              color: TONE_STYLES.amber.main,
              opacity: nudgeNoteOpacity,
            }}
          >
            nudges probabilities — every token stays available
          </div>
        </div>

        {/* Probability axis header */}
        <div
          style={{
            position: "absolute",
            left: 160,
            top: 190,
            width: 1400,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: objectiveOpacity,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            NEXT TOKEN · p(token | context)
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: TOKENS.colors.textMuted,
            }}
          >
            PROBABILITY 0 → 0.50
          </span>
        </div>

        {/* Token probability rows */}
        {BARS.map((bar, idx) => {
          const tone = TONE_STYLES[bar.tone];
          const prob = interpolate(nudge, [0, 1], [bar.base, bar.nudged]);
          const widthPct = Math.min(100, (prob / 0.5) * 100) * interpolate(settle, [0, 1], [0.86, 1]);
          const isFence = Boolean(bar.fence);
          const rowSelected = sampled && isFence;
          return (
            <div
              key={bar.token}
              style={{
                position: "absolute",
                left: 160,
                top: BEAT2_ROW_TOP + idx * BEAT2_ROW_STEP,
                width: 1400,
                height: BEAT2_ROW_H,
                display: "flex",
                alignItems: "center",
                gap: 20,
              }}
            >
              <div
                style={{
                  width: 240,
                  height: 54,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 14,
                  backgroundColor: rowSelected ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                  border: `1.5px solid ${
                    rowSelected ? TONE_STYLES.rose.main : isFence ? TONE_STYLES.rose.border : tone.border
                  }`,
                  boxShadow: rowSelected ? `0 0 26px ${TONE_STYLES.rose.glow}` : "none",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: rowSelected ? TONE_STYLES.rose.main : tone.main,
                }}
              >
                {bar.token}
              </div>

              <div
                style={{
                  flex: 1,
                  height: 40,
                  borderRadius: 12,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `1px solid ${rowSelected ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${widthPct}%`,
                    height: "100%",
                    borderRadius: 12,
                    background: `linear-gradient(90deg, ${tone.main}, ${tone.main})`,
                    boxShadow: rowSelected ? `0 0 24px ${TONE_STYLES.rose.glow}` : `0 0 14px ${tone.glow}`,
                    opacity: 0.92,
                  }}
                />
              </div>

              <div
                style={{
                  width: 96,
                  textAlign: "right",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  fontWeight: 800,
                  color: rowSelected ? TONE_STYLES.rose.main : tone.main,
                  opacity: objectiveOpacity,
                }}
              >
                {prob.toFixed(2)}
              </div>

              {rowSelected ? (
                <span
                  style={{
                    position: "absolute",
                    right: 116,
                    top: 14,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TONE_STYLES.rose.main,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1px solid ${TONE_STYLES.rose.main}`,
                    borderRadius: 999,
                    padding: "4px 10px",
                    opacity: sampledOpacity,
                  }}
                >
                  SAMPLED
                </span>
              ) : null}
            </div>
          );
        })}

        {/* Sampler die rolling to the fence token */}
        {frame >= samplingCue ? (
          <div
            style={{
              position: "absolute",
              left: 1605,
              top: dieTop,
              width: 60,
              height: 60,
              borderRadius: 14,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `2px solid ${sampled ? TONE_STYLES.rose.main : TOKENS.colors.borderStrong}`,
              boxShadow: sampled ? `0 0 24px ${TONE_STYLES.rose.glow}` : "0 8px 18px rgba(0,0,0,0.3)",
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gridTemplateRows: "repeat(2, 1fr)",
              padding: 10,
              gap: 6,
              transform: `rotate(${interpolate(roll, [0, 1], [0, 720])}deg)`,
            }}
          >
            {[0, 1, 2, 3].map((pip) => (
              <span
                key={pip}
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  backgroundColor: sampled ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
                  justifySelf: "center",
                  alignSelf: "center",
                }}
              />
            ))}
          </div>
        ) : null}

        {/* Output strip: sampling walks off the JSON path */}
        <div
          style={{
            position: "absolute",
            left: 260,
            top: 676,
            width: 1200,
            height: 108,
            opacity: outputSpring,
            transform: `translateY(${interpolate(outputSpring, [0, 1], [26, 0])}px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 28px",
            borderRadius: 22,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${TONE_STYLES.rose.border}`,
            boxShadow: `0 0 30px ${TONE_STYLES.rose.glow}, 0 16px 34px rgba(0,0,0,0.35)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              MODEL OUTPUT
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 30,
                fontWeight: 800,
                color: TONE_STYLES.rose.main,
              }}
            >
              {"```json"}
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
            not in your schema
          </span>
        </div>
      </div>
    </SceneBeat>
  );
};

const SchemaFieldRow: React.FC<{
  name: string;
  type: string;
  plainly: number;
  flagged?: "renamed" | "missing" | "type";
  flagOpacity?: number;
}> = ({ name, type, plainly, flagged, flagOpacity = 0 }) => {
  const tone =
    flagged === "renamed"
      ? TONE_STYLES.rose
      : flagged === "missing"
        ? TONE_STYLES.amber
        : flagged === "type"
          ? TONE_STYLES.rose
          : TONE_STYLES.neutral;
  const flaggedActive = Boolean(flagged) && flagOpacity > 0.05;
  const flagText =
    flagged === "renamed"
      ? "renamed → cost"
      : flagged === "missing"
        ? "missing"
        : flagged === "type"
          ? "type ≠ boolean"
          : "";

  return (
    <div
      style={{
        height: 82,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        borderRadius: 16,
        backgroundColor: flaggedActive ? tone.bg : TOKENS.colors.surfaceMuted,
        border: `1.5px solid ${flaggedActive ? tone.border : TOKENS.colors.border}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 10,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: plainly > 0.5 ? TONE_STYLES.emerald.bg : "transparent",
            border: `1.5px solid ${plainly > 0.5 ? TONE_STYLES.emerald.main : TOKENS.colors.borderStrong}`,
          }}
        >
          {plainly > 0.5 ? (
            <Check size={20} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
          ) : null}
        </div>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 26,
            fontWeight: 800,
            color: flaggedActive ? tone.main : TOKENS.colors.textPrimary,
            textDecoration: flagged === "renamed" && flaggedActive ? "line-through" : "none",
          }}
        >
          {name}
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 600,
            color: TOKENS.colors.textSecondary,
          }}
        >
          : {type}
        </span>
      </div>

      <div style={{ display: "flex", alignItems: "center" }}>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            color: TOKENS.colors.textMuted,
            opacity: plainly * (flagged ? 1 - flagOpacity : 1),
          }}
        >
          required
        </span>
        {flagged ? (
          <span
            style={{
              marginLeft: 10,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              color: tone.main,
              backgroundColor: TOKENS.colors.surface,
              border: `1px solid ${tone.border}`,
              borderRadius: 999,
              padding: "4px 10px",
              opacity: flagOpacity,
              whiteSpace: "nowrap",
            }}
          >
            {flagText}
          </span>
        ) : null}
      </div>
    </div>
  );
};

const JsonModeBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end);

  const plainlyCue = cueFrame(clip, "plainly", 332, chapterStartFrame);
  const renameCue = cueFrame(clip, "rename", 494, chapterStartFrame);
  const skipCue = cueFrame(clip, "skip", 518, chapterStartFrame);
  const stringCue = cueFrame(clip, "string", 571, chapterStartFrame);
  const rejectsCue = cueFrame(clip, "rejects", 689, chapterStartFrame);

  const plainly = progressBetween(frame, plainlyCue, plainlyCue + 16);
  const renamed = frame >= renameCue;
  const renameFlash = frame >= renameCue ? 1 - progressBetween(frame, renameCue, renameCue + 18) * 0.6 : 0;
  const skipProgress = progressBetween(frame, skipCue, skipCue + 14);
  const stringFlag = progressBetween(frame, stringCue, stringCue + 12);
  const isString = frame >= stringCue + 4;
  const stampSpring = springAt(frame, fps, rejectsCue, { damping: 14, stiffness: 190, mass: 0.7 });
  const rejected = frame >= rejectsCue;

  const rowStyle: React.CSSProperties = {
    fontFamily: TOKENS.fonts.mono,
    fontSize: 24,
    lineHeight: 1.9,
    whiteSpace: "pre",
    color: TOKENS.colors.textPrimary,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 46,
    padding: "0 10px",
    borderRadius: 8,
  };

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: 1720, height: 900 }}>
        {/* Left: JSON mode response */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 70,
            width: 820,
            height: 372,
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0,0,0,0.4)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 48,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 18px",
              backgroundColor: "rgba(255,255,255,0.03)",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              response (JSON mode)
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 800,
                color: TONE_STYLES.emerald.main,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                borderRadius: 999,
                padding: "3px 10px",
              }}
            >
              <Check size={13} strokeWidth={3} />
              JSON.parse ✓
            </span>
          </div>

          <div style={{ padding: "14px 16px", display: "flex", flexDirection: "column" }}>
            <div style={{ ...rowStyle, justifyContent: "flex-start" }}>{"{"}</div>

            {/* price -> cost */}
            <div
              style={{
                ...rowStyle,
                backgroundColor: renamed ? `rgba(251,113,133,${0.1 + renameFlash * 0.18})` : "transparent",
                borderLeft: renamed ? `3px solid ${TONE_STYLES.rose.main}` : "3px solid transparent",
              }}
            >
              <span>
                {'  '}
                <span style={{ color: renamed ? TONE_STYLES.rose.main : TONE_STYLES.cyan.main }}>
                  "{renamed ? "cost" : "price"}"
                </span>
                : 49.99,
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: TONE_STYLES.rose.main,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  borderRadius: 999,
                  padding: "3px 10px",
                  opacity: renamed ? 1 : 0,
                }}
              >
                renamed key
              </span>
            </div>

            {/* currency vanishes */}
            <div style={{ ...rowStyle, backgroundColor: skipProgress > 0.1 ? TONE_STYLES.amber.bg : "transparent" }}>
              <span style={{ opacity: 1 - skipProgress }}>
                {'  '}
                <span style={{ color: TONE_STYLES.cyan.main }}>"currency"</span>: "USD",
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: TONE_STYLES.amber.main,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 999,
                  padding: "3px 10px",
                  opacity: skipProgress,
                }}
              >
                missing
              </span>
            </div>

            {/* in_stock: boolean -> string */}
            <div
              style={{
                ...rowStyle,
                backgroundColor: stringFlag > 0.1 ? TONE_STYLES.rose.bg : "transparent",
                borderLeft: stringFlag > 0.1 ? `3px solid ${TONE_STYLES.rose.main}` : "3px solid transparent",
              }}
            >
              <span>
                {'  '}
                <span style={{ color: TONE_STYLES.cyan.main }}>"in_stock"</span>:{" "}
                <span
                  style={{
                    color: isString ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                    textDecoration: isString ? "underline wavy" : "none",
                  }}
                >
                  {isString ? '"yes"' : "true"}
                </span>
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: TONE_STYLES.rose.main,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  borderRadius: 999,
                  padding: "3px 10px",
                  opacity: stringFlag,
                }}
              >
                not a boolean
              </span>
            </div>

            <div style={{ ...rowStyle, justifyContent: "flex-start" }}>{"}"}</div>
          </div>
        </div>

        {/* Left column status rows */}
        <div style={{ position: "absolute", left: 60, top: 470, width: 820 }}>
          <CheckRow
            label="JSON.parse(response)"
            detail="Parser accepts it — nothing checked against your fields"
            status="SYNTAX ✓"
            tone="emerald"
            active
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 566,
            width: 820,
            opacity: stampSpring,
            transform: `translateY(${interpolate(stampSpring, [0, 1], [18, 0])}px)`,
          }}
        >
          {rejected ? (
            <CheckRow
              label="db.insert(record)"
              detail="Required fields, key names, and value types must match"
              status="CONTRACT ✗"
              tone="rose"
              active
              icon="✗"
            />
          ) : null}
        </div>

        {/* Right: your schema card */}
        <div
          style={{
            position: "absolute",
            left: 980,
            top: 70,
            width: 680,
            height: 464,
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.borderStrong}`,
            boxShadow: "0 18px 40px rgba(0,0,0,0.34)",
            padding: "24px 26px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              YOUR SCHEMA
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: TOKENS.colors.textMuted,
              }}
            >
              strict contract
            </span>
          </div>

          <SchemaFieldRow
            name="price"
            type="number"
            plainly={plainly}
            flagged={renamed ? "renamed" : undefined}
            flagOpacity={renamed ? 1 : 0}
          />
          <SchemaFieldRow
            name="currency"
            type="string"
            plainly={plainly}
            flagged={skipProgress > 0.2 ? "missing" : undefined}
            flagOpacity={skipProgress}
          />
          <SchemaFieldRow
            name="in_stock"
            type="boolean"
            plainly={plainly}
            flagged={stringFlag > 0.2 ? "type" : undefined}
            flagOpacity={stringFlag}
          />

          <div
            style={{
              marginTop: 4,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 600,
              color: TOKENS.colors.textMuted,
              opacity: plainly,
            }}
          >
            required checks drawn from the schema contract
          </div>
        </div>

        {/* Split stamps */}
        <div
          style={{
            position: "absolute",
            left: 60,
            top: 690,
            width: 420,
            opacity: stampSpring,
            transform: `scale(${interpolate(stampSpring, [0, 1], [1.18, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "18px 28px",
              borderRadius: 20,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `2px solid ${TONE_STYLES.emerald.main}`,
              boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}`,
            }}
          >
            <Check size={40} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 42,
                fontWeight: 800,
                color: TONE_STYLES.emerald.main,
                letterSpacing: "0.02em",
              }}
            >
              SYNTAX ✓
            </span>
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            left: 980,
            top: 690,
            width: 680,
            opacity: stampSpring,
            transform: `scale(${interpolate(stampSpring, [0, 1], [1.18, 1])})`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              padding: "18px 28px",
              borderRadius: 20,
              backgroundColor: TONE_STYLES.rose.bg,
              border: `2px solid ${TONE_STYLES.rose.main}`,
              boxShadow: `0 0 34px ${TONE_STYLES.rose.glow}`,
            }}
          >
            <X size={40} strokeWidth={3.2} color={TONE_STYLES.rose.main} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 42,
                fontWeight: 800,
                color: TONE_STYLES.rose.main,
                letterSpacing: "0.02em",
              }}
            >
              CONTRACT ✗
            </span>
          </div>
        </div>
      </div>
    </SceneBeat>
  );
};

const LAYERS: { title: string; subtitle: string; locked?: boolean }[] = [
  { title: "structured outputs", subtitle: "schema enforced during generation", locked: true },
  { title: "JSON mode", subtitle: "parseable JSON, any shape" },
  { title: "prompt", subtitle: "soft nudge in context" },
];

const GHOSTS: { token: string; sx: number; sy: number; ex: number; ey: number }[] = [
  { token: '"cost":', sx: 820, sy: 610, ex: 1230, ey: 430 },
  { token: "```", sx: 950, sy: 640, ex: 1270, ey: 452 },
  { token: ",]", sx: 1080, sy: 665, ex: 1240, ey: 474 },
];

const ContractBeat: React.FC<{
  frame: number;
  fps: number;
  clip: ChapterComponentProps["clips"][number];
  chapterStartFrame: number;
  start: number;
  end: number;
}> = ({ frame, fps, clip, chapterStartFrame, start, end }) => {
  const window = sceneWindow(frame, start, end, { keepAtEnd: true });

  const layerCue = cueFrame(clip, "layer", 53, chapterStartFrame);
  const valuesCue = cueFrame(clip, "values", 567, chapterStartFrame);
  const afterwardCue = cueFrame(clip, "afterward", 724, chapterStartFrame);

  const layerSpring = springAt(frame, fps, layerCue, { damping: 16, stiffness: 150, mass: 0.8 });
  const valuesProgress = progressBetween(frame, valuesCue, valuesCue + 16);
  const valueBob = frame >= valuesCue ? Math.sin((frame - valuesCue) / 6) * 2.2 : 0;
  const evalSpring = springAt(frame, fps, afterwardCue, { damping: 16, stiffness: 160, mass: 0.8 });
  const ghostProgress = progressBetween(frame, afterwardCue, afterwardCue + 34);
  const ghostOpacity = 1 - progressBetween(frame, afterwardCue + 20, afterwardCue + 34);

  const stackLeft = 560;
  const stackWidth = 600;
  const rowHeight = 76;
  const rowGap = 14;
  const stackTop = 170;

  const schemaLines = [
    "{",
    '  "type": "object",',
    '  "required": ["answer",',
    '               "score"],',
    '  "additionalProperties":',
    "      false",
    "}",
  ];

  return (
    <SceneBeat window={window}>
      <div style={{ position: "relative", width: 1720, height: 900 }}>
        {/* Schema card */}
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 170,
            width: 360,
            height: 320,
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 26px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.36)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 14px",
              backgroundColor: "rgba(255,255,255,0.03)",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              your schema
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 11,
                fontWeight: 800,
                color: TONE_STYLES.cyan.main,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
                borderRadius: 999,
                padding: "2px 8px",
              }}
            >
              SENT WITH REQUEST
            </span>
          </div>
          <div
            style={{
              padding: "12px 14px",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16.5,
              lineHeight: 1.62,
              color: TOKENS.colors.textPrimary,
              whiteSpace: "pre",
            }}
          >
            {schemaLines.map((line) => (
              <div key={line}>{line}</div>
            ))}
          </div>
        </div>

        {/* Arrows & moving packets */}
        <svg
          width={1720}
          height={900}
          viewBox="0 0 1720 900"
          style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
        >
          {/* Direct pipeline link (frame 0 until layers rise) */}
          {layerSpring < 0.98 ? (
            <g opacity={1 - layerSpring}>
              <SvgLink x1={408} y1={330} x2={1322} y2={330} progress={1} tone="cyan" strokeWidth={3.5} arrow />
              <SvgPacket
                x1={408}
                y1={330}
                x2={1322}
                y2={330}
                progress={((frame % 70) / 70 + 0.01) % 1}
                tone="cyan"
                radius={8}
              />
            </g>
          ) : null}

          {/* Segmented arrows once the stack is present */}
          {layerSpring > 0.02 ? (
            <g opacity={layerSpring}>
              <SvgLink x1={408} y1={298} x2={552} y2={298} progress={1} tone="cyan" strokeWidth={3.5} arrow />
              <SvgLink x1={1168} y1={298} x2={1322} y2={298} progress={1} tone="cyan" strokeWidth={3.5} arrow />
              <SvgPacket
                x1={408}
                y1={298}
                x2={552}
                y2={298}
                progress={((frame % 44) / 44 + 0.01) % 1}
                tone="cyan"
                radius={7}
              />
              <SvgPacket
                x1={1168}
                y1={298}
                x2={1322}
                y2={298}
                progress={(((frame + 22) % 44) / 44 + 0.01) % 1}
                tone="cyan"
                radius={7}
              />
            </g>
          ) : null}
        </svg>

        {/* Three-layer stack rising between schema and response */}
        <div
          style={{
            position: "absolute",
            left: stackLeft,
            top: stackTop,
            width: stackWidth,
            display: "flex",
            flexDirection: "column",
            gap: rowGap,
            opacity: layerSpring,
            transform: `translateY(${interpolate(layerSpring, [0, 1], [70, 0])}px)`,
          }}
        >
          {LAYERS.map((layer, idx) => {
            const tone = layer.locked ? TONE_STYLES.cyan : TONE_STYLES.neutral;
            return (
              <div
                key={layer.title}
                style={{
                  position: "relative",
                  height: rowHeight,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "0 22px",
                  borderRadius: 18,
                  backgroundColor: layer.locked ? "rgba(56,189,248,0.12)" : TOKENS.colors.surface,
                  border: `1.5px solid ${layer.locked ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
                  boxShadow: layer.locked ? `0 0 30px ${TONE_STYLES.cyan.glow}` : "0 10px 22px rgba(0,0,0,0.24)",
                  opacity: layer.locked ? 1 : 0.82,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 23,
                      fontWeight: 700,
                      color: layer.locked ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                    }}
                  >
                    {layer.title}
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 600,
                      color: layer.locked ? TONE_STYLES.cyan.main : TOKENS.colors.textMuted,
                    }}
                  >
                    {layer.subtitle}
                  </span>
                </div>
                {layer.locked ? (
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.cyan.main,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TONE_STYLES.cyan.main}`,
                      borderRadius: 999,
                      padding: "5px 12px",
                    }}
                  >
                    <Lock size={14} strokeWidth={2.6} />
                    LOCKED
                  </span>
                ) : (
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.06em",
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    LAYER {3 - idx}
                  </span>
                )}
                {layer.locked ? (
                  <>
                    <span
                      style={{
                        position: "absolute",
                        left: -8,
                        top: 12,
                        bottom: 12,
                        width: 4,
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.cyan.main,
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        right: -8,
                        top: 12,
                        bottom: 12,
                        width: 4,
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.cyan.main,
                      }}
                    />
                  </>
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Response object */}
        <div
          style={{
            position: "absolute",
            left: 1330,
            top: 170,
            width: 350,
            height: 312,
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surfaceMuted,
            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
            boxShadow: `0 0 28px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.36)`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: 44,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 14px",
              backgroundColor: "rgba(255,255,255,0.03)",
              borderBottom: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              response.json
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 11,
                fontWeight: 800,
                color: TONE_STYLES.cyan.main,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1px solid ${TONE_STYLES.cyan.border}`,
                borderRadius: 999,
                padding: "2px 8px",
              }}
            >
              <Lock size={11} strokeWidth={2.8} />
              SHAPE LOCKED
            </span>
          </div>
          <div
            style={{
              padding: "16px 18px",
              display: "flex",
              flexDirection: "column",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 21,
              lineHeight: 1.78,
              whiteSpace: "pre",
            }}
          >
            <span style={{ color: TOKENS.colors.textPrimary }}>{"{"}</span>
            <span>
              {'  '}
              <span style={{ color: TONE_STYLES.cyan.main }}>"answer"</span>
              <span style={{ color: TOKENS.colors.textSecondary }}>: </span>
              <span
                style={{
                  display: "inline-block",
                  color: valuesProgress > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textPrimary,
                  transform: `translateY(${valueBob}px)`,
                  fontWeight: 800,
                }}
              >
                "42"
              </span>
              <span style={{ color: TOKENS.colors.textSecondary }}>,</span>
            </span>
            <span>
              {'  '}
              <span style={{ color: TONE_STYLES.cyan.main }}>"score"</span>
              <span style={{ color: TOKENS.colors.textSecondary }}>: </span>
              <span
                style={{
                  display: "inline-block",
                  color: valuesProgress > 0.05 ? TONE_STYLES.amber.main : TOKENS.colors.textPrimary,
                  transform: `translateY(${-valueBob}px)`,
                  fontWeight: 800,
                }}
              >
                5
              </span>
            </span>
            <span style={{ color: TOKENS.colors.textPrimary }}>{"}"}</span>
          </div>
        </div>

        {/* "model chooses values" note */}
        <div
          style={{
            position: "absolute",
            left: 1296,
            top: 512,
            width: 420,
            opacity: fadeIn(frame, valuesCue + 2, 12),
            transform: "rotate(-3deg)",
            transformOrigin: "left center",
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1,
              color: TOKENS.colors.accentWarm,
            }}
          >
            model chooses values
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              color: TOKENS.colors.textSecondary,
            }}
          >
            keys &amp; types stay rigid
          </div>
        </div>

        {/* Ghost invalid tokens dissolve before entering the response */}
        {frame >= afterwardCue
          ? GHOSTS.map((ghost, idx) => {
              const x = interpolate(ghostProgress, [0, 1], [ghost.sx, ghost.ex]);
              const y = interpolate(ghostProgress, [0, 1], [ghost.sy, ghost.ey]);
              return (
                <div
                  key={idx}
                  style={{
                    position: "absolute",
                    left: x,
                    top: y,
                    padding: "7px 14px",
                    borderRadius: 12,
                    border: `1.5px dashed ${TONE_STYLES.rose.main}`,
                    backgroundColor: TONE_STYLES.rose.bg,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    color: TONE_STYLES.rose.main,
                    opacity: ghostOpacity,
                    transform: `scale(${1 - ghostProgress * 0.25})`,
                  }}
                >
                  {ghost.token}
                </div>
              );
            })
          : null}

        {/* Provider eval bars */}
        <div
          style={{
            position: "absolute",
            left: 430,
            top: 676,
            width: 862,
            padding: "18px 24px",
            borderRadius: 20,
            backgroundColor: TOKENS.colors.surface,
            border: `1.5px solid ${TOKENS.colors.border}`,
            boxShadow: "0 16px 34px rgba(0,0,0,0.32)",
            opacity: evalSpring,
            transform: `translateY(${interpolate(evalSpring, [0, 1], [26, 0])}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
              marginBottom: 12,
            }}
          >
            OPENAI COMPLEX SCHEMA EVAL · AUG 2024
          </div>
          {[
            { label: "gpt-4o-2024-08-06 · structured outputs", pct: 100, text: "100%", tone: TONE_STYLES.cyan },
            { label: "gpt-4-0613 · older model", pct: 38, text: "< 40%", tone: TONE_STYLES.rose },
          ].map((row) => (
            <div
              key={row.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                height: 44,
              }}
            >
              <span
                style={{
                  width: 330,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                {row.label}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 24,
                  borderRadius: 999,
                  backgroundColor: "rgba(255,255,255,0.06)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${row.pct}%`,
                    height: "100%",
                    borderRadius: 999,
                    backgroundColor: row.tone.main,
                    boxShadow: `0 0 14px ${row.tone.glow}`,
                  }}
                />
              </div>
              <span
                style={{
                  width: 84,
                  textAlign: "right",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: row.tone.main,
                }}
              >
                {row.text}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SceneBeat>
  );
};

export const SchemaGapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip2 = clips[0];
  const clip3 = clips[1];
  const clip4 = clips[2];

  const beat2 = clipRange(clip2, chapter.startFrame, 0, chapter.durationInFrames);
  const beat3 = clipRange(clip3, chapter.startFrame, 0, chapter.durationInFrames);
  const beat4 = clipRange(clip4, chapter.startFrame, 0, chapter.durationInFrames);

  const plainlyCue = cueFrame(clip3, "plainly", 332, chapter.startFrame);
  const renameCue = cueFrame(clip3, "rename", 494, chapter.startFrame);
  const skipCue = cueFrame(clip3, "skip", 518, chapter.startFrame);
  const stringCue = cueFrame(clip3, "string", 571, chapter.startFrame);

  const objectiveCue = cueFrame(clip2, "objective", 197, chapter.startFrame);
  const nudgesCue = cueFrame(clip2, "nudges", 406, chapter.startFrame);
  const samplingCue = cueFrame(clip2, "sampling", 645, chapter.startFrame);

  const layerCue = cueFrame(clip4, "layer", 53, chapter.startFrame);
  const valuesCue = cueFrame(clip4, "values", 567, chapter.startFrame);
  const afterwardCue = cueFrame(clip4, "afterward", 724, chapter.startFrame);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="amber">
      <Sfx name="data-blip" from={objectiveCue} volume={0.26} />
      <Sfx name="swish" from={nudgesCue} volume={0.26} />
      <Sfx name="error-buzz" from={samplingCue + 26} volume={0.26} />

      <Sfx name="pop-in" from={plainlyCue} volume={0.28} />
      <Sfx name="error-buzz" from={renameCue} volume={0.24} />
      <Sfx name="swish" from={skipCue} volume={0.22} />
      <Sfx name="click-subtle" from={stringCue} volume={0.24} />
      <Sfx name="thud-low" from={cueFrame(clip3, "rejects", 689, chapter.startFrame)} volume={0.28} />

      <Sfx name="slide" from={layerCue} volume={0.24} />
      <Sfx name="data-blip" from={valuesCue} volume={0.24} />
      <Sfx name="success-ding" from={afterwardCue} volume={0.26} />

      <SoftConstraintsBeat
        frame={frame}
        fps={fps}
        clip={clip2}
        chapterStartFrame={chapter.startFrame}
        start={beat2.start}
        end={beat3.start}
      />
      <JsonModeBeat
        frame={frame}
        fps={fps}
        clip={clip3}
        chapterStartFrame={chapter.startFrame}
        start={beat3.start}
        end={beat4.start}
      />
      <ContractBeat
        frame={frame}
        fps={fps}
        clip={clip4}
        chapterStartFrame={chapter.startFrame}
        start={beat4.start}
        end={beat4.end}
      />
    </Stage>
  );
};
