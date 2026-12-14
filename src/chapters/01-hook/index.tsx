import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

/** Deterministic pseudo-random value in [0, 1] for pure Remotion rendering. */
const hash2d = (x: number, y: number, seed: number): number => {
  const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
};

/**
 * Reusable miniature stylized landscape SVG with controllable Gaussian noise overlay (0 = crisp, 1 = pure static).
 */
const NoiseSceneTile: React.FC<{
  width: number;
  height: number;
  noiseLevel: number;
  seedOffset?: number;
  cols?: number;
  rows?: number;
  borderColor?: string;
  glowColor?: string;
}> = ({
  width,
  height,
  noiseLevel,
  seedOffset = 0,
  cols = 20,
  rows = 12,
  borderColor = TONE_STYLES.cyan.border,
  glowColor = TONE_STYLES.cyan.glow,
}) => {
  const clamped = Math.max(0, Math.min(1, noiseLevel));
  const cellW = width / cols;
  const cellH = height / rows;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 22,
        overflow: "hidden",
        border: `2px solid ${borderColor}`,
        boxShadow: `0 0 38px ${glowColor}, 0 20px 44px rgba(0,0,0,0.42)`,
        backgroundColor: "#0B1222",
        position: "relative",
        flexShrink: 0,
      }}
    >
      <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id={`sky-${seedOffset}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0F294A" />
            <stop offset="60%" stopColor="#1D4E7A" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.45" />
          </linearGradient>
          <radialGradient id={`sun-${seedOffset}`} cx="72%" cy="32%" r="36%">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="45%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Underlying crisp vector landscape (opacity rises as noise drops) */}
        <g opacity={1 - clamped * 0.92}>
          <rect width={width} height={height} fill={`url(#sky-${seedOffset})`} />
          <circle cx={width * 0.72} cy={height * 0.32} r={height * 0.28} fill={`url(#sun-${seedOffset})`} />
          <circle cx={width * 0.72} cy={height * 0.32} r={height * 0.11} fill="#FEF3C7" />
          {/* Distant mountain range */}
          <path
            d={`M 0 ${height * 0.74} L ${width * 0.22} ${height * 0.44} L ${width * 0.44} ${height * 0.66} L ${width * 0.66} ${height * 0.38} L ${width * 0.88} ${height * 0.62} L ${width} ${height * 0.54} L ${width} ${height} L 0 ${height} Z`}
            fill="#163052"
          />
          {/* Foreground mountain & glow ridge */}
          <path
            d={`M 0 ${height * 0.84} L ${width * 0.28} ${height * 0.56} L ${width * 0.54} ${height * 0.78} L ${width * 0.78} ${height * 0.58} L ${width} ${height * 0.76} L ${width} ${height} L 0 ${height} Z`}
            fill="#0D1D36"
          />
          <path
            d={`M ${width * 0.28} ${height * 0.56} L ${width * 0.34} ${height * 0.64} L ${width * 0.25} ${height * 0.66} Z`}
            fill="#38BDF8"
            opacity="0.35"
          />
          {/* Reflective water band */}
          <rect
            x={0}
            y={height * 0.83}
            width={width}
            height={height * 0.17}
            fill="#0A1930"
          />
          <ellipse
            cx={width * 0.72}
            cy={height * 0.91}
            rx={width * 0.14}
            ry={height * 0.03}
            fill="#F59E0B"
            opacity="0.55"
          />
        </g>

        {/* Deterministic Gaussian static grid overlay */}
        {clamped > 0.02
          ? Array.from({ length: rows }).map((_, r) =>
              Array.from({ length: cols }).map((__, c) => {
                const v = hash2d(c, r, seedOffset);
                const tintPick = hash2d(c + 13, r + 7, seedOffset);
                const fill =
                  tintPick > 0.74
                    ? "#38BDF8"
                    : tintPick > 0.56
                      ? "#F8FAFC"
                      : tintPick > 0.34
                        ? "#64748B"
                        : "#0F172A";
                const cellOp = clamped * (0.35 + v * 0.65);
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * cellW}
                    y={r * cellH}
                    width={cellW + 0.6}
                    height={cellH + 0.6}
                    fill={fill}
                    opacity={cellOp}
                  />
                );
              })
            )
          : null}
      </svg>
    </div>
  );
};

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  // Whisper-synced cues (all verified in timeline.json)
  const underneathCue = cueFrame(clip, "underneath", 125, chapter.startFrame);
  const sharpensCue = cueFrame(clip, "sharpens", 266, chapter.startFrame);
  const proteinCue = cueFrame(clip, "protein", 415, chapter.startFrame);
  const oppositeCue = cueFrame(clip, "opposite", 610, chapter.startFrame);
  const destroyCue = cueFrame(clip, "destroy", 724, chapter.startFrame);
  const reverseCue = cueFrame(clip, "reverse", 790, chapter.startFrame);

  // Calm frame-0 opening (fadeInFrames: 0) & calm end before Brand Sting (keepAtEnd: true)
  const win = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  // Phase 1 -> 2 transition (hero + 3 modalities vs. forward-destroy -> reverse-create strip)
  const phase2P = springAt(frame, fps, oppositeCue, {
    damping: 18,
    stiffness: 120,
    mass: 0.9,
  });
  const phase1Opacity = 1 - phase2P;

  // Noise drops smoothly from 1.0 -> 0.0 starting at sharpensCue
  const sharpenProgress = progressBetween(frame, sharpensCue, sharpensCue + 54);
  const heroNoise = 1 - sharpenProgress;
  // Quantized seed tick so static shimmers smoothly while noisy, then freezes as it clarifies
  const noiseTick = heroNoise > 0.08 ? Math.floor(frame / 4) : 99;

  // Center -> left reframe when video + protein cards spring in
  const trioSpring = springAt(frame, fps, proteinCue - 55, {
    damping: 17,
    stiffness: 135,
  });
  const videoSpring = springAt(frame, fps, proteinCue - 55);
  const proteinSpring = springAt(frame, fps, proteinCue);
  const noisePillSpring = springAt(frame, fps, underneathCue);

  // Phase 2 corruption + reverse sweep
  const destroyProgress = progressBetween(frame, destroyCue, destroyCue + 36);
  const reverseProgress = progressBetween(frame, reverseCue, reverseCue + 34);

  // Hero tile scale/position smoothly reframes from centered large (760x456) to left column (540x360)
  const heroW = interpolate(trioSpring, [0, 1], [760, 540]);
  const heroH = interpolate(trioSpring, [0, 1], [456, 360]);
  const heroX = interpolate(trioSpring, [0, 1], [(1760 - 760) / 2, 32]);
  const heroY = interpolate(trioSpring, [0, 1], [190, 268]);

  return (
    <Stage tone="cyan" transientHeader={false}>
      {/* No whoosh SFX at frame 0 or across the Brand Sting boundary */}
      <Sfx name="pop-in" from={underneathCue} volume={0.22} />
      <Sfx name="chime-positive" from={sharpensCue} durationInFrames={42} volume={0.28} />
      <Sfx name="pop-in" from={proteinCue - 55} volume={0.24} />
      <Sfx name="pop-in" from={proteinCue} volume={0.26} />
      <Sfx name="slide" from={oppositeCue} durationInFrames={28} volume={0.24} />
      <Sfx name="glitch-short" from={destroyCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={reverseCue} volume={0.3} />

      <SceneBeat window={win}>
        {/* PHASE 1: Pure Gaussian static -> sharpens into image -> expands to Video + 3D Protein */}
        {phase1Opacity > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: phase1Opacity,
              transform: `translateY(${interpolate(phase2P, [0, 1], [0, -28])}px)`,
            }}
          >
            {/* Top dynamic status pill */}
            <div
              style={{
                position: "absolute",
                top: 76,
                left: 0,
                right: 0,
                display: "flex",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <Pill tone={heroNoise > 0.5 ? "cyan" : "emerald"} size="lg">
                {heroNoise > 0.5
                  ? "z_T ~ N(0, I) · Pure Random Static"
                  : "Iterative Denoising · Noise → Structure"}
              </Pill>
              {noisePillSpring > 0.01 && heroNoise > 0.2 ? (
                <div
                  style={{
                    opacity: noisePillSpring * (1 - sharpenProgress),
                    transform: `translateY(${interpolate(noisePillSpring, [0, 1], [12, 0])}px)`,
                  }}
                >
                  <Pill tone="amber" size="lg">
                    Zero Hidden Sketches
                  </Pill>
                </div>
              ) : null}
            </div>

            {/* Hero Noise -> Crisp Image Tile */}
            <div
              style={{
                position: "absolute",
                left: heroX,
                top: heroY,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 18,
              }}
            >
              <NoiseSceneTile
                width={heroW}
                height={heroH}
                noiseLevel={heroNoise}
                seedOffset={noiseTick}
                cols={24}
                rows={14}
                borderColor={
                  heroNoise > 0.5 ? TONE_STYLES.cyan.main : TONE_STYLES.emerald.main
                }
                glowColor={
                  heroNoise > 0.5 ? TONE_STYLES.cyan.glow : TONE_STYLES.emerald.glow
                }
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  color:
                    heroNoise > 0.5
                      ? TONE_STYLES.cyan.main
                      : TONE_STYLES.emerald.main,
                }}
              >
                <span>
                  {trioSpring > 0.4
                    ? "Photorealistic Image"
                    : `Noise Level: ${Math.round(heroNoise * 100)}%`}
                </span>
              </div>
            </div>

            {/* Companion Card 2: Smooth Video Clip */}
            {videoSpring > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 616,
                  top: 268,
                  width: 540,
                  opacity: videoSpring,
                  transform: `translateY(${interpolate(videoSpring, [0, 1], [28, 0])}px)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 540,
                    height: 360,
                    borderRadius: 22,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: `0 0 36px ${TONE_STYLES.cyan.glow}, 0 20px 44px rgba(0,0,0,0.38)`,
                    padding: 24,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TONE_STYLES.cyan.main,
                    }}
                  >
                    <span>SPACETIME FRAMES</span>
                    <span>24 FPS</span>
                  </div>
                  <svg width={492} height={210} viewBox="0 0 492 210">
                    {[0, 1, 2, 3].map((idx) => {
                      const shift = Math.sin((frame + idx * 14) * 0.09) * 14;
                      const x = 18 + idx * 116;
                      return (
                        <g key={idx}>
                          <rect
                            x={x}
                            y={24}
                            width={102}
                            height={152}
                            rx={12}
                            fill="#0D192F"
                            stroke={TONE_STYLES.cyan.main}
                            strokeWidth={2}
                            opacity={0.75 + idx * 0.08}
                          />
                          <circle
                            cx={x + 51 + shift * 0.5}
                            cy={82}
                            r={20}
                            fill={TONE_STYLES.amber.main}
                            opacity={0.85}
                          />
                          <path
                            d={`M ${x + 8} 152 L ${x + 38} ${112 + shift * 0.4} L ${x + 68} 138 L ${x + 94} 118 L ${x + 94} 166 L ${x + 8} 166 Z`}
                            fill="#1D4E7A"
                          />
                          <text
                            x={x + 51}
                            y={196}
                            textAnchor="middle"
                            fill={TOKENS.colors.textSecondary}
                            fontFamily={TOKENS.fonts.mono}
                            fontSize={14}
                            fontWeight={700}
                          >
                            t+{idx}
                          </text>
                        </g>
                      );
                    })}
                  </svg>
                  <div
                    style={{
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: "rgba(255,255,255,0.08)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${((frame * 2.2) % 100)}%`,
                        height: "100%",
                        backgroundColor: TONE_STYLES.cyan.main,
                      }}
                    />
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 700,
                    color: TONE_STYLES.cyan.main,
                  }}
                >
                  Coherent Video Clip
                </span>
              </div>
            ) : null}

            {/* Companion Card 3: 3D Folding Protein */}
            {proteinSpring > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 1196,
                  top: 268,
                  width: 532,
                  opacity: proteinSpring,
                  transform: `translateY(${interpolate(proteinSpring, [0, 1], [28, 0])}px)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    width: 532,
                    height: 360,
                    borderRadius: 22,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.emerald.border}`,
                    boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}, 0 20px 44px rgba(0,0,0,0.38)`,
                    padding: 24,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    <span>3D ATOMIC CLOUD</span>
                    <span>FOLDING</span>
                  </div>
                  <svg width={484} height={245} viewBox="0 0 484 245">
                    {Array.from({ length: 14 }).map((_, i) => {
                      const angle = i * 0.58 + frame * 0.03;
                      const x1 = 56 + i * 28;
                      const y1 = 122 + Math.sin(angle) * 58;
                      const y2 = 122 - Math.sin(angle) * 58;
                      const nextAngle = (i + 1) * 0.58 + frame * 0.03;
                      const nx = 56 + (i + 1) * 28;
                      const ny1 = 122 + Math.sin(nextAngle) * 58;
                      const ny2 = 122 - Math.sin(nextAngle) * 58;
                      return (
                        <g key={i}>
                          <line
                            x1={x1}
                            y1={y1}
                            x2={x1}
                            y2={y2}
                            stroke="rgba(255,255,255,0.22)"
                            strokeWidth={2}
                          />
                          {i < 13 ? (
                            <>
                              <line
                                x1={x1}
                                y1={y1}
                                x2={nx}
                                y2={ny1}
                                stroke={TONE_STYLES.emerald.main}
                                strokeWidth={3.5}
                              />
                              <line
                                x1={x1}
                                y1={y2}
                                x2={nx}
                                y2={ny2}
                                stroke={TONE_STYLES.cyan.main}
                                strokeWidth={3.5}
                              />
                            </>
                          ) : null}
                          <circle cx={x1} cy={y1} r={8} fill={TONE_STYLES.emerald.main} />
                          <circle cx={x1} cy={y2} r={7} fill={TONE_STYLES.cyan.main} />
                        </g>
                      );
                    })}
                  </svg>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                  }}
                >
                  3D Protein Structure
                </span>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* PHASE 2: The Paradox — Destroy Forward -> Play Reverse */}
        {phase2P > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: phase2P,
              transform: `translateY(${interpolate(phase2P, [0, 1], [32, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 38,
            }}
          >
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: TONE_STYLES.emerald.main,
                  marginBottom: 10,
                }}
              >
                THE CORE PARADOX
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 56,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.02em",
                }}
              >
                Destroy First.{" "}
                <span style={{ color: TONE_STYLES.emerald.main }}>
                  Play the Tape in Reverse.
                </span>
              </div>
            </div>

            {/* Forward Destroy Arrow + 4-stage visual strip + Reverse Create Arrow */}
            <div style={{ position: "relative", width: 1580, height: 460 }}>
              {/* Top Forward Destruction Arrow (left -> right) */}
              <svg
                width={1580}
                height={92}
                viewBox="0 0 1580 92"
                style={{ position: "absolute", top: 0, left: 0 }}
              >
                <defs>
                  <linearGradient id="destroyGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor={TONE_STYLES.amber.main} />
                    <stop offset="100%" stopColor={TONE_STYLES.rose.main} />
                  </linearGradient>
                </defs>
                {destroyProgress > 0.01 ? (
                  <>
                    <path
                      d="M 180 76 Q 790 6 1390 76"
                      fill="none"
                      stroke="url(#destroyGrad)"
                      strokeWidth={6}
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - destroyProgress}
                    />
                    {destroyProgress > 0.85 ? (
                      <polygon
                        points="1404,78 1378,64 1384,84"
                        fill={TONE_STYLES.rose.main}
                      />
                    ) : null}
                    <text
                      x={790}
                      y={32}
                      textAnchor="middle"
                      fill={TONE_STYLES.rose.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={22}
                      fontWeight={800}
                      opacity={destroyProgress}
                    >
                      1. FORWARD: ADD NOISE (DESTROY) →
                    </text>
                  </>
                ) : null}
              </svg>

              {/* 4-Stage Strip (Clean -> Noisy -> Static) */}
              <div
                style={{
                  position: "absolute",
                  top: 102,
                  left: 0,
                  right: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {[
                  { label: "Clean Data", noise: 0.0, tone: "emerald" as const },
                  { label: "Light Noise", noise: 0.35, tone: "cyan" as const },
                  { label: "Heavy Noise", noise: 0.72, tone: "amber" as const },
                  { label: "Pure Static", noise: 1.0, tone: "rose" as const },
                ].map((item, idx) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <NoiseSceneTile
                      width={344}
                      height={210}
                      noiseLevel={item.noise}
                      seedOffset={idx * 19 + 5}
                      cols={18}
                      rows={11}
                      borderColor={TONE_STYLES[item.tone].border}
                      glowColor={TONE_STYLES[item.tone].glow}
                    />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 700,
                        color: TONE_STYLES[item.tone].main,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Bottom Reverse Generation Arrow (right -> left) */}
              <svg
                width={1580}
                height={102}
                viewBox="0 0 1580 102"
                style={{ position: "absolute", bottom: 0, left: 0 }}
              >
                {reverseProgress > 0.01 ? (
                  <>
                    <path
                      d="M 1400 14 Q 790 88 188 14"
                      fill="none"
                      stroke={TONE_STYLES.emerald.main}
                      strokeWidth={7}
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - reverseProgress}
                    />
                    {reverseProgress > 0.85 ? (
                      <polygon
                        points="174,12 200,26 194,6"
                        fill={TONE_STYLES.emerald.main}
                      />
                    ) : null}
                    <text
                      x={790}
                      y={86}
                      textAnchor="middle"
                      fill={TONE_STYLES.emerald.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={24}
                      fontWeight={800}
                      opacity={reverseProgress}
                    >
                      ← 2. REVERSE: LEARN TO DENOISE (CREATE)
                    </text>
                  </>
                ) : null}
              </svg>
            </div>
          </div>
        ) : null}
      </SceneBeat>
    </Stage>
  );
};
