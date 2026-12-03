import React from "react";
import { Database, Sliders } from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { BrandLogo } from "../../ui/logos";
import type { BrandLogoName } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

type ProviderCard = {
  logo: BrandLogoName;
  name: string;
  family: string;
  tone: SemanticTone;
  points: string[];
  badge: string;
};

const PROVIDERS: ProviderCard[] = [
  {
    logo: "openai",
    name: "OpenAI",
    family: "o-series",
    tone: "cyan",
    points: ["Hidden raw CoT + summaries", "Configurable effort levels", "Native search & code tools"],
    badge: "Dedicated + Agentic",
  },
  {
    logo: "deepseek",
    name: "DeepSeek",
    family: "R1 Family",
    tone: "emerald",
    points: ["Open weights & self-hosting", "Visible raw <think> traces", "Public GRPO + distillation"],
    badge: "Open Weights",
  },
  {
    logo: "claude",
    name: "Anthropic",
    family: "Claude Extended",
    tone: "amber",
    points: ["Unified hybrid architecture", "Explicit thinking token cap", "Interleaved tool thinking"],
    badge: "Hybrid Mode",
  },
  {
    logo: "gemini",
    name: "DeepMind",
    family: "Gemini Thinking",
    tone: "cyan",
    points: ["Unified hybrid architecture", "Tunable thinking budgets", "Native multimodal + tools"],
    badge: "Hybrid Mode",
  },
];

export const EcosystemLandscapeChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();

  const c15 = clips[0];
  const c16 = clips[1];
  const c17 = clips[2];

  const b15 = clipRange(c15, chapter.startFrame, 0, 790);
  const b16 = clipRange(c16, chapter.startFrame, b15.end, 850);
  const b17 = clipRange(c17, chapter.startFrame, b16.end, Math.max(300, chapter.durationInFrames - b16.end));

  // P15 cues
  const differentCue = cueFrame(c15, "different", 130, chapter.startFrame);
  const openCue = cueFrame(c15, "Open", 180, chapter.startFrame);
  const summariesCue = cueFrame(c15, "summaries", 500, chapter.startFrame);
  const nativeCue = cueFrame(c15, "native", 650, chapter.startFrame);

  // P16 cues
  const reshapedCue = cueFrame(c16, "reshaped", 70, chapter.startFrame);
  const locallyCue = cueFrame(c16, "locally", 440, chapter.startFrame);
  const anthropicCue = cueFrame(c16, "Anthropic", 490, chapter.startFrame);
  const hybridCue = cueFrame(c16, "hybrid", 620, chapter.startFrame);

  // P17 cues
  const gearCue = cueFrame(c17, "gear", 240, chapter.startFrame);
  const databaseCue = cueFrame(c17, "database", 320, chapter.startFrame);
  const reflexesCue = cueFrame(c17, "reflexes", 590, chapter.startFrame);
  const deliberationCue = cueFrame(c17, "deliberation", 690, chapter.startFrame);

  // Seamless continuous window across P15 + P16 for the 4-column provider matrix!
  const wMatrix = sceneWindow(frame, b15.start, b16.end);
  const w17 = sceneWindow(frame, b17.start, b17.end, { keepAtEnd: true });

  // Active column spotlight logic across P15 -> P16
  const openAiActive = frame >= openCue && frame < reshapedCue;
  const deepSeekActive = frame >= reshapedCue && frame < anthropicCue;
  const hybridActive = frame >= anthropicCue;
  const hybridBracketProg = progressBetween(frame, hybridCue, hybridCue + 24);

  // Beat 17 gear slider position (0 = instant reflex, 1 = deep deliberation)
  const toReflex = progressBetween(frame, reflexesCue, reflexesCue + 24);
  const toDelib = progressBetween(frame, deliberationCue, deliberationCue + 36);
  const sliderPos = interpolate(toDelib, [0, 1], [interpolate(toReflex, [0, 1], [0.5, 0.14]), 0.88]);
  const knobX = interpolate(sliderPos, [0, 1], [210, 1390]);

  return (
    <Stage chapterIndex="05" chapterTitle="The Reasoning Landscape" tone="cyan">
      {/* Beat 15 SFX */}
      <Sfx name="slide" from={differentCue} durationInFrames={28} volume={0.22} />
      <Sfx name="pop-in" from={openCue} volume={0.26} />
      <Sfx name="click-subtle" from={summariesCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={nativeCue} volume={0.28} />

      {/* Beat 16 SFX */}
      <Sfx name="pop-in" from={reshapedCue} volume={0.26} />
      <Sfx name="click-subtle" from={locallyCue} volume={0.26} />
      <Sfx name="toggle-on" from={anthropicCue} durationInFrames={32} volume={0.24} />
      <Sfx name="magnetic-snap" from={hybridCue} volume={0.28} />

      {/* Beat 17 SFX */}
      <Sfx name="slide" from={gearCue} durationInFrames={28} volume={0.22} />
      <Sfx name="pop-in" from={databaseCue} volume={0.26} />
      <Sfx name="click-subtle" from={reflexesCue} volume={0.26} />
      <Sfx name="chime-positive" from={deliberationCue} durationInFrames={42} volume={0.26} />

      {/* ================================================================= */}
      {/* BEATS 15–16: CONTINUOUS 4-COLUMN PROVIDER ARCHITECTURE MATRIX     */}
      {/* ================================================================= */}
      <SceneBeat window={wMatrix}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "center", gap: 26 }}>
          {/* Shared Unified Hybrid Mode Top Bracket over Columns 3 & 4 */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28, height: 64, alignItems: "end" }}>
            <div
              style={{
                gridColumn: "3 / 5",
                opacity: hybridBracketProg,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill tone="cyan" size="md">
                  UNIFIED HYBRID MODE · THINKING: ON / OFF
                </Pill>
              </div>
              <div
                style={{
                  width: "92%",
                  height: 12,
                  borderTop: `2.5px solid ${TOKENS.colors.accent}`,
                  borderLeft: `2.5px solid ${TOKENS.colors.accent}`,
                  borderRight: `2.5px solid ${TOKENS.colors.accent}`,
                  borderRadius: "10px 10px 0 0",
                }}
              />
            </div>
          </div>

          {/* 4 Provider Columns (all calmly visible from beat start, active column glows) */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 28, alignItems: "stretch" }}>
            {PROVIDERS.map((p, idx) => {
              const isActive =
                (idx === 0 && openAiActive) ||
                (idx === 1 && deepSeekActive) ||
                ((idx === 2 || idx === 3) && hybridActive);
              const t = TONE_STYLES[p.tone];

              return (
                <div
                  key={p.name}
                  style={{
                    padding: "30px 26px",
                    borderRadius: 24,
                    backgroundColor: isActive ? TOKENS.colors.surface : "rgba(23, 33, 56, 0.65)",
                    border: `2px solid ${isActive ? t.main : TOKENS.colors.border}`,
                    boxShadow: isActive ? `0 0 42px ${t.glow}, 0 22px 44px rgba(0,0,0,0.45)` : "none",
                    opacity: isActive ? 1 : 0.48,
                    transform: `translateY(${isActive ? -8 : 0}px)`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    gap: 24,
                    minHeight: 540,
                  }}
                >
                  <div>
                    <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
                      <BrandLogo name={p.logo} size={46} badge tone={isActive ? p.tone : "neutral"} />
                      <div>
                        <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                          {p.name}
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 700, color: t.main }}>
                          {p.family}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 22 }}>
                      {p.points.map((pt, ptIdx) => {
                        const subHighlight =
                          (idx === 0 && ptIdx === 0 && frame >= summariesCue) ||
                          (idx === 0 && ptIdx === 2 && frame >= nativeCue) ||
                          (idx === 1 && ptIdx === 0 && frame >= locallyCue) ||
                          ((idx === 2 || idx === 3) && ptIdx === 0 && frame >= hybridCue);

                        return (
                          <div
                            key={pt}
                            style={{
                              padding: "12px 14px",
                              borderRadius: 12,
                              backgroundColor: subHighlight ? t.bg : "rgba(255,255,255,0.03)",
                              border: `1px solid ${subHighlight ? t.border : TOKENS.colors.border}`,
                              fontSize: 19,
                              lineHeight: 1.35,
                              color: isActive ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                              fontWeight: subHighlight ? 700 : 500,
                            }}
                          >
                            {pt}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <Pill tone={isActive ? p.tone : "neutral"} size="sm">
                      {p.badge}
                    </Pill>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 17: CONVERGENCE — COGNITIVE GEAR RAIL (Spacious Title Beat)  */}
      {/* ================================================================= */}
      <SceneBeat window={w17}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 48 }}>
          <SectionTitle title="Reasoning Is Becoming a Tunable Gear" tone="cyan" align="center" />

          {/* Open-Canvas Minimalist Cognitive Gear Rail SVG */}
          <svg width={1600} height={240} viewBox="0 0 1600 240">
            <defs>
              <linearGradient id="gearRailGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={TOKENS.colors.accentWarm} />
                <stop offset="50%" stopColor={TOKENS.colors.accent} />
                <stop offset="100%" stopColor={TOKENS.colors.accentEmerald} />
              </linearGradient>
            </defs>

            {/* Rail Track */}
            <rect x={160} y={102} width={1280} height={26} rx={13} fill="rgba(255,255,255,0.08)" stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
            <rect x={160} y={102} width={Math.max(40, knobX - 160)} height={26} rx={13} fill="url(#gearRailGrad)" />

            {/* Tick Marks */}
            {[
              { x: 210, label: "INSTANT REFLEX", sub: "System 1 · Default", color: TOKENS.colors.accentWarm },
              { x: 800, label: "LIGHT THINKING", sub: "Moderate Budget", color: TOKENS.colors.accent },
              { x: 1390, label: "DEEP DELIBERATION", sub: "System 2 · On Demand", color: TOKENS.colors.accentEmerald },
            ].map((tick) => (
              <g key={tick.label}>
                <circle cx={tick.x} cy={115} r={8} fill={tick.color} />
                <text x={tick.x} y={64} textAnchor="middle" fill={tick.color} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                  {tick.label}
                </text>
                <text x={tick.x} y={178} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                  {tick.sub}
                </text>
              </g>
            ))}

            {/* Sliding Knob */}
            <circle cx={knobX} cy={115} r={34} fill={TOKENS.colors.surfaceElevated} stroke={TOKENS.colors.textPrimary} strokeWidth={5} />
            <circle cx={knobX} cy={115} r={12} fill={TOKENS.colors.accent} />
          </svg>

          {/* Database Query Planner Analogy Callout */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 20,
              padding: "22px 34px",
              borderRadius: 22,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${frame >= databaseCue ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
              opacity: 0.35 + fadeIn(frame, databaseCue, 14) * 0.65,
            }}
          >
            <Database size={32} color={TOKENS.colors.accent} />
            <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 24, color: TOKENS.colors.textPrimary }}>
              Like a database query planner:
            </span>
            <Pill tone="amber" size="sm">
              Index Scan (Fast)
            </Pill>
            <Sliders size={22} color={TOKENS.colors.textMuted} />
            <Pill tone="emerald" size="sm">
              Full Join (Deep)
            </Pill>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
