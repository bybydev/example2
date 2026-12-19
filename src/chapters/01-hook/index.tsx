import React from "react";
import { Check, X } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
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

type BrokenLine = {
  text: string;
  defect?: string;
  fence?: boolean;
};

const BROKEN_LINES: BrokenLine[] = [
  { text: "```json", defect: "markdown fence", fence: true },
  { text: "{" },
  { text: '  "name": "Ada",' },
  { text: '  "price": 49.99,' },
  { text: '  "tags": ["llm", "json"],', defect: "trailing comma" },
  { text: '  "confidence": 0.99', defect: "invented field" },
  { text: "}" },
  { text: "```", defect: "markdown fence", fence: true },
];

const CLEAN_LINES: string[] = [
  "{",
  '  "name": "Ada",',
  '  "price": 49.99,',
  '  "tags": ["llm", "json"]',
  "}",
];

const CANDIDATES: { token: string; initial: number; valid: boolean }[] = [
  { token: '"name"', initial: 0.46, valid: true },
  { token: '"price"', initial: 0.31, valid: true },
  { token: "{", initial: 0.18, valid: true },
  { token: '"confidence"', initial: 0.11, valid: false },
  { token: "```json", initial: 0.08, valid: false },
  { token: ",", initial: 0.07, valid: false },
];

const CARD_W = 760;
const CARD_H = 360;
const CARD_TOP = 96;
const CHIP_W = 212;
const CHIP_GAP = 18;
const CHIP_ROW_TOP = 640;

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const fencesCue = cueFrame(clip, "fences", 136, chapter.startFrame);
  const maskCue = cueFrame(clip, "mask", 406, chapter.startFrame);
  const zeroCue = cueFrame(clip, "zero", 604, chapter.startFrame);
  const pathCue = cueFrame(clip, "path", 713, chapter.startFrame);

  // Frame 0 must stay visually alive (broken card already centered under the opening line).
  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const snap = springAt(frame, fps, pathCue, { damping: 16, stiffness: 180, mass: 0.7 });
  const zeroProgress = progressBetween(frame, zeroCue, zeroCue + 20);
  const lensProgress = progressBetween(frame, maskCue, maskCue + 40);
  const lensOpacity =
    fadeIn(frame, maskCue, 6) * (1 - progressBetween(frame, maskCue + 42, maskCue + 60));

  // Glitch jitter right on the "fences" cue.
  const fencesDt = frame - fencesCue;
  const jitterActive = fencesDt >= 0 && fencesDt < 16;
  const jitterX = jitterActive ? Math.sin(fencesDt * 2.7) * 7 * (1 - fencesDt / 16) : 0;
  const jitterY = jitterActive ? Math.cos(fencesDt * 3.3) * 4 * (1 - fencesDt / 16) : 0;
  const fencePulse = fencesDt >= 0 ? Math.max(0, 1 - fencesDt / 20) : 0;

  const cardLeft = (1720 - CARD_W) / 2 + interpolate(snap, [0, 1], [0, -280]);
  const cardTransform = `translate(${jitterX}px, ${jitterY}px)`;
  const lensTop = interpolate(lensProgress, [0, 1], [CARD_TOP - 68, CARD_TOP + CARD_H + 8]);

  const rowLeft = (1720 - (CANDIDATES.length * CHIP_W + (CANDIDATES.length - 1) * CHIP_GAP)) / 2;
  const scanStart = maskCue + 40;
  const scanSlot = Math.floor((frame - scanStart) / 28);
  const scanIndex = scanSlot >= 0 && scanSlot < CANDIDATES.length ? scanSlot : -1;
  const chipsOpacity = 1 - snap;
  const invalidStart = rowLeft + 3 * (CHIP_W + CHIP_GAP);

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="glitch-short" from={fencesCue} volume={0.3} />
      <Sfx name="power-down" from={maskCue} durationInFrames={28} volume={0.24} />
      <Sfx name="magnetic-snap" from={pathCue} volume={0.32} />
      <Sfx name="success-ding" from={pathCue + 8} durationInFrames={30} volume={0.26} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: 1720, height: 900 }}>
          {/* Broken response card */}
          <div
            style={{
              position: "absolute",
              left: cardLeft,
              top: CARD_TOP,
              width: CARD_W,
              height: CARD_H,
              transform: cardTransform,
              opacity: 1 - snap,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.rose.border}`,
              borderRadius: 20,
              boxShadow: `0 0 30px ${TONE_STYLES.rose.glow}, 0 18px 40px rgba(0,0,0,0.42)`,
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
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ display: "flex", gap: 6 }}>
                  {[TOKENS.colors.accentRose, TOKENS.colors.accentWarm, TOKENS.colors.accentEmerald].map(
                    (color) => (
                      <span
                        key={color}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: color,
                          opacity: 0.75,
                        }}
                      />
                    )
                  )}
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  response.json
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TONE_STYLES.rose.main,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1px solid ${TONE_STYLES.rose.border}`,
                  borderRadius: 999,
                  padding: "3px 10px",
                }}
              >
                UNCONSTRAINED
              </span>
            </div>
            <div style={{ padding: "12px 18px", display: "flex", flexDirection: "column" }}>
              {BROKEN_LINES.map((line, idx) => {
                const defect = Boolean(line.defect);
                const fenceBg = line.fence
                  ? `rgba(251, 113, 133, ${0.1 + fencePulse * 0.24})`
                  : defect
                    ? "rgba(251, 113, 133, 0.1)"
                    : "transparent";
                return (
                  <div
                    key={`${idx}-${line.text}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 12,
                      height: 33,
                      padding: "0 10px",
                      borderRadius: 8,
                      background: fenceBg,
                      borderLeft: defect ? `3px solid ${TONE_STYLES.rose.main}` : "3px solid transparent",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 21,
                        lineHeight: 1.55,
                        color: defect ? TONE_STYLES.rose.main : TOKENS.colors.textPrimary,
                        whiteSpace: "pre",
                      }}
                    >
                      {line.text}
                    </span>
                    {line.defect ? (
                      <span
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 5,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 12,
                          fontWeight: 700,
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          color: TONE_STYLES.rose.main,
                          backgroundColor: TONE_STYLES.rose.bg,
                          border: `1px solid ${TONE_STYLES.rose.border}`,
                          borderRadius: 999,
                          padding: "2px 8px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <X size={11} strokeWidth={3} />
                        {line.defect}
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clean, schema-valid card */}
          <div
            style={{
              position: "absolute",
              left: cardLeft,
              top: CARD_TOP,
              width: CARD_W,
              height: CARD_H,
              transform: `${cardTransform} scale(${interpolate(snap, [0, 1], [0.96, 1])})`,
              transformOrigin: "center center",
              opacity: snap,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              borderRadius: 20,
              boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0,0,0,0.42)`,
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
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span style={{ display: "flex", gap: 6 }}>
                  {[TOKENS.colors.accentRose, TOKENS.colors.accentWarm, TOKENS.colors.accentEmerald].map(
                    (color) => (
                      <span
                        key={color}
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: color,
                          opacity: 0.75,
                        }}
                      />
                    )
                  )}
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  response.json
                </span>
              </div>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TONE_STYLES.cyan.main,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  borderRadius: 999,
                  padding: "3px 10px",
                }}
              >
                <Check size={13} strokeWidth={3} />
                SCHEMA-VALID
              </span>
            </div>
            <div
              style={{
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                lineHeight: 1.6,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "pre",
              }}
            >
              {CLEAN_LINES.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </div>
          </div>

          {/* Sweeping token-mask lens */}
          {lensOpacity > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: (1720 - CARD_W) / 2 - 34,
                top: lensTop,
                width: CARD_W + 68,
                height: 58,
                borderRadius: 14,
                border: `1.5px solid ${TONE_STYLES.cyan.main}`,
                background: `linear-gradient(90deg, rgba(56,189,248,0.22), rgba(56,189,248,0.1) 70%, rgba(56,189,248,0.22)), repeating-linear-gradient(90deg, rgba(56,189,248,0.45) 0 1px, transparent 1px 22px)`,
                boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}, inset 0 0 18px rgba(56,189,248,0.25)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 16px",
                opacity: lensOpacity,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                DECODER MASK
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TONE_STYLES.cyan.main,
                }}
              >
                keep only grammar-valid next tokens
              </span>
            </div>
          ) : null}

          {/* Candidate token probabilities */}
          <div
            style={{
              position: "absolute",
              left: rowLeft,
              top: CHIP_ROW_TOP,
              display: "flex",
              gap: CHIP_GAP,
              opacity: chipsOpacity,
            }}
          >
            {CANDIDATES.map((cand, idx) => {
              const tone = cand.valid ? TONE_STYLES.cyan : TONE_STYLES.rose;
              const prob = cand.valid ? cand.initial : cand.initial * (1 - zeroProgress);
              const barWidth = Math.max(0, Math.min(100, (prob / 0.5) * 100));
              const scanned = idx === scanIndex;
              const zeroed = !cand.valid && zeroProgress > 0.85;
              return (
                <div
                  key={cand.token}
                  style={{
                    width: CHIP_W,
                    padding: "14px 16px",
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px ${zeroed ? "dashed" : "solid"} ${
                      zeroed ? "rgba(251,113,133,0.45)" : scanned ? TOKENS.colors.textPrimary : tone.border
                    }`,
                    boxShadow: scanned ? `0 0 22px ${tone.glow}` : "0 12px 24px rgba(0,0,0,0.28)",
                    transform: scanned ? "translateY(-5px)" : "translateY(0px)",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: zeroed ? TOKENS.colors.textMuted : tone.main,
                      textDecoration: zeroed ? "line-through" : "none",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cand.token}
                  </div>
                  <div
                    style={{
                      marginTop: 12,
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
                        boxShadow: `0 0 12px ${tone.glow}`,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      marginTop: 8,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: zeroed ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
                    }}
                  >
                    p = {prob.toFixed(2)}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Masked-to-zero rail under the invalid candidates */}
          <div
            style={{
              position: "absolute",
              left: invalidStart,
              top: CHIP_ROW_TOP + 138,
              width: 3 * CHIP_W + 2 * CHIP_GAP,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingTop: 8,
              borderTop: `1.5px dashed ${TONE_STYLES.rose.main}`,
              opacity: zeroProgress * chipsOpacity,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.06em",
                color: TOKENS.colors.textSecondary,
              }}
            >
              INVALID NEXT TOKENS
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                color: TONE_STYLES.rose.main,
              }}
            >
              probability = 0.00
            </span>
          </div>

          {/* Path to 200 OK */}
          <svg
            width={280}
            height={280}
            viewBox="0 0 280 280"
            style={{ position: "absolute", left: 926, top: 120, overflow: "visible" }}
          >
            <SvgPathDraw
              d="M 0 160 C 70 70, 150 55, 228 118"
              progress={snap}
              tone="cyan"
              strokeWidth={5}
            />
            {snap > 0.92 ? (
              <circle cx={232} cy={122} r={8} fill={TONE_STYLES.cyan.main} />
            ) : null}
          </svg>

          <div
            style={{
              position: "absolute",
              left: 1170,
              top: 166,
              opacity: snap,
              transform: `scale(${interpolate(snap, [0, 1], [0.82, 1])})`,
              transformOrigin: "left center",
            }}
          >
            <div
              style={{
                padding: "22px 32px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.emerald.main}`,
                boxShadow: `0 0 38px ${TONE_STYLES.emerald.glow}, 0 16px 34px rgba(0,0,0,0.35)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Check size={38} strokeWidth={3.2} color={TONE_STYLES.emerald.main} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 52,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.02em",
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  200 OK
                </span>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textSecondary,
                }}
              >
                SCHEMA-VALID · GRAMMAR SATISFIED
              </div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              left: 1136,
              top: 396,
              width: 500,
              opacity: fadeIn(frame, pathCue + 4, 10),
              transform: "rotate(-3deg)",
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1.1,
              color: TOKENS.colors.accentWarm,
            }}
          >
            the only valid next token
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
