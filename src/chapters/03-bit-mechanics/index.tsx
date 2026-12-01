import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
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

const SNAP_DOTS = [
  { raw: -6.3, snapped: -6 },
  { raw: -4.1, snapped: -4 },
  { raw: -2.7, snapped: -3 },
  { raw: -0.8, snapped: -1 },
  { raw: 0.4, snapped: 0 },
  { raw: 1.9, snapped: 2 },
  { raw: 3.3, snapped: 3 },
  { raw: 5.2, snapped: 5 },
  { raw: 6.6, snapped: 7 },
];

const BELL_BARS = [4, 9, 18, 32, 52, 74, 92, 100, 92, 74, 52, 32, 18, 9, 4];

const BitStrip: React.FC<{
  label: string;
  bytes: string;
  signBits: number;
  expBits: number;
  mantBits: number;
  highlightSign?: boolean;
  highlightExp?: boolean;
  highlightMant?: boolean;
  note?: string;
}> = ({
  label,
  bytes,
  signBits,
  expBits,
  mantBits,
  highlightSign = true,
  highlightExp = true,
  highlightMant = true,
  note,
}) => {
  const total = signBits + expBits + mantBits;
  return (
    <div
      style={{
        borderRadius: 22,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${TOKENS.colors.border}`,
        padding: "22px 28px",
        display: "flex",
        flexDirection: "column",
        gap: 14,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 28,
              fontWeight: 800,
              color: TOKENS.colors.textPrimary,
            }}
          >
            {label}
          </span>
          <Pill tone="neutral" size="sm">
            {total} bits · {bytes}
          </Pill>
        </div>
        {note ? (
          <span
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 30,
              color: TONE_STYLES.emerald.main,
            }}
          >
            {note}
          </span>
        ) : null}
      </div>

      <div style={{ display: "flex", gap: 5, width: "100%" }}>
        {/* Sign */}
        {Array.from({ length: signBits }).map((_, i) => (
          <div
            key={`s-${i}`}
            style={{
              width: `${(100 / 32) * 1}%`,
              minWidth: 34,
              height: 58,
              borderRadius: 8,
              backgroundColor: highlightSign ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.04)",
              border: `2px solid ${highlightSign ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: highlightSign ? TONE_STYLES.rose.main : TOKENS.colors.textMuted,
            }}
          >
            S
          </div>
        ))}
        {/* Exponent */}
        {Array.from({ length: expBits }).map((_, i) => (
          <div
            key={`e-${i}`}
            style={{
              width: `${(100 / 32) * 1}%`,
              minWidth: 34,
              height: 58,
              borderRadius: 8,
              backgroundColor: highlightExp ? TONE_STYLES.amber.bg : "rgba(255,255,255,0.04)",
              border: `2px solid ${highlightExp ? TONE_STYLES.amber.main : TOKENS.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 16,
              fontWeight: 800,
              color: highlightExp ? TONE_STYLES.amber.main : TOKENS.colors.textMuted,
            }}
          >
            E
          </div>
        ))}
        {/* Mantissa */}
        {Array.from({ length: mantBits }).map((_, i) => (
          <div
            key={`m-${i}`}
            style={{
              width: `${(100 / 32) * 1}%`,
              minWidth: 34,
              height: 58,
              borderRadius: 8,
              backgroundColor: highlightMant ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.04)",
              border: `1.5px solid ${highlightMant ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              color: highlightMant ? TONE_STYLES.cyan.main : TOKENS.colors.textMuted,
            }}
          >
            M
          </div>
        ))}
      </div>

      <div
        style={{
          display: "flex",
          gap: 28,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 17,
          fontWeight: 700,
        }}
      >
        <span style={{ color: TONE_STYLES.rose.main }}>{signBits} Sign</span>
        <span style={{ color: TONE_STYLES.amber.main }}>{expBits} Exponent (Range)</span>
        <span style={{ color: TONE_STYLES.cyan.main }}>{mantBits} Mantissa (Precision)</span>
      </div>
    </div>
  );
};

export const BitMechanicsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P7
  const c2 = clips[1]; // P8
  const c3 = clips[2]; // P9
  const c4 = clips[3]; // P10
  const c5 = clips[4]; // P11
  const c6 = clips[5]; // P12

  const b1 = clipRange(c1, chapter.startFrame, 0, 560);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 500);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 560);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, 540);
  const b5 = clipRange(c5, chapter.startFrame, b4.end, 540);
  const b6 = clipRange(c6, chapter.startFrame, b5.end, Math.max(300, chapter.durationInFrames - b5.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end);
  const w6 = sceneWindow(frame, b6.start, b6.end, { keepAtEnd: true });

  // Beat 1 (P7) cues
  const cueSign = cueFrame(c1, "sign", Math.round(b1.duration * 0.28), chapter.startFrame);
  const cueHuge = cueFrame(c1, "huge", Math.round(b1.duration * 0.42), chapter.startFrame);
  const cuePrecision = cueFrame(c1, "precision", Math.round(b1.duration * 0.6), chapter.startFrame);
  const cueBfloat = cueFrame(c1, "bfloat", Math.round(b1.duration * 0.78), chapter.startFrame);

  // Beat 2 (P8) cues
  const cueFrozen = cueFrame(c2, "frozen", Math.round(b2.duration * 0.34), chapter.startFrame);
  const cueIntegers = cueFrame(c2, "integers", Math.round(b2.duration * 0.52), chapter.startFrame);
  const cueFifty = cueFrame(c2, "fifty", Math.round(b2.duration * 0.68), chapter.startFrame);
  const cueSixteen = cueFrame(c2, "sixteen", Math.round(b2.duration * 0.84), chapter.startFrame);

  const snapProgress = springAt(frame, fps, cueSixteen);

  // Beat 3 (P9) cues
  const cueSymmetric = cueFrame(c3, "symmetric", Math.round(b3.duration * 0.2), chapter.startFrame);
  const cueLargest = cueFrame(c3, "largest", Math.round(b3.duration * 0.34), chapter.startFrame);
  const cueFactor = cueFrame(c3, "factor", Math.round(b3.duration * 0.64), chapter.startFrame);
  const cueRound = cueFrame(c3, "round", Math.round(b3.duration * 0.8), chapter.startFrame);

  const dropLineProgress = progressBetween(frame, cueRound, cueRound + 20);

  // Beat 4 (P10) cues
  const cueReverses = cueFrame(c4, "reverses", Math.round(b4.duration * 0.18), chapter.startFrame);
  const cueOriginal = cueFrame(c4, "original", Math.round(b4.duration * 0.56), chapter.startFrame);
  const cueError = cueFrame(c4, "error", Math.round(b4.duration * 0.76), chapter.startFrame);

  const returnArrow = progressBetween(frame, cueReverses, cueReverses + 22);
  const lensPop = springAt(frame, fps, cueOriginal);

  // Beat 5 (P11) cues
  const cueSkewed = cueFrame(c5, "skewed", Math.round(b5.duration * 0.28), chapter.startFrame);
  const cueWasted = cueFrame(c5, "wasted", Math.round(b5.duration * 0.54), chapter.startFrame);
  const cueOffset = cueFrame(c5, "offset", Math.round(b5.duration * 0.74), chapter.startFrame);
  const cueActive = cueFrame(c5, "active", Math.round(b5.duration * 0.9), chapter.startFrame);

  const shiftLever = springAt(frame, fps, cueOffset);

  // Beat 6 (P12) cues
  const cueBell = cueFrame(c6, "bell", Math.round(b6.duration * 0.42), chapter.startFrame);
  const cueAverage = cueFrame(c6, "average", Math.round(b6.duration * 0.64), chapter.startFrame);
  const cueIntact = cueFrame(c6, "intact", Math.round(b6.duration * 0.86), chapter.startFrame);

  const vecDraw = progressBetween(frame, cueAverage, cueAverage + 24);
  const intactPop = springAt(frame, fps, cueIntact);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={cueSign} volume={0.28} />
      <Sfx name="click-subtle" from={cueHuge} volume={0.28} />
      <Sfx name="click-subtle" from={cuePrecision} volume={0.28} />
      <Sfx name="slide" from={cueBfloat} volume={0.28} />

      {/* Beat 2 SFX */}
      <Sfx name="toggle-on" from={cueFrozen} durationInFrames={35} volume={0.25} />
      <Sfx name="slide" from={cueIntegers} volume={0.26} />
      <Sfx name="tick-digital" from={cueFifty} volume={0.3} />
      <Sfx name="magnetic-snap" from={cueSixteen} volume={0.3} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={cueSymmetric} volume={0.26} />
      <Sfx name="marker-draw" from={cueLargest} volume={0.28} />
      <Sfx name="magnetic-snap" from={cueFactor} volume={0.28} />
      <Sfx name="data-blip" from={cueRound} volume={0.28} />

      {/* Beat 4 SFX */}
      <Sfx name="swish" from={cueReverses} volume={0.26} />
      <Sfx name="pop-in" from={cueOriginal} volume={0.28} />
      <Sfx name="click-subtle" from={cueError} volume={0.28} />

      {/* Beat 5 SFX */}
      <Sfx name="slide" from={cueSkewed} volume={0.26} />
      <Sfx name="error-buzz" from={cueWasted} volume={0.26} />
      <Sfx name="magnetic-snap" from={cueOffset} volume={0.3} />
      <Sfx name="success-ding" from={cueActive} volume={0.3} />

      {/* Beat 6 SFX */}
      <Sfx name="whoosh-soft" from={cueBell} durationInFrames={45} volume={0.25} />
      <Sfx name="tick-digital" from={cueAverage} volume={0.28} />
      <Sfx name="chime-positive" from={cueIntact} durationInFrames={45} volume={0.25} />

      {/* BEAT 1 (P7): Floating-Point Bit Register Dissection */}
      <SceneBeat window={w1}>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, width: "100%" }}>
          <BitStrip
            label="FP32"
            bytes="4 bytes"
            signBits={1}
            expBits={8}
            mantBits={23}
            highlightSign={frame >= cueSign}
            highlightExp={frame >= cueHuge}
            highlightMant={frame >= cuePrecision}
          />
          <div style={{ opacity: frame >= cueBfloat - 12 ? 1 : 0.35 }}>
            <BitStrip
              label="FP16"
              bytes="2 bytes"
              signBits={1}
              expBits={5}
              mantBits={10}
              note="Smaller range, higher decimal detail"
            />
          </div>
          <div style={{ opacity: frame >= cueBfloat ? 1 : 0.35 }}>
            <BitStrip
              label="BF16 (Brain Float)"
              bytes="2 bytes"
              signBits={1}
              expBits={8}
              mantBits={7}
              note="Same wide range as FP32!"
            />
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P8): Continuous Float → INT8 (256) → INT4 (16 Pegs) */}
      <SceneBeat window={w2}>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, width: "100%" }}>
          {/* Continuous Float Curve */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${frame >= cueFrozen ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
              padding: "24px 32px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TONE_STYLES.cyan.main }}>
                FP16 CONTINUOUS WEIGHTS (65,536 levels)
              </span>
              <Pill tone="cyan" size="sm">
                {frame >= cueFrozen ? "FROZEN FOR INFERENCE" : "TRAINING GRADIENTS"}
              </Pill>
            </div>
            <svg width={1696} height={110} viewBox="0 0 1696 110">
              <line x1={40} y1={78} x2={1656} y2={78} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
              <path
                d="M 40 78 Q 250 10, 480 54 T 920 34 T 1360 66 T 1656 26"
                fill="none"
                stroke={TONE_STYLES.cyan.main}
                strokeWidth={4}
              />
              {SNAP_DOTS.map((d, i) => {
                const x = 848 + d.raw * 105;
                return <circle key={i} cx={x} cy={78} r={8} fill={TONE_STYLES.cyan.main} />;
              })}
            </svg>
          </div>

          {/* INT8 Fine Ruler */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${frame >= cueFifty ? TONE_STYLES.amber.border : TOKENS.colors.border}`,
              padding: "22px 32px",
              opacity: frame >= cueIntegers ? 1 : 0.4,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TONE_STYLES.amber.main }}>
                INT8 DISCRETE GRID (256 steps)
              </span>
              <Pill tone="amber" size="sm">
                2× SMALLER THAN FP16
              </Pill>
            </div>
            <svg width={1696} height={70} viewBox="0 0 1696 70">
              <line x1={40} y1={35} x2={1656} y2={35} stroke={TONE_STYLES.amber.main} strokeWidth={3} />
              {Array.from({ length: 65 }).map((_, i) => (
                <line
                  key={i}
                  x1={40 + i * 25.25}
                  y1={20}
                  x2={40 + i * 25.25}
                  y2={50}
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={i % 8 === 0 ? 3 : 1.5}
                  opacity={frame >= cueFifty ? 0.9 : 0.35}
                />
              ))}
            </svg>
          </div>

          {/* INT4 16-Peg Number Line with Animated Magnetic Snap */}
          <div
            style={{
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueSixteen ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
              boxShadow: frame >= cueSixteen ? `0 0 40px ${TONE_STYLES.emerald.glow}` : "none",
              padding: "24px 32px",
              opacity: frame >= cueIntegers ? 1 : 0.4,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TONE_STYLES.emerald.main }}>
                INT4 PEGBOARD (JUST 16 BUCKETS: -8 to +7)
              </span>
              <Pill tone="emerald" size="sm">
                4× SMALLER · SNAP TO NEAREST PEG
              </Pill>
            </div>
            <svg width={1696} height={155} viewBox="0 0 1696 155">
              <line x1={60} y1={90} x2={1636} y2={90} stroke={TONE_STYLES.emerald.border} strokeWidth={4} />
              {Array.from({ length: 16 }).map((_, idx) => {
                const val = idx - 8;
                const x = 60 + idx * 105;
                return (
                  <g key={val}>
                    <line x1={x} y1={72} x2={x} y2={108} stroke={TONE_STYLES.emerald.main} strokeWidth={3} />
                    <text
                      x={x}
                      y={138}
                      textAnchor="middle"
                      fill={TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={18}
                      fontWeight={700}
                    >
                      {val > 0 ? `+${val}` : `${val}`}
                    </text>
                  </g>
                );
              })}

              {/* Dots snapping from raw position to integer peg */}
              {SNAP_DOTS.map((d, i) => {
                const rawX = 60 + (d.raw + 8) * 105;
                const snapX = 60 + (d.snapped + 8) * 105;
                const cx = interpolate(snapProgress, [0, 1], [rawX, snapX]);
                const cy = interpolate(snapProgress, [0, 1], [34, 90]);
                return (
                  <g key={i}>
                    <line
                      x1={rawX}
                      y1={34}
                      x2={cx}
                      y2={cy}
                      stroke={TONE_STYLES.cyan.border}
                      strokeWidth={2}
                      strokeDasharray="4 4"
                      opacity={0.7}
                    />
                    <circle
                      cx={cx}
                      cy={cy}
                      r={11}
                      fill={snapProgress > 0.6 ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}
                      stroke={TOKENS.colors.textPrimary}
                      strokeWidth={2.5}
                    />
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P9): Symmetric (Absmax) Worked Example */}
      <SceneBeat window={w3}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${TONE_STYLES.cyan.border}`,
            padding: "40px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 34,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="cyan" size="lg">
              SYMMETRIC (ABSMAX) QUANTIZATION
            </Pill>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
              Worked Example: w = 0.88 → INT4
            </div>
          </div>

          <svg width={1670} height={540} viewBox="0 0 1670 540">
            {/* Top Float Number Line [-2.0 .. +2.0] */}
            <text x={80} y={54} fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              FLOAT WEIGHTS
            </text>
            <line x1={120} y1={115} x2={1550} y2={115} stroke={TONE_STYLES.cyan.main} strokeWidth={4} />
            {[
              { label: "-2.0", x: 120, edge: true },
              { label: "-1.0", x: 477, edge: false },
              { label: "0.0", x: 835, edge: false },
              { label: "+1.0", x: 1192, edge: false },
              { label: "+2.0", x: 1550, edge: true },
            ].map((tick) => (
              <g key={tick.label}>
                <line x1={tick.x} y1={96} x2={tick.x} y2={134} stroke={TONE_STYLES.cyan.main} strokeWidth={3} />
                <text
                  x={tick.x}
                  y={168}
                  textAnchor="middle"
                  fill={tick.edge && frame >= cueLargest ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={22}
                  fontWeight={800}
                >
                  {tick.label}
                </text>
                {tick.edge && frame >= cueLargest ? (
                  <circle cx={tick.x} cy={115} r={24} fill="none" stroke={TONE_STYLES.amber.main} strokeWidth={3} strokeDasharray="6 4" />
                ) : null}
              </g>
            ))}

            {/* Sample Weight w = 0.88 at x = 835 + (0.88/2.0)*715 = 1149.6 */}
            <circle cx={1150} cy={115} r={14} fill={TONE_STYLES.cyan.main} stroke="#FFF" strokeWidth={3} />
            <rect x={1075} y={40} width={150} height={42} rx={10} fill={TONE_STYLES.cyan.bg} stroke={TONE_STYLES.cyan.main} strokeWidth={2} />
            <text x={1150} y={67} textAnchor="middle" fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
              w = 0.88
            </text>

            {/* Center Scale Factor Formula Pill */}
            <g opacity={frame >= cueFactor ? 1 : 0.3}>
              <rect
                x={220}
                y={224}
                width={660}
                height={94}
                rx={20}
                fill={TOKENS.colors.surfaceElevated}
                stroke={TONE_STYLES.amber.main}
                strokeWidth={2.5}
              />
              <text x={550} y={264} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
                scale = max(|w|) / 7 = 2.0 / 7 ≈ 0.286
              </text>
              <text x={550} y={298} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={19}>
                One shared step size across the grid
              </text>
            </g>

            {/* Quantize Arrow Down */}
            <SvgLink
              x1={1150}
              y1={134}
              x2={1141}
              y2={420}
              progress={dropLineProgress}
              tone="emerald"
              strokeWidth={4}
              arrow
            />
            {frame >= cueRound ? (
              <g>
                <rect x={1175} y={240} width={385} height={74} rx={16} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.main} strokeWidth={2} />
                <text x={1367} y={285} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                  q = round(0.88 / 0.286) = +3
                </text>
              </g>
            ) : null}

            {/* Bottom INT4 Pegboard [-7 .. +7] */}
            <text x={80} y={392} fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              INT4 GRID (-7 to +7)
            </text>
            <line x1={120} y1={445} x2={1550} y2={445} stroke={TONE_STYLES.emerald.border} strokeWidth={4} />
            {Array.from({ length: 15 }).map((_, idx) => {
              const val = idx - 7;
              const x = 120 + idx * (1430 / 14);
              const hit = val === 3 && frame >= cueRound;
              return (
                <g key={val}>
                  <circle
                    cx={x}
                    cy={445}
                    r={hit ? 17 : 8}
                    fill={hit ? TONE_STYLES.emerald.main : TOKENS.colors.surfaceElevated}
                    stroke={hit ? "#FFF" : TONE_STYLES.emerald.border}
                    strokeWidth={hit ? 3.5 : 2}
                  />
                  <text
                    x={x}
                    y={496}
                    textAnchor="middle"
                    fill={hit ? TONE_STYLES.emerald.main : TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={hit ? 26 : 19}
                    fontWeight={800}
                  >
                    {val > 0 ? `+${val}` : `${val}`}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </SceneBeat>

      {/* BEAT 4 (P10): Dequantization & Quantization Error Magnifier */}
      <SceneBeat window={w4}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.1fr 0.9fr",
            gap: 40,
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left: Reverse Multiplication Flow */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 30,
            }}
          >
            <Pill tone="cyan" size="md">
              DEQUANTIZATION (INFERENCE RECONSTRUCTION)
            </Pill>

            <svg width={820} height={420} viewBox="0 0 820 420">
              {/* Bottom stored INT4 box */}
              <rect x={60} y={290} width={310} height={96} rx={20} fill={TONE_STYLES.emerald.bg} stroke={TONE_STYLES.emerald.main} strokeWidth={2.5} />
              <text x={215} y={332} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
                STORED INT4 WEIGHT
              </text>
              <text x={215} y={368} textAnchor="middle" fill="#FFF" fontFamily={TOKENS.fonts.mono} fontSize={32} fontWeight={800}>
                q = +3
              </text>

              {/* Upward return arrow */}
              <SvgLink x1={215} y1={284} x2={215} y2={140} progress={returnArrow} tone="amber" strokeWidth={5} arrow />
              <rect x={250} y={176} width={360} height={70} rx={16} fill={TOKENS.colors.surfaceElevated} stroke={TONE_STYLES.amber.main} strokeWidth={2} />
              <text x={430} y={220} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={26} fontWeight={800}>
                ŵ = 3 × 0.286 = 0.858
              </text>

              {/* Top reconstructed float box */}
              <rect x={60} y={34} width={360} height={96} rx={20} fill={TONE_STYLES.amber.bg} stroke={TONE_STYLES.amber.main} strokeWidth={2.5} />
              <text x={240} y={76} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
                RECONSTRUCTED FLOAT
              </text>
              <text x={240} y={112} textAnchor="middle" fill="#FFF" fontFamily={TOKENS.fonts.mono} fontSize={32} fontWeight={800}>
                ŵ ≈ 0.86 (was 0.88)
              </text>
            </svg>
          </div>

          {/* Right: Magnifying Lens Zoom on Error Delta */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueError ? TONE_STYLES.amber.main : TOKENS.colors.border}`,
              boxShadow: frame >= cueError ? `0 0 44px ${TONE_STYLES.amber.glow}` : "none",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
              transform: `scale(${interpolate(lensPop, [0, 1], [0.92, 1])})`,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
              Quantization Error Zoom
            </div>

            <svg width={520} height={320} viewBox="0 0 520 320">
              {/* Lens ring */}
              <circle cx={260} cy={155} r={140} fill={TOKENS.colors.surfaceMuted} stroke={TONE_STYLES.amber.border} strokeWidth={4} />
              <line x1={140} y1={165} x2={380} y2={165} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />

              {/* Reconstructed 0.858 */}
              <circle cx={205} cy={165} r={14} fill={TONE_STYLES.amber.main} />
              <text x={205} y={214} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                0.858
              </text>
              <text x={205} y={238} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={15}>
                Quantized
              </text>

              {/* Original 0.880 */}
              <circle cx={315} cy={165} r={14} fill={TONE_STYLES.cyan.main} />
              <text x={315} y={214} textAnchor="middle" fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                0.880
              </text>
              <text x={315} y={238} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={15}>
                Original
              </text>

              {/* Error bracket */}
              <path d="M 205 135 L 205 112 L 315 112 L 315 135" fill="none" stroke={TONE_STYLES.rose.main} strokeWidth={3.5} />
              <text x={260} y={96} textAnchor="middle" fill={TONE_STYLES.rose.main} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                ε = -0.022
              </text>
            </svg>

            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 34,
                color: TONE_STYLES.amber.main,
                opacity: fadeIn(frame, cueError, 12),
              }}
            >
              Tiny rounding gap on a coarse grid
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 5 (P11): Asymmetric Quantization & Zero-Point Shift */}
      <SceneBeat window={w5}>
        <div
          style={{
            borderRadius: 28,
            backgroundColor: TOKENS.colors.surface,
            border: `2px solid ${frame >= cueActive ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
            padding: "36px 44px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
            width: "100%",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone={frame >= cueOffset ? "emerald" : "amber"} size="lg">
              {frame >= cueOffset ? "ASYMMETRIC QUANTIZATION (+ ZERO-POINT z)" : "SKEWED ACTIVATIONS (POST-RELU / SILU)"}
            </Pill>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
              q = round(x / s) + z
            </div>
          </div>

          <svg width={1670} height={600} viewBox="0 0 1670 600">
            {/* Skewed Activation Curve on [0.0 .. +4.0] (right half: x = 835 .. 1550) */}
            <line x1={120} y1={210} x2={1550} y2={210} stroke={TOKENS.colors.borderStrong} strokeWidth={3} />
            <line x1={835} y1={35} x2={835} y2={560} stroke="rgba(255,255,255,0.2)" strokeWidth={2} strokeDasharray="6 6" />
            <text x={835} y={28} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              0.0
            </text>
            <text x={1550} y={244} textAnchor="middle" fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
              +4.0
            </text>
            <text x={120} y={244} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={20}>
              -4.0
            </text>

            {/* Positive skewed curve */}
            <path
              d="M 835 210 C 900 205, 960 55, 1100 55 C 1250 55, 1360 190, 1540 210 Z"
              fill="rgba(56, 189, 248, 0.22)"
              stroke={TONE_STYLES.cyan.main}
              strokeWidth={4}
            />

            {/* Row 1: Symmetric (Half Wasted!) */}
            <text x={120} y={296} fill={TONE_STYLES.rose.main} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
              SYMMETRIC GRID: HALF OF ALL BUCKETS WASTED
            </text>
            <rect
              x={120}
              y={312}
              width={715}
              height={68}
              rx={12}
              fill={frame >= cueWasted ? "rgba(251, 113, 133, 0.22)" : "rgba(255,255,255,0.05)"}
              stroke={frame >= cueWasted ? TONE_STYLES.rose.main : TOKENS.colors.border}
              strokeWidth={2.5}
              strokeDasharray="10 6"
            />
            <text x={477} y={354} textAnchor="middle" fill={TONE_STYLES.rose.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              UNUSED NEGATIVE BINS (-8 .. -1) — 50% WASTED!
            </text>
            <rect x={835} y={312} width={715} height={68} rx={12} fill={TONE_STYLES.amber.bg} stroke={TONE_STYLES.amber.main} strokeWidth={2.5} />
            <text x={1192} y={354} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
              Only 8 active bins (0 .. +7)
            </text>

            {/* Row 2: Asymmetric Shifted via Zero-Point */}
            <text x={120} y={448} fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
              ASYMMETRIC GRID: SHIFT WITH ZERO-POINT (z)
            </text>
            {(() => {
              const boxX = interpolate(shiftLever, [0, 1], [120, 835]);
              const boxW = interpolate(shiftLever, [0, 1], [1430, 715]);
              return (
                <g>
                  <rect
                    x={boxX}
                    y={466}
                    width={boxW}
                    height={76}
                    rx={14}
                    fill={TONE_STYLES.emerald.bg}
                    stroke={TONE_STYLES.emerald.main}
                    strokeWidth={3}
                  />
                  {Array.from({ length: 16 }).map((_, i) => {
                    const lx = boxX + (i + 1) * (boxW / 16);
                    return i < 15 ? (
                      <line
                        key={i}
                        x1={lx}
                        y1={466}
                        x2={lx}
                        y2={542}
                        stroke={TONE_STYLES.emerald.border}
                        strokeWidth={1.5}
                      />
                    ) : null;
                  })}
                  <text
                    x={boxX + boxW / 2}
                    y={512}
                    textAnchor="middle"
                    fill="#FFF"
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={22}
                    fontWeight={800}
                  >
                    {shiftLever > 0.5 ? "ALL 16 BUCKETS ON ACTIVE DATA (2× RES!)" : "16 Buckets (Unshifted)"}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>
      </SceneBeat>

      {/* BEAT 6 (P12): Why Neural Nets Survive Rounding */}
      <SceneBeat window={w6}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 40,
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left: Gaussian Bell Curve + Canceling Error Pairs */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Weight Distribution Around Zero
              </span>
              <Pill tone="cyan" size="sm">
                SMOOTH BELL CURVE
              </Pill>
            </div>

            <div
              style={{
                height: 360,
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 10,
                padding: "20px 10px 0",
                borderBottom: `2px solid ${TOKENS.colors.borderStrong}`,
              }}
            >
              {BELL_BARS.map((h, i) => {
                const grow = progressBetween(frame, cueBell - 6 + i * 1.5, cueBell + 16 + i * 1.5);
                const errSign = i % 2 === 0 ? "+ε" : "-ε";
                return (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 15,
                        fontWeight: 800,
                        color: i % 2 === 0 ? TONE_STYLES.emerald.main : TONE_STYLES.amber.main,
                        opacity: fadeIn(frame, cueAverage + (i % 5) * 3, 8),
                      }}
                    >
                      {errSign}
                    </span>
                    <div
                      style={{
                        width: "100%",
                        height: `${h * 2.8 * grow}px`,
                        borderRadius: "8px 8px 0 0",
                        backgroundColor: i >= 5 && i <= 9 ? TONE_STYLES.cyan.main : "rgba(56, 189, 248, 0.45)",
                      }}
                    />
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "16px 22px",
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surfaceElevated,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                color: TONE_STYLES.emerald.main,
                textAlign: "center",
                opacity: fadeIn(frame, cueAverage, 12),
              }}
            >
              Σ (+εᵢ - εⱼ) ≈ 0 across thousands of weights per layer
            </div>
          </div>

          {/* Right: 2D Vector Direction Compass */}
          <div
            style={{
              borderRadius: 28,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= cueIntact ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
              boxShadow: frame >= cueIntact ? `0 0 42px ${TONE_STYLES.emerald.glow}` : "none",
              padding: "36px 40px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
            }}
          >
            <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
              Layer Output Direction
            </span>

            <svg width={440} height={340} viewBox="0 0 440 340">
              <circle cx={220} cy={175} r={135} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={2} />
              <line x1={70} y1={175} x2={370} y2={175} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />
              <line x1={220} y1={30} x2={220} y2={320} stroke="rgba(255,255,255,0.12)" strokeWidth={1.5} />

              {/* FP16 Vector */}
              <SvgLink x1={220} y1={175} x2={336} y2={82} progress={1} tone="cyan" strokeWidth={5} arrow />
              <text x={346} y={78} fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                FP16
              </text>

              {/* 4-bit Vector (nearly identical angle!) */}
              <SvgPathDraw
                d="M 220 175 L 341 96"
                progress={vecDraw}
                tone="emerald"
                strokeWidth={5}
              />
              {vecDraw > 0.8 ? (
                <text x={352} y={114} fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                  4-BIT
                </text>
              ) : null}
            </svg>

            <div
              style={{
                padding: "14px 26px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.main}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 22,
                fontWeight: 800,
                color: TONE_STYLES.emerald.main,
                transform: `scale(${interpolate(intactPop, [0, 1], [0.92, 1.03])})`,
              }}
            >
              Cosine Similarity: 0.996
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
