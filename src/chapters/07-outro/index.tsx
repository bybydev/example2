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
import { OutroScene } from "../../ui/OutroScene";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const popStyle = (
  frame: number,
  fps: number,
  start: number,
  dy = 18,
  scaleFrom = 0.95
): React.CSSProperties => {
  const p = springAt(frame, fps, start, { damping: 15, stiffness: 170, mass: 0.8 });
  return {
    opacity: Math.min(1, Math.max(0, p)),
    transform: `translateY(${interpolate(p, [0, 1], [dy, 0])}px) scale(${interpolate(
      p,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const ROW_TOPS = [0, 166, 332] as const;
const RULE_TOP_OFFSET = 154;

const RowLabel: React.FC<{
  index: string;
  title: string;
  subtitle: string;
  tone: SemanticTone;
  top: number;
}> = ({ index, title, subtitle, tone, top }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top,
        width: 310,
        height: 150,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 2,
      }}
    >
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 18,
          fontWeight: 800,
          letterSpacing: "0.08em",
          color: t.main,
        }}
      >
        {index}
      </span>
      <span
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: 36,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          color: t.main,
          lineHeight: 1.08,
        }}
      >
        {title}
      </span>
      <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
        {subtitle}
      </span>
    </div>
  );
};

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p14 = clips[0];
  const p15 = clips[1];
  const b1 = clipRange(p14, chapter.startFrame, 0, 610);

  const cRecap = cueFrame(p14, "recap", 26, chapter.startFrame);
  const cCompression = cueFrame(p14, "Compression", 80, chapter.startFrame);
  const cHeadroom = cueFrame(p14, "headroom", 293, chapter.startFrame);
  const cArrive = cueFrame(p14, "arrive", 373, chapter.startFrame);
  // P14 says "size" twice ("sets the file size" @155 and the verb "size a local model" @515).
  // Use the second exact occurrence so the FITS stamp mounts after the three ledgers fill.
  const cSize = cueFrame(p14, "size", 515, chapter.startFrame, 1);
  const cConfidence = cueFrame(p14, "confidence", 571, chapter.startFrame);

  const winRecap = sceneWindow(frame, b1.start, b1.end, {
    fadeInFrames: 10,
    fadeOutFrames: 12,
  });

  const rulesP = progressBetween(frame, cRecap, cRecap + 16);
  const compP = clamp01(
    springAt(frame, fps, cCompression, { damping: 15, stiffness: 160, mass: 0.8 })
  );
  const headroomP = clamp01(
    springAt(frame, fps, cHeadroom, { damping: 15, stiffness: 160, mass: 0.8 })
  );
  const arriveP = clamp01(
    springAt(frame, fps, cArrive, { damping: 15, stiffness: 160, mass: 0.8 })
  );
  const stampP = clamp01(springAt(frame, fps, cSize, { damping: 12, stiffness: 190, mass: 0.75 }));
  const confidenceP = progressBetween(frame, cConfidence, cConfidence + 14);

  const rowRule = (top: number, accent: string, opacity: number, glow: string) => (
    <>
      <div
        style={{
          position: "absolute",
          left: 0,
          top,
          width: 1760,
          borderTop: `1.5px solid rgba(255, 255, 255, ${0.1 + 0.12 * rulesP})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top,
          width: 1760,
          borderTop: `2.5px solid ${accent}`,
          boxShadow: `0 0 ${18 * opacity}px ${glow}`,
          opacity,
        }}
      />
    </>
  );

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      {/* ---------------- Paragraph 14: three-budget recap ---------------- */}
      <Sfx name="slide" from={cRecap} volume={0.22} />
      <Sfx name="data-blip" from={cCompression} volume={0.26} />
      <Sfx name="pop-in" from={cHeadroom} volume={0.26} />
      <Sfx name="data-blip" from={cArrive} volume={0.26} />
      <Sfx name="magnetic-snap" from={cSize} volume={0.26} />
      <Sfx name="chime-positive" from={cConfidence} durationInFrames={30} volume={0.24} />

      <SceneBeat window={winRecap}>
        <SectionTitle title="The three budgets, one more time" tone="cyan" />

        <div style={{ position: "relative", width: 1760, height: 700 }}>
          {/* Three ledgers rules alive from frame 0 */}
          {rowRule(RULE_TOP_OFFSET, TOKENS.colors.accentWarm, compP, TONE_STYLES.amber.glow)}
          {rowRule(
            ROW_TOPS[1] + RULE_TOP_OFFSET,
            TOKENS.colors.accent,
            headroomP,
            TONE_STYLES.cyan.glow
          )}
          {rowRule(
            ROW_TOPS[2] + RULE_TOP_OFFSET,
            TOKENS.colors.accentEmerald,
            arriveP,
            TONE_STYLES.emerald.glow
          )}

          {/* Handwritten "recap" accent */}
          {frame >= cRecap ? (
            <div
              style={{
                position: "absolute",
                right: 26,
                top: 4,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 48,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
                transform: "rotate(-3deg)",
                transformOrigin: "right center",
                ...popStyle(frame, fps, cRecap, 12, 0.94),
              }}
            >
              recap
            </div>
          ) : null}

          {/* ---------------- Row 1: Compression ---------------- */}
          {frame >= cCompression ? (
            <div style={{ opacity: compP, transform: `translateY(${interpolate(compP, [0, 1], [18, 0])}px)` }}>
              <RowLabel
                index="01"
                title="Compression"
                subtitle="sets the file size"
                tone="amber"
                top={ROW_TOPS[0]}
              />
              <div
                style={{
                  position: "absolute",
                  left: 330,
                  top: ROW_TOPS[0],
                  height: 150,
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                }}
              >
                {/* Bit-block glyph */}
                <div style={{ display: "flex", gap: 10 }}>
                  {[0, 1, 2, 3].map((b) => (
                    <div
                      key={b}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 4,
                        padding: "8px 9px",
                        borderRadius: 9,
                        border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                        backgroundColor: TONE_STYLES.amber.bg,
                      }}
                    >
                      {[0, 1, 2, 3].map((c) => (
                        <span
                          key={c}
                          style={{
                            width: 8,
                            height: 24,
                            borderRadius: 2,
                            backgroundColor: TOKENS.colors.accentWarm,
                            opacity: c % 2 === 0 ? 0.95 : 0.55,
                          }}
                        />
                      ))}
                      <span
                        style={{
                          width: 7,
                          height: 7,
                          borderRadius: "50%",
                          backgroundColor: TOKENS.colors.accentEmerald,
                          marginLeft: 3,
                        }}
                      />
                    </div>
                  ))}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 25,
                        fontWeight: 800,
                        color: TOKENS.colors.textPrimary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      file size ≈ 4.9 bits/weight
                    </span>
                    <Pill tone="amber" size="sm">
                      Q4_K_M
                    </Pill>
                  </div>
                  <span style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    4-bit mixed quant · fewer bits per stored weight
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* ---------------- Row 2: Memory ---------------- */}
          {frame >= cHeadroom ? (
            <div
              style={{
                opacity: headroomP,
                transform: `translateY(${interpolate(headroomP, [0, 1], [18, 0])}px)`,
              }}
            >
              <RowLabel
                index="02"
                title="Memory"
                subtitle="weights, cache, and headroom"
                tone="cyan"
                top={ROW_TOPS[1]}
              />
              <div
                style={{
                  position: "absolute",
                  left: 330,
                  top: ROW_TOPS[1],
                  height: 150,
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                }}
              >
                {/* Stacked bar vs 16 GiB ceiling */}
                <div style={{ position: "relative", width: 540, height: 72 }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 12,
                      width: 540,
                      height: 54,
                      boxSizing: "border-box",
                      borderRadius: 16,
                      backgroundColor: "rgba(255, 255, 255, 0.04)",
                      border: `1px solid ${TOKENS.colors.border}`,
                    }}
                  >
                    <div
                      style={{
                        position: "absolute",
                        left: 5,
                        top: 4,
                        width: 155,
                        height: 44,
                        boxSizing: "border-box",
                        borderRadius: 11,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                        weights
                      </span>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        left: 166,
                        top: 4,
                        width: 146,
                        height: 44,
                        boxSizing: "border-box",
                        borderRadius: 11,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TOKENS.colors.accent}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TOKENS.colors.accent }}>
                        KV cache
                      </span>
                    </div>
                    <div
                      style={{
                        position: "absolute",
                        left: 318,
                        top: 4,
                        width: 58,
                        height: 44,
                        boxSizing: "border-box",
                        borderRadius: 11,
                        border: `1.5px dashed ${TOKENS.colors.accentWarm}`,
                        backgroundImage:
                          "repeating-linear-gradient(45deg, rgba(245, 158, 11, 0.34) 0 6px, rgba(245, 158, 11, 0.08) 6px 12px)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                        20%
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      left: 538,
                      top: 0,
                      height: 78,
                      borderLeft: `2px dashed ${TOKENS.colors.accentRose}`,
                    }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      right: 0,
                      top: 0,
                      transform: "translateY(-4px)",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 12,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                    }}
                  >
                    ceiling
                  </span>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: TOKENS.colors.textPrimary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    weights + KV cache
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      whiteSpace: "nowrap",
                    }}
                  >
                    + ~20% headroom
                  </span>
                  <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    leave room for overhead and longer chats
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* ---------------- Row 3: Bandwidth ---------------- */}
          {frame >= cArrive ? (
            <div
              style={{
                opacity: arriveP,
                transform: `translateY(${interpolate(arriveP, [0, 1], [18, 0])}px)`,
              }}
            >
              <RowLabel
                index="03"
                title="Bandwidth"
                subtitle="decides how fast tokens arrive"
                tone="emerald"
                top={ROW_TOPS[2]}
              />
              <div
                style={{
                  position: "absolute",
                  left: 330,
                  top: ROW_TOPS[2],
                  height: 150,
                  display: "flex",
                  alignItems: "center",
                  gap: 26,
                }}
              >
                {/* Token pipe */}
                <div
                  style={{
                    position: "relative",
                    width: 340,
                    height: 54,
                    boxSizing: "border-box",
                    borderRadius: 27,
                    border: `2px solid ${TOKENS.colors.accentEmerald}`,
                    backgroundColor: "rgba(52, 211, 153, 0.05)",
                    boxShadow: `0 0 22px ${TONE_STYLES.emerald.glow}`,
                    overflow: "hidden",
                  }}
                >
                  {Array.from({ length: 6 }).map((_, i) => {
                    const x = ((i * 62 + frame * 3.2) % 360) - 18;
                    return (
                      <span
                        key={i}
                        style={{
                          position: "absolute",
                          left: x,
                          top: 17,
                          width: 12,
                          height: 20,
                          borderRadius: 4,
                          backgroundColor: TOKENS.colors.accentEmerald,
                          opacity: 0.88,
                        }}
                      />
                    );
                  })}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: TOKENS.colors.textPrimary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    tokens/sec ∝ bandwidth ÷ active bytes read
                  </span>
                  <span style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    smaller weights, sparse active params
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* ---------------- FITS stamp + handwritten note (on "size", brightens on "confidence") ---------------- */}
          {frame >= cSize ? (
            <>
              <div
                style={{
                  position: "absolute",
                  right: 440,
                  top: 548,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  whiteSpace: "nowrap",
                  opacity: (0.55 + 0.45 * confidenceP) * stampP,
                  transform: `scale(${interpolate(confidenceP, [0, 1], [1, 1.05])}) rotate(-2deg)`,
                  transformOrigin: "right center",
                }}
              >
                size it for your machine
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 90,
                  top: 516,
                  width: 290,
                  height: 128,
                  boxSizing: "border-box",
                  borderRadius: 22,
                  border: `4px solid ${TOKENS.colors.accentEmerald}`,
                  backgroundColor: "rgba(52, 211, 153, 0.08)",
                  boxShadow: `0 0 ${26 + 22 * confidenceP}px ${TONE_STYLES.emerald.glow}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: stampP,
                  transform: `scale(${interpolate(stampP, [0, 1], [1.35, 1]) * (1 + 0.03 * confidenceP)}) rotate(-6deg)`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 74,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.accentEmerald,
                    lineHeight: 1,
                  }}
                >
                  FITS
                </span>
              </div>
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------------- Paragraph 15: Spokio Studio CTA (reusable OutroScene) ---------------- */}
      <OutroScene
        clip={p15}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
      />
    </Stage>
  );
};
