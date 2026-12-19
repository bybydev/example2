import React from "react";
import { Braces, Check, ShieldCheck, TriangleAlert } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

type CodeRowProps = {
  indent?: number;
  children: React.ReactNode;
  highlightTone?: SemanticTone;
  highlight?: number;
  size?: number;
};

const CodeRow: React.FC<CodeRowProps> = ({
  indent = 0,
  children,
  highlightTone = "cyan",
  highlight = 0,
  size = 19,
}) => {
  const t = TONE_STYLES[highlightTone];
  const active = highlight > 0.02;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        minHeight: 31,
        paddingLeft: 10 + indent * 24,
        paddingRight: 12,
        borderRadius: 8,
        borderLeft: `3px solid ${active ? t.main : "transparent"}`,
        backgroundColor: active ? t.bg : "transparent",
        boxShadow: active ? `0 0 18px ${t.glow}` : "none",
        fontFamily: TOKENS.fonts.mono,
        fontSize: size,
        fontWeight: 600,
        lineHeight: 1.58,
        color: TOKENS.colors.textPrimary,
        whiteSpace: "pre",
      }}
    >
      {children}
    </div>
  );
};

const JsonKey: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: TOKENS.colors.accent }}>{children}</span>
);
const JsonStr: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: TOKENS.colors.accentEmerald }}>{children}</span>
);
const JsonPunct: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span style={{ color: TOKENS.colors.textMuted }}>{children}</span>
);

const VALIDATOR_CHECKS = ["type", "required", "enum"];

export const AnatomyChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip4 = clips[0];
  const clip5 = clips[1];
  const beat4 = clipRange(clip4, chapter.startFrame, 0, 933);
  const beat5 = clipRange(clip5, chapter.startFrame, 933, 967);

  const w4 = sceneWindow(frame, beat4.start, beat4.end, { fadeInFrames: 0 });
  const w5 = sceneWindow(frame, beat5.start, beat5.end, {
    fadeInFrames: 8,
    keepAtEnd: true,
  });

  // Paragraph 4 cues
  const definitionCue = cueFrame(clip4, "definition", 47, chapter.startFrame);
  const descriptionCue = cueFrame(clip4, "description", 315, chapter.startFrame);
  const requiredCue = cueFrame(clip4, "required", 568, chapter.startFrame);
  const enumsCue = cueFrame(clip4, "enums", 633, chapter.startFrame);
  const strictCue = cueFrame(clip4, "strict", 750, chapter.startFrame);
  const contractCue = cueFrame(clip4, "contract", 854, chapter.startFrame);
  const validateCue = cueFrame(clip4, "validate", 890, chapter.startFrame);

  const defP = springAt(frame, fps, definitionCue, { damping: 18, stiffness: 140 });
  const descP = springAt(frame, fps, descriptionCue, { damping: 17, stiffness: 150 });
  const markerP = progressBetween(frame, descriptionCue + 4, descriptionCue + 26);
  const reqP = springAt(frame, fps, requiredCue, { damping: 16, stiffness: 155 });
  const enumP = springAt(frame, fps, enumsCue, { damping: 15, stiffness: 170 });
  const strictP = springAt(frame, fps, strictCue, { damping: 16, stiffness: 155 });
  const gateP = springAt(frame, fps, contractCue, { damping: 17, stiffness: 145 });
  const validateArrowP = progressBetween(frame, validateCue + 2, validateCue + 12);
  const panelGlow = 0.35 + 0.65 * Math.max(defP, 0.25 + 0.15 * Math.sin(frame * 0.08));

  // Paragraph 5 cues
  const structuredCue = cueFrame(clip5, "structured", 1029, chapter.startFrame);
  const malformedCue = cueFrame(clip5, "malformed", 1315, chapter.startFrame);
  const validatesCue = cueFrame(clip5, "validates", 1402, chapter.startFrame);
  const identifierCue = cueFrame(clip5, "identifier", 628, chapter.startFrame, 1);
  const errorCue = cueFrame(clip5, "error", 1781, chapter.startFrame);

  const structuredP = springAt(frame, fps, structuredCue, { damping: 17, stiffness: 155 });
  const malformedP = springAt(frame, fps, malformedCue, { damping: 15, stiffness: 170 });
  const validatesP = springAt(frame, fps, validatesCue, { damping: 16, stiffness: 150 });
  const gateDraw = progressBetween(frame, validatesCue, validatesCue + 24);
  const cardToGateP = progressBetween(frame, validatesCue + 4, validatesCue + 26);
  const errorP = springAt(frame, fps, errorCue, { damping: 17, stiffness: 150 });
  const errorLinkP = progressBetween(frame, errorCue, errorCue + 18);
  const retryP = progressBetween(frame, errorCue + 14, errorCue + 42);
  const malformedFlash =
    malformedP > 0 && frame < malformedCue + 46
      ? 0.45 + 0.55 * Math.abs(Math.sin((frame - malformedCue) * 0.85))
      : 1;
  const tokenGlow = 0.55 + 0.45 * Math.sin(frame * 0.11);
  const gateBreath = frame > validatesCue + 24 ? Math.sin((frame - validatesCue) * 0.085) : 0;
  const identifierEmphasis =
    frame >= identifierCue
      ? (0.5 + 0.5 * Math.sin((frame - identifierCue) * 0.16)) * (1 - errorP)
      : 0;

  const gateCircleRadius = 92;
  const gateCircumference = 2 * Math.PI * gateCircleRadius;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* Paragraph 4 SFX */}
      <Sfx name="slide" from={definitionCue} volume={0.24} />
      <Sfx name="marker-draw" from={descriptionCue} volume={0.24} />
      <Sfx name="pop-in" from={requiredCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={enumsCue} volume={0.26} />
      <Sfx name="success-ding" from={strictCue} volume={0.24} />
      <Sfx name="data-blip" from={contractCue} volume={0.24} />
      {/* Paragraph 5 SFX */}
      <Sfx name="slide" from={structuredCue} volume={0.24} />
      <Sfx name="glitch-short" from={malformedCue} volume={0.24} durationInFrames={22} />
      <Sfx name="magnetic-snap" from={validatesCue} volume={0.27} />
      <Sfx name="pop-in" from={errorCue} volume={0.25} />

      {/* ---------- Paragraph 4: Inside a Tool Definition ---------- */}
      <SceneBeat window={w4}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Code workbench panel */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 78,
              width: 1120,
              height: 824,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 ${26 + panelGlow * 14}px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0,0,0,0.4)`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 20px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ display: "flex", gap: 6 }}>
                  <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: TOKENS.colors.accentRose, opacity: 0.75 }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: TOKENS.colors.accentWarm, opacity: 0.75 }} />
                  <span style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: TOKENS.colors.accentEmerald, opacity: 0.75 }} />
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  tools / get_weather.json
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1px solid ${TONE_STYLES.cyan.border}`,
                  padding: "4px 12px",
                  borderRadius: 999,
                }}
              >
                tool definition
              </span>
            </div>

            <div style={{ padding: "18px 14px", display: "flex", flexDirection: "column", gap: 2 }}>
              <CodeRow size={19}>
                <JsonPunct>{"{"}</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={1}>
                <JsonKey>&quot;type&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <JsonStr>&quot;function&quot;</JsonStr>
                <JsonPunct>,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={1} highlightTone="cyan" highlight={defP}>
                <JsonKey>&quot;name&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <JsonStr>&quot;get_weather&quot;</JsonStr>
                <JsonPunct>,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={1} highlightTone="amber" highlight={descP}>
                <JsonKey>&quot;description&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <JsonStr>&quot;Get the current weather for a city. Use only for weather.&quot;</JsonStr>
                <JsonPunct>,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={1}>
                <JsonKey>&quot;parameters&quot;</JsonKey>
                <JsonPunct>{" : {"}</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={2}>
                <JsonKey>&quot;type&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <JsonStr>&quot;object&quot;</JsonStr>
                <JsonPunct>,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={2}>
                <JsonKey>&quot;properties&quot;</JsonKey>
                <JsonPunct>{" : {"}</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={3} highlightTone="amber" highlight={enumP}>
                <JsonKey>&quot;location&quot;</JsonKey>
                <JsonPunct>{": { "}</JsonPunct>
                <JsonKey>&quot;type&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <JsonStr>&quot;string&quot;</JsonStr>
                <JsonPunct>{" }"} ,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={3} highlightTone="amber" highlight={enumP}>
                <JsonKey>&quot;units&quot;</JsonKey>
                <JsonPunct>{": { "}</JsonPunct>
                <JsonKey>&quot;type&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <JsonStr>&quot;string&quot;</JsonStr>
                <JsonPunct>{", "}</JsonPunct>
                <JsonKey>&quot;enum&quot;</JsonKey>
                <JsonPunct>{": ["}</JsonPunct>
                <JsonStr>&quot;celsius&quot;</JsonStr>
                <JsonPunct>{", "}</JsonPunct>
                <JsonStr>&quot;fahrenheit&quot;</JsonStr>
                <JsonPunct>{"] }"}</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={2}>
                <JsonPunct>{"}, "}</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={2} highlightTone="cyan" highlight={reqP}>
                <JsonKey>&quot;required&quot;</JsonKey>
                <JsonPunct>{": ["}</JsonPunct>
                <JsonStr>&quot;location&quot;</JsonStr>
                <JsonPunct>{", "}</JsonPunct>
                <JsonStr>&quot;units&quot;</JsonStr>
                <JsonPunct>{"]"}</JsonPunct>
                <JsonPunct>,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={2} highlightTone="emerald" highlight={strictP}>
                <JsonKey>&quot;additionalProperties&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <span style={{ color: TOKENS.colors.accentRose }}>false</span>
                <JsonPunct>,</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={1}>
                <JsonPunct>{"}, "}</JsonPunct>
              </CodeRow>
              <CodeRow size={19} indent={1} highlightTone="emerald" highlight={strictP}>
                <JsonKey>&quot;strict&quot;</JsonKey>
                <JsonPunct>{": "}</JsonPunct>
                <span style={{ color: TOKENS.colors.accentEmerald }}>true</span>
              </CodeRow>
              <CodeRow size={19}>
                <JsonPunct>{"}"}</JsonPunct>
              </CodeRow>
            </div>
          </div>

          {/* Right annotation lane */}
          <div
            style={{
              position: "absolute",
              left: 1180,
              top: 78,
              width: 580,
              height: 824,
            }}
          >
            {/* Description note */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 8,
                width: 580,
                height: 146,
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                padding: "16px 22px",
                opacity: descP,
                transform: `translateY(${interpolate(descP, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                DESCRIPTION
              </div>
              <div
                style={{
                  marginTop: 8,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 35,
                  fontWeight: 700,
                  lineHeight: 1.15,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                when to use it, and when not
              </div>
              <div
                style={{
                  marginTop: 10,
                  height: 4,
                  width: `${markerP * 82}%`,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accentWarm,
                  opacity: markerP,
                }}
              />
            </div>

            {/* Required bracket card */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 172,
                width: 580,
                height: 112,
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                padding: "14px 22px",
                opacity: reqP,
                transform: `translateX(${interpolate(reqP, [0, 1], [18, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                REQUIRED FIELDS
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                {["location", "units"].map((field) => (
                  <span
                    key={field}
                    style={{
                      padding: "6px 16px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    {field}
                  </span>
                ))}
              </div>
            </div>

            {/* Enums card */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 302,
                width: 580,
                height: 112,
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                padding: "14px 22px",
                opacity: enumP,
                transform: `scale(${interpolate(enumP, [0, 1], [0.94, 1])})`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                ENUM · FIXED CHOICES
              </div>
              <div style={{ display: "flex", gap: 12 }}>
                {["celsius", "fahrenheit"].map((unit, idx) => (
                  <span
                    key={unit}
                    style={{
                      padding: "6px 16px",
                      borderRadius: 999,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: TOKENS.colors.accentWarm,
                      opacity: fadeIn(frame, enumsCue + idx * 5, 8),
                    }}
                  >
                    {unit}
                  </span>
                ))}
              </div>
            </div>

            {/* Strict mode card */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 432,
                width: 580,
                height: 136,
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                padding: "14px 22px",
                opacity: strictP,
                transform: `translateX(${interpolate(strictP, [0, 1], [18, 0])}px)`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                STRICT MODE
              </div>
              {["additionalProperties: false", "strict: true"].map((line) => (
                <div
                  key={line}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 700,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  <Check size={20} strokeWidth={3} />
                  {line}
                </div>
              ))}
            </div>

            {/* Validator gate node */}
            <div
              style={{
                position: "absolute",
                left: 60,
                top: 622,
                width: 520,
                height: 182,
                borderRadius: 22,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 ${24 + gateP * 18}px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.32)`,
                padding: "18px 24px",
                opacity: gateP,
                transform: `scale(${interpolate(gateP, [0, 1], [0.92, 1])})`,
                display: "flex",
                alignItems: "center",
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <ShieldCheck size={38} color={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  YOUR VALIDATOR
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  schema = the contract
                </div>
                <div style={{ marginTop: 4, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  checked before any code runs
                </div>
              </div>
            </div>

            <svg
              width={580}
              height={824}
              viewBox="0 0 580 824"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
            >
              <SvgLink
                x1={-56}
                y1={712}
                x2={54}
                y2={712}
                progress={validateArrowP}
                tone="emerald"
                strokeWidth={3.5}
                arrow
              />
            </svg>
          </div>

          {/* subtle definition-cue pulse ring around code panel */}
          <div
            style={{
              position: "absolute",
              left: -4,
              top: 74,
              width: 1128,
              height: 832,
              borderRadius: 26,
              border: `2px solid ${TOKENS.colors.accent}`,
              opacity: defP > 0 && defP < 0.98 ? 0.45 * (1 - defP) : 0,
              pointerEvents: "none",
            }}
          />
        </div>
      </SceneBeat>

      {/* ---------- Paragraph 5: A Call Is Just Tokens Until You Validate It ---------- */}
      <SceneBeat window={w5}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Hero tool-call card */}
          <div
            style={{
              position: "absolute",
              left: 280,
              top: 78,
              width: 1200,
              height: 312,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}, 0 18px 40px rgba(0,0,0,0.4)`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 24px",
                backgroundColor: "rgba(255,255,255,0.03)",
                borderBottom: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Braces size={20} color={TOKENS.colors.accent} strokeWidth={2.4} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  model response · generated tokens
                </span>
              </div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  opacity: malformedP,
                  transform: `scale(${interpolate(malformedP, [0, 1], [0.8, 1])})`,
                }}
              >
                <TriangleAlert size={20} color={TOKENS.colors.accentRose} strokeWidth={2.5} />
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  invalid enum
                </span>
              </div>
            </div>

            <div
              style={{
                padding: "12px 30px",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 23,
                fontWeight: 600,
                lineHeight: 1.56,
                color: TOKENS.colors.textPrimary,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div>
                <JsonPunct>{"{"}</JsonPunct>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  {"  "}
                  <JsonKey>&quot;type&quot;</JsonKey>
                  <JsonPunct>{": "}</JsonPunct>
                  <JsonStr>&quot;tool_call&quot;</JsonStr>
                  <JsonPunct>,</JsonPunct>
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  {"  "}
                  <JsonKey>&quot;id&quot;</JsonKey>
                  <JsonPunct>{": "}</JsonPunct>
                  <JsonStr>&quot;call_42&quot;</JsonStr>
                  <JsonPunct>,</JsonPunct>
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    padding: "2px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${
                      identifierEmphasis > 0.4 ? TOKENS.colors.accent : TONE_STYLES.cyan.border
                    }`,
                    boxShadow: `0 0 ${identifierEmphasis * 18}px ${TONE_STYLES.cyan.glow}`,
                    color: TOKENS.colors.accent,
                    opacity: structuredP,
                    transform: `translateX(${interpolate(structuredP, [0, 1], [14, 0])}px) scale(${
                      1 + identifierEmphasis * 0.06
                    })`,
                  }}
                >
                  call identifier
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  {"  "}
                  <JsonKey>&quot;name&quot;</JsonKey>
                  <JsonPunct>{": "}</JsonPunct>
                  <JsonStr>&quot;get_weather&quot;</JsonStr>
                  <JsonPunct>,</JsonPunct>
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    padding: "2px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    color: TOKENS.colors.accent,
                    opacity: structuredP,
                    transform: `translateX(${interpolate(structuredP, [0, 1], [14, 0])}px)`,
                  }}
                >
                  tool name
                </span>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span>
                  {"  "}
                  <JsonKey>&quot;arguments&quot;</JsonKey>
                  <JsonPunct>{" : { "}</JsonPunct>
                  <JsonKey>&quot;location&quot;</JsonKey>
                  <JsonPunct>{": "}</JsonPunct>
                  <JsonStr>&quot;Paris&quot;</JsonStr>
                  <JsonPunct>{", "}</JsonPunct>
                  <JsonKey>&quot;units&quot;</JsonKey>
                  <JsonPunct>{": "}</JsonPunct>
                  <span
                    style={{
                      color: malformedP > 0 ? TOKENS.colors.accentRose : TOKENS.colors.accentEmerald,
                      backgroundColor:
                        malformedP > 0 ? TONE_STYLES.rose.bg : "transparent",
                      borderRadius: 6,
                      padding: "0 6px",
                      opacity: malformedFlash,
                      boxShadow:
                        malformedP > 0 ? `0 0 16px ${TONE_STYLES.rose.glow}` : "none",
                    }}
                  >
                    &quot;kelvin&quot;
                  </span>
                  <JsonPunct>{" }"}</JsonPunct>
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    padding: "2px 12px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1px solid ${TONE_STYLES.amber.border}`,
                    color: TOKENS.colors.accentWarm,
                    opacity: structuredP,
                    transform: `translateX(${interpolate(structuredP, [0, 1], [14, 0])}px)`,
                  }}
                >
                  arguments
                </span>
              </div>
              <div>
                <JsonPunct>{"}"}</JsonPunct>
              </div>
            </div>
          </div>

          {/* Amber generated-token glow wash under the arguments */}
          <div
            style={{
              position: "absolute",
              left: 330,
              top: 320,
              width: 640,
              height: 26,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.accentWarm,
              opacity: 0.14 + tokenGlow * 0.18,
              filter: "blur(12px)",
              pointerEvents: "none",
            }}
          />

          {/* Validation gate ring */}
          <div
            style={{
              position: "absolute",
              left: 880 - 150,
              top: 598 - 150,
              width: 300,
              height: 300,
              opacity: validatesP,
              transform: `scale(${interpolate(validatesP, [0, 1], [0.88, 1]) + gateBreath * 0.018})`,
            }}
          >
            <svg width={300} height={300} viewBox="0 0 300 300" style={{ position: "absolute", inset: 0 }}>
              <circle
                cx={150}
                cy={150}
                r={gateCircleRadius}
                fill="rgba(52, 211, 153, 0.06)"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth={14}
              />
              <circle
                cx={150}
                cy={150}
                r={gateCircleRadius}
                fill="none"
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={14}
                strokeLinecap="round"
                strokeDasharray={gateCircumference}
                strokeDashoffset={gateCircumference * (1 - gateDraw)}
                transform="rotate(-90 150 150)"
                style={{ filter: `drop-shadow(0 0 10px ${TONE_STYLES.emerald.glow})` }}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 4,
              }}
            >
              <ShieldCheck size={42} color={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                VALIDATE
              </span>
              <span style={{ fontSize: 15, color: TOKENS.colors.textSecondary }}>
                before running
              </span>
            </div>
          </div>

          {/* Gate check chips */}
          <div
            style={{
              position: "absolute",
              left: 880,
              top: 770,
              display: "flex",
              gap: 14,
              transform: "translateX(-50%)",
            }}
          >
            {VALIDATOR_CHECKS.map((check, idx) => {
              const p = springAt(frame, fps, validatesCue + 16 + idx * 7, {
                damping: 16,
                stiffness: 170,
              });
              return (
                <span
                  key={check}
                  style={{
                    padding: "7px 16px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [10, 0])}px)`,
                  }}
                >
                  ✓ {check}
                </span>
              );
            })}
          </div>

          {/* SVG links */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
          >
            <SvgLink
              x1={880}
              y1={394}
              x2={880}
              y2={500}
              progress={cardToGateP}
              tone="emerald"
              strokeWidth={4}
              arrow
            />
            <SvgLink
              x1={982}
              y1={598}
              x2={1116}
              y2={598}
              progress={errorLinkP}
              tone="emerald"
              strokeWidth={3.5}
              dashed
              arrow
            />
            <SvgPathDraw
              d="M 1660 446 C 1654 410, 1568 398, 1494 398"
              progress={retryP}
              tone="cyan"
              strokeWidth={3.5}
            />
            <polygon
              points="1494,398 1510,391 1508,406"
              fill={TOKENS.colors.accent}
              opacity={retryP > 0.9 ? 1 : 0}
            />
          </svg>

          {/* Error tool_result packet */}
          <div
            style={{
              position: "absolute",
              left: 1120,
              top: 452,
              width: 600,
              opacity: errorP,
              transform: `translateX(${interpolate(errorP, [0, 1], [28, 0])}px)`,
            }}
          >
            <div
              style={{
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.36)`,
                padding: "14px 20px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  tool_result · tool_call_id: call_42
                </span>
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  lineHeight: 1.5,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                <JsonPunct>{"{ "}</JsonPunct>
                <JsonStr>&quot;content&quot;</JsonStr>
                <JsonPunct>{": "}</JsonPunct>
                <span style={{ color: TOKENS.colors.accentWarm }}>
                  &quot;Invalid unit: kelvin, use celsius or fahrenheit&quot;
                </span>
                <JsonPunct>{" }"}</JsonPunct>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 17,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Clean error message → the model can fix the call next turn.
              </div>
            </div>
          </div>

          {/* Retry caption */}
          <div
            style={{
              position: "absolute",
              left: 1140,
              top: 408,
              opacity: fadeIn(frame, errorCue + 30, 12),
            }}
          >
            <span
              style={{
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TOKENS.colors.accent,
              }}
            >
              retry with &quot;units&quot;: &quot;celsius&quot;
            </span>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
