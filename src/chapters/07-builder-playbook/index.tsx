import React from "react";
import { Check, Code2, Database, FileSearch, GitBranch, ShieldCheck, Sparkles, Terminal } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { CheckRow, NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import { BrandChip, BrandLogo } from "../../ui/logos";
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
import {
  AnimatedNumber,
  GaugeRing,
  Pill,
  SceneBeat,
  SectionTitle,
  StackedBar,
  StatCallout,
} from "../../ui/primitives";

const LADDER_RUNGS = [
  {
    step: "RUNG 01",
    title: "Smart Prompting",
    detail: "Structured outputs on a frontier model — prove product value fast",
    tone: "cyan" as const,
    left: 40,
    top: 575,
  },
  {
    step: "RUNG 02",
    title: "Retrieval (RAG)",
    detail: "Inject fresh or private company facts at query time",
    tone: "cyan" as const,
    left: 390,
    top: 405,
  },
  {
    step: "RUNG 03",
    title: "Fine-Tuning (SFT / LoRA)",
    detail: "Lock in strict house style or custom JSON schemas",
    tone: "amber" as const,
    left: 740,
    top: 235,
  },
  {
    step: "RUNG 04",
    title: "Knowledge Distillation",
    detail: "Prompt works reliably · High volume · Latency or token bills hurt margins",
    tone: "emerald" as const,
    left: 1090,
    top: 60,
  },
];

export const BuilderPlaybookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c16 = clips[0];
  const c17 = clips[1];
  const c18 = clips[2];

  const r16 = clipRange(c16, chapter.startFrame, 0, 1100);
  const r17 = clipRange(c17, chapter.startFrame, r16.end, 1100);
  const r18 = clipRange(c18, chapter.startFrame, r17.end, 1120);

  const w16 = sceneWindow(frame, r16.start, r16.end);
  const w17 = sceneWindow(frame, r17.start, r17.end);
  const w18 = sceneWindow(frame, r18.start, r18.end, { keepAtEnd: true });

  // Beat 16 cues
  const ladderCue = cueFrame(c16, "ladder", Math.round(r16.duration * 0.12), chapter.startFrame);
  const promptingCue = cueFrame(c16, "prompting", Math.round(r16.duration * 0.24), chapter.startFrame);
  const retrievalCue = cueFrame(c16, "retrieval", Math.round(r16.duration * 0.38), chapter.startFrame);
  const schemaCue = cueFrame(c16, "schema", Math.round(r16.duration * 0.56), chapter.startFrame);
  const marginsCue = cueFrame(c16, "margins", Math.round(r16.duration * 0.76), chapter.startFrame);
  const vagueCue = cueFrame(c16, "vague", Math.round(r16.duration * 0.90), chapter.startFrame);

  // Beat 17 cues
  const shinesCue = cueFrame(c17, "shines", Math.round(r17.duration * 0.12), chapter.startFrame);
  const extractionCue = cueFrame(c17, "extraction", Math.round(r17.duration * 0.24), chapter.startFrame);
  const workstationCue = cueFrame(c17, "workstation", Math.round(r17.duration * 0.46), chapter.startFrame);
  const leakageCue = cueFrame(c17, "leakage", Math.round(r17.duration * 0.62), chapter.startFrame);
  const swappingCue = cueFrame(c17, "swapping", Math.round(r17.duration * 0.76), chapter.startFrame);
  const preservingCue = cueFrame(c17, "preserving", Math.round(r17.duration * 0.88), chapter.startFrame);

  // Beat 18 cues
  const disciplinedCue = cueFrame(c18, "disciplined", Math.round(r18.duration * 0.08), chapter.startFrame);
  const goldenCue = cueFrame(c18, "golden", Math.round(r18.duration * 0.18), chapter.startFrame);
  const ruthlesslyCue = cueFrame(c18, "ruthlessly", Math.round(r18.duration * 0.42), chapter.startFrame);
  const compactCue = cueFrame(c18, "compact", Math.round(r18.duration * 0.60), chapter.startFrame);
  const benchmarkCue = cueFrame(c18, "benchmark", Math.round(r18.duration * 0.78), chapter.startFrame);
  const escalatesCue = cueFrame(c18, "escalates", Math.round(r18.duration * 0.90), chapter.startFrame);

  // Beat 16 anims
  const rungTriggers = [promptingCue, retrievalCue, schemaCue, marginsCue];
  const warningNote = fadeIn(frame, vagueCue, 14);

  // Beat 17 anims
  const costRoll = progressBetween(frame, swappingCue, swappingCue + 24);
  const qualityGauge = progressBetween(frame, preservingCue, preservingCue + 24);
  const egressShield = springAt(frame, fps, leakageCue);

  // Beat 18 anims
  const pipe1 = progressBetween(frame, goldenCue, goldenCue + 18);
  const pipe2 = progressBetween(frame, ruthlesslyCue - 6, ruthlesslyCue + 16);
  const pipe3 = progressBetween(frame, compactCue - 6, compactCue + 16);
  const pipe4 = progressBetween(frame, benchmarkCue - 6, benchmarkCue + 16);
  const routerFill = progressBetween(frame, escalatesCue - 6, escalatesCue + 20);
  const pkt1 = pulse(frame, goldenCue + 6, 40);
  const pkt2 = pulse(frame, compactCue + 6, 40);

  const cyan = TONE_STYLES.cyan;
  const emerald = TONE_STYLES.emerald;
  const rose = TONE_STYLES.rose;

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 16 SFX */}
      <Sfx name="pop-in" from={ladderCue} volume={0.28} />
      <Sfx name="click-subtle" from={promptingCue} volume={0.28} />
      <Sfx name="click-subtle" from={retrievalCue} volume={0.28} />
      <Sfx name="click-subtle" from={schemaCue} volume={0.28} />
      <Sfx name="chime-positive" from={marginsCue} durationInFrames={38} volume={0.28} />
      <Sfx name="marker-draw" from={vagueCue} volume={0.26} />

      {/* Beat 17 SFX (trimmed cash-chime!) */}
      <Sfx name="pop-in" from={shinesCue} volume={0.28} />
      <Sfx name="tick-digital" from={extractionCue} volume={0.3} />
      <Sfx name="magnetic-snap" from={workstationCue} volume={0.28} />
      <Sfx name="success-ding" from={leakageCue} durationInFrames={32} volume={0.28} />
      <Sfx name="cash-chime" from={swappingCue} durationInFrames={36} volume={0.26} />
      <Sfx name="chime-positive" from={preservingCue} durationInFrames={36} volume={0.26} />

      {/* Beat 18 SFX */}
      <Sfx name="slide" from={disciplinedCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={goldenCue} volume={0.3} />
      <Sfx name="ping-radar" from={ruthlesslyCue} durationInFrames={34} volume={0.24} />
      <Sfx name="magnetic-snap" from={compactCue} volume={0.3} />
      <Sfx name="scale-up" from={benchmarkCue} durationInFrames={34} volume={0.26} />
      <Sfx name="success-ding" from={escalatesCue} durationInFrames={32} volume={0.28} />

      {/* BEAT 16: 4-Rung Engineering Escalation Staircase (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w16}>
        <div style={{ position: "relative", width: 1760, height: 870 }}>
          {/* Subtle Diagonal Staircase Guide SVG */}
          <svg
            width={1760}
            height={870}
            viewBox="0 0 1760 870"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <SvgLink
              x1={110}
              y1={790}
              x2={1640}
              y2={250}
              progress={progressBetween(frame, ladderCue, marginsCue + 12)}
              tone="cyan"
              strokeWidth={2.5}
              dashed
              opacity={0.3}
            />
          </svg>

          {/* Top-Left Title Anchor */}
          <div style={{ position: "absolute", left: 40, top: 36 }}>
            <Pill tone="cyan" size="md">
              ENGINEERING ESCALATION LADDER
            </Pill>
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 44,
                fontWeight: 700,
                marginTop: 14,
                maxWidth: 560,
                lineHeight: 1.15,
              }}
            >
              Climb Only When You Need To
            </div>
          </div>

          {/* 4 Ascending Diagonal Rungs */}
          {LADDER_RUNGS.map((rung, idx) => {
            const lit = frame >= rungTriggers[idx];
            const t = TONE_STYLES[rung.tone];
            const isTop = idx === 3;
            return (
              <div
                key={rung.step}
                style={{
                  position: "absolute",
                  left: rung.left,
                  top: rung.top,
                  width: 610,
                  padding: "22px 26px",
                  borderRadius: 22,
                  backgroundColor: lit
                    ? isTop
                      ? "rgba(52, 211, 153, 0.14)"
                      : TOKENS.colors.surface
                    : "rgba(28, 40, 66, 0.4)",
                  border: `2px solid ${lit ? t.main : TOKENS.colors.border}`,
                  boxShadow: lit && isTop ? `0 0 46px ${emerald.glow}` : "none",
                  opacity: lit ? 1 : 0.35,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: t.main }}>
                    {rung.step}
                  </span>
                  {isTop && lit ? (
                    <Pill tone="emerald" size="sm">
                      <Sparkles size={14} />
                      OPTIMIZE AT SCALE
                    </Pill>
                  ) : null}
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, marginTop: 6 }}>
                  {rung.title}
                </div>
                <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                  {rung.detail}
                </div>
              </div>
            );
          })}

          {/* Bottom-Right Handwritten Warning */}
          <div
            style={{
              position: "absolute",
              right: 40,
              bottom: 42,
              maxWidth: 720,
              padding: "18px 26px",
              borderRadius: 18,
              backgroundColor: rose.bg,
              border: `1.5px solid ${rose.border}`,
              opacity: 0.15 + warningNote * 0.85,
              transform: `translateY(${interpolate(warningNote, [0, 1], [12, 0])}px)`,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 38, fontWeight: 700, color: rose.main }}>
              “Distillation optimizes a proven capability — it will not rescue a vague spec.”
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 17: Where Distillation Wins Big (Single-Line Title Only) */}
      <SceneBeat window={w17}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 860,
          }}
        >
          <SectionTitle title="Where Distillation Wins Big" tone="emerald" align="left" />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.05fr 0.95fr",
              gap: 56,
              flex: 1,
              alignItems: "center",
            }}
          >
            {/* Left: Narrow High-Volume Tasks + Unlocked Deployment Modes */}
            <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: cyan.main }}>
                  HIGH-VOLUME PRODUCTION WORKLOADS
                </span>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {[
                    { icon: GitBranch, label: "Intent Classification" },
                    { icon: FileSearch, label: "Document Extraction" },
                    { icon: Code2, label: "Code Autocomplete" },
                    { icon: Database, label: "SQL Generation" },
                  ].map((task, idx) => {
                    const Icon = task.icon;
                    const lit = frame >= stagger(shinesCue, idx, 5);
                    return (
                      <div
                        key={task.label}
                        style={{
                          padding: "18px 20px",
                          borderRadius: 16,
                          backgroundColor: lit ? cyan.bg : "rgba(255,255,255,0.03)",
                          border: `1.5px solid ${lit ? cyan.border : TOKENS.colors.border}`,
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          opacity: lit ? 1 : 0.4,
                        }}
                      >
                        <Icon size={24} color={cyan.main} />
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 22, fontWeight: 700 }}>
                          {task.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: emerald.main }}>
                  DEPLOYMENTS CLOUD APIS CANNOT MATCH (7B–8B STUDENT)
                </span>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 14, opacity: frame >= workstationCue ? 1 : 0.32 }}>
                  <Pill tone="emerald" size="md">Private VPC</Pill>
                  <BrandChip name="ollama" label="Workstation" size={24} tone="cyan" />
                  <BrandChip name="apple" label="Apple Silicon" size={24} tone="neutral" />
                  <BrandChip name="nvidia" label="Edge GPU" size={24} tone="emerald" />
                </div>

                <CheckRow
                  label="Zero External Data Leakage"
                  detail="Sensitive customer data never leaves your VPC or device"
                  status="PRIVATE"
                  tone="emerald"
                  active={egressShield > 0.2}
                  icon="🔒"
                />
              </div>
            </div>

            {/* Right: Hero ROI Stats + Quality Gauge */}
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
                <StatCallout
                  label="INFERENCE COST CUT"
                  value={
                    <span>
                      <AnimatedNumber to={10} progress={costRoll} tone="emerald" size={50} />×–
                      <AnimatedNumber to={30} progress={costRoll} tone="emerald" size={50} />×
                    </span>
                  }
                  detail="Replacing flagship calls on narrow tasks"
                  tone="emerald"
                  glow={frame >= swappingCue}
                />
                <StatCallout
                  label="PREDICTABLE LATENCY"
                  value={
                    <span>
                      &lt; <AnimatedNumber to={300} progress={costRoll} tone="cyan" size={50} />ms
                    </span>
                  }
                  detail="Sub-second local or VPC responses"
                  tone="cyan"
                  glow={frame >= swappingCue}
                />
              </div>

              <div
                style={{
                  padding: "24px 30px",
                  borderRadius: 24,
                  backgroundColor: "rgba(52, 211, 153, 0.06)",
                  border: `1.5px solid ${frame >= preservingCue ? emerald.border : TOKENS.colors.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 28,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <ShieldCheck size={24} color={emerald.main} />
                    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
                      Production Quality Retained
                    </span>
                  </div>
                  <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    Measured on task-specific golden evals against the flagship teacher.
                  </span>
                </div>
                <GaugeRing
                  percent={95}
                  progress={qualityGauge}
                  tone="emerald"
                  size={162}
                  strokeWidth={14}
                  valueLabel="95%+"
                />
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 18: 4-Step Practical Engineering Recipe (Full-Canvas, No SectionTitle, keepAtEnd) */}
      <SceneBeat window={w18}>
        <div style={{ position: "relative", width: 1760, height: 870 }}>
          {/* Top Pipeline SVG Links */}
          <svg
            width={1760}
            height={870}
            viewBox="0 0 1760 870"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <SvgLink x1={405} y1={260} x2={460} y2={260} progress={pipe1} tone="cyan" strokeWidth={4} arrow />
            <SvgLink x1={845} y1={260} x2={900} y2={260} progress={pipe2} tone="amber" strokeWidth={4} arrow />
            <SvgLink x1={1285} y1={260} x2={1340} y2={260} progress={pipe3} tone="cyan" strokeWidth={4} arrow />
            {/* Step 4 down into Live Router */}
            <SvgLink x1={1540} y1={430} x2={1540} y2={585} progress={pipe4} tone="emerald" strokeWidth={4} arrow />

            {frame >= goldenCue + 6 ? (
              <SvgPacket x1={405} y1={260} x2={460} y2={260} progress={pkt1} tone="cyan" radius={7} />
            ) : null}
            {frame >= compactCue + 6 ? (
              <SvgPacket x1={1285} y1={260} x2={1340} y2={260} progress={pkt2} tone="emerald" radius={7} />
            ) : null}
          </svg>

          {/* 4 Pipeline Stage Nodes */}
          <NodeBox
            title="Golden Eval Set"
            subtitle="Assemble real production inputs before training anything"
            tag="STEP 01 · MEASURE FIRST"
            tone="cyan"
            glow={frame >= goldenCue}
            style={{ position: "absolute", left: 20, top: 105, width: 380, minHeight: 310 }}
          >
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              <Pill tone="cyan" size="sm">
                <Check size={14} /> Real Prod Prompts
              </Pill>
              <Pill tone="neutral" size="sm">Clear Quality Rubric</Pill>
            </div>
          </NodeBox>

          <NodeBox
            title="Teacher Gen + Filter"
            subtitle="Generate domain responses & CoT, then filter ruthlessly"
            tag="STEP 02 · SYNTHETIC SIEVE"
            tone="amber"
            glow={frame >= ruthlesslyCue}
            dim={frame < ruthlesslyCue - 18}
            style={{ position: "absolute", left: 465, top: 105, width: 375, minHeight: 310 }}
          >
            <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 8 }}>
              <Pill tone="amber" size="sm">Schema Validators</Pill>
              <Pill tone="emerald" size="sm">Unit Tests + Judge Model</Pill>
            </div>
          </NodeBox>

          <NodeBox
            title="Train Student"
            subtitle="Compact open-weights model via SFT or LoRA (+ Logits / On-Policy)"
            tag="STEP 03 · DISTILL"
            tone="cyan"
            glow={frame >= compactCue}
            dim={frame < compactCue - 12}
            style={{ position: "absolute", left: 905, top: 105, width: 375, minHeight: 310 }}
          >
            <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 12 }}>
              <BrandLogo name="pytorch" size={28} badge tone="cyan" />
              <BrandLogo name="huggingface" size={28} badge tone="amber" />
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
                7B–8B LoRA / SFT
              </span>
            </div>
          </NodeBox>

          <NodeBox
            title="Benchmark & Route"
            subtitle="Score quality, latency & unit cost vs. teacher"
            tag="STEP 04 · SHIP SAFELY"
            tone="emerald"
            glow={frame >= benchmarkCue}
            dim={frame < benchmarkCue - 12}
            style={{ position: "absolute", left: 1345, top: 105, width: 395, minHeight: 310 }}
          >
            <div style={{ marginTop: 18, display: "flex", alignItems: "center", gap: 10, color: emerald.main, fontFamily: TOKENS.fonts.mono, fontSize: 15 }}>
              <Terminal size={18} />
              <span>eval_pass &gt;= 95% · cost -20×</span>
            </div>
          </NodeBox>

          {/* Bottom Production Escalation Router */}
          <div style={{ position: "absolute", left: 20, right: 20, bottom: 28 }}>
            <StackedBar
              headerLeft="PRODUCTION ROUTER DEPLOYMENT"
              headerRight={frame >= escalatesCue ? "Auto-Escalate Low-Confidence Edge Cases ✓" : ""}
              borderTone={frame >= escalatesCue ? "emerald" : "neutral"}
              height={118}
              segments={[
                {
                  label: "Distilled Student Handles Fast Path",
                  sublabel: "High Confidence · Low Cost · < 300ms",
                  widthPct: 82 * routerFill,
                  tone: "emerald",
                },
                {
                  label: "Teacher Fallback",
                  sublabel: "Tricky Edge Cases",
                  widthPct: 18 * routerFill,
                  tone: "amber",
                },
              ]}
            />
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
