import React from "react";
import { Activity, Database, Layers, Minimize2 } from "lucide-react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, sceneWindow, slideUpStyle } from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const PILLARS: Array<{
  num: string;
  title: string;
  badge: string;
  body: string;
  tone: "cyan" | "amber" | "emerald";
  icon: React.ComponentType<{ size?: number; color?: string }>;
}> = [
  {
    num: "01",
    title: "Save Frozen K & V",
    badge: "O(n²) → O(n)",
    body: "Causal masking freezes past tokens forever — trade VRAM for speed so decode never repeats old projections.",
    tone: "cyan",
    icon: Database,
  },
  {
    num: "02",
    title: "Two Hardware Regimes",
    badge: "TTFT vs. TPOT",
    body: "Prefill saturates compute cores (GEMM). Decode saturates HBM memory bandwidth (GEMV) re-reading weights + KV.",
    tone: "amber",
    icon: Activity,
  },
  {
    num: "03",
    title: "Shrink Inside the Model",
    badge: "GQA 8× & MLA",
    body: "Grouped-Query Attention drops 320 GB → 40 GB; Multi-Head Latent Attention compresses K & V into tiny latent codes.",
    tone: "emerald",
    icon: Minimize2,
  },
  {
    num: "04",
    title: "Scale in Production",
    badge: "Paged · 8-bit · Prefix",
    body: "PagedAttention eliminates fragmentation, 8-bit quantization halves footprint, and prefix caching skips duplicate prefill.",
    tone: "emerald",
    icon: Layers,
  },
];

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c21 = clips[0];
  const c22 = clips[1];

  const b21 = clipRange(c21, chapter.startFrame, 0, 900);

  // Beat 1 (P21 — 4-Pillar Mental Model Cheat Sheet) Whisper cues
  const firstCue = cueFrame(c21, "First", 90, chapter.startFrame);
  const secondCue = cueFrame(c21, "Second", 290, chapter.startFrame);
  const thirdCue = cueFrame(c21, "Third", 440, chapter.startFrame);
  const finallyCue = cueFrame(c21, "finally", 590, chapter.startFrame);
  const physicsCue = cueFrame(c21, "physics", 800, chapter.startFrame);

  const pillarCues = [firstCue, secondCue, thirdCue, finallyCue];
  const w21 = sceneWindow(frame, b21.start, b21.end);
  const unifiedGlow = fadeIn(frame, physicsCue, 14);

  return (
    <Stage chapterIndex="08" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 1 (Recap) SFX */}
      <Sfx name="pop-in" from={firstCue} volume={0.28} />
      <Sfx name="pop-in" from={secondCue} volume={0.28} />
      <Sfx name="pop-in" from={thirdCue} volume={0.28} />
      <Sfx name="pop-in" from={finallyCue} volume={0.28} />
      <Sfx name="chime-positive" from={physicsCue} durationInFrames={42} volume={0.26} />

      {/* BEAT 1 (P21): Spacious 4-Pillar Mental Model Cheat Sheet (Single-line Title) */}
      <SceneBeat window={w21}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: "100%",
            padding: "8px 0",
          }}
        >
          <SectionTitle
            title="The KV Cache Mental Model"
            align="center"
            tone="emerald"
            style={{ marginBottom: 0 }}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 28,
              flex: 1,
              margin: "28px 0",
            }}
          >
            {PILLARS.map((pillar, idx) => {
              const active = frame >= pillarCues[idx];
              const Icon = pillar.icon;
              const t = TONE_STYLES[pillar.tone];
              return (
                <div key={pillar.num} style={slideUpStyle(frame, fps, b21.start + idx * 4, 16)}>
                  <Card
                    tone={active ? pillar.tone : "neutral"}
                    glow={active || unifiedGlow > 0.3}
                    padding={32}
                    style={{
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div style={{ opacity: active ? 1 : 0.42 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                          <div
                            style={{
                              width: 48,
                              height: 48,
                              borderRadius: 14,
                              backgroundColor: t.bg,
                              border: `1.5px solid ${t.border}`,
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            <Icon size={24} color={t.main} />
                          </div>
                          <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: t.main }}>
                            PILLAR {pillar.num}
                          </span>
                        </div>
                        <Pill tone={pillar.tone} size="md">
                          {pillar.badge}
                        </Pill>
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          marginBottom: 10,
                        }}
                      >
                        {pillar.title}
                      </div>
                      <div
                        style={{
                          fontSize: 22,
                          lineHeight: 1.45,
                          color: TOKENS.colors.textSecondary,
                        }}
                      >
                        {pillar.body}
                      </div>
                    </div>
                  </Card>
                </div>
              );
            })}
          </div>

          <div
            style={{
              textAlign: "center",
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 44,
              fontWeight: 700,
              color: TOKENS.colors.accentEmerald,
              opacity: 0.25 + unifiedGlow * 0.75,
            }}
          >
            Master the KV cache → understand the true physics of LLM inference.
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P22): Reusable Spokio Studio OutroScene (with keepAtEnd + end-screen safe zones) */}
      <OutroScene
        clip={c22}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
      />
    </Stage>
  );
};
