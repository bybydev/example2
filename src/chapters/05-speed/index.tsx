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
import { Pill, SceneBeat } from "../../ui/primitives";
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

const BENCH_ORIGIN_X = 180;
const BENCH_PX_PER_TPS = 8;
const BENCH_TRACK_WIDTH = 640;
const BENCH_ROWS = [
  { key: "F16", label: "F16", tone: "amber" as const, tps: 29.17, bpw: "16.0 bpw", rowTop: 396 },
  { key: "Q8_0", label: "Q8_0", tone: "cyan" as const, tps: 50.93, bpw: "8.5 bpw", rowTop: 500 },
  {
    key: "Q4_K_M",
    label: "Q4_K_M",
    tone: "emerald" as const,
    tps: 71.93,
    bpw: "4.9 bpw",
    rowTop: 604,
  },
] as const;

const PROMPT_ROWS = [
  { label: "F16", tone: "amber" as const, tps: 923.49 },
  { label: "Q8_0", tone: "cyan" as const, tps: 865.09 },
  { label: "Q4_K_M", tone: "emerald" as const, tps: 821.81 },
] as const;

const ACTIVE_EXPERT_INDICES = new Set([7, 22, 36, 51, 68, 85, 99, 114]);

export const SpeedChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p9 = clips[0];
  const p10 = clips[1];
  const p11 = clips[2];
  const b1 = clipRange(p9, chapter.startFrame, 0, 581);
  const b2 = clipRange(p10, chapter.startFrame, 581, 482);
  const b3 = clipRange(p11, chapter.startFrame, 1063, 460);

  const cSpeed = cueFrame(p9, "speed", 39, chapter.startFrame);
  const cBandwidth = cueFrame(p9, "bandwidth", 202, chapter.startFrame);
  const cCompressing = cueFrame(p9, "compressing", 271, chapter.startFrame);
  const cBenchmark = cueFrame(p9, "benchmark", 388, chapter.startFrame);

  const cReaches = cueFrame(p10, "reaches", 40, chapter.startFrame);
  const cPrompt = cueFrame(p10, "prompt", 166, chapter.startFrame);
  const cArchitectures = cueFrame(p10, "architectures", 389, chapter.startFrame);

  const cFraction = cueFrame(p11, "fraction", 103, chapter.startFrame);
  const cLabels = cueFrame(p11, "labels", 319, chapter.startFrame);
  const cDisk = cueFrame(p11, "disk", 430, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 10, fadeOutFrames: 1 });
  const win2 = sceneWindow(frame, b2.start, b2.end, { fadeInFrames: 0, fadeOutFrames: 1 });
  const win3 = sceneWindow(frame, b3.start, b3.end, { fadeInFrames: 0, keepAtEnd: true });

  const bandwidthP = clamp01(
    springAt(frame, fps, cBandwidth, { damping: 9, stiffness: 190, mass: 0.65 })
  );
  const compressP = clamp01(
    springAt(frame, fps, cCompressing, { damping: 16, stiffness: 150, mass: 0.8 })
  );
  const benchP = progressBetween(frame, cBenchmark, cBenchmark + 26);
  const benchValueP = progressBetween(frame, cBenchmark + 18, cBenchmark + 28);
  const reachesP = clamp01(
    springAt(frame, fps, cReaches, { damping: 15, stiffness: 150, mass: 0.85 })
  );
  const promptAppearP = clamp01(
    springAt(frame, fps, cPrompt, { damping: 15, stiffness: 160, mass: 0.8 })
  );
  const archP = clamp01(
    springAt(frame, fps, cArchitectures, { damping: 16, stiffness: 130, mass: 0.85 })
  );
  const fractionP = clamp01(
    springAt(frame, fps, cFraction, { damping: 14, stiffness: 170, mass: 0.8 })
  );
  const splitP = clamp01(springAt(frame, fps, cLabels, { damping: 15, stiffness: 160, mass: 0.8 }));
  const diskP = clamp01(springAt(frame, fps, cDisk, { damping: 15, stiffness: 170, mass: 0.8 }));

  // Continuous pipe flow: gentle drift from frame 0, speeds up on "speed".
  const flowDist = frame * 2.2 + Math.max(0, frame - cSpeed) * 6.5;
  const blockSize = interpolate(compressP, [0, 1], [46, 26]);

  const promptOut = 1 - clamp01(archP * 1.6);

  const renderBoard = () => (
    <div style={{ position: "relative", width: 1760, height: 900 }}>
      {/* ================= Bandwidth pipe ================= */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 96,
          width: 1560,
          height: 150,
          boxSizing: "border-box",
          borderRadius: 75,
          border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
          backgroundColor: "rgba(52, 211, 153, 0.05)",
          boxShadow: `0 0 ${24 + 18 * bandwidthP}px ${TONE_STYLES.emerald.glow}, inset 0 0 40px rgba(52, 211, 153, 0.08)`,
          overflow: "hidden",
        }}
      >
        {/* Label block inside left end */}
        <div
          style={{
            position: "absolute",
            left: 34,
            top: 0,
            height: 150,
            width: 270,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 7,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              color: TOKENS.colors.accentEmerald,
              whiteSpace: "nowrap",
            }}
          >
            memory bandwidth
          </span>
          <div
            style={{
              width: 220,
              height: 8,
              borderRadius: 999,
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              border: `1px solid rgba(52, 211, 153, 0.3)`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${34 + 58 * bandwidthP}%`,
                height: "100%",
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accentEmerald,
                boxShadow: `0 0 14px ${TONE_STYLES.emerald.glow}`,
              }}
            />
          </div>
          <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
            weights stream through memory
          </span>
        </div>

        {/* Streaming amber weight blocks */}
        {Array.from({ length: 8 }).map((_, i) => {
          const x = 316 + ((i * 147.5 + flowDist) % 1180);
          const y = 75 - blockSize / 2;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x,
                top: y,
                width: blockSize,
                height: blockSize,
                boxSizing: "border-box",
                borderRadius: blockSize * 0.26,
                backgroundColor: "rgba(245, 158, 11, 0.22)",
                border: `2px solid ${TOKENS.colors.accentWarm}`,
                boxShadow: `0 0 16px ${TONE_STYLES.amber.glow}`,
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: blockSize * 0.12,
                padding: blockSize * 0.2,
              }}
            >
              <span style={{ borderRadius: 2, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.9 }} />
              <span style={{ borderRadius: 2, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.55 }} />
              <span style={{ borderRadius: 2, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.55 }} />
              <span style={{ borderRadius: 2, backgroundColor: TOKENS.colors.accentWarm, opacity: 0.9 }} />
            </div>
          );
        })}
      </div>

      {/* Token drops falling out the right end */}
      {[0, 1, 2].map((i) => {
        const phase = ((frame * 3.6 + i * 40) % 120) / 120;
        const dropY = 186 + phase * 108;
        const dropOpacity = Math.sin(phase * Math.PI) * 0.9;
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: 1628 + (i % 2) * 18,
              top: dropY,
              width: 14,
              height: 14,
              borderRadius: 4,
              backgroundColor: TOKENS.colors.accentEmerald,
              boxShadow: `0 0 12px ${TONE_STYLES.emerald.glow}`,
              opacity: dropOpacity,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 1606,
          top: 296,
          width: 80,
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "0.06em",
          color: TOKENS.colors.accentEmerald,
        }}
      >
        tokens
      </div>

      {/* Compression annotation */}
      {frame >= cCompressing ? (
        <div
          style={{
            position: "absolute",
            left: 54,
            top: 256,
            fontFamily: TOKENS.fonts.handwritten,
            fontSize: 36,
            fontWeight: 700,
            color: TOKENS.colors.accentEmerald,
            transform: "rotate(-1.5deg)",
            transformOrigin: "left center",
            whiteSpace: "nowrap",
            ...popStyle(frame, fps, cCompressing, 12, 0.94),
          }}
        >
          fewer bytes read per token → faster
        </div>
      ) : null}

      {/* ================= Benchmark chart (lower-left) ================= */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 318,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 22,
          fontWeight: 800,
          color: TOKENS.colors.textPrimary,
          whiteSpace: "nowrap",
        }}
      >
        Llama 3.1 8B · tokens/sec
      </div>
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 348,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          color: TOKENS.colors.textMuted,
          letterSpacing: "0.04em",
        }}
      >
        official llama.cpp benchmark · token generation
      </div>

      {frame >= cReaches ? (
        <div
          style={{
            position: "absolute",
            left: 696,
            top: 314,
            ...popStyle(frame, fps, cReaches, 12, 0.9),
          }}
        >
          <Pill tone="emerald" size="sm">
            ≈ 2.5× F16 generation speed
          </Pill>
        </div>
      ) : null}

      {/* Vertical grid lines at 25 / 50 / 75 t/s */}
      {[25, 50, 75].map((tick) => (
        <div
          key={tick}
          style={{
            position: "absolute",
            left: BENCH_ORIGIN_X + tick * BENCH_PX_PER_TPS,
            top: 388,
            height: 286,
            borderLeft: `1px dashed rgba(255, 255, 255, 0.07)`,
          }}
        />
      ))}

      {BENCH_ROWS.map((row) => {
        const toneStyle = TONE_STYLES[row.tone];
        const isBaseline = row.key === "F16";
        if (!isBaseline && frame < cReaches) {
          return null;
        }
        const rowOpacity = isBaseline ? 1 : reachesP;
        const rowShift = isBaseline ? 0 : interpolate(reachesP, [0, 1], [16, 0]);
        let widthPx = 0;
        let valueOpacity = 1;
        if (isBaseline) {
          widthPx = row.tps * BENCH_PX_PER_TPS * benchP;
          valueOpacity = benchValueP;
        } else {
          widthPx = row.tps * BENCH_PX_PER_TPS * reachesP;
          valueOpacity = progressBetween(frame, cReaches + 10, cReaches + 22);
        }
        return (
          <div
            key={row.key}
            style={{
              position: "absolute",
              left: 0,
              top: row.rowTop,
              width: 1000,
              height: 62,
              opacity: rowOpacity,
              transform: `translateY(${rowShift}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 0,
                width: 130,
                height: 62,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 29,
                  fontWeight: 800,
                  color: toneStyle.main,
                  lineHeight: 1.05,
                }}
              >
                {row.label}
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  color: TOKENS.colors.textSecondary,
                  marginTop: 2,
                }}
              >
                {row.bpw}
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: BENCH_ORIGIN_X,
                top: 0,
                width: BENCH_TRACK_WIDTH,
                height: 62,
                borderRadius: 14,
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: `1px solid ${TOKENS.colors.border}`,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: widthPx,
                  borderRadius: 12,
                  backgroundColor: toneStyle.bg,
                  border: `2px solid ${toneStyle.main}`,
                  boxShadow: `0 0 20px ${toneStyle.glow}`,
                }}
              />
            </div>
            <div
              style={{
                position: "absolute",
                left: 838,
                top: 0,
                width: 150,
                height: 62,
                display: "flex",
                alignItems: "center",
                opacity: valueOpacity,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 23,
                  fontWeight: 800,
                  color: toneStyle.main,
                  whiteSpace: "nowrap",
                }}
              >
                {row.tps.toFixed(2)} t/s
              </span>
            </div>
          </div>
        );
      })}

      {/* X-axis ticks */}
      <div
        style={{
          position: "absolute",
          left: BENCH_ORIGIN_X,
          top: 676,
          width: BENCH_TRACK_WIDTH,
          borderTop: `1px solid rgba(255, 255, 255, 0.16)`,
        }}
      />
      {[0, 25, 50, 75].map((tick) => (
        <div
          key={tick}
          style={{
            position: "absolute",
            left: BENCH_ORIGIN_X + tick * BENCH_PX_PER_TPS,
            top: 684,
            transform: "translateX(-50%)",
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            color: TOKENS.colors.textMuted,
          }}
        >
          {tick}
        </div>
      ))}
      <div
        style={{
          position: "absolute",
          left: BENCH_ORIGIN_X + 80 * BENCH_PX_PER_TPS - 40,
          top: 684,
          width: 80,
          textAlign: "right",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 700,
          color: TOKENS.colors.textMuted,
        }}
      >
        t/s
      </div>

      {/* Divider between left benchmark and right quadrant */}
      <div
        style={{
          position: "absolute",
          left: 1014,
          top: 316,
          height: 574,
          borderLeft: `1.5px solid rgba(255, 255, 255, 0.1)`,
        }}
      />

      {/* ================= Prompt-processing panel (on "prompt") ================= */}
      {frame >= cPrompt ? (
        <div
          style={{
            position: "absolute",
            left: 1040,
            top: 330,
            width: 700,
            height: 460,
            opacity: promptAppearP * promptOut,
            transform: `translateX(${interpolate(archP, [0, 1], [0, -36])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 800,
                color: TOKENS.colors.textPrimary,
              }}
            >
              prompt processing
            </span>
            <Pill tone="amber" size="sm">
              compute-bound
            </Pill>
          </div>
          <div style={{ marginTop: 8, fontSize: 17, color: TOKENS.colors.textSecondary }}>
            reading a long input happens in parallel
          </div>

          {PROMPT_ROWS.map((row, idx) => {
            const toneStyle = TONE_STYLES[row.tone];
            const rowTop = 96 + idx * 92;
            const growP = progressBetween(frame, cPrompt + idx * 4, cPrompt + 24 + idx * 4);
            const barW = row.tps * 0.43 * growP;
            return (
              <div
                key={row.label}
                style={{
                  position: "absolute",
                  left: 0,
                  top: rowTop,
                  width: 700,
                  height: 48,
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    width: 104,
                    height: 48,
                    display: "flex",
                    alignItems: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 800,
                    color: toneStyle.main,
                  }}
                >
                  {row.label}
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 108,
                    top: 0,
                    width: 430,
                    height: 48,
                    borderRadius: 12,
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    border: `1px solid ${TOKENS.colors.border}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: barW,
                      borderRadius: 10,
                      backgroundColor: toneStyle.bg,
                      border: `1.5px solid ${toneStyle.main}`,
                      boxShadow: `0 0 16px ${toneStyle.glow}`,
                    }}
                  />
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 540,
                    top: 0,
                    width: 150,
                    height: 48,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    opacity: progressBetween(frame, cPrompt + 16 + idx * 4, cPrompt + 28 + idx * 4),
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: toneStyle.main,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {row.tps.toFixed(2)} t/s
                  </span>
                </div>
              </div>
            );
          })}

          <div
            style={{
              position: "absolute",
              left: 0,
              top: 384,
              display: "flex",
              alignItems: "center",
              gap: 14,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
                whiteSpace: "nowrap",
              }}
            >
              prompt processing ≈ flat
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 420,
              fontSize: 16,
              color: TOKENS.colors.textMuted,
            }}
          >
            writing the answer waits on the bandwidth pipe; reading does not
          </div>
        </div>
      ) : null}

      {/* ================= Architecture tiles (on "architectures") ================= */}
      {frame >= cArchitectures ? (
        <>
          {/* Tile 1: MoE grid */}
          <div
            style={{
              position: "absolute",
              left: 1040,
              top: 330,
              width: 700,
              height: 360,
              boxSizing: "border-box",
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.amber.border}`,
              boxShadow: `0 0 32px ${TONE_STYLES.amber.glow}, 0 18px 38px rgba(0, 0, 0, 0.32)`,
              opacity: archP,
              transform: `translateX(${interpolate(archP, [0, 1], [48, 0])}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 16,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <Pill tone="amber" size="sm">
                SPARSE MoE
              </Pill>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 30,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.02em",
                }}
              >
                Gemma 4 26B A4B
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 56,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              25.2B stored · 3.8B active · 128 experts · 8 active / token
            </div>
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 88,
                display: "flex",
                alignItems: "center",
                gap: 18,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 3,
                    backgroundColor: "rgba(52, 211, 153, 0.55)",
                    border: `1px solid ${TOKENS.colors.accentEmerald}`,
                  }}
                />
                active per token
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 3,
                    backgroundColor: "rgba(245, 158, 11, 0.12)",
                    border: `1px solid rgba(245, 158, 11, 0.55)`,
                  }}
                />
                stored but idle
              </span>
            </div>

            {/* 16 × 8 expert grid */}
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 122,
                display: "grid",
                gridTemplateColumns: "repeat(16, 22px)",
                gridAutoRows: 18,
                gap: 4,
              }}
            >
              {Array.from({ length: 128 }).map((_, i) => {
                const isActive = ACTIVE_EXPERT_INDICES.has(i);
                const lit = isActive ? fractionP : 0;
                return (
                  <span
                    key={i}
                    style={{
                      borderRadius: 4,
                      border: `1px solid ${
                        isActive && fractionP > 0.35
                          ? TOKENS.colors.accentEmerald
                          : "rgba(245, 158, 11, 0.45)"
                      }`,
                      backgroundColor: isActive
                        ? `rgba(52, 211, 153, ${0.1 + lit * 0.42})`
                        : "rgba(245, 158, 11, 0.07)",
                      boxShadow:
                        isActive && fractionP > 0.35 ? `0 0 8px rgba(52, 211, 153, 0.4)` : "none",
                    }}
                  />
                );
              })}
            </div>

            {/* Right stats */}
            <div style={{ position: "absolute", left: 454, top: 122, width: 228 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 42,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  lineHeight: 1.05,
                }}
              >
                3.8B
              </div>
              <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 2 }}>
                active weights per token
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                  lineHeight: 1.05,
                }}
              >
                25.2B
              </div>
              <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 2 }}>
                stored on disk
              </div>
            </div>

            {frame >= cFraction ? (
              <div
                style={{
                  position: "absolute",
                  left: 26,
                  top: 310,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 36,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  whiteSpace: "nowrap",
                  opacity: fractionP,
                  transform: `translateY(${interpolate(fractionP, [0, 1], [12, 0])}px)`,
                }}
              >
                runs almost as fast as a 4B model
              </div>
            ) : null}
          </div>

          {/* Tile 2: Gemma 4 E2B effective vs stored */}
          <div
            style={{
              position: "absolute",
              left: 1040,
              top: 704,
              width: 700,
              height: 186,
              boxSizing: "border-box",
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 28px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
              opacity: archP,
              transform: `translateX(${interpolate(archP, [0, 1], [48, 0])}px)`,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 24,
                top: 14,
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <Pill tone="cyan" size="sm">
                EFFECTIVE LABEL
              </Pill>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 27,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.02em",
                }}
              >
                Gemma 4 E2B
              </span>
            </div>

            <div style={{ position: "absolute", left: 26, top: 76, width: 300 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 40,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  lineHeight: 1.02,
                }}
              >
                2.3B
              </div>
              <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                effective compute / token
              </div>
            </div>

            {frame >= cLabels ? (
              <>
                <div
                  style={{
                    position: "absolute",
                    left: 352,
                    top: 72,
                    height: 94,
                    borderLeft: `1.5px dashed ${TOKENS.colors.borderStrong}`,
                    opacity: splitP,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 374,
                    top: 76,
                    width: 300,
                    opacity: splitP,
                    transform: `translateX(${interpolate(splitP, [0, 1], [16, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 40,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      lineHeight: 1.02,
                    }}
                  >
                    5.1B
                  </div>
                  <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                    stored incl. PLE embeddings
                  </div>
                </div>
              </>
            ) : null}

            {frame >= cDisk ? (
              <div
                style={{
                  position: "absolute",
                  right: 22,
                  top: 12,
                  textAlign: "right",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  whiteSpace: "nowrap",
                  opacity: diskP,
                  transform: `scale(${interpolate(diskP, [0, 1], [0.86, 1])}) rotate(-2deg)`,
                  transformOrigin: "right center",
                }}
              >
                effective ≠ file size
              </div>
            ) : null}
          </div>
        </>
      ) : null}
    </div>
  );

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="slide" from={cSpeed} volume={0.24} />
      <Sfx name="magnetic-snap" from={cBandwidth} volume={0.26} />
      <Sfx name="data-blip" from={cCompressing} volume={0.26} />
      <Sfx name="tick-digital" from={cBenchmark} volume={0.26} />
      <Sfx name="scale-up" from={cReaches} volume={0.26} />
      <Sfx name="data-blip" from={cPrompt} volume={0.26} />
      <Sfx name="swish" from={cArchitectures} volume={0.24} />
      <Sfx name="ping-radar" from={cFraction} volume={0.26} />
      <Sfx name="pop-in" from={cLabels} volume={0.22} />
      <Sfx name="thud-low" from={cDisk} volume={0.26} />

      <SceneBeat window={win1}>{renderBoard()}</SceneBeat>
      <SceneBeat window={win2}>{renderBoard()}</SceneBeat>
      <SceneBeat window={win3}>{renderBoard()}</SceneBeat>
    </Stage>
  );
};
