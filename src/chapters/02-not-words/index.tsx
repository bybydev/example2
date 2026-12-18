import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type ExampleToken = {
  text: string;
  id: string;
  tone: SemanticTone;
  width: number;
  leadingSpace?: boolean;
  spaceOnly?: boolean;
};

const EXAMPLE_TOKENS: ExampleToken[] = [
  { text: "red", id: "#3721", tone: "cyan", width: 142 },
  { text: "Red", id: "#9124", tone: "amber", width: 182, leadingSpace: true },
  { text: "", id: "#220", tone: "emerald", width: 118, spaceOnly: true },
  { text: "red", id: "#3721", tone: "cyan", width: 142 },
  { text: "!", id: "#99", tone: "rose", width: 110 },
];

const LEGEND: { label: string; tone: SemanticTone }[] = [
  { label: "1 char", tone: "emerald" },
  { label: "subword", tone: "cyan" },
  { label: "whole word", tone: "cyan" },
  { label: "punctuation", tone: "rose" },
];

const VECTOR_VALUES: string[][] = [
  ["0.12", "-0.84", "0.31", "0.67", "-0.22", "0.49"],
  ["0.75", "0.08", "-0.56", "0.19", "0.93", "-0.41"],
];

const NEXT_TOKEN_BARS: { label: string; pct: number; tone: SemanticTone }[] = [
  { label: "\u2423next", pct: 64, tone: "cyan" },
  { label: "\u2423token", pct: 22, tone: "emerald" },
  { label: "\u2423step", pct: 9, tone: "amber" },
];

const SpaceGlyph: React.FC<{ tone: SemanticTone; size?: number }> = ({ tone, size = 18 }) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        display: "inline-block",
        width: size,
        height: size,
        border: `2.5px solid ${t.main}`,
        borderRadius: 4,
        boxSizing: "border-box",
        flexShrink: 0,
      }}
    />
  );
};

/**
 * Spacious titled beat:
 * - Frame 0 alive: centered title + raw sentence `red Red  red!` with a soft scanning caret.
 * - On "character" the title/row glide up and the sentence splits into token tiles.
 * - On "punctuation" the `!` tile pulses and spaces/case callout appears.
 * - On "integer" tiles flip to illustrative IDs and one ID drops into a 2x6 vector grid.
 * - On "predicts" the pipeline glides left and the next-token probability panel enters.
 */
export const NotWordsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firstClip = clips[0];
  const beat = clipRange(firstClip, chapter.startFrame, 0, chapter.durationInFrames);
  const characterCue = cueFrame(firstClip, "character", 120, chapter.startFrame);
  const punctuationCue = cueFrame(firstClip, "punctuation", 235, chapter.startFrame);
  const spaceCue = cueFrame(firstClip, "space", 382, chapter.startFrame, 0);
  const integerCue = cueFrame(firstClip, "integer", 390, chapter.startFrame);
  const predictsCue = cueFrame(firstClip, "predicts", 630, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  // Centered title + row glide up when the sentence splits on "character".
  const splitSpring = springAt(frame, fps, characterCue - 2, {
    damping: 20,
    stiffness: 110,
    mass: 0.9,
  });
  const splitShiftY = interpolate(splitSpring, [0, 1], [283, 0]);
  const rawOpacity = interpolate(Math.min(1, splitSpring), [0, 0.3], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Pipeline glides left on "predicts" to make room for the next-token panel.
  const predictSpring = springAt(frame, fps, predictsCue - 2, {
    damping: 20,
    stiffness: 105,
    mass: 0.95,
  });
  const predictShiftX = interpolate(predictSpring, [0, 1], [330, 0]);

  const punctuationP = springAt(frame, fps, punctuationCue, {
    damping: 17,
    stiffness: 155,
    mass: 0.85,
  });
  const punctuationPulse = progressBetween(frame, punctuationCue, punctuationCue + 26);
  const spacePulse = progressBetween(frame, spaceCue, spaceCue + 26);

  const integerSpring = springAt(frame, fps, integerCue, {
    damping: 17,
    stiffness: 150,
    mass: 0.85,
  });
  const arrowProgress = progressBetween(frame, integerCue + 8, integerCue + 30);
  const gridSpring = springAt(frame, fps, integerCue + 16, {
    damping: 17,
    stiffness: 145,
    mass: 0.9,
  });

  const barProgress = progressBetween(frame, predictsCue + 8, predictsCue + 42);
  const loopProgress = progressBetween(frame, predictsCue + 20, predictsCue + 58);

  const caretSweep = (frame % 110) / 110;

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={characterCue} volume={0.26} />
      <Sfx
        name="pop-in"
        from={punctuationCue}
        durationInFrames={20}
        volume={0.24}
      />
      <Sfx name="pop-in" from={spaceCue} durationInFrames={20} volume={0.2} />
      <Sfx name="data-blip" from={integerCue} volume={0.26} />
      <Sfx
        name="chime-positive"
        from={predictsCue}
        durationInFrames={36}
        volume={0.24}
      />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Title: starts centered above the sentence and glides to the top on "character" */}
          <div
            style={{
              position: "absolute",
              top: 84,
              left: 0,
              width: "100%",
              transform: `translateY(${splitShiftY}px)`,
            }}
          >
            <SectionTitle
              title="Text in, tokens out"
              align="center"
              tone="cyan"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Pipeline region (full-width centered before "predicts", then compact left) */}
          <div
            style={{
              position: "absolute",
              top: 210,
              left: 60,
              width: 980,
              height: 620,
              transform: `translateY(${splitShiftY}px) translateX(${predictShiftX}px)`,
            }}
          >
            {/* Raw sentence + token tiles share the same row */}
            <div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: 112,
              }}
            >
              {/* Raw sentence at frame 0 */}
              {rawOpacity > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: rawOpacity,
                  }}
                >
                  <div
                    style={{
                      position: "relative",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 84,
                      fontWeight: 800,
                      letterSpacing: "-0.03em",
                      color: TOKENS.colors.textPrimary,
                      whiteSpace: "pre",
                    }}
                  >
                    red Red  red!
                    <div
                      style={{
                        position: "absolute",
                        left: `${6 + caretSweep * 78}%`,
                        bottom: -16,
                        width: 54,
                        height: 5,
                        borderRadius: 999,
                        background: `linear-gradient(90deg, transparent, ${TOKENS.colors.accent}, transparent)`,
                        boxShadow: `0 0 16px ${TOKENS.colors.accentGlow}`,
                        opacity: 0.7,
                      }}
                    />
                  </div>
                </div>
              ) : null}

              {/* Split token tiles */}
              {splitSpring > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 14,
                  }}
                >
                  {EXAMPLE_TOKENS.map((token, index) => {
                    const t = TONE_STYLES[token.tone];
                    const tileP = springAt(frame, fps, characterCue + index * 3, {
                      damping: 16,
                      stiffness: 170,
                      mass: 0.75,
                    });
                    const flipP = Math.min(
                      1,
                      springAt(frame, fps, integerCue + index * 4, {
                        damping: 15,
                        stiffness: 175,
                        mass: 0.7,
                      })
                    );
                    const isPunctuationTile = index === 4;
                    const isSpaceCaseTile = index === 1;
                    const punctuationPulseSin =
                      punctuationPulse > 0 && punctuationPulse < 1
                        ? Math.sin(punctuationPulse * Math.PI)
                        : 0;
                    const spacePulseSin =
                      spacePulse > 0 && spacePulse < 1 ? Math.sin(spacePulse * Math.PI) : 0;
                    const pulseScale =
                      (isPunctuationTile ? 1 + punctuationPulseSin * 0.09 : 1) *
                      (isSpaceCaseTile ? 1 + spacePulseSin * 0.08 : 1);
                    const punctuationGlow = isPunctuationTile
                      ? punctuationP * 0.5 + punctuationPulseSin * 0.5
                      : 0;

                    return (
                      <div
                        key={`${token.id}-${index}`}
                        style={{
                          position: "relative",
                          width: token.width,
                          height: 104,
                          borderRadius: 18,
                          backgroundColor: t.bg,
                          border: `2px solid ${token.tone === "cyan" ? t.border : t.main}`,
                          boxShadow:
                            isPunctuationTile
                              ? `0 0 ${18 + punctuationGlow * 34}px ${t.glow}`
                              : isSpaceCaseTile && punctuationP > 0.01
                                ? `0 0 ${18 + punctuationP * 20 + spacePulseSin * 30}px ${t.glow}`
                                : `0 12px 24px rgba(0, 0, 0, 0.24)`,
                          opacity: tileP,
                          transform: `translateY(${interpolate(tileP, [0, 1], [16, 0])}px) scale(${
                            interpolate(tileP, [0, 1], [0.9, 1]) * pulseScale
                          })`,
                        }}
                      >
                        {/* Front face: text token */}
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 40,
                            fontWeight: 800,
                            letterSpacing: "-0.02em",
                            color: t.main,
                            opacity: 1 - flipP,
                            transform: `scaleY(${1 - 0.35 * flipP})`,
                          }}
                        >
                          {token.leadingSpace ? <SpaceGlyph tone={token.tone} size={18} /> : null}
                          {token.spaceOnly ? <SpaceGlyph tone={token.tone} size={24} /> : null}
                          {token.text ? <span>{token.text}</span> : null}
                        </div>

                        {/* Back face: integer ID */}
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 2,
                            opacity: flipP,
                            transform: `scaleY(${0.7 + 0.3 * flipP})`,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 12,
                              fontWeight: 800,
                              letterSpacing: "0.12em",
                              color: TOKENS.colors.textMuted,
                            }}
                          >
                            ID
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 30,
                              fontWeight: 800,
                              letterSpacing: "-0.02em",
                              color: t.main,
                            }}
                          >
                            {token.id}
                          </span>
                        </div>

                        {/* Highlight ring for the leading-space tile on "punctuation" */}
                        {isSpaceCaseTile && punctuationP > 0.01 ? (
                          <div
                            style={{
                              position: "absolute",
                              inset: -7,
                              borderRadius: 24,
                              border: `2px solid ${t.main}`,
                              opacity: punctuationP * 0.8,
                              pointerEvents: "none",
                            }}
                          />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Legend + note appears with the split */}
            {splitSpring > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 124,
                  left: 0,
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 6,
                  opacity: Math.min(1, splitSpring),
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 22,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  {LEGEND.map((item) => (
                    <span
                      key={item.label}
                      style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                    >
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: 999,
                          backgroundColor: TONE_STYLES[item.tone].main,
                        }}
                      />
                      {item.label}
                    </span>
                  ))}
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    color: TOKENS.colors.textMuted,
                    letterSpacing: "0.03em",
                  }}
                >
                  example split · illustrative · box glyph = space
                </div>
              </div>
            ) : null}

            {/* Handwritten callout on "punctuation" */}
            {punctuationP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  top: 182,
                  left: 0,
                  width: "100%",
                  display: "flex",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  color: TOKENS.colors.accentWarm,
                  opacity: punctuationP,
                  transform: `translateY(${interpolate(punctuationP, [0, 1], [10, 0])}px)`,
                }}
              >
                spaces &amp; case change the split
              </div>
            ) : null}

            {/* ID → embedding vector lookup on "integer" */}
            {integerSpring > 0.01 ? (
              <>
                <div
                  style={{
                    position: "absolute",
                    top: 230,
                    left: 0,
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    opacity: Math.min(1, integerSpring),
                    transform: `translateY(${interpolate(integerSpring, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "8px 18px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 23,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    #3721
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.textMuted,
                        letterSpacing: "0.04em",
                      }}
                    >
                      integer ID · illustrative
                    </span>
                  </div>
                </div>

                <svg
                  width={120}
                  height={64}
                  viewBox="0 0 120 64"
                  style={{ position: "absolute", top: 274, left: 430, overflow: "visible" }}
                >
                  <SvgLink
                    x1={60}
                    y1={2}
                    x2={60}
                    y2={60}
                    progress={arrowProgress}
                    tone="cyan"
                    strokeWidth={3}
                    arrow
                  />
                </svg>

                <div
                  style={{
                    position: "absolute",
                    top: 334,
                    left: 0,
                    width: "100%",
                    display: "flex",
                    justifyContent: "center",
                    opacity: Math.min(1, gridSpring),
                    transform: `scale(${interpolate(gridSpring, [0, 1], [0.94, 1])})`,
                    transformOrigin: "center center",
                  }}
                >
                  <div
                    style={{
                      padding: 16,
                      borderRadius: 22,
                      backgroundColor: TOKENS.colors.surface,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      boxShadow: `0 0 34px ${TOKENS.colors.accentGlow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                      display: "grid",
                      gridTemplateColumns: "repeat(6, 82px)",
                      gridTemplateRows: "repeat(2, 70px)",
                      gap: 10,
                    }}
                  >
                    {VECTOR_VALUES.flatMap((row, rowIndex) =>
                      row.map((value, colIndex) => {
                        const cellTone: SemanticTone =
                          (rowIndex + colIndex) % 2 === 0 ? "cyan" : "emerald";
                        const ct = TONE_STYLES[cellTone];
                        const cellP = springAt(
                          frame,
                          fps,
                          integerCue + 22 + (rowIndex * 6 + colIndex) * 1.5,
                          { damping: 16, stiffness: 175, mass: 0.7 }
                        );
                        return (
                          <div
                            key={`${rowIndex}-${colIndex}`}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              borderRadius: 12,
                              backgroundColor: ct.bg,
                              border: `1.5px solid ${ct.border}`,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 18,
                              fontWeight: 700,
                              color: ct.main,
                              opacity: cellP,
                              transform: `translateY(${interpolate(cellP, [0, 1], [8, 0])}px)`,
                            }}
                          >
                            {value}
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div
                  style={{
                    position: "absolute",
                    top: 536,
                    left: 0,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 4,
                    opacity: Math.min(1, gridSpring),
                  }}
                >
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    vector: numbers the model computes with
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    illustrative values · 2 × 6 embedding excerpt
                  </div>
                </div>
              </>
            ) : null}
          </div>

          {/* Next-token prediction panel on "predicts" */}
          {predictSpring > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 210,
                left: 1120,
                width: 580,
                height: 560,
              }}
            >
              <Card
                tone="cyan"
                glow
                padding={28}
                style={{
                  width: "100%",
                  height: "100%",
                  boxSizing: "border-box",
                  opacity: Math.min(1, predictSpring),
                  transform: `translateX(${interpolate(predictSpring, [0, 1], [44, 0])}px) scale(${interpolate(
                    predictSpring,
                    [0, 1],
                    [0.96, 1]
                  )})`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <Pill tone="cyan" size="sm">
                    NEXT TOKEN
                  </Pill>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 13,
                      color: TOKENS.colors.textMuted,
                      letterSpacing: "0.04em",
                    }}
                  >
                    example probabilities
                  </span>
                </div>

                <div
                  style={{
                    marginTop: 14,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Predict the next token
                </div>

                <div
                  style={{
                    marginTop: 22,
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  {NEXT_TOKEN_BARS.map((bar) => {
                    const bt = TONE_STYLES[bar.tone];
                    return (
                      <div key={bar.label}>
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "baseline",
                            marginBottom: 8,
                          }}
                        >
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 10,
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 24,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                            }}
                          >
                            {bar.label === "\u2423next" ||
                            bar.label === "\u2423token" ||
                            bar.label === "\u2423step" ? (
                              <SpaceGlyph tone={bar.tone} size={15} />
                            ) : null}
                            {bar.label.replace("\u2423", "")}
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 24,
                              fontWeight: 800,
                              color: bt.main,
                            }}
                          >
                            {Math.round(bar.pct * barProgress)}%
                          </span>
                        </div>
                        <div
                          style={{
                            height: 22,
                            borderRadius: 999,
                            backgroundColor: "rgba(255, 255, 255, 0.07)",
                            border: `1px solid ${TOKENS.colors.border}`,
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${bar.pct * barProgress}%`,
                              height: "100%",
                              borderRadius: 999,
                              background: `linear-gradient(90deg, ${bt.main}, ${bt.main})`,
                              boxShadow: `0 0 18px ${bt.glow}`,
                            }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div style={{ marginTop: 18, display: "flex", justifyContent: "center" }}>
                  <svg width={500} height={92} viewBox="0 0 500 92" style={{ overflow: "visible" }}>
                    <SvgPathDraw
                      d="M 52 70 C 108 14, 392 14, 448 70"
                      progress={loopProgress}
                      tone="cyan"
                      strokeWidth={4}
                    />
                    {loopProgress > 0.85 ? (
                      <polygon
                        points="452,74 430,66 440,52"
                        fill={TOKENS.colors.accent}
                        opacity={(loopProgress - 0.85) / 0.15}
                      />
                    ) : null}
                    <text
                      x={250}
                      y={88}
                      textAnchor="middle"
                      fill={TOKENS.colors.textSecondary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={700}
                    >
                      append token · feed it back
                    </text>
                  </svg>
                </div>

                <div
                  style={{
                    marginTop: 2,
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    letterSpacing: "0.01em",
                  }}
                >
                  predict → append → repeat
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
