import React from "react";
import { ArrowDown, Database, Layers, Search, Tag, Trash2, Zap } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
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
import { Card, Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CACHED_INDICES = [1, 2, 3, 4, 5];
const LAYER_SHELVES = ["Layer 80", "Layer 79", "⋮", "Layer 3", "Layer 2", "Layer 1"];

export const InsideKvCacheChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c6 = clips[0];
  const c7 = clips[1];
  const c8 = clips[2];

  const b6 = clipRange(c6, chapter.startFrame, 0, 880);
  const b7 = clipRange(c7, chapter.startFrame, b6.end, 920);
  const b8 = clipRange(c8, chapter.startFrame, b7.end, Math.max(240, chapter.durationInFrames - b7.end));

  // Beat 1 (P6) Whisper cues
  const questionCue = cueFrame(c6, "question", 240, chapter.startFrame);
  const labelCue = cueFrame(c6, "label", 400, chapter.startFrame);
  const payloadCue = cueFrame(c6, "payload", 560, chapter.startFrame);
  const blendsCue = cueFrame(c6, "blends", 720, chapter.startFrame);

  // Beat 2 (P7) Whisper cues
  const flipCue = cueFrame(c7, "flip", 40, chapter.startFrame);
  const singleCue = cueFrame(c7, "single", 250, chapter.startFrame);
  const appendCue = cueFrame(c7, "append", 420, chapter.startFrame);
  const multiplyCue = cueFrame(c7, "multiply", 560, chapter.startFrame);
  const collapsesCue = cueFrame(c7, "collapses", 730, chapter.startFrame);

  // Beat 3 (P8) Whisper cues
  const lifetimeCue = cueFrame(c8, "lifetime", 220, chapter.startFrame);
  const finishedCue = cueFrame(c8, "finished", 410, chapter.startFrame);
  const separateCue = cueFrame(c8, "separate", 620, chapter.startFrame);
  const stackedCue = cueFrame(c8, "stacked", 760, chapter.startFrame);

  const w6 = sceneWindow(frame, b6.start, b6.end);
  const w7 = sceneWindow(frame, b7.start, b7.end);
  const w8 = sceneWindow(frame, b8.start, b8.end, { keepAtEnd: true });

  // Beat 1 progress
  const qLit = frame >= questionCue;
  const kLit = frame >= labelCue;
  const vLit = frame >= payloadCue;
  const blendLit = frame >= blendsCue;
  const blendPacket = pulse(frame, blendsCue, 48);

  // Beat 2 progress
  const cacheOn = frame >= flipCue;
  const singleSpring = springAt(frame, fps, singleCue);
  const appendSpring = springAt(frame, fps, appendCue);
  const scanProgress = progressBetween(frame, multiplyCue, Math.max(multiplyCue + 45, collapsesCue));
  const collapseSpring = springAt(frame, fps, collapsesCue);

  // Beat 3 progress
  const qFired = frame >= lifetimeCue;
  const qDiscarded = fadeIn(frame, finishedCue, 14);
  const shelvesLit = frame >= separateCue;
  const stackWarning = fadeIn(frame, stackedCue, 16);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={questionCue} volume={0.3} />
      <Sfx name="pop-in" from={labelCue} volume={0.3} />
      <Sfx name="pop-in" from={payloadCue} volume={0.3} />
      <Sfx name="data-blip" from={blendsCue} volume={0.28} />
      <Sfx name="chime-positive" from={blendsCue + 8} durationInFrames={36} volume={0.24} />

      {/* Beat 2 SFX */}
      <Sfx name="toggle-on" from={flipCue} durationInFrames={36} volume={0.26} />
      <Sfx name="pop-in" from={singleCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={appendCue} volume={0.34} />
      <Sfx name="data-blip" from={multiplyCue} volume={0.28} />
      <Sfx name="scale-down" from={collapsesCue} durationInFrames={40} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="click-subtle" from={lifetimeCue} volume={0.28} />
      <Sfx name="pop-out" from={finishedCue} durationInFrames={30} volume={0.26} />
      <Sfx name="slide" from={separateCue} durationInFrames={30} volume={0.26} />
      <Sfx name="thud-low" from={stackedCue} volume={0.28} />

      {/* BEAT 1 (P6): Full-Canvas Q / K / V Projection & Attention Wiring (No SectionTitle) */}
      <SceneBeat window={w6}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Wiring SVG */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none" }}
          >
            {/* Token x_t -> W_Q, W_K, W_V */}
            <SvgLink x1={270} y1={486} x2={460} y2={200} tone="cyan" strokeWidth={3.5} arrow opacity={qLit ? 1 : 0.35} />
            <SvgLink x1={270} y1={486} x2={460} y2={486} tone="emerald" strokeWidth={3.5} arrow opacity={kLit ? 1 : 0.35} />
            <SvgLink x1={270} y1={486} x2={460} y2={772} tone="amber" strokeWidth={3.5} arrow opacity={vLit ? 1 : 0.35} />

            {/* Q & K -> Score */}
            <SvgLink x1={1050} y1={200} x2={1220} y2={350} tone="cyan" strokeWidth={3.5} arrow opacity={qLit ? 1 : 0.3} />
            <SvgLink x1={1050} y1={486} x2={1220} y2={395} tone="emerald" strokeWidth={3.5} arrow opacity={kLit ? 1 : 0.3} />

            {/* Score & V -> Blend */}
            <SvgLink x1={1485} y1={460} x2={1485} y2={620} tone="cyan" strokeWidth={3.5} arrow opacity={blendLit ? 1 : 0.3} />
            <SvgLink x1={1050} y1={772} x2={1220} y2={720} tone="amber" strokeWidth={3.5} arrow opacity={vLit ? 1 : 0.3} />

            {blendLit ? (
              <>
                <SvgPacket x1={1050} y1={200} x2={1220} y2={350} progress={blendPacket} tone="cyan" />
                <SvgPacket x1={1050} y1={486} x2={1220} y2={395} progress={blendPacket} tone="emerald" />
                <SvgPacket x1={1050} y1={772} x2={1220} y2={720} progress={blendPacket} tone="amber" />
              </>
            ) : null}
          </svg>

          {/* Left: Token Embedding */}
          <Card
            tone="cyan"
            padding={24}
            style={{
              position: "absolute",
              left: 16,
              top: 372,
              width: 254,
              height: 228,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 12,
              textAlign: "center",
            }}
          >
            <Pill tone="cyan" size="sm">
              TOKEN VECTOR
            </Pill>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 52, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
              xₜ
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
              Embedding [1 × d]
            </div>
          </Card>

          {/* Center Column: Q, K, V Projection Cards */}
          {/* Query */}
          <Card
            tone={qLit ? "cyan" : "neutral"}
            glow={qLit}
            padding={26}
            style={{
              position: "absolute",
              left: 465,
              top: 90,
              width: 585,
              height: 220,
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 20,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2.5px solid ${TOKENS.colors.accent}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Search size={24} color={TOKENS.colors.accent} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 800, color: TOKENS.colors.accent }}>
                Q
              </span>
            </div>
            <div style={{ opacity: qLit ? 1 : 0.45 }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accent }}>
                W_Q PROJECTION · QUERY
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, marginTop: 4 }}>
                &quot;What context do I need?&quot;
              </div>
              <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                The question the current token asks right now.
              </div>
            </div>
          </Card>

          {/* Key */}
          <Card
            tone={kLit ? "emerald" : "neutral"}
            glow={kLit}
            padding={26}
            style={{
              position: "absolute",
              left: 465,
              top: 376,
              width: 585,
              height: 220,
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 20,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Tag size={24} color={TOKENS.colors.accentEmerald} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                K
              </span>
            </div>
            <div style={{ opacity: kLit ? 1 : 0.45 }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                W_K PROJECTION · KEY
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, marginTop: 4 }}>
                &quot;What index label am I?&quot;
              </div>
              <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                Advertises what information this token offers.
              </div>
            </div>
          </Card>

          {/* Value */}
          <Card
            tone={vLit ? "amber" : "neutral"}
            glow={vLit}
            padding={26}
            style={{
              position: "absolute",
              left: 465,
              top: 662,
              width: 585,
              height: 220,
              display: "flex",
              alignItems: "center",
              gap: 24,
            }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 20,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Database size={24} color={TOKENS.colors.accentWarm} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                V
              </span>
            </div>
            <div style={{ opacity: vLit ? 1 : 0.45 }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                W_V PROJECTION · VALUE
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, marginTop: 4 }}>
                &quot;What payload do I carry?&quot;
              </div>
              <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                Semantic content retrieved when a Key matches.
              </div>
            </div>
          </Card>

          {/* Right Column: Match Score & Blended Output */}
          <NodeBox
            tag="MATCHING"
            title="Attention Scores"
            subtitle="Softmax(Q · Kᵀ / √d)"
            tone="cyan"
            glow={blendLit}
            style={{ position: "absolute", right: 20, top: 265, width: 515, height: 195 }}
          />

          <NodeBox
            tag="WEIGHTED SUM"
            title="Blended Output hₜ"
            subtitle="Scores × Values → next layer representation"
            tone="emerald"
            glow={blendLit}
            style={{ position: "absolute", right: 20, top: 620, width: 515, height: 220 }}
          >
            <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
              <Pill tone="emerald" size="sm">
                K &amp; V = LIBRARY SHELVES
              </Pill>
            </div>
          </NodeBox>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P7): Full-Canvas Cached Decode Strip & Matrix Shapes (No SectionTitle) */}
      <SceneBeat window={w7}>
        <div style={{ display: "flex", flexDirection: "column", gap: 26, height: "100%", justifyContent: "space-between" }}>
          {/* Row 1: Single New Token Projection Only */}
          <Card tone={frame >= singleCue ? "cyan" : "neutral"} glow={frame >= singleCue && frame < appendCue} padding={24}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <Pill tone="cyan" size="md">
                  STEP t · NEW TOKEN ONLY
                </Pill>
                <div
                  style={{
                    padding: "10px 22px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 28,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  xₜ
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, color: TOKENS.colors.textMuted }}>
                  →
                </span>
              </div>

              {/* 3 tiny 1 x d projected vectors */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 1fr)",
                  gap: 20,
                  flex: 1,
                  opacity: 0.35 + singleSpring * 0.65,
                }}
              >
                {[
                  { label: "qₜ", shape: "[1 × d]", tone: "cyan" as const, note: "Used now" },
                  { label: "kₜ", shape: "[1 × d]", tone: "emerald" as const, note: "Append to K cache" },
                  { label: "vₜ", shape: "[1 × d]", tone: "amber" as const, note: "Append to V cache" },
                ].map((vec) => {
                  const t = TONE_STYLES[vec.tone];
                  return (
                    <div
                      key={vec.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 20px",
                        borderRadius: 14,
                        backgroundColor: t.bg,
                        border: `2px solid ${t.border}`,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 800, color: t.main }}>
                        {vec.label}
                      </span>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                          {vec.shape}
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, color: TOKENS.colors.textSecondary }}>
                          {vec.note}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Row 2: GPU KV Cache Trays with Append Animation */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
            {/* K Cache Tray */}
            <Card tone={cacheOn ? "emerald" : "neutral"} glow={frame >= appendCue} padding={26}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Database size={22} color={TOKENS.colors.accentEmerald} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    GPU K CACHE · LAYER l
                  </span>
                </div>
                <Pill tone="emerald" size="sm">
                  SHAPE: [t × d]
                </Pill>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "stretch" }}>
                {CACHED_INDICES.map((i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 112,
                      borderRadius: 14,
                      backgroundColor: "rgba(52, 211, 153, 0.14)",
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                      K{i}
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textSecondary }}>
                      CACHED
                    </span>
                  </div>
                ))}
                {/* Appended k_t */}
                <div
                  style={{
                    flex: 1.15,
                    height: 112,
                    borderRadius: 14,
                    backgroundColor: "rgba(52, 211, 153, 0.3)",
                    border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                    boxShadow: frame >= appendCue ? `0 0 24px ${TONE_STYLES.emerald.glow}` : "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    opacity: 0.25 + appendSpring * 0.75,
                    transform: `translateY(${interpolate(appendSpring, [0, 1], [-34, 0])}px)`,
                  }}
                >
                  <ArrowDown size={16} color={TOKENS.colors.textPrimary} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    kₜ
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                    +APPEND
                  </span>
                </div>
              </div>
            </Card>

            {/* V Cache Tray */}
            <Card tone={cacheOn ? "amber" : "neutral"} glow={frame >= appendCue} padding={26}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Database size={22} color={TOKENS.colors.accentWarm} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    GPU V CACHE · LAYER l
                  </span>
                </div>
                <Pill tone="amber" size="sm">
                  SHAPE: [t × d]
                </Pill>
              </div>
              <div style={{ display: "flex", gap: 10, alignItems: "stretch" }}>
                {CACHED_INDICES.map((i) => (
                  <div
                    key={i}
                    style={{
                      flex: 1,
                      height: 112,
                      borderRadius: 14,
                      backgroundColor: "rgba(245, 158, 11, 0.14)",
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 4,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                      V{i}
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, color: TOKENS.colors.textSecondary }}>
                      CACHED
                    </span>
                  </div>
                ))}
                {/* Appended v_t */}
                <div
                  style={{
                    flex: 1.15,
                    height: 112,
                    borderRadius: 14,
                    backgroundColor: "rgba(245, 158, 11, 0.3)",
                    border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                    boxShadow: frame >= appendCue ? `0 0 24px ${TONE_STYLES.amber.glow}` : "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 4,
                    opacity: 0.25 + appendSpring * 0.75,
                    transform: `translateY(${interpolate(appendSpring, [0, 1], [-34, 0])}px)`,
                  }}
                >
                  <ArrowDown size={16} color={TOKENS.colors.textPrimary} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    vₜ
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 12, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                    +APPEND
                  </span>
                </div>
              </div>
            </Card>
          </div>

          {/* Row 3: 1 x t Attention Sweep + O(n²) -> O(n) Payoff */}
          <Card tone={frame >= multiplyCue ? "cyan" : "neutral"} glow={frame >= collapsesCue} padding={28}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accent, marginBottom: 14 }}>
                  SINGLE-ROW ATTENTION COMPUTATION
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `2px solid ${TOKENS.colors.accent}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    qₜ [1×d]
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, color: TOKENS.colors.textMuted }}>·</span>
                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `2px solid ${TOKENS.colors.accentEmerald}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    K_cacheᵀ [d×t]
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, color: TOKENS.colors.textMuted }}>→</span>

                  {/* 1 x t score cells sweeping left-to-right */}
                  <div style={{ display: "flex", gap: 8, flex: 1 }}>
                    {[1, 2, 3, 4, 5, 6].map((idx) => {
                      const threshold = (idx - 1) / 6;
                      const lit = scanProgress > threshold;
                      return (
                        <div
                          key={idx}
                          style={{
                            flex: 1,
                            height: 62,
                            borderRadius: 10,
                            backgroundColor: lit ? TONE_STYLES.cyan.bg : "rgba(255,255,255,0.04)",
                            border: `2px solid ${lit ? TOKENS.colors.accent : TOKENS.colors.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 18,
                            fontWeight: 800,
                            color: lit ? TOKENS.colors.accent : TOKENS.colors.textMuted,
                          }}
                        >
                          s{idx === 6 ? "ₜ" : idx}
                        </div>
                      );
                    })}
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, color: TOKENS.colors.textMuted }}>×</span>
                  <div
                    style={{
                      padding: "14px 20px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2px solid ${TOKENS.colors.accentWarm}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                    }}
                  >
                    V_cache
                  </div>
                </div>
              </div>

              {/* Complexity Collapse Badge */}
              <div
                style={{
                  padding: "20px 28px",
                  borderRadius: 20,
                  backgroundColor: frame >= collapsesCue ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.03)",
                  border: `2px solid ${frame >= collapsesCue ? TOKENS.colors.accentEmerald : TOKENS.colors.border}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  minWidth: 270,
                  transform: `scale(${interpolate(collapseSpring, [0, 1], [0.94, 1.04])})`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Zap size={20} color={TOKENS.colors.accentEmerald} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    PROJECTION WORK
                  </span>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 32, fontWeight: 800 }}>
                  <span style={{ color: TOKENS.colors.accentRose, textDecoration: frame >= collapsesCue ? "line-through" : "none", opacity: frame >= collapsesCue ? 0.6 : 1 }}>
                    O(n²)
                  </span>
                  <span style={{ color: TOKENS.colors.textMuted, margin: "0 10px" }}>→</span>
                  <span style={{ color: TOKENS.colors.accentEmerald }}>O(n)</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </SceneBeat>

      {/* BEAT 3 (P8): Why No Q Cache? + Persistent Multi-Layer KV Stack (No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w8}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.15fr",
            gap: 36,
            height: "100%",
            alignItems: "stretch",
          }}
        >
          {/* Left: Why Not QKV Cache? */}
          <Card
            tone={frame >= finishedCue ? "neutral" : "cyan"}
            glow={qFired && frame < finishedCue}
            padding={34}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div>
              <Pill tone="cyan" size="md">
                WHY KV — NOT QKV?
              </Pill>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Queries are single-use.
              </div>
            </div>

            {/* q_3 lifetime flow */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                padding: "26px 24px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14 }}>
                <div
                  style={{
                    padding: "16px 24px",
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TOKENS.colors.accent}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 30,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    opacity: interpolate(qDiscarded, [0, 1], [1, 0.25]),
                  }}
                >
                  q₃
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
                  scores K₁..K₃ →
                </span>
                <div
                  style={{
                    padding: "14px 20px",
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TOKENS.colors.accentEmerald}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  Predicts T₄
                </div>
              </div>

              {/* Discarded stamp */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2px dashed ${TONE_STYLES.rose.border}`,
                  opacity: 0.2 + qDiscarded * 0.8,
                }}
              >
                <Trash2 size={24} color={TOKENS.colors.accentRose} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                  JOB DONE · DISCARDED FOREVER
                </span>
              </div>
            </div>

            <div style={{ fontSize: 23, lineHeight: 1.45, color: TOKENS.colors.textSecondary }}>
              Future tokens <strong style={{ color: TOKENS.colors.textPrimary }}>never</strong> query past Queries — they only query past <strong style={{ color: TOKENS.colors.accentEmerald }}>Keys</strong> and pull from past <strong style={{ color: TOKENS.colors.accentWarm }}>Values</strong>.
            </div>
          </Card>

          {/* Right: Multi-Layer Persistent KV Shelves */}
          <Card
            tone={stackWarning > 0.3 ? "amber" : "emerald"}
            glow={stackWarning > 0.3}
            padding={34}
            style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Layers size={26} color={TOKENS.colors.accentWarm} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  PERSISTENT PER-LAYER KV STACK
                </span>
              </div>
              <Pill tone="amber" size="sm">
                EVERY LAYER OWNS ONE
              </Pill>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 14, margin: "18px 0" }}>
              {LAYER_SHELVES.map((lbl, idx) => {
                if (lbl === "⋮") {
                  return (
                    <div
                      key={lbl}
                      style={{
                        textAlign: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 26,
                        color: TOKENS.colors.textMuted,
                        lineHeight: 0.8,
                      }}
                    >
                      ⋮ (75 more layers) ⋮
                    </div>
                  );
                }
                const shelfSpring = springAt(frame, fps, stagger(separateCue, idx, 4));
                return (
                  <div
                    key={lbl}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "130px 1fr 1fr",
                      gap: 14,
                      alignItems: "center",
                      padding: "14px 18px",
                      borderRadius: 14,
                      backgroundColor: "rgba(255,255,255,0.03)",
                      border: `1.5px solid ${
                        stackWarning > 0.4
                          ? TONE_STYLES.amber.border
                          : shelvesLit
                            ? TONE_STYLES.emerald.border
                            : TOKENS.colors.border
                      }`,
                      opacity: 0.45 + shelfSpring * 0.55,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      {lbl}
                    </span>
                    <div
                      style={{
                        height: 44,
                        borderRadius: 10,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        color: TOKENS.colors.accentEmerald,
                      }}
                    >
                      K₁ … Kₜ [growing →]
                    </div>
                    <div
                      style={{
                        height: 44,
                        borderRadius: 10,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      V₁ … Vₜ [growing →]
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                padding: "14px 20px",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                opacity: 0.35 + stackWarning * 0.65,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                Dozens of layers × every token = huge memory pressure
              </span>
              <span style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 32, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                Here comes the catch →
              </span>
            </div>
          </Card>
        </div>
      </SceneBeat>
    </Stage>
  );
};
