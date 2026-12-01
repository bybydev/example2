import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, CheckCircle2, ShieldCheck } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const ACTIVATION_COLS = [14, 18, 96, 16, 12, 20, 100, 15, 19, 92, 14, 17];
const WEIGHT_COLS = [26, 30, 24, 28, 32, 25, 29, 27, 23, 31, 26, 28];

const GPTQ_WEIGHTS = [
  { id: "w₁", orig: "0.44", quant: "0.40", err: "-0.04", fixed: true },
  { id: "w₂", orig: "-0.31", quant: "-0.29", err: "+0.02", fixed: false },
  { id: "w₃", orig: "0.62", quant: "0.65", err: "+0.03", fixed: false },
  { id: "w₄", orig: "-0.18", quant: "-0.16", err: "+0.02", fixed: false },
  { id: "w₅", orig: "0.27", quant: "0.27", err: "0.00", fixed: false },
  { id: "w₆", orig: "-0.52", quant: "-0.52", err: "0.00", fixed: false },
];

export const OutliersAndMethodsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P13
  const c2 = clips[1]; // P14
  const c3 = clips[2]; // P15
  const c4 = clips[3]; // P16
  const c5 = clips[4]; // P17
  const c6 = clips[5]; // P18

  const b1 = clipRange(c1, chapter.startFrame, 0, 520);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 520);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 480);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, 500);
  const b5 = clipRange(c5, chapter.startFrame, b4.end, 520);
  const b6 = clipRange(c6, chapter.startFrame, b5.end, Math.max(300, chapter.durationInFrames - b5.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end);
  const w6 = sceneWindow(frame, b6.start, b6.end, { keepAtEnd: true });

  // Beat 1 (P13): Outlier Catastrophe
  const cueOutliers = cueFrame(c1, "outliers", Math.round(b1.duration * 0.16), chapter.startFrame);
  const cueStretches = cueFrame(c1, "stretches", Math.round(b1.duration * 0.56), chapter.startFrame);
  const cueSquashing = cueFrame(c1, "squashing", Math.round(b1.duration * 0.7), chapter.startFrame);
  const cueDestroying = cueFrame(c1, "destroying", Math.round(b1.duration * 0.86), chapter.startFrame);

  const spikeRise = springAt(frame, fps, cueOutliers);
  const stretchAnim = springAt(frame, fps, cueStretches);
  const squashAnim = springAt(frame, fps, cueSquashing);

  // Beat 2 (P14): Group-Wise Tensor Slicer
  const cueSharing = cueFrame(c2, "sharing", Math.round(b2.duration * 0.16), chapter.startFrame);
  const cueSlice = cueFrame(c2, "slice", Math.round(b2.duration * 0.36), chapter.startFrame);
  const cueTrapped = cueFrame(c2, "trapped", Math.round(b2.duration * 0.72), chapter.startFrame);
  const cueCrisp = cueFrame(c2, "crisp", Math.round(b2.duration * 0.88), chapter.startFrame);

  const slicePop = springAt(frame, fps, cueSlice);

  // Beat 3 (P15): Weights vs Live Activations
  const cueSmooth = cueFrame(c3, "smooth", Math.round(b3.duration * 0.18), chapter.startFrame);
  const cueTrickier = cueFrame(c3, "trickier", Math.round(b3.duration * 0.36), chapter.startFrame);
  const cueErupt = cueFrame(c3, "erupt", Math.round(b3.duration * 0.58), chapter.startFrame);
  const cueInaccurate = cueFrame(c3, "inaccurate", Math.round(b3.duration * 0.86), chapter.startFrame);

  const eruptPop = springAt(frame, fps, cueErupt);

  // Beat 4 (P16): SmoothQuant
  const cueAlgebraic = cueFrame(c4, "algebraic", Math.round(b4.duration * 0.14), chapter.startFrame);
  const cueMigrates = cueFrame(c4, "migrates", Math.round(b4.duration * 0.62), chapter.startFrame);
  const cueSmoothSQ = cueFrame(c4, "enough", Math.round(b4.duration * 0.84), chapter.startFrame);

  const migrateProgress = progressBetween(frame, cueMigrates, cueMigrates + 30);

  // Beat 5 (P17): GPTQ
  const cueCalibration = cueFrame(c5, "calibration", Math.round(b5.duration * 0.32), chapter.startFrame);
  const cueError = cueFrame(c5, "error", Math.round(b5.duration * 0.54), chapter.startFrame);
  const cueNudge = cueFrame(c5, "nudge", Math.round(b5.duration * 0.7), chapter.startFrame);
  const cueCanceling = cueFrame(c5, "canceling", Math.round(b5.duration * 0.86), chapter.startFrame);

  const arcDraw = progressBetween(frame, cueNudge, cueNudge + 22);

  // Beat 6 (P18): AWQ
  const cueNotices = cueFrame(c6, "notices", Math.round(b6.duration * 0.22), chapter.startFrame);
  const cuePercent = cueFrame(c6, "percent", Math.round(b6.duration * 0.34), chapter.startFrame);
  const cueScales = cueFrame(c6, "scales", Math.round(b6.duration * 0.66), chapter.startFrame);
  const cuePure = cueFrame(c6, "pure", Math.round(b6.duration * 0.88), chapter.startFrame);

  const radarSweep = progressBetween(frame, cueNotices, cuePercent + 18);
  const vipScalePop = springAt(frame, fps, cueScales);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {/* Beat 1 SFX */}
      <Sfx name="thud-low" from={cueOutliers} volume={0.34} />
      <Sfx name="tape-stop" from={cueStretches} durationInFrames={35} volume={0.28} />
      <Sfx name="scale-down" from={cueSquashing} volume={0.3} />
      <Sfx name="glitch-short" from={cueDestroying} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="pop-in" from={cueSharing} volume={0.26} />
      <Sfx name="swish" from={cueSlice} volume={0.28} />
      <Sfx name="magnetic-snap" from={cueTrapped} volume={0.28} />
      <Sfx name="success-ding" from={cueCrisp} volume={0.3} />

      {/* Beat 3 SFX */}
      <Sfx name="slide" from={cueSmooth} volume={0.26} />
      <Sfx name="whoosh-fast" from={cueTrickier} volume={0.26} />
      <Sfx name="thud-low" from={cueErupt} volume={0.34} />
      <Sfx name="error-buzz" from={cueInaccurate} volume={0.28} />

      {/* Beat 4 SFX */}
      <Sfx name="pop-in" from={cueAlgebraic} volume={0.26} />
      <Sfx name="scale-down" from={cueMigrates} volume={0.28} />
      <Sfx name="chime-positive" from={cueSmoothSQ} durationInFrames={45} volume={0.25} />

      {/* Beat 5 SFX */}
      <Sfx name="slide" from={cueCalibration} volume={0.26} />
      <Sfx name="tick-digital" from={cueError} volume={0.3} />
      <Sfx name="data-blip" from={cueNudge} volume={0.28} />
      <Sfx name="success-ding" from={cueCanceling} volume={0.3} />

      {/* Beat 6 SFX */}
      <Sfx name="ping-radar" from={cueNotices} durationInFrames={45} volume={0.22} />
      <Sfx name="pop-in" from={cuePercent} volume={0.28} />
      <Sfx name="scale-up" from={cueScales} volume={0.3} />
      <Sfx name="magnetic-snap" from={cuePure} volume={0.3} />

      {/* BEAT 1 (P13): The Outlier Catastrophe */}
      <SceneBeat window={w1}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= cueOutliers ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
            padding: "36px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="rose" size="lg">
              <AlertTriangle size={20} />
              THE OUTLIER CATASTROPHE
            </Pill>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
              99% weights in [-1, +1] · 1 rogue spike at +24.0
            </div>
          </div>

          <svg width={1670} height={420} viewBox="0 0 1670 420">
            {/* Baseline axis */}
            <line x1={80} y1={310} x2={1590} y2={310} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />

            {/* Normal bell curve that squashes horizontally when outlier stretches scale */}
            {(() => {
              const bellHalfWidth = interpolate(squashAnim, [0, 1], [340, 62]);
              const cx = interpolate(stretchAnim, [0, 1], [680, 240]);
              const d = `M ${cx - bellHalfWidth} 310 Q ${cx - bellHalfWidth * 0.4} 90, ${cx} 90 Q ${cx + bellHalfWidth * 0.4} 90, ${cx + bellHalfWidth} 310 Z`;
              return (
                <g>
                  <path
                    d={d}
                    fill={squashAnim > 0.4 ? "rgba(251, 113, 133, 0.28)" : "rgba(56, 189, 248, 0.25)"}
                    stroke={squashAnim > 0.4 ? TONE_STYLES.rose.main : TONE_STYLES.cyan.main}
                    strokeWidth={4}
                  />
                  <text
                    x={cx}
                    y={66}
                    textAnchor="middle"
                    fill={squashAnim > 0.4 ? TONE_STYLES.rose.main : TONE_STYLES.cyan.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={20}
                    fontWeight={800}
                  >
                    {squashAnim > 0.5 ? "CRUSHED INTO 2 BUCKETS!" : "99% Normal Weights (-1 .. +1)"}
                  </text>
                </g>
              );
            })()}

            {/* Rogue Outlier Spike at +24.0 */}
            <g opacity={spikeRise}>
              <line
                x1={1490}
                y1={310}
                x2={1490}
                y2={interpolate(spikeRise, [0, 1], [310, 74])}
                stroke={TONE_STYLES.rose.main}
                strokeWidth={12}
                strokeLinecap="round"
              />
              <circle cx={1490} cy={74} r={14} fill={TONE_STYLES.rose.main} />
              <rect x={1350} y={14} width={270} height={44} rx={10} fill={TONE_STYLES.rose.bg} stroke={TONE_STYLES.rose.main} strokeWidth={2} />
              <text x={1485} y={42} textAnchor="middle" fill={TONE_STYLES.rose.main} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                OUTLIER: +24.0!
              </text>
            </g>

            {/* 8 positive integer bucket ticks stretching across full range */}
            {Array.from({ length: 8 }).map((_, i) => {
              const startX = interpolate(stretchAnim, [0, 1], [340 + i * 97, 200 + i * 184]);
              const active = i <= 1 && squashAnim > 0.4;
              return (
                <g key={i}>
                  <rect
                    x={startX - 24}
                    y={330}
                    width={48}
                    height={46}
                    rx={8}
                    fill={active ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceElevated}
                    stroke={active ? TONE_STYLES.rose.main : TOKENS.colors.border}
                    strokeWidth={2}
                  />
                  <text
                    x={startX}
                    y={360}
                    textAnchor="middle"
                    fill={active ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={20}
                    fontWeight={800}
                  >
                    {`+${i}`}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Corrupted model preview */}
          <div
            style={{
              padding: "20px 28px",
              borderRadius: 18,
              backgroundColor: frame >= cueDestroying ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${frame >= cueDestroying ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
            }}
          >
            <span style={{ color: TOKENS.colors.textSecondary }}>
              Prompt: &quot;Explain gravity in one sentence.&quot;
            </span>
            <span style={{ color: frame >= cueDestroying ? TONE_STYLES.rose.main : TONE_STYLES.emerald.main, fontWeight: 800 }}>
              {frame >= cueDestroying
                ? 'Output: "Gravity is the the the mass mass..." (CORRUPTED)'
                : 'Output: "Gravity pulls objects with mass toward each other."'}
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P14): Group-Wise / Block-Wise Tensor Slicer */}
      <SceneBeat window={w2}>
        <div style={{ display: "flex", flexDirection: "column", gap: 30, width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: 36, alignItems: "stretch" }}>
            {/* Left: Per-Tensor (All Contaminated) */}
            <div
              style={{
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.rose.border}`,
                padding: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Per-Tensor (1 Scale)
                </span>
                <Pill tone="rose" size="sm">
                  GLOBAL DAMAGE
                </Pill>
              </div>

              <div
                style={{
                  flex: 1,
                  minHeight: 360,
                  borderRadius: 20,
                  backgroundColor: "rgba(251, 113, 133, 0.16)",
                  border: `2px solid ${TONE_STYLES.rose.main}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 16,
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.main,
                    color: TOKENS.colors.background,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 900,
                  }}
                >
                  +24
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TONE_STYLES.rose.main }}>
                  1 Outlier ruins 100% of matrix!
                </div>
              </div>
            </div>

            {/* Right: Group-Wise (12 Independent Blocks) */}
            <div
              style={{
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${frame >= cueCrisp ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
                boxShadow: frame >= cueCrisp ? `0 0 42px ${TONE_STYLES.emerald.glow}` : "none",
                padding: 32,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
                transform: `scale(${interpolate(slicePop, [0, 1], [0.96, 1])})`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                  Group-Wise (Blocks of 32 / 64 / 128)
                </span>
                <Pill tone="emerald" size="sm">
                  PRIVATE SCALES
                </Pill>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, flex: 1 }}>
                {Array.from({ length: 12 }).map((_, idx) => {
                  const isOutlierBlock = idx === 5;
                  const clean = !isOutlierBlock && frame >= cueCrisp;
                  const trapped = isOutlierBlock && frame >= cueTrapped;
                  return (
                    <div
                      key={idx}
                      style={{
                        minHeight: 110,
                        borderRadius: 16,
                        backgroundColor: trapped
                          ? TONE_STYLES.amber.bg
                          : clean
                            ? TONE_STYLES.emerald.bg
                            : "rgba(56, 189, 248, 0.1)",
                        border: `2px solid ${
                          trapped
                            ? TONE_STYLES.amber.main
                            : clean
                              ? TONE_STYLES.emerald.main
                              : TONE_STYLES.cyan.border
                        }`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 800,
                          color: trapped
                            ? TONE_STYLES.amber.main
                            : clean
                              ? TONE_STYLES.emerald.main
                              : TONE_STYLES.cyan.main,
                        }}
                      >
                        {isOutlierBlock ? "OUTLIER!" : `Block ${idx + 1}`}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {isOutlierBlock ? "s = 3.43" : `s${idx + 1} = 0.14`}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Overhead Proof */}
          <div
            style={{
              padding: "20px 32px",
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              opacity: fadeIn(frame, cueTrapped, 12),
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textPrimary }}>
              Scale Overhead (Group = 128): 16-bit scale ÷ 128 weights
            </span>
            <Pill tone="emerald" size="lg">
              ONLY +0.125 BITS / WEIGHT
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P15): Static Weights vs Live Activations */}
      <SceneBeat window={w3}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
          {/* Left: Smooth Weights */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              padding: "34px 38px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Static Weights (W)
              </span>
              <Pill tone="cyan" size="sm">
                SMOOTH & FIXED
              </Pill>
            </div>

            <div
              style={{
                height: 390,
                display: "flex",
                alignItems: "flex-end",
                gap: 14,
                padding: "20px 8px 0",
                borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
              }}
            >
              {WEIGHT_COLS.map((val, i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: `${val * 3.1}px`,
                    borderRadius: "10px 10px 0 0",
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TONE_STYLES.cyan.main}`,
                  }}
                />
              ))}
            </div>

            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TONE_STYLES.cyan.main, textAlign: "center" }}>
              Uniform magnitudes → Easy for block scaling
            </div>
          </div>

          {/* Right: Spiky Live Activations */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueErupt ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
              boxShadow: frame >= cueErupt ? `0 0 44px ${TONE_STYLES.rose.glow}` : "none",
              padding: "34px 38px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              opacity: frame >= cueTrickier ? 1 : 0.45,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Live Activations (X)
              </span>
              <Pill tone="rose" size="sm">
                100× OUTLIER CHANNELS
              </Pill>
            </div>

            <div
              style={{
                height: 390,
                display: "flex",
                alignItems: "flex-end",
                gap: 14,
                padding: "20px 8px 0",
                borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
              }}
            >
              {ACTIVATION_COLS.map((val, i) => {
                const isSpike = val > 80;
                const h = isSpike ? interpolate(eruptPop, [0, 1], [50, val * 3.55]) : val * 3.1;
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: `${h}px`,
                      borderRadius: "10px 10px 0 0",
                      backgroundColor: isSpike ? TONE_STYLES.rose.bg : "rgba(245, 158, 11, 0.14)",
                      border: `2px solid ${isSpike ? TONE_STYLES.rose.main : TONE_STYLES.amber.border}`,
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "center",
                      paddingTop: 8,
                    }}
                  >
                    {isSpike && eruptPop > 0.6 ? (
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 900, color: TONE_STYLES.rose.main }}>
                        100×
                      </span>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                color: frame >= cueInaccurate ? TONE_STYLES.rose.main : TOKENS.colors.textSecondary,
                textAlign: "center",
                fontWeight: 700,
              }}
            >
              {frame >= cueInaccurate
                ? "Naive INT8 activation rounding fails on skyscraper channels!"
                : "Spikes appear dynamically per feature channel"}
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 4 (P16): SmoothQuant Difficulty Migration */}
      <SceneBeat window={w4}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= cueSmoothSQ ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
            boxShadow: frame >= cueSmoothSQ ? `0 0 44px ${TONE_STYLES.emerald.glow}` : "none",
            padding: "34px 42px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="emerald" size="lg">
              SMOOTHQUANT: MIGRATE OUTLIER DIFFICULTY
            </Pill>
            <div
              style={{
                padding: "10px 22px",
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 800,
                color: TONE_STYLES.amber.main,
              }}
            >
              Y = (X ÷ s) · (s × W)
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 160px 1fr", gap: 24, alignItems: "center" }}>
            {/* Left: Activations Shrinking Down */}
            <div
              style={{
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${migrateProgress > 0.7 ? TONE_STYLES.emerald.main : TONE_STYLES.rose.border}`,
                padding: 26,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800 }}>
                <span style={{ color: migrateProgress > 0.7 ? TONE_STYLES.emerald.main : TONE_STYLES.rose.main }}>
                  Activations: X ÷ s
                </span>
                <span style={{ color: TOKENS.colors.textSecondary }}>
                  {migrateProgress > 0.7 ? "SMOOTHED!" : "SPIKY"}
                </span>
              </div>
              <div style={{ height: 320, display: "flex", alignItems: "flex-end", gap: 10, borderBottom: `2px solid ${TOKENS.colors.borderStrong}` }}>
                {ACTIVATION_COLS.map((val, i) => {
                  const isSpike = val > 80;
                  const h = isSpike ? interpolate(migrateProgress, [0, 1], [300, 128]) : val * 3.2;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${h}px`,
                        borderRadius: "8px 8px 0 0",
                        backgroundColor:
                          migrateProgress > 0.7
                            ? TONE_STYLES.emerald.bg
                            : isSpike
                              ? TONE_STYLES.rose.bg
                              : "rgba(56,189,248,0.16)",
                        border: `2px solid ${
                          migrateProgress > 0.7
                            ? TONE_STYLES.emerald.main
                            : isSpike
                              ? TONE_STYLES.rose.main
                              : TONE_STYLES.cyan.border
                        }`,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Center Multiplication Bridge */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 84,
                  height: 84,
                  borderRadius: "50%",
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.main}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 38,
                  fontWeight: 900,
                  color: TONE_STYLES.amber.main,
                }}
              >
                ×
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
                ÷ s on X<br />× s on W
              </span>
            </div>

            {/* Right: Weights Absorbing Gentle Bump */}
            <div
              style={{
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${migrateProgress > 0.7 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
                padding: 26,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800 }}>
                <span style={{ color: migrateProgress > 0.7 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main }}>
                  Weights: s × W
                </span>
                <span style={{ color: TOKENS.colors.textSecondary }}>
                  {migrateProgress > 0.7 ? "BALANCED!" : "FLAT"}
                </span>
              </div>
              <div style={{ height: 320, display: "flex", alignItems: "flex-end", gap: 10, borderBottom: `2px solid ${TOKENS.colors.borderStrong}` }}>
                {WEIGHT_COLS.map((val, i) => {
                  const isPartner = ACTIVATION_COLS[i] > 80;
                  const h = isPartner ? interpolate(migrateProgress, [0, 1], [76, 148]) : val * 2.8;
                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: `${h}px`,
                        borderRadius: "8px 8px 0 0",
                        backgroundColor: migrateProgress > 0.7 ? TONE_STYLES.emerald.bg : TONE_STYLES.cyan.bg,
                        border: `2px solid ${migrateProgress > 0.7 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 800,
              color: TONE_STYLES.emerald.main,
              opacity: fadeIn(frame, cueSmoothSQ, 12),
            }}
          >
            Exact same output Y — now both X̂ and Ŵ run cleanly in INT8 × INT8!
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 5 (P17): GPTQ Error Compensation */}
      <SceneBeat window={w5}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
            padding: "38px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="cyan" size="lg">
              GPTQ: SEQUENTIAL ERROR COMPENSATION
            </Pill>
            <Pill tone={frame >= cueCalibration ? "amber" : "neutral"} size="md">
              CALIBRATION DATASET → HESSIAN CURVATURE
            </Pill>
          </div>

          {/* Curved Compensation Arcs SVG above weight row */}
          <svg width={1670} height={210} viewBox="0 0 1670 210">
            <SvgPathDraw d="M 155 185 Q 300 40, 425 185" progress={arcDraw} tone="emerald" strokeWidth={4} />
            <SvgPathDraw d="M 155 185 Q 430 10, 695 185" progress={arcDraw} tone="emerald" strokeWidth={4} />
            <SvgPathDraw d="M 155 185 Q 560 -15, 965 185" progress={arcDraw} tone="emerald" strokeWidth={4} />
            {frame >= cueError ? (
              <g>
                <rect x={45} y={120} width={220} height={46} rx={12} fill={TONE_STYLES.amber.bg} stroke={TONE_STYLES.amber.main} strokeWidth={2} />
                <text x={155} y={150} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                  Error ε = -0.04
                </text>
              </g>
            ) : null}
            {frame >= cueNudge ? (
              <text x={580} y={42} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                Hessian nudges unquantized weights to absorb error!
              </text>
            ) : null}
          </svg>

          {/* Row of 6 weight tiles */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 20 }}>
            {GPTQ_WEIGHTS.map((w, idx) => {
              const isQuantized = idx === 0 && frame >= cueError;
              const isCompensated = idx >= 1 && idx <= 3 && frame >= cueNudge;
              return (
                <div
                  key={w.id}
                  style={{
                    borderRadius: 20,
                    padding: "24px 18px",
                    backgroundColor: isQuantized
                      ? TONE_STYLES.amber.bg
                      : isCompensated
                        ? TONE_STYLES.emerald.bg
                        : TOKENS.colors.surfaceElevated,
                    border: `2px solid ${
                      isQuantized
                        ? TONE_STYLES.amber.main
                        : isCompensated
                          ? TONE_STYLES.emerald.main
                          : TOKENS.colors.border
                    }`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                    {w.id}
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    {isQuantized || isCompensated ? w.quant : w.orig}
                  </span>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: isQuantized
                        ? TONE_STYLES.amber.main
                        : isCompensated
                          ? TONE_STYLES.emerald.main
                          : TOKENS.colors.textMuted,
                    }}
                  >
                    {isQuantized ? "4-bit (-0.04)" : isCompensated ? `Nudged (${w.err})` : "Pending"}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Layer output stability footer */}
          <div
            style={{
              padding: "20px 30px",
              borderRadius: 18,
              backgroundColor: frame >= cueCanceling ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted,
              border: `2px solid ${frame >= cueCanceling ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <CheckCircle2 size={28} color={frame >= cueCanceling ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted} />
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700 }}>
                Layer Output Drift: Δ(W·X)
              </span>
            </div>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
                color: frame >= cueCanceling ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary,
              }}
            >
              {frame >= cueCanceling ? "≈ 0.000 (ERROR CANCELED!)" : "Minimizing ||WX - ŴX||²"}
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 6 (P18): AWQ Salient 1% Channel Radar */}
      <SceneBeat window={w6}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= cuePure ? TONE_STYLES.emerald.main : TONE_STYLES.amber.border}`,
            boxShadow: frame >= cuePure ? `0 0 44px ${TONE_STYLES.emerald.glow}` : "none",
            padding: "36px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 28,
            width: "100%",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="emerald" size="lg">
              <ShieldCheck size={20} />
              AWQ: ACTIVATION-AWARE WEIGHT QUANTIZATION
            </Pill>
            <Pill tone={frame >= cuePure ? "emerald" : "amber"} size="md">
              {frame >= cuePure ? "PURE UNIFORM INT4 KERNEL" : "PROTECT TOP 1% VIP CHANNELS"}
            </Pill>
          </div>

          {/* Matrix Column Grid with Animated Radar Scan Line */}
          <div style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: 14, paddingTop: 18 }}>
            {/* Sweeping radar beam */}
            {radarSweep > 0 && radarSweep < 1 ? (
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  left: `${radarSweep * 96}%`,
                  width: 6,
                  backgroundColor: TONE_STYLES.cyan.main,
                  boxShadow: `0 0 32px ${TONE_STYLES.cyan.main}`,
                  zIndex: 5,
                }}
              />
            ) : null}

            {ACTIVATION_COLS.map((act, idx) => {
              const isVip = idx === 2 || idx === 6;
              const spotted = isVip && frame >= cuePercent;
              const boosted = isVip && frame >= cueScales;
              const scaleY = boosted ? interpolate(vipScalePop, [0, 1], [1, 1.12]) : 1;
              return (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      width: "100%",
                      height: 310,
                      borderRadius: 16,
                      backgroundColor: boosted
                        ? TONE_STYLES.emerald.bg
                        : spotted
                          ? TONE_STYLES.amber.bg
                          : TOKENS.colors.surfaceElevated,
                      border: `2px solid ${
                        boosted
                          ? TONE_STYLES.emerald.main
                          : spotted
                            ? TONE_STYLES.amber.main
                            : TOKENS.colors.border
                      }`,
                      boxShadow: boosted ? `0 0 28px ${TONE_STYLES.emerald.glow}` : "none",
                      transform: `scaleY(${scaleY})`,
                      transformOrigin: "bottom",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "16px 6px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 800,
                        color: boosted
                          ? TONE_STYLES.emerald.main
                          : spotted
                            ? TONE_STYLES.amber.main
                            : TOKENS.colors.textMuted,
                      }}
                    >
                      {boosted ? "×s" : spotted ? "VIP!" : `C${idx + 1}`}
                    </span>

                    <div style={{ display: "flex", flexDirection: "column", gap: 8, width: "74%" }}>
                      {[0, 1, 2, 3].map((r) => (
                        <div
                          key={r}
                          style={{
                            height: 38,
                            borderRadius: 6,
                            backgroundColor: boosted
                              ? "rgba(52, 211, 153, 0.32)"
                              : spotted
                                ? "rgba(245, 158, 11, 0.25)"
                                : "rgba(255,255,255,0.06)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 13,
                            fontWeight: 700,
                            color: boosted ? "#FFF" : TOKENS.colors.textSecondary,
                          }}
                        >
                          4b
                        </div>
                      ))}
                    </div>

                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, color: TOKENS.colors.textMuted }}>
                      {isVip ? "Top 1%" : "99%"}
                    </span>
                  </div>

                  {/* Activation magnitude indicator below */}
                  <div
                    style={{
                      width: "70%",
                      height: Math.max(18, act * 0.65),
                      borderRadius: 6,
                      backgroundColor: isVip ? TONE_STYLES.amber.main : "rgba(56, 189, 248, 0.35)",
                    }}
                  />
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "18px 28px",
              borderRadius: 16,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${frame >= cuePure ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
            }}
          >
            <span style={{ color: TOKENS.colors.textSecondary }}>
              Scale VIP channels UP before rounding → lower relative error
            </span>
            <span style={{ color: TONE_STYLES.emerald.main, fontWeight: 800 }}>
              No slow mixed-precision branching!
            </span>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
