import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import {
  AnimatedNumber,
  Card,
  Pill,
  SceneBeat,
  SectionTitle,
} from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const popStyle = (
  frame: number,
  fps: number,
  start: number,
  dy = 20,
  scaleFrom = 0.94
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

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

/** 12 weight tiles: grid (opening) -> scattered pile -> compact bit-width cells. */
const TILE_PILE_OFFSETS = [
  { dx: -106, dy: -26, rot: -10 },
  { dx: -42, dy: -46, rot: 6 },
  { dx: 28, dy: -38, rot: -5 },
  { dx: 100, dy: -16, rot: 12 },
  { dx: -86, dy: 14, rot: -7 },
  { dx: -16, dy: 8, rot: 10 },
  { dx: 56, dy: 14, rot: -8 },
  { dx: 116, dy: 30, rot: 5 },
  { dx: -68, dy: 48, rot: 8 },
  { dx: 4, dy: 54, rot: -12 },
  { dx: 74, dy: 50, rot: 6 },
  { dx: 132, dy: 58, rot: -3 },
];

const DiskGlyph: React.FC = () => (
  <svg width={94} height={94} viewBox="0 0 94 94" style={{ flexShrink: 0 }}>
    <ellipse
      cx={47}
      cy={22}
      rx={34}
      ry={12}
      fill="rgba(245, 158, 11, 0.2)"
      stroke={TOKENS.colors.accentWarm}
      strokeWidth={3}
    />
    <path
      d="M13 22 V66 C13 73 28 79 47 79 C66 79 81 73 81 66 V22"
      fill="rgba(245, 158, 11, 0.1)"
      stroke={TOKENS.colors.accentWarm}
      strokeWidth={3}
    />
    <path
      d="M13 44 C13 51 28 57 47 57 C66 57 81 51 81 44"
      fill="none"
      stroke={TOKENS.colors.accentWarm}
      strokeWidth={2.5}
      opacity={0.6}
    />
    <circle cx={47} cy={22} r={4.5} fill={TOKENS.colors.accentWarm} />
  </svg>
);

const MemoryGlyph: React.FC = () => (
  <svg width={94} height={94} viewBox="0 0 94 94" style={{ flexShrink: 0 }}>
    <rect
      x={10}
      y={24}
      width={74}
      height={54}
      rx={12}
      fill="rgba(56, 189, 248, 0.14)"
      stroke={TOKENS.colors.accent}
      strokeWidth={3}
    />
    <rect x={21} y={35} width={52} height={8} rx={4} fill={TOKENS.colors.accent} opacity={0.85} />
    <rect x={21} y={48} width={40} height={8} rx={4} fill={TOKENS.colors.accent} opacity={0.6} />
    <rect x={21} y={61} width={28} height={8} rx={4} fill={TOKENS.colors.accent} opacity={0.4} />
    <path
      d="M78 12 V28 M71 20 L78 12 L85 20"
      stroke={TOKENS.colors.accentRose}
      strokeWidth={4}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p1 = clips[0];
  const p2 = clips[1];
  const b1 = clipRange(p1, chapter.startFrame, 0, 342);
  const b2 = clipRange(p2, chapter.startFrame, 342, 554);

  const cPuzzle = cueFrame(p1, "puzzle", 29, chapter.startFrame);
  const cDownload = cueFrame(p1, "download", 203, chapter.startFrame);
  const cMemory = cueFrame(p1, "memory", 287, chapter.startFrame);

  const cPile = cueFrame(p2, "pile", 156, chapter.startFrame);
  const cCompression = cueFrame(p2, "Compression", 240, chapter.startFrame);
  const cGrowing = cueFrame(p2, "growing", 329, chapter.startFrame);
  const cBandwidth = cueFrame(p2, "bandwidth", 366, chapter.startFrame);
  const cGuesswork = cueFrame(p2, "guesswork", 516, chapter.startFrame);

  // Frame 0 is already alive on 01-hook (no fade-in, no frame-0 whoosh).
  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 0, fadeOutFrames: 10 });
  const win2 = sceneWindow(frame, b2.start, b2.end, { fadeInFrames: 10, keepAtEnd: true });

  const puzzleGlide = springAt(frame, fps, cPuzzle, { damping: 16, stiffness: 120, mass: 0.9 });
  const pileSpring = springAt(frame, fps, cPile, { damping: 14, stiffness: 150, mass: 0.85 });
  const compSpring = springAt(frame, fps, cCompression, {
    damping: 16,
    stiffness: 150,
    mass: 0.85,
  });
  const compP = clamp01(compSpring);
  const col1X = interpolate(compSpring, [0, 1], [630, 65]);
  const memoryGrow = progressBetween(frame, cGrowing, cGrowing + 42);
  const flowFrame = frame - cBandwidth;

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="slide" from={cPuzzle} volume={0.24} />
      <Sfx name="scale-up" from={cDownload} volume={0.26} />
      <Sfx name="pop-in" from={cMemory} volume={0.28} />
      <Sfx name="data-blip" from={cPile} volume={0.26} />
      <Sfx name="slide" from={cCompression} volume={0.22} />
      <Sfx name="magnetic-snap" from={cGrowing} volume={0.26} />
      <Sfx name="data-blip" from={cBandwidth} volume={0.26} />
      <Sfx name="success-ding" from={cGuesswork} durationInFrames={34} volume={0.28} />

      {/* ---------------- Paragraph 1: The 8 GB paradox ---------------- */}
      <SceneBeat window={win1}>
        <SectionTitle title="Why a 2B model needs 8 GB" tone="cyan" />

        <div style={{ position: "relative", width: 1760, height: 720 }}>
          <div
            style={{
              position: "absolute",
              left: 650,
              top: 170,
              width: 460,
              transform: `translateX(${interpolate(puzzleGlide, [0, 1], [0, -540])}px)`,
            }}
          >
            <Card
              tone="cyan"
              glow
              padding={34}
              style={{
                height: 330,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                gap: 12,
                position: "relative",
              }}
            >
              <Pill tone="cyan" size="md">
                Gemma 4 E2B
              </Pill>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 112,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  lineHeight: 1.02,
                  letterSpacing: "-0.04em",
                }}
              >
                2.3B
              </div>
              <div style={{ fontSize: 25, color: TOKENS.colors.textSecondary }}>
                effective parameters
              </div>
              <div
                style={{
                  position: "absolute",
                  top: 12,
                  right: 18,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 42,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-5deg)",
                }}
              >
                tiny, right?
              </div>
            </Card>
          </div>

          {frame >= cPuzzle ? (
            <div
              style={{
                position: "absolute",
                left: 700,
                top: 70,
                width: 960,
                height: 580,
                ...popStyle(frame, fps, cPuzzle, 26, 0.94),
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  boxSizing: "border-box",
                  borderRadius: 28,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.rose.border}`,
                  boxShadow: `0 0 46px ${TONE_STYLES.rose.glow}, 0 22px 48px rgba(0, 0, 0, 0.35)`,
                  padding: "32px 44px",
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="rose" size="sm">
                    THE PARADOX
                  </Pill>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    one label · two bills
                  </span>
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 48,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    marginTop: 10,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Tiny model. Heavy bill.
                </div>

                {frame >= cDownload ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 28,
                      marginTop: 22,
                      ...popStyle(frame, fps, cDownload, 18, 0.95),
                    }}
                  >
                    <DiskGlyph />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                        Download size
                      </div>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 64,
                          fontWeight: 800,
                          color: TOKENS.colors.accentWarm,
                          lineHeight: 1.08,
                        }}
                      >
                        <AnimatedNumber
                          from={0}
                          to={7.2}
                          progress={progressBetween(frame, cDownload, cDownload + 36)}
                          decimals={1}
                          prefix="~"
                          suffix=" GB"
                          tone="amber"
                          size={64}
                        />
                      </div>
                      <div style={{ fontSize: 19, color: TOKENS.colors.textMuted }}>
                        gemma4:e2b on Ollama
                      </div>
                    </div>
                  </div>
                ) : null}

                {frame >= cMemory ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 28,
                      marginTop: 16,
                      ...popStyle(frame, fps, cMemory, 18, 0.95),
                    }}
                  >
                    <MemoryGlyph />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                        Memory it asks for
                      </div>
                      <div style={{ display: "flex", alignItems: "baseline", gap: 18 }}>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 64,
                            fontWeight: 800,
                            color: TOKENS.colors.accent,
                            lineHeight: 1.08,
                          }}
                        >
                          8 GB
                        </span>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.handwritten,
                            fontSize: 38,
                            fontWeight: 700,
                            color: TOKENS.colors.accentRose,
                            transform: "rotate(-3deg)",
                            display: "inline-block",
                          }}
                        >
                          just to start ↑
                        </span>
                      </div>
                      <div style={{ fontSize: 19, color: TOKENS.colors.textMuted }}>
                        recommended available memory
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------------- Paragraph 2: Three budgets thesis ---------------- */}
      <SceneBeat window={win2}>
        <SectionTitle title="Three budgets on your own hardware" tone="cyan" />

        <div style={{ position: "relative", width: 1760, height: 740 }}>
          {/* Column 1: opening pile -> Compression ledger column */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 10,
              width: 500,
              height: 500,
              transform: `translateX(${col1X}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: 26,
                backgroundColor: "rgba(28, 40, 66, 0.78)",
                border: `2px solid ${TONE_STYLES.amber.border}`,
                boxShadow: `0 0 40px ${TONE_STYLES.amber.glow}, 0 18px 40px rgba(0, 0, 0, 0.32)`,
                opacity: compP,
              }}
            />

            {/* Opening group (Gemma chip + question) fades as the ledger column forms */}
            <div
              style={{
                position: "absolute",
                top: 40,
                left: 0,
                right: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                opacity: Math.max(0, 1 - compP),
                transform: `translateY(${interpolate(compP, [0, 1], [0, -14])}px)`,
              }}
            >
              <Pill tone="cyan" size="md">
                Gemma 4 E2B
              </Pill>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.02em",
                }}
              >
                Why <span style={{ color: TOKENS.colors.accentRose }}>8 GB</span>?
              </div>
            </div>

            {/* Compression column header */}
            <div style={{ position: "absolute", top: 26, left: 30, right: 30, opacity: compP }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    padding: "4px 10px",
                    borderRadius: 8,
                  }}
                >
                  01
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Compression
                </span>
              </div>
              <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                sets the file size
              </div>
            </div>

            {/* Weight tiles: grid -> pile -> compact bit-width cells */}
            <div style={{ position: "absolute", inset: 0 }}>
              {TILE_PILE_OFFSETS.map((off, i) => {
                const col = i % 4;
                const row = Math.floor(i / 4);
                const gridX = 133 + col * 62;
                const gridY = 178 + row * 56;
                const pileX = gridX + off.dx;
                const pileY = gridY + off.dy;
                const cCol = i % 6;
                const cRow = Math.floor(i / 6);
                const compX = 71 + cCol * 62;
                const compY = 196 + cRow * 58;

                const x = interpolate(compSpring, [0, 1], [interpolate(pileSpring, [0, 1], [gridX, pileX]), compX]);
                const y = interpolate(compSpring, [0, 1], [interpolate(pileSpring, [0, 1], [gridY, pileY]), compY]);
                const rot = interpolate(pileSpring, [0, 1], [0, off.rot]) * (1 - compP);
                const scale = interpolate(compSpring, [0, 1], [1, 0.8]);
                const bob = Math.sin((frame + i * 9) / 24) * (1 - compP) * 2.5;

                return (
                  <div
                    key={i}
                    style={{
                      position: "absolute",
                      left: x,
                      top: y + bob,
                      width: 48,
                      height: 48,
                      borderRadius: 10,
                      backgroundColor: "rgba(245, 158, 11, 0.2)",
                      border: `2px solid ${TOKENS.colors.accentWarm}`,
                      boxShadow: "0 0 14px rgba(245, 158, 11, 0.18)",
                      transform: `rotate(${rot}deg) scale(${scale})`,
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 4,
                      padding: 8,
                      boxSizing: "border-box",
                    }}
                  >
                    <span style={{ borderRadius: 3, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.85 }} />
                    <span style={{ borderRadius: 3, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.55 }} />
                    <span style={{ borderRadius: 3, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.55 }} />
                    <span style={{ borderRadius: 3, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.85 }} />
                  </div>
                );
              })}
            </div>

            {/* Compression caption */}
            <div
              style={{
                position: "absolute",
                left: 30,
                right: 30,
                bottom: 28,
                opacity: compP,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                }}
              >
                4-bit blocks + scale
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                fewer bits / weight
              </span>
            </div>
          </div>

          {/* Column 2: Memory */}
          {frame >= cGrowing ? (
            <div
              style={{
                position: "absolute",
                left: 630,
                top: 10,
                width: 500,
                height: 500,
                ...popStyle(frame, fps, cGrowing, 26, 0.94),
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxSizing: "border-box",
                  borderRadius: 26,
                  backgroundColor: "rgba(28, 40, 66, 0.78)",
                  border: `2px solid ${TONE_STYLES.cyan.border}`,
                  boxShadow: `0 0 40px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0, 0, 0, 0.32)`,
                }}
              >
                <div style={{ position: "absolute", top: 26, left: 30, right: 30 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 800,
                        color: TOKENS.colors.accent,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1px solid ${TONE_STYLES.cyan.border}`,
                        padding: "4px 10px",
                        borderRadius: 8,
                      }}
                    >
                      02
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 36,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Memory
                    </span>
                  </div>
                  <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                    holds weights + growing context
                  </div>
                </div>

                {/* Vertical stack: weights + growing context */}
                <div
                  style={{
                    position: "absolute",
                    left: 120,
                    bottom: 44,
                    width: 260,
                    height: 270,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      height: 150 * memoryGrow,
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `2px solid ${TOKENS.colors.accent}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      overflow: "hidden",
                      opacity: memoryGrow > 0.02 ? 1 : 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 20,
                        fontWeight: 800,
                        color: TOKENS.colors.accent,
                      }}
                    >
                      context ↑
                    </span>
                  </div>
                  <div
                    style={{
                      height: 96,
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2px solid ${TOKENS.colors.accentWarm}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 20,
                        fontWeight: 800,
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      weights
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Column 3: Bandwidth */}
          {frame >= cBandwidth ? (
            <div
              style={{
                position: "absolute",
                left: 1195,
                top: 10,
                width: 500,
                height: 500,
                ...popStyle(frame, fps, cBandwidth, 26, 0.94),
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxSizing: "border-box",
                  borderRadius: 26,
                  backgroundColor: "rgba(28, 40, 66, 0.78)",
                  border: `2px solid ${TONE_STYLES.emerald.border}`,
                  boxShadow: `0 0 40px ${TONE_STYLES.emerald.glow}, 0 18px 40px rgba(0, 0, 0, 0.32)`,
                }}
              >
                <div style={{ position: "absolute", top: 26, left: 30, right: 30 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 800,
                        color: TOKENS.colors.accentEmerald,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1px solid ${TONE_STYLES.emerald.border}`,
                        padding: "4px 10px",
                        borderRadius: 8,
                      }}
                    >
                      03
                    </span>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 36,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      Bandwidth
                    </span>
                  </div>
                  <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                    sets words per second
                  </div>
                </div>

                {/* Token pipe */}
                <div
                  style={{
                    position: "absolute",
                    left: 44,
                    top: 200,
                    width: 412,
                    height: 86,
                    borderRadius: 43,
                    border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    overflow: "hidden",
                  }}
                >
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const progress = (((i * 90 + Math.max(0, flowFrame) * 4) % 540) + 540) % 540;
                    const x = progress - 40;
                    return (
                      <div
                        key={i}
                        style={{
                          position: "absolute",
                          left: x,
                          top: 26,
                          width: 10,
                          height: 30,
                          borderRadius: 5,
                          backgroundColor: TOKENS.colors.accentEmerald,
                          opacity: 0.85,
                        }}
                      />
                    );
                  })}
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: 318,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  tokens / second
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 30,
                    right: 30,
                    bottom: 30,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  how fast tokens stream out
                </div>
              </div>
            </div>
          ) : null}

          {/* Ledger footer strip on "guesswork" */}
          {frame >= cGuesswork ? (
            <div
              style={{
                position: "absolute",
                left: 65,
                top: 560,
                width: 1630,
                height: 112,
                ...popStyle(frame, fps, cGuesswork, 20, 0.97),
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  boxSizing: "border-box",
                  borderRadius: 24,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.emerald.border}`,
                  boxShadow: `0 0 38px ${TONE_STYLES.emerald.glow}, 0 16px 36px rgba(0, 0, 0, 0.3)`,
                  padding: "0 40px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 22,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 28,
                    fontWeight: 800,
                    letterSpacing: "0.04em",
                  }}
                >
                  <span style={{ color: TOKENS.colors.accentWarm }}>COMPRESSION</span>
                  <span style={{ color: TOKENS.colors.textMuted }}>·</span>
                  <span style={{ color: TOKENS.colors.accent }}>MEMORY</span>
                  <span style={{ color: TOKENS.colors.textMuted }}>·</span>
                  <span style={{ color: TOKENS.colors.accentEmerald }}>BANDWIDTH</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <svg width={38} height={38} viewBox="0 0 38 38">
                    <circle
                      cx={19}
                      cy={19}
                      r={16}
                      fill="none"
                      stroke={TOKENS.colors.accentEmerald}
                      strokeWidth={2.5}
                    />
                    <path
                      d="M11 19.5 L17 25 L27 13.5"
                      fill="none"
                      stroke={TOKENS.colors.accentEmerald}
                      strokeWidth={3.2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 42,
                      fontWeight: 700,
                      color: TOKENS.colors.accentEmerald,
                      transform: "rotate(-2deg)",
                      display: "inline-block",
                    }}
                  >
                    measured, not guessed
                  </span>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
