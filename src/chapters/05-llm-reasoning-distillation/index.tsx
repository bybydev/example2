import React from "react";
import { Filter, Lock, Sparkles, X } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { CodePanel, NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat, SectionTitle, StackedBar } from "../../ui/primitives";

const THINK_LINES: CodeLine[] = [
  { text: "<think>", tone: "amber" },
  { text: "1. Factor the cubic equation mod 7.", tone: "neutral" },
  { text: "2. Try root r = 3 → remainder 2.", tone: "neutral" },
  { text: "   Wait — check boundary case r = 5!", tone: "emerald", highlight: true },
  { text: "3. Backtrack & verify polynomial identity:", tone: "cyan" },
  { text: "   (x - 5)(x² + 5x + 3) ≡ 0 (mod 7) ✓", tone: "emerald", highlight: true },
  { text: "</think>", tone: "amber" },
  { text: "Final Answer: x ≡ 5 (mod 7)", tone: "cyan", highlight: true },
];

export const LlmReasoningDistillationChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c10 = clips[0];
  const c11 = clips[1];
  const c12 = clips[2];

  const r10 = clipRange(c10, chapter.startFrame, 0, 1100);
  const r11 = clipRange(c11, chapter.startFrame, r10.end, 1150);
  const r12 = clipRange(c12, chapter.startFrame, r11.end, 1100);

  const w10 = sceneWindow(frame, r10.start, r10.end);
  const w11 = sceneWindow(frame, r11.start, r11.end);
  const w12 = sceneWindow(frame, r12.start, r12.end, { keepAtEnd: true });

  // Beat 10 cues
  const hurdleCue = cueFrame(c10, "hurdle", Math.round(r10.duration * 0.08), chapter.startFrame);
  const endpointCue = cueFrame(c10, "endpoint", Math.round(r10.duration * 0.24), chapter.startFrame);
  const tokenizersCue = cueFrame(c10, "tokenizers", Math.round(r10.duration * 0.36), chapter.startFrame);
  const diverseCue = cueFrame(c10, "diverse", Math.round(r10.duration * 0.56), chapter.startFrame);
  const filterCue = cueFrame(c10, "filter", Math.round(r10.duration * 0.70), chapter.startFrame);
  const syntheticCue = cueFrame(c10, "synthetic", Math.round(r10.duration * 0.85), chapter.startFrame);

  // Beat 11 cues
  const breakthroughCue = cueFrame(c11, "breakthrough", Math.round(r11.duration * 0.10), chapter.startFrame);
  const trajectoriesCue = cueFrame(c11, "trajectories", Math.round(r11.duration * 0.34), chapter.startFrame);
  const correctionsCue = cueFrame(c11, "corrections", Math.round(r11.duration * 0.46), chapter.startFrame);
  const shockedCue = cueFrame(c11, "shocked", Math.round(r11.duration * 0.62), chapter.startFrame);
  const reinforcementCue = cueFrame(c11, "reinforcement", Math.round(r11.duration * 0.76), chapter.startFrame);
  const textbookCue = cueFrame(c11, "textbook", Math.round(r11.duration * 0.90), chapter.startFrame);

  // Beat 12 cues
  const engineCue = cueFrame(c12, "secret", Math.round(r12.duration * 0.10), chapter.startFrame);
  const monolithCue = cueFrame(c12, "monolith", Math.round(r12.duration * 0.24), chapter.startFrame);
  const workhorsesCue = cueFrame(c12, "workhorses", Math.round(r12.duration * 0.36), chapter.startFrame);
  const hardwareCue = cueFrame(c12, "hardware", Math.round(r12.duration * 0.54), chapter.startFrame);
  const trafficCue = cueFrame(c12, "traffic", Math.round(r12.duration * 0.74), chapter.startFrame);
  const siblingCue = cueFrame(c12, "sibling", Math.round(r12.duration * 0.90), chapter.startFrame);

  // Beat 10 anims
  const flow1 = progressBetween(frame, diverseCue, diverseCue + 20);
  const flow2 = progressBetween(frame, filterCue, filterCue + 20);
  const flow3 = progressBetween(frame, syntheticCue, syntheticCue + 20);
  const pktPrompt = pulse(frame, diverseCue + 4, 38);
  const pktClean = pulse(frame, filterCue + 8, 38);

  // Beat 11 anims
  const thinkReveal = progressBetween(frame, trajectoriesCue - 6, correctionsCue + 20);
  const studentsPop = springAt(frame, fps, shockedCue);
  const rlBar = progressBetween(frame, reinforcementCue - 6, reinforcementCue + 18);
  const distillBar = progressBetween(frame, reinforcementCue + 6, reinforcementCue + 30);
  const textbookNote = fadeIn(frame, textbookCue, 14);

  // Beat 12 anims
  const paretoDraw = progressBetween(frame, engineCue, engineCue + 28);
  const arcsDraw = progressBetween(frame, workhorsesCue, workhorsesCue + 24);
  const trafficFill = progressBetween(frame, trafficCue, trafficCue + 24);

  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;
  const emerald = TONE_STYLES.emerald;
  const rose = TONE_STYLES.rose;

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 10 SFX */}
      <Sfx name="thud-low" from={hurdleCue} volume={0.28} />
      <Sfx name="click-subtle" from={endpointCue} volume={0.28} />
      <Sfx name="glitch-short" from={tokenizersCue} volume={0.26} />
      <Sfx name="data-blip" from={diverseCue} volume={0.28} />
      <Sfx name="ping-radar" from={filterCue} durationInFrames={36} volume={0.24} />
      <Sfx name="success-ding" from={syntheticCue} durationInFrames={32} volume={0.28} />

      {/* Beat 11 SFX (trimmed long SFX!) */}
      <Sfx name="pop-in" from={breakthroughCue} volume={0.3} />
      <Sfx name="typing-loop" from={trajectoriesCue} durationInFrames={45} volume={0.18} />
      <Sfx name="marker-draw" from={correctionsCue} volume={0.28} />
      <Sfx name="riser-short" from={shockedCue} durationInFrames={45} volume={0.22} />
      <Sfx name="scale-up" from={reinforcementCue} durationInFrames={36} volume={0.28} />
      <Sfx name="chime-positive" from={textbookCue} durationInFrames={40} volume={0.26} />

      {/* Beat 12 SFX */}
      <Sfx name="pop-in" from={engineCue} volume={0.3} />
      <Sfx name="thud-low" from={monolithCue} volume={0.26} />
      <Sfx name="swish" from={workhorsesCue} volume={0.28} />
      <Sfx name="click-subtle" from={hardwareCue} volume={0.28} />
      <Sfx name="scale-up" from={trafficCue} durationInFrames={34} volume={0.26} />
      <Sfx name="chime-positive" from={siblingCue} durationInFrames={38} volume={0.26} />

      {/* BEAT 10: Black-Box & Synthetic Data Distillation Pipeline (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w10}>
        <div style={{ position: "relative", width: 1760, height: 870 }}>
          {/* Top White-Box Blockers Strip */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 28,
              paddingTop: 18,
              opacity: frame >= hurdleCue ? 1 : 0.4,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 24px",
                borderRadius: 16,
                backgroundColor: frame >= endpointCue ? rose.bg : "rgba(255,255,255,0.03)",
                border: `1.5px solid ${frame >= endpointCue ? rose.main : TOKENS.colors.border}`,
              }}
            >
              <Lock size={22} color={rose.main} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                Commercial API Only
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: rose.main }}>
                (No Raw Logits)
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "14px 24px",
                borderRadius: 16,
                backgroundColor: frame >= tokenizersCue ? rose.bg : "rgba(255,255,255,0.03)",
                border: `1.5px solid ${frame >= tokenizersCue ? rose.main : TOKENS.colors.border}`,
              }}
            >
              <X size={22} color={rose.main} />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                Mismatched Tokenizers
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: rose.main }}>
                [distill][ation] ≠ [dis][til][lation]
              </span>
            </div>
          </div>

          {/* Pipeline Wiring SVG */}
          <svg
            width={1760}
            height={870}
            viewBox="0 0 1760 870"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <SvgLink x1={320} y1={430} x2={445} y2={430} progress={flow1} tone="cyan" strokeWidth={4} arrow />
            <SvgLink x1={765} y1={430} x2={890} y2={430} progress={flow2} tone="amber" strokeWidth={4} arrow />
            {/* Rejected samples falling out of Filter */}
            <SvgLink x1={1050} y1={525} x2={1050} y2={680} progress={flow2} tone="rose" strokeWidth={3} dashed arrow />
            {/* Curated output -> Student SFT */}
            <SvgLink x1={1210} y1={430} x2={1355} y2={430} progress={flow3} tone="emerald" strokeWidth={4} arrow />

            {frame >= diverseCue + 4 ? (
              <SvgPacket x1={320} y1={430} x2={445} y2={430} progress={pktPrompt} tone="cyan" radius={8} label="Prompts" />
            ) : null}
            {frame >= filterCue + 8 ? (
              <SvgPacket x1={1210} y1={430} x2={1355} y2={430} progress={pktClean} tone="emerald" radius={8} label="High-Signal" />
            ) : null}
          </svg>

          {/* 4 Pipeline Nodes */}
          <NodeBox
            title="Diverse Prompts"
            subtitle="50k+ domain & edge-case tasks"
            tag="01 INPUT CORPUS"
            tone="cyan"
            glow={frame >= diverseCue}
            style={{ position: "absolute", left: 20, top: 345, width: 295 }}
          />

          <NodeBox
            title="Black-Box Teacher"
            subtitle="Opaque API · Returns text only"
            tag="02 GENERATE"
            tone="amber"
            glow={frame >= endpointCue}
            style={{ position: "absolute", left: 455, top: 335, width: 305 }}
          >
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8, color: amber.main, fontFamily: TOKENS.fonts.mono, fontSize: 14 }}>
              <Lock size={15} />
              <span>Sequence-Level Distillation</span>
            </div>
          </NodeBox>

          <NodeBox
            title="Quality Filter"
            subtitle="Validators, unit tests & judges"
            tag="03 SIEVE"
            tone="emerald"
            glow={frame >= filterCue}
            dim={frame < filterCue}
            style={{ position: "absolute", left: 895, top: 335, width: 310 }}
          >
            <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8, color: emerald.main, fontFamily: TOKENS.fonts.mono, fontSize: 14 }}>
              <Filter size={15} />
              <span>Keep verified outputs only</span>
            </div>
          </NodeBox>

          <NodeBox
            title="Student SFT"
            subtitle="Trained on clean synthetic text"
            tag="04 FINE-TUNE"
            tone="cyan"
            glow={frame >= syntheticCue}
            dim={frame < syntheticCue}
            style={{ position: "absolute", left: 1365, top: 345, width: 365 }}
          />

          {/* Rejected Dump Pill under Filter */}
          <div
            style={{
              position: "absolute",
              left: 900,
              top: 695,
              width: 300,
              textAlign: "center",
              opacity: flow2,
            }}
          >
            <Pill tone="rose" size="md">
              <X size={17} />
              Weak / Wrong Discarded
            </Pill>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 11: DeepSeek-R1 Reasoning Trace Distillation (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w11}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.08fr 0.92fr",
            gap: 54,
            height: 870,
            alignItems: "center",
          }}
        >
          {/* Left: DeepSeek-R1 Teacher + Live <think> Stream -> Qwen & Llama Students */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <BrandChip name="deepseek" label="DeepSeek-R1 · 671B Reasoning Teacher" size={28} tone="amber" />
              <Pill tone="cyan" size="sm">
                800k CoT Traces
              </Pill>
            </div>

            <CodePanel
              title="reasoning_trajectory.jsonl"
              badge={frame >= correctionsCue ? "Self-Correction Captured ✓" : "Streaming CoT"}
              tone={frame >= correctionsCue ? "emerald" : "cyan"}
              lines={THINK_LINES}
              revealProgress={0.18 + thinkReveal * 0.82}
              fontSize={21}
            />

            {/* Funnel Arrow + Open Student Checkpoints */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 800,
                  color: emerald.main,
                }}
              >
                ↓ SFT ON FULL THINKING TRACES ↓
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  opacity: 0.25 + studentsPop * 0.75,
                  transform: `translateY(${interpolate(studentsPop, [0, 1], [12, 0])}px)`,
                }}
              >
                <BrandChip name="qwen" label="Qwen 1.5B · 7B · 32B" size={24} tone="cyan" />
                <BrandChip name="meta" label="Llama 8B · 70B" size={24} tone="emerald" />
              </div>
            </div>
          </div>

          {/* Right: Small-Model Benchmark Comparison (Distilled CoT vs Direct RL) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 36,
              padding: "24px 0 24px 28px",
              borderLeft: `1px solid ${TOKENS.colors.border}`,
            }}
          >
            <div>
              <Pill tone="emerald" size="sm">
                <Sparkles size={15} />
                THE SURPRISE RESULT
              </Pill>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 42,
                  fontWeight: 700,
                  marginTop: 14,
                  lineHeight: 1.15,
                }}
              >
                Distilling Traces Beat Direct RL on Small Models
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 30 }}>
              <MeterBar
                label="Distilled R1 CoT Traces (Small Student)"
                percent={84 * distillBar}
                tone="emerald"
                valueLabel={frame >= reinforcementCue + 12 ? "84% Pass" : "—"}
                height={34}
              />
              <MeterBar
                label="Direct RL From Scratch (Same Small Model)"
                percent={48 * rlBar}
                tone="amber"
                valueLabel={frame >= reinforcementCue ? "48% Pass" : "—"}
                height={34}
              />
            </div>

            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 40,
                fontWeight: 700,
                color: cyan.main,
                lineHeight: 1.2,
                opacity: 0.2 + textbookNote * 0.8,
              }}
            >
              “Instead of rediscovering math alone, the teacher hands over a worked textbook of cognitive habits.”
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 12: Frontier Lab Fast Tiers Pareto Frontier + 90/10 Router (Single-Line Title, keepAtEnd) */}
      <SceneBeat window={w12}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 870,
          }}
        >
          <SectionTitle title="The Frontier Distillation Lineup" tone="cyan" align="center" />

          {/* Open-Canvas Cost/Latency vs. Capability Scatter Chart */}
          <div style={{ position: "relative", width: 1760, height: 520 }}>
            <svg
              width={1760}
              height={520}
              viewBox="0 0 1760 520"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              {/* Axes */}
              <line x1={160} y1={460} x2={1620} y2={460} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <line x1={160} y1={40} x2={160} y2={460} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <text x={890} y={505} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                COST &amp; LATENCY PER REQUEST  →  (Higher / Slower)
              </text>
              <text
                x={92}
                y={250}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                transform="rotate(-90 92 250)"
              >
                CAPABILITY ↑
              </text>

              {/* Smooth Pareto Frontier Curve */}
              <SvgPathDraw
                d="M 240,390 Q 430,130 1440,86"
                progress={paretoDraw}
                tone="cyan"
                strokeWidth={3.5}
                opacity={0.45}
              />

              {/* Distillation Arcs from Flagship Monolith -> Fast Tiers */}
              <SvgLink x1={1340} y1={105} x2={690} y2={195} progress={arcsDraw} tone="emerald" strokeWidth={3} dashed arrow />
              <SvgLink x1={1340} y1={120} x2={665} y2={285} progress={arcsDraw} tone="cyan" strokeWidth={3} dashed arrow />
              <SvgLink x1={1340} y1={135} x2={590} y2={365} progress={arcsDraw} tone="emerald" strokeWidth={3} dashed arrow />
            </svg>

            {/* Top-Right Amber Flagship Monolith */}
            <div
              style={{
                position: "absolute",
                right: 120,
                top: 42,
                padding: "18px 26px",
                borderRadius: 22,
                backgroundColor: amber.bg,
                border: `2px solid ${amber.main}`,
                boxShadow: frame >= monolithCue ? `0 0 42px ${amber.glow}` : "none",
                textAlign: "center",
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: amber.main }}>
                HEAVY THINKER
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, marginTop: 4 }}>
                Flagship Monolith
              </div>
            </div>

            {/* Fast Distilled Sweet-Spot Cluster */}
            <div
              style={{
                position: "absolute",
                left: 330,
                top: 160,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              {(
                [
                  { name: "gemini", label: "Gemini Flash", tone: "cyan", shift: 120 },
                  { name: "claude", label: "Claude Haiku", tone: "emerald", shift: 80 },
                  { name: "openai", label: "GPT-4o mini", tone: "emerald", shift: 20 },
                ] as const
              ).map((tier, idx) => {
                const p = springAt(frame, fps, stagger(workhorsesCue, idx, 6));
                return (
                  <div
                    key={tier.label}
                    style={{
                      marginLeft: tier.shift,
                      opacity: 0.2 + p * 0.8,
                      transform: `scale(${interpolate(p, [0, 1], [0.92, 1])})`,
                    }}
                  >
                    <BrandChip name={tier.name} label={tier.label} size={26} tone={tier.tone} />
                  </div>
                );
              })}
            </div>

            {/* Private Lab Recipe Pills */}
            <div
              style={{
                position: "absolute",
                right: 120,
                top: 255,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-end",
                gap: 10,
                opacity: frame >= hardwareCue ? 1 : 0.2,
              }}
            >
              <Pill tone="cyan" size="sm">Private Logit Matching</Pill>
              <Pill tone="emerald" size="sm">Synthetic Preference Data</Pill>
              <Pill tone="amber" size="sm">Hardware-Aware Pruning</Pill>
            </div>
          </div>

          {/* Bottom 90/10 Production Traffic Split */}
          <StackedBar
            headerLeft="PRODUCTION API TRAFFIC ROUTING"
            headerRight={frame >= siblingCue ? "Distilled Sibling Handles Routine Load" : ""}
            borderTone={frame >= siblingCue ? "emerald" : "neutral"}
            height={102}
            segments={[
              {
                label: "90% Routine Traffic → Distilled Workhorse",
                sublabel: "Fast · Low Cost",
                widthPct: 90 * trafficFill,
                tone: "emerald",
              },
              {
                label: "10% Edge",
                sublabel: "Flagship",
                widthPct: 10 * trafficFill,
                tone: "amber",
              },
            ]}
          />
        </div>
      </SceneBeat>
    </Stage>
  );
};
