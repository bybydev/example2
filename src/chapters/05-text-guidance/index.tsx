import React from "react";
import { AlertTriangle, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { EquationBlock, texTone } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const TextGuidanceChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P9
  const c2 = clips[1]; // P10
  const c3 = clips[2]; // P11

  const b1 = clipRange(c1, chapter.startFrame, 0, 869);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 806);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, chapter.durationInFrames - b2.end);

  // Beat 1 (P9) cues
  const langCue = cueFrame(c1, "language", 250, chapter.startFrame);
  const numCue = cueFrame(c1, "numerical", 403, chapter.startFrame);
  const attnCue = cueFrame(c1, "attention", 557, chapter.startFrame);
  const lanternCue = cueFrame(c1, "lantern", 719, chapter.startFrame);
  const alleyCue = cueFrame(c1, "alley", 742, chapter.startFrame);

  // Beat 2 (P10) cues
  const washedCue = cueFrame(c2, "washed", 150, chapter.startFrame);
  const eraseCue = cueFrame(c2, "erase", 356, chapter.startFrame);
  const twiceCue = cueFrame(c2, "twice", 616, chapter.startFrame);
  const diffCue = cueFrame(c2, "difference", 659, chapter.startFrame);
  const amplifyCue = cueFrame(c2, "amplify", 726, chapter.startFrame);

  // Beat 3 (P11) cues
  const tradeoffCue = cueFrame(c3, "tradeoff", 170, chapter.startFrame);
  const varietyCue = cueFrame(c3, "variety", 333, chapter.startFrame);
  const sweetCue = cueFrame(c3, "sweet", 482, chapter.startFrame);
  const friedCue = cueFrame(c3, "fried", 656, chapter.startFrame);
  const doublesCue = cueFrame(c3, "doubles", 793, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end);
  const win2 = sceneWindow(frame, b2.start, b2.end);
  const win3 = sceneWindow(frame, b3.start, b3.end, { keepAtEnd: true });

  // Beat 1 animation states
  const sLang = springAt(frame, fps, langCue);
  const sNum = springAt(frame, fps, numCue);
  const sAttn = springAt(frame, fps, attnCue);
  const sLantern = springAt(frame, fps, lanternCue);
  const sAlley = springAt(frame, fps, alleyCue);

  // Beat 2 animation states: Phase A (dropout training) -> Phase B (2D vector extrapolation + KaTeX)
  const sWashed = springAt(frame, fps, washedCue);
  const sErase = springAt(frame, fps, eraseCue);
  const sTwice = springAt(frame, fps, twiceCue);
  const sDiff = springAt(frame, fps, diffCue);
  const sMult = springAt(frame, fps, amplifyCue);

  // Beat 3 slider thumb & progressive 3-card spectrum
  const sTradeoff = springAt(frame, fps, tradeoffCue);
  const sVar = springAt(frame, fps, varietyCue);
  const sSweet = springAt(frame, fps, sweetCue);
  const sFried = springAt(frame, fps, friedCue);
  const sDoubles = springAt(frame, fps, doublesCue);

  // Smooth slider track position (0 = w=1, 0.5 = w=7.5, 1.0 = w=20)
  const sliderPos =
    interpolate(sSweet, [0, 1], [0.06, 0.5]) +
    interpolate(sFried, [0, 1], [0, 0.44]);
  const currentW =
    sFried > 0.2
      ? interpolate(sFried, [0, 1], [7.5, 20])
      : interpolate(sSweet, [0, 1], [1.0, 7.5]);

  const cfgTex = String.raw`${texTone("emerald", String.raw`\tilde{\epsilon}`)} \;=\; \epsilon_\varnothing \;+\; ${texTone("amber", "w")}\!\left(\,${texTone("cyan", String.raw`\epsilon_y`)} \;-\; \epsilon_\varnothing\,\right)`;

  // Center lantern patches in 4x4 grid: (1,1), (2,1), (1,2), (2,2)
  const isLanternCell = (r: number, c: number) => (r === 1 || r === 2) && (c === 1 || c === 2);

  return (
    <Stage chapterIndex="05" chapterTitle="Prompts & Guidance" tone="amber">
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={numCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={attnCue} volume={0.28} />
      <Sfx name="click-subtle" from={lanternCue} volume={0.26} />
      <Sfx name="chime-positive" from={alleyCue} durationInFrames={36} volume={0.26} />

      {/* Beat 2 SFX */}
      <Sfx name="click-subtle" from={washedCue} volume={0.22} />
      <Sfx name="toggle-off" from={eraseCue} durationInFrames={28} volume={0.28} />
      <Sfx name="slide" from={twiceCue} durationInFrames={26} volume={0.26} />
      <Sfx name="marker-draw" from={diffCue} volume={0.28} />
      <Sfx name="chime-positive" from={amplifyCue} durationInFrames={32} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="click-subtle" from={tradeoffCue} volume={0.22} />
      <Sfx name="pop-in" from={varietyCue} volume={0.26} />
      <Sfx name="success-ding" from={sweetCue} durationInFrames={30} volume={0.28} />
      <Sfx name="error-buzz" from={friedCue} volume={0.26} />
      <Sfx name="thud-low" from={doublesCue} volume={0.3} />

      {/* BEAT 1 (P9): Cross-Attention Linking Words to Spatial Patches */}
      <SceneBeat window={win1}>
        <div
          style={{
            position: "relative",
            width: 1680,
            height: 780,
            margin: "0 auto",
          }}
        >
          {/* Left Side: Prompt -> Text Encoder -> Token Vectors (starts centered, shifts left on attention) */}
          <div
            style={{
              position: "absolute",
              left: interpolate(sAttn, [0, 1], [430, 32]),
              top: 90,
              width: 720,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 28,
            }}
          >
            <Pill tone="amber" size="lg">
              TEXT CONDITIONING · CROSS-ATTENTION
            </Pill>

            {/* Prompt Input Pill */}
            <div
              style={{
                width: "100%",
                padding: "22px 28px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surfaceElevated,
                border: `2px solid ${TONE_STYLES.amber.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                fontWeight: 700,
                textAlign: "center",
                color: TOKENS.colors.textPrimary,
                boxShadow: `0 0 28px ${TONE_STYLES.amber.glow}`,
              }}
            >
              &ldquo;
              <span style={{ color: sLantern > 0.2 ? TONE_STYLES.amber.main : TOKENS.colors.textPrimary }}>
                golden lantern
              </span>{" "}
              in a{" "}
              <span style={{ color: sAlley > 0.2 ? TONE_STYLES.cyan.main : TOKENS.colors.textPrimary }}>
                rainy alley
              </span>
              &rdquo;
            </div>

            {/* Text Encoder Box (enters fresh on language cue — zero dimmed spoiler) */}
            {sLang > 0.01 ? (
              <div
                style={{
                  opacity: sLang,
                  transform: `translateY(${interpolate(sLang, [0, 1], [16, 0])}px)`,
                  padding: "16px 34px",
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.main}`,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TONE_STYLES.amber.main,
                }}
              >
                Language Encoder (CLIP / T5)
              </div>
            ) : null}

            {/* Numerical Token Vectors */}
            {sNum > 0.01 ? (
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: sNum,
                  transform: `translateY(${interpolate(sNum, [0, 1], [20, 0])}px)`,
                }}
              >
                {[
                  { word: "golden", vec: "[0.84, -0.21, 0.63, ...]", tone: "amber" as const, active: sLantern > 0.2 },
                  { word: "lantern", vec: "[0.91,  0.47, -0.18, ...]", tone: "amber" as const, active: sLantern > 0.2 },
                  { word: "rainy", vec: "[-0.32, 0.78, 0.54, ...]", tone: "cyan" as const, active: sAlley > 0.2 },
                  { word: "alley", vec: "[-0.45, 0.66, 0.89, ...]", tone: "cyan" as const, active: sAlley > 0.2 },
                ].map((tok) => {
                  const t = TONE_STYLES[tok.tone];
                  return (
                    <div
                      key={tok.word}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 22px",
                        borderRadius: 14,
                        backgroundColor: tok.active ? t.bg : TOKENS.colors.surface,
                        border: `2px solid ${tok.active ? t.main : TOKENS.colors.border}`,
                        boxShadow: tok.active ? `0 0 24px ${t.glow}` : "none",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 24,
                          fontWeight: 700,
                          color: tok.active ? t.main : TOKENS.colors.textPrimary,
                        }}
                      >
                        {tok.word}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {tok.vec}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Connecting Cross-Attention Curved Links + Right 4×4 Spatial Latent Patch Grid */}
          {sAttn > 0.01 ? (
            <>
              <svg
                width={1680}
                height={780}
                viewBox="0 0 1680 780"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {/* Links from lantern token (752, 466) to center 2x2 patches (~1240, 380) */}
                <path
                  d="M 752 466 C 920 466, 980 390, 1140 390"
                  fill="none"
                  stroke={TONE_STYLES.amber.main}
                  strokeWidth={sLantern > 0.2 ? 5.5 : 3}
                  opacity={sAttn * (sLantern > 0.2 ? 1 : 0.45)}
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - sAttn}
                />
                {/* Links from alley token (752, 616) to surrounding street patches (~1140, 560) */}
                <path
                  d="M 752 616 C 920 616, 980 560, 1140 560"
                  fill="none"
                  stroke={TONE_STYLES.cyan.main}
                  strokeWidth={sAlley > 0.2 ? 5.5 : 3}
                  opacity={sAttn * (sAlley > 0.2 ? 1 : 0.45)}
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - sAttn}
                />
              </svg>

              <div
                style={{
                  position: "absolute",
                  right: 52,
                  top: 136,
                  width: 520,
                  opacity: sAttn,
                  transform: `translateX(${interpolate(sAttn, [0, 1], [36, 0])}px)`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 22,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: TONE_STYLES.cyan.main,
                    letterSpacing: "0.08em",
                  }}
                >
                  DENOISER SPATIAL PATCHES
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 112px)",
                    gap: 12,
                    padding: 20,
                    borderRadius: 24,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: "0 20px 44px rgba(0,0,0,0.4)",
                  }}
                >
                  {Array.from({ length: 16 }).map((_, idx) => {
                    const r = Math.floor(idx / 4);
                    const c = idx % 4;
                    const lantern = isLanternCell(r, c);
                    const glowAmber = lantern && sLantern > 0.2;
                    const glowCyan = !lantern && sAlley > 0.2;
                    return (
                      <div
                        key={idx}
                        style={{
                          width: 112,
                          height: 112,
                          borderRadius: 14,
                          backgroundColor: glowAmber
                            ? "rgba(245, 158, 11, 0.28)"
                            : glowCyan
                              ? "rgba(56, 189, 248, 0.22)"
                              : "rgba(255, 255, 255, 0.05)",
                          border: `2px solid ${
                            glowAmber
                              ? TONE_STYLES.amber.main
                              : glowCyan
                                ? TONE_STYLES.cyan.main
                                : "rgba(255, 255, 255, 0.14)"
                          }`,
                          boxShadow: glowAmber
                            ? `0 0 24px ${TONE_STYLES.amber.glow}`
                            : glowCyan
                              ? `0 0 20px ${TONE_STYLES.cyan.glow}`
                              : "none",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: glowAmber
                            ? TONE_STYLES.amber.main
                            : glowCyan
                              ? TONE_STYLES.cyan.main
                              : TOKENS.colors.textMuted,
                        }}
                      >
                        {glowAmber ? "LANTERN" : glowCyan ? "ALLEY" : `p${r},${c}`}
                      </div>
                    );
                  })}
                </div>
              </div>
            </>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 2 (P10): Classifier-Free Guidance (Training Dropout -> Vector Extrapolation + KaTeX) */}
      <SceneBeat window={win2}>
        {/* Sub-beat A: Random prompt dropout during training */}
        {1 - sTwice > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: 1 - sTwice,
              transform: `translateY(${interpolate(sTwice, [0, 1], [0, -24])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 38,
            }}
          >
            <Pill tone={sWashed > 0.2 ? "amber" : "cyan"} size="lg">
              {sWashed > 0.2
                ? "PLAIN CONDITIONING PLAYS IT TOO SAFE → CLASSIFIER-FREE GUIDANCE"
                : "CLASSIFIER-FREE GUIDANCE · TRAINING TRICK"}
            </Pill>

            <div style={{ display: "flex", alignItems: "center", gap: 48 }}>
              <Card tone="cyan" padding={30} style={{ width: 460 }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TONE_STYLES.cyan.main }}>
                  80–90% OF TRAINING STEPS
                </div>
                <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                  Prompt Kept (y)
                </div>
                <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  Learns ε_θ(x_t, y)
                </div>
              </Card>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 32,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                }}
              >
                +
              </div>

              <Card
                tone={sErase > 0.2 ? "amber" : "neutral"}
                glow={sErase > 0.2}
                padding={30}
                style={{ width: 460 }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TONE_STYLES.amber.main }}>
                  10–20% RANDOMLY DROPPED
                </div>
                <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                  Null Prompt (∅)
                </div>
                <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  Learns blind ε_θ(x_t, ∅)
                </div>
              </Card>
            </div>

            {sErase > 0.01 ? (
              <div
                style={{
                  opacity: sErase,
                  transform: `translateY(${interpolate(sErase, [0, 1], [16, 0])}px)`,
                }}
              >
                <Pill tone="emerald" size="lg">
                  One Single Network Learns Both Prompted &amp; Unconditional Denoising
                </Pill>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* Sub-beat B: 2D Vector Extrapolation + KaTeX CFG Equation */}
        {sTwice > 0.01 ? (
          <div
            style={{
              position: "absolute",
              inset: 0,
              opacity: sTwice,
              transform: `translateY(${interpolate(sTwice, [0, 1], [24, 0])}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
            }}
          >
            {/* 2D Vector Extrapolation Diagram */}
            <svg width={1320} height={410} viewBox="0 0 1320 410">
              {/* Origin */}
              <circle cx={170} cy={320} r={10} fill="#F8FAFC" />
              <text x={170} y={362} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
                Origin
              </text>

              {/* Unconditional vector ε_∅ */}
              <line x1={170} y1={320} x2={460} y2={265} stroke="#94A3B8" strokeWidth={5} strokeLinecap="round" />
              <circle cx={460} cy={265} r={8} fill="#94A3B8" />
              <text x={450} y={306} textAnchor="middle" fill="#94A3B8" fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                ε_∅ (Blind)
              </text>

              {/* Prompted vector ε_y */}
              <line x1={170} y1={320} x2={690} y2={170} stroke={TONE_STYLES.cyan.main} strokeWidth={5} strokeLinecap="round" />
              <circle cx={690} cy={170} r={8} fill={TONE_STYLES.cyan.main} />
              <text x={690} y={142} textAnchor="middle" fill={TONE_STYLES.cyan.main} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                ε_y (Prompted)
              </text>

              {/* Delta arrow (ε_y - ε_∅) */}
              {sDiff > 0.01 ? (
                <g opacity={sDiff}>
                  <line
                    x1={460}
                    y1={265}
                    x2={interpolate(sDiff, [0, 1], [460, 690])}
                    y2={interpolate(sDiff, [0, 1], [265, 170])}
                    stroke={TONE_STYLES.amber.main}
                    strokeWidth={6}
                    strokeDasharray="10 7"
                    strokeLinecap="round"
                  />
                  <text x={615} y={248} fill={TONE_STYLES.amber.main} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                    Δ = ε_y − ε_∅
                  </text>
                </g>
              ) : null}

              {/* Extrapolated amplified vector ε̃ */}
              {sDiff > 0.01 ? (
                <g>
                  <line
                    x1={690}
                    y1={170}
                    x2={interpolate(Math.max(sDiff * 0.4, sMult), [0, 1], [690, 1130])}
                    y2={interpolate(Math.max(sDiff * 0.4, sMult), [0, 1], [170, 52])}
                    stroke={TONE_STYLES.emerald.main}
                    strokeWidth={7}
                    strokeLinecap="round"
                  />
                  {sMult > 0.3 ? (
                    <>
                      <circle cx={1130} cy={52} r={12} fill={TONE_STYLES.emerald.main} stroke="#F8FAFC" strokeWidth={3} />
                      <text x={1120} y={102} textAnchor="middle" fill={TONE_STYLES.emerald.main} fontFamily={TOKENS.fonts.mono} fontSize={24} fontWeight={800}>
                        ε̃ (Guided × w)
                      </text>
                    </>
                  ) : null}
                </g>
              ) : null}
            </svg>

            {/* KaTeX CFG Formula (lands early on twiceCue -> glows on multCue) */}
            <EquationBlock
              tex={cfgTex}
              size={52}
              tone={sMult > 0.2 ? "emerald" : "amber"}
              framed
              glow={sMult > 0.2}
              startFrame={twiceCue}
              caption="Ho & Salimans (2022) — Extrapolate further along the prompt direction"
            />
          </div>
        ) : null}
      </SceneBeat>

      {/* BEAT 3 (P11): Tuning the Guidance Scale Dial (w = 1 -> 7.5 -> 20) */}
      <SceneBeat window={win3}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            gap: 32,
            transform: `translateY(${interpolate(sDoubles, [0, 1], [48, 0])}px)`,
          }}
        >
          {/* Sleek Guidance Scale Slider Track */}
          <div style={{ width: 1420, display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                Guidance Scale Slider
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 38,
                  fontWeight: 800,
                  color:
                    sFried > 0.2
                      ? TONE_STYLES.rose.main
                      : sSweet > 0.2
                        ? TONE_STYLES.emerald.main
                        : TONE_STYLES.cyan.main,
                }}
              >
                w = {currentW.toFixed(1)}
              </span>
            </div>

            <div
              style={{
                position: "relative",
                width: "100%",
                height: 22,
                borderRadius: 999,
                background:
                  "linear-gradient(90deg, #38BDF8 0%, #34D399 50%, #F59E0B 78%, #FB7185 100%)",
              }}
            >
              {/* Animated Thumb */}
              <div
                style={{
                  position: "absolute",
                  left: `${sliderPos * 100}%`,
                  top: "50%",
                  transform: "translate(-50%, -50%)",
                  width: 44,
                  height: 44,
                  borderRadius: "50%",
                  backgroundColor: "#F8FAFC",
                  border: `5px solid ${
                    sFried > 0.2
                      ? TONE_STYLES.rose.main
                      : sSweet > 0.2
                        ? TONE_STYLES.emerald.main
                        : TONE_STYLES.cyan.main
                  }`,
                  boxShadow: "0 6px 20px rgba(0,0,0,0.45)",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 700,
                color: sTradeoff > 0.2 ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
              }}
            >
              <span>w = 1.0 (Natural Diversity)</span>
              <span>w = 7.5 (Sweet Spot)</span>
              <span>w = 20.0 (Overshoot)</span>
            </div>
          </div>

          {/* 3-Column Spectrum Cards (fixed slot positions so zero flex jumping) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 480px)",
              gap: 36,
              minHeight: 330,
            }}
          >
            {/* Card 1: w = 1.0 */}
            <div>
              {sVar > 0.01 ? (
                <div
                  style={{
                    opacity: sVar,
                    transform: `translateY(${interpolate(sVar, [0, 1], [22, 0])}px)`,
                  }}
                >
                  <Card tone="cyan" padding={28} style={{ height: 320, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <Pill tone="cyan" size="sm">w = 1.0 · LOW</Pill>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                      Rich Natural Variety
                    </div>
                    <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, lineHeight: 1.45 }}>
                      Stays faithful to the full training distribution, but often ignores tricky prompt details.
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TONE_STYLES.cyan.main, fontWeight: 700 }}>
                      <Sparkles size={18} /> High Diversity · Loose Match
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>

            {/* Card 2: w = 7.5 */}
            <div>
              {sSweet > 0.01 ? (
                <div
                  style={{
                    opacity: sSweet,
                    transform: `translateY(${interpolate(sSweet, [0, 1], [22, 0])}px)`,
                  }}
                >
                  <Card tone="emerald" glow padding={28} style={{ height: 320, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <Pill tone="emerald" size="sm">w ≈ 7.5 · SWEET SPOT</Pill>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                      Crisp Prompt Alignment
                    </div>
                    <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, lineHeight: 1.45 }}>
                      Sharp details and strong adherence to every concept in your description without artifacts.
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TONE_STYLES.emerald.main, fontWeight: 700 }}>
                      <CheckCircle2 size={18} /> Balanced Fidelity &amp; Control
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>

            {/* Card 3: w = 20 */}
            <div>
              {sFried > 0.01 ? (
                <div
                  style={{
                    opacity: sFried,
                    transform: `translateY(${interpolate(sFried, [0, 1], [22, 0])}px)`,
                  }}
                >
                  <Card tone="rose" glow padding={28} style={{ height: 320, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                    <Pill tone="rose" size="sm">w = 20+ · OVERSHOOT</Pill>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                      Fried &amp; Repetitive
                    </div>
                    <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, lineHeight: 1.45 }}>
                      Extrapolation blows past valid data peaks into harsh saturation and cloned layouts.
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TONE_STYLES.rose.main, fontWeight: 700 }}>
                      <Flame size={18} /> Oversaturated · Low Diversity
                    </div>
                  </Card>
                </div>
              ) : null}
            </div>
          </div>

          {/* Bottom 2× Inference Compute Cost Warning */}
          <div style={{ minHeight: 68 }}>
            {sDoubles > 0.01 ? (
              <div
                style={{
                  opacity: sDoubles,
                  transform: `translateY(${interpolate(sDoubles, [0, 1], [16, 0])}px)`,
                  padding: "16px 34px",
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.main}`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                }}
              >
                <AlertTriangle size={22} />
                HIDDEN COST: 2× FORWARD PASSES EVERY STEP (UNLESS GUIDANCE-DISTILLED)
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
