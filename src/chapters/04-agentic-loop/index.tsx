import React from "react";
import {
  Brain,
  CheckCircle2,
  Clock,
  FileText,
  Shield,
  Terminal,
  Wrench,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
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

type LoopNodeProps = {
  tag: string;
  title: string;
  subtitle: string;
  tone: SemanticTone;
  icon: React.ReactNode;
  style?: React.CSSProperties;
  glow?: number;
  opacity?: number;
  scale?: number;
};

const LoopNode: React.FC<LoopNodeProps> = ({
  tag,
  title,
  subtitle,
  tone,
  icon,
  style,
  glow = 0,
  opacity = 1,
  scale = 1,
}) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        position: "absolute",
        borderRadius: 18,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        boxShadow: `0 0 ${14 + glow * 26}px ${t.glow}, 0 12px 26px rgba(0,0,0,0.3)`,
        padding: "13px 16px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 3,
        opacity,
        transform: `scale(${scale})`,
        ...style,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ display: "inline-flex", flexShrink: 0 }}>{icon}</span>
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 12,
            fontWeight: 800,
            letterSpacing: "0.09em",
            color: t.main,
          }}
        >
          {tag}
        </span>
      </div>
      <div
        style={{
          fontFamily: TOKENS.fonts.display,
          fontSize: 22,
          fontWeight: 700,
          lineHeight: 1.15,
          color: TOKENS.colors.textPrimary,
        }}
      >
        {title}
      </div>
      <div style={{ fontSize: 14.5, lineHeight: 1.3, color: TOKENS.colors.textSecondary }}>
        {subtitle}
      </div>
    </div>
  );
};

const MINI_NODES = [
  { tag: "MODEL", x: 320, y: 142, w: 280 },
  { tag: "TOOL CALL", x: 586, y: 352, w: 216 },
  { tag: "YOUR APP", x: 330, y: 556, w: 260 },
  { tag: "TOOL RESULT", x: 116, y: 352, w: 224 },
];

const HISTORY_PILLS = [
  { label: "user", tone: "cyan" as const },
  { label: "assistant · tool_call", tone: "amber" as const },
  { label: "tool_result", tone: "emerald" as const },
  { label: "assistant", tone: "cyan" as const },
];

const PARALLEL_CALLS = ["call_1", "call_2", "call_3"];

export const AgenticLoopChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip6 = clips[0];
  const clip7 = clips[1];
  const beat6 = clipRange(clip6, chapter.startFrame, 0, 964);
  const beat7 = clipRange(clip7, chapter.startFrame, 964, 965);

  const w6 = sceneWindow(frame, beat6.start, beat6.end, { fadeInFrames: 0 });
  const w7 = sceneWindow(frame, beat7.start, beat7.end, {
    fadeInFrames: 8,
    keepAtEnd: true,
  });

  // Paragraph 6 cues
  const motionCue = cueFrame(clip6, "motion", 44, chapter.startFrame);
  const promptCue = cueFrame(clip6, "prompt", 135, chapter.startFrame);
  const collectCue = cueFrame(clip6, "collect", 320, chapter.startFrame);
  const finalCue = cueFrame(clip6, "final", 509, chapter.startFrame);
  const providerCue = cueFrame(clip6, "provider", 607, chapter.startFrame);
  const openaiCue = cueFrame(clip6, "OpenAI", 782, chapter.startFrame);
  const geminiCue = cueFrame(clip6, "Gemini", 863, chapter.startFrame);
  const anthropicCue = providerCue + 51;

  const ringP = progressBetween(frame, motionCue, motionCue + 52);
  const promptP = springAt(frame, fps, promptCue, { damping: 17, stiffness: 140 });
  const modelP = springAt(frame, fps, promptCue + 10, { damping: 17, stiffness: 140 });
  const toolCallP = springAt(frame, fps, promptCue + 22, { damping: 17, stiffness: 140 });
  const link1P = progressBetween(frame, promptCue + 14, promptCue + 30);
  const link2P = progressBetween(frame, promptCue + 26, promptCue + 44);
  const packet1P = progressBetween(frame, promptCue + 28, promptCue + 54);
  const packet2P = progressBetween(frame, promptCue + 54, promptCue + 82);

  const appP = springAt(frame, fps, collectCue, { damping: 17, stiffness: 140 });
  const resultP = springAt(frame, fps, collectCue + 8, { damping: 17, stiffness: 140 });
  const link3P = progressBetween(frame, collectCue + 2, collectCue + 18);
  const link4P = progressBetween(frame, collectCue + 4, collectCue + 20);
  const link5P = progressBetween(frame, collectCue + 8, collectCue + 26);
  const packet3P = progressBetween(frame, collectCue + 16, collectCue + 42);
  const packet4P = progressBetween(frame, collectCue + 44, collectCue + 80);
  const appPulse =
    frame >= collectCue ? 0.45 + 0.55 * Math.abs(Math.sin((frame - collectCue) * 0.16)) : 0;

  const exitLinkP = progressBetween(frame, finalCue, finalCue + 22);
  const finalP = springAt(frame, fps, finalCue + 6, { damping: 16, stiffness: 145 });
  const exitPacketP = progressBetween(frame, finalCue + 10, finalCue + 38);
  const providerRowP = fadeIn(frame, providerCue, 12);
  const anthropicP = springAt(frame, fps, anthropicCue, { damping: 16, stiffness: 160 });
  const openaiP = springAt(frame, fps, openaiCue, { damping: 16, stiffness: 160 });
  const geminiP = springAt(frame, fps, geminiCue, { damping: 16, stiffness: 160 });

  // Paragraph 7 cues
  const capCue = cueFrame(clip7, "Cap", 193, chapter.startFrame);
  const timeoutCue = cueFrame(clip7, "timeout", 293, chapter.startFrame);
  const failuresCue = cueFrame(clip7, "failures", 437, chapter.startFrame);
  const conversationCue = cueFrame(clip7, "conversation", 580, chapter.startFrame);
  const parallelCue = cueFrame(clip7, "parallel", 823, chapter.startFrame);

  const timeoutP = springAt(frame, fps, capCue + 6, { damping: 16, stiffness: 150 });
  const stopwatchP = progressBetween(frame, timeoutCue, timeoutCue + 30);
  const trackGlideP = progressBetween(frame, capCue - 18, capCue + 12);
  const trackShift = interpolate(trackGlideP, [0, 1], [420, 0]);
  const failuresP = springAt(frame, fps, failuresCue, { damping: 17, stiffness: 145 });
  const convertP = progressBetween(frame, failuresCue + 18, failuresCue + 46);
  const conversationP = springAt(frame, fps, conversationCue, { damping: 18, stiffness: 130 });
  const ribbonSlide = progressBetween(frame, conversationCue, conversationCue + 26);
  const parallelP = springAt(frame, fps, parallelCue, { damping: 17, stiffness: 150 });
  const loopPulse = 0.55 + 0.45 * Math.sin(frame * 0.12);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      {/* Paragraph 6 SFX */}
      <Sfx name="riser-short" from={motionCue} volume={0.22} durationInFrames={28} />
      <Sfx name="slide" from={promptCue} volume={0.24} />
      <Sfx name="data-blip" from={collectCue} volume={0.26} />
      <Sfx name="success-ding" from={finalCue} volume={0.24} />
      {/* Paragraph 7 SFX */}
      <Sfx name="clock-tick" from={timeoutCue} volume={0.22} durationInFrames={26} />
      <Sfx name="error-buzz" from={failuresCue} volume={0.18} durationInFrames={16} />
      <Sfx name="page-turn" from={conversationCue} volume={0.24} />
      <Sfx name="swish" from={parallelCue} volume={0.22} />

      {/* ---------- Paragraph 6: Five Beats, One Shape ---------- */}
      <SceneBeat window={w6}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Orbital scaffold + progress ring */}
          <svg
            width={1760}
            height={972}
            viewBox="0 0 1760 972"
            style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
          >
            <ellipse
              cx={770}
              cy={480}
              rx={565}
              ry={350}
              fill="none"
              stroke="rgba(168,184,206,0.2)"
              strokeWidth={2}
              strokeDasharray="8 12"
            />
            <ellipse
              cx={770}
              cy={480}
              rx={565}
              ry={350}
              fill="none"
              stroke={TOKENS.colors.accent}
              strokeWidth={3}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - ringP}
              opacity={0.55}
            />
            {/* Connectors */}
            <SvgLink x1={400} y1={430} x2={580} y2={180} progress={link1P} tone="cyan" strokeWidth={3.5} arrow />
            <SvgLink x1={940} y1={190} x2={1180} y2={396} progress={link2P} tone="amber" strokeWidth={3.5} arrow />
            <SvgLink x1={1290} y1={528} x2={1190} y2={672} progress={link3P} tone="amber" strokeWidth={3.5} arrow />
            <SvgLink x1={960} y1={738} x2={680} y2={738} progress={link4P} tone="emerald" strokeWidth={3.5} arrow />
            <SvgLink x1={620} y1={672} x2={640} y2={232} progress={link5P} tone="emerald" strokeWidth={3.5} arrow />
            <SvgLink x1={940} y1={162} x2={1360} y2={162} progress={exitLinkP} tone="cyan" strokeWidth={3.5} arrow />
            {/* Animated packets */}
            <SvgPacket x1={400} y1={430} x2={580} y2={180} progress={packet1P} tone="cyan" radius={8} />
            <SvgPacket x1={940} y1={190} x2={1180} y2={396} progress={packet2P} tone="amber" radius={8} />
            <SvgPacket x1={960} y1={738} x2={680} y2={738} progress={packet3P} tone="emerald" radius={8} />
            <SvgPacket x1={620} y1={672} x2={640} y2={232} progress={packet4P} tone="emerald" radius={8} />
            <SvgPacket x1={940} y1={162} x2={1360} y2={162} progress={exitPacketP} tone="cyan" radius={8} />
          </svg>

          {/* Center label */}
          <div
            style={{
              position: "absolute",
              left: 580,
              top: 438,
              width: 400,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: TOKENS.colors.accent,
              }}
            >
              AGENTIC LOOP
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 46,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              5 beats
            </span>
          </div>

          {/* Prompt + tools */}
          <LoopNode
            tag="01 · PROMPT"
            title="Prompt + tools"
            subtitle="user message + tool list"
            tone="cyan"
            icon={<FileText size={17} color={TOKENS.colors.accent} strokeWidth={2.4} />}
            style={{ left: 100, top: 424, width: 310, height: 132 }}
            opacity={promptP}
            scale={interpolate(promptP, [0, 1], [0.9, 1])}
            glow={promptP}
          />
          {/* Model */}
          <LoopNode
            tag="02 · MODEL"
            title="Model decides"
            subtitle="text reply or tool call"
            tone="cyan"
            icon={<Brain size={17} color={TOKENS.colors.accent} strokeWidth={2.4} />}
            style={{ left: 580, top: 96, width: 360, height: 132 }}
            opacity={modelP}
            scale={interpolate(modelP, [0, 1], [0.9, 1])}
            glow={modelP * (0.7 + 0.3 * loopPulse)}
          />
          {/* Tool call */}
          <LoopNode
            tag="03 · TOOL CALL"
            title="Structured call"
            subtitle="name · id · arguments"
            tone="amber"
            icon={<Wrench size={17} color={TOKENS.colors.accentWarm} strokeWidth={2.4} />}
            style={{ left: 1110, top: 396, width: 340, height: 132 }}
            opacity={toolCallP}
            scale={interpolate(toolCallP, [0, 1], [0.9, 1])}
            glow={toolCallP}
          />
          {/* Your app */}
          <LoopNode
            tag="04 · YOUR APP"
            title="Runs real code"
            subtitle="collects each output"
            tone="emerald"
            icon={<Terminal size={17} color={TOKENS.colors.accentEmerald} strokeWidth={2.4} />}
            style={{ left: 960, top: 672, width: 340, height: 132 }}
            opacity={appP}
            scale={interpolate(appP, [0, 1], [0.9, 1])}
            glow={appPulse * appP}
          />
          {/* Tool result */}
          <LoopNode
            tag="05 · TOOL RESULT"
            title="Outputs + call ids"
            subtitle="sent back to the model"
            tone="emerald"
            icon={<CheckCircle2 size={17} color={TOKENS.colors.accentEmerald} strokeWidth={2.4} />}
            style={{ left: 340, top: 672, width: 340, height: 132 }}
            opacity={resultP}
            scale={interpolate(resultP, [0, 1], [0.9, 1])}
            glow={resultP}
          />
          {/* Final answer bubble */}
          <LoopNode
            tag="EXIT BRANCH"
            title="Final answer"
            subtitle="or another round of calls"
            tone="cyan"
            icon={<CheckCircle2 size={17} color={TOKENS.colors.accent} strokeWidth={2.4} />}
            style={{ left: 1360, top: 96, width: 350, height: 132 }}
            opacity={finalP}
            scale={interpolate(finalP, [0, 1], [0.88, 1])}
            glow={finalP}
          />

          {/* Provider alignment row */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 850,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 22,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.12em",
                color: TOKENS.colors.textSecondary,
                opacity: providerRowP,
              }}
            >
              SAME SHAPE
            </span>
            <div
              style={{
                opacity: anthropicP,
                transform: `translateY(${interpolate(anthropicP, [0, 1], [12, 0])}px)`,
              }}
            >
              <BrandChip name="anthropic" label="Anthropic" size={22} tone="amber" />
            </div>
            <div
              style={{
                opacity: openaiP,
                transform: `translateY(${interpolate(openaiP, [0, 1], [12, 0])}px)`,
              }}
            >
              <BrandChip name="openai" label="OpenAI" size={22} tone="emerald" />
            </div>
            <div
              style={{
                opacity: geminiP,
                transform: `translateY(${interpolate(geminiP, [0, 1], [12, 0])}px)`,
              }}
            >
              <BrandChip name="gemini" label="Gemini" size={22} tone="cyan" />
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ---------- Paragraph 7: Guardrails Around the Loop ---------- */}
      <SceneBeat window={w7}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Bounded loop track — starts centered, glides left when "Cap" lands */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateX(${trackShift}px)`,
            }}
          >
            {/* Track box */}
            <div
              style={{
                position: "absolute",
                left: 100,
                top: 100,
                width: 720,
                height: 640,
                borderRadius: 34,
                border: `2px dashed ${TONE_STYLES.cyan.border}`,
                backgroundColor: "rgba(28, 40, 66, 0.42)",
                boxShadow: `0 0 ${20 + loopPulse * 12}px rgba(56,189,248,0.14)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 126,
                top: 120,
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              max rounds · 6 / 8
            </div>
            <div
              style={{
                position: "absolute",
                left: 565,
                top: 120,
                padding: "7px 16px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
              }}
            >
              task deadline · 30s
            </div>

            {/* Mini loop nodes */}
            {MINI_NODES.map((node) => {
              const isModel = node.tag === "MODEL";
              const isCall = node.tag === "TOOL CALL";
              const isApp = node.tag === "YOUR APP";
              const active = isModel || isCall || isApp;
              return (
                <div
                  key={node.tag}
                  style={{
                    position: "absolute",
                    left: node.x,
                    top: node.y,
                    width: node.w,
                    height: 82,
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${
                      isApp
                        ? TONE_STYLES.emerald.border
                        : isCall
                          ? TONE_STYLES.amber.border
                          : TONE_STYLES.cyan.border
                    }`,
                    boxShadow: active
                      ? `0 0 ${10 + loopPulse * 12}px ${
                          isApp
                            ? TONE_STYLES.emerald.glow
                            : isCall
                              ? TONE_STYLES.amber.glow
                              : TONE_STYLES.cyan.glow
                        }`
                      : "none",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 3,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      letterSpacing: "0.06em",
                      color: isApp
                        ? TOKENS.colors.accentEmerald
                        : isCall
                          ? TOKENS.colors.accentWarm
                          : TOKENS.colors.accent,
                    }}
                  >
                    {node.tag}
                  </span>
                  <span style={{ fontSize: 13.5, color: TOKENS.colors.textSecondary }}>
                    {isModel
                      ? "next step"
                      : isCall
                        ? "tool_call"
                        : isApp
                          ? "validate · run"
                          : "tool_result"}
                  </span>
                </div>
              );
            })}

            {/* Mini loop connectors */}
            <svg
              width={1760}
              height={972}
              viewBox="0 0 1760 972"
              style={{ position: "absolute", inset: 0, overflow: "visible", pointerEvents: "none" }}
            >
              <SvgLink x1={600} y1={190} x2={700} y2={348} progress={1} tone="cyan" strokeWidth={3} arrow />
              <SvgLink x1={690} y1={434} x2={520} y2={552} progress={1} tone="amber" strokeWidth={3} arrow />
              <SvgLink x1={330} y1={600} x2={240} y2={440} progress={1} tone="emerald" strokeWidth={3} arrow />
              <SvgLink x1={340} y1={380} x2={360} y2={230} progress={1} tone="emerald" strokeWidth={3} arrow />
            </svg>
          </div>

          {/* Timeout stopwatch panel */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 100,
              width: 800,
              height: 262,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 26px ${TONE_STYLES.cyan.glow}, 0 14px 32px rgba(0,0,0,0.3)`,
              opacity: timeoutP,
              transform: `translateY(${interpolate(timeoutP, [0, 1], [18, 0])}px)`,
              display: "flex",
              alignItems: "center",
              gap: 26,
              padding: "22px 30px",
            }}
          >
            <div style={{ position: "relative", width: 176, height: 176, flexShrink: 0 }}>
              <svg width={176} height={176} viewBox="0 0 176 176">
                <circle cx={88} cy={88} r={72} fill="none" stroke="rgba(255,255,255,0.09)" strokeWidth={12} />
                <circle
                  cx={88}
                  cy={88}
                  r={72}
                  fill="none"
                  stroke={TOKENS.colors.accent}
                  strokeWidth={12}
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 72}
                  strokeDashoffset={2 * Math.PI * 72 * (1 - stopwatchP)}
                  transform="rotate(-90 88 88)"
                />
              </svg>
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Clock size={42} color={TOKENS.colors.accent} strokeWidth={2.2} />
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accent,
                }}
              >
                PER-CALL TIMEOUT
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Every tool call has a stopwatch
              </div>
              <div style={{ marginTop: 6, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                Cap rounds and total task time too.
              </div>
            </div>
          </div>

          {/* Failures → structured tool_result panel */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 382,
              width: 800,
              height: 216,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              boxShadow: `0 0 24px ${TONE_STYLES.emerald.glow}, 0 14px 30px rgba(0,0,0,0.3)`,
              opacity: failuresP,
              transform: `translateY(${interpolate(failuresP, [0, 1], [18, 0])}px)`,
              padding: "20px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 12,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              FAILURES → STRUCTURED TOOL RESULT
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
              <div
                style={{
                  flex: 1,
                  padding: "12px 18px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                  opacity: 1 - convertP * 0.55,
                }}
              >
                throw Error(&quot;boom&quot;)
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 800,
                  color: TOKENS.colors.textMuted,
                }}
              >
                →
              </span>
              <div
                style={{
                  flex: 1.25,
                  padding: "12px 18px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: convertP,
                  transform: `translateX(${interpolate(convertP, [0, 1], [-14, 0])}px)`,
                }}
              >
                {"{ error: "}
                <span style={{ color: TOKENS.colors.accentWarm }}>&quot;timeout&quot;</span>
                {" } → model"}
              </div>
            </div>
            <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
              No uncaught exceptions. Return the failure as a tool result.
            </div>
          </div>

          {/* Parallel calls panel */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 622,
              width: 800,
              height: 148,
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TONE_STYLES.amber.border}`,
              opacity: parallelP,
              transform: `translateY(${interpolate(parallelP, [0, 1], [16, 0])}px)`,
              padding: "14px 26px",
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div style={{ width: 168 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                PARALLEL CALLS
              </div>
              <div style={{ marginTop: 4, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                one response, many ids
              </div>
            </div>
            <div style={{ display: "flex", gap: 14, flex: 1 }}>
              {PARALLEL_CALLS.map((call, idx) => {
                const p = springAt(frame, fps, parallelCue + idx * 7, {
                  damping: 15,
                  stiffness: 170,
                });
                return (
                  <div
                    key={call}
                    style={{
                      flex: 1,
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      textAlign: "center",
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                    }}
                  >
                    {call}
                    <div style={{ fontSize: 13, fontWeight: 600, color: TOKENS.colors.textSecondary }}>
                      result carries id
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Conversation history ribbon */}
          <div
            style={{
              position: "absolute",
              left: 100,
              top: 792,
              width: 1600,
              height: 104,
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: "0 14px 30px rgba(0,0,0,0.32)",
              opacity: conversationP,
              transform: `translateX(${interpolate(ribbonSlide, [0, 1], [-70, 0])}px)`,
              display: "flex",
              alignItems: "center",
              gap: 18,
              padding: "0 26px",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accent,
                whiteSpace: "nowrap",
              }}
            >
              FULL CONVERSATION
            </span>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                flex: 1,
                justifyContent: "center",
              }}
            >
              {HISTORY_PILLS.map((pill, idx) => {
                const t = TONE_STYLES[pill.tone];
                const pillPulse = 0.5 + 0.5 * Math.sin(frame * 0.09 - idx * 1.25);
                return (
                  <React.Fragment key={pill.label}>
                    <span
                      style={{
                        padding: "8px 16px",
                        borderRadius: 999,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        boxShadow: `0 0 ${4 + pillPulse * 14}px ${t.glow}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: t.main,
                        whiteSpace: "nowrap",
                        opacity: fadeIn(frame, conversationCue + 10 + idx * 4, 8),
                        transform: `scale(${1 + pillPulse * 0.025})`,
                      }}
                    >
                      {pill.label}
                    </span>
                    {idx < HISTORY_PILLS.length - 1 ? (
                      <span style={{ fontSize: 20, color: TOKENS.colors.textMuted }}>→</span>
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>
            <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary, whiteSpace: "nowrap" }}>
              preserved
            </span>
          </div>

          {/* Shield strip accent */}
          <div
            style={{
              position: "absolute",
              left: 110,
              top: 756,
              display: "flex",
              alignItems: "center",
              gap: 10,
              opacity: 0.85,
            }}
          >
            <Shield size={18} color={TOKENS.colors.accentEmerald} strokeWidth={2.4} />
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
              bounded loop
            </span>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
