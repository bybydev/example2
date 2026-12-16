import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { clipRange, cueFrame, sceneWindow, springAt } from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import { SvgLink } from "../../ui/diagrams";
import type { ChapterComponentProps } from "../index";

const PAPER = "#F4ECDD";
const INK = "#1F2937";
const INK_MUTED = "#6B7280";
const PAPER_LINE = "rgba(31, 41, 55, 0.24)";

type ReceiptLine = {
  label: string;
  value: string;
  tone: string;
};

const LINES: ReceiptLine[] = [
  { label: "plausible text, not truth", value: "SHIPPED", tone: "#0E7490" },
  { label: "confident answers, rewarded", value: "ALWAYS", tone: "#B45309" },
  { label: "scale ≠ new objective", value: "UNCHANGED", tone: "#BE123C" },
  { label: "ground · abstain · measure · verify", value: "VISIBLE", tone: "#047857" },
];

export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const plausibleCue = cueFrame(clip, "plausible", 89, chapter.startFrame);
  const rewardCue = cueFrame(clip, "reward", 188, chapter.startFrame);
  const objectiveCue = cueFrame(clip, "objective", 323, chapter.startFrame);
  const visibleCue = cueFrame(clip, "visible", 480, chapter.startFrame);
  const billCue = cueFrame(clip, "bill", 591, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const receiptP = springAt(frame, fps, 0, { damping: 18, stiffness: 110 });
  const line1P = springAt(frame, fps, plausibleCue, { damping: 16, stiffness: 190 });
  const line2P = springAt(frame, fps, rewardCue, { damping: 16, stiffness: 190 });
  const line3P = springAt(frame, fps, objectiveCue, { damping: 16, stiffness: 190 });
  const line4P = springAt(frame, fps, visibleCue, { damping: 16, stiffness: 190 });
  const billP = springAt(frame, fps, billCue, { damping: 14, stiffness: 170 });
  const noteP = Math.max(0, 1 - billP);

  const lineProgress = [line1P, line2P, line3P, line4P];

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="amber">
      <Sfx name="tick-digital" from={plausibleCue} volume={0.2} />
      <Sfx name="tick-digital" from={rewardCue} volume={0.2} />
      <Sfx name="tick-digital" from={objectiveCue} volume={0.2} />
      <Sfx name="tick-digital" from={visibleCue} volume={0.2} />
      <Sfx name="thud-low" from={billCue} volume={0.26} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Handwritten margin note */}
          {noteP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 60,
                top: 250,
                width: 360,
                opacity: noteP,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 46,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-3deg)",
                  textAlign: "center",
                }}
              >
                the short version
              </div>
              <svg
                width={300}
                height={70}
                viewBox="0 0 300 70"
                style={{ marginTop: 4, marginLeft: 20, overflow: "visible" }}
              >
                <SvgLink
                  x1={270}
                  y1={12}
                  x2={40}
                  y2={50}
                  progress={Math.min(1, receiptP)}
                  tone="amber"
                  strokeWidth={2.5}
                  dashed
                  arrow
                />
              </svg>
            </div>
          ) : null}

          {/* Receipt */}
          <div
            style={{
              position: "absolute",
              left: 500,
              top: 166,
              width: 760,
              height: 640,
              backgroundColor: PAPER,
              backgroundImage:
                "radial-gradient(rgba(31, 41, 55, 0.055) 1px, transparent 1px)",
              backgroundSize: "9px 9px",
              borderRadius: 4,
              boxShadow: "0 44px 90px rgba(0, 0, 0, 0.5)",
              padding: "34px 40px",
              opacity: Math.min(1, receiptP),
              transform: `translateY(${interpolate(Math.min(1, receiptP), [0, 1], [26, 0])}px)`,
            }}
          >
            {/* Perforated edges */}
            {Array.from({ length: 26 }).map((_, i) => (
              <React.Fragment key={i}>
                <div
                  style={{
                    position: "absolute",
                    left: 6 + i * 29,
                    top: -8,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.background,
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 6 + i * 29,
                    bottom: -8,
                    width: 16,
                    height: 16,
                    borderRadius: "50%",
                    backgroundColor: TOKENS.colors.background,
                  }}
                />
              </React.Fragment>
            ))}

            {/* Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: "0.16em",
                    color: INK_MUTED,
                  }}
                >
                  SPOKIO STUDIO · RECEIPT 001
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 46,
                    fontWeight: 800,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    color: INK,
                  }}
                >
                  THE BILL
                </div>
              </div>
              <div
                style={{
                  textAlign: "right",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 10,
                  letterSpacing: "0.1em",
                  color: INK_MUTED,
                  lineHeight: 1.5,
                }}
              >
                FOR
                <br />
                <span style={{ fontSize: 16, fontWeight: 800, color: INK }}>LLM OUTPUT</span>
                <br />
                SESSION 001
              </div>
            </div>

            <div
              style={{
                marginTop: 16,
                paddingTop: 10,
                borderTop: `2px dashed ${PAPER_LINE}`,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 10,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: INK_MUTED,
              }}
            >
              <span>ITEM</span>
              <span>STATUS</span>
            </div>

            {/* Line items */}
            <div style={{ marginTop: 2 }}>
              {LINES.map((line, i) => {
                const p = Math.max(0, Math.min(1, lineProgress[i]));
                return (
                  <div
                    key={line.label}
                    style={{
                      position: "relative",
                      height: 56,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      borderBottom: `1px dashed ${PAPER_LINE}`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: "50%",
                          backgroundColor: line.tone,
                          opacity: p,
                        }}
                      />
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color: INK,
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [-8, 0])}px)`,
                        }}
                      >
                        {line.label}
                      </span>
                      <span
                        style={{
                          position: "absolute",
                          left: 19,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          letterSpacing: "0.18em",
                          color: "rgba(31, 41, 55, 0.22)",
                          opacity: 1 - p,
                        }}
                      >
                        · · · · ·
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 11,
                        fontWeight: 800,
                        letterSpacing: "0.1em",
                        color: line.tone,
                        opacity: p,
                      }}
                    >
                      {line.value}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Total */}
            <div
              style={{
                marginTop: 18,
                paddingTop: 16,
                borderTop: `2px dashed ${PAPER_LINE}`,
                opacity: Math.min(1, billP),
                transform: `translateY(${interpolate(Math.min(1, billP), [0, 1], [10, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.16em",
                  color: INK_MUTED,
                }}
              >
                TOTAL
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 32,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.15,
                  color: INK,
                }}
              >
                optimizing for plausibility
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 10,
                  letterSpacing: "0.12em",
                  color: INK_MUTED,
                }}
              >
                NO REFUNDS ON FABRICATED FACTS
              </div>
            </div>

            {/* Paid stamp */}
            {billP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  right: 34,
                  bottom: 88,
                  padding: "8px 20px",
                  border: `4px double #BE123C`,
                  borderRadius: 6,
                  transform: `rotate(-7deg) scale(${interpolate(
                    Math.min(1, billP),
                    [0, 1],
                    [1.5, 1]
                  )})`,
                  color: "#BE123C",
                  backgroundColor: "rgba(190, 18, 60, 0.06)",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 900,
                  letterSpacing: "0.12em",
                  opacity: Math.min(1, billP),
                  whiteSpace: "nowrap",
                }}
              >
                PAID IN CONFIDENCE
              </div>
            ) : null}

            {/* Footer */}
            <div
              style={{
                position: "absolute",
                left: 40,
                bottom: 26,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 190,
                  height: 38,
                  backgroundImage:
                    "repeating-linear-gradient(90deg, #1F2937 0 2px, transparent 2px 5px, #1F2937 5px 6px, transparent 6px 10px, #1F2937 10px 14px, transparent 14px 16px)",
                }}
              />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 9,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  color: INK_MUTED,
                }}
              >
                THANK YOU FOR
                <br />
                TRUSTING THE OUTPUT
              </span>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
