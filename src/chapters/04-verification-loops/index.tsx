import React from "react";
import {
  Activity,
  CheckCircle2,
  PowerOff,
  RotateCcw,
  ShieldAlert,
  Target,
  UserCheck,
  XCircle,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CheckRow, NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

export const VerificationLoopsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c12 = clips[0];
  const c13 = clips[1];
  const c14 = clips[2];

  const b12 = clipRange(c12, chapter.startFrame, 0, 900);
  const b13 = clipRange(c13, chapter.startFrame, b12.end, 860);
  const b14 = clipRange(c14, chapter.startFrame, b13.end, 900);

  const w12 = sceneWindow(frame, b12.start, b12.end);
  const w13 = sceneWindow(frame, b13.start, b13.end);
  const w14 = sceneWindow(frame, b14.start, b14.end, { keepAtEnd: true });

  // Beat 12 cues
  const b12Prob = cueFrame(c12, "probabilistic", 40, chapter.startFrame);
  const b12Verifiers = cueFrame(c12, "verifiers", 320, chapter.startFrame);
  const b12Oracles = cueFrame(c12, "oracles", 520, chapter.startFrame);
  const b12Evidence = cueFrame(c12, "evidence", 690, chapter.startFrame);
  const b12Iteration = cueFrame(c12, "iteration", 790, chapter.startFrame);

  // Beat 13 cues
  const b13Surprises = cueFrame(c13, "surprises", 120, chapter.startFrame);
  const b13Blind = cueFrame(c13, "blind", 330, chapter.startFrame);
  const b13Compounds = cueFrame(c13, "compounds", 480, chapter.startFrame);
  const b13Caught = cueFrame(c13, "caught", 640, chapter.startFrame);
  const b13Intelligence = cueFrame(c13, "intelligence", 790, chapter.startFrame);

  // Beat 14 cues
  const b14Doom = cueFrame(c14, "doom", 120, chapter.startFrame);
  const b14Oscillating = cueFrame(c14, "oscillating", 300, chapter.startFrame);
  const b14Patterns = cueFrame(c14, "patterns", 470, chapter.startFrame);
  const b14Intervenes = cueFrame(c14, "intervenes", 620, chapter.startFrame);
  const b14Pause = cueFrame(c14, "pause", 780, chapter.startFrame);

  // Beat 12 animations
  const verifiersLit = frame >= b12Verifiers;
  const oracleFailed = frame >= b12Oracles && frame < b12Iteration;
  const allPassed = frame >= b12Iteration;
  const tracePkt = progressBetween(frame, b12Evidence, b12Iteration);

  // Beat 13 animations
  const roseDriftDraw = progressBetween(frame, b13Blind, b13Compounds + 50);
  const emeraldConvergeDraw = progressBetween(frame, b13Caught - 20, b13Intelligence + 20);
  const bullseyePop = springAt(frame, fps, b13Intelligence, { damping: 14, stiffness: 150 });

  // Beat 14 animations
  const breakerOpen = springAt(frame, fps, b14Intervenes, { damping: 14, stiffness: 160 });
  const attemptCount =
    frame < b14Oscillating
      ? 1
      : Math.min(5, 1 + Math.floor((Math.min(frame, b14Intervenes) - b14Oscillating) / 28));
  const pingPongPhase =
    frame >= b14Oscillating && frame < b14Intervenes
      ? Math.sin((frame - b14Oscillating) * 0.25)
      : 0;
  const recoveryLit = frame >= b14Pause;

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 12 SFX */}
      <Sfx name="pop-in" from={b12Prob} volume={0.24} />
      <Sfx name="magnetic-snap" from={b12Verifiers} volume={0.28} />
      <Sfx name="error-buzz" from={b12Oracles} volume={0.24} />
      <Sfx name="data-blip" from={b12Evidence} volume={0.28} />
      <Sfx name="success-ding" from={b12Iteration} durationInFrames={36} volume={0.3} />

      {/* Beat 13 SFX */}
      <Sfx name="whoosh-soft" from={b13Surprises} durationInFrames={34} volume={0.22} />
      <Sfx name="slide" from={b13Blind} durationInFrames={26} volume={0.22} />
      <Sfx name="thud-low" from={b13Compounds} volume={0.26} />
      <Sfx name="magnetic-snap" from={b13Caught} volume={0.28} />
      <Sfx name="chime-positive" from={b13Intelligence} durationInFrames={40} volume={0.28} />

      {/* Beat 14 SFX */}
      <Sfx name="glitch-short" from={b14Doom} volume={0.28} />
      <Sfx name="tick-digital" from={b14Oscillating} volume={0.26} />
      <Sfx name="tick-digital" from={b14Oscillating + 28} volume={0.26} />
      <Sfx name="tick-digital" from={b14Oscillating + 56} volume={0.26} />
      <Sfx name="ping-radar" from={b14Patterns} durationInFrames={36} volume={0.24} />
      <Sfx name="toggle-off" from={b14Intervenes} volume={0.32} />
      <Sfx name="chime-positive" from={b14Pause} durationInFrames={40} volume={0.26} />

      {/* BEAT 12: Deterministic Oracles Closed Circuit (Full-Canvas — No SectionTitle) */}
      <SceneBeat window={w12}>
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          <svg
            width={1760}
            height={840}
            viewBox="0 0 1760 840"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Top forward edge: Model Patch -> Deterministic Oracles */}
            <SvgLink x1={555} y1={260} x2={835} y2={260} progress={1} tone="cyan" strokeWidth={4} arrow />
            {/* Right downward drop from Oracles -> bottom return rail */}
            <SvgLink
              x1={1150}
              y1={545}
              x2={1150}
              y2={685}
              progress={verifiersLit ? 1 : 0.35}
              tone={oracleFailed ? "rose" : "amber"}
              strokeWidth={4}
            />
            {/* Bottom return rail: right -> left */}
            <SvgLink
              x1={1150}
              y1={685}
              x2={310}
              y2={685}
              progress={verifiersLit ? 1 : 0.35}
              tone={oracleFailed ? "amber" : "cyan"}
              strokeWidth={4}
              dashed
            />
            {/* Left upward return rail -> Model Patch */}
            <SvgLink
              x1={310}
              y1={685}
              x2={310}
              y2={395}
              progress={verifiersLit ? 1 : 0.35}
              tone={oracleFailed ? "amber" : "cyan"}
              strokeWidth={4}
              dashed
              arrow
            />

            {/* Right pass exit -> Verified Badge */}
            <SvgLink
              x1={1455}
              y1={295}
              x2={1555}
              y2={295}
              progress={allPassed ? 1 : 0}
              tone="emerald"
              strokeWidth={4.5}
              arrow
            />

            <SvgPacket
              x1={1150}
              y1={685}
              x2={310}
              y2={685}
              progress={tracePkt}
              tone="amber"
              label="AssertionError: expected 200, got 401"
            />
          </svg>

          {/* Left: Model Patch Node */}
          <div style={{ position: "absolute", left: 95, top: 155, width: 450 }}>
            <NodeBox
              tag={allPassed ? "TURN 02 · GROUNDED FIX" : "TURN 01 · PROBABILISTIC"}
              title={allPassed ? "Refined Code Patch" : "Generated Code Patch"}
              subtitle={
                allPassed
                  ? "Updated middleware with exact test evidence"
                  : "Fast generation, may contain subtle logic slips"
              }
              tone={allPassed ? "emerald" : frame >= b12Prob ? "amber" : "cyan"}
              glow
            />
          </div>

          {/* Center-Right: Deterministic Oracles Stack */}
          <div
            style={{
              position: "absolute",
              left: 845,
              top: 90,
              width: 600,
              padding: "24px 28px",
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                allPassed
                  ? TOKENS.colors.accentEmerald
                  : oracleFailed
                    ? TOKENS.colors.accentRose
                    : verifiersLit
                      ? TOKENS.colors.accent
                      : TOKENS.colors.border
              }`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accent }}>
                DETERMINISTIC ORACLES
              </span>
              <Pill tone={allPassed ? "emerald" : oracleFailed ? "rose" : "cyan"} size="sm">
                {allPassed ? "ALL PASS" : oracleFailed ? "1 FAILED" : "VERIFYING"}
              </Pill>
            </div>
            <CheckRow label="Type Checker" detail="tsc --noEmit" status="PASS" tone="emerald" active={verifiersLit} />
            <CheckRow label="Linter" detail="eslint + formatting" status="PASS" tone="emerald" active={verifiersLit} />
            <CheckRow
              label="Automated Test Suite"
              detail="auth.spec.ts (42 tests)"
              status={allPassed ? "42/42 PASS" : oracleFailed ? "1 FAIL" : "PENDING"}
              tone={allPassed ? "emerald" : oracleFailed ? "rose" : "neutral"}
              icon={allPassed ? "✓" : oracleFailed ? "✕" : "•"}
              active={verifiersLit}
            />
            <CheckRow label="Production Build" detail="bundle + smoke check" status={allPassed ? "PASS" : "WAIT"} tone="emerald" active={allPassed} />
          </div>

          {/* Far Right: Verified Stamp */}
          <div
            style={{
              position: "absolute",
              left: 1565,
              top: 230,
              width: 170,
              height: 130,
              borderRadius: 22,
              backgroundColor: allPassed ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.02)",
              border: `2px solid ${allPassed ? TOKENS.colors.accentEmerald : TOKENS.colors.border}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              boxShadow: allPassed ? `0 0 36px ${TOKENS.colors.accentEmeraldGlow}` : "none",
              opacity: allPassed ? 1 : 0.28,
            }}
          >
            <CheckCircle2 size={42} color={allPassed ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted} />
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 18,
                fontWeight: 800,
                color: allPassed ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted,
              }}
            >
              SHIPPED
            </span>
          </div>

          {/* Bottom Feedback Label */}
          <div
            style={{
              position: "absolute",
              left: 520,
              top: 716,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 38,
              color: TOKENS.colors.accentWarm,
              opacity: fadeIn(frame, b12Evidence, 12),
            }}
          >
            Concrete failure trace turns guessing into grounded iteration
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 13: Feedback Beats Raw Model Size (Full-Canvas Convergence Field — No SectionTitle) */}
      <SceneBeat window={w13}>
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          <svg width={1760} height={840} viewBox="0 0 1760 840">
            {/* Subtle horizontal reference rail */}
            <line
              x1={160}
              y1={420}
              x2={1520}
              y2={420}
              stroke="rgba(255,255,255,0.08)"
              strokeWidth={2}
              strokeDasharray="10 10"
            />

            {/* Upper Path: Larger Model · Zero Feedback (Drifts off course) */}
            <SvgPathDraw
              d="M 180 410 C 480 390, 740 310, 1020 225 C 1220 165, 1380 130, 1510 118"
              progress={Math.max(0.08, roseDriftDraw)}
              tone="rose"
              strokeWidth={5}
            />

            {/* 3 Compounding Assumption Drift Markers */}
            {[
              { x: 560, y: 360, label: "Slip 1" },
              { x: 920, y: 258, label: "Compounds" },
              { x: 1260, y: 158, label: "Collapse" },
            ].map((m, idx) => (
              <g key={m.label} opacity={fadeIn(frame, b13Compounds + idx * 10, 10)}>
                <circle cx={m.x} cy={m.y} r={10} fill={TOKENS.colors.accentRose} />
                <text
                  x={m.x}
                  y={m.y - 20}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentRose}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={16}
                  fontWeight={700}
                >
                  {m.label}
                </text>
              </g>
            ))}

            {/* Lower Path: Smaller Model · Fast Verifiers (Bounces off guardrails onto bullseye) */}
            <SvgPathDraw
              d="M 180 430 L 560 555 L 740 440 L 1060 515 L 1220 426 L 1490 420"
              progress={Math.max(0.05, emeraldConvergeDraw)}
              tone="emerald"
              strokeWidth={6}
            />

            {/* 2 Verifier Bumper Arcs */}
            {[
              { x: 560, y: 565, label: "Type Check Catch" },
              { x: 1060, y: 525, label: "Unit Test Catch" },
            ].map((b, idx) => (
              <g key={b.label} opacity={fadeIn(frame, b13Caught + idx * 14, 12)}>
                <path
                  d={`M ${b.x - 42} ${b.y + 12} Q ${b.x} ${b.y + 38} ${b.x + 42} ${b.y + 12}`}
                  fill="none"
                  stroke={TOKENS.colors.accent}
                  strokeWidth={5}
                  strokeLinecap="round"
                />
                <text
                  x={b.x}
                  y={b.y + 60}
                  textAnchor="middle"
                  fill={TOKENS.colors.accent}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={17}
                  fontWeight={700}
                >
                  {b.label}
                </text>
              </g>
            ))}

            {/* Right Target Bullseye */}
            <g transform="translate(1540, 420)">
              <circle
                r={78}
                fill={bullseyePop > 0.3 ? "rgba(52, 211, 153, 0.12)" : "rgba(255,255,255,0.03)"}
                stroke={bullseyePop > 0.3 ? TOKENS.colors.accentEmerald : TOKENS.colors.border}
                strokeWidth={2.5}
              />
              <circle
                r={46}
                fill="none"
                stroke={bullseyePop > 0.3 ? TOKENS.colors.accentEmerald : TOKENS.colors.border}
                strokeWidth={2}
              />
              <circle
                r={16}
                fill={bullseyePop > 0.3 ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted}
              />
            </g>
          </svg>

          {/* Start Node */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 376,
              padding: "16px 22px",
              borderRadius: 16,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            TASK START
          </div>

          {/* Upper Track Label */}
          <div style={{ position: "absolute", left: 260, top: 140 }}>
            <Pill tone="rose" size="md">
              LARGER MODEL · ZERO FEEDBACK (OPEN LOOP)
            </Pill>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, color: TOKENS.colors.accentRose, fontFamily: TOKENS.fonts.mono, fontSize: 18 }}>
              <XCircle size={20} /> Misses target when assumptions compound
            </div>
          </div>

          {/* Lower Track Label */}
          <div style={{ position: "absolute", left: 260, top: 675 }}>
            <Pill tone="emerald" size="md">
              MID-TIER MODEL · FAST HARNESS VERIFIERS (CLOSED LOOP)
            </Pill>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 18 }}>
              <Target size={20} /> Speed of feedback locks straight onto working code
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 14: Detecting & Breaking Doom Loops (Full-Canvas Watchdog, keepAtEnd) */}
      <SceneBeat window={w14}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 340px 1fr",
            gap: 44,
            alignItems: "center",
            height: 820,
          }}
        >
          {/* Left: Oscillating Doom Loop */}
          <div
            style={{
              padding: "32px 34px",
              borderRadius: 24,
              backgroundColor: "rgba(251, 113, 133, 0.06)",
              border: `2px solid ${
                breakerOpen > 0.3 ? TOKENS.colors.border : TOKENS.colors.accentRose
              }`,
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                DOOM LOOP DETECTED
              </span>
              <Pill tone="rose" size="sm">
                ATTEMPT {attemptCount} / 5
              </Pill>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
              <div
                style={{
                  flex: 1,
                  padding: "18px 20px",
                  borderRadius: 16,
                  backgroundColor:
                    pingPongPhase > 0.1 ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${
                    pingPongPhase > 0.1 ? TOKENS.colors.accentRose : TOKENS.colors.border
                  }`,
                  fontFamily: TOKENS.fonts.mono,
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 700 }}>Fix A</div>
                <div style={{ fontSize: 14, color: TOKENS.colors.accentRose, marginTop: 4 }}>
                  breaks Err #402
                </div>
              </div>

              <Activity size={32} color={TOKENS.colors.accentRose} />

              <div
                style={{
                  flex: 1,
                  padding: "18px 20px",
                  borderRadius: 16,
                  backgroundColor:
                    pingPongPhase < -0.1 ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted,
                  border: `1.5px solid ${
                    pingPongPhase < -0.1 ? TOKENS.colors.accentRose : TOKENS.colors.border
                  }`,
                  fontFamily: TOKENS.fonts.mono,
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 700 }}>Fix B</div>
                <div style={{ fontSize: 14, color: TOKENS.colors.accentRose, marginTop: 4 }}>
                  breaks Err #118
                </div>
              </div>
            </div>

            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
              Signature hash: <span style={{ color: TOKENS.colors.accentWarm }}>0x9f2a · repeated 4×</span>
            </div>
          </div>

          {/* Center: Harness Watchdog & Animated Circuit Breaker */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 20,
              padding: "30px 24px",
              borderRadius: 24,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                frame >= b14Patterns ? TOKENS.colors.accentWarm : TOKENS.colors.border
              }`,
              boxShadow:
                frame >= b14Intervenes ? `0 0 36px ${TOKENS.colors.accentWarmGlow}` : "none",
            }}
          >
            <ShieldAlert size={40} color={TOKENS.colors.accentWarm} />
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
                HARNESS WATCHDOG
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700, marginTop: 4 }}>
                Circuit Breaker
              </div>
            </div>

            {/* Animated SVG Switch Blade */}
            <svg width={220} height={90} viewBox="0 0 220 90">
              <line x1={20} y1={58} x2={70} y2={58} stroke={TOKENS.colors.accentRose} strokeWidth={5} strokeLinecap="round" />
              <line x1={150} y1={58} x2={200} y2={58} stroke={TOKENS.colors.accentEmerald} strokeWidth={5} strokeLinecap="round" />
              <circle cx={70} cy={58} r={8} fill={TOKENS.colors.accentWarm} />
              <circle cx={150} cy={58} r={8} fill={TOKENS.colors.accentEmerald} />
              <line
                x1={70}
                y1={58}
                x2={150}
                y2={interpolate(breakerOpen, [0, 1], [58, 16])}
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={6}
                strokeLinecap="round"
              />
            </svg>

            <Pill tone={breakerOpen > 0.3 ? "amber" : "neutral"} size="sm">
              <PowerOff size={15} /> {breakerOpen > 0.3 ? "LOOP TRIPPED" : "MONITORING"}
            </Pill>
          </div>

          {/* Right: Clean Recovery Branches */}
          <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
            <NodeBox
              tag="RECOVERY 01 · STEERING"
              title="Inject Step-Back Nudge"
              subtitle="Force model to stop patching symptoms and re-read root cause"
              tone="cyan"
              glow={recoveryLit}
              dim={!recoveryLit}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, color: TOKENS.colors.accent, fontFamily: TOKENS.fonts.mono, fontSize: 15 }}>
                <RotateCcw size={18} /> Cap retry budget + reset strategy
              </div>
            </NodeBox>

            <NodeBox
              tag="RECOVERY 02 · ESCALATION"
              title="Pause & Ask Human"
              subtitle="Surface failing diff & hypothesis cleanly instead of burning tokens"
              tone="emerald"
              glow={recoveryLit}
              dim={!recoveryLit}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 12, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 15 }}>
                <UserCheck size={18} /> Clean handoff with exact context
              </div>
            </NodeBox>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
