import React from "react";
import { Check } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
import { BrandLogo } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const BYTE_TILES = ["l", "o", "w", "e", "r"];
const TILE_W = 96;
const TILE_GAP = 14;
const TILE_ROW_W = BYTE_TILES.length * TILE_W + (BYTE_TILES.length - 1) * TILE_GAP;
const TILE_START_X = (880 - TILE_ROW_W) / 2;
const tileX = (index: number) => TILE_START_X + index * (TILE_W + TILE_GAP);

const CORPUS_LINES = ["low lower lowest", "low lower lowest", "low lower lowest"];

const VOCAB_SLOTS = ["low", "er", "est"];

const SCALE_BARS: { label: string; pct: number; tone: SemanticTone }[] = [
  { label: "GPT-2 · ~50k", pct: 25, tone: "cyan" },
  { label: "cl100k · ~100k", pct: 50, tone: "amber" },
  { label: "o200k · ~200k", pct: 100, tone: "emerald" },
];

const EXAMPLE_SPLITS: { word: string; prefix: string }[] = [
  { word: "encoding", prefix: "encod" },
  { word: "tokenizing", prefix: "tokeniz" },
  { word: "decoding", prefix: "decod" },
];

const SpaceGlyph: React.FC<{ tone: SemanticTone; size?: number }> = ({ tone, size = 22 }) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        border: `2.5px solid ${t.main}`,
        borderRadius: 5,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    />
  );
};

/**
 * Chapter 03 — Byte Pair Encoding (paragraphs 3 & 4).
 *
 * Beat 3 (full-canvas busy diagram, no SectionTitle):
 *  - Frame 0 alive: corpus panel + raw text on the conveyor + vocabulary shelf slots.
 *  - On "bytes" byte tiles slide out of the corpus; "neighboring" brackets l+o with a ticking pair count.
 *  - On "combines" l+o -> lo, then lo+w -> low + merge-stack chips and a repeat loop.
 *  - On "slots" merged pieces fill vocabulary slots; on "table" the ~50k/100k/200k scale bars grow.
 *
 * Beat 4 (full-canvas busy diagram, no SectionTitle):
 *  - Frame 0 alive: giant `encoding` under a measurement ruler.
 *  - On "encoding" it splits into `encod` + `ing`; on "vocabulary" reframes into a shared shelf + reusable pieces.
 *  - On "leading" -> `token` vs `␣token` comparison + model-family chips.
 *  - On "versions" -> Claude 4.6 vs 4.7+ tokenizer bars (~+30%); on "check" -> emerald recount CheckRow.
 */
export const BpeChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip3 = clips[0];
  const clip4 = clips[1];

  const beat3 = clipRange(clip3, chapter.startFrame, 0, chapter.durationInFrames);
  const beat4 = clipRange(
    clip4,
    chapter.startFrame,
    beat3.end,
    Math.max(1, chapter.durationInFrames - beat3.end)
  );

  // Paragraph 3 cues
  const bytesCue = cueFrame(clip3, "bytes", 351, chapter.startFrame);
  const neighborCue = cueFrame(clip3, "neighboring", 459, chapter.startFrame);
  const combinesCue = cueFrame(clip3, "combines", 539, chapter.startFrame);
  const slotsCue = cueFrame(clip3, "slots", 754, chapter.startFrame);
  const rareCue = cueFrame(clip3, "rare", 800, chapter.startFrame);
  const tableCue = cueFrame(clip3, "table", 896, chapter.startFrame);

  // Paragraph 4 cues
  const encodingCue = cueFrame(clip4, "encoding", 188, chapter.startFrame);
  const vocabularyCue = cueFrame(clip4, "vocabulary", 310, chapter.startFrame);
  const leadingCue = cueFrame(clip4, "leading", 521, chapter.startFrame);
  const rulesCue = cueFrame(clip4, "rules", 595, chapter.startFrame);
  const versionsCue = cueFrame(clip4, "versions", 731, chapter.startFrame);
  const checkCue = cueFrame(clip4, "check", 756, chapter.startFrame);

  const window3 = sceneWindow(frame, beat3.start, beat3.end, {
    fadeInFrames: 0,
    fadeOutFrames: 12,
    keepAtEnd: false,
  });
  const window4 = sceneWindow(frame, Math.max(beat3.start, beat4.start - 6), beat4.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  // ---------- Beat 3 animation state ----------
  const rawOpacity = 1 - progressBetween(frame, bytesCue, bytesCue + 14);
  const merge1 = Math.min(
    1,
    springAt(frame, fps, combinesCue, { damping: 16, stiffness: 165, mass: 0.8 })
  );
  const merge2 = Math.min(
    1,
    springAt(frame, fps, combinesCue + 36, { damping: 16, stiffness: 165, mass: 0.8 })
  );
  const neighborP = Math.min(
    1,
    springAt(frame, fps, neighborCue, { damping: 17, stiffness: 155, mass: 0.85 })
  );
  const bracketFade = 1 - progressBetween(frame, combinesCue, combinesCue + 10);
  const pairCountP = progressBetween(frame, neighborCue, neighborCue + 42);
  const ping = frame >= neighborCue && frame < combinesCue ? pulse(frame, neighborCue, 45) : 0;
  const loopProgress = progressBetween(frame, combinesCue + 44, combinesCue + 96);
  const slotsP = Math.min(
    1,
    springAt(frame, fps, slotsCue, { damping: 17, stiffness: 155, mass: 0.85 })
  );
  const rareP = Math.min(
    1,
    springAt(frame, fps, rareCue, { damping: 17, stiffness: 155, mass: 0.85 })
  );
  const tableP = Math.min(
    1,
    springAt(frame, fps, tableCue, { damping: 18, stiffness: 140, mass: 0.9 })
  );
  const scanLine = (frame % 120) / 120;

  // ---------- Beat 4 animation state ----------
  const rawWordOpacity = 1 - progressBetween(frame, encodingCue, encodingCue + 8);
  const splitP = Math.min(
    1,
    springAt(frame, fps, encodingCue, { damping: 16, stiffness: 158, mass: 0.82 })
  );
  const vocabSpring = Math.min(
    1,
    springAt(frame, fps, vocabularyCue - 2, { damping: 20, stiffness: 108, mass: 0.92 })
  );
  const leadingIn = progressBetween(frame, leadingCue, leadingCue + 10);
  const leadingOut = progressBetween(frame, versionsCue - 14, versionsCue - 2);
  const leadingP = Math.min(
    1,
    springAt(frame, fps, leadingCue, { damping: 17, stiffness: 150, mass: 0.85 })
  );
  const familyChipP = Math.min(
    1,
    springAt(frame, fps, rulesCue, { damping: 17, stiffness: 155, mass: 0.82 })
  );
  const versionsIn = progressBetween(frame, versionsCue - 14, versionsCue + 2);
  const versionBarGrow = progressBetween(frame, versionsCue, versionsCue + 30);
  const checkP = Math.min(
    1,
    springAt(frame, fps, checkCue, { damping: 16, stiffness: 155, mass: 0.84 })
  );
  const versionPulse = 1 + Math.sin((frame - versionsCue) * 0.07) * 0.008;

  const rawWordScan = frame % 140;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Paragraph 3 SFX */}
      <Sfx name="slide" from={bytesCue} volume={0.22} />
      <Sfx name="click-subtle" from={neighborCue} durationInFrames={24} volume={0.22} />
      <Sfx name="magnetic-snap" from={combinesCue} volume={0.3} />
      <Sfx name="pop-in" from={slotsCue} volume={0.26} />
      <Sfx name="scale-up" from={tableCue} volume={0.24} />

      {/* Paragraph 4 SFX */}
      <Sfx name="slide" from={encodingCue} volume={0.22} />
      <Sfx name="success-ding" from={vocabularyCue} durationInFrames={32} volume={0.24} />
      <Sfx name="click-subtle" from={leadingCue} durationInFrames={24} volume={0.22} />
      <Sfx name="data-blip" from={versionsCue} volume={0.24} />
      <Sfx name="pop-in" from={checkCue} volume={0.26} />

      {/* ============================== PARAGRAPH 3: THE MERGE CONVEYOR ============================== */}
      <SceneBeat window={window3}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          {/* Internal top label */}
          <div
            style={{
              position: "absolute",
              top: 6,
              left: "50%",
              transform: "translateX(-50%)",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 18px",
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TOKENS.colors.textSecondary,
              whiteSpace: "nowrap",
            }}
          >
            byte pair encoding · one merge at a time
          </div>

          {/* Corpus panel (left) */}
          <div
            style={{
              position: "absolute",
              top: 70,
              left: 0,
              width: 340,
              height: 300,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.border}`,
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.28)",
              padding: "20px 22px",
              boxSizing: "border-box",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: TOKENS.colors.accent,
                marginBottom: 14,
              }}
            >
              <span>corpus</span>
              <span style={{ color: TOKENS.colors.textMuted }}>training text</span>
            </div>
            <div style={{ position: "relative" }}>
              {CORPUS_LINES.map((line, index) => (
                <div
                  key={`${line}-${index}`}
                  style={{
                    position: "relative",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 23,
                    fontWeight: 600,
                    lineHeight: "52px",
                    color: TOKENS.colors.textSecondary,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                  }}
                >
                  {line}
                </div>
              ))}
              {/* Gentle vertical scan highlight */}
              <div
                style={{
                  position: "absolute",
                  left: -8,
                  right: -8,
                  top: scanLine * 156,
                  height: 44,
                  borderRadius: 10,
                  backgroundColor: "rgba(56, 189, 248, 0.12)",
                  borderLeft: `3px solid ${TOKENS.colors.accent}`,
                  opacity: 0.75,
                  pointerEvents: "none",
                }}
              />
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 12,
                color: TOKENS.colors.textMuted,
                letterSpacing: "0.04em",
              }}
            >
              repeated text · low lower lowest
            </div>
          </div>

          {/* Merge stack (left, below corpus) */}
          <div
            style={{
              position: "absolute",
              top: 408,
              left: 0,
              width: 340,
              height: 230,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: TOKENS.colors.textMuted,
                marginBottom: 10,
              }}
            >
              merge stack
            </div>
            {[
              { label: "#1  l + o → lo", tone: "amber" as SemanticTone, start: combinesCue },
              {
                label: "#2  lo + w → low",
                tone: "cyan" as SemanticTone,
                start: combinesCue + 36,
              },
            ].map((chip, index) => {
              const p = Math.min(
                1,
                springAt(frame, fps, chip.start, { damping: 16, stiffness: 170, mass: 0.8 })
              );
              const ct = TONE_STYLES[chip.tone];
              return (
                <div
                  key={chip.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "13px 16px",
                    marginBottom: 10,
                    borderRadius: 14,
                    backgroundColor: ct.bg,
                    border: `1.5px solid ${ct.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: ct.main,
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [-18, 0])}px)`,
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: ct.main,
                      boxShadow: `0 0 10px ${ct.main}`,
                      opacity: index === 1 ? 0.7 : 1,
                    }}
                  />
                  {chip.label}
                </div>
              );
            })}
          </div>

          {/* Conveyor lane (center) */}
          <div
            style={{
              position: "absolute",
              top: 100,
              left: 390,
              width: 880,
              height: 430,
            }}
          >
            {/* Pair frequency badge */}
            {neighborP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  right: 26,
                  padding: "10px 18px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  boxShadow: `0 0 22px ${TONE_STYLES.amber.glow}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: neighborP,
                  transform: `translateY(${interpolate(neighborP, [0, 1], [-10, 0])}px)`,
                  display: "flex",
                  alignItems: "baseline",
                  gap: 8,
                }}
              >
                <span>count:</span>
                <AnimatedNumber
                  to={12345}
                  progress={pairCountP}
                  tone="amber"
                  size={24}
                  style={{ letterSpacing: "-0.02em" }}
                />
                <span style={{ fontSize: 12, color: TOKENS.colors.textMuted }}>illustrative</span>
              </div>
            ) : null}

            {/* Raw text strip at frame 0 (fades as byte tiles slide out) */}
            {rawOpacity > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 130,
                  left: 0,
                  width: 880,
                  height: 112,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: rawOpacity,
                }}
              >
                <div style={{ position: "relative" }}>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 54,
                      fontWeight: 800,
                      letterSpacing: "-0.02em",
                      color: TOKENS.colors.textPrimary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    low lower lowest
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      bottom: -14,
                      height: 3,
                      borderRadius: 999,
                      background: `linear-gradient(90deg, transparent, ${TOKENS.colors.accent}, transparent)`,
                      opacity: 0.7,
                    }}
                  />
                  <div
                    style={{
                      marginTop: 28,
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      color: TOKENS.colors.textMuted,
                      letterSpacing: "0.05em",
                    }}
                  >
                    raw text · not tokens yet
                  </div>
                </div>
              </div>
            ) : null}

            {/* Byte tiles row */}
            {BYTE_TILES.map((tile, index) => {
              const tileP = Math.min(
                1,
                springAt(frame, fps, bytesCue + index * 4, {
                  damping: 16,
                  stiffness: 170,
                  mass: 0.78,
                })
              );
              if (tileP <= 0.01) {
                return null;
              }
              const isMergedPair = index === 0 || index === 1;
              const isW = index === 2;
              const visibleOpacity = isMergedPair
                ? tileP * (1 - merge1)
                : isW
                  ? tileP * (1 - merge2)
                  : tileP;
              if (visibleOpacity <= 0.01) {
                return null;
              }
              return (
                <div
                  key={tile}
                  style={{
                    position: "absolute",
                    top: 130,
                    left: tileX(index),
                    width: TILE_W,
                    height: 104,
                    borderRadius: 18,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: "0 12px 24px rgba(0, 0, 0, 0.26)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 52,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    opacity: visibleOpacity,
                    transform: `translateX(${interpolate(tileP, [0, 1], [-340, 0])}px) scale(${interpolate(
                      tileP,
                      [0, 1],
                      [0.86, 1]
                    )})`,
                  }}
                >
                  {tile}
                </div>
              );
            })}

            {/* Neighboring amber bracket around l + o */}
            {neighborP > 0.01 && bracketFade > 0.01 ? (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: 108,
                    left: tileX(0) - 10,
                    width: 2 * TILE_W + TILE_GAP + 20,
                    height: 24,
                    borderTop: `3px solid ${TOKENS.colors.accentWarm}`,
                    borderLeft: `3px solid ${TOKENS.colors.accentWarm}`,
                    borderRight: `3px solid ${TOKENS.colors.accentWarm}`,
                    borderRadius: "14px 14px 0 0",
                    opacity: Math.min(1, neighborP) * bracketFade,
                    boxShadow: `0 -2px 16px ${TOKENS.colors.accentWarmGlow}`,
                  }}
                />
                {ping > 0 && ping < 1 ? (
                  <div
                    style={{
                      position: "absolute",
                      top: 120,
                      left: tileX(0) - 8 - ping * 14,
                      width: 2 * TILE_W + TILE_GAP + 16 + ping * 28,
                      height: 124 + ping * 28,
                      borderRadius: 24,
                      border: `2px solid ${TOKENS.colors.accentWarm}`,
                      opacity: (1 - ping) * 0.55,
                      pointerEvents: "none",
                    }}
                  />
                ) : null}
              </>
            ) : null}

            {/* Merged `lo` tile */}
            {merge1 > 0.01 && merge2 < 0.99 ? (
              <div
                style={{
                  position: "absolute",
                  top: 130,
                  left: tileX(0),
                  width: 2 * TILE_W + TILE_GAP,
                  height: 104,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}, 0 12px 24px rgba(0, 0, 0, 0.26)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 54,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                  opacity: merge1 * (1 - merge2),
                  transform: `scale(${interpolate(merge1, [0, 1], [0.86, 1])})`,
                }}
              >
                lo
              </div>
            ) : null}

            {/* Merged `low` tile */}
            {merge2 > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 130,
                  left: tileX(0),
                  width: 3 * TILE_W + 2 * TILE_GAP,
                  height: 104,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2px solid ${TONE_STYLES.cyan.border}`,
                  boxShadow: `0 0 30px ${TOKENS.colors.accentGlow}, 0 12px 24px rgba(0, 0, 0, 0.26)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 54,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  opacity: merge2,
                  transform: `scale(${interpolate(merge2, [0, 1], [0.88, 1])})`,
                }}
              >
                low
              </div>
            ) : null}

            {/* Conveyor belt track */}
            <div
              style={{
                position: "absolute",
                top: 286,
                left: 30,
                width: 820,
                height: 46,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
                overflow: "hidden",
              }}
            >
              <svg width={820} height={46} viewBox="0 0 820 46">
                <line
                  x1={14}
                  y1={23}
                  x2={806}
                  y2={23}
                  stroke={TOKENS.colors.accent}
                  strokeOpacity={0.55}
                  strokeWidth={3}
                  strokeLinecap="round"
                  strokeDasharray="12 14"
                  strokeDashoffset={-((frame * 2) % 26)}
                />
                {[40, 200, 360, 520, 680, 780].map((cx) => (
                  <circle
                    key={cx}
                    cx={cx}
                    cy={23}
                    r={12}
                    fill={TOKENS.colors.surfaceElevated}
                    stroke={TOKENS.colors.borderStrong}
                    strokeWidth={2}
                  />
                ))}
              </svg>
            </div>

            {/* Repeat-loop arrow along the lane */}
            <div
              style={{
                position: "absolute",
                top: 340,
                left: 0,
                width: 880,
                height: 88,
                opacity: Math.min(1, loopProgress),
              }}
            >
              <svg width={880} height={88} viewBox="0 0 880 88" style={{ overflow: "visible" }}>
                <SvgPathDraw
                  d="M 700 16 C 610 76, 270 76, 180 18"
                  progress={loopProgress}
                  tone="amber"
                  strokeWidth={4}
                />
                {loopProgress > 0.85 ? (
                  <polygon
                    points="180,18 196,20 188,32"
                    fill={TOKENS.colors.accentWarm}
                    opacity={(loopProgress - 0.85) / 0.15}
                  />
                ) : null}
                <text
                  x={440}
                  y={82}
                  textAnchor="middle"
                  fill={TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={16}
                  fontWeight={700}
                >
                  repeat the merge · tens of thousands of times
                </text>
              </svg>
            </div>
          </div>

          {/* Vocabulary shelf (right) */}
          <div
            style={{
              position: "absolute",
              top: 60,
              left: 1320,
              width: 440,
              height: 520,
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              boxShadow: "0 14px 32px rgba(0, 0, 0, 0.28)",
              padding: "22px 24px",
              boxSizing: "border-box",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                vocabulary
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 12,
                  color: TOKENS.colors.textMuted,
                }}
              >
                fixed token table
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {VOCAB_SLOTS.map((slot, index) => {
                const fillP = Math.min(
                  1,
                  springAt(frame, fps, slotsCue + index * 6, {
                    damping: 16,
                    stiffness: 168,
                    mass: 0.8,
                  })
                );
                const slotPulse = frame >= slotsCue ? 1 + Math.sin((frame - slotsCue) * 0.06 + index) * 0.008 : 1;
                return (
                  <div
                    key={slot}
                    style={{
                      position: "relative",
                      height: 92,
                      borderRadius: 18,
                      border: `2px dashed ${TONE_STYLES.emerald.border}`,
                      backgroundColor: "rgba(52, 211, 153, 0.04)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: `inset 0 0 24px ${TONE_STYLES.emerald.glow}`,
                      overflow: "hidden",
                    }}
                  >
                    {/* Empty slot marker */}
                    <span
                      style={{
                        position: "absolute",
                        left: 16,
                        width: 10,
                        height: 10,
                        borderRadius: 999,
                        backgroundColor: TOKENS.colors.accentEmerald,
                        boxShadow: `0 0 12px ${TOKENS.colors.accentEmerald}`,
                        opacity: 0.55,
                      }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        color: TOKENS.colors.textMuted,
                        opacity: 1 - fillP,
                      }}
                    >
                      slot {index + 1}
                    </span>
                    {fillP > 0.01 ? (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          opacity: fillP,
                          transform: `scale(${interpolate(fillP, [0, 1], [0.82, 1]) * slotPulse})`,
                        }}
                      >
                        <span
                          style={{
                            padding: "12px 26px",
                            borderRadius: 14,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `2px solid ${TONE_STYLES.emerald.border}`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 34,
                            fontWeight: 800,
                            color: TOKENS.colors.accentEmerald,
                          }}
                        >
                          {slot}
                        </span>
                        <span
                          style={{
                            width: 30,
                            height: 30,
                            borderRadius: 999,
                            backgroundColor: TOKENS.colors.accentEmerald,
                            display: "inline-flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Check size={19} strokeWidth={3.2} color={TOKENS.colors.background} />
                        </span>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            {/* Rare word stays split */}
            {rareP > 0.01 ? (
              <div
                style={{
                  marginTop: 18,
                  padding: "14px 16px",
                  borderRadius: 16,
                  backgroundColor: "rgba(251, 113, 133, 0.06)",
                  border: `1.5px dashed ${TONE_STYLES.rose.border}`,
                  opacity: rareP,
                  transform: `translateY(${interpolate(rareP, [0, 1], [12, 0])}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.accentRose,
                    marginBottom: 10,
                  }}
                >
                  rare word → smaller pieces
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {["token", "izer"].map((piece) => (
                    <span
                      key={piece}
                      style={{
                        padding: "8px 14px",
                        borderRadius: 10,
                        backgroundColor: TOKENS.colors.surfaceMuted,
                        border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {piece}
                    </span>
                  ))}
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 26,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                      marginLeft: 4,
                    }}
                  >
                    stays split
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          {/* Vocabulary scale bars (bottom strip) */}
          {tableP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 620,
                left: 20,
                width: 1720,
                height: 214,
                opacity: tableP,
                transform: `translateY(${interpolate(tableP, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 12,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  vocabulary scale · fixed token table
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  OpenAI encodings · tiktoken source
                </span>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {SCALE_BARS.map((bar, index) => {
                  const grow = progressBetween(frame, tableCue + index * 10, tableCue + 42 + index * 10);
                  const bt = TONE_STYLES[bar.tone];
                  return (
                    <div
                      key={bar.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 22,
                      }}
                    >
                      <span
                        style={{
                          width: 260,
                          flexShrink: 0,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 23,
                          fontWeight: 800,
                          color: bt.main,
                        }}
                      >
                        {bar.label}
                      </span>
                      <div
                        style={{
                          flex: 1,
                          height: 32,
                          borderRadius: 999,
                          backgroundColor: "rgba(255, 255, 255, 0.06)",
                          border: `1px solid ${TOKENS.colors.border}`,
                          overflow: "hidden",
                        }}
                      >
                        <div
                          style={{
                            width: `${bar.pct * grow}%`,
                            height: "100%",
                            borderRadius: 999,
                            background: `linear-gradient(90deg, ${bt.main}AA, ${bt.main})`,
                            boxShadow: `0 0 20px ${bt.glow}`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ============================== PARAGRAPH 4: REAL SPLITS & SHIFTING COUNTS ============================== */}
      <SceneBeat window={window4}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          {/* Internal caption */}
          <div
            style={{
              position: "absolute",
              top: 6,
              left: "50%",
              transform: "translateX(-50%)",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "7px 18px",
              borderRadius: 999,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: TOKENS.colors.textSecondary,
              whiteSpace: "nowrap",
            }}
          >
            how real text splits
          </div>

          {/* ---------- Phase A: encoding -> encod + ing -> reusable pieces ---------- */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - leadingIn,
              transform: `translateY(${leadingIn * -12}px)`,
            }}
          >
            {/* Ruler above the opening word */}
            {rawWordOpacity > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 312,
                  left: "50%",
                  width: 680,
                  marginLeft: -340,
                  opacity: rawWordOpacity,
                }}
              >
                <svg width={680} height={54} viewBox="0 0 680 54" style={{ overflow: "visible" }}>
                  <line
                    x1={0}
                    y1={40}
                    x2={680}
                    y2={40}
                    stroke={TOKENS.colors.textMuted}
                    strokeWidth={2}
                    strokeDasharray="6 6"
                  />
                  {Array.from({ length: 9 }).map((_, index) => (
                    <g key={index}>
                      <line
                        x1={index * 85}
                        y1={index % 2 === 0 ? 18 : 28}
                        x2={index * 85}
                        y2={40}
                        stroke={TOKENS.colors.textSecondary}
                        strokeWidth={2}
                      />
                      <text
                        x={index * 85}
                        y={12}
                        textAnchor={index === 0 ? "start" : index === 8 ? "end" : "middle"}
                        fill={TOKENS.colors.textMuted}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={12}
                        fontWeight={600}
                      >
                        {index}
                      </text>
                    </g>
                  ))}
                  {/* Scanning caret along the ruler */}
                  <line
                    x1={((rawWordScan % 140) / 140) * 680}
                    y1={8}
                    x2={((rawWordScan % 140) / 140) * 680}
                    y2={46}
                    stroke={TOKENS.colors.accent}
                    strokeWidth={3}
                    opacity={0.75}
                  />
                </svg>
              </div>
            ) : null}

            {/* Giant opening word `encoding` */}
            {rawWordOpacity > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 382,
                  left: 0,
                  width: 1760,
                  display: "flex",
                  justifyContent: "center",
                  opacity: rawWordOpacity,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 128,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.1,
                  }}
                >
                  encoding
                </span>
              </div>
            ) : null}

            {/* Split tiles: encod + ing, gliding left on "vocabulary" */}
            {splitP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 364,
                  left: 0,
                  width: 1760,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 18,
                    transform: `translateX(${interpolate(vocabSpring, [0, 1], [0, -560])}px) scale(${interpolate(
                      vocabSpring,
                      [0, 1],
                      [1, 0.74]
                    )})`,
                    transformOrigin: "center center",
                  }}
                >
                  {[
                    { text: "encod", tone: "cyan" as SemanticTone, delay: 0 },
                    { text: "ing", tone: "amber" as SemanticTone, delay: 6 },
                  ].map((tile, index) => {
                    const tp = Math.min(
                      1,
                      springAt(frame, fps, encodingCue + tile.delay, {
                        damping: 16,
                        stiffness: 168,
                        mass: 0.8,
                      })
                    );
                    const checkP = Math.min(
                      1,
                      springAt(frame, fps, vocabularyCue + index * 6, {
                        damping: 16,
                        stiffness: 172,
                        mass: 0.78,
                      })
                    );
                    const tt = TONE_STYLES[tile.tone];
                    return (
                      <div
                        key={tile.text}
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 18,
                          opacity: tp,
                          transform: `translateY(${interpolate(tp, [0, 1], [26, 0])}px) scale(${interpolate(
                            tp,
                            [0, 1],
                            [0.86, 1]
                          )})`,
                        }}
                      >
                        <div
                          style={{
                            padding: "22px 30px",
                            borderRadius: 24,
                            backgroundColor: tt.bg,
                            border: `2.5px solid ${tt.border}`,
                            boxShadow: `0 0 32px ${tt.glow}, 0 16px 32px rgba(0, 0, 0, 0.28)`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 116,
                            fontWeight: 800,
                            lineHeight: 1.05,
                            letterSpacing: "-0.03em",
                            color: tt.main,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {tile.text}
                        </div>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "8px 16px",
                            borderRadius: 999,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 18,
                            fontWeight: 700,
                            color: TOKENS.colors.accentEmerald,
                            opacity: checkP,
                            transform: `translateY(${interpolate(checkP, [0, 1], [8, 0])}px)`,
                          }}
                        >
                          <Check size={18} strokeWidth={3.2} />
                          in vocabulary
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Footnote under split row */}
            <div
              style={{
                position: "absolute",
                top: 710,
                left: 0,
                width: 1760,
                display: "flex",
                justifyContent: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                color: TOKENS.colors.textMuted,
                opacity: Math.min(1, splitP) * 0.95,
              }}
            >
              example split from tiktoken BPE · illustrative
            </div>

            {/* Shared vocabulary shelf label once reframed */}
            {vocabSpring > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 660,
                  left: 0,
                  width: 640,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                  opacity: vocabSpring,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  shared vocabulary
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  known pieces, reused
                </span>
              </div>
            ) : null}

            {/* Right: reusable pieces with shared `ing` */}
            {vocabSpring > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 298,
                  left: 760,
                  width: 920,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.accentEmerald,
                    marginBottom: 8,
                    opacity: vocabSpring,
                  }}
                >
                  reusable pieces
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    color: TOKENS.colors.textMuted,
                    marginBottom: 22,
                    opacity: vocabSpring,
                  }}
                >
                  even unseen words assemble from known tokens · illustrative splits
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {EXAMPLE_SPLITS.map((item, index) => {
                    const p = Math.min(
                      1,
                      springAt(frame, fps, vocabularyCue + 10 + index * 18, {
                        damping: 16,
                        stiffness: 168,
                        mass: 0.8,
                      })
                    );
                    if (p <= 0.01) {
                      return null;
                    }
                    const ingGlow = 0.4 + 0.6 * Math.abs(Math.sin((frame - vocabularyCue) * 0.05 + index));
                    return (
                      <div
                        key={item.word}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 700,
                            color: TOKENS.colors.textMuted,
                            width: 32,
                          }}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          style={{
                            padding: "10px 18px",
                            borderRadius: 12,
                            backgroundColor: TONE_STYLES.cyan.bg,
                            border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 32,
                            fontWeight: 800,
                            color: TOKENS.colors.accent,
                            minWidth: 196,
                            textAlign: "center",
                          }}
                        >
                          {item.prefix}
                        </span>
                        <span
                          style={{
                            padding: "10px 22px",
                            borderRadius: 12,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `2px solid ${TOKENS.colors.accentEmerald}`,
                            boxShadow: `0 0 ${14 + ingGlow * 20}px ${TOKENS.colors.accentEmeraldGlow}`,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 32,
                            fontWeight: 800,
                            color: TOKENS.colors.accentEmerald,
                          }}
                        >
                          ing
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            color: TOKENS.colors.textMuted,
                          }}
                        >
                          {item.word}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          {/* ---------- Phase B: leading space + model families ---------- */}
          {leadingIn > 0.01 && leadingOut < 0.99 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: Math.min(leadingIn, 1 - leadingOut),
                transform: `translateY(${interpolate(leadingIn, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 220,
                  left: 0,
                  width: 1760,
                  display: "flex",
                  justifyContent: "center",
                  gap: 60,
                }}
              >
                {[
                  {
                    tone: "cyan" as SemanticTone,
                    leadingSpace: false,
                    label: "no leading space",
                    delay: 0,
                  },
                  {
                    tone: "amber" as SemanticTone,
                    leadingSpace: true,
                    label: "leading space rides along",
                    delay: 5,
                  },
                ].map((item) => {
                  const p = Math.min(
                    1,
                    springAt(frame, fps, leadingCue + item.delay, {
                      damping: 17,
                      stiffness: 155,
                      mass: 0.84,
                    })
                  );
                  const t = TONE_STYLES[item.tone];
                  return (
                    <div
                      key={item.label}
                      style={{
                        width: 640,
                        padding: "34px 36px 26px",
                        borderRadius: 26,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${t.border}`,
                        boxShadow: `0 0 32px ${t.glow}, 0 16px 36px rgba(0, 0, 0, 0.3)`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 20,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px) scale(${interpolate(
                          p,
                          [0, 1],
                          [0.94, 1]
                        )})`,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 16,
                          padding: "22px 34px",
                          borderRadius: 18,
                          backgroundColor: t.bg,
                          border: `2px solid ${t.main}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 68,
                          fontWeight: 800,
                          color: t.main,
                          lineHeight: 1.05,
                        }}
                      >
                        {item.leadingSpace ? (
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              padding: "6px 8px",
                              borderRadius: 12,
                              backgroundColor: "rgba(245, 158, 11, 0.2)",
                              border: `2px dashed ${t.main}`,
                            }}
                          >
                            <SpaceGlyph tone={item.tone} size={30} />
                          </span>
                        ) : null}
                        <span>token</span>
                      </div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 700,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {item.label}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 536,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  opacity: leadingP,
                  transform: `translateY(${interpolate(leadingP, [0, 1], [10, 0])}px)`,
                }}
              >
                leading space often rides with the token
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 644,
                  left: 0,
                  width: 1760,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: TOKENS.colors.textMuted,
                    opacity: Math.min(1, familyChipP),
                  }}
                >
                  rules differ by family
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 26,
                    opacity: Math.min(1, familyChipP),
                    transform: `translateY(${interpolate(familyChipP, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "13px 22px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 700,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    <BrandLogo name="openai" size={26} />
                    OpenAI encodings
                  </div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "13px 22px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    <BrandLogo name="claude" size={26} />
                    Claude tokenizer
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* ---------- Phase C: model versions (+30%) + recount CheckRow ---------- */}
          {versionsIn > 0.01 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: versionsIn,
                transform: `translateY(${interpolate(versionsIn, [0, 1], [18, 0])}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 180,
                  left: 0,
                  width: 1760,
                  display: "flex",
                  justifyContent: "center",
                  gap: 36,
                }}
              >
                {/* Claude 4.6 & earlier */}
                <div
                  style={{
                    width: 700,
                    padding: "28px 32px",
                    borderRadius: 26,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: "0 16px 36px rgba(0, 0, 0, 0.3)",
                    boxSizing: "border-box",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: TOKENS.colors.textMuted,
                      marginBottom: 8,
                    }}
                  >
                    Claude 4.6 &amp; earlier
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      marginBottom: 22,
                    }}
                  >
                    Same text · baseline tokenizer
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 300 * versionBarGrow,
                        height: "100%",
                        borderRadius: 14,
                        background: `linear-gradient(90deg, ${TOKENS.colors.accent}AA, ${TOKENS.colors.accent})`,
                        boxShadow: `0 0 22px ${TOKENS.colors.accentGlow}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 26,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    ×1.0 tokens
                  </div>
                </div>

                {/* Claude 4.7+ / Mythos · Fable 5.x */}
                <div
                  style={{
                    width: 700,
                    padding: "28px 32px",
                    borderRadius: 26,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.rose.border}`,
                    boxShadow: `0 0 34px ${TONE_STYLES.rose.glow}, 0 16px 36px rgba(0, 0, 0, 0.3)`,
                    boxSizing: "border-box",
                    transform: `scale(${versionPulse})`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      Claude 4.7+ / Mythos · Fable 5.x
                    </span>
                    <Pill tone="rose" size="sm">
                      ≈ +30% tokens
                    </Pill>
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      marginBottom: 22,
                    }}
                  >
                    Same text · newer tokenizer
                  </div>
                  <div
                    style={{
                      position: "relative",
                      height: 54,
                      borderRadius: 16,
                      backgroundColor: "rgba(255, 255, 255, 0.05)",
                      border: `1px solid ${TOKENS.colors.border}`,
                      overflow: "hidden",
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 390 * versionBarGrow,
                        height: "100%",
                        borderRadius: 14,
                        background: `linear-gradient(90deg, ${TOKENS.colors.accentRose}, ${TOKENS.colors.accentWarm})`,
                        boxShadow: `0 0 24px ${TOKENS.colors.accentRoseGlow}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 14,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 26,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    ×1.3 tokens
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  top: 536,
                  left: 0,
                  width: 1760,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  color: TOKENS.colors.textMuted,
                }}
              >
                Anthropic docs · Dec 2026 · illustrative token bars
              </div>

              {/* Recount CheckRow banner on "check" */}
              {checkP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    top: 618,
                    left: 140,
                    width: 1480,
                    opacity: checkP,
                    transform: `translateY(${interpolate(checkP, [0, 1], [24, 0])}px) scale(${interpolate(
                      checkP,
                      [0, 1],
                      [0.96, 1]
                    )})`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                      padding: "22px 28px",
                      borderRadius: 20,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `2px solid ${TOKENS.colors.accentEmerald}`,
                      boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}, 0 16px 36px rgba(0, 0, 0, 0.3)`,
                    }}
                  >
                    <span
                      style={{
                        width: 44,
                        height: 44,
                        borderRadius: 14,
                        backgroundColor: TOKENS.colors.accentEmerald,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <Check size={28} strokeWidth={3.2} color={TOKENS.colors.background} />
                    </span>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 30,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        Recount with the target tokenizer — don&apos;t reuse old estimates
                      </div>
                      <div
                        style={{
                          marginTop: 6,
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                        }}
                      >
                        {["tiktoken", "count_tokens API"].map((api) => (
                          <span
                            key={api}
                            style={{
                              padding: "5px 12px",
                              borderRadius: 999,
                              backgroundColor: TOKENS.colors.surfaceMuted,
                              border: `1px solid ${TOKENS.colors.borderStrong}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 16,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                            }}
                          >
                            {api}
                          </span>
                        ))}
                      </div>
                    </div>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: TOKENS.colors.accentEmerald,
                        padding: "6px 14px",
                        borderRadius: 999,
                        backgroundColor: "rgba(19, 27, 46, 0.7)",
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                      }}
                    >
                      TARGETED
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
