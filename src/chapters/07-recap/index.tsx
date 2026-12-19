import React from "react";
import { Braces, Plug, Repeat2, ShieldCheck } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgPathDraw } from "../../ui/diagrams";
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

export const RecapChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, 938);
  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const structuredCue = cueFrame(clip, "structured", 117, chapter.startFrame);
  const ownsCue = cueFrame(clip, "owns", 238, chapter.startFrame);
  const reusableCue = cueFrame(clip, "reusable", 467, chapter.startFrame);
  const boundedCue = cueFrame(clip, "bounded", 734, chapter.startFrame);

  const row1P = springAt(frame, fps, structuredCue, { damping: 18, stiffness: 135 });
  const row2P = springAt(frame, fps, ownsCue, { damping: 18, stiffness: 135 });
  const row3P = springAt(frame, fps, reusableCue, { damping: 18, stiffness: 135 });
  const thesisP = springAt(frame, fps, boundedCue, { damping: 19, stiffness: 125 });

  const active1 = progressBetween(frame, structuredCue + 6, ownsCue - 6);
  const active2 = progressBetween(frame, ownsCue + 6, reusableCue - 6);
  const active3 = progressBetween(frame, reusableCue + 6, boundedCue - 6);
  const underlineP = progressBetween(frame, boundedCue + 6, boundedCue + 34);

  const rowsDim = interpolate(thesisP, [0, 1], [1, 0.42]);
  const rowsShift = interpolate(thesisP, [0, 1], [0, -10]);
  const titleDim = interpolate(thesisP, [0, 1], [1, 0.7]);

  // Gentle alive pulse on the opening "01" anchor before row 1 lands
  const introPulse =
    frame < structuredCue ? 0.55 + 0.45 * Math.sin(frame * 0.09) : 1;
  const loopWiggle = Math.sin(frame * 0.07) * 7;

  const rowTextStyle: React.CSSProperties = {
    fontFamily: TOKENS.fonts.display,
    fontSize: 38,
    fontWeight: 600,
    letterSpacing: "-0.015em",
    lineHeight: 1.15,
    color: TOKENS.colors.textPrimary,
    whiteSpace: "nowrap",
  };

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="slide" from={structuredCue} volume={0.24} />
      <Sfx name="data-blip" from={ownsCue} volume={0.25} />
      <Sfx name="pop-in" from={reusableCue} volume={0.25} />
      <Sfx name="chime-positive" from={boundedCue} volume={0.24} durationInFrames={36} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Single-line recap title */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 30,
              display: "flex",
              justifyContent: "center",
              opacity: titleDim,
            }}
          >
            <SectionTitle
              title="Tool calling in three sentences"
              tone="emerald"
              align="center"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Three stacked numbered rows (open canvas, airy) */}
          <div
            style={{
              position: "absolute",
              left: 130,
              right: 130,
              top: 132,
              display: "flex",
              flexDirection: "column",
              gap: 20,
              opacity: rowsDim,
              transform: `translateY(${rowsShift}px)`,
            }}
          >
            {/* ---------- Row 1 ---------- */}
            <div style={{ height: 108, display: "flex", alignItems: "center", gap: 30 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2px solid ${TONE_STYLES.cyan.border}`,
                  boxShadow: `0 0 ${12 + introPulse * 18}px ${TONE_STYLES.cyan.glow}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  transform: `scale(${1 + (introPulse - 0.55) * 0.05})`,
                }}
              >
                01
              </div>
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  opacity: row1P,
                  transform: `translateX(${interpolate(row1P, [0, 1], [-26, 0])}px)`,
                }}
              >
                <div style={rowTextStyle}>Model emits structured output — never an action</div>
                <div
                  style={{
                    marginTop: 13,
                    height: 3,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${active1 * 100}%`,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accent,
                      boxShadow: `0 0 12px ${TONE_STYLES.cyan.glow}`,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  width: 300,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  opacity: row1P,
                  transform: `translateX(${interpolate(row1P, [0, 1], [22, 0])}px)`,
                }}
              >
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "11px 16px",
                    borderRadius: 13,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: `0 0 18px ${TONE_STYLES.cyan.glow}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    whiteSpace: "nowrap",
                  }}
                >
                  <Braces size={18} strokeWidth={2.5} />
                  {'{ "name": "get_weather" }'}
                </div>
              </div>
            </div>

            {/* ---------- Row 2 ---------- */}
            <div style={{ height: 108, display: "flex", alignItems: "center", gap: 30 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                  opacity: row2P,
                  transform: `translateX(${interpolate(row2P, [0, 1], [-24, 0])}px)`,
                }}
              >
                02
              </div>
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  opacity: row2P,
                  transform: `translateX(${interpolate(row2P, [0, 1], [-26, 0])}px)`,
                }}
              >
                <div style={rowTextStyle}>App owns schema, validation, execution, guardrails</div>
                <div
                  style={{
                    marginTop: 13,
                    height: 3,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${active2 * 100}%`,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentEmerald,
                      boxShadow: `0 0 12px ${TONE_STYLES.emerald.glow}`,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  width: 300,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 14,
                  opacity: row2P,
                  transform: `translateX(${interpolate(row2P, [0, 1], [22, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 17,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    boxShadow: `0 0 16px ${TONE_STYLES.emerald.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <ShieldCheck size={31} color={TOKENS.colors.accentEmerald} strokeWidth={2.3} />
                </div>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 17,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transform: `rotate(${loopWiggle}deg)`,
                  }}
                >
                  <Repeat2 size={31} color={TOKENS.colors.accent} strokeWidth={2.3} />
                </div>
              </div>
            </div>

            {/* ---------- Row 3 ---------- */}
            <div style={{ height: 108, display: "flex", alignItems: "center", gap: 30 }}>
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 25,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                  opacity: row3P,
                  transform: `translateX(${interpolate(row3P, [0, 1], [-24, 0])}px)`,
                }}
              >
                03
              </div>
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  opacity: row3P,
                  transform: `translateX(${interpolate(row3P, [0, 1], [-26, 0])}px)`,
                }}
              >
                <div style={rowTextStyle}>Open standards like MCP make tools reusable</div>
                <div
                  style={{
                    marginTop: 13,
                    height: 3,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.08)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      height: "100%",
                      width: `${active3 * 100}%`,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentWarm,
                      boxShadow: `0 0 12px ${TONE_STYLES.amber.glow}`,
                    }}
                  />
                </div>
              </div>
              <div
                style={{
                  width: 300,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  gap: 12,
                  opacity: row3P,
                  transform: `translateX(${interpolate(row3P, [0, 1], [22, 0])}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  MCP
                </span>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 17,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    boxShadow: `0 0 16px ${TONE_STYLES.amber.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Plug size={31} color={TOKENS.colors.accentWarm} strokeWidth={2.3} />
                </div>
              </div>
            </div>
          </div>

          {/* ---------- Closing thesis line on "bounded" ---------- */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 592,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: thesisP,
              transform: `translateY(${interpolate(thesisP, [0, 1], [26, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 36,
                fontWeight: 700,
                lineHeight: 1,
                color: TOKENS.colors.accentWarm,
                transform: "rotate(-1.5deg)",
              }}
            >
              if you remember one line
            </div>
            <div
              style={{
                marginTop: 4,
                fontFamily: TOKENS.fonts.display,
                fontSize: 66,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.08,
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: TOKENS.colors.accent }}>Model proposes</span>
              <span style={{ color: TOKENS.colors.textMuted, padding: "0 24px" }}>·</span>
              <span style={{ color: TOKENS.colors.accentEmerald }}>Your program decides</span>
            </div>
            <svg
              width={900}
              height={32}
              viewBox="0 0 900 32"
              style={{ marginTop: 4, overflow: "visible" }}
            >
              <SvgPathDraw
                d="M 74 15 C 230 4, 392 24, 566 12 C 684 4, 778 17, 832 10"
                progress={underlineP}
                tone="amber"
                strokeWidth={4}
              />
              <circle
                cx={832}
                cy={10}
                r={5}
                fill={TOKENS.colors.accentWarm}
                opacity={underlineP > 0.94 ? 1 : 0}
              />
            </svg>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
