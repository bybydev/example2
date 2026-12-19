import React from "react";
import {
  Brain,
  Braces,
  Database,
  Globe,
  Lock,
  Mail,
  Search,
  Send,
  Wrench,
} from "lucide-react";
import { interpolate, interpolateColors, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const TOOL_ROWS = [
  {
    name: "get_weather",
    detail: "Current weather for a city",
    icon: Wrench,
    accent: "cyan" as const,
  },
  {
    name: "search_docs",
    detail: "Search internal documentation",
    icon: Search,
    accent: "neutral" as const,
  },
  {
    name: "send_email",
    detail: "Send a message to a recipient",
    icon: Send,
    accent: "neutral" as const,
  },
];

const REAL_WORLD = [
  { label: "internet", icon: Globe },
  { label: "database", icon: Database },
  { label: "inbox", icon: Mail },
];

const DESTINATIONS = [
  { label: "database", icon: Database },
  { label: "inbox", icon: Mail },
  { label: "credit card", icon: Lock },
];

export const MentalModelChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip2 = clips[0];
  const clip3 = clips[1];
  const beat2 = clipRange(clip2, chapter.startFrame, 0, 712);
  const beat3 = clipRange(clip3, chapter.startFrame, 712, 740);

  const w2 = sceneWindow(frame, beat2.start, beat2.end, { fadeInFrames: 0 });
  const w3 = sceneWindow(frame, beat3.start, beat3.end, {
    fadeInFrames: 8,
    keepAtEnd: true,
  });

  // Paragraph 2 cues
  const tokenCue = cueFrame(clip2, "token", 103, chapter.startFrame);
  const internetCue = cueFrame(clip2, "internet", 205, chapter.startFrame);
  const menuCue = cueFrame(clip2, "menu", 392, chapter.startFrame);
  const schemaCue = cueFrame(clip2, "schema", 476, chapter.startFrame);
  const emitsCue = cueFrame(clip2, "emits", 652, chapter.startFrame);

  const menuP = springAt(frame, fps, menuCue, { damping: 18, stiffness: 130 });
  const schemaP = springAt(frame, fps, schemaCue, { damping: 17, stiffness: 150 });
  const lockP = springAt(frame, fps, internetCue, { damping: 16, stiffness: 170 });
  const bracketP = progressBetween(frame, internetCue + 6, internetCue + 24);
  const emitsP = springAt(frame, fps, emitsCue, { damping: 15, stiffness: 160 });
  const tokenRoll = Math.min(Math.max(0, frame - tokenCue) * 1.7, 900);

  // Paragraph 3 cues
  const suggestionCue = cueFrame(clip3, "suggestion", 754, chapter.startFrame);
  const receivesCue = cueFrame(clip3, "receives", 821, chapter.startFrame);
  const executesCue = cueFrame(clip3, "executes", 889, chapter.startFrame);
  const proposesCue = cueFrame(clip3, "proposes", 1241, chapter.startFrame);

  const suggestionP = springAt(frame, fps, suggestionCue, { damping: 16, stiffness: 150 });
  const receivesP = springAt(frame, fps, receivesCue, { damping: 17, stiffness: 130 });
  const locksP = springAt(frame, fps, receivesCue + 6, { damping: 16, stiffness: 160 });
  const executeP = springAt(frame, fps, executesCue, { damping: 16, stiffness: 150 });
  const returnP = progressBetween(frame, executesCue + 10, executesCue + 40);
  const resultInP = springAt(frame, fps, executesCue + 36, { damping: 16, stiffness: 150 });
  const proposesP = springAt(frame, fps, proposesCue, { damping: 18, stiffness: 125 });
  const bracketDraw = progressBetween(frame, proposesCue + 4, proposesCue + 28);
  const pulseGlow = 0.5 + 0.5 * Math.sin(frame * 0.09);

  const packetBorder = interpolateColors(
    receivesP,
    [0, 1],
    [TONE_STYLES.cyan.border, TONE_STYLES.emerald.border]
  );

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="tick-digital" from={tokenCue} volume={0.22} durationInFrames={28} />
      <Sfx name="error-buzz" from={internetCue} volume={0.18} durationInFrames={16} />
      <Sfx name="slide" from={menuCue} volume={0.24} />
      <Sfx name="pop-in" from={schemaCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={emitsCue} volume={0.28} />
      <Sfx name="slide" from={suggestionCue} volume={0.24} />
      <Sfx name="pop-in" from={receivesCue} volume={0.26} />
      <Sfx name="data-blip" from={executesCue} volume={0.26} />
      <Sfx name="chime-positive" from={proposesCue} volume={0.24} durationInFrames={36} />

      {/* ---------- Paragraph 2: A Menu of Capabilities ---------- */}
      <SceneBeat window={w2}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Split boundary */}
          <div
            style={{
              position: "absolute",
              left: 940,
              top: 70,
              width: 2,
              height: 810,
              backgroundImage:
                "repeating-linear-gradient(to bottom, rgba(168,184,206,0.5) 0 10px, transparent 10px 20px)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 66,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: TONE_STYLES.cyan.main,
            }}
          >
            MODEL SIDE
          </div>
          <div
            style={{
              position: "absolute",
              left: 1000,
              top: 66,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: TONE_STYLES.rose.main,
            }}
          >
            REAL WORLD
          </div>

          {/* Rolling token strip */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: 108,
              width: 430,
              height: 48,
              overflow: "hidden",
              borderRadius: 12,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1px solid ${TOKENS.colors.border}`,
              display: "flex",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                whiteSpace: "nowrap",
                transform: `translateX(${-tokenRoll}px)`,
                paddingLeft: 14,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 21,
                fontWeight: 700,
                color: TOKENS.colors.accent,
              }}
            >
              {Array.from({ length: 18 }, (_, i) => (
                <React.Fragment key={i}>
                  <span
                    style={{
                      padding: "3px 10px",
                      borderRadius: 8,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1px solid ${TONE_STYLES.cyan.border}`,
                    }}
                  >
                    {["the", "weather", "in", "Paris", "is", "sunny", "next", "token", "..."][i % 9]}
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* LLM core */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: 176,
              width: 430,
              height: 212,
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 ${28 + pulseGlow * 14}px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
              padding: "22px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 10,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Brain size={28} color={TOKENS.colors.accent} strokeWidth={2.2} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  LLM CORE
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Predicts the next token
                </div>
              </div>
            </div>
            <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
              Text in, text out. No hands, no network.
            </div>
          </div>

          {/* Real-world destinations */}
          <div
            style={{
              position: "absolute",
              left: 1000,
              top: 170,
              width: 720,
              display: "flex",
              justifyContent: "center",
              gap: 26,
            }}
          >
            {REAL_WORLD.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  style={{
                    position: "relative",
                    width: 214,
                    height: 148,
                    borderRadius: 20,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TOKENS.colors.border}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                  }}
                >
                  <Icon size={46} color={TOKENS.colors.textSecondary} strokeWidth={1.9} />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {item.label}
                  </span>
                  <div
                    style={{
                      position: "absolute",
                      right: -12,
                      top: -12,
                      width: 42,
                      height: 42,
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: lockP,
                      transform: `scale(${interpolate(lockP, [0, 1], [0.5, 1])}) rotate(${interpolate(
                        lockP,
                        [0, 1],
                        [-25, 0]
                      )}deg)`,
                    }}
                  >
                    <Lock size={20} color={TOKENS.colors.accentRose} strokeWidth={2.6} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* "no direct access" bracket */}
          <div
            style={{
              position: "absolute",
              left: 1012,
              top: 344,
              width: 696,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: bracketP,
            }}
          >
            <div
              style={{
                width: `${bracketP * 100}%`,
                height: 3,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.accentRose,
                boxShadow: `0 0 14px ${TONE_STYLES.rose.glow}`,
              }}
            />
            <span
              style={{
                marginTop: 10,
                padding: "6px 16px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1.5px solid ${TONE_STYLES.rose.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                fontWeight: 800,
                color: TOKENS.colors.accentRose,
              }}
            >
              no direct access
            </span>
          </div>

          {/* Tools menu sheet */}
          <div
            style={{
              position: "absolute",
              left: 130,
              top: 420,
              width: 600,
              height: 496,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: "0 18px 38px rgba(0,0,0,0.34)",
              opacity: menuP,
              transform: `translateX(${interpolate(menuP, [0, 1], [-44, 0])}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "16px 22px 12px",
                borderBottom: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                TOOLS MENU
              </span>
              <span style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                described in the request
              </span>
            </div>

            {/* Row 1: selected tool with expandable schema */}
            <div
              style={{
                position: "absolute",
                left: 18,
                top: 66,
                width: 564,
                height: 62,
                borderRadius: 14,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "0 16px",
              }}
            >
              <Wrench size={24} color={TOKENS.colors.accent} strokeWidth={2.3} />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 22,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  get_weather
                </div>
                <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                  Current weather for a city
                </div>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                  opacity: schemaP,
                }}
              >
                schema ↓
              </span>
            </div>

            {/* Schema detail block */}
            <div
              style={{
                position: "absolute",
                left: 34,
                top: 136,
                width: 548,
                height: 96,
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                padding: "12px 16px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 8,
                opacity: schemaP,
                transform: `translateY(${interpolate(schemaP, [0, 1], [10, 0])}px) scale(${interpolate(
                  schemaP,
                  [0, 1],
                  [0.97, 1]
                )})`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                <span style={{ color: TOKENS.colors.accent }}>location</span>
                <span style={{ color: TOKENS.colors.textMuted }}>: </span>
                <span style={{ color: TOKENS.colors.accentWarm }}>string</span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <span style={{ color: TOKENS.colors.accent }}>units</span>
                <span style={{ color: TOKENS.colors.textMuted }}>:</span>
                <span style={{ color: TOKENS.colors.accentWarm }}>enum</span>
                <span
                  style={{
                    padding: "2px 10px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    fontSize: 15,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  celsius
                </span>
                <span
                  style={{
                    padding: "2px 10px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    fontSize: 15,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  fahrenheit
                </span>
              </div>
            </div>

            {TOOL_ROWS.slice(1).map((tool, idx) => {
              const Icon = tool.icon;
              const baseTop = idx === 0 ? 244 : 316;
              return (
                <div
                  key={tool.name}
                  style={{
                    position: "absolute",
                    left: 18,
                    top: baseTop + schemaP * 96,
                    width: 564,
                    height: 62,
                    borderRadius: 14,
                    backgroundColor: TOKENS.colors.surfaceMuted,
                    border: `1.5px solid ${TOKENS.colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "0 16px",
                  }}
                >
                  <Icon size={24} color={TOKENS.colors.textSecondary} strokeWidth={2.1} />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 22,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      {tool.name}
                    </div>
                    <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                      {tool.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Emitted structured call chip */}
          <div
            style={{
              position: "absolute",
              left: 592,
              top: 224,
              width: 334,
              opacity: emitsP,
              transform: `translateX(${interpolate(emitsP, [0, 1], [-34, 0])}px) scale(${interpolate(
                emitsP,
                [0, 1],
                [0.94, 1]
              )})`,
            }}
          >
            <div
              style={{
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 14px 28px rgba(0,0,0,0.34)`,
                padding: "14px 16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    padding: "3px 9px",
                    borderRadius: 8,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    letterSpacing: "0.05em",
                  }}
                >
                  tool_call
                </span>
                <Braces size={18} color={TOKENS.colors.accent} strokeWidth={2.4} />
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  lineHeight: 1.45,
                }}
              >
                <span style={{ color: TOKENS.colors.accent }}>get_weather</span>
                {"({ "}
                <span style={{ color: TOKENS.colors.accentWarm }}>&quot;location&quot;</span>
                {": "}
                <span style={{ color: TOKENS.colors.accentEmerald }}>&quot;Paris&quot;</span>
                {" })"}
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ---------- Paragraph 3: Model Proposes, App Decides ---------- */}
      <SceneBeat window={w3}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          <div style={{ position: "absolute", inset: 0, transform: `translateY(${proposesP * -14}px)` }}>
            {/* Boundary */}
            <div
              style={{
                position: "absolute",
                left: 940,
                top: 70,
                width: 2,
                height: 810,
                backgroundImage:
                  "repeating-linear-gradient(to bottom, rgba(168,184,206,0.5) 0 10px, transparent 10px 20px)",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 110,
                top: 66,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: TONE_STYLES.cyan.main,
              }}
            >
              MODEL · PROPOSES
            </div>
            <div
              style={{
                position: "absolute",
                left: 1000,
                top: 66,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: TONE_STYLES.emerald.main,
              }}
            >
              YOUR APP · DECIDES
            </div>

            {/* Left model core */}
            <div
              style={{
                position: "absolute",
                left: 120,
                top: 150,
                width: 480,
                height: 196,
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 16px 34px rgba(0,0,0,0.32)`,
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Brain size={32} color={TOKENS.colors.accent} strokeWidth={2.2} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  LLM
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 32,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                A suggestion, not an action
              </div>
              <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                Emits structured text and waits for the result.
              </div>
            </div>

            {/* Right app execution tray */}
            <div
              style={{
                position: "absolute",
                left: 1040,
                top: 130,
                width: 660,
                height: 370,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}, 0 18px 38px rgba(0,0,0,0.34)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 24px 12px",
                  borderBottom: `1px solid ${TOKENS.colors.border}`,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  YOUR APP · EXECUTION TRAY
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    color: TONE_STYLES.emerald.main,
                    opacity: executeP,
                  }}
                >
                  ✓ real code
                </span>
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 34,
                  top: 196,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 23,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: executeP,
                  transform: `translateY(${interpolate(executeP, [0, 1], [10, 0])}px)`,
                }}
              >
                weather_api.get(&quot;Paris&quot;)
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 34,
                  top: 252,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 18px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: resultInP,
                  transform: `translateY(${interpolate(resultInP, [0, 1], [12, 0])}px)`,
                }}
              >
                {"{ "}
                temp_c: 11, sky: &quot;cloudy&quot;
                {" }"}
              </div>
            </div>

            {/* App-lock destination tiles */}
            <div
              style={{
                position: "absolute",
                left: 1040,
                top: 552,
                width: 660,
                display: "flex",
                gap: 20,
                justifyContent: "space-between",
              }}
            >
              {DESTINATIONS.map((item, idx) => {
                const Icon = item.icon;
                const p = springAt(frame, fps, receivesCue + 10 + idx * 6, {
                  damping: 16,
                  stiffness: 160,
                });
                return (
                  <div
                    key={item.label}
                    style={{
                      flex: 1,
                      height: 124,
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 8,
                      opacity: p * locksP,
                      transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Icon size={30} color={TOKENS.colors.accentRose} strokeWidth={2.2} />
                      <Lock size={20} color={TOKENS.colors.accentRose} strokeWidth={2.6} />
                    </div>
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* SVG lanes: forward packet + return result */}
            <svg
              width={1760}
              height={972}
              viewBox="0 0 1760 972"
              style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
            >
              <SvgLink
                x1={1038}
                y1={452}
                x2={612}
                y2={452}
                progress={progressBetween(frame, executesCue + 6, executesCue + 26)}
                tone="emerald"
                strokeWidth={3}
                dashed
                arrow
              />
              <SvgPacket
                x1={1040}
                y1={452}
                x2={606}
                y2={452}
                progress={returnP}
                tone="emerald"
                radius={9}
              />
            </svg>
          </div>

          {/* Dashed paper-request packet crossing the boundary */}
          <div
            style={{
              position: "absolute",
              left: 628 + receivesP * 428,
              top: 208,
              width: 300,
              opacity: suggestionP,
              transform: `scale(${interpolate(suggestionP, [0, 1], [0.9, 1])})`,
              zIndex: 5,
            }}
          >
            <div
              style={{
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px dashed ${packetBorder}`,
                boxShadow: `0 0 24px ${
                  receivesP > 0.5 ? TONE_STYLES.emerald.glow : TONE_STYLES.cyan.glow
                }, 0 12px 26px rgba(0,0,0,0.34)`,
                padding: "14px 18px",
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: receivesP > 0.5 ? TOKENS.colors.accentEmerald : TOKENS.colors.accent,
                  marginBottom: 6,
                }}
              >
                REQUEST · get_weather
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                {"{ "}
                <span style={{ color: TOKENS.colors.accentWarm }}>&quot;location&quot;</span>
                {": "}
                <span style={{ color: TOKENS.colors.accentEmerald }}>&quot;Paris&quot;</span>
                {" }"}
              </div>
            </div>
          </div>

          {/* Final thesis line under the split */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 760,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: proposesP,
              transform: `translateY(${interpolate(proposesP, [0, 1], [18, 0])}px)`,
            }}
          >
            <svg width={980} height={26} viewBox="0 0 980 26" style={{ overflow: "visible" }}>
              <path
                d="M 210 2 L 210 18 L 770 18 L 770 2"
                fill="none"
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={3}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - bracketDraw}
              />
              <circle cx={490} cy={18} r={5} fill={TOKENS.colors.accentEmerald} opacity={bracketDraw} />
            </svg>
            <div
              style={{
                marginTop: 4,
                fontFamily: TOKENS.fonts.display,
                fontSize: 58,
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
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
