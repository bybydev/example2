import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CheckCircle2, Cloud, Cpu, Gauge, Laptop, ShieldAlert } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0]; // P28
  const c2 = clips[1]; // P29

  const b1 = clipRange(c1, chapter.startFrame, 0, 520);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, Math.max(300, chapter.durationInFrames - b1.end));

  const w1 = sceneWindow(frame, b1.start, b1.end);
  const w2 = sceneWindow(frame, b2.start, b2.end, { keepAtEnd: true });

  // Beat 1 (P28) cues
  const cueFirst = cueFrame(c1, "First", Math.round(b1.duration * 0.16), chapter.startFrame);
  const cueSecond = cueFrame(c1, "Second", Math.round(b1.duration * 0.44), chapter.startFrame);
  const cueThird = cueFrame(c1, "Third", Math.round(b1.duration * 0.76), chapter.startFrame);

  // Beat 2 (P29) cues
  const cueHood = cueFrame(c2, "hood", Math.round(b2.duration * 0.24), chapter.startFrame);
  const cueBridge = cueFrame(c2, "bridge", Math.round(b2.duration * 0.56), chapter.startFrame);
  const cueMachine = cueFrame(c2, "machine", Math.round(b2.duration * 0.88), chapter.startFrame);

  const xrayOpen = springAt(frame, fps, cueHood);
  const bridgeDraw = progressBetween(frame, cueBridge, cueBridge + 22);
  const flowPulse = pulse(frame, cueBridge, 42);

  const pillars = [
    {
      num: "01",
      title: "Memory Bandwidth Wins",
      summary: "Decode is throttled by VRAM reads, so 4-bit weights make models both lighter and up to 4× faster.",
      tag: "SIZE + SPEED",
      tone: "cyan" as const,
      cue: cueFirst,
      Icon: Gauge,
    },
    {
      num: "02",
      title: "Tame the Outliers",
      summary: "Extreme spikes ruin naive grids — block scaling, SmoothQuant, GPTQ, and AWQ keep accuracy intact.",
      tag: "PRECISION MATH",
      tone: "amber" as const,
      cue: cueSecond,
      Icon: ShieldAlert,
    },
    {
      num: "03",
      title: "Match Hardware & Eval",
      summary: "Pick GGUF Q4_K_M locally, FP8 or AWQ on cloud GPUs, and always test on real prompts.",
      tag: "SHIP SAFELY",
      tone: "emerald" as const,
      cue: cueThird,
      Icon: CheckCircle2,
    },
  ];

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 1 SFX */}
      <Sfx name="pop-in" from={cueFirst} volume={0.28} />
      <Sfx name="pop-in" from={cueSecond} volume={0.28} />
      <Sfx name="chime-positive" from={cueThird} durationInFrames={45} volume={0.25} />

      {/* Beat 2 SFX */}
      <Sfx name="whoosh-soft" from={cueHood} durationInFrames={40} volume={0.25} />
      <Sfx name="magnetic-snap" from={cueBridge} volume={0.3} />
      <Sfx name="chime-positive" from={cueMachine} durationInFrames={45} volume={0.25} />

      {/* BEAT 1 (P28): Three Mental Models (Spacious Synthesis Beat) */}
      <SceneBeat window={w1}>
        <div style={{ display: "flex", flexDirection: "column", gap: 38, width: "100%" }}>
          <SectionTitle
            title="Three Mental Models of Quantization"
            tone="emerald"
            align="center"
            style={{ marginBottom: 4 }}
          />

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
            {pillars.map((p, idx) => {
              const active = frame >= p.cue;
              const pop = springAt(frame, fps, p.cue);
              const t = TONE_STYLES[p.tone];
              const PillarIcon = p.Icon;
              return (
                <div key={p.num} style={{ ...slideUpStyle(frame, fps, b1.start + idx * 5, 22) }}>
                  <div
                    style={{
                      height: 540,
                      borderRadius: 28,
                      padding: "36px 34px",
                      backgroundColor: active ? TOKENS.colors.surfaceElevated : TOKENS.colors.surface,
                      border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                      boxShadow: active ? `0 0 42px ${t.glow}` : "0 16px 34px rgba(0,0,0,0.3)",
                      opacity: active ? 1 : 0.45,
                      transform: active ? `scale(${interpolate(pop, [0, 1], [0.96, 1.02])})` : "scale(1)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 22,
                          fontWeight: 800,
                          color: t.main,
                          backgroundColor: t.bg,
                          border: `1.5px solid ${t.border}`,
                          padding: "6px 16px",
                          borderRadius: 999,
                        }}
                      >
                        {p.num}
                      </span>
                      <div
                        style={{
                          width: 60,
                          height: 60,
                          borderRadius: 18,
                          backgroundColor: t.bg,
                          border: `1.5px solid ${t.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <PillarIcon size={30} color={t.main} />
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 38,
                          fontWeight: 700,
                          lineHeight: 1.15,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {p.title}
                      </div>
                      <div
                        style={{
                          fontSize: 23,
                          lineHeight: 1.5,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {p.summary}
                      </div>
                    </div>

                    <Pill tone={p.tone} size="md" style={{ alignSelf: "flex-start" }}>
                      {p.tag}
                    </Pill>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P29): Closing the Loop — X-Ray Quantized Cube */}
      <SceneBeat window={w2}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 780,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 20px",
          }}
        >
          {/* SVG Bridge Connectors */}
          <svg
            width={1760}
            height={780}
            viewBox="0 0 1760 780"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Left -> Center */}
            <SvgLink x1={430} y1={390} x2={665} y2={390} progress={1} tone="cyan" strokeWidth={4} arrow />
            {/* Center -> Top Right (Cloud) */}
            <SvgLink x1={1095} y1={325} x2={1325} y2={235} progress={bridgeDraw} tone="amber" strokeWidth={4} arrow />
            {/* Center -> Bottom Right (Local Machine) */}
            <SvgLink x1={1095} y1={455} x2={1325} y2={545} progress={bridgeDraw} tone="emerald" strokeWidth={4} arrow />
            {bridgeDraw > 0.3 ? (
              <>
                <SvgPacket x1={1105} y1={321} x2={1315} y2={239} progress={flowPulse} tone="amber" radius={8} label="FP8" />
                <SvgPacket x1={1105} y1={459} x2={1315} y2={541} progress={flowPulse} tone="emerald" radius={8} label="Q4_K_M" />
              </>
            ) : null}
          </svg>

          {/* Left: Frontier Research Model */}
          <div
            style={{
              width: 410,
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              padding: "32px 30px",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <Pill tone="cyan" size="sm" style={{ alignSelf: "flex-start" }}>
              FRONTIER WEIGHTS
            </Pill>
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
              140 GB Research Model
            </div>
            <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, lineHeight: 1.45 }}>
              Massive floating-point matrices trained in datacenter clusters
            </div>
          </div>

          {/* Center: X-Ray Quantized 35 GB Cube */}
          <div
            style={{
              width: 430,
              borderRadius: 30,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `2.5px solid ${TONE_STYLES.emerald.main}`,
              boxShadow: `0 0 56px ${TONE_STYLES.emerald.glow}, 0 24px 50px rgba(0,0,0,0.45)`,
              padding: "32px 32px",
              zIndex: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              transform: `scale(${interpolate(xrayOpen, [0, 1], [0.95, 1.03])})`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Cpu size={26} color={TONE_STYLES.emerald.main} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TONE_STYLES.emerald.main }}>
                35 GB QUANTIZED ENGINE
              </span>
            </div>

            {/* Translucent X-Ray K-Quant Internal Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, width: "100%" }}>
              {["Q4 Block", "Scale s", "6b Attn", "Group 128", "AWQ ×s", "KV FP8", "Q4 Block", "Zero-Pt", "INT4 Core"].map(
                (cell, idx) => (
                  <div
                    key={idx}
                    style={{
                      height: 58,
                      borderRadius: 10,
                      backgroundColor:
                        idx === 2 || idx === 4 ? TONE_STYLES.amber.bg : TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${
                        idx === 2 || idx === 4 ? TONE_STYLES.amber.main : TONE_STYLES.emerald.border
                      }`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 800,
                      color: idx === 2 || idx === 4 ? TONE_STYLES.amber.main : TONE_STYLES.emerald.main,
                    }}
                  >
                    {cell}
                  </div>
                )
              )}
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 38,
                color: TONE_STYLES.amber.main,
                opacity: fadeIn(frame, cueMachine - 6, 14),
              }}
            >
              Not magic — just smart math.
            </div>
          </div>

          {/* Right: Cloud & Personal Machine Destinations */}
          <div style={{ width: 410, zIndex: 2, display: "flex", flexDirection: "column", gap: 36 }}>
            <div
              style={{
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${frame >= cueBridge ? TONE_STYLES.amber.main : TOKENS.colors.border}`,
                padding: "28px 30px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Cloud size={26} color={TONE_STYLES.amber.main} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                  Fast Cloud APIs
                </span>
              </div>
              <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                Affordable high-batch serving with native FP8
              </div>
            </div>

            <div
              style={{
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${frame >= cueMachine ? TONE_STYLES.emerald.main : TOKENS.colors.border}`,
                boxShadow: frame >= cueMachine ? `0 0 38px ${TONE_STYLES.emerald.glow}` : "none",
                padding: "28px 30px",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Laptop size={26} color={TONE_STYLES.emerald.main} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                  Your Own Machine
                </span>
              </div>
              <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                Private, fast frontier intelligence right on your desk
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
