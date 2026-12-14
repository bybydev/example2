import React from "react";
import { Cpu, Search, Zap } from "lucide-react";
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
import { AnimatedNumber, Card, MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const LatentDiffusionChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P7
  const c2 = clips[1]; // P8

  const b1 = clipRange(c1, chapter.startFrame, 0, 881);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, chapter.durationInFrames - b1.end);

  // Beat 1 (P7) cues
  const nearlyCue = cueFrame(c1, "nearly", 279, chapter.startFrame);
  const memoryCue = cueFrame(c1, "memory", 516, chapter.startFrame);
  const microCue = cueFrame(c1, "microscopic", 629, chapter.startFrame);

  // Beat 2 (P8) cues
  const splitCue = cueFrame(c2, "splitting", 120, chapter.startFrame);
  const shrinksCue = cueFrame(c2, "shrinks", 220, chapter.startFrame);
  const compactCue = cueFrame(c2, "compact", 353, chapter.startFrame);
  const compCue = cueFrame(c2, "compression", 563, chapter.startFrame);
  const exclCue = cueFrame(c2, "exclusively", 637, chapter.startFrame);
  const decoderCue = cueFrame(c2, "decoder", 830, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end);
  const win2 = sceneWindow(frame, b2.start, b2.end, { keepAtEnd: true });

  // Beat 1 animation states
  const countProgress = progressBetween(frame, nearlyCue, nearlyCue + 42);
  const sMem = springAt(frame, fps, memoryCue);
  const memPct = interpolate(progressBetween(frame, memoryCue, memoryCue + 34), [0, 1], [18, 96]);
  const sMicro = springAt(frame, fps, microCue);

  // Smooth horizontal reframe on Beat 1: giant pixel block starts centered, glides left when memory/microscopic cards enter
  const b1Shift = springAt(frame, fps, memoryCue);

  // Beat 2 animation states
  const sSplit = springAt(frame, fps, splitCue);
  const sShrink = springAt(frame, fps, shrinksCue);
  const sCompact = springAt(frame, fps, compactCue);
  const sComp = springAt(frame, fps, compCue);
  const sExcl = springAt(frame, fps, exclCue);
  const sDecode = springAt(frame, fps, decoderCue);

  // Continuous loop angle for fast latent denoising orbit
  const orbitDeg = ((frame - exclCue) * 6) % 360;

  return (
    <Stage chapterIndex="04" chapterTitle="Latent Diffusion" tone="emerald">
      {/* Beat 1 SFX */}
      <Sfx name="scale-up" from={nearlyCue} durationInFrames={36} volume={0.26} />
      <Sfx name="thud-low" from={memoryCue} volume={0.3} />
      <Sfx name="pop-in" from={microCue} volume={0.26} />

      {/* Beat 2 SFX */}
      <Sfx name="scale-down" from={compactCue} durationInFrames={36} volume={0.28} />
      <Sfx name="chime-positive" from={compCue} durationInFrames={36} volume={0.28} />
      <Sfx name="data-blip" from={exclCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={decoderCue} volume={0.3} />

      {/* BEAT 1 (P7): The Pixel-Space Compute Wall */}
      <SceneBeat window={win1}>
        <div
          style={{
            position: "relative",
            width: 1680,
            height: 780,
            margin: "0 auto",
          }}
        >
          {/* Giant 512×512×3 Pixel Tensor Block — starts centered, glides left */}
          <div
            style={{
              position: "absolute",
              top: 64,
              left: interpolate(b1Shift, [0, 1], [470, 40]),
              width: 740,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            <Pill tone="rose" size="lg">
              PIXEL-SPACE DIFFUSION BOTTLENECK
            </Pill>

            {/* Isometric 3-channel RGB stack SVG */}
            <svg width={620} height={380} viewBox="0 0 620 380">
              {[
                { dx: 0, dy: 0, color: "#FB7185", label: "R" },
                { dx: 36, dy: 26, color: "#34D399", label: "G" },
                { dx: 72, dy: 52, color: "#38BDF8", label: "B" },
              ].map((ch, idx) => (
                <g key={ch.label} transform={`translate(${110 + ch.dx}, ${22 + ch.dy})`}>
                  <rect
                    x={0}
                    y={0}
                    width={310}
                    height={270}
                    rx={18}
                    fill="#121D34"
                    stroke={ch.color}
                    strokeWidth={3}
                    opacity={0.92}
                  />
                  {/* Subtle pixel grid lines */}
                  {Array.from({ length: 7 }).map((_, i) => (
                    <line
                      key={`v-${i}`}
                      x1={(i + 1) * 38.75}
                      y1={0}
                      x2={(i + 1) * 38.75}
                      y2={270}
                      stroke={ch.color}
                      strokeWidth={1}
                      opacity={0.18}
                    />
                  ))}
                  {Array.from({ length: 6 }).map((_, i) => (
                    <line
                      key={`h-${i}`}
                      x1={0}
                      y1={(i + 1) * 38.5}
                      x2={310}
                      y2={(i + 1) * 38.5}
                      stroke={ch.color}
                      strokeWidth={1}
                      opacity={0.18}
                    />
                  ))}
                  {/* Scanning pulse bar across front channel */}
                  {idx === 2 ? (
                    <rect
                      x={0}
                      y={(frame * 4.5) % 246}
                      width={310}
                      height={24}
                      fill={TONE_STYLES.rose.main}
                      opacity={0.22}
                    />
                  ) : null}
                  <text
                    x={22}
                    y={34}
                    fill={ch.color}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={22}
                    fontWeight={800}
                  >
                    {ch.label}
                  </text>
                </g>
              ))}
              <text
                x={310}
                y={368}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={700}
              >
                512 × 512 × 3 RGB Tensor
              </text>
            </svg>

            {/* Live counter rolling up to 786,432 values */}
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <AnimatedNumber
                from={0}
                to={786432}
                progress={countProgress}
                tone="rose"
                size={68}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 26,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                values / step
              </span>
            </div>
          </div>

          {/* Right Column: GPU Memory Surge + Microscopic Noise Loupe */}
          <div
            style={{
              position: "absolute",
              right: 36,
              top: 108,
              width: 780,
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            {sMem > 0.01 ? (
              <div
                style={{
                  opacity: sMem,
                  transform: `translateY(${interpolate(sMem, [0, 1], [24, 0])}px)`,
                }}
              >
                <Card tone="rose" glow padding={32}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                      <Cpu size={28} color={TONE_STYLES.rose.main} />
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                        Heavy Pass × Hundreds of Steps
                      </span>
                    </div>
                    <Pill tone="rose" size="sm">
                      BOTTLENECK
                    </Pill>
                  </div>
                  <MeterBar
                    label="GPU VRAM & Compute Load"
                    percent={memPct}
                    tone="rose"
                    valueLabel={`${Math.round(memPct)}%`}
                    height={32}
                  />
                </Card>
              </div>
            ) : null}

            {sMicro > 0.01 ? (
              <div
                style={{
                  opacity: sMicro,
                  transform: `translateY(${interpolate(sMicro, [0, 1], [24, 0])}px)`,
                }}
              >
                <Card tone="amber" padding={32}>
                  <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
                    {/* Magnifying loupe SVG showing microscopic pixel jitter */}
                    <svg width={170} height={170} viewBox="0 0 170 170" style={{ flexShrink: 0 }}>
                      <defs>
                        <clipPath id="loupeClip">
                          <circle cx={85} cy={85} r={72} />
                        </clipPath>
                      </defs>
                      <g clipPath="url(#loupeClip)">
                        {Array.from({ length: 8 }).map((_, r) =>
                          Array.from({ length: 8 }).map((__, c) => {
                            const v = Math.sin(r * 41 + c * 19 + Math.floor(frame / 5)) * 0.5 + 0.5;
                            const fill = v > 0.66 ? "#FB7185" : v > 0.33 ? "#F59E0B" : "#1E293B";
                            return (
                              <rect
                                key={`${r}-${c}`}
                                x={13 + c * 18}
                                y={13 + r * 18}
                                width={18}
                                height={18}
                                fill={fill}
                                opacity={0.85}
                              />
                            );
                          })
                        )}
                      </g>
                      <circle
                        cx={85}
                        cy={85}
                        r={72}
                        fill="none"
                        stroke={TONE_STYLES.amber.main}
                        strokeWidth={5}
                      />
                    </svg>

                    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Search size={22} color={TONE_STYLES.amber.main} />
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 17,
                            fontWeight: 800,
                            color: TONE_STYLES.amber.main,
                          }}
                        >
                          WASTED CAPACITY
                        </span>
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, lineHeight: 1.2 }}>
                        Modeling Imperceptible Subpixel Jitter
                      </div>
                      <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary, lineHeight: 1.4 }}>
                        Human eyes care about shapes, lighting &amp; structure — not microscopic RGB grain.
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P8): Perceptual Compression in Latent Space (48× Smaller) */}
      <SceneBeat window={win2}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            width: "100%",
          }}
        >
          {/* Full-canvas Autoencoder + Latent Diffusion Pipeline (1660×540 locked coordinates) */}
          <svg width={1660} height={540} viewBox="0 0 1660 540">
            {/* Stage 1: Raw Pixel Input (left) */}
            <g>
              <rect
                x={24}
                y={120}
                width={240}
                height={240}
                rx={20}
                fill={TOKENS.colors.surface}
                stroke={TONE_STYLES.rose.main}
                strokeWidth={3}
              />
              <text
                x={144}
                y={224}
                textAnchor="middle"
                fill={TONE_STYLES.rose.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={24}
                fontWeight={800}
              >
                512×512×3
              </text>
              <text
                x={144}
                y={260}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
              >
                786,432 vals
              </text>
              <text
                x={144}
                y={398}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
              >
                PIXEL SPACE
              </text>
            </g>

            {/* Stage 2: VAE Encoder Trapezoid (enters fresh on splitting/shrinks — zero dimmed spoiler) */}
            {Math.max(sSplit, sShrink) > 0.01 ? (
              <g opacity={Math.max(sSplit, sShrink)}>
                <polygon
                  points="304,132 496,192 496,288 304,348"
                  fill={TONE_STYLES.cyan.bg}
                  stroke={TONE_STYLES.cyan.main}
                  strokeWidth={3}
                />
                <text
                  x={396}
                  y={236}
                  textAnchor="middle"
                  fill={TONE_STYLES.cyan.main}
                  fontFamily={TOKENS.fonts.display}
                  fontSize={24}
                  fontWeight={700}
                >
                  VAE
                </text>
                <text
                  x={396}
                  y={266}
                  textAnchor="middle"
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={700}
                >
                  Encoder (f=8)
                </text>
              </g>
            ) : null}

            {/* Stage 3: Compact Latent Space + Denoising Loop (center) */}
            {sCompact > 0.01 ? (
              <g opacity={sCompact}>
                {/* Dashed semantic latent chamber */}
                <rect
                  x={544}
                  y={64}
                  width={568}
                  height={372}
                  rx={28}
                  fill="rgba(52, 211, 153, 0.07)"
                  stroke={TONE_STYLES.emerald.border}
                  strokeWidth={2.5}
                  strokeDasharray="10 8"
                />
                <text
                  x={828}
                  y={104}
                  textAnchor="middle"
                  fill={TONE_STYLES.emerald.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={20}
                  fontWeight={800}
                  letterSpacing="0.08em"
                >
                  COMPACT LATENT SPACE
                </text>

                {/* Latent Tensor Cube */}
                <rect
                  x={728}
                  y={170}
                  width={200}
                  height={140}
                  rx={18}
                  fill={TOKENS.colors.surfaceElevated}
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={3.5}
                />
                <text
                  x={828}
                  y={230}
                  textAnchor="middle"
                  fill={TONE_STYLES.emerald.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={26}
                  fontWeight={800}
                >
                  64×64×4
                </text>
                <text
                  x={828}
                  y={264}
                  textAnchor="middle"
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={700}
                >
                  16,384 vals
                </text>

                {/* Fast Denoising Orbit Ring on "exclusively" */}
                {sExcl > 0.01 ? (
                  <g opacity={sExcl}>
                    <ellipse
                      cx={828}
                      cy={240}
                      rx={196}
                      ry={124}
                      fill="none"
                      stroke={TONE_STYLES.cyan.main}
                      strokeWidth={3.5}
                      strokeDasharray="12 8"
                    />
                    {/* Orbiting denoiser pulse dot */}
                    <circle
                      cx={828 + Math.cos((orbitDeg * Math.PI) / 180) * 196}
                      cy={240 + Math.sin((orbitDeg * Math.PI) / 180) * 124}
                      r={10}
                      fill={TONE_STYLES.cyan.main}
                      stroke="#F8FAFC"
                      strokeWidth={2.5}
                    />
                    <text
                      x={828}
                      y={404}
                      textAnchor="middle"
                      fill={TONE_STYLES.cyan.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={19}
                      fontWeight={800}
                    >
                      ALL DENOISING RUNS HERE (FAST!)
                    </text>
                  </g>
                ) : null}
              </g>
            ) : null}

            {/* Stage 4: VAE Decoder Trapezoid + Final Crisp Output */}
            {sDecode > 0.01 ? (
              <g opacity={sDecode}>
                <polygon
                  points="1160,192 1352,132 1352,348 1160,288"
                  fill={TONE_STYLES.emerald.bg}
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={3}
                />
                <text
                  x={1260}
                  y={236}
                  textAnchor="middle"
                  fill={TONE_STYLES.emerald.main}
                  fontFamily={TOKENS.fonts.display}
                  fontSize={24}
                  fontWeight={700}
                >
                  VAE
                </text>
                <text
                  x={1260}
                  y={266}
                  textAnchor="middle"
                  fill={TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={700}
                >
                  Decoder (1×)
                </text>

                <rect
                  x={1396}
                  y={120}
                  width={240}
                  height={240}
                  rx={20}
                  fill="#0D223B"
                  stroke={TONE_STYLES.emerald.main}
                  strokeWidth={3.5}
                />
                <circle cx={1554} cy={190} r={28} fill="#F59E0B" />
                <path
                  d="M 1408 320 L 1476 226 L 1540 286 L 1588 238 L 1624 294 L 1624 348 L 1408 348 Z"
                  fill="#19436C"
                />
                <text
                  x={1516}
                  y={398}
                  textAnchor="middle"
                  fill={TONE_STYLES.emerald.main}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={800}
                >
                  CRISP PIXELS
                </text>
              </g>
            ) : null}
          </svg>

          {/* Bottom 48× Compression Metric Pill */}
          <div style={{ minHeight: 68, display: "flex", alignItems: "center", gap: 22 }}>
            {sComp > 0.01 ? (
              <div
                style={{
                  opacity: sComp,
                  transform: `scale(${interpolate(sComp, [0, 1], [0.85, 1])})`,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <Pill tone="emerald" size="lg">
                  <Zap size={22} /> 48× Dimensionality Compression (Rombach et al., 2022)
                </Pill>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
