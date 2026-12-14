import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import { clipRange, cueFrame, sceneWindow, springAt } from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

type StackTier = {
  num: string;
  title: string;
  detail: string;
  badge: string;
  tone: SemanticTone;
};

const TIERS: StackTier[] = [
  {
    num: "01",
    title: "Forward Corruption Jump",
    detail: "Mix signal & Gaussian noise in one closed-form step",
    badge: "x_t = √ᾱ·x₀ + √(1−ᾱ)·ε",
    tone: "cyan",
  },
  {
    num: "02",
    title: "Predict the Noise",
    detail: "Simple squared-error loss points uphill on the data landscape",
    badge: "MSE(ε, ε_θ)",
    tone: "cyan",
  },
  {
    num: "03",
    title: "Latent Space Compression",
    detail: "Autoencoder shrinks pixel grids into compact semantic tensors",
    badge: "48× Smaller (64×64×4)",
    tone: "emerald",
  },
  {
    num: "04",
    title: "Cross-Attention & CFG",
    detail: "Language vectors steer patches; guidance amplifies prompt direction",
    badge: "ε̃ = ε_∅ + w(ε_y − ε_∅)",
    tone: "amber",
  },
  {
    num: "05",
    title: "DiT + Straight Flow Matching",
    detail: "Scalable Transformers follow straight velocity lines in ~20 steps",
    badge: "FID 2.27 · ~20 Steps",
    tone: "emerald",
  },
];

export const RecapAndOutroChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const recapClip = clips[0]; // P17
  const outroClip = clips[1]; // P18

  const b1 = clipRange(recapClip, chapter.startFrame, 0, 909);

  // Whisper-synced cues for P17 (5-layer mental model)
  const c1 = cueFrame(recapClip, "corruption", 244, chapter.startFrame);
  const c2 = cueFrame(recapClip, "uphill", 413, chapter.startFrame);
  const c3 = cueFrame(recapClip, "workspace", 515, chapter.startFrame);
  const c4 = cueFrame(recapClip, "steer", 659, chapter.startFrame);
  const c5 = cueFrame(recapClip, "Finally", 718, chapter.startFrame);
  const passesCue = cueFrame(recapClip, "passes", 869, chapter.startFrame);

  const tierCues = [c1, c2, c3, c4, c5];
  const sTiers = tierCues.map((cue) => springAt(frame, fps, cue));
  const sDone = springAt(frame, fps, passesCue);

  // Smooth upward glide as tiers accumulate so title + active tiers never feel lopsided or jump
  const stackLift =
    interpolate(sTiers[0], [0, 1], [190, 140]) -
    interpolate(sTiers[2], [0, 1], [0, 68]) -
    interpolate(sTiers[4], [0, 1], [0, 56]);

  const recapWin = sceneWindow(frame, b1.start, b1.end, {
    fadeInFrames: 10,
    fadeOutFrames: 10,
    keepAtEnd: false,
  });

  return (
    <Stage chapterIndex="08" chapterTitle="The Complete Mental Model" tone="emerald">
      {/* Beat 1 (Recap) SFX */}
      <Sfx name="pop-in" from={c1} volume={0.25} />
      <Sfx name="pop-in" from={c2} volume={0.25} />
      <Sfx name="pop-in" from={c3} volume={0.26} />
      <Sfx name="pop-in" from={c4} volume={0.26} />
      <Sfx name="success-ding" from={c5} durationInFrames={32} volume={0.28} />

      {/* BEAT 1 (P17): Five-Layer Diffusion Stack Recap */}
      <SceneBeat window={recapWin}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "flex-start",
            width: "100%",
            height: "100%",
            transform: `translateY(${stackLift}px)`,
          }}
        >
          <SectionTitle
            eyebrow="MENTAL MODEL RECAP"
            title="The 5-Layer Modern Diffusion Stack"
            tone="emerald"
            style={{ marginBottom: 28 }}
          />

          {/* Fixed-slot vertical stack (no justifyContent: center jumping) */}
          <div
            style={{
              width: 1460,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {TIERS.map((tier, idx) => {
              const p = sTiers[idx];
              const t = TONE_STYLES[tier.tone];
              return (
                <div key={tier.num} style={{ height: 108 }}>
                  {p > 0.01 ? (
                    <div
                      style={{
                        height: 108,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px)`,
                        borderRadius: 20,
                        padding: "0 30px",
                        backgroundColor: sDone > 0.2 ? t.bg : TOKENS.colors.surface,
                        border: `2px solid ${sDone > 0.2 ? t.main : t.border}`,
                        boxShadow:
                          sDone > 0.2
                            ? `0 0 28px ${t.glow}, 0 12px 26px rgba(0,0,0,0.3)`
                            : "0 12px 28px rgba(0,0,0,0.28)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 24,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                        <div
                          style={{
                            width: 54,
                            height: 54,
                            borderRadius: 14,
                            backgroundColor: t.bg,
                            border: `2px solid ${t.main}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 22,
                            fontWeight: 800,
                            color: t.main,
                            flexShrink: 0,
                          }}
                        >
                          {tier.num}
                        </div>
                        <div>
                          <div
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 28,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                            }}
                          >
                            {tier.title}
                          </div>
                          <div
                            style={{
                              fontSize: 19,
                              color: TOKENS.colors.textSecondary,
                              marginTop: 2,
                            }}
                          >
                            {tier.detail}
                          </div>
                        </div>
                      </div>

                      <Pill tone={tier.tone} size="md">
                        {tier.badge}
                      </Pill>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 2 (P18): Dedicated CTA-Only Spokio Studio Outro */}
      <OutroScene
        clip={outroClip}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
      />
    </Stage>
  );
};
