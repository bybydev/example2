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
import { GaugeRing, Pill, SceneBeat } from "../../ui/primitives";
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

const BAR_ORIGIN_X = 300;
const TRACK_WIDTH = 1120;

const ROW_F16_Y = 212;
const ROW_Q8_Y = 330;
const ROW_Q4_IDLE_Y = 330;
const ROW_Q4_SETTLED_Y = 430;
const ROW_HEIGHT = 72;

const ScoreLine: React.FC<{ text: string; progress: number }> = ({ text, progress }) => {
  const shownCount = Math.round(clamp01(progress) * text.length);
  const shown = text.slice(0, shownCount);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 24,
        fontWeight: 700,
        color: TOKENS.colors.accent,
        opacity: progress > 0 ? 1 : 0,
      }}
    >
      <span style={{ color: TOKENS.colors.textMuted }}>›</span>
      <span>{shown}</span>
      <span
        style={{
          display: "inline-block",
          width: 12,
          height: 26,
          backgroundColor: TOKENS.colors.accent,
          opacity: Math.floor(progress * 60) % 2 === 0 ? 1 : 0.2,
        }}
      />
    </div>
  );
};

export const QuantizationChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p5 = clips[0];
  const p6 = clips[1];
  const b1 = clipRange(p5, chapter.startFrame, 0, 645);
  const b2 = clipRange(p6, chapter.startFrame, 645, 550);

  const cFormat = cueFrame(p5, "format", 58, chapter.startFrame);
  const cQuantize = cueFrame(p5, "quantize", 276, chapter.startFrame);
  const cPopular = cueFrame(p5, "popular", 404, chapter.startFrame);
  const cAverages = cueFrame(p5, "averages", 485, chapter.startFrame);

  const cHalf = cueFrame(p6, "half", 116, chapter.startFrame);
  const cAccuracy = cueFrame(p6, "accuracy", 216, chapter.startFrame);
  const cMeasure = cueFrame(p6, "measure", 258, chapter.startFrame);
  const cQuality = cueFrame(p6, "quality", 452, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 10, fadeOutFrames: 1 });
  const win2 = sceneWindow(frame, b2.start, b2.end, { fadeInFrames: 0, keepAtEnd: true });

  const formatP = clamp01(springAt(frame, fps, cFormat, { damping: 14, stiffness: 180, mass: 0.75 }));
  const quantP = clamp01(springAt(frame, fps, cQuantize, { damping: 16, stiffness: 150, mass: 0.8 }));
  const popularP = clamp01(
    springAt(frame, fps, cPopular, { damping: 15, stiffness: 170, mass: 0.8 })
  );
  const averagesP = clamp01(
    springAt(frame, fps, cAverages, { damping: 15, stiffness: 160, mass: 0.85 })
  );
  const halfP = clamp01(springAt(frame, fps, cHalf, { damping: 17, stiffness: 140, mass: 0.85 }));
  const halfBracketP = progressBetween(frame, cHalf + 10, cHalf + 24);
  const qualityP = clamp01(
    springAt(frame, fps, cQuality, { damping: 14, stiffness: 160, mass: 0.8 })
  );

  const quantAppear = progressBetween(frame, cQuantize, cQuantize + 6);
  const contractP = clamp01(
    springAt(frame, fps, cQuantize + 4, { damping: 18, stiffness: 110, mass: 0.9 })
  );

  const q8Pct = (7.95 / 16) * 100;
  const q4Pct = (4.58 / 16) * 100;

  const q4RowY = interpolate(halfP, [0, 1], [ROW_Q4_IDLE_Y, ROW_Q4_SETTLED_Y]);
  const animatedQ4Pct = interpolate(contractP, [0, 1], [(14.96 / 16) * 100, q4Pct]);

  const measureProgress = progressBetween(frame, cMeasure, cMeasure + 24);
  const gaugeProgress = progressBetween(frame, cAccuracy, cAccuracy + 30);

  const renderLedger = () => (
    <div style={{ position: "relative", width: 1760, height: 900 }}>
      {/* ---------------- Header ---------------- */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          display: "flex",
          alignItems: "center",
          gap: 22,
        }}
      >
        <Pill tone="amber" size="sm">
          QUANTIZATION LEDGER
        </Pill>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 44,
            fontWeight: 700,
            letterSpacing: "-0.02em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          Llama 3.1 8B
        </span>
        <span style={{ fontSize: 22, color: TOKENS.colors.textSecondary }}>
          every weight starts as a 16-bit number
        </span>
      </div>

      {/* ---------------- Bit-width strip + GGUF container ---------------- */}
      <div style={{ position: "absolute", left: 0, top: 78, width: 1180, height: 108 }}>
        {/* GGUF container snaps around the strip on "format" */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            boxSizing: "border-box",
            borderRadius: 22,
            border: `2.5px solid ${TOKENS.colors.accent}`,
            backgroundColor: "rgba(56, 189, 248, 0.05)",
            boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}, inset 0 0 34px ${TONE_STYLES.cyan.glow}`,
            opacity: formatP,
            transform: `scale(${interpolate(formatP, [0, 1], [1.04, 1])})`,
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 30,
            top: 0,
            height: 108,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            opacity: formatP,
            transform: `translateX(${interpolate(formatP, [0, 1], [16, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 34,
              fontWeight: 800,
              color: TOKENS.colors.accent,
              lineHeight: 1.05,
            }}
          >
            GGUF
          </span>
          <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
            container
          </span>
        </div>

        {/* Strip content */}
        <div style={{ position: "absolute", left: 190, top: 0, width: 960, height: 108 }}>
          {/* 16-bit cells */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 16,
              display: "flex",
              gap: 8,
              opacity: 1 - quantP,
            }}
          >
            {Array.from({ length: 16 }).map((_, i) => (
              <div
                key={i}
                style={{
                  width: 34,
                  height: 52,
                  borderRadius: 8,
                  backgroundColor: i % 2 === 0 ? "rgba(245, 158, 11, 0.28)" : "rgba(245, 158, 11, 0.16)",
                  border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                }}
              >
                16
              </div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 78,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              color: TOKENS.colors.textSecondary,
              opacity: 1 - quantP,
            }}
          >
            16 bits per weight · raw fp16
          </div>

          {/* 4-bit blocks + scale factors */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 18,
              display: "flex",
              gap: 16,
              opacity: quantP,
            }}
          >
            {[0, 1, 2, 3].map((b) => (
              <div
                key={b}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  padding: "9px 10px",
                  borderRadius: 10,
                  border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                  backgroundColor: TONE_STYLES.emerald.bg,
                }}
              >
                {[0, 1, 2, 3].map((c) => (
                  <span
                    key={c}
                    style={{
                      width: 11,
                      height: 30,
                      borderRadius: 3,
                      backgroundColor: TOKENS.colors.accentEmerald,
                      opacity: c % 2 === 0 ? 0.95 : 0.55,
                    }}
                  />
                ))}
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.accentWarm,
                    marginLeft: 4,
                  }}
                />
              </div>
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 78,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              color: TOKENS.colors.accentEmerald,
              opacity: quantP,
            }}
          >
            4-bit blocks + scale factor
          </div>

          {/* Right-side note inside GGUF container */}
          <div
            style={{
              position: "absolute",
              left: 650,
              top: 30,
              display: "flex",
              flexDirection: "column",
              gap: 4,
              opacity: quantP,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 40,
                fontWeight: 700,
                color: TOKENS.colors.accentEmerald,
                transform: "rotate(-2deg)",
                transformOrigin: "left center",
              }}
            >
              fewer bits, smaller file
            </span>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
              same weights · less precision
            </span>
          </div>
        </div>
      </div>

      {/* ---------------- Bar rows ---------------- */}

      {/* F16 baseline row (alive from frame 0) */}
      <div style={{ position: "absolute", left: 0, top: ROW_F16_Y, width: 1760, height: ROW_HEIGHT }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 250,
            height: ROW_HEIGHT,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 34,
              fontWeight: 800,
              color: TOKENS.colors.accentWarm,
              lineHeight: 1.05,
            }}
          >
            F16
          </span>
          <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
            full 16-bit precision
          </span>
        </div>
        <div
          style={{
            position: "absolute",
            left: BAR_ORIGIN_X,
            top: 0,
            width: TRACK_WIDTH,
            height: ROW_HEIGHT,
            borderRadius: 18,
            backgroundColor: "rgba(255, 255, 255, 0.04)",
            border: `1.5px solid ${TOKENS.colors.border}`,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              bottom: 0,
              width: `${(14.96 / 16) * 100}%`,
              borderRadius: 16,
              backgroundColor: "rgba(245, 158, 11, 0.34)",
              border: `2px solid ${TOKENS.colors.accentWarm}`,
              boxShadow: `0 0 24px ${TONE_STYLES.amber.glow}`,
              opacity: 0.92,
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: 1450,
            top: 6,
            width: 300,
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 30,
              fontWeight: 800,
              color: TOKENS.colors.accentWarm,
              lineHeight: 1.1,
            }}
          >
            14.96 GiB
          </span>
          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
            16.0005 bpw
          </span>
        </div>
      </div>

      {/* Q8_0 row (revealed fresh on "half" in P6) */}
      {frame >= cHalf ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: ROW_Q8_Y,
            width: 1760,
            height: ROW_HEIGHT,
            opacity: halfP,
            transform: `translateY(${interpolate(halfP, [0, 1], [14, 0])}px)`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 250,
              height: ROW_HEIGHT,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 34,
                fontWeight: 800,
                color: TOKENS.colors.accent,
                lineHeight: 1.05,
              }}
            >
              Q8_0
            </span>
            <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
              8-bit build
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              left: BAR_ORIGIN_X,
              top: 0,
              width: TRACK_WIDTH,
              height: ROW_HEIGHT,
              borderRadius: 18,
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              border: `1.5px solid ${TOKENS.colors.border}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${q8Pct * halfP}%`,
                borderRadius: 16,
                backgroundColor: "rgba(56, 189, 248, 0.28)",
                border: `2px solid ${TOKENS.colors.accent}`,
                boxShadow: `0 0 22px ${TONE_STYLES.cyan.glow}`,
              }}
            />
          </div>
          <div
            style={{
              position: "absolute",
              left: 1450,
              top: 6,
              width: 300,
              display: "flex",
              flexDirection: "column",
              gap: 2,
              opacity: progressBetween(frame, cHalf + 8, cHalf + 20),
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 30,
                fontWeight: 800,
                color: TOKENS.colors.accent,
                lineHeight: 1.1,
              }}
            >
              7.95 GiB
            </span>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
              8.5008 bpw
            </span>
          </div>
        </div>
      ) : null}

      {/* Q4_K_M row: candidate bar contracts on "quantize", label drops on "popular", emerald on "averages" */}
      {frame >= cQuantize ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: q4RowY,
            width: 1760,
            height: ROW_HEIGHT,
            opacity: quantAppear,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 280,
              height: ROW_HEIGHT,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              opacity: popularP,
              transform: `translateY(${interpolate(popularP, [0, 1], [10, 0])}px)`,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 32,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
                lineHeight: 1.05,
              }}
            >
              Q4_K_M
            </span>
            <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
              4-bit mixed quant
            </span>
          </div>
          <div
            style={{
              position: "absolute",
              left: BAR_ORIGIN_X,
              top: 0,
              width: TRACK_WIDTH,
              height: ROW_HEIGHT,
              borderRadius: 18,
              backgroundColor: "rgba(255, 255, 255, 0.04)",
              border: `1.5px solid ${TOKENS.colors.border}`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${animatedQ4Pct}%`,
                borderRadius: 16,
                backgroundColor: "rgba(245, 158, 11, 0.3)",
                border: `2px solid ${TOKENS.colors.accentWarm}`,
                boxShadow: `0 0 22px ${TONE_STYLES.amber.glow}`,
                opacity: 1 - averagesP,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                bottom: 0,
                width: `${animatedQ4Pct}%`,
                borderRadius: 16,
                backgroundColor: "rgba(52, 211, 153, 0.26)",
                border: `2px solid ${TOKENS.colors.accentEmerald}`,
                boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                opacity: averagesP,
              }}
            />
          </div>

          {/* bpw callout inside the track, right of the emerald bar */}
          {frame >= cAverages ? (
            <div
              style={{
                position: "absolute",
                left: 665,
                top: 16,
                padding: "8px 16px",
                borderRadius: 12,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
                whiteSpace: "nowrap",
                ...popStyle(frame, fps, cAverages, 12, 0.9),
              }}
            >
              4.8944 bpw (not 4.0)
            </div>
          ) : null}

          {frame >= cAverages ? (
            <div
              style={{
                position: "absolute",
                left: 1450,
                top: 4,
                width: 310,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                ...popStyle(frame, fps, cAverages, 12, 0.94),
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 30,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  lineHeight: 1.1,
                }}
              >
                4.58 GiB
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                averages 4.9 bits / weight
              </span>
            </div>
          ) : null}
        </div>
      ) : null}

      {/* ---------------- Half-size bracket (P6 on "half") ---------------- */}
      {frame >= cHalf ? (
        <div
          style={{
            position: "absolute",
            left: 1040,
            top: 344,
            width: 400,
            height: 140,
            opacity: halfBracketP,
          }}
        >
          <svg width={410} height={140} viewBox="0 0 410 140" style={{ position: "absolute", inset: 0 }}>
            <path
              d="M 14 18 V 118 M 14 18 H 30 M 14 118 H 30"
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={3}
              strokeLinecap="round"
            />
          </svg>
          <div
            style={{
              position: "absolute",
              left: 42,
              top: 14,
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 23,
                fontWeight: 800,
                color: TOKENS.colors.accentEmerald,
                whiteSpace: "nowrap",
              }}
            >
              Q4_K_M ≈ half of Q8_0
            </span>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
              4.58 GiB vs 7.95 GiB
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 32,
                fontWeight: 700,
                color: TOKENS.colors.accentEmerald,
                marginTop: 2,
              }}
            >
              half the bytes on disk
            </span>
          </div>
        </div>
      ) : null}

      {/* ---------------- Sweet-spot bracket around Q4_K_M row (P6 on "quality") ---------------- */}
      {frame >= cQuality ? (
        <>
          <div
            style={{
              position: "absolute",
              left: 286,
              top: q4RowY - 12,
              width: 730,
              height: 96,
              boxSizing: "border-box",
              borderRadius: 24,
              border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
              boxShadow: `0 0 28px ${TONE_STYLES.emerald.glow}`,
              opacity: qualityP,
              transform: `scale(${interpolate(qualityP, [0, 1], [1.04, 1])})`,
              transformOrigin: "left center",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 1044,
              top: q4RowY + 68,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 46,
              fontWeight: 700,
              color: TOKENS.colors.accentEmerald,
              transform: "rotate(-2deg)",
              transformOrigin: "left center",
              whiteSpace: "nowrap",
              opacity: qualityP,
            }}
          >
            best size · quality · speed
          </div>
        </>
      ) : null}

      {/* ---------------- Quality-loss gauge card (P6 on "accuracy") ---------------- */}
      {frame >= cAccuracy ? (
        <div
          style={{
            position: "absolute",
            left: 300,
            top: 586,
            width: 650,
            height: 190,
            boxSizing: "border-box",
            borderRadius: 24,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.amber.border}`,
            boxShadow: `0 0 32px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
            padding: "16px 28px",
            display: "flex",
            alignItems: "center",
            gap: 28,
            ...popStyle(frame, fps, cAccuracy, 20, 0.95),
          }}
        >
          <GaugeRing
            percent={100}
            progress={gaugeProgress}
            tone="amber"
            size={126}
            strokeWidth={12}
            valueLabel="PPL"
            label="perplexity"
          />
          <GaugeRing
            percent={100}
            progress={gaugeProgress}
            tone="rose"
            size={126}
            strokeWidth={12}
            valueLabel="KLD"
            label="divergence"
          />
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: TOKENS.colors.textSecondary,
              }}
            >
              Quality loss
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                color: TOKENS.colors.textPrimary,
                lineHeight: 1.15,
              }}
            >
              perplexity / KLD
            </span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Pill tone="amber" size="sm">
                measurable
              </Pill>
              <span style={{ fontSize: 16, color: TOKENS.colors.textMuted }}>lower is better</span>
            </div>
          </div>
        </div>
      ) : null}

      {/* ---------------- Score line (P6 on "measure") ---------------- */}
      <div style={{ position: "absolute", left: 300, top: 800 }}>
        <ScoreLine text="measure loss before trusting a build" progress={measureProgress} />
      </div>
    </div>
  );

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      <Sfx name="slide" from={cFormat} volume={0.24} />
      <Sfx name="data-blip" from={cQuantize} volume={0.26} />
      <Sfx name="pop-in" from={cPopular} volume={0.26} />
      <Sfx name="tick-digital" from={cAverages} volume={0.26} />
      <Sfx name="scale-down" from={cHalf} volume={0.24} />
      <Sfx name="pop-in" from={cAccuracy} volume={0.24} />
      <Sfx name="tick-digital" from={cMeasure} volume={0.24} />
      <Sfx name="chime-positive" from={cQuality} durationInFrames={34} volume={0.26} />

      <SceneBeat window={win1}>{renderLedger()}</SceneBeat>
      <SceneBeat window={win2}>{renderLedger()}</SceneBeat>
    </Stage>
  );
};
