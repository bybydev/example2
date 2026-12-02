import React from "react";
import { Lock, Layers, RotateCcw, Sparkles, X } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const LOOP_TOKENS = ["The", "KV", "cache", "saves", "compute"];
const MASK_TOKENS = ["T1", "T2", "T3", "T4", "T5", "T6"];

export const RedundantMathChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c3 = clips[0];
  const c4 = clips[1];
  const c5 = clips[2];

  const b3 = clipRange(c3, chapter.startFrame, 0, 780);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, 780);
  const b5 = clipRange(c5, chapter.startFrame, b4.end, Math.max(240, chapter.durationInFrames - b4.end));

  // Beat 1 (P3) Whisper cues
  const predictsCue = cueFrame(c3, "predicts", 160, chapter.startFrame);
  const appendsCue = cueFrame(c3, "appends", 250, chapter.startFrame);
  const growingCue = cueFrame(c3, "growing", 380, chapter.startFrame);
  const layersCue = cueFrame(c3, "layers", 560, chapter.startFrame);

  // Beat 2 (P4) Whisper cues
  const firstCue = cueFrame(c4, "first", 100, chapter.startFrame);
  const recomputeCue = cueFrame(c4, "recompute", 260, chapter.startFrame);
  const quadCue = cueFrame(c4, "quadratically", 470, chapter.startFrame);
  const rediscoverCue = cueFrame(c4, "rediscover", 610, chapter.startFrame);

  // Beat 3 (P5) Whisper cues
  const causalCue = cueFrame(c5, "causal", 150, chapter.startFrame);
  const backwardCue = cueFrame(c5, "backward", 250, chapter.startFrame);
  const frozenCue = cueFrame(c5, "frozen", 420, chapter.startFrame);
  const equivalentCue = cueFrame(c5, "equivalent", 580, chapter.startFrame);

  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end, { keepAtEnd: true });

  // Beat 1 loop animations
  const topPacket = pulse(frame, predictsCue, 75);
  const rightPacket = pulse(frame, predictsCue + 20, 75);
  const bottomPacket = pulse(frame, appendsCue, 75);
  const leftPacket = pulse(frame, growingCue, 75);
  const visibleLoopTokens =
    frame < predictsCue
      ? 2
      : frame < appendsCue
        ? 3
        : frame < growingCue
          ? 4
          : 5;
  const layerPulse = pulse(frame, layersCue, 42);

  // Beat 2 staircase & quadratic curve
  const quadDraw = progressBetween(frame, quadCue, Math.max(quadCue + 36, rediscoverCue));
  const wastedCountProgress = progressBetween(frame, recomputeCue, Math.max(recomputeCue + 45, rediscoverCue + 20));
  const rediscoverFade = fadeIn(frame, rediscoverCue, 14);

  // Beat 3 causal mask
  const maskDimProgress = fadeIn(frame, causalCue, 16);
  const backwardProgress = fadeIn(frame, backwardCue, 16);
  const frozenProgress = springAt(frame, fps, frozenCue);
  const equivProgress = fadeIn(frame, equivalentCue, 16);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="rose">
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={predictsCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={appendsCue} volume={0.32} />
      <Sfx name="data-blip" from={growingCue} volume={0.28} />
      <Sfx name="slide" from={layersCue} durationInFrames={30} volume={0.24} />

      {/* Beat 2 SFX */}
      <Sfx name="tick-digital" from={firstCue} volume={0.3} />
      <Sfx name="error-buzz" from={recomputeCue} durationInFrames={26} volume={0.22} />
      <Sfx name="scale-up" from={quadCue} durationInFrames={42} volume={0.28} />
      <Sfx name="thud-low" from={rediscoverCue} volume={0.36} />

      {/* Beat 3 SFX */}
      <Sfx name="slide" from={causalCue} durationInFrames={28} volume={0.24} />
      <Sfx name="data-blip" from={backwardCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={frozenCue} volume={0.34} />
      <Sfx name="chime-positive" from={equivalentCue} durationInFrames={40} volume={0.26} />

      {/* BEAT 1 (P3): Full-Canvas 4-Node Autoregressive Feedback Loop (No SectionTitle) */}
      <SceneBeat window={w3}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Orthogonal 4-edge SVG loop (never overlapping) */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            {/* Top edge: Input -> Transformer */}
            <SvgLink x1={740} y1={245} x2={1020} y2={245} tone="cyan" strokeWidth={4} arrow />
            {frame >= predictsCue ? (
              <SvgPacket x1={740} y1={245} x2={1020} y2={245} progress={topPacket} tone="cyan" label="Forward" />
            ) : null}

            {/* Right edge: Transformer -> Logits */}
            <SvgLink x1={1390} y1={420} x2={1390} y2={560} tone="emerald" strokeWidth={4} arrow />
            {frame >= predictsCue + 20 ? (
              <SvgPacket x1={1390} y1={420} x2={1390} y2={560} progress={rightPacket} tone="emerald" label="+1 token" />
            ) : null}

            {/* Bottom edge: Logits -> Growing Prompt */}
            <SvgLink x1={1020} y1={725} x2={740} y2={725} tone="amber" strokeWidth={4} arrow />
            {frame >= appendsCue ? (
              <SvgPacket x1={1020} y1={725} x2={740} y2={725} progress={bottomPacket} tone="amber" label="Append" />
            ) : null}

            {/* Left edge: Growing Prompt -> Input */}
            <SvgLink x1={370} y1={560} x2={370} y2={420} tone="rose" strokeWidth={4} arrow />
            {frame >= growingCue ? (
              <SvgPacket x1={370} y1={560} x2={370} y2={420} progress={leftPacket} tone="rose" label="Re-feed ALL" />
            ) : null}
          </svg>

          {/* Center loop label */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 10,
            }}
          >
            <RotateCcw size={42} color={TOKENS.colors.accentWarm} />
            <Pill tone="amber" size="md">
              AUTOREGRESSIVE LOOP
            </Pill>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                color: TOKENS.colors.textSecondary,
              }}
            >
              1 full forward pass per output token
            </span>
          </div>

          {/* Top-Left Node: Input Sequence */}
          <NodeBox
            tag="STEP INPUT"
            title="Full Prompt Sequence"
            subtitle="Fed from token #1 on every single pass"
            tone="cyan"
            glow={frame >= growingCue}
            style={{ position: "absolute", left: 20, top: 80, width: 700, height: 320 }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 26 }}>
              {LOOP_TOKENS.slice(0, visibleLoopTokens).map((tok, i) => {
                const isNewest = i === visibleLoopTokens - 1 && frame >= appendsCue;
                return (
                  <div
                    key={tok}
                    style={{
                      padding: "12px 20px",
                      borderRadius: 12,
                      backgroundColor: isNewest ? TONE_STYLES.emerald.bg : TONE_STYLES.cyan.bg,
                      border: `2px solid ${isNewest ? TOKENS.colors.accentEmerald : TOKENS.colors.accent}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <span style={{ fontSize: 14, color: TOKENS.colors.textMuted, marginRight: 8 }}>
                      T{i + 1}
                    </span>
                    {tok}
                  </div>
                );
              })}
            </div>
          </NodeBox>

          {/* Top-Right Node: Transformer Layer Stack */}
          <NodeBox
            tag="DECODER STACK"
            title="Dozens of Transformer Layers"
            subtitle="Self-Attention + Feed-Forward on every pass"
            tone="cyan"
            glow={frame >= layersCue}
            style={{ position: "absolute", right: 20, top: 80, width: 700, height: 320 }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 20 }}>
              {["Layer 80 (Top)", "Layer 40 (Mid)", "Layer 2", "Layer 1 (Input)"].map((lbl, idx) => {
                const lit = frame >= layersCue && Math.floor(layerPulse * 4) === 3 - idx;
                return (
                  <div
                    key={lbl}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "8px 16px",
                      borderRadius: 10,
                      backgroundColor: lit ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${lit ? TOKENS.colors.accent : TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      color: lit ? TOKENS.colors.accent : TOKENS.colors.textSecondary,
                      fontWeight: 700,
                    }}
                  >
                    <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <Layers size={18} />
                      {lbl}
                    </span>
                    <span>Q · Kᵀ · V</span>
                  </div>
                );
              })}
            </div>
          </NodeBox>

          {/* Bottom-Right Node: Logits & Sampling */}
          <NodeBox
            tag="PREDICTION HEAD"
            title="Predict Next Token Only"
            subtitle="Softmax over vocabulary → emit 1 token"
            tone="emerald"
            glow={frame >= predictsCue}
            style={{ position: "absolute", right: 20, bottom: 80, width: 700, height: 310 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 28 }}>
              <div
                style={{
                  padding: "14px 24px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TOKENS.colors.accentEmerald}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 28,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <Sparkles size={24} />
                &quot;{LOOP_TOKENS[Math.min(LOOP_TOKENS.length - 1, visibleLoopTokens - 1)]}&quot;
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                p = 0.84 · sampled
              </span>
            </div>
          </NodeBox>

          {/* Bottom-Left Node: Growing Prompt */}
          <NodeBox
            tag="LOOP FEEDBACK"
            title="Append & Restart From T1"
            subtitle="Sequence grows by +1 token, repeating the whole pass"
            tone="rose"
            glow={frame >= growingCue}
            style={{ position: "absolute", left: 20, bottom: 80, width: 700, height: 310 }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: 32 }}>
              <Pill tone="amber" size="lg">
                LENGTH: {visibleLoopTokens} TOKENS
              </Pill>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                }}
              >
                Back to the start again!
              </span>
            </div>
          </NodeBox>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P4): Full-Canvas Naive Recomputation Staircase & O(n²) Curve (No SectionTitle) */}
      <SceneBeat window={w4}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.35fr 1fr",
            gap: 36,
            height: "100%",
            alignItems: "stretch",
          }}
        >
          {/* Left: Stepped Naive Decode Staircase */}
          <Card
            tone="rose"
            padding={32}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                NAIVE DECODE (NO CACHE)
              </span>
              <div style={{ display: "flex", gap: 12 }}>
                <Pill tone="rose" size="sm">
                  RECOMPUTED
                </Pill>
                <Pill tone="cyan" size="sm">
                  NEW TOKEN
                </Pill>
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 18 }}>
              {[1, 2, 3, 4, 5, 6].map((step) => {
                const rowCue = step === 1 ? firstCue : stagger(recomputeCue, step - 2, 8);
                const rowSpring = springAt(frame, fps, rowCue);
                return (
                  <div
                    key={step}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      opacity: step === 1 ? Math.max(0.35, rowSpring) : Math.max(0.18, rowSpring),
                    }}
                  >
                    <span
                      style={{
                        width: 96,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 20,
                        fontWeight: 700,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      Step {step}
                    </span>
                    <div style={{ display: "flex", gap: 10, flex: 1 }}>
                      {Array.from({ length: step }).map((_, idx) => {
                        const isNew = idx === step - 1;
                        return (
                          <div
                            key={idx}
                            style={{
                              width: 118,
                              height: 76,
                              borderRadius: 12,
                              backgroundColor: isNew ? TONE_STYLES.cyan.bg : TONE_STYLES.rose.bg,
                              border: `2px solid ${
                                isNew ? TOKENS.colors.accent : TOKENS.colors.accentRose
                              }`,
                              display: "flex",
                              flexDirection: "column",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 22,
                                fontWeight: 800,
                                color: isNew ? TOKENS.colors.accent : TOKENS.colors.accentRose,
                              }}
                            >
                              T{idx + 1}
                            </span>
                            <span
                              style={{
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 12,
                                fontWeight: 700,
                                color: isNew
                                  ? TOKENS.colors.textSecondary
                                  : TOKENS.colors.accentRose,
                              }}
                            >
                              {isNew ? "NEW" : "REDO"}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                paddingTop: 18,
                borderTop: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Token 1 recomputed 1,000× by step 1,000
              </span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  opacity: rediscoverFade,
                }}
              >
                99.8% duplicate math!
              </span>
            </div>
          </Card>

          {/* Right: Quadratic O(n²) Chart & Counter */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <Card
              tone="rose"
              glow={quadDraw > 0.3}
              padding={30}
              style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TOKENS.colors.textSecondary,
                    letterSpacing: "0.08em",
                  }}
                >
                  TOTAL ATTENTION WORK
                </span>
                <Pill tone="rose" size="lg">
                  O(n²)
                </Pill>
              </div>

              <svg width={620} height={380} viewBox="0 0 620 380" style={{ width: "100%", height: "auto" }}>
                {/* Axes */}
                <line x1={64} y1={325} x2={585} y2={325} stroke="rgba(255,255,255,0.28)" strokeWidth={2.5} />
                <line x1={64} y1={325} x2={64} y2={36} stroke="rgba(255,255,255,0.28)" strokeWidth={2.5} />
                {/* Linear reference */}
                <line
                  x1={64}
                  y1={325}
                  x2={560}
                  y2={250}
                  stroke={TOKENS.colors.accentEmerald}
                  strokeWidth={2.5}
                  strokeDasharray="8 8"
                  opacity={0.65}
                />
                <text x={450} y={240} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                  With Cache: O(n)
                </text>

                {/* Quadratic curve */}
                <SvgPathDraw
                  d="M 64 325 Q 340 315 556 44"
                  progress={Math.max(0.08, quadDraw)}
                  tone="rose"
                  strokeWidth={6}
                />
                <text x={365} y={84} fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                  No Cache: O(n²)
                </text>
                <text x={320} y={362} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16}>
                  Sequence Length (n) →
                </text>
                <text
                  x={24}
                  y={180}
                  textAnchor="middle"
                  fill={TOKENS.colors.textSecondary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={16}
                  transform="rotate(-90 24 180)"
                >
                  Total Projections →
                </text>
              </svg>
            </Card>

            <Card tone="rose" padding={28}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textSecondary,
                  marginBottom: 8,
                }}
              >
                PROJECTIONS FOR 1,000 TOKENS (NO CACHE)
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
                <AnimatedNumber
                  from={1}
                  to={500500}
                  progress={wastedCountProgress}
                  tone="rose"
                  size={62}
                />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                  vs. 1,000 needed
                </span>
              </div>
            </Card>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P5): Full-Canvas Lower-Triangular Causal Mask Matrix (No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w5}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.45fr 1fr",
            gap: 40,
            height: "100%",
            alignItems: "center",
          }}
        >
          {/* Left: 6x6 Causal Attention Mask Grid */}
          <Card tone="cyan" padding={34}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accent,
                }}
              >
                CAUSAL ATTENTION MASK (KEYS →)
              </span>
              <div style={{ display: "flex", gap: 10 }}>
                <Pill tone="cyan" size="sm">
                  ALLOWED
                </Pill>
                <Pill tone="neutral" size="sm">
                  MASKED (−∞)
                </Pill>
              </div>
            </div>

            {/* Column headers */}
            <div style={{ display: "grid", gridTemplateColumns: "82px repeat(6, 1fr)", gap: 12, marginBottom: 12 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  color: TOKENS.colors.textMuted,
                  alignSelf: "end",
                }}
              >
                QUERY ↓
              </div>
              {MASK_TOKENS.map((col, cIdx) => {
                const isFrozenCol = cIdx === 0 && frame >= frozenCue;
                return (
                  <div
                    key={col}
                    style={{
                      textAlign: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: isFrozenCol ? TOKENS.colors.accentEmerald : TOKENS.colors.textPrimary,
                      padding: "6px 0",
                      borderRadius: 10,
                      backgroundColor: isFrozenCol ? TONE_STYLES.emerald.bg : "transparent",
                      border: `1.5px solid ${isFrozenCol ? TOKENS.colors.accentEmerald : "transparent"}`,
                    }}
                  >
                    {col}
                  </div>
                );
              })}
            </div>

            {/* Matrix rows */}
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {MASK_TOKENS.map((row, rIdx) => (
                <div
                  key={row}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "82px repeat(6, 1fr)",
                    gap: 12,
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: rIdx === 0 && frame >= frozenCue ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary,
                    }}
                  >
                    {row}
                  </div>

                  {MASK_TOKENS.map((col, cIdx) => {
                    const allowed = cIdx <= rIdx;
                    const isTokenOne = rIdx === 0 && cIdx === 0;
                    const highlightPast = allowed && frame >= backwardCue;
                    return (
                      <div
                        key={`${row}-${col}`}
                        style={{
                          height: 92,
                          borderRadius: 14,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 4,
                          backgroundColor:
                            isTokenOne && frame >= frozenCue
                              ? TONE_STYLES.emerald.bg
                              : allowed
                                ? highlightPast
                                  ? "rgba(56, 189, 248, 0.22)"
                                  : TONE_STYLES.cyan.bg
                                : "rgba(255, 255, 255, 0.025)",
                          border: `2px solid ${
                            isTokenOne && frame >= frozenCue
                              ? TOKENS.colors.accentEmerald
                              : allowed
                                ? TOKENS.colors.accent
                                : "rgba(255, 255, 255, 0.07)"
                          }`,
                          opacity: allowed ? 1 : interpolate(maskDimProgress, [0, 1], [0.7, 0.28]),
                        }}
                      >
                        {allowed ? (
                          isTokenOne && frame >= frozenCue ? (
                            <>
                              <Lock size={24} color={TOKENS.colors.accentEmerald} />
                              <span
                                style={{
                                  fontFamily: TOKENS.fonts.mono,
                                  fontSize: 13,
                                  fontWeight: 800,
                                  color: TOKENS.colors.accentEmerald,
                                }}
                              >
                                LOCKED
                              </span>
                            </>
                          ) : (
                            <span
                              style={{
                                width: 18,
                                height: 18,
                                borderRadius: "50%",
                                backgroundColor: TOKENS.colors.accent,
                                boxShadow:
                                  backwardProgress > 0.2
                                    ? `0 0 16px ${TOKENS.colors.accent}`
                                    : "none",
                              }}
                            />
                          )
                        ) : (
                          <X size={24} color={TOKENS.colors.textMuted} />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </Card>

          {/* Right: Causal Lock Proof & Reusable K, V Callout */}
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <Card tone="cyan" glow={backwardProgress > 0.3} padding={30}>
              <Pill tone="cyan" size="sm">
                BACKWARD-ONLY VISIBILITY
              </Pill>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 700,
                  lineHeight: 1.2,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Past tokens never see future tokens.
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  color: TOKENS.colors.textSecondary,
                  lineHeight: 1.5,
                }}
              >
                T1 attends only to [T1] — never T2, T3, or T50.
              </div>
            </Card>

            <Card
              tone="emerald"
              glow={frozenProgress > 0.2}
              padding={32}
              style={{
                transform: `scale(${interpolate(frozenProgress, [0, 1], [0.96, 1])})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TOKENS.colors.accentEmerald}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Lock size={26} color={TOKENS.colors.accentEmerald} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      letterSpacing: "0.08em",
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    IMMUTABLE STATE
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    K₁, V₁ Are Frozen Forever
                  </div>
                </div>
              </div>

              <div
                style={{
                  marginTop: 18,
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: "rgba(52, 211, 153, 0.12)",
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 40,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  textAlign: "center",
                  opacity: 0.35 + equivProgress * 0.65,
                }}
              >
                Compute once. Reuse forever.
              </div>
            </Card>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
