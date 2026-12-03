import React from "react";
import { Brain, CheckCircle2, RefreshCw, Search, Terminal } from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { CodePanel, NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const InferenceMechanicsChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();

  const c11 = clips[0];
  const c12 = clips[1];
  const c13 = clips[2];
  const c14 = clips[3];

  const b11 = clipRange(c11, chapter.startFrame, 0, 880);
  const b12 = clipRange(c12, chapter.startFrame, b11.end, 850);
  const b13 = clipRange(c13, chapter.startFrame, b12.end, 850);
  const b14 = clipRange(c14, chapter.startFrame, b13.end, Math.max(300, chapter.durationInFrames - b13.end));

  // P11 cues
  const markersCue = cueFrame(c11, "markers", 220, chapter.startFrame);
  const scratchpadCue = cueFrame(c11, "scratchpad", 330, chapter.startFrame);
  const blocksCue = cueFrame(c11, "blocks", 510, chapter.startFrame);
  const closingCue = cueFrame(c11, "closing", 670, chapter.startFrame);
  const patchCue = cueFrame(c11, "patch", 790, chapter.startFrame);

  // P12 cues
  const knobCue = cueFrame(c12, "knob", 180, chapter.startFrame);
  const straightforwardCue = cueFrame(c12, "straightforward", 320, chapter.startFrame);
  const gnarlyCue = cueFrame(c12, "gnarly", 520, chapter.startFrame);
  const dynamicallyCue = cueFrame(c12, "dynamically", 760, chapter.startFrame);

  // P13 cues
  const depthCue = cueFrame(c13, "depth", 110, chapter.startFrame);
  const widthCue = cueFrame(c13, "width", 220, chapter.startFrame);
  const majorityCue = cueFrame(c13, "majority", 500, chapter.startFrame);
  const processCue = cueFrame(c13, "process", 630, chapter.startFrame);
  const bestCue = cueFrame(c13, "best", 790, chapter.startFrame);

  // P14 cues
  const weavingCue = cueFrame(c14, "weaving", 110, chapter.startFrame);
  const terminalCue = cueFrame(c14, "terminal", 360, chapter.startFrame);
  const outputCue = cueFrame(c14, "output", 510, chapter.startFrame);
  const adjustCue = cueFrame(c14, "adjust", 640, chapter.startFrame);
  const scientificCue = cueFrame(c14, "scientific", 760, chapter.startFrame);

  const w11 = sceneWindow(frame, b11.start, b11.end);
  const w12 = sceneWindow(frame, b12.start, b12.end);
  const w13 = sceneWindow(frame, b13.start, b13.end);
  const w14 = sceneWindow(frame, b14.start, b14.end, { keepAtEnd: true });

  // Beat 11 state
  const ribbonProg = progressBetween(frame, b11.start + 8, markersCue + 24);
  const clashCaught = frame >= blocksCue;
  const gatePassed = frame >= closingCue;
  const patchRevealed = frame >= patchCue;

  // Beat 12 state (effort dial sweeps LOW -> HIGH)
  const lowP = progressBetween(frame, straightforwardCue, straightforwardCue + 24);
  const highP = progressBetween(frame, gnarlyCue, gnarlyCue + 32);
  const effortLevel = interpolate(highP, [0, 1], [interpolate(lowP, [0, 1], [0.45, 0.16]), 0.92]);
  const needleAngle = interpolate(effortLevel, [0, 1], [-80, 80]);
  const activePreset = highP > 0.45 ? "HIGH" : lowP > 0.45 ? "LOW" : "MEDIUM";
  const tokensPct = Math.round(effortLevel * 100);
  const latencyPct = Math.round(12 + effortLevel * 82);
  const accuracyPct = Math.round(48 + effortLevel * 48);

  // Beat 13 state
  const serialProg = progressBetween(frame, b13.start + 8, depthCue + 35);
  const treeProg = progressBetween(frame, widthCue, widthCue + 36);
  const gateLit = frame >= majorityCue;
  const prmLit = frame >= processCue;
  const winnerLit = frame >= bestCue;

  // Beat 14 state (4-node diamond loop)
  const diamondProg = progressBetween(frame, b14.start + 8, weavingCue + 25);
  const p1 = progressBetween(frame, terminalCue, terminalCue + 40);
  const p2 = progressBetween(frame, outputCue, outputCue + 40);
  const p3 = progressBetween(frame, adjustCue, adjustCue + 40);
  const p4 = progressBetween(frame, adjustCue + 36, scientificCue + 12);
  const allPass = frame >= scientificCue;

  return (
    <Stage chapterIndex="04" chapterTitle="Inside a Thinking Pass" tone="cyan">
      {/* Beat 11 SFX */}
      <Sfx name="slide" from={markersCue} durationInFrames={28} volume={0.22} />
      <Sfx name="typing-loop" from={scratchpadCue} durationInFrames={45} volume={0.18} />
      <Sfx name="pop-in" from={blocksCue} volume={0.28} />
      <Sfx name="toggle-on" from={closingCue} durationInFrames={32} volume={0.24} />
      <Sfx name="success-ding" from={patchCue} durationInFrames={34} volume={0.28} />

      {/* Beat 12 SFX */}
      <Sfx name="pop-in" from={knobCue} volume={0.26} />
      <Sfx name="click-subtle" from={straightforwardCue} volume={0.28} />
      <Sfx name="scale-up" from={gnarlyCue} durationInFrames={40} volume={0.25} />
      <Sfx name="chime-positive" from={dynamicallyCue} durationInFrames={40} volume={0.25} />

      {/* Beat 13 SFX */}
      <Sfx name="slide" from={depthCue} durationInFrames={28} volume={0.22} />
      <Sfx name="whoosh-fast" from={widthCue} durationInFrames={28} volume={0.22} />
      <Sfx name="ping-radar" from={majorityCue} durationInFrames={36} volume={0.24} />
      <Sfx name="tick-digital" from={processCue} volume={0.28} />
      <Sfx name="success-ding" from={bestCue} durationInFrames={34} volume={0.28} />

      {/* Beat 14 SFX */}
      <Sfx name="pop-in" from={weavingCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={terminalCue} volume={0.28} />
      <Sfx name="data-blip" from={outputCue} volume={0.26} />
      <Sfx name="swish" from={adjustCue} volume={0.26} />
      <Sfx name="success-ding" from={scientificCue} durationInFrames={36} volume={0.28} />

      {/* ================================================================= */}
      {/* BEAT 11: SPLIT TOKEN STREAM (<think> SCRATCHPAD -> CLEAN REPLY)   */}
      {/* ================================================================= */}
      <SceneBeat window={w11}>
        <div style={{ display: "flex", flexDirection: "column", height: "100%", justifyContent: "space-between", gap: 30 }}>
          {/* Continuous Segmented Token Ribbon */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "0.9fr 2.4fr 0.65fr 1.25fr",
              gap: 12,
              padding: 12,
              borderRadius: 20,
              backgroundColor: TOKENS.colors.surfaceMuted,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              opacity: 0.3 + ribbonProg * 0.7,
            }}
          >
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: "rgba(255,255,255,0.05)",
                border: `1.5px solid ${TOKENS.colors.border}`,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: TOKENS.colors.textSecondary,
              }}
            >
              [ PROMPT ]
            </div>
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${TOKENS.colors.accent}`,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: TOKENS.colors.accent,
                boxShadow: frame >= scratchpadCue ? `0 0 28px ${TOKENS.colors.accentGlow}` : "none",
              }}
            >
              &lt;think&gt; PRIVATE SCRATCHPAD (610 tok)
            </div>
            <div
              style={{
                padding: "16px 14px",
                borderRadius: 14,
                backgroundColor: gatePassed ? TONE_STYLES.amber.bg : "rgba(255,255,255,0.04)",
                border: `2px solid ${gatePassed ? TOKENS.colors.accentWarm : TOKENS.colors.border}`,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: gatePassed ? TOKENS.colors.accentWarm : TOKENS.colors.textMuted,
              }}
            >
              &lt;/think&gt;
            </div>
            <div
              style={{
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: patchRevealed ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.03)",
                border: `2px solid ${patchRevealed ? TOKENS.colors.accentEmerald : TOKENS.colors.border}`,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: patchRevealed ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
              }}
            >
              VISIBLE REPLY
            </div>
          </div>

          {/* Two Side-by-Side Execution Zones */}
          <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1.08fr 1fr", gap: 44, alignItems: "center" }}>
            {/* Left: Private Thought Trace */}
            <CodePanel
              title="private_scratchpad.log"
              badge={clashCaught ? "CLASH CAUGHT" : "HIDDEN ZONE"}
              tone={clashCaught ? "cyan" : "neutral"}
              fontSize={21}
              revealProgress={progressBetween(frame, b11.start + 12, blocksCue + 20)}
              lines={[
                { text: "// Test concrete boundary case:" },
                { text: "Job A = [10, 14], cooldown = 2", tone: "cyan" },
                { text: "Effective end = 14 + 2 = 16", tone: "cyan", highlight: frame >= scratchpadCue },
                { text: "Candidate = [15, 18] -> 16 > 15 CLASH!", tone: "rose", highlight: clashCaught },
                { text: "// Original patch missed cooldown!" },
                { text: "Rewrite: (j.end + cd > c.start)", tone: "emerald", highlight: gatePassed },
              ]}
            />

            {/* Right: Clean Streamed Patch to User */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <CodePanel
                title="user_visible_reply.ts"
                badge={patchRevealed ? "4/4 TESTS PASS" : "WAITING FOR </think>"}
                tone={patchRevealed ? "emerald" : "neutral"}
                fontSize={21}
                revealProgress={gatePassed ? progressBetween(frame, closingCue, patchCue + 18) : 0.18}
                lines={[
                  { text: "function canSchedule(jobs, c, cd) {" },
                  { text: "  for (const j of jobs) {" },
                  {
                    text: "    if (j.end + cd > c.start &&",
                    tone: "emerald",
                    highlight: patchRevealed,
                  },
                  {
                    text: "        c.end + cd > j.start) return false;",
                    tone: "emerald",
                    highlight: patchRevealed,
                  },
                  { text: "  }" },
                  { text: "  return true;" },
                  { text: "}" },
                ]}
              />

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderRadius: 14,
                  backgroundColor: patchRevealed ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${patchRevealed ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textPrimary }}>
                  User sees only the crisp verified fix
                </span>
                <CheckCircle2 size={24} color={patchRevealed ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted} />
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 12: EFFORT DIAL & DYNAMIC BUDGET METERS                      */}
      {/* ================================================================= */}
      <SceneBeat window={w12}>
        <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 64, alignItems: "center" }}>
          {/* Left: Bespoke SVG Semicircular Reasoning Effort Gauge */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}>
            <svg width={700} height={420} viewBox="0 0 700 420">
              {/* Background Arc */}
              <path
                d="M 100 350 A 250 250 0 0 1 600 350"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeWidth={34}
                strokeLinecap="round"
              />
              {/* 3 Colored Zone Arcs */}
              <path
                d="M 100 350 A 250 250 0 0 1 225 134"
                fill="none"
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={34}
                strokeLinecap="round"
                opacity={activePreset === "LOW" ? 1 : 0.35}
              />
              <path
                d="M 248 122 A 250 250 0 0 1 452 122"
                fill="none"
                stroke={TOKENS.colors.accent}
                strokeWidth={34}
                strokeLinecap="round"
                opacity={activePreset === "MEDIUM" ? 1 : 0.35}
              />
              <path
                d="M 475 134 A 250 250 0 0 1 600 350"
                fill="none"
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={34}
                strokeLinecap="round"
                opacity={activePreset === "HIGH" ? 1 : 0.35}
              />

              {/* Labels */}
              <text x={96} y={398} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                LOW
              </text>
              <text x={350} y={62} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                MEDIUM
              </text>
              <text x={604} y={398} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                HIGH
              </text>

              {/* Rotating Needle */}
              <g transform={`translate(350, 350) rotate(${needleAngle})`}>
                <line x1={0} y1={14} x2={0} y2={-196} stroke={TOKENS.colors.textPrimary} strokeWidth={8} strokeLinecap="round" />
                <circle cx={0} cy={0} r={20} fill={TOKENS.colors.accent} stroke={TOKENS.colors.textPrimary} strokeWidth={4} />
              </g>

              <text x={350} y={290} textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
                REASONING EFFORT
              </text>
            </svg>

            <div style={{ display: "flex", gap: 14 }}>
              <Pill tone={activePreset === "LOW" ? "amber" : "neutral"} size="sm">
                Format JSON
              </Pill>
              <Pill tone={activePreset === "MEDIUM" ? "cyan" : "neutral"} size="sm">
                SQL Migration
              </Pill>
              <Pill tone={activePreset === "HIGH" ? "emerald" : "neutral"} size="sm">
                Distributed Race Bug
              </Pill>
            </div>
          </div>

          {/* Right: Linked Dynamic Meters */}
          <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                Dynamic Compute Control
              </span>
              <Pill tone={frame >= dynamicallyCue ? "emerald" : "cyan"} size="md">
                {`effort: "${activePreset.toLowerCase()}"`}
              </Pill>
            </div>

            <MeterBar
              label="Thinking Token Budget"
              percent={tokensPct}
              tone="cyan"
              valueLabel={`${Math.round(256 + effortLevel * 7936).toLocaleString("en-US")} tok`}
              height={32}
            />
            <MeterBar
              label="Response Latency (TTFT)"
              percent={latencyPct}
              tone="amber"
              valueLabel={`${(0.6 + effortLevel * 13.4).toFixed(1)}s`}
              height={32}
            />
            <MeterBar
              label="Hard-Bug Solve Accuracy"
              percent={accuracyPct}
              tone="emerald"
              valueLabel={`${accuracyPct}%`}
              height={32}
            />

            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 19,
                color: TOKENS.colors.accent,
                opacity: 0.35 + fadeIn(frame, dynamicallyCue, 12) * 0.65,
              }}
            >
              Same model weights — allocate compute per request on demand
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 13: SERIAL DEPTH VS PARALLEL SEARCH & VERIFICATION TREE      */}
      {/* ================================================================= */}
      <SceneBeat window={w13}>
        <div style={{ display: "grid", gridTemplateColumns: "0.46fr 2px 1.24fr", gap: 44, alignItems: "center" }}>
          {/* Left: Serial Chain (Go Deep) */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Pill tone="cyan" size="md">
              SERIAL · GO DEEP
            </Pill>
            <svg width={380} height={680} viewBox="0 0 380 680">
              {["Prompt", "Thought 1", "Thought 2", "Thought 3", "Answer"].map((step, i) => {
                const y = 30 + i * 142;
                const active = serialProg > i * 0.18;
                return (
                  <g key={step} opacity={active ? 1 : 0.2}>
                    {i < 4 ? (
                      <SvgLink
                        x1={190}
                        y1={y + 66}
                        x2={190}
                        y2={y + 136}
                        progress={serialProg > i * 0.2 ? 1 : 0}
                        tone="cyan"
                        strokeWidth={3.5}
                        arrow
                      />
                    ) : null}
                    <rect
                      x={60}
                      y={y}
                      width={260}
                      height={66}
                      rx={16}
                      fill={i === 4 ? TONE_STYLES.cyan.bg : TOKENS.colors.surface}
                      stroke={TOKENS.colors.accent}
                      strokeWidth={2}
                    />
                    <text
                      x={190}
                      y={y + 40}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={21}
                      fontWeight={700}
                    >
                      {step}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div style={{ width: 2, height: "78%", backgroundColor: TOKENS.colors.border }} />

          {/* Right: Parallel Search Tree (Go Wide) */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
            <Pill tone="emerald" size="md">
              PARALLEL SEARCH · GO WIDE
            </Pill>
            <svg width={1180} height={680} viewBox="0 0 1180 680">
              {/* Root Prompt */}
              <rect x={440} y={16} width={300} height={66} rx={16} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accent} strokeWidth={2.5} />
              <text x={590} y={56} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={26} fontWeight={700}>
                Same Prompt (N=4)
              </text>

              {[
                { x: 165, label: "Path 1", stepOk: true, score: "0.72", win: false },
                { x: 445, label: "Path 2", stepOk: false, score: "0.21", win: false },
                { x: 735, label: "Path 3", stepOk: true, score: "0.96", win: true },
                { x: 1015, label: "Path 4", stepOk: true, score: "0.78", win: false },
              ].map((branch) => {
                const isWin = winnerLit && branch.win;
                const dimmed = winnerLit && !branch.win;
                const bTone = isWin ? "emerald" : !branch.stepOk && prmLit ? "rose" : "cyan";
                const t = TONE_STYLES[bTone];

                return (
                  <g key={branch.label} opacity={dimmed ? 0.28 : 0.25 + treeProg * 0.75}>
                    {/* Root -> Step 1 */}
                    <SvgLink x1={590} y1={82} x2={branch.x} y2={166} progress={treeProg} tone={bTone} strokeWidth={isWin ? 4.5 : 2.5} />
                    <rect x={branch.x - 95} y={170} width={190} height={62} rx={14} fill={TOKENS.colors.surface} stroke={t.main} strokeWidth={2} />
                    <text x={branch.x} y={208} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
                      {branch.label}
                    </text>

                    {/* Step 1 -> Step 2 (PRM Checkpoint) */}
                    <SvgLink x1={branch.x} y1={232} x2={branch.x} y2={306} progress={treeProg} tone={bTone} strokeWidth={isWin ? 4.5 : 2.5} />
                    <rect
                      x={branch.x - 95}
                      y={310}
                      width={190}
                      height={66}
                      rx={14}
                      fill={prmLit ? t.bg : TOKENS.colors.surfaceMuted}
                      stroke={t.main}
                      strokeWidth={2}
                    />
                    <text x={branch.x} y={340} textAnchor="middle" fill={t.main} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                      {prmLit ? `PRM: ${branch.score} ${branch.stepOk ? "✓" : "✗"}` : "Intermediate"}
                    </text>
                    <text x={branch.x} y={364} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={14}>
                      step check
                    </text>

                    {/* Step 2 -> Selection Gate */}
                    <SvgLink x1={branch.x} y1={376} x2={590} y2={466} progress={gateLit ? 1 : 0.35} tone={bTone} strokeWidth={isWin ? 4.5 : 2.2} />
                  </g>
                );
              })}

              {/* Selection Gate */}
              <rect
                x={250}
                y={468}
                width={680}
                height={74}
                rx={18}
                fill={gateLit ? TONE_STYLES.cyan.bg : TOKENS.colors.surface}
                stroke={gateLit ? TOKENS.colors.accent : TOKENS.colors.borderStrong}
                strokeWidth={2.5}
              />
              <text x={590} y={513} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={22} fontWeight={800}>
                Majority Vote  ·  Unit Test Verifier  ·  PRM
              </text>

              {/* Gate -> Best Answer */}
              <SvgLink x1={590} y1={542} x2={590} y2={598} progress={winnerLit ? 1 : 0.2} tone="emerald" strokeWidth={4.5} arrow />
              <rect
                x={390}
                y={602}
                width={400}
                height={64}
                rx={18}
                fill={winnerLit ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted}
                stroke={winnerLit ? TOKENS.colors.accentEmerald : TOKENS.colors.border}
                strokeWidth={3}
              />
              <text
                x={590}
                y={642}
                textAnchor="middle"
                fill={winnerLit ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={23}
                fontWeight={800}
              >
                BEST VERIFIED SOLUTION (Path 3)
              </text>
            </svg>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 14: TOOL-INTERLEAVED THINKING (4-NODE DIAMOND LOOP)          */}
      {/* ================================================================= */}
      <SceneBeat window={w14}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* 4-Node Diamond Polygon Links (zero overlapping arrows) */}
          <svg width={1760} height={880} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {/* Top -> Right */}
            <SvgLink x1={1080} y1={140} x2={1360} y2={350} progress={diamondProg} tone="cyan" strokeWidth={4} arrow />
            {/* Right -> Bottom */}
            <SvgLink x1={1360} y1={530} x2={1080} y2={730} progress={diamondProg} tone="amber" strokeWidth={4} arrow />
            {/* Bottom -> Left */}
            <SvgLink x1={680} y1={730} x2={400} y2={530} progress={diamondProg} tone="cyan" strokeWidth={4} arrow />
            {/* Left -> Top */}
            <SvgLink x1={400} y1={350} x2={680} y2={140} progress={diamondProg} tone="emerald" strokeWidth={4} arrow />

            {/* Orbiting Packets */}
            <SvgPacket x1={1080} y1={140} x2={1360} y2={350} progress={p1} tone="cyan" radius={11} label="exec" />
            <SvgPacket x1={1360} y1={530} x2={1080} y2={730} progress={p2} tone="amber" radius={11} label="stderr" />
            <SvgPacket x1={680} y1={730} x2={400} y2={530} progress={p3} tone="cyan" radius={11} label="revise" />
            <SvgPacket x1={400} y1={350} x2={680} y2={140} progress={p4} tone="emerald" radius={11} label="re-run" />
          </svg>

          {/* Top Node: Think & Hypothesize */}
          <div style={{ position: "absolute", left: 640, top: 34, width: 480 }}>
            <NodeBox tag="01 · THINK" title="Hypothesize & Plan" subtitle="Pause mid-thought when real facts are needed" tone="cyan" glow>
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 8, color: TOKENS.colors.accent, fontFamily: TOKENS.fonts.mono, fontSize: 16 }}>
                <Brain size={20} /> &lt;think&gt; Run tests to confirm edge case
              </div>
            </NodeBox>
          </div>

          {/* Right Node: Call Real Tool */}
          <div style={{ position: "absolute", left: 1240, top: 356, width: 480 }}>
            <NodeBox
              tag="02 · CALL TOOL"
              title="Terminal · Repo · Tests"
              subtitle="Execute real commands instead of guessing"
              tone={frame >= terminalCue ? "cyan" : "neutral"}
              glow={frame >= terminalCue}
            >
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 12, color: TOKENS.colors.textSecondary, fontFamily: TOKENS.fonts.mono, fontSize: 16 }}>
                <Terminal size={20} color={TOKENS.colors.accent} /> pytest scheduler_test.py
              </div>
            </NodeBox>
          </div>

          {/* Bottom Node: Inspect Real Output */}
          <div style={{ position: "absolute", left: 640, top: 696, width: 480 }}>
            <NodeBox
              tag="03 · OBSERVE"
              title="Read Real Stack Trace"
              subtitle="Feed actual stdout/stderr straight into scratchpad"
              tone={frame >= outputCue ? "amber" : "neutral"}
              glow={frame >= outputCue}
            >
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentWarm, fontFamily: TOKENS.fonts.mono, fontSize: 16 }}>
                <Search size={20} /> AssertionError: cooldown overlap at 15:00
              </div>
            </NodeBox>
          </div>

          {/* Left Node: Revise & Verify */}
          <div style={{ position: "absolute", left: 40, top: 356, width: 480 }}>
            <NodeBox
              tag="04 · REVISE"
              title="Adjust & Re-Verify"
              subtitle="Update hypothesis and loop until tests pass"
              tone={frame >= adjustCue ? "emerald" : "neutral"}
              glow={frame >= adjustCue}
            >
              <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 16 }}>
                <RefreshCw size={20} /> Scientific loop, not daydreaming
              </div>
            </NodeBox>
          </div>

          {/* Center Live Test Monitor */}
          <div
            style={{
              position: "absolute",
              left: 690,
              top: 372,
              width: 380,
              padding: "22px 26px",
              borderRadius: 22,
              backgroundColor: allPass ? TONE_STYLES.emerald.bg : TOKENS.colors.surfaceMuted,
              border: `2px solid ${allPass ? TOKENS.colors.accentEmerald : TOKENS.colors.borderStrong}`,
              boxShadow: allPass ? `0 0 38px ${TOKENS.colors.accentEmeraldGlow}` : "0 16px 32px rgba(0,0,0,0.4)",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary, letterSpacing: "0.08em" }}>
              LIVE SANDBOX VERIFIER
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 36,
                fontWeight: 800,
                color: allPass ? TOKENS.colors.accentEmerald : frame >= outputCue ? TOKENS.colors.accentWarm : TOKENS.colors.accent,
              }}
            >
              {allPass ? "4 / 4 PASS ✓" : frame >= outputCue ? "3 / 4 FAIL" : "RUNNING..."}
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
