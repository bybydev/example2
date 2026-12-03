import React from "react";
import { AlertTriangle, CheckCircle2, Lock, XCircle } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { CodePanel, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { DataChip, Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

const LAYERS = ["Layer 6 · Attention + MLP", "Layer 5 · Attention + MLP", "Layer 4 · Attention + MLP", "Layer 3 · Attention + MLP", "Layer 2 · Attention + MLP", "Layer 1 · Embed"];

export const FixedComputeCeilingChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c2 = clips[0];
  const c3 = clips[1];
  const c4 = clips[2];
  const c5 = clips[3];

  const b2 = clipRange(c2, chapter.startFrame, 0, 880);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 840);
  const b4 = clipRange(c4, chapter.startFrame, b3.end, 840);
  const b5 = clipRange(c5, chapter.startFrame, b4.end, Math.max(300, chapter.durationInFrames - b4.end));

  // Beat 2 cues (P2)
  const stackCue = cueFrame(c2, "stack", 140, chapter.startFrame);
  const greetingCue = cueFrame(c2, "greeting", 270, chapter.startFrame);
  const concurrencyCue = cueFrame(c2, "concurrency", 380, chapter.startFrame);
  const compressCue = cueFrame(c2, "compress", 720, chapter.startFrame);

  // Beat 3 cues (P3)
  const schedulerCue = cueFrame(c3, "scheduler", 100, chapter.startFrame);
  const immediatelyCue = cueFrame(c3, "immediately", 270, chapter.startFrame);
  const boundaryCue = cueFrame(c3, "boundary", 480, chapter.startFrame);
  const justifyingCue = cueFrame(c3, "justifying", 720, chapter.startFrame);

  // Beat 4 cues (P4)
  const simpleCue = cueFrame(c4, "simple", 110, chapter.startFrame);
  const memoryCue = cueFrame(c4, "memory", 410, chapter.startFrame);
  const collisionCue = cueFrame(c4, "collision", 590, chapter.startFrame);
  const fixCue = cueFrame(c4, "fix", 690, chapter.startFrame);

  // Beat 5 cues (P5)
  const pretrainingCue = cueFrame(c5, "pretraining", 170, chapter.startFrame);
  const publicCue = cueFrame(c5, "public", 400, chapter.startFrame);
  const separateCue = cueFrame(c5, "separate", 550, chapter.startFrame);
  const frozenCue = cueFrame(c5, "frozen", 650, chapter.startFrame);

  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end);
  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end, { keepAtEnd: true });

  // Beat 2 animations
  const easyPacket = progressBetween(frame, greetingCue, greetingCue + 55);
  const hardPacket = progressBetween(frame, concurrencyCue, concurrencyCue + 55);
  const overloadActive = frame >= concurrencyCue + 40;
  const compressFade = fadeIn(frame, compressCue, 14);

  // Beat 3 animations
  const codeReveal = progressBetween(frame, b3.start + 6, schedulerCue + 25);
  const fastPatchActive = frame >= immediatelyCue;
  const clashActive = frame >= boundaryCue;
  const lockActive = frame >= justifyingCue;

  // Beat 4 animations
  const unrollProg = progressBetween(frame, simpleCue, simpleCue + 36);
  const memActive = frame >= memoryCue;
  const clashCaught = frame >= collisionCue;
  const fixedNow = frame >= fixCue;

  // Beat 5 animations
  const preCurve = progressBetween(frame, pretrainingCue, pretrainingCue + 55);
  const ceilingProg = progressBetween(frame, publicCue, publicCue + 28);
  const testTimeCurve = progressBetween(frame, separateCue, separateCue + 60);
  const frozenSpring = springAt(frame, fps, frozenCue);

  return (
    <Stage chapterIndex="02" chapterTitle="Fixed Compute & Test-Time Scaling" tone="cyan">
      {/* Beat 2 SFX (no entry whoosh because brand sting just exited) */}
      <Sfx name="slide" from={stackCue} durationInFrames={28} volume={0.22} />
      <Sfx name="data-blip" from={greetingCue} volume={0.26} />
      <Sfx name="thud-low" from={concurrencyCue} volume={0.32} />
      <Sfx name="marker-draw" from={compressCue} volume={0.26} />

      {/* Beat 3 SFX */}
      <Sfx name="pop-in" from={schedulerCue} volume={0.28} />
      <Sfx name="typing-loop" from={immediatelyCue} durationInFrames={35} volume={0.18} />
      <Sfx name="glitch-short" from={boundaryCue} volume={0.28} />
      <Sfx name="error-buzz" from={justifyingCue} volume={0.26} />

      {/* Beat 4 SFX */}
      <Sfx name="whoosh-fast" from={simpleCue} durationInFrames={30} volume={0.22} />
      <Sfx name="magnetic-snap" from={memoryCue} volume={0.28} />
      <Sfx name="ping-radar" from={collisionCue} durationInFrames={36} volume={0.24} />
      <Sfx name="success-ding" from={fixCue} durationInFrames={36} volume={0.28} />

      {/* Beat 5 SFX */}
      <Sfx name="slide" from={pretrainingCue} durationInFrames={28} volume={0.22} />
      <Sfx name="thud-low" from={publicCue} volume={0.3} />
      <Sfx name="scale-up" from={separateCue} durationInFrames={42} volume={0.26} />
      <Sfx name="chime-positive" from={frozenCue} durationInFrames={42} volume={0.26} />

      {/* ================================================================= */}
      {/* BEAT 2: FIXED COMPUTE PER TOKEN (Open-Canvas Transformer Stacks)  */}
      {/* ================================================================= */}
      <SceneBeat window={w2}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between" }}>
          <div
            style={{
              flex: 1,
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 96,
              alignItems: "center",
            }}
          >
            {/* Left Stack: Easy Greeting Token */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill tone="emerald" size="md">
                  EASY TOKEN
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
                  &quot;Hello,&quot; → &quot;world&quot;
                </span>
              </div>

              <svg width={620} height={520} viewBox="0 0 620 520">
                <SvgLink
                  x1={310}
                  y1={490}
                  x2={310}
                  y2={30}
                  progress={progressBetween(frame, b2.start + 6, stackCue + 24)}
                  tone="emerald"
                  strokeWidth={3}
                  arrow
                  opacity={0.4}
                />
                {LAYERS.map((label, idx) => {
                  const y = 60 + idx * 72;
                  const active = easyPacket > (5 - idx) / 6;
                  return (
                    <g key={`easy-${label}`}>
                      <rect
                        x={110}
                        y={y}
                        width={400}
                        height={52}
                        rx={12}
                        fill={active ? "rgba(52, 211, 153, 0.14)" : TOKENS.colors.surface}
                        stroke={active ? TOKENS.colors.accentEmerald : TOKENS.colors.borderStrong}
                        strokeWidth={1.8}
                      />
                      <text
                        x={310}
                        y={y + 32}
                        textAnchor="middle"
                        fill={active ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={18}
                        fontWeight={700}
                      >
                        {label}
                      </text>
                    </g>
                  );
                })}
                <SvgPacket x1={310} y1={485} x2={310} y2={40} progress={easyPacket} tone="emerald" radius={11} />
              </svg>

              <div style={{ width: 420, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  Compute / token
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 170,
                      height: 16,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentWarm,
                      boxShadow: `0 0 16px ${TOKENS.colors.accentWarmGlow}`,
                    }}
                  />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    1.0×
                  </span>
                </div>
              </div>
            </div>

            {/* Right Stack: Hard Concurrency Debugging Token */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill tone="rose" size="md">
                  HARD BUG TOKEN
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
                  &quot;fix race:&quot; → &quot;???&quot;
                </span>
              </div>

              <svg width={620} height={520} viewBox="0 0 620 520">
                <SvgLink
                  x1={310}
                  y1={490}
                  x2={310}
                  y2={30}
                  progress={progressBetween(frame, b2.start + 6, stackCue + 24)}
                  tone="rose"
                  strokeWidth={3}
                  arrow
                  opacity={0.4}
                />
                {LAYERS.map((label, idx) => {
                  const y = 60 + idx * 72;
                  const active = hardPacket > (5 - idx) / 6;
                  const isTopOverload = idx === 0 && overloadActive;
                  return (
                    <g key={`hard-${label}`}>
                      <rect
                        x={110}
                        y={y}
                        width={400}
                        height={52}
                        rx={12}
                        fill={
                          isTopOverload
                            ? "rgba(251, 113, 133, 0.25)"
                            : active
                              ? "rgba(251, 113, 133, 0.12)"
                              : TOKENS.colors.surface
                        }
                        stroke={active ? TOKENS.colors.accentRose : TOKENS.colors.borderStrong}
                        strokeWidth={isTopOverload ? 3 : 1.8}
                      />
                      <text
                        x={310}
                        y={y + 32}
                        textAnchor="middle"
                        fill={active ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={18}
                        fontWeight={700}
                      >
                        {isTopOverload ? "Layer 6 · 5 Hops Jammed!" : label}
                      </text>
                    </g>
                  );
                })}
                <SvgPacket x1={310} y1={485} x2={310} y2={40} progress={hardPacket} tone="rose" radius={11} />
              </svg>

              <div style={{ width: 420, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  Compute / token
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 170,
                      height: 16,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentWarm,
                      boxShadow: `0 0 16px ${TOKENS.colors.accentWarmGlow}`,
                    }}
                  />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    1.0×
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Handwritten Insight */}
          <div
            style={{
              textAlign: "center",
              opacity: 0.2 + compressFade * 0.8,
              paddingBottom: 6,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 42,
                fontWeight: 700,
                color: TOKENS.colors.accentRose,
              }}
            >
              5 linked logical hops compressed into 1 fixed forward pass — no built-in scratchpad!
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 3: ONE-SHOT SCHEDULER BUG (CodePanel + Timeline Edge Case)   */}
      {/* ================================================================= */}
      <SceneBeat window={w3}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.02fr 1fr",
            gap: 54,
            alignItems: "center",
          }}
        >
          {/* Left: 5-line Scheduler CodePanel */}
          <div style={slideUpStyle(frame, fps, b3.start + 4, 18)}>
            <CodePanel
              title="scheduler.ts"
              badge={clashActive ? "COOLDOWN BUG" : fastPatchActive ? "FAST LLM PATCH" : "RUNNING EXAMPLE"}
              tone={clashActive ? "rose" : "amber"}
              revealProgress={codeReveal}
              fontSize={22}
              lines={[
                { text: "function canSchedule(jobs, candidate, cooldown) {" },
                { text: "  for (const job of jobs) {" },
                {
                  text: "    if (job.end > candidate.start &&",
                  tone: clashActive ? "rose" : fastPatchActive ? "amber" : undefined,
                  highlight: fastPatchActive,
                },
                {
                  text: "        candidate.end > job.start) return false;",
                  tone: clashActive ? "rose" : fastPatchActive ? "amber" : undefined,
                  highlight: fastPatchActive,
                },
                { text: "  }" },
                { text: "  return true; // Missing + cooldown!" , tone: clashActive ? "rose" : undefined },
                { text: "}" },
              ]}
            />

            <div style={{ marginTop: 22, display: "flex", gap: 14, flexWrap: "wrap" }}>
              <DataChip label="Job A: [10..14]" tone="amber" />
              <DataChip label="Cooldown: +2" tone="cyan" />
              <DataChip label="Candidate: [15..18]" tone={clashActive ? "rose" : "neutral"} />
            </div>
          </div>

          {/* Right: Open-Canvas Timeline Diagram + No-Undo Lock */}
          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.textSecondary,
                  marginBottom: 14,
                }}
              >
                TIMELINE BOUNDARY CHECK
              </div>

              <svg width={760} height={260} viewBox="0 0 760 260">
                {/* Axis */}
                <line x1={30} y1={220} x2={730} y2={220} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                {[10, 12, 14, 15, 16, 18].map((t) => {
                  const x = 60 + ((t - 10) / 8) * 620;
                  return (
                    <g key={t}>
                      <line x1={x} y1={212} x2={x} y2={228} stroke={TOKENS.colors.textMuted} strokeWidth={2} />
                      <text
                        x={x}
                        y={250}
                        textAnchor="middle"
                        fill={TOKENS.colors.textSecondary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={18}
                        fontWeight={700}
                      >
                        {t}:00
                      </text>
                    </g>
                  );
                })}

                {/* Job A: 10..14 */}
                <rect
                  x={60}
                  y={52}
                  width={310}
                  height={62}
                  rx={12}
                  fill={TONE_STYLES.amber.bg}
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={2.5}
                />
                <text
                  x={215}
                  y={90}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentWarm}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={22}
                  fontWeight={800}
                >
                  Job A [10..14]
                </text>

                {/* Cooldown Zone: 14..16 */}
                <rect
                  x={370}
                  y={52}
                  width={155}
                  height={62}
                  rx={10}
                  fill={clashActive ? "rgba(251, 113, 133, 0.22)" : "rgba(56, 189, 248, 0.14)"}
                  stroke={clashActive ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                  strokeWidth={2.5}
                  strokeDasharray="8 6"
                />
                <text
                  x={447}
                  y={90}
                  textAnchor="middle"
                  fill={clashActive ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={19}
                  fontWeight={800}
                >
                  Cooldown +2
                </text>

                {/* Candidate: 15..18 */}
                <rect
                  x={447.5}
                  y={134}
                  width={232.5}
                  height={62}
                  rx={12}
                  fill={clashActive ? TONE_STYLES.rose.bg : "rgba(255,255,255,0.06)"}
                  stroke={clashActive ? TOKENS.colors.accentRose : TOKENS.colors.borderStrong}
                  strokeWidth={2.5}
                />
                <text
                  x={564}
                  y={172}
                  textAnchor="middle"
                  fill={clashActive ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={21}
                  fontWeight={800}
                >
                  Candidate [15..18]
                </text>

                {/* Clash Highlight Zone 15..16 */}
                {clashActive ? (
                  <g>
                    <rect
                      x={447.5}
                      y={42}
                      width={77.5}
                      height={164}
                      rx={8}
                      fill="rgba(251, 113, 133, 0.24)"
                      stroke={TOKENS.colors.accentRose}
                      strokeWidth={3}
                    />
                    <text
                      x={486}
                      y={28}
                      textAnchor="middle"
                      fill={TOKENS.colors.accentRose}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                      fontWeight={800}
                    >
                      CLASH!
                    </text>
                  </g>
                ) : null}
              </svg>
            </div>

            {/* One-Way Generation Lock */}
            <div
              style={{
                padding: "20px 26px",
                borderRadius: 18,
                backgroundColor: lockActive ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                border: `1.5px solid ${lockActive ? TONE_STYLES.rose.border : TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                {lockActive ? (
                  <XCircle size={32} color={TOKENS.colors.accentRose} />
                ) : (
                  <AlertTriangle size={30} color={TOKENS.colors.accentWarm} />
                )}
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: lockActive ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary,
                    }}
                  >
                    Left-to-Right Token Stream
                  </div>
                  <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                    {lockActive
                      ? "Wrong early tokens stay in context — model rationalizes instead of backing up"
                      : "Fast model grabs familiar overlap pattern on token 1"}
                  </div>
                </div>
              </div>
              <Pill tone={lockActive ? "rose" : "amber"} size="sm">
                {lockActive ? "NO UNDO" : "ONE-SHOT"}
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 4: THINKING TOKENS AS WORKING MEMORY (Unrolled Passes)       */}
      {/* ================================================================= */}
      <SceneBeat window={w4}>
        <div style={{ display: "flex", flexDirection: "column", gap: 38 }}>
          {/* Unrolled Forward Passes Chain */}
          <svg width={1760} height={310} viewBox="0 0 1760 310">
            {[
              { title: "Pass 1", note: "Sketch timeline", tone: "cyan" as const },
              { title: "Pass 2", note: "Test 14 + 2 = 16", tone: "cyan" as const },
              { title: "Pass 3", note: "Wait: 16 > 15 clash!", tone: clashCaught ? ("rose" as const) : ("cyan" as const) },
              { title: "Pass 4", note: "Add + cooldown", tone: fixedNow ? ("emerald" as const) : ("cyan" as const) },
            ].map((pass, idx) => {
              const x = 60 + idx * 440;
              const revealed = unrollProg > idx * 0.22;
              const t = TONE_STYLES[pass.tone];
              return (
                <g key={pass.title} opacity={revealed ? 1 : 0.2}>
                  {idx < 3 ? (
                    <SvgLink
                      x1={x + 320}
                      y1={115}
                      x2={x + 436}
                      y2={115}
                      progress={progressBetween(frame, simpleCue + idx * 10, simpleCue + idx * 10 + 18)}
                      tone="cyan"
                      strokeWidth={3.5}
                      arrow
                    />
                  ) : null}
                  <rect
                    x={x}
                    y={32}
                    width={320}
                    height={166}
                    rx={20}
                    fill={TOKENS.colors.surface}
                    stroke={t.main}
                    strokeWidth={2.5}
                  />
                  {/* Mini internal neural bars */}
                  {[0, 1, 2].map((bar) => (
                    <rect
                      key={bar}
                      x={x + 28}
                      y={60 + bar * 26}
                      width={264}
                      height={14}
                      rx={7}
                      fill={t.bg}
                      stroke={t.border}
                      strokeWidth={1}
                    />
                  ))}
                  <text
                    x={x + 160}
                    y={166}
                    textAnchor="middle"
                    fill={t.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={22}
                    fontWeight={800}
                  >
                    {pass.title}
                  </text>

                  {/* Downward tap to working memory */}
                  <SvgLink
                    x1={x + 160}
                    y1={198}
                    x2={x + 160}
                    y2={288}
                    progress={memActive ? 1 : 0.25}
                    tone={pass.tone}
                    strokeWidth={2.5}
                    arrow
                    dashed
                  />
                  <text
                    x={x + 160}
                    y={248}
                    textAnchor="middle"
                    fill={TOKENS.colors.textSecondary}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={700}
                  >
                    {pass.note}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Working Memory Context Tape */}
          <div
            style={{
              padding: "26px 34px",
              borderRadius: 22,
              backgroundColor: memActive ? "rgba(56, 189, 248, 0.09)" : TOKENS.colors.surface,
              border: `2px solid ${memActive ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
              boxShadow: memActive ? `0 0 36px ${TOKENS.colors.accentGlow}` : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Pill tone="cyan" size="md">
                WORKING MEMORY
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textPrimary }}>
                &quot;Job A [10..14] + cd 2 → blocked to 16&quot;
              </span>
              <span style={{ color: TOKENS.colors.textMuted, fontSize: 24 }}>→</span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: clashCaught ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                }}
              >
                &quot;15 clashes!&quot;
              </span>
              <span style={{ color: TOKENS.colors.textMuted, fontSize: 24 }}>→</span>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 800,
                  color: fixedNow ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
                }}
              >
                &quot;j.end + cooldown &gt; c.start&quot;
              </span>
            </div>
          </div>

          {/* System 1 vs System 2 Bottom Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
            <div
              style={{
                padding: "20px 28px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                System 1 · Fast Reflex
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>
                1 pass → instant guess
              </span>
            </div>
            <div
              style={{
                padding: "20px 28px",
                borderRadius: 18,
                backgroundColor: fixedNow ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted,
                border: `1.5px solid ${fixedNow ? TONE_STYLES.emerald.border : TONE_STYLES.cyan.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <CheckCircle2 size={28} color={fixedNow ? TOKENS.colors.accentEmerald : TOKENS.colors.accent} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: fixedNow ? TOKENS.colors.accentEmerald : TOKENS.colors.accent,
                  }}
                >
                  System 2 · Test-Time Compute
                </span>
              </div>
              <Pill tone={fixedNow ? "emerald" : "cyan"} size="sm">
                {fixedNow ? "VERIFIED PATCH" : "N PASSES"}
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 5: TWO SCALING LAWS (Dual Open-Canvas SVG Charts)            */}
      {/* ================================================================= */}
      <SceneBeat window={w5}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2px 1fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Left Chart: Pre-Training Scaling hitting ceiling */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                1. Pre-Training Scaling
              </span>
              <Pill tone="amber" size="sm">
                Train-Time Compute
              </Pill>
            </div>

            <svg width={780} height={520} viewBox="0 0 780 520">
              {/* Grid lines */}
              {[120, 220, 320, 420].map((y) => (
                <line key={y} x1={70} y1={y} x2={740} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
              ))}
              {/* Axes */}
              <line x1={70} y1={460} x2={740} y2={460} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <line x1={70} y1={460} x2={70} y2={50} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />

              {/* Public data wall ceiling */}
              <SvgLink
                x1={70}
                y1={170}
                x2={740}
                y2={170}
                progress={ceilingProg}
                tone="rose"
                strokeWidth={3}
                dashed
              />
              {ceilingProg > 0.2 ? (
                <text
                  x={725}
                  y={152}
                  textAnchor="end"
                  fill={TOKENS.colors.accentRose}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={800}
                >
                  CLEAN PUBLIC DATA WALL
                </text>
              ) : null}

              {/* Flattening Amber curve */}
              <SvgPathDraw
                d="M 85 430 C 190 300, 340 205, 500 185 C 600 176, 680 174, 730 173"
                progress={preCurve}
                tone="amber"
                strokeWidth={6}
              />

              {/* Axis labels */}
              <text x={405} y={504} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                Training FLOPs &amp; Internet Tokens (Log Scale)
              </text>
              <text
                x={28}
                y={255}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                transform="rotate(-90 28 255)"
              >
                Hard Reasoning Accuracy
              </text>
            </svg>
          </div>

          {/* Center vertical divider */}
          <div style={{ width: 2, height: "75%", backgroundColor: TOKENS.colors.border }} />

          {/* Right Chart: Test-Time Compute Scaling */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.accent }}>
                2. Test-Time Compute
              </span>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "7px 16px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  color: TOKENS.colors.accentEmerald,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 800,
                  opacity: 0.35 + frozenSpring * 0.65,
                  transform: `scale(${interpolate(frozenSpring, [0, 1], [0.92, 1])})`,
                }}
              >
                <Lock size={16} />
                FROZEN WEIGHTS
              </div>
            </div>

            <svg width={780} height={520} viewBox="0 0 780 520">
              {[120, 220, 320, 420].map((y) => (
                <line key={y} x1={70} y1={y} x2={740} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth={1.5} />
              ))}
              <line x1={70} y1={460} x2={740} y2={460} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <line x1={70} y1={460} x2={70} y2={50} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />

              {/* Rising Cyan Test-Time Curve */}
              <SvgPathDraw
                d="M 95 405 C 240 350, 380 250, 520 158 C 600 108, 675 76, 730 62"
                progress={testTimeCurve}
                tone="cyan"
                strokeWidth={6}
              />

              {/* Milestone dots */}
              {[
                { x: 160, y: 378, tok: "100 tok", pct: "38%", at: 0.2 },
                { x: 430, y: 215, tok: "1k tok", pct: "67%", at: 0.58 },
                { x: 700, y: 70, tok: "10k tok", pct: "92%", at: 0.92 },
              ].map((m) => (
                <g key={m.tok} opacity={testTimeCurve >= m.at ? 1 : 0}>
                  <circle cx={m.x} cy={m.y} r={10} fill={TOKENS.colors.accent} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                  <text
                    x={m.x}
                    y={m.y - 20}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentEmerald}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={20}
                    fontWeight={800}
                  >
                    {m.pct}
                  </text>
                  <text
                    x={m.x}
                    y={442}
                    textAnchor="middle"
                    fill={TOKENS.colors.accent}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={700}
                  >
                    {m.tok}
                  </text>
                </g>
              ))}

              <text x={405} y={504} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                Thinking Tokens at Inference (Log Scale)
              </text>
              <text
                x={28}
                y={255}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                transform="rotate(-90 28 255)"
              >
                Math · Code · Planning
              </text>
            </svg>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
