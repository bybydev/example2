import React from "react";
import { Calculator, CheckCircle2, Code2, Cpu, ListChecks, Sparkles, XCircle } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { BrandChip, BrandLogo } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  stagger,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const GRPO_ATTEMPTS = [
  { id: "A1", score: 1 },
  { id: "A2", score: 0 },
  { id: "A3", score: 1 },
  { id: "A4", score: 0 },
  { id: "A5", score: 1 },
  { id: "A6", score: 1 },
  { id: "A7", score: 0 },
  { id: "A8", score: 0 },
];

export const RlvrTrainingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();

  const c6 = clips[0];
  const c7 = clips[1];
  const c8 = clips[2];
  const c9 = clips[3];
  const c10 = clips[4];

  const b6 = clipRange(c6, chapter.startFrame, 0, 860);
  const b7 = clipRange(c7, chapter.startFrame, b6.end, 860);
  const b8 = clipRange(c8, chapter.startFrame, b7.end, 940);
  const b9 = clipRange(c9, chapter.startFrame, b8.end, 920);
  const b10 = clipRange(c10, chapter.startFrame, b9.end, Math.max(300, chapter.durationInFrames - b9.end));

  // P6 cues
  const imitateCue = cueFrame(c6, "imitate", 260, chapter.startFrame);
  const expensiveCue = cueFrame(c6, "expensive", 460, chapter.startFrame);
  const capsCue = cueFrame(c6, "caps", 560, chapter.startFrame);
  const discoverCue = cueFrame(c6, "discover", 730, chapter.startFrame);

  // P7 cues
  const rewardsCue = cueFrame(c7, "rewards", 110, chapter.startFrame);
  const sandboxCue = cueFrame(c7, "sandbox", 330, chapter.startFrame);
  const binaryCue = cueFrame(c7, "binary", 680, chapter.startFrame);
  const realityCue = cueFrame(c7, "reality", 800, chapter.startFrame);

  // P8 cues
  const massiveCue = cueFrame(c8, "massive", 280, chapter.startFrame);
  const throwsCue = cueFrame(c8, "throws", 470, chapter.startFrame);
  const parallelCue = cueFrame(c8, "parallel", 620, chapter.startFrame);
  const comparesCue = cueFrame(c8, "compares", 740, chapter.startFrame);
  const reinforcedCue = cueFrame(c8, "reinforced", 840, chapter.startFrame);

  // P9 cues
  const deepCue = cueFrame(c9, "Deep", 140, chapter.startFrame);
  const grewCue = cueFrame(c9, "grew", 530, chapter.startFrame);
  const spontaneouslyCue = cueFrame(c9, "spontaneously", 620, chapter.startFrame);
  const doubleCue = cueFrame(c9, "double", 780, chapter.startFrame);
  const rescuedCue = cueFrame(c9, "rescued", 860, chapter.startFrame);

  // P10 cues
  const giantCue = cueFrame(c10, "giant", 150, chapter.startFrame);
  const filterCue = cueFrame(c10, "filter", 350, chapter.startFrame);
  const compactCue = cueFrame(c10, "compact", 610, chapter.startFrame);
  const punchingCue = cueFrame(c10, "punching", 760, chapter.startFrame);

  const w6 = sceneWindow(frame, b6.start, b6.end);
  const w7 = sceneWindow(frame, b7.start, b7.end);
  const w8 = sceneWindow(frame, b8.start, b8.end);
  const w9 = sceneWindow(frame, b9.start, b9.end);
  const w10 = sceneWindow(frame, b10.start, b10.end, { keepAtEnd: true });

  // Beat 6 animations
  const capActive = frame >= capsCue;
  const discoverActive = frame >= discoverCue;

  // Beat 7 animations (4-node rectangle loop)
  const loopProg = progressBetween(frame, b7.start + 10, rewardsCue + 25);
  const verifiersLit = frame >= sandboxCue;
  const binaryLit = frame >= binaryCue;
  const rewardReturn = progressBetween(frame, realityCue, realityCue + 45);

  // Beat 8 animations
  const criticDropped = frame >= throwsCue;
  const fanOutProg = progressBetween(frame, parallelCue, parallelCue + 30);
  const meanLineProg = progressBetween(frame, comparesCue, comparesCue + 24);
  const advantageLit = frame >= reinforcedCue;

  // Beat 9 animations
  const curveProg = progressBetween(frame, grewCue, grewCue + 60);
  const traceActive = frame >= spontaneouslyCue;
  const ahaLit = frame >= doubleCue;
  const rescuedLit = frame >= rescuedCue;
  const ahaCircle = progressBetween(frame, doubleCue, doubleCue + 22);

  // Beat 10 animations
  const sieveProg = progressBetween(frame, filterCue, filterCue + 55);
  const studentLit = frame >= compactCue;
  const barProg = progressBetween(frame, punchingCue, punchingCue + 40);

  return (
    <Stage chapterIndex="03" chapterTitle="Training with RLVR & GRPO" tone="emerald">
      {/* Beat 6 SFX */}
      <Sfx name="pop-in" from={imitateCue} volume={0.26} />
      <Sfx name="cash-chime" from={expensiveCue} durationInFrames={36} volume={0.24} />
      <Sfx name="thud-low" from={capsCue} volume={0.3} />
      <Sfx name="whoosh-soft" from={discoverCue} durationInFrames={36} volume={0.22} />

      {/* Beat 7 SFX */}
      <Sfx name="power-up" from={rewardsCue} durationInFrames={45} volume={0.22} />
      <Sfx name="pop-in" from={sandboxCue} volume={0.26} />
      <Sfx name="success-ding" from={binaryCue} durationInFrames={32} volume={0.26} />
      <Sfx name="data-blip" from={realityCue} volume={0.26} />

      {/* Beat 8 SFX */}
      <Sfx name="slide" from={massiveCue} durationInFrames={28} volume={0.22} />
      <Sfx name="pop-out" from={throwsCue} durationInFrames={32} volume={0.26} />
      <Sfx name="whoosh-fast" from={parallelCue} durationInFrames={28} volume={0.22} />
      <Sfx name="tick-digital" from={comparesCue} volume={0.28} />
      <Sfx name="chime-positive" from={reinforcedCue} durationInFrames={40} volume={0.26} />

      {/* Beat 9 SFX */}
      <Sfx name="pop-in" from={deepCue} volume={0.26} />
      <Sfx name="scale-up" from={grewCue} durationInFrames={42} volume={0.24} />
      <Sfx name="riser-short" from={spontaneouslyCue} durationInFrames={45} volume={0.2} />
      <Sfx name="chime-positive" from={doubleCue} durationInFrames={42} volume={0.26} />
      <Sfx name="success-ding" from={rescuedCue} durationInFrames={32} volume={0.28} />

      {/* Beat 10 SFX */}
      <Sfx name="pop-in" from={giantCue} volume={0.26} />
      <Sfx name="ping-radar" from={filterCue} durationInFrames={36} volume={0.24} />
      <Sfx name="magnetic-snap" from={compactCue} volume={0.28} />
      <Sfx name="scale-up" from={punchingCue} durationInFrames={40} volume={0.25} />

      {/* ================================================================= */}
      {/* BEAT 6: HUMAN TRACES VS RL DISCOVERY (Spacious Single-Line Title) */}
      {/* ================================================================= */}
      <SceneBeat window={w6}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "center" }}>
          <SectionTitle title="How Do Models Learn to Think?" tone="emerald" align="center" />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 64,
              marginTop: 24,
              alignItems: "stretch",
            }}
          >
            {/* Left: Supervised Human Imitation */}
            <div
              style={{
                padding: "36px 40px",
                borderRadius: 26,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${capActive ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                  Supervised Fine-Tuning
                </span>
                <Pill tone={capActive ? "rose" : "amber"} size="sm">
                  Imitation Only
                </Pill>
              </div>

              <svg width={700} height={270} viewBox="0 0 700 270">
                {/* Ceiling bar */}
                <line
                  x1={20}
                  y1={70}
                  x2={680}
                  y2={70}
                  stroke={capActive ? TOKENS.colors.accentRose : TOKENS.colors.borderStrong}
                  strokeWidth={capActive ? 4 : 2}
                  strokeDasharray="10 8"
                />
                <text
                  x={350}
                  y={50}
                  textAnchor="middle"
                  fill={capActive ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  HUMAN IMITATION CEILING
                </text>

                {/* Narrow human trace blocks */}
                {[0, 1, 2, 3].map((i) => {
                  const shown = frame >= stagger(imitateCue, i, 6);
                  return (
                    <g key={i} opacity={shown ? 1 : 0.2}>
                      <rect
                        x={70 + i * 145}
                        y={120}
                        width={118}
                        height={110}
                        rx={14}
                        fill={TOKENS.colors.surface}
                        stroke={TONE_STYLES.amber.border}
                        strokeWidth={1.8}
                      />
                      <text
                        x={129 + i * 145}
                        y={170}
                        textAnchor="middle"
                        fill={TOKENS.colors.textPrimary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={16}
                        fontWeight={700}
                      >
                        Essay #{i + 1}
                      </text>
                      <text
                        x={129 + i * 145}
                        y={198}
                        textAnchor="middle"
                        fill={TOKENS.colors.textMuted}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={14}
                      >
                        hand-written
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div style={{ display: "flex", gap: 14, opacity: fadeIn(frame, expensiveCue, 12) }}>
                <Pill tone="rose" size="sm">
                  Slow &amp; Expensive
                </Pill>
                <Pill tone="rose" size="sm">
                  Capped at Human Patterns
                </Pill>
              </div>
            </div>

            {/* Right: RL Discovery Arena */}
            <div
              style={{
                padding: "36px 40px",
                borderRadius: 26,
                backgroundColor: discoverActive ? "rgba(52, 211, 153, 0.08)" : TOKENS.colors.surface,
                border: `1.5px solid ${discoverActive ? TONE_STYLES.emerald.border : TONE_STYLES.cyan.border}`,
                boxShadow: discoverActive ? `0 0 42px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                  RL Trial &amp; Error
                </span>
                <Pill tone="emerald" size="sm">
                  Self-Discovery
                </Pill>
              </div>

              <svg width={700} height={270} viewBox="0 0 700 270">
                <SvgPathDraw
                  d="M 50 230 C 200 205, 340 140, 640 34"
                  progress={progressBetween(frame, b6.start + 20, discoverCue + 30)}
                  tone="emerald"
                  strokeWidth={6}
                />
                {[
                  { x: 180, y: 196, label: "Try path" },
                  { x: 360, y: 136, label: "Verify" },
                  { x: 560, y: 64, label: "Backtrack!" },
                ].map((pt, idx) => (
                  <g key={pt.label} opacity={discoverActive || idx === 0 ? 1 : 0.35}>
                    <circle cx={pt.x} cy={pt.y} r={10} fill={TOKENS.colors.accentEmerald} />
                    <text
                      x={pt.x}
                      y={pt.y - 18}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={18}
                      fontWeight={700}
                    >
                      {pt.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div style={{ display: "flex", gap: 14 }}>
                <Pill tone="emerald" size="sm">
                  Discovers Own Strategies
                </Pill>
                <Pill tone="cyan" size="sm">
                  Scales with Compute
                </Pill>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 7: RLVR 4-NODE RECTANGLE LOOP (No overlapping arrows)        */}
      {/* ================================================================= */}
      <SceneBeat window={w7}>
        <div style={{ position: "relative", width: 1760, height: 860 }}>
          {/* Full-Canvas 4-Node Rectangle SVG Links */}
          <svg width={1760} height={860} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {/* Top: Problem -> Policy Model */}
            <SvgLink x1={630} y1={170} x2={1060} y2={170} progress={loopProg} tone="cyan" strokeWidth={4} arrow />
            {/* Right: Policy Model -> Verifier */}
            <SvgLink x1={1390} y1={245} x2={1390} y2={490} progress={loopProg} tone="cyan" strokeWidth={4} arrow />
            {/* Bottom: Verifier -> Weight Update */}
            <SvgLink
              x1={1060}
              y1={640}
              x2={630}
              y2={640}
              progress={loopProg}
              tone={binaryLit ? "emerald" : "cyan"}
              strokeWidth={4}
              arrow
            />
            {/* Left: Weight Update -> Problem / Policy Next Step */}
            <SvgLink x1={330} y1={490} x2={330} y2={245} progress={loopProg} tone="emerald" strokeWidth={4} arrow dashed />

            {/* Edge Labels */}
            <text x={845} y={148} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
              prompt + task
            </text>
            <text x={1416} y={376} fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
              evaluate
            </text>
            <text
              x={845}
              y={618}
              textAnchor="middle"
              fill={TOKENS.colors.accentEmerald}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={800}
            >
              binary reward: +1 PASS / 0 FAIL
            </text>
            <text x={165} y={376} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
              next rollout
            </text>

            {/* Animated Reward Packet on Bottom Return Edge */}
            <SvgPacket
              x1={1060}
              y1={640}
              x2={630}
              y2={640}
              progress={rewardReturn}
              tone="emerald"
              radius={12}
              label="+1"
            />
          </svg>

          {/* Top-Left Node: Coding / Math / Logic Problem */}
          <div style={{ position: "absolute", left: 60, top: 65, width: 560 }}>
            <NodeBox
              tag="01 · GROUND-TRUTH PROBLEM"
              title="Verifiable Task Pool"
              subtitle="Problems with deterministic right or wrong answers"
              tone="cyan"
              glow={frame >= rewardsCue}
            />
          </div>

          {/* Top-Right Node: Policy Model */}
          <div style={{ position: "absolute", left: 1070, top: 65, width: 620 }}>
            <NodeBox
              tag="02 · POLICY MODEL"
              title="Generate <think> + Final Answer"
              subtitle="Explores reasoning chains freely before emitting output"
              tone="cyan"
              glow={frame >= rewardsCue}
            />
          </div>

          {/* Bottom-Right Node: Deterministic Verifier */}
          <div style={{ position: "absolute", left: 1070, top: 500, width: 620 }}>
            <NodeBox
              tag="03 · DETERMINISTIC VERIFIER"
              title="Automated Ground Truth"
              tone={verifiersLit ? "emerald" : "cyan"}
              glow={verifiersLit}
            >
              <div style={{ marginTop: 18, display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                {[
                  { Icon: Code2, label: "Unit Tests" },
                  { Icon: Calculator, label: "Math Check" },
                  { Icon: ListChecks, label: "Constraints" },
                ].map(({ Icon, label }) => (
                  <div
                    key={label}
                    style={{
                      padding: "12px 10px",
                      borderRadius: 12,
                      backgroundColor: verifiersLit ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                      border: `1px solid ${verifiersLit ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <Icon size={24} color={verifiersLit ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary} />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </NodeBox>
          </div>

          {/* Bottom-Left Node: Policy Weight Update */}
          <div style={{ position: "absolute", left: 60, top: 500, width: 560 }}>
            <NodeBox
              tag="04 · RLVR UPDATE"
              title="Reinforce Winning Paths"
              subtitle="No subjective human judge to fool — just verifiable reality"
              tone="emerald"
              glow={binaryLit}
            >
              <div style={{ marginTop: 14, display: "flex", gap: 12 }}>
                <Pill tone="emerald" size="sm">
                  +1 PASS
                </Pill>
                <Pill tone="rose" size="sm">
                  0 FAIL
                </Pill>
              </div>
            </NodeBox>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 8: GRPO CRITIC-FREE GROUP FAN-OUT                            */}
      {/* ================================================================= */}
      <SceneBeat window={w8}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 26 }}>
          {/* Top Compact Strip: PPO vs Critic Dropped */}
          <div
            style={{
              padding: "20px 30px",
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${criticDropped ? TONE_STYLES.emerald.border : TONE_STYLES.amber.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <Pill tone="amber" size="md">
                OLD · PPO
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textPrimary }}>
                [ Policy Model ]
              </span>
              <span style={{ fontSize: 26, color: TOKENS.colors.textMuted }}>+</span>
              <div
                style={{
                  position: "relative",
                  padding: "8px 18px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  opacity: criticDropped ? 0.38 : 1,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 700,
                    color: TOKENS.colors.accentRose,
                    textDecoration: criticDropped ? "line-through" : "none",
                  }}
                >
                  Giant Critic Network (2× VRAM)
                </span>
              </div>
            </div>
            <Pill tone={criticDropped ? "emerald" : "rose"} size="md">
              {criticDropped ? "GRPO DROPS CRITIC · -50% VRAM" : "HEAVY MEMORY COST"}
            </Pill>
          </div>

          {/* Main Open-Canvas GRPO 8-Attempt Fan-Out SVG */}
          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width={1720} height={600} viewBox="0 0 1720 600">
              {/* Root Prompt Node */}
              <rect
                x={670}
                y={22}
                width={380}
                height={74}
                rx={18}
                fill={TOKENS.colors.surface}
                stroke={TOKENS.colors.accent}
                strokeWidth={2.5}
              />
              <text
                x={860}
                y={66}
                textAnchor="middle"
                fill={TOKENS.colors.textPrimary}
                fontFamily={TOKENS.fonts.display}
                fontSize={28}
                fontWeight={700}
              >
                1 Prompt → Group of 8 Rollouts
              </text>

              {/* Dashed Group Mean Line */}
              <SvgLink
                x1={40}
                y1={368}
                x2={1680}
                y2={368}
                progress={meanLineProg}
                tone="amber"
                strokeWidth={3}
                dashed
              />
              {meanLineProg > 0.25 ? (
                <text
                  x={1670}
                  y={352}
                  textAnchor="end"
                  fill={TOKENS.colors.accentWarm}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  GROUP MEAN = 0.50
                </text>
              ) : null}

              {/* 8 Parallel Attempts */}
              {GRPO_ATTEMPTS.map((attempt, idx) => {
                const cx = 125 + idx * 210;
                const pass = attempt.score === 1;
                const colTone = advantageLit ? (pass ? "emerald" : "rose") : "cyan";
                const t = TONE_STYLES[colTone];
                return (
                  <g key={attempt.id} opacity={0.25 + fanOutProg * 0.75}>
                    <SvgLink
                      x1={860}
                      y1={96}
                      x2={cx}
                      y2={212}
                      progress={fanOutProg}
                      tone={colTone}
                      strokeWidth={2.5}
                      opacity={0.65}
                    />
                    <rect
                      x={cx - 72}
                      y={216}
                      width={144}
                      height={112}
                      rx={16}
                      fill={advantageLit ? t.bg : TOKENS.colors.surface}
                      stroke={t.main}
                      strokeWidth={2.2}
                    />
                    <text
                      x={cx}
                      y={260}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={24}
                      fontWeight={800}
                    >
                      {attempt.id}
                    </text>
                    <text
                      x={cx}
                      y={300}
                      textAnchor="middle"
                      fill={t.main}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={20}
                      fontWeight={800}
                    >
                      score: {attempt.score}
                    </text>

                    {/* Advantage Vector Arrow */}
                    {advantageLit ? (
                      <g>
                        <SvgLink
                          x1={cx}
                          y1={pass ? 475 : 410}
                          x2={cx}
                          y2={pass ? 405 : 480}
                          progress={1}
                          tone={pass ? "emerald" : "rose"}
                          strokeWidth={5}
                          arrow
                        />
                        <text
                          x={cx}
                          y={525}
                          textAnchor="middle"
                          fill={pass ? TOKENS.colors.accentEmerald : TOKENS.colors.accentRose}
                          fontFamily={TOKENS.fonts.mono}
                          fontSize={20}
                          fontWeight={800}
                        >
                          {pass ? "+A Reinforce" : "-A Push Down"}
                        </text>
                      </g>
                    ) : null}
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 9: EMERGENT BACKTRACKING & THE "AHA MOMENT"                  */}
      {/* ================================================================= */}
      <SceneBeat window={w9}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.08fr",
            gap: 56,
            alignItems: "center",
          }}
        >
          {/* Left: Training Step Curve (Thinking Length climbs automatically) */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <BrandChip name="deepseek" label="DeepSeek-R1-Zero" size={26} tone="cyan" />
              <Pill tone="emerald" size="sm">
                Pure Outcome Rewards
              </Pill>
            </div>

            <svg width={780} height={540} viewBox="0 0 780 540">
              {[100, 200, 300, 400].map((y) => (
                <line key={y} x1={74} y1={y} x2={740} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
              ))}
              <line x1={74} y1={465} x2={740} y2={465} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <line x1={74} y1={465} x2={74} y2={55} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />

              {/* Thinking length curve (Cyan) */}
              <SvgPathDraw
                d="M 86 432 C 210 404, 340 315, 480 205 C 580 130, 660 95, 730 78"
                progress={curveProg}
                tone="cyan"
                strokeWidth={5.5}
              />
              {/* Accuracy curve (Emerald) */}
              <SvgPathDraw
                d="M 86 410 C 220 350, 360 250, 500 168 C 600 120, 675 104, 730 96"
                progress={curveProg}
                tone="emerald"
                strokeWidth={4}
                opacity={0.8}
              />

              {curveProg > 0.7 ? (
                <g>
                  <text x={720} y={64} textAnchor="end" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                    Avg Response Length (4,000+ tok)
                  </text>
                  <text x={720} y={132} textAnchor="end" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={700}>
                    Benchmark Accuracy ↑
                  </text>
                </g>
              ) : null}

              <text x={407} y={512} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                RL Training Steps (No Hardcoded Backtrack Rules)
              </text>
            </svg>
          </div>

          {/* Right: Live Emergent Thought Trace + "Aha Moment" Circle */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${ahaLit ? TONE_STYLES.emerald.border : TONE_STYLES.cyan.border}`,
                borderRadius: 22,
                padding: "28px 32px",
                boxShadow: ahaLit ? `0 0 42px ${TOKENS.colors.accentEmeraldGlow}` : "0 18px 36px rgba(0,0,0,0.35)",
                position: "relative",
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                  marginBottom: 18,
                  letterSpacing: "0.06em",
                }}
              >
                &lt;think&gt; EMERGENT SELF-CORRECTION TRACE
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  lineHeight: 1.75,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ color: TOKENS.colors.textSecondary, opacity: traceActive ? 1 : 0.45 }}>
                  Step 1: Try factoring out x² - 4 directly...
                </div>
                <div
                  style={{
                    color: TOKENS.colors.accentRose,
                    textDecoration: ahaLit ? "line-through" : "none",
                    opacity: traceActive ? 0.9 : 0.35,
                  }}
                >
                  Step 2: Assume boundary term equals zero (flawed!)
                </div>

                {/* Highlighted "Aha Moment" Line */}
                <div
                  style={{
                    position: "relative",
                    padding: "14px 18px",
                    borderRadius: 14,
                    backgroundColor: ahaLit ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.03)",
                    border: `2px solid ${ahaLit ? TOKENS.colors.accentEmerald : TOKENS.colors.border}`,
                    color: ahaLit ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
                    fontWeight: 800,
                  }}
                >
                  &quot;Wait, let me double check that step...&quot;  (Aha Moment!)
                  {ahaCircle > 0 ? (
                    <svg
                      width={760}
                      height={76}
                      style={{ position: "absolute", left: -12, top: -8, pointerEvents: "none" }}
                    >
                      <SvgPathDraw
                        d="M 18 38 C 18 8, 720 6, 738 38 C 748 68, 28 70, 18 38"
                        progress={ahaCircle}
                        tone="emerald"
                        strokeWidth={3.5}
                      />
                    </svg>
                  ) : null}
                </div>

                <div
                  style={{
                    color: rescuedLit ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginTop: 4,
                  }}
                >
                  <CheckCircle2 size={24} color={rescuedLit ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted} />
                  <span>Step 3: Abandon wrong branch → verified exact answer!</span>
                </div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 8px" }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.accentEmerald,
                  opacity: fadeIn(frame, doubleCue, 10),
                }}
              >
                Discovered purely from outcome rewards!
              </span>
              <Pill tone={rescuedLit ? "emerald" : "neutral"} size="sm">
                {rescuedLit ? "ANSWER RESCUED" : "TRAINING..."}
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 10: DISTILLATION INTO COMPACT MODELS                         */}
      {/* ================================================================= */}
      <SceneBeat window={w10}>
        <div style={{ display: "flex", flexDirection: "column", gap: 46 }}>
          {/* 3-Stage Open-Canvas Distillation Flow */}
          <div style={{ position: "relative", width: 1760, height: 390 }}>
            <svg width={1760} height={390} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
              <SvgLink x1={470} y1={195} x2={690} y2={195} progress={1} tone="cyan" strokeWidth={4} arrow />
              <SvgLink x1={1070} y1={195} x2={1290} y2={195} progress={studentLit ? 1 : 0.35} tone="emerald" strokeWidth={4} arrow />

              {/* Animated Sieve Particles */}
              <SvgPacket x1={470} y1={180} x2={690} y2={180} progress={sieveProg} tone="emerald" radius={10} label="✓" />
              <SvgPacket x1={470} y1={215} x2={680} y2={280} progress={sieveProg} tone="rose" radius={9} label="✗" />
              <SvgPacket
                x1={1070}
                y1={195}
                x2={1290}
                y2={195}
                progress={progressBetween(frame, compactCue, compactCue + 35)}
                tone="emerald"
                radius={11}
                label="SFT"
              />
            </svg>

            {/* Stage 1: Giant Frontier Teacher */}
            <div style={{ position: "absolute", left: 20, top: 82, width: 440 }}>
              <NodeBox
                tag="FRONTIER TEACHER"
                title="671B Reasoning Model"
                subtitle="Generates hundreds of thousands of verified traces"
                tone="cyan"
                glow={frame >= giantCue}
              >
                <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 10 }}>
                  <BrandLogo name="deepseek" size={28} badge tone="cyan" />
                  <Pill tone="cyan" size="sm">
                    RL Trained
                  </Pill>
                </div>
              </NodeBox>
            </div>

            {/* Stage 2: Verifier Quality Filter */}
            <div style={{ position: "absolute", left: 700, top: 72, width: 360 }}>
              <NodeBox
                tag="VERIFIER SIEVE"
                title="Filter Verified Traces"
                subtitle="Reject wrong attempts, keep clean winning chains"
                tone={sieveProg > 0.1 ? "emerald" : "amber"}
                glow={sieveProg > 0.1}
              >
                <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700 }}>
                    <CheckCircle2 size={18} /> Keep ✓
                  </span>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: TOKENS.colors.accentRose, fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700 }}>
                    <XCircle size={18} /> Drop ✗
                  </span>
                </div>
              </NodeBox>
            </div>

            {/* Stage 3: Compact Distilled Student */}
            <div style={{ position: "absolute", left: 1300, top: 72, width: 440 }}>
              <NodeBox
                tag="COMPACT STUDENTS"
                title="7B / 32B Distilled"
                subtitle="Inherits backtracking & self-checks at low cost"
                tone="emerald"
                glow={studentLit}
              >
                <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 12 }}>
                  <BrandLogo name="qwen" size={28} badge tone="emerald" />
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 6, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700 }}>
                    <Cpu size={18} /> Single-GPU Friendly
                  </div>
                </div>
              </NodeBox>
            </div>
          </div>

          {/* Bottom Accuracy Leap Bars */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 64,
              padding: "0 40px",
            }}
          >
            <MeterBar
              label="Large Standard Non-Reasoning Model"
              percent={54}
              tone="amber"
              valueLabel="54% Hard Math"
            />
            <MeterBar
              label="Compact 32B Distilled Reasoning Model"
              percent={54 + barProg * 34}
              tone="emerald"
              valueLabel={`${Math.round(54 + barProg * 34)}% Hard Math`}
            />
          </div>
          <div style={{ textAlign: "center", opacity: fadeIn(frame, punchingCue, 12) }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
              <Sparkles size={22} />
              Strong thinking habits transfer cheaply — no giant RL run from scratch required
            </span>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
