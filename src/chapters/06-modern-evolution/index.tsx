import React from "react";
import { ArrowRight, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { BrandChip } from "../../ui/logos";
import { EquationBlock, texTone } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat, StatCallout } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const ModernEvolutionChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P12
  const c2 = clips[1]; // P13
  const c3 = clips[2]; // P14

  const b1 = clipRange(c1, chapter.startFrame, 0, 915);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 858);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, chapter.durationInFrames - b2.end);

  // Beat 1 (P12) cues
  const brutallyCue = cueFrame(c1, "brutally", 288, chapter.startFrame);
  const samplersCue = cueFrame(c1, "samplers", 380, chapter.startFrame);
  const weightsCue = cueFrame(c1, "weights", 530, chapter.startFrame);
  const cutsCue = cueFrame(c1, "cuts", 729, chapter.startFrame);
  const fasterCue = cueFrame(c1, "faster", 880, chapter.startFrame);

  // Beat 2 (P13) cues
  const struggledCue = cueFrame(c2, "struggled", 180, chapter.startFrame);
  const replacedCue = cueFrame(c2, "replaced", 320, chapter.startFrame);
  const patchesCue = cueFrame(c2, "patches", 471, chapter.startFrame);
  const scalingCue = cueFrame(c2, "scaling", 582, chapter.startFrame);
  const frontierCue = cueFrame(c2, "frontier", 746, chapter.startFrame);

  // Beat 3 (P14) cues
  const twistingCue = cueFrame(c3, "twisting", 180, chapter.startFrame);
  const straightCue = cueFrame(c3, "straight", 501, chapter.startFrame);
  const velocityCue = cueFrame(c3, "velocity", 697, chapter.startFrame);
  const roughlyCue = cueFrame(c3, "roughly", 826, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end);
  const win2 = sceneWindow(frame, b2.start, b2.end);
  const win3 = sceneWindow(frame, b3.start, b3.end, { keepAtEnd: true });

  // Beat 1 states
  const sBrutal = springAt(frame, fps, brutallyCue);
  const sDDIM = springAt(frame, fps, samplersCue);
  const sWeights = springAt(frame, fps, weightsCue);
  const sCuts = springAt(frame, fps, cutsCue);
  const sFaster = springAt(frame, fps, fasterCue);
  const slowScanPct = ((frame - b1.start) * 0.45) % 100;
  const ddimArcDraw = progressBetween(frame, samplersCue + 10, cutsCue);

  // Beat 2 states
  const sStrug = springAt(frame, fps, struggledCue);
  const sRep = springAt(frame, fps, replacedCue);
  const sPatch = springAt(frame, fps, patchesCue);
  const sScale = springAt(frame, fps, scalingCue);
  const curveDraw = progressBetween(frame, scalingCue, scalingCue + 46);
  const sFrontier = springAt(frame, fps, frontierCue);

  // Beat 3 states
  const curvePathDraw = progressBetween(frame, twistingCue, twistingCue + 58);
  const straightDraw = progressBetween(frame, straightCue, straightCue + 36);
  const sVel = springAt(frame, fps, velocityCue);
  const sRoughly = springAt(frame, fps, roughlyCue);

  const flowTex = String.raw`${texTone("cyan", "z_t")} \;=\; (1 - t)\,${texTone("emerald", "z_0")} \;+\; t\,${texTone("amber", "z_1")} \qquad ${texTone("emerald", String.raw`v_\theta(z_t, t) \approx z_1 - z_0`)}`;

  return (
    <Stage chapterIndex="06" chapterTitle="DiT & Rectified Flow" tone="emerald">
      {/* Beat 1 SFX */}
      <Sfx name="thud-low" from={brutallyCue} volume={0.28} />
      <Sfx name="slide" from={samplersCue} durationInFrames={26} volume={0.26} />
      <Sfx name="pop-in" from={weightsCue} volume={0.24} />
      <Sfx name="scale-down" from={cutsCue} durationInFrames={36} volume={0.28} />
      <Sfx name="chime-positive" from={fasterCue} durationInFrames={30} volume={0.26} />

      {/* Beat 2 SFX */}
      <Sfx name="click-subtle" from={struggledCue} volume={0.24} />
      <Sfx name="slide" from={replacedCue} durationInFrames={24} volume={0.24} />
      <Sfx name="magnetic-snap" from={patchesCue} volume={0.28} />
      <Sfx name="scale-down" from={scalingCue} durationInFrames={36} volume={0.26} />
      <Sfx name="pop-in" from={frontierCue} volume={0.26} />

      {/* Beat 3 SFX */}
      <Sfx name="marker-draw" from={twistingCue} volume={0.26} />
      <Sfx name="swish" from={straightCue} volume={0.3} />
      <Sfx name="pop-in" from={velocityCue} volume={0.28} />
      <Sfx name="success-ding" from={roughlyCue} durationInFrames={32} volume={0.28} />

      {/* BEAT 1 (P12): Breaking the 1,000-Step Bottleneck (DDPM vs DDIM) */}
      <SceneBeat window={win1}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            gap: 36,
            transform: `translateY(${interpolate(sDDIM, [0, 1], [110, 12])}px)`,
          }}
        >
          {/* Track 1: 1,000 Jittery Stochastic DDPM Steps */}
          <Card
            tone={sBrutal > 0.2 ? "rose" : "amber"}
            glow={sBrutal > 0.2}
            padding={28}
            style={{ width: 1580 }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                Classic DDPM · Stochastic Markov Walk
              </span>
              <Pill tone="rose" size="md">
                1,000 Sequential Steps
              </Pill>
            </div>
            <svg width={1520} height={92} viewBox="0 0 1520 92">
              {Array.from({ length: 80 }).map((_, i) => {
                const x = 14 + i * 18.8;
                const jitter = Math.sin(i * 7.3) * 14;
                const active = (i / 80) * 100 <= slowScanPct;
                return (
                  <rect
                    key={i}
                    x={x}
                    y={30 + jitter * 0.5}
                    width={9}
                    height={36}
                    rx={3}
                    fill={active ? TONE_STYLES.rose.main : "rgba(251,113,133,0.28)"}
                  />
                );
              })}
            </svg>
          </Card>

          {/* Track 2: DDIM Deterministic Step Skipping */}
          {sDDIM > 0.01 ? (
            <div
              style={{
                width: 1580,
                opacity: sDDIM,
                transform: `translateY(${interpolate(sDDIM, [0, 1], [28, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow={sCuts > 0.2} padding={28}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                      DDIM Sampler · Deterministic Step Skipping
                    </span>
                    {sWeights > 0.01 ? (
                      <div style={{ opacity: sWeights, transform: `scale(${interpolate(sWeights, [0, 1], [0.85, 1])})` }}>
                        <Pill tone="cyan" size="sm">
                          IDENTICAL TRAINED WEIGHTS
                        </Pill>
                      </div>
                    ) : null}
                  </div>
                  <Pill tone="emerald" size="md">
                    {sCuts > 0.2 ? "20–50 Steps" : "Skip Intervals Smoothly"}
                  </Pill>
                </div>

                <svg width={1520} height={140} viewBox="0 0 1520 140">
                  {/* Smooth wide skipping arcs */}
                  {[0, 1, 2, 3, 4].map((hop) => {
                    const x1 = 44 + hop * 290;
                    const x2 = x1 + 290;
                    const hopP = Math.max(0, Math.min(1, ddimArcDraw * 5 - hop));
                    return (
                      <g key={hop}>
                        <circle cx={x1} cy={104} r={11} fill={TONE_STYLES.emerald.main} />
                        <path
                          d={`M ${x1} 104 Q ${(x1 + x2) / 2} 14 ${x2} 104`}
                          fill="none"
                          stroke={TONE_STYLES.emerald.main}
                          strokeWidth={5}
                          strokeLinecap="round"
                          pathLength={1}
                          strokeDasharray={1}
                          strokeDashoffset={1 - hopP}
                        />
                        {hop === 4 ? (
                          <circle cx={x2} cy={104} r={12} fill={TONE_STYLES.cyan.main} stroke="#F8FAFC" strokeWidth={3} />
                        ) : null}
                      </g>
                    );
                  })}
                </svg>
              </Card>
            </div>
          ) : null}

          {/* Bottom Speedup Stat Row on "cuts" / "faster" */}
          <div style={{ minHeight: 152, display: "flex", gap: 36 }}>
            {sCuts > 0.01 ? (
              <div
                style={{
                  opacity: sCuts,
                  transform: `scale(${interpolate(sCuts, [0, 1], [0.9, 1])})`,
                  display: "flex",
                  gap: 36,
                }}
              >
                <StatCallout
                  label="Step Reduction"
                  value="1,000 → 25"
                  detail="Song, Meng & Ermon (DDIM, 2020)"
                  tone="cyan"
                  style={{ width: 420 }}
                />
                <StatCallout
                  label="Inference Speedup"
                  value="10× – 50×"
                  detail="Same weights · Deterministic ODE path"
                  tone="emerald"
                  glow={sFaster > 0.2}
                  style={{ width: 420 }}
                />
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P13): Replacing U-Net with Diffusion Transformers (DiT) */}
      <SceneBeat window={win2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            gap: 28,
          }}
        >
          {/* Main Top Row: U-Net (left) -> DiT Patch Transformer (center) -> Scaling Curve (right) */}
          <div
            style={{
              position: "relative",
              width: 1680,
              height: 540,
            }}
          >
            {/* U-Net Hourglass Card — starts centered, glides left when DiT enters */}
            <div
              style={{
                position: "absolute",
                top: 40,
                left: interpolate(sRep, [0, 1], [610, 12]),
                width: 440,
                opacity: interpolate(sScale, [0, 1], [1, 0.72]),
              }}
            >
              <Card tone={sStrug > 0.2 ? "rose" : "amber"} glow={sStrug > 0.2 && sRep < 0.2} padding={24} style={{ height: 460, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <Pill tone={sStrug > 0.2 ? "rose" : "amber"} size="sm">
                    {sStrug > 0.2 ? "SCALING CEILING" : "CLASSIC BACKBONE"}
                  </Pill>
                  <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                    Convolutional U-Net
                  </div>
                </div>
                <svg width={388} height={240} viewBox="0 0 388 240">
                  {/* Hourglass encoder-decoder bars */}
                  {[
                    { x: 24, h: 190 },
                    { x: 78, h: 140 },
                    { x: 132, h: 90 },
                    { x: 186, h: 64 },
                    { x: 240, h: 90 },
                    { x: 294, h: 140 },
                    { x: 344, h: 190 },
                  ].map((b, i) => (
                    <rect
                      key={i}
                      x={b.x}
                      y={(240 - b.h) / 2}
                      width={32}
                      height={b.h}
                      rx={8}
                      fill={TONE_STYLES.amber.bg}
                      stroke={TONE_STYLES.amber.main}
                      strokeWidth={2}
                    />
                  ))}
                  {/* Skip connection dashed bridges */}
                  <line x1={56} y1={42} x2={344} y2={42} stroke={TONE_STYLES.amber.main} strokeWidth={2} strokeDasharray="6 5" />
                  <line x1={110} y1={66} x2={294} y2={66} stroke={TONE_STYLES.amber.main} strokeWidth={2} strokeDasharray="6 5" />
                </svg>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TONE_STYLES.amber.main, fontWeight: 700 }}>
                  Hits scaling ceiling at high compute
                </div>
              </Card>
            </div>

            {/* Arrow U-Net -> DiT */}
            {sRep > 0.05 ? (
              <div
                style={{
                  position: "absolute",
                  left: 464,
                  top: 246,
                  opacity: sRep,
                }}
              >
                <ArrowRight size={44} color={TONE_STYLES.cyan.main} strokeWidth={3} />
              </div>
            ) : null}

            {/* DiT Patch Transformer Card */}
            {sRep > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 40,
                  left: 520,
                  width: 550,
                  opacity: sRep,
                  transform: `translateY(${interpolate(sRep, [0, 1], [24, 0])}px)`,
                }}
              >
                <Card tone="cyan" glow padding={24} style={{ height: 460, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div>
                    <Pill tone="cyan" size="sm">2023 · PEEBLES &amp; XIE</Pill>
                    <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                      Diffusion Transformer (DiT)
                    </div>
                  </div>

                  {/* Latent grid -> Patch tokens -> Transformer blocks */}
                  <svg width={500} height={240} viewBox="0 0 500 240">
                    {/* 3x3 Latent Patch Grid */}
                    {Array.from({ length: 9 }).map((_, idx) => {
                      const r = Math.floor(idx / 3);
                      const c = idx % 3;
                      const spread = sPatch * 6;
                      return (
                        <rect
                          key={idx}
                          x={16 + c * (38 + spread)}
                          y={54 + r * (38 + spread)}
                          width={34}
                          height={34}
                          rx={6}
                          fill={TONE_STYLES.cyan.bg}
                          stroke={TONE_STYLES.cyan.main}
                          strokeWidth={2}
                        />
                      );
                    })}
                    <text x={80} y={214} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                      Latent Patches
                    </text>

                    {/* Arrow */}
                    <line x1={164} y1={118} x2={220} y2={118} stroke={TONE_STYLES.cyan.main} strokeWidth={3.5} />

                    {/* Stacked Transformer Blocks */}
                    {[0, 1, 2].map((blk) => (
                      <g key={blk} transform={`translate(234, ${26 + blk * 64})`}>
                        <rect
                          width={248}
                          height={50}
                          rx={12}
                          fill={TOKENS.colors.surfaceElevated}
                          stroke={TONE_STYLES.emerald.main}
                          strokeWidth={2}
                        />
                        <text
                          x={124}
                          y={31}
                          textAnchor="middle"
                          fill={TOKENS.colors.textPrimary}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={16}
                          fontWeight={700}
                        >
                          DiT Block {blk + 1} (adaLN)
                        </text>
                      </g>
                    ))}
                  </svg>

                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TONE_STYLES.cyan.main, fontWeight: 700 }}>
                    Same scalable Transformer recipe as LLMs
                  </div>
                </Card>
              </div>
            ) : null}

            {/* Scaling Law Curve Card (Gflops vs FID -> 2.27) */}
            {sScale > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 40,
                  right: 12,
                  width: 560,
                  opacity: sScale,
                  transform: `translateX(${interpolate(sScale, [0, 1], [32, 0])}px)`,
                }}
              >
                <Card tone="emerald" glow padding={24} style={{ height: 460, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Pill tone="emerald" size="sm">CLEAN SCALING LAWS</Pill>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                      ImageNet 256×256
                    </span>
                  </div>

                  <svg width={508} height={290} viewBox="0 0 508 290">
                    {/* Axes */}
                    <line x1={58} y1={24} x2={58} y2={236} stroke="rgba(255,255,255,0.28)" strokeWidth={2} />
                    <line x1={58} y1={236} x2={480} y2={236} stroke="rgba(255,255,255,0.28)" strokeWidth={2} />
                    <text x={270} y={274} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                      Model Compute (Gflops) →
                    </text>
                    <text x={24} y={136} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700} transform="rotate(-90 24 136)">
                      FID Error ↓
                    </text>

                    {/* Smooth downward scaling curve */}
                    <path
                      d="M 88 56 C 170 128, 280 184, 444 214"
                      fill="none"
                      stroke={TONE_STYLES.emerald.main}
                      strokeWidth={5.5}
                      strokeLinecap="round"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={1 - curveDraw}
                    />

                    {/* DiT-XL/2 endpoint highlight */}
                    {curveDraw > 0.85 ? (
                      <g>
                        <circle cx={444} cy={214} r={16} fill={TONE_STYLES.emerald.glow} />
                        <circle cx={444} cy={214} r={9} fill={TONE_STYLES.emerald.main} stroke="#F8FAFC" strokeWidth={2.5} />
                        <rect x={262} y={142} width={196} height={54} rx={12} fill="rgba(19,27,46,0.92)" stroke={TONE_STYLES.emerald.main} strokeWidth={2} />
                        <text x={360} y={166} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={700}>
                          DiT-XL/2
                        </text>
                        <text x={360} y={187} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                          FID 2.27
                        </text>
                      </g>
                    ) : null}
                  </svg>

                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TONE_STYLES.emerald.main, fontWeight: 700 }}>
                    More compute → reliably sharper images
                  </div>
                </Card>
              </div>
            ) : null}
          </div>

          {/* Bottom Frontier Systems Strip */}
          <div style={{ minHeight: 68, display: "flex", alignItems: "center", gap: 18 }}>
            {sFrontier > 0.01 ? (
              <div
                style={{
                  opacity: sFrontier,
                  transform: `translateY(${interpolate(sFrontier, [0, 1], [16, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                  POWERS FRONTIER SYSTEMS:
                </span>
                <BrandChip name="openai" label="Sora" size={24} tone="cyan" />
                <Pill tone="emerald" size="md">Stable Diffusion 3 (MMDiT)</Pill>
                <Pill tone="amber" size="md">FLUX</Pill>
                <BrandChip name="huggingface" label="Diffusers" size={24} tone="neutral" />
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P14): Curved Classic Diffusion vs. Straight Rectified Flow + KaTeX */}
      <SceneBeat window={win3}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            gap: 28,
            transform: `translateY(${interpolate(sVel, [0, 1], [54, 4])}px)`,
          }}
        >
          {/* Side-by-Side Trajectory Canvas */}
          <div style={{ display: "grid", gridTemplateColumns: "780px 780px", gap: 40 }}>
            {/* Left: Classic Diffusion Curved Path */}
            <Card tone="amber" padding={28} style={{ height: 420 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                  Classic Diffusion
                </span>
                <Pill tone="amber" size="sm">CURVED STOCHASTIC PATH</Pill>
              </div>
              <svg width={720} height={310} viewBox="0 0 720 310">
                <circle cx={84} cy={234} r={14} fill={TONE_STYLES.rose.main} />
                <text x={84} y={276} textAnchor="middle" fill={TONE_STYLES.rose.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                  Noise (z₁)
                </text>
                <circle cx={636} cy={78} r={14} fill={TONE_STYLES.cyan.main} />
                <text x={636} y={120} textAnchor="middle" fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                  Image (z₀)
                </text>

                {/* Winding curved path */}
                <path
                  d="M 84 234 C 150 96, 260 282, 340 160 C 420 42, 520 226, 636 78"
                  fill="none"
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={5.5}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - curvePathDraw}
                />
                <text x={360} y={292} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={17}>
                  Needs tiny careful steps to avoid veering off curve
                </text>
              </svg>
            </Card>

            {/* Right: Rectified Flow / Flow Matching Straight Path */}
            <div style={{ opacity: Math.max(0, straightDraw > 0.01 ? 1 : 0) }}>
              <Card tone="emerald" glow padding={28} style={{ height: 420 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                    Flow Matching / Rectified Flow
                  </span>
                  <Pill tone="emerald" size="sm">STRAIGHT VELOCITY LINE</Pill>
                </div>
                <svg width={720} height={310} viewBox="0 0 720 310">
                  <circle cx={84} cy={234} r={14} fill={TONE_STYLES.amber.main} />
                  <text x={84} y={276} textAnchor="middle" fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                    Noise (z₁)
                  </text>
                  <circle cx={636} cy={78} r={14} fill={TONE_STYLES.emerald.main} />
                  <text x={636} y={120} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                    Image (z₀)
                  </text>

                  {/* Laser-straight trajectory */}
                  <line
                    x1={84}
                    y1={234}
                    x2={interpolate(straightDraw, [0, 1], [84, 636])}
                    y2={interpolate(straightDraw, [0, 1], [234, 78])}
                    stroke={TONE_STYLES.emerald.main}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  {/* Evenly spaced velocity tick dots */}
                  {[0.25, 0.5, 0.75].map((u) =>
                    straightDraw > u ? (
                      <circle
                        key={u}
                        cx={84 + (636 - 84) * u}
                        cy={234 + (78 - 234) * u}
                        r={8}
                        fill="#F8FAFC"
                        stroke={TONE_STYLES.emerald.main}
                        strokeWidth={3}
                      />
                    ) : null
                  )}
                  <text x={360} y={292} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={700}>
                    Constant velocity → giant accurate steps!
                  </text>
                </svg>
              </Card>
            </div>
          </div>

          {/* KaTeX Linear Interpolation + Velocity Formula */}
          {sVel > 0.01 ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <EquationBlock
                tex={flowTex}
                size={44}
                tone="emerald"
                framed
                glow={sRoughly > 0.2}
                startFrame={velocityCue}
                caption="Lipman et al. / Liu et al. (2022) · Esser et al. (SD3, 2024)"
              />
              {sRoughly > 0.01 ? (
                <div
                  style={{
                    opacity: sRoughly,
                    transform: `scale(${interpolate(sRoughly, [0, 1], [0.88, 1])})`,
                  }}
                >
                  <Pill tone="emerald" size="lg">
                    <Zap size={20} /> Sharp High-Res Output in ~20–28 Steps (1–4 When Distilled)
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
