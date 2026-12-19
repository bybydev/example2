import React from "react";
import { Ban, Check, Clock, Cloud, Sun, User } from "lucide-react";
import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

/**
 * 01-hook — Spacious thesis beat.
 * Opens on a centered chat bubble + confident made-up weather answer, then glides left when
 * the structured tool request arrives; the app executes on the right and returns a real result.
 * Final frame is calm for the Brand Sting wipe-in (`keepAtEnd: true`).
 */
export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const weatherCue = cueFrame(clip, "weather", 26, chapter.startFrame);
  const buttonCue = cueFrame(clip, "button", 128, chapter.startFrame);
  const requestCue = cueFrame(clip, "request", 195, chapter.startFrame);
  const runsCue = cueFrame(clip, "runs", 232, chapter.startFrame);
  const trustCue = cueFrame(clip, "trust", 330, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const bubbleSpring = springAt(frame, fps, beat.start + 2, { damping: 16, stiffness: 130 });
  const shiftSpring = springAt(frame, fps, requestCue, { damping: 20, stiffness: 105 });
  const leftX = interpolate(shiftSpring, [0, 1], [570, 60]);

  const strike = progressBetween(frame, buttonCue, buttonCue + 14);
  const deadChipBase = buttonCue + 8;
  const boundaryP = progressBetween(frame, requestCue, requestCue + 16);
  const callChipP = springAt(frame, fps, requestCue + 2, { damping: 15, stiffness: 160 });
  const appP = springAt(frame, fps, runsCue, { damping: 15, stiffness: 150 });
  const resultP = springAt(frame, fps, runsCue + 8, { damping: 16, stiffness: 150 });
  const packetP = progressBetween(frame, runsCue + 4, runsCue + 34);
  const returnArrowP = progressBetween(frame, runsCue + 2, runsCue + 30);
  const thesisP = springAt(frame, fps, trustCue, { damping: 18, stiffness: 130 });
  const underlineP = progressBetween(frame, trustCue + 4, trustCue + 24);

  const answerBorder = interpolateColors(
    strike,
    [0, 1],
    [TONE_STYLES.amber.border, TONE_STYLES.rose.border],
  );

  const deadChips = [
    { icon: Clock, label: "no clock" },
    { icon: Cloud, label: "no forecast" },
    { icon: Ban, label: "no tools" },
  ];

  return (
    <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="slide" from={weatherCue} volume={0.24} />
      <Sfx name="error-buzz" from={buttonCue} volume={0.24} durationInFrames={18} />
      <Sfx name="magnetic-snap" from={requestCue} volume={0.28} />
      <Sfx name="data-blip" from={runsCue} volume={0.26} />
      <Sfx name="chime-positive" from={trustCue} durationInFrames={36} volume={0.24} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Single-line thesis title */}
          <div
            style={{
              position: "absolute",
              top: 38,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "center",
            }}
          >
            <SectionTitle
              title="The Model Can't Press Buttons"
              tone="cyan"
              align="center"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* SVG connectors */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
          >
            <SvgLink
              x1={852}
              y1={700}
              x2={884}
              y2={700}
              progress={progressBetween(frame, requestCue + 10, requestCue + 24)}
              tone="cyan"
              strokeWidth={3}
              arrow
            />
            <SvgLink
              x1={958}
              y1={452}
              x2={706}
              y2={452}
              progress={returnArrowP}
              tone="emerald"
              strokeWidth={3}
              arrow
            />
            <SvgPacket
              x1={958}
              y1={452}
              x2={706}
              y2={452}
              progress={packetP}
              tone="emerald"
              radius={9}
            />
          </svg>

          {/* Vertical trust boundary */}
          <div
            style={{
              position: "absolute",
              left: 890,
              top: 178,
              width: 2,
              height: 620 * boundaryP,
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(168,184,206,0.5) 0 10px, transparent 10px 20px)",
              opacity: boundaryP,
            }}
          />

          {/* Left block: chat bubble, confident answer, dead chips, tool-call request */}
          <div
            style={{
              position: "absolute",
              top: 156,
              left: leftX,
              width: 620,
              opacity: bubbleSpring,
              transform: `translateY(${interpolate(bubbleSpring, [0, 1], [18, 0])}px)`,
            }}
          >
            {/* Question bubble */}
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <User size={32} color={TOKENS.colors.accent} strokeWidth={2.2} />
              </div>
              <div
                style={{
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  borderRadius: 24,
                  borderTopLeftRadius: 6,
                  padding: "22px 28px",
                  fontSize: 32,
                  fontWeight: 600,
                  lineHeight: 1.25,
                  color: TOKENS.colors.textPrimary,
                  boxShadow: "0 16px 34px rgba(0,0,0,0.28)",
                }}
              >
                What&apos;s the weather in Paris?
              </div>
            </div>

            {/* Confident (made-up) answer card */}
            <div
              style={{
                marginTop: 26,
                marginLeft: 82,
                position: "relative",
                width: 538,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${answerBorder}`,
                borderRadius: 24,
                padding: "22px 28px",
                boxShadow:
                  strike > 0.5
                    ? `0 0 30px ${TONE_STYLES.rose.glow}, 0 16px 34px rgba(0,0,0,0.3)`
                    : `0 0 26px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0,0,0,0.3)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.textSecondary,
                  marginBottom: 8,
                }}
              >
                <span>LLM ANSWER</span>
                <span
                  style={{
                    color: strike > 0.4 ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm,
                  }}
                >
                  {strike > 0.4 ? "UNVERIFIED" : "CONFIDENT"}
                </span>
              </div>
              <div style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 16 }}>
                <Sun size={52} color={TOKENS.colors.accentWarm} strokeWidth={2.2} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 52,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  22°C · sunny
                </span>
                <div
                  style={{
                    position: "absolute",
                    left: -8,
                    top: "52%",
                    height: 6,
                    width: `${strike * 100}%`,
                    maxWidth: 370,
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.accentRose,
                    boxShadow: `0 0 16px ${TONE_STYLES.rose.glow}`,
                    transform: "rotate(-2deg)",
                    transformOrigin: "left center",
                    opacity: strike > 0 ? 1 : 0,
                  }}
                />
              </div>
              <div
                style={{
                  position: "absolute",
                  right: 18,
                  top: -26,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 40,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  opacity: fadeIn(frame, buttonCue + 10, 10),
                  transform: `rotate(-5deg) scale(${interpolate(
                    fadeIn(frame, buttonCue + 10, 10),
                    [0, 1],
                    [0.85, 1],
                  )})`,
                }}
              >
                made up!
              </div>
            </div>

            {/* Dead chips */}
            <div
              style={{
                display: "flex",
                gap: 14,
                marginTop: 22,
                marginLeft: 82,
              }}
            >
              {deadChips.map((chip, i) => {
                const p = springAt(frame, fps, deadChipBase + i * 8, {
                  damping: 16,
                  stiffness: 170,
                });
                const Icon = chip.icon;
                return (
                  <div
                    key={chip.label}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "10px 16px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      color: TOKENS.colors.accentRose,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    <Icon size={20} color={TOKENS.colors.accentRose} strokeWidth={2.4} />
                    {chip.label}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Region labels */}
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 112,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: TONE_STYLES.cyan.main,
              opacity: boundaryP,
            }}
          >
            MODEL SIDE
          </div>
          <div
            style={{
              position: "absolute",
              left: 962,
              top: 112,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: TONE_STYLES.emerald.main,
              opacity: boundaryP,
            }}
          >
            YOUR APP
          </div>

          {/* Structured tool-call request chip */}
          <div
            style={{
              position: "absolute",
              left: 148,
              top: 642,
              width: 704,
              opacity: callChipP,
              transform: `translateX(${interpolate(callChipP, [0, 1], [-40, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 16,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                borderRadius: 18,
                padding: "18px 22px",
                boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 14px 30px rgba(0,0,0,0.35)`,
              }}
            >
              <div
                style={{
                  padding: "6px 12px",
                  borderRadius: 10,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  color: TOKENS.colors.accent,
                  whiteSpace: "nowrap",
                }}
              >
                tool_call
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  whiteSpace: "nowrap",
                }}
              >
                {"get_weather({ location: "}
                <span style={{ color: TOKENS.colors.accentWarm }}>&quot;Paris&quot;</span>
                {" })"}
              </div>
            </div>
          </div>

          {/* App execution node */}
          <div
            style={{
              position: "absolute",
              left: 960,
              top: 360,
              width: 690,
              opacity: appP,
              transform: `translateY(${interpolate(appP, [0, 1], [24, 0])}px) scale(${interpolate(
                appP,
                [0, 1],
                [0.96, 1],
              )})`,
            }}
          >
            <div
              style={{
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                borderRadius: 24,
                padding: "24px 28px",
                boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}, 0 18px 38px rgba(0,0,0,0.34)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 16,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  YOUR APP · EXECUTES
                </span>
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  <Check size={18} strokeWidth={3} /> ran real code
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  marginBottom: 18,
                }}
              >
                weather_api.get(<span style={{ color: TOKENS.colors.accentEmerald }}>&quot;Paris&quot;</span>)
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 20px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 23,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: resultP,
                  transform: `translateY(${interpolate(resultP, [0, 1], [10, 0])}px)`,
                }}
              >
                {"{ "}
                temp_c: 11, sky: &quot;cloudy&quot;
                {" }"}
              </div>
            </div>
          </div>

          {/* Closing thesis line */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 790,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: thesisP,
              transform: `translateY(${interpolate(thesisP, [0, 1], [16, 0])}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 52,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              <span style={{ color: TOKENS.colors.accent }}>Model proposes</span>
              <span style={{ color: TOKENS.colors.textMuted, padding: "0 20px" }}>·</span>
              <span style={{ color: TOKENS.colors.accentEmerald }}>App decides</span>
            </div>
            <div
              style={{
                marginTop: 6,
                height: 6,
                width: 520 * underlineP,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TOKENS.colors.accent}, ${TOKENS.colors.accentEmerald})`,
                opacity: underlineP,
              }}
            />
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
