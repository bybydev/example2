import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { cueFrame, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const MONO = TOKENS.fonts.mono;
const DISPLAY = TOKENS.fonts.display;
const HAND = TOKENS.fonts.handwritten;

const STACK_TOP = 212;
const ROW_HEIGHT = 96;
const ROW_GAP = 14;
const rowTop = (index: number) => STACK_TOP + index * (ROW_HEIGHT + ROW_GAP);

const MiniTileStrip: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    {[
      { text: "en", tone: "cyan" as SemanticTone },
      { text: "cod", tone: "cyan" as SemanticTone },
      { text: "ing", tone: "emerald" as SemanticTone },
    ].map((tile) => {
      const t = TONE_STYLES[tile.tone];
      return (
        <span
          key={tile.text}
          style={{
            padding: "8px 13px",
            borderRadius: 11,
            backgroundColor: t.bg,
            border: `1.5px solid ${t.border}`,
            fontFamily: MONO,
            fontSize: 20,
            fontWeight: 800,
            color: t.main,
            whiteSpace: "nowrap",
          }}
        >
          {tile.text}
        </span>
      );
    })}
  </div>
);

const IdVectorGlyph: React.FC = () => (
  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
    <span
      style={{
        padding: "7px 12px",
        borderRadius: 10,
        backgroundColor: TONE_STYLES.cyan.bg,
        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
        fontFamily: MONO,
        fontSize: 19,
        fontWeight: 800,
        color: TOKENS.colors.accent,
        whiteSpace: "nowrap",
      }}
    >
      #4281
    </span>
    <span style={{ fontFamily: MONO, fontSize: 20, color: TOKENS.colors.textMuted }}>→</span>
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(4, 14px)",
        gap: 4,
      }}
    >
      {[1, 0.45, 0.8, 0.25, 0.65, 0.9, 0.35, 0.75].map((v, index) => (
        <span
          key={index}
          style={{
            width: 14,
            height: 14,
            borderRadius: 4,
            backgroundColor:
              index % 2 === 0
                ? `rgba(52, 211, 153, ${0.35 + v * 0.6})`
                : `rgba(56, 189, 248, ${0.3 + v * 0.55})`,
            border: `1px solid ${index % 2 === 0 ? TONE_STYLES.emerald.border : TONE_STYLES.cyan.border}`,
          }}
        />
      ))}
    </div>
  </div>
);

const WindowGlyph: React.FC = () => (
  <div style={{ width: 236, display: "flex", alignItems: "center", gap: 3 }}>
    {[
      { pct: 42, tone: "cyan" as SemanticTone },
      { pct: 26, tone: "amber" as SemanticTone },
      { pct: 20, tone: "emerald" as SemanticTone },
      { pct: 12, tone: "neutral" as SemanticTone },
    ].map((seg, index) => {
      const t = TONE_STYLES[seg.tone];
      return (
        <span
          key={index}
          style={{
            width: `${seg.pct}%`,
            height: 24,
            borderRadius: 7,
            backgroundColor: seg.tone === "neutral" ? "rgba(255,255,255,0.07)" : t.bg,
            border: `1.5px solid ${seg.tone === "neutral" ? TOKENS.colors.border : t.border}`,
          }}
        />
      );
    })}
  </div>
);

const rowShell = (glow = false): React.CSSProperties => ({
  position: "absolute",
  left: 0,
  width: 1560,
  height: ROW_HEIGHT,
  display: "flex",
  alignItems: "center",
  gap: 20,
  padding: "0 26px",
  boxSizing: "border-box",
  borderRadius: 24,
  backgroundColor: glow ? TONE_STYLES.emerald.bg : TOKENS.colors.surface,
  border: glow
    ? `2px solid ${TOKENS.colors.accentEmerald}`
    : `1.5px solid ${TOKENS.colors.border}`,
  boxShadow: glow
    ? `0 0 38px ${TONE_STYLES.emerald.glow}, 0 18px 38px rgba(0, 0, 0, 0.32)`
    : "0 16px 34px rgba(0, 0, 0, 0.28)",
});

const rowText: React.CSSProperties = {
  fontFamily: DISPLAY,
  fontSize: 30,
  fontWeight: 700,
  letterSpacing: "-0.01em",
  color: TOKENS.colors.textPrimary,
  whiteSpace: "nowrap",
};

/**
 * Chapter 05 — Spacious recap beat (paragraph 7).
 * Frame 0 alive: centered title + underline scaffold + five reserved empty row slots.
 * Rows spring in on their spoken cues; Row 4 chips stagger on letter / digit / multilingual.
 */
export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip = clips[0];

  const recapCue = cueFrame(clip, "recap", 26, chapter.startFrame);
  const chunksCue = cueFrame(clip, "chunks", 85, chapter.startFrame);
  const integerCue = cueFrame(clip, "integer", 206, chapter.startFrame);
  const windowCue = cueFrame(clip, "window", 341, chapter.startFrame);
  const quirksCue = cueFrame(clip, "quirks", 401, chapter.startFrame);
  const countCue = cueFrame(clip, "count", 614, chapter.startFrame, 0);

  const letterCue = cueFrame(clip, "letter", 419, chapter.startFrame);
  const digitCue = cueFrame(clip, "digit", 442, chapter.startFrame);
  const multilingualCue = cueFrame(clip, "multilingual", 476, chapter.startFrame);

  const sp = (
    start: number,
    config?: { damping?: number; stiffness?: number; mass?: number }
  ) => Math.max(0, Math.min(1, springAt(frame, fps, start, config)));
  const pop = (start: number) => sp(start, { damping: 17, stiffness: 158, mass: 0.84 });

  const windowState = sceneWindow(frame, 0, chapter.durationInFrames, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const underlineP = progressBetween(frame, recapCue, recapCue + 44);
  const row1P = pop(chunksCue);
  const row2P = pop(integerCue);
  const row3P = pop(windowCue);
  const row4P = pop(quirksCue);
  const row5P = pop(countCue);
  const chip1P = pop(letterCue);
  const chip2P = pop(digitCue);
  const chip3P = pop(multilingualCue);
  const row5Glow = 0.82 + 0.18 * Math.sin(Math.max(0, frame - countCue) * 0.065);

  const rowReveal = (p: number): React.CSSProperties => ({
    opacity: p,
    transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px) scale(${interpolate(
      p,
      [0, 1],
      [0.97, 1]
    )})`,
    transformOrigin: "center center",
  });

  const quirkChips: { label: string; tone: SemanticTone; p: number }[] = [
    { label: "Letter counting", tone: "rose", p: chip1P },
    { label: "digit arithmetic", tone: "amber", p: chip2P },
    { label: "multilingual tax", tone: "rose", p: chip3P },
  ];

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="click-subtle" from={recapCue} durationInFrames={24} volume={0.2} />
      <Sfx name="pop-in" from={chunksCue} volume={0.24} />
      <Sfx name="data-blip" from={integerCue} volume={0.22} />
      <Sfx name="slide" from={windowCue} volume={0.2} />
      <Sfx name="click-subtle" from={quirksCue} durationInFrames={24} volume={0.2} />
      <Sfx name="chime-positive" from={countCue} durationInFrames={32} volume={0.26} />

      <SceneBeat window={windowState}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          {/* Title tightly coupled above the reserved recap stack */}
          <div
            style={{
              position: "absolute",
              top: 64,
              left: 0,
              width: 1760,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <div style={{ position: "relative" }}>
              <SectionTitle
                eyebrow="LLM Tokens Explained"
                title="The token mental model"
                tone="cyan"
                align="center"
                style={{ marginBottom: 0 }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: -16,
                  width: 460,
                  height: 4,
                  marginLeft: -230,
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${underlineP * 100}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: `linear-gradient(90deg, ${TOKENS.colors.accent}, ${TOKENS.colors.accentEmerald})`,
                    boxShadow: `0 0 14px ${TOKENS.colors.accentGlow}`,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Reserved row scaffolds (load-bearing height so nothing jumps) */}
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              style={{
                position: "absolute",
                top: rowTop(index),
                left: 100,
                width: 1560,
                height: ROW_HEIGHT,
                borderRadius: 24,
                border: "1.5px dashed rgba(255, 255, 255, 0.1)",
                backgroundColor: "rgba(255, 255, 255, 0.012)",
                boxSizing: "border-box",
              }}
            />
          ))}

          {/* Row 01 — subword chunks + BPE */}
          {row1P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: rowTop(0),
                left: 100,
                width: 1560,
                height: ROW_HEIGHT,
                zIndex: 2,
                ...rowReveal(row1P),
              }}
            >
              <div style={rowShell()}>
                <Pill tone="cyan" size="md" style={{ minWidth: 58, justifyContent: "center" }}>
                  01
                </Pill>
                <span style={{ ...rowText, flex: 1 }}>
                  Tokens are subword chunks built with byte pair encoding
                </span>
                <MiniTileStrip />
              </div>
            </div>
          ) : null}

          {/* Row 02 — token -> integer ID -> embedding vector */}
          {row2P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: rowTop(1),
                left: 100,
                width: 1560,
                height: ROW_HEIGHT,
                zIndex: 2,
                ...rowReveal(row2P),
              }}
            >
              <div style={rowShell()}>
                <Pill tone="cyan" size="md" style={{ minWidth: 58, justifyContent: "center" }}>
                  02
                </Pill>
                <span style={{ ...rowText, flex: 1 }}>Token → integer ID → embedding vector</span>
                <IdVectorGlyph />
              </div>
            </div>
          ) : null}

          {/* Row 03 — context window */}
          {row3P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: rowTop(2),
                left: 100,
                width: 1560,
                height: ROW_HEIGHT,
                zIndex: 2,
                ...rowReveal(row3P),
              }}
            >
              <div style={rowShell()}>
                <Pill tone="amber" size="md" style={{ minWidth: 58, justifyContent: "center" }}>
                  03
                </Pill>
                <span style={{ ...rowText, flex: 1 }}>Tokens set the context window</span>
                <WindowGlyph />
              </div>
            </div>
          ) : null}

          {/* Row 04 — quirks revealed across letter / digit / multilingual */}
          {row4P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: rowTop(3),
                left: 100,
                width: 1560,
                height: ROW_HEIGHT,
                zIndex: 2,
                ...rowReveal(row4P),
              }}
            >
              <div style={rowShell()}>
                <Pill tone="rose" size="md" style={{ minWidth: 58, justifyContent: "center" }}>
                  04
                </Pill>
                <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 14 }}>
                  {quirkChips.map((chip) => {
                    const t = TONE_STYLES[chip.tone];
                    return (
                      <span
                        key={chip.label}
                        style={{
                          flex: 1,
                          height: 54,
                          borderRadius: 999,
                          backgroundColor: t.bg,
                          border: `1.5px solid ${t.border}`,
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 9,
                          fontFamily: MONO,
                          fontSize: 23,
                          fontWeight: 800,
                          color: t.main,
                          whiteSpace: "nowrap",
                          opacity: chip.p,
                          transform: `translateY(${interpolate(chip.p, [0, 1], [10, 0])}px)`,
                        }}
                      >
                        <span
                          style={{
                            width: 9,
                            height: 9,
                            borderRadius: 999,
                            backgroundColor: t.main,
                            boxShadow: `0 0 10px ${t.main}`,
                          }}
                        />
                        {chip.label}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : null}

          {/* Row 05 — emerald takeaway + handwritten note */}
          {row5P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: rowTop(4),
                left: 100,
                width: 1560,
                height: ROW_HEIGHT,
                zIndex: 2,
                opacity: row5P,
                transform: `translateY(${interpolate(row5P, [0, 1], [18, 0])}px) scale(${interpolate(
                  row5P,
                  [0, 1],
                  [0.97, 1]
                )})`,
              }}
            >
              <div
                style={{
                  ...rowShell(true),
                  boxShadow: `0 0 ${26 + row5Glow * 16}px ${TONE_STYLES.emerald.glow}, 0 18px 38px rgba(0, 0, 0, 0.32)`,
                }}
              >
                <Pill tone="emerald" size="md" style={{ minWidth: 58, justifyContent: "center" }}>
                  05
                </Pill>
                <span style={{ ...rowText, flex: 1 }}>
                  Count with the exact tokenizer you&apos;ll use
                </span>
                <span
                  style={{
                    fontFamily: HAND,
                    fontSize: 38,
                    fontWeight: 700,
                    color: TOKENS.colors.accentWarm,
                    whiteSpace: "nowrap",
                    transform: "rotate(-1.5deg)",
                  }}
                >
                  tokens = the real unit of every prompt
                </span>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
