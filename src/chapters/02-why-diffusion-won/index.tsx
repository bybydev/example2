import React from "react";
import { AlertTriangle, CheckCircle2, Clock, Copy, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const WhyDiffusionWonChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0]; // P2
  const clip2 = clips[1]; // P3
  const b1 = clipRange(clip1, chapter.startFrame, 0, 941);
  const b2 = clipRange(clip2, chapter.startFrame, b1.end, chapter.durationInFrames - b1.end);

  // Beat 1 cues (P2)
  const vaeCue = cueFrame(clip1, "Variational", 190, chapter.startFrame);
  const blurryCue = cueFrame(clip1, "blurry", 401, chapter.startFrame);
  const advCue = cueFrame(clip1, "adversarial", 462, chapter.startFrame);
  const collapseCue = cueFrame(clip1, "collapsed", 599, chapter.startFrame);
  const pixelCue = cueFrame(clip1, "pixel", 734, chapter.startFrame);
  const wallCue = cueFrame(clip1, "wall", 824, chapter.startFrame);

  // Beat 2 cues (P3)
  const forgivingCue = cueFrame(clip2, "forgiving", 282, chapter.startFrame);
  const rivalryCue = cueFrame(clip2, "rivalry", 410, chapter.startFrame);
  const beatCue = cueFrame(clip2, "beat", 633, chapter.startFrame);
  const dropCue = cueFrame(clip2, "dropping", 703, chapter.startFrame);
  const preservingCue = cueFrame(clip2, "preserving", 820, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 10, fadeOutFrames: 10 });
  const win2 = sceneWindow(frame, b2.start, b2.end, {
    fadeInFrames: 10,
    keepAtEnd: true,
  });

  // Beat 1 progressive 1 -> 2 -> 3 centered card row
  const sVae = springAt(frame, fps, vaeCue);
  const sBlur = springAt(frame, fps, blurryCue);
  const sGan = springAt(frame, fps, advCue);
  const sCollapse = springAt(frame, fps, collapseCue);
  const sPixel = springAt(frame, fps, pixelCue);
  const sWall = springAt(frame, fps, wallCue);

  // Self-centering horizontal row offset for 3 cards of width 532 + gap 42 (total 1680)
  const cardW = 532;
  const gap = 42;
  const rowShiftX =
    interpolate(sGan, [0, 1], [(cardW + gap) / 2, 0]) +
    interpolate(sPixel, [0, 1], [(cardW + gap) / 2, 0]);
  // Opening sub-beat before Variational enters: fades out cleanly into the card row
  const openerFade = 1 - sVae;

  // Beat 2 smooth vertical reframe when benchmark panel mounts
  const sStepZoom = springAt(frame, fps, forgivingCue);
  const sStable = springAt(frame, fps, rivalryCue);
  const sBench = springAt(frame, fps, beatCue);
  const dropProgress = progressBetween(frame, dropCue, dropCue + 36);
  const sVariety = springAt(frame, fps, preservingCue);

  // Active staircase steps progress smoothly from frame 0 of beat 2
  const stairFill = progressBetween(frame, b2.start + 12, forgivingCue + 40);

  return (
    <Stage
      chapterIndex="02"
      chapterTitle="Why Diffusion Won"
      tone="cyan"
    >
      {/* No whoosh at chapter start (Brand Sting carries its own audio right before Ch 2) */}
      <Sfx name="pop-in" from={vaeCue} volume={0.24} />
      <Sfx name="click-subtle" from={blurryCue} volume={0.28} />
      <Sfx name="slide" from={advCue} durationInFrames={26} volume={0.26} />
      <Sfx name="error-buzz" from={collapseCue} volume={0.26} />
      <Sfx name="pop-in" from={pixelCue} volume={0.26} />
      <Sfx name="thud-low" from={wallCue} volume={0.32} />

      <Sfx name="pop-in" from={forgivingCue} volume={0.26} />
      <Sfx name="slide" from={beatCue} durationInFrames={26} volume={0.26} />
      <Sfx name="scale-down" from={dropCue} durationInFrames={36} volume={0.28} />
      <Sfx name="success-ding" from={preservingCue} durationInFrames={32} volume={0.28} />

      {/* BEAT 1 (P2): The One-Shot Generation Trap */}
      <SceneBeat window={win1}>
        {/* Crisp opening framing visual (0..6.4s) so beat never starts static or blank */}
        {openerFade > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
              opacity: openerFade,
              transform: `scale(${interpolate(sVae, [0, 1], [1, 0.94])})`,
            }}
          >
            <Pill tone="rose" size="lg">
              THE ONE-LEAP GENERATION PROBLEM
            </Pill>
            <svg width={1200} height={240} viewBox="0 0 1200 240">
              <rect
                x={40}
                y={50}
                width={260}
                height={140}
                rx={20}
                fill={TOKENS.colors.surface}
                stroke={TONE_STYLES.cyan.border}
                strokeWidth={2.5}
              />
              <text
                x={170}
                y={114}
                textAnchor="middle"
                fill={TONE_STYLES.cyan.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={24}
                fontWeight={800}
              >
                PURE NOISE
              </text>
              <text
                x={170}
                y={148}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
              >
                z ~ N(0, I)
              </text>

              <path
                d="M 320 120 Q 600 18 870 120"
                fill="none"
                stroke={TONE_STYLES.rose.main}
                strokeWidth={5}
                strokeDasharray="12 10"
                pathLength={1}
                strokeDashoffset={1 - progressBetween(frame, b1.start + 20, b1.start + 95)}
              />
              <text
                x={600}
                y={56}
                textAnchor="middle"
                fill={TONE_STYLES.rose.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={800}
              >
                1 GIANT LEAP?
              </text>

              <rect
                x={900}
                y={50}
                width={260}
                height={140}
                rx={20}
                fill={TOKENS.colors.surface}
                stroke={TONE_STYLES.emerald.border}
                strokeWidth={2.5}
              />
              <text
                x={1030}
                y={114}
                textAnchor="middle"
                fill={TONE_STYLES.emerald.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={24}
                fontWeight={800}
              >
                REAL IMAGE
              </text>
              <text
                x={1030}
                y={148}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
              >
                High-Detail Pixels
              </text>
            </svg>
          </div>
        ) : null}

        {/* Progressive 3-column comparison row */}
        {sVae > 0.01 ? (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 36,
              transform: `translateY(${interpolate(sWall, [0, 1], [34, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "stretch",
                gap,
                width: cardW * 3 + gap * 2,
                transform: `translateX(${rowShiftX}px)`,
              }}
            >
              {/* Card 1: VAE */}
              <div
                style={{
                  width: cardW,
                  opacity: sVae,
                  transform: `translateY(${interpolate(sVae, [0, 1], [24, 0])}px)`,
                }}
              >
                <Card
                  tone={sBlur > 0.2 ? "amber" : "cyan"}
                  glow={sBlur > 0.2}
                  padding={28}
                  style={{ height: 520, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                >
                  <div>
                    <Pill tone="cyan" size="sm">
                      APPROACH 01
                    </Pill>
                    <div
                      style={{
                        marginTop: 14,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 34,
                        fontWeight: 700,
                      }}
                    >
                      Variational Autoencoder
                    </div>
                  </div>

                  {/* SVG showing clean compression turning blurry on decode */}
                  <svg width={472} height={240} viewBox="0 0 472 240">
                    <defs>
                      <filter id="vaeBlur">
                        <feGaussianBlur stdDeviation={sBlur * 7} />
                      </filter>
                    </defs>
                    <rect
                      x={24}
                      y={32}
                      width={126}
                      height={160}
                      rx={14}
                      fill="#12213A"
                      stroke={TONE_STYLES.cyan.border}
                      strokeWidth={2}
                    />
                    <circle cx={87} cy={92} r={26} fill={TONE_STYLES.cyan.main} />
                    <path d="M 42 172 L 87 124 L 132 172 Z" fill={TONE_STYLES.emerald.main} />
                    <text
                      x={87}
                      y={216}
                      textAnchor="middle"
                      fill={TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                    >
                      Input
                    </text>

                    {/* Bottleneck */}
                    <polygon
                      points="170,58 232,90 232,134 170,166"
                      fill={TONE_STYLES.cyan.bg}
                      stroke={TONE_STYLES.cyan.main}
                      strokeWidth={2}
                    />
                    <polygon
                      points="240,90 302,58 302,166 240,134"
                      fill={TONE_STYLES.amber.bg}
                      stroke={TONE_STYLES.amber.main}
                      strokeWidth={2}
                    />
                    <text
                      x={236}
                      y={117}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={15}
                      fontWeight={800}
                    >
                      z
                    </text>

                    {/* Blurry Output */}
                    <rect
                      x={322}
                      y={32}
                      width={126}
                      height={160}
                      rx={14}
                      fill="#12213A"
                      stroke={sBlur > 0.2 ? TONE_STYLES.amber.main : TONE_STYLES.cyan.border}
                      strokeWidth={2}
                    />
                    <g filter="url(#vaeBlur)">
                      <circle cx={385} cy={92} r={26} fill={TONE_STYLES.cyan.main} />
                      <path d="M 340 172 L 385 124 L 430 172 Z" fill={TONE_STYLES.emerald.main} />
                    </g>
                    <text
                      x={385}
                      y={216}
                      textAnchor="middle"
                      fill={sBlur > 0.2 ? TONE_STYLES.amber.main : TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={16}
                      fontWeight={700}
                    >
                      {sBlur > 0.2 ? "Averaged" : "Output"}
                    </text>
                  </svg>

                  <div style={{ minHeight: 54, display: "flex", alignItems: "center" }}>
                    {sBlur > 0.01 ? (
                      <div
                        style={{
                          opacity: sBlur,
                          transform: `translateY(${interpolate(sBlur, [0, 1], [12, 0])}px)`,
                          width: "100%",
                        }}
                      >
                        <Pill tone="amber" size="md" style={{ width: "100%", justifyContent: "center" }}>
                          <AlertTriangle size={18} /> Blurry Averaged Edges
                        </Pill>
                      </div>
                    ) : null}
                  </div>
                </Card>
              </div>

              {/* Card 2: GAN */}
              {sGan > 0.01 ? (
                <div
                  style={{
                    width: cardW,
                    opacity: sGan,
                    transform: `translateY(${interpolate(sGan, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <Card
                    tone={sCollapse > 0.2 ? "rose" : "cyan"}
                    glow={sCollapse > 0.2}
                    padding={28}
                    style={{ height: 520, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                  >
                    <div>
                      <Pill tone="rose" size="sm">
                        APPROACH 02
                      </Pill>
                      <div
                        style={{
                          marginTop: 14,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 34,
                          fontWeight: 700,
                        }}
                      >
                        Adversarial Network (GAN)
                      </div>
                    </div>

                    {/* Generator vs Discriminator duel -> repeated collapsed faces */}
                    <svg width={472} height={240} viewBox="0 0 472 240">
                      <rect
                        x={16}
                        y={22}
                        width={170}
                        height={76}
                        rx={14}
                        fill={TONE_STYLES.cyan.bg}
                        stroke={TONE_STYLES.cyan.main}
                        strokeWidth={2}
                      />
                      <text
                        x={101}
                        y={67}
                        textAnchor="middle"
                        fill={TONE_STYLES.cyan.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={19}
                        fontWeight={800}
                      >
                        Generator
                      </text>

                      <rect
                        x={286}
                        y={22}
                        width={170}
                        height={76}
                        rx={14}
                        fill={TONE_STYLES.rose.bg}
                        stroke={TONE_STYLES.rose.main}
                        strokeWidth={2}
                      />
                      <text
                        x={371}
                        y={67}
                        textAnchor="middle"
                        fill={TONE_STYLES.rose.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={18}
                        fontWeight={800}
                      >
                        Discriminator
                      </text>

                      <line x1={192} y1={48} x2={278} y2={48} stroke={TONE_STYLES.cyan.main} strokeWidth={3} />
                      <line x1={278} y1={74} x2={192} y2={74} stroke={TONE_STYLES.rose.main} strokeWidth={3} />
                      <text
                        x={236}
                        y={66}
                        textAnchor="middle"
                        fill={TONE_STYLES.amber.main}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={15}
                        fontWeight={800}
                      >
                        VS
                      </text>

                      {/* Mode collapse repeated identical circles */}
                      {sCollapse > 0.01 ? (
                        <g opacity={sCollapse}>
                          {[0, 1, 2, 3].map((i) => (
                            <g key={i} transform={`translate(${44 + i * 104}, 136)`}>
                              <rect
                                x={0}
                                y={0}
                                width={78}
                                height={78}
                                rx={14}
                                fill="rgba(251, 113, 133, 0.14)"
                                stroke={TONE_STYLES.rose.main}
                                strokeWidth={2}
                              />
                              <circle cx={39} cy={31} r={14} fill={TONE_STYLES.rose.main} opacity={0.85} />
                              <path
                                d="M 19 64 Q 39 48 59 64"
                                fill="none"
                                stroke={TONE_STYLES.rose.main}
                                strokeWidth={4}
                                strokeLinecap="round"
                              />
                            </g>
                          ))}
                        </g>
                      ) : null}
                    </svg>

                    <div style={{ minHeight: 54, display: "flex", alignItems: "center" }}>
                      {sCollapse > 0.01 ? (
                        <div
                          style={{
                            opacity: sCollapse,
                            transform: `translateY(${interpolate(sCollapse, [0, 1], [12, 0])}px)`,
                            width: "100%",
                          }}
                        >
                          <Pill tone="rose" size="md" style={{ width: "100%", justifyContent: "center" }}>
                            <Copy size={18} /> Fragile Duel · Mode Collapse
                          </Pill>
                        </div>
                      ) : null}
                    </div>
                  </Card>
                </div>
              ) : null}

              {/* Card 3: Autoregressive Pixel-by-Pixel */}
              {sPixel > 0.01 ? (
                <div
                  style={{
                    width: cardW,
                    opacity: sPixel,
                    transform: `translateY(${interpolate(sPixel, [0, 1], [24, 0])}px)`,
                  }}
                >
                  <Card
                    tone="amber"
                    padding={28}
                    style={{ height: 520, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
                  >
                    <div>
                      <Pill tone="amber" size="sm">
                        APPROACH 03
                      </Pill>
                      <div
                        style={{
                          marginTop: 14,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 34,
                          fontWeight: 700,
                        }}
                      >
                        Pixel Autoregressive
                      </div>
                    </div>

                    {/* Slow pixel-by-pixel scanner grid */}
                    <svg width={472} height={240} viewBox="0 0 472 240">
                      {Array.from({ length: 48 }).map((_, idx) => {
                        const row = Math.floor(idx / 8);
                        const col = idx % 8;
                        const activeCount = Math.min(
                          48,
                          Math.floor(Math.max(0, frame - pixelCue) / 3)
                        );
                        const filled = idx < activeCount;
                        const isHead = idx === activeCount;
                        return (
                          <rect
                            key={idx}
                            x={84 + col * 38}
                            y={18 + row * 34}
                            width={32}
                            height={28}
                            rx={6}
                            fill={
                              isHead
                                ? TONE_STYLES.amber.main
                                : filled
                                  ? TONE_STYLES.cyan.bg
                                  : "rgba(255,255,255,0.04)"
                            }
                            stroke={
                              isHead
                                ? TONE_STYLES.amber.main
                                : filled
                                  ? TONE_STYLES.cyan.border
                                  : "rgba(255,255,255,0.1)"
                            }
                            strokeWidth={1.5}
                          />
                        );
                      })}
                    </svg>

                    <Pill tone="amber" size="md" style={{ width: "100%", justifyContent: "center" }}>
                      <Clock size={18} /> 1 Pixel at a Time · Painfully Slow
                    </Pill>
                  </Card>
                </div>
              ) : null}
            </div>

            {/* Bottom wall banner on "wall" */}
            {sWall > 0.01 ? (
              <div
                style={{
                  opacity: sWall,
                  transform: `translateY(${interpolate(sWall, [0, 1], [18, 0])}px)`,
                  padding: "16px 36px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2px solid ${TONE_STYLES.rose.main}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: TONE_STYLES.rose.main,
                  letterSpacing: "0.04em",
                }}
              >
                THE WALL: JUMPING STRAIGHT FROM NOISE TO REALISM IS TOO BIG A LEAP
              </div>
            ) : null}
          </div>
        ) : null}
      </SceneBeat>

      {/* BEAT 2 (P3): Tiny Forgiving Steps + 2021 ImageNet Benchmark */}
      <SceneBeat window={win2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            transform: `translateY(${interpolate(sBench, [0, 1], [120, 12])}px)`,
          }}
        >
          <SectionTitle
            title="Tiny Forgiving Steps Beat One Giant Leap"
            tone="emerald"
            style={{ marginBottom: 24 }}
          />

          {/* Multi-step staircase path from Noise -> Realistic Data */}
          <svg width={1560} height={270} viewBox="0 0 1560 270">
            <rect
              x={20}
              y={140}
              width={180}
              height={94}
              rx={18}
              fill={TOKENS.colors.surface}
              stroke={TONE_STYLES.cyan.border}
              strokeWidth={2}
            />
            <text
              x={110}
              y={182}
              textAnchor="middle"
              fill={TONE_STYLES.cyan.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={800}
            >
              NOISE
            </text>
            <text
              x={110}
              y={210}
              textAnchor="middle"
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
            >
              t = T
            </text>

            {/* 8 stepping stones */}
            {Array.from({ length: 8 }).map((_, idx) => {
              const stepProgress = Math.max(0, Math.min(1, stairFill * 8 - idx));
              if (stepProgress <= 0.01) return null;
              const x = 250 + idx * 136;
              const y = 186 - idx * 18;
              const highlighted = idx === 4 && sStepZoom > 0.2;
              return (
                <g key={idx} opacity={stepProgress}>
                  {idx < 7 ? (
                    <line
                      x1={x + 88}
                      y1={y + 18}
                      x2={x + 136}
                      y2={y}
                      stroke={TONE_STYLES.emerald.main}
                      strokeWidth={3}
                      strokeDasharray="6 5"
                    />
                  ) : null}
                  <rect
                    x={x}
                    y={y}
                    width={92}
                    height={48}
                    rx={12}
                    fill={
                      highlighted
                        ? TONE_STYLES.emerald.bg
                        : TOKENS.colors.surfaceElevated
                    }
                    stroke={
                      highlighted
                        ? TONE_STYLES.emerald.main
                        : TONE_STYLES.cyan.border
                    }
                    strokeWidth={highlighted ? 3 : 1.8}
                  />
                  <text
                    x={x + 46}
                    y={y + 30}
                    textAnchor="middle"
                    fill={
                      highlighted
                        ? TONE_STYLES.emerald.main
                        : TOKENS.colors.textPrimary
                    }
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={700}
                  >
                    −Δε
                  </text>
                </g>
              );
            })}

            <rect
              x={1354}
              y={32}
              width={186}
              height={94}
              rx={18}
              fill={TONE_STYLES.emerald.bg}
              stroke={TONE_STYLES.emerald.main}
              strokeWidth={2.5}
            />
            <text
              x={1447}
              y={74}
              textAnchor="middle"
              fill={TONE_STYLES.emerald.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={800}
            >
              REAL DATA
            </text>
            <text
              x={1447}
              y={102}
              textAnchor="middle"
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={16}
            >
              t = 0
            </text>
          </svg>

          {/* Mid-beat stability badges */}
          <div style={{ display: "flex", gap: 20, minHeight: 52, marginBottom: 24 }}>
            {sStepZoom > 0.01 ? (
              <div
                style={{
                  opacity: sStepZoom,
                  transform: `translateY(${interpolate(sStepZoom, [0, 1], [14, 0])}px)`,
                }}
              >
                <Pill tone="cyan" size="md">
                  <Sparkles size={18} /> Tiny Sliver of Noise Removed per Step
                </Pill>
              </div>
            ) : null}
            {sStable > 0.01 ? (
              <div
                style={{
                  opacity: sStable,
                  transform: `translateY(${interpolate(sStable, [0, 1], [14, 0])}px)`,
                }}
              >
                <Pill tone="emerald" size="md">
                  <CheckCircle2 size={18} /> Simple Stable Regression — No Adversarial Duel
                </Pill>
              </div>
            ) : null}
          </div>

          {/* 2021 ImageNet 256×256 FID Benchmark Comparison Card */}
          {sBench > 0.01 ? (
            <div
              style={{
                width: 1420,
                opacity: sBench,
                transform: `translateY(${interpolate(sBench, [0, 1], [28, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow padding={32}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: 24,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                    <BrandChip name="openai" label="Dhariwal & Nichol (2021)" size={24} tone="cyan" />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 28,
                        fontWeight: 700,
                      }}
                    >
                      ImageNet 256×256 · Fréchet Inception Distance (FID)
                    </span>
                  </div>
                  <Pill tone="emerald" size="sm">
                    LOWER IS BETTER ↓
                  </Pill>
                </div>

                {/* BigGAN-deep Bar */}
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                    <div
                      style={{
                        width: 260,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      BigGAN-deep (GAN)
                    </div>
                    <div
                      style={{
                        flex: 1,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${interpolate(sBench, [0, 1], [0, 86])}%`,
                          height: "100%",
                          borderRadius: 12,
                          backgroundColor: TONE_STYLES.rose.main,
                          opacity: 0.85,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        width: 120,
                        textAlign: "right",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 32,
                        fontWeight: 800,
                        color: TONE_STYLES.rose.main,
                      }}
                    >
                      6.95
                    </div>
                  </div>

                  {/* Diffusion ADM-G Bar */}
                  <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                    <div
                      style={{
                        width: 260,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 800,
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      Diffusion (ADM-G)
                    </div>
                    <div
                      style={{
                        flex: 1,
                        height: 44,
                        borderRadius: 12,
                        backgroundColor: "rgba(255,255,255,0.06)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${interpolate(dropProgress, [0, 1], [86, 57])}%`,
                          height: "100%",
                          borderRadius: 12,
                          backgroundColor: TONE_STYLES.emerald.main,
                          boxShadow: `0 0 24px ${TONE_STYLES.emerald.glow}`,
                        }}
                      />
                    </div>
                    <div
                      style={{
                        width: 120,
                        textAlign: "right",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 32,
                        fontWeight: 800,
                        color: TONE_STYLES.emerald.main,
                      }}
                    >
                      {interpolate(dropProgress, [0, 1], [6.95, 4.59]).toFixed(2)}
                    </div>
                  </div>
                </div>

                {/* Richer visual variety callout */}
                <div style={{ marginTop: 22, minHeight: 44, display: "flex", justifyContent: "flex-end" }}>
                  {sVariety > 0.01 ? (
                    <div
                      style={{
                        opacity: sVariety,
                        transform: `translateY(${interpolate(sVariety, [0, 1], [12, 0])}px)`,
                      }}
                    >
                      <Pill tone="emerald" size="md">
                        <CheckCircle2 size={18} /> Higher Fidelity + Richer Distribution Coverage
                      </Pill>
                    </div>
                  ) : null}
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
