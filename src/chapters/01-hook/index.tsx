import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const STRAWBERRY_LETTERS = ["s", "t", "r", "a", "w", "b", "e", "r", "r", "y"];
const R_INDICES = new Set([2, 7, 8]);

const TOKEN_TILES: { label: string; tone: SemanticTone }[] = [
  { label: "LLM", tone: "cyan" },
  { label: "s", tone: "emerald" },
  { label: "\u2423read", tone: "cyan" },
  { label: "\u2423tok", tone: "emerald" },
  { label: "ens", tone: "cyan" },
];

const CONSEQUENCES: { label: string; tone: SemanticTone }[] = [
  { label: "Context window", tone: "cyan" },
  { label: "Token bill", tone: "amber" },
  { label: "Model quirks", tone: "rose" },
];

const StatStripCard: React.FC<{
  kicker: string;
  headline: string;
  footnote: string;
  tone: SemanticTone;
  progress: number;
}> = ({ kicker, headline, footnote, tone, progress }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        width: 780,
        minHeight: 118,
        opacity: progress,
        transform: `translateY(${interpolate(progress, [0, 1], [20, 0])}px) scale(${interpolate(
          progress,
          [0, 1],
          [0.96, 1]
        )})`,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        borderRadius: 20,
        padding: "16px 24px 14px",
        boxShadow: `0 0 28px ${t.glow}, 0 14px 30px rgba(0, 0, 0, 0.28)`,
        display: "flex",
        flexDirection: "column",
        gap: 6,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 15,
          fontWeight: 800,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: t.main,
        }}
      >
        <span
          style={{
            width: 9,
            height: 9,
            borderRadius: 999,
            backgroundColor: t.main,
            boxShadow: `0 0 12px ${t.main}`,
          }}
        />
        {kicker}
      </div>
      <div
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: 27,
          fontWeight: 700,
          lineHeight: 1.2,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 13,
          color: TOKENS.colors.textMuted,
          letterSpacing: "0.01em",
        }}
      >
        {footnote}
      </div>
    </div>
  );
};

/**
 * Spacious thesis beat:
 * - Frame 0 is alive (title + strawberry card centered, fadeInFrames: 0).
 * - On "price" the title/word group glides up and the anomaly strip enters.
 * - On "chunks" the thesis banner springs in; on "context" three consequence pills land.
 * - `keepAtEnd: true` keeps the final state calm under the brand-sting wipe-in.
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const beat = clipRange(firstClip, chapter.startFrame, 0, chapter.durationInFrames);
  const strawberryCue = cueFrame(firstClip, "strawberry", 78, chapter.startFrame);
  const priceCue = cueFrame(firstClip, "price", 190, chapter.startFrame);
  const upgradeCue = cueFrame(firstClip, "upgrade", 270, chapter.startFrame);
  const chunksCue = cueFrame(firstClip, "chunks", 690, chapter.startFrame);
  const contextCue = cueFrame(firstClip, "context", 930, chapter.startFrame);

  // Keep frame 0 visually established; fadeInFrames: 0 avoids any blank lead-in.
  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  // The opening title + word card sit vertically centered; on "price" they glide up.
  const compactSpring = springAt(frame, fps, priceCue - 4, {
    damping: 20,
    stiffness: 95,
    mass: 0.95,
  });
  const topGroupY = interpolate(compactSpring, [0, 1], [306, 0]);

  // Letter scan → rose r highlights → token-chunk frame.
  const scanProgress = progressBetween(frame, strawberryCue, strawberryCue + 36);
  const rGlow = progressBetween(frame, strawberryCue + 18, strawberryCue + 38);
  const chunkSeal = springAt(frame, fps, strawberryCue + 40, {
    damping: 16,
    stiffness: 170,
    mass: 0.8,
  });
  const sealedPulse = frame >= strawberryCue + 44 ? 1 + Math.sin((frame - strawberryCue) * 0.08) * 0.012 : 1;

  // Anomaly strip cards enter on their own cues.
  const priceCardP = springAt(frame, fps, priceCue, { damping: 17, stiffness: 150, mass: 0.85 });
  const upgradeCardP = springAt(frame, fps, upgradeCue, { damping: 17, stiffness: 150, mass: 0.85 });

  // Thesis banner + consequence pills.
  const bannerP = springAt(frame, fps, chunksCue, { damping: 16, stiffness: 150, mass: 0.85 });
  const contextP = springAt(frame, fps, contextCue, { damping: 17, stiffness: 155, mass: 0.85 });

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx
        name="click-subtle"
        from={strawberryCue}
        durationInFrames={24}
        volume={0.2}
      />
      <Sfx name="thud-low" from={priceCue} volume={0.22} />
      <Sfx name="data-blip" from={upgradeCue} volume={0.22} />
      <Sfx name="pop-in" from={chunksCue} volume={0.3} />
      <Sfx
        name="chime-positive"
        from={contextCue}
        durationInFrames={36}
        volume={0.24}
      />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Title + strawberry evidence card glide upward together on "price" */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateY(${topGroupY}px)`,
            }}
          >
            <div style={{ position: "absolute", top: 44, left: 0, width: "100%" }}>
              <SectionTitle
                title="LLM Tokens Explained"
                align="center"
                tone="cyan"
                style={{ marginBottom: 0 }}
              />
            </div>

            <div
              style={{
                position: "absolute",
                top: 118,
                left: 0,
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                {/* Opaque token-chunk frame wrapping the word */}
                <div
                  style={{
                    position: "absolute",
                    inset: "-14px -26px 74px -26px",
                    borderRadius: 24,
                    border: `2.5px solid ${TOKENS.colors.accent}`,
                    backgroundColor: "rgba(56, 189, 248, 0.09)",
                    boxShadow: `0 0 30px ${TOKENS.colors.accentGlow}`,
                    opacity: Math.min(1, chunkSeal),
                    transform: `scale(${interpolate(chunkSeal, [0, 1], [1.08, 1]) * sealedPulse})`,
                    transformOrigin: "center center",
                    zIndex: 2,
                    pointerEvents: "none",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -17,
                      left: 18,
                      padding: "4px 12px",
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.background,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: TOKENS.colors.accent,
                    }}
                  >
                    1 token chunk · illustrative
                  </div>
                </div>

                {/* Individual letters with baseline ticks + indices */}
                <div
                  style={{
                    position: "relative",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 46,
                    zIndex: 1,
                  }}
                >
                  {STRAWBERRY_LETTERS.map((letter, index) => {
                    const isR = R_INDICES.has(index);
                    return (
                      <div
                        key={`${letter}-${index}`}
                        style={{
                          position: "relative",
                          width: 66,
                          height: 122,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 112,
                          fontWeight: 800,
                          lineHeight: 1,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {letter}

                        {isR ? (
                          <>
                            <span
                              style={{
                                position: "absolute",
                                inset: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: TOKENS.colors.accentRose,
                                textShadow: `0 0 26px ${TOKENS.colors.accentRoseGlow}`,
                                opacity: rGlow,
                              }}
                            >
                              {letter}
                            </span>
                            <span
                              style={{
                                position: "absolute",
                                width: 88,
                                height: 88,
                                borderRadius: 999,
                                border: `2.5px solid ${TOKENS.colors.accentRose}`,
                                boxShadow: `0 0 18px ${TOKENS.colors.accentRoseGlow}`,
                                opacity: rGlow * 0.85,
                                transform: `scale(${interpolate(rGlow, [0, 1], [0.55, 1])})`,
                              }}
                            />
                          </>
                        ) : null}

                        {/* Baseline tick + letter index */}
                        <span
                          style={{
                            position: "absolute",
                            bottom: -16,
                            left: "50%",
                            width: 2,
                            height: 8,
                            marginLeft: -1,
                            backgroundColor: "rgba(255, 255, 255, 0.22)",
                          }}
                        />
                        <span
                          style={{
                            position: "absolute",
                            bottom: -38,
                            left: 0,
                            width: "100%",
                            textAlign: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 14,
                            fontWeight: 600,
                            color:
                              isR && rGlow > 0.01
                                ? TOKENS.colors.accentRose
                                : TOKENS.colors.textMuted,
                            opacity: isR ? 0.55 + rGlow * 0.45 : 1,
                          }}
                        >
                          {index + 1}
                        </span>
                      </div>
                    );
                  })}

                  {/* Scanning underline that sweeps the letters on "strawberry" */}
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      bottom: -24,
                      height: 3,
                      width: `${scanProgress * 100}%`,
                      borderRadius: 999,
                      background: `linear-gradient(90deg, ${TOKENS.colors.accentRose}, ${TOKENS.colors.accent})`,
                      opacity: scanProgress > 0 ? 0.85 : 0,
                    }}
                  />
                </div>

                {/* Chunk caption */}
                <div
                  style={{
                    height: 40,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 38,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    opacity: Math.min(1, chunkSeal),
                    transform: `translateY(${interpolate(chunkSeal, [0, 1], [10, 0])}px)`,
                    whiteSpace: "nowrap",
                    zIndex: 3,
                  }}
                >
                  one chunk → letters hidden
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 700,
                      color: TOKENS.colors.accentRose,
                      opacity: rGlow,
                    }}
                  >
                    3 r&apos;s inside
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Anomaly strip: language-cost card + tokenizer-upgrade card */}
          <div
            style={{
              position: "absolute",
              top: 344,
              left: 0,
              width: "100%",
              display: "flex",
              justifyContent: "center",
              gap: 26,
            }}
          >
            <StatStripCard
              kicker="Multilingual tax"
              headline="Other language · same sentence → up to 15× tokens"
              footnote="Petrov et al. 2023 (NeurIPS) · 17 tokenizers · FLORES-200"
              tone="amber"
              progress={priceCardP}
            />
            <StatStripCard
              kicker="Tokenizer shift"
              headline="Claude 4.7+ tokenizer · ≈ +30% tokens"
              footnote="Anthropic token-counting docs · Dec 2026"
              tone="rose"
              progress={upgradeCardP}
            />
          </div>

          {/* Hero thesis banner on "chunks" */}
          {bannerP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 480,
                left: 0,
                width: "100%",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                opacity: bannerP,
                transform: `translateY(${interpolate(bannerP, [0, 1], [28, 0])}px) scale(${interpolate(
                  bannerP,
                  [0, 1],
                  [0.95, 1]
                )})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  gap: 22,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 84,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    letterSpacing: "-0.03em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  LLMs read
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 94,
                    fontWeight: 800,
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.accent,
                    textShadow: `0 0 38px ${TOKENS.colors.accentGlow}`,
                  }}
                >
                  TOKENS
                </span>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                {TOKEN_TILES.map((tile, index) => {
                  const t = TONE_STYLES[tile.tone];
                  const tileP = springAt(frame, fps, chunksCue + 8 + index * 4, {
                    damping: 16,
                    stiffness: 170,
                    mass: 0.75,
                  });
                  return (
                    <span
                      key={`${tile.label}-${index}`}
                      style={{
                        padding: "10px 18px",
                        borderRadius: 13,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        color: t.main,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 27,
                        fontWeight: 800,
                        lineHeight: 1.1,
                        opacity: tileP,
                        transform: `translateY(${interpolate(tileP, [0, 1], [10, 0])}px)`,
                      }}
                    >
                      {tile.label}
                    </span>
                  );
                })}
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 40,
                  fontWeight: 700,
                  lineHeight: 1.1,
                  color: TOKENS.colors.accentWarm,
                }}
              >
                subword chunks, not letters or words
              </div>
            </div>
          ) : null}

          {/* Consequence pills on "context" */}
          {contextP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 744,
                left: 0,
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 22,
              }}
            >
              {CONSEQUENCES.map((item, index) => {
                const t = TONE_STYLES[item.tone];
                const itemP = springAt(frame, fps, contextCue + index * 7, {
                  damping: 16,
                  stiffness: 170,
                  mass: 0.75,
                });
                return (
                  <div
                    key={item.label}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "14px 26px",
                      borderRadius: 999,
                      backgroundColor: t.bg,
                      border: `1.5px solid ${t.border}`,
                      boxShadow: `0 0 22px ${t.glow}`,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 25,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                      opacity: itemP,
                      transform: `translateY(${interpolate(itemP, [0, 1], [18, 0])}px)`,
                    }}
                  >
                    <span
                      style={{
                        width: 11,
                        height: 11,
                        borderRadius: 999,
                        backgroundColor: t.main,
                        boxShadow: `0 0 12px ${t.main}`,
                      }}
                    />
                    {item.label}
                  </div>
                );
              })}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
