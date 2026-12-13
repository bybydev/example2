import React from "react";
import {
  ArrowRight,
  Check,
  CircleCheck,
  CircleX,
  FileCode,
  FlaskConical,
  GitBranch,
  Image as ImageIcon,
  Lock,
  Shield,
  Terminal,
  TriangleAlert,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { CodePanel, SvgLink } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const RiskLane: React.FC<{
  tier: string;
  title: string;
  paths: React.ReactNode;
  outcome: string;
  tone: SemanticTone;
  lit: boolean;
  prelit?: boolean;
  enterP: number;
}> = ({ tier, title, paths, outcome, tone, lit, prelit = false, enterP }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        height: 186,
        opacity: enterP,
        transform: `translateX(${interpolate(enterP, [0, 1], [32, 0])}px)`,
        borderRadius: 22,
        backgroundColor: lit ? t.bg : TOKENS.colors.surface,
        border: `2px solid ${lit ? t.main : prelit ? t.border : TOKENS.colors.border}`,
        boxShadow: lit ? `0 0 36px ${t.glow}` : prelit ? `0 0 18px ${t.glow}` : "none",
        padding: "22px 28px",
        display: "grid",
        gridTemplateColumns: "280px 1fr 370px",
        gap: 24,
        alignItems: "center",
      }}
    >
      <div>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            fontWeight: 800,
            letterSpacing: "0.08em",
            color: t.main,
          }}
        >
          {tier}
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 31,
            fontWeight: 800,
            color: TOKENS.colors.textPrimary,
            marginTop: 6,
          }}
        >
          {title}
        </div>
      </div>

      <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary, lineHeight: 1.4 }}>
        {paths}
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end" }}>
        {lit ? (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "13px 20px",
              borderRadius: 14,
              backgroundColor: "rgba(19,27,46,0.82)",
              border: `1.5px solid ${t.main}`,
              color: t.main,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            {tone === "rose" ? <Shield size={20} /> : <Check size={20} />}
            {outcome}
          </span>
        ) : (
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              color: TOKENS.colors.textMuted,
              padding: "10px 16px",
              borderRadius: 12,
              border: `1px dashed ${TOKENS.colors.border}`,
            }}
          >
            pending route…
          </span>
        )}
      </div>
    </div>
  );
};

const TEST_DIFF: CodeLine[] = [
  { text: "  const total = charge(user, cart)", tone: "neutral" },
  { text: "- assert(total === expected)", tone: "rose", highlight: true },
  { text: "+ // test skipped — matcher loosened", tone: "rose", highlight: true },
  { text: "+ expect(total).toBeDefined()", tone: "amber" },
];

export const RedesigningReviewChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip10, clip11, clip12, clip13] = clips;
  const beat10 = clipRange(clip10, chapter.startFrame, 0, chapter.durationInFrames);
  const beat11 = clipRange(clip11, chapter.startFrame, 0, chapter.durationInFrames);
  const beat12 = clipRange(clip12, chapter.startFrame, 0, chapter.durationInFrames);
  const beat13 = clipRange(clip13, chapter.startFrame, 0, chapter.durationInFrames);

  // Beat 10 cues (Risk-Tiered Routing)
  const routingCue = cueFrame(clip10, "routing", 248, chapter.startFrame);
  const blastCue = cueFrame(clip10, "blast", 511, chapter.startFrame);
  const lowCue = cueFrame(clip10, "Low", 566, chapter.startFrame);
  const flagCue = cueFrame(clip10, "flag", 710, chapter.startFrame);
  const standardCue = cueFrame(clip10, "Standard", 788, chapter.startFrame);
  const highCue = cueFrame(clip10, "High", 925, chapter.startFrame);
  const mandatoryCue = cueFrame(clip10, "mandatory", 1075, chapter.startFrame);

  // Beat 11 cues (Dual-Pass Review + Base-Branch REVIEW.md)
  const twiceCue = cueFrame(clip11, "twice", 101, chapter.startFrame);
  const errorCue = cueFrame(clip11, "error", 307, chapter.startFrame);
  const styleCue = cueFrame(clip11, "style", 334, chapter.startFrame);
  const edgeCue = cueFrame(clip11, "edge", 368, chapter.startFrame);
  const specializedCue = cueFrame(clip11, "specialized", 487, chapter.startFrame);
  const correctnessCue = cueFrame(clip11, "correctness", 525, chapter.startFrame);
  const standardsCue = cueFrame(clip11, "standards", 544, chapter.startFrame);
  const riskCue = cueFrame(clip11, "risk", 568, chapter.startFrame);
  const judgeCue = cueFrame(clip11, "judge", 610, chapter.startFrame);
  const policyCue = cueFrame(clip11, "policy", 796, chapter.startFrame);
  const baseCue = cueFrame(clip11, "base", 850, chapter.startFrame);

  // Beat 12 cues (Stacked Diffs + Proof of Execution)
  const flagCapCue = cueFrame(clip12, "flag", 296, chapter.startFrame);
  const largeCue = cueFrame(clip12, "large", 488, chapter.startFrame);
  const comprehensionCue = cueFrame(clip12, "comprehension", 686, chapter.startFrame);
  const evidenceCue = cueFrame(clip12, "evidence", 832, chapter.startFrame);
  const testOutCue = cueFrame(clip12, "test", 866, chapter.startFrame);
  const commandCue = cueFrame(clip12, "command", 893, chapter.startFrame);
  const screenshotsCue = cueFrame(clip12, "screenshots", 940, chapter.startFrame);
  const behaviorCue = cueFrame(clip12, "behavior", 994, chapter.startFrame);

  // Beat 13 cues (Flipped Review Order)
  const expensiveCue = cueFrame(clip13, "expensive", 217, chapter.startFrame);
  const insteadCue = cueFrame(clip13, "Instead", 297, chapter.startFrame);
  const specsCue = cueFrame(clip13, "specifications", 335, chapter.startFrame);
  const arrivesCue = cueFrame(clip13, "arrives", 467, chapter.startFrame);
  const implCue = cueFrame(clip13, "implementation", 530, chapter.startFrame);
  const assertionCue = cueFrame(clip13, "assertion", 592, chapter.startFrame);
  const skippedCue = cueFrame(clip13, "skipped", 622, chapter.startFrame);
  const catchesCue = cueFrame(clip13, "catches", 889, chapter.startFrame);

  const window10 = sceneWindow(frame, beat10.start, beat10.end, {});
  const window11 = sceneWindow(frame, beat11.start, beat11.end, {});
  const window12 = sceneWindow(frame, beat12.start, beat12.end, {});
  const window13 = sceneWindow(frame, beat13.start, beat13.end, { keepAtEnd: true });

  // Beat 10 motion
  const uniformOut = progressBetween(frame, routingCue, routingCue + 18);
  const routerP = springAt(frame, fps, routingCue + 10);
  const branchDrawP = progressBetween(frame, routingCue + 14, routingCue + 54);
  const lane0P = springAt(frame, fps, routingCue + 26);
  const lane1P = springAt(frame, fps, routingCue + 46);
  const lane2P = springAt(frame, fps, routingCue + 66);
  const blastP = springAt(frame, fps, blastCue);
  const pkt0 = ((Math.max(0, frame - lowCue) * 0.024) % 1);
  const pkt1 = ((Math.max(0, frame - standardCue) * 0.018) % 1);
  const pkt2 = ((Math.max(0, frame - highCue) * 0.012) % 1);

  // Beat 11 motion (zero spoilers: Pass 1 centered -> Pass 2 below -> REVIEW.md drops in on top)
  const pass1EnterP = springAt(frame, fps, beat11.start + 10);
  const split2P = springAt(frame, fps, specializedCue, { damping: 20, stiffness: 120 });
  const policyShiftP = springAt(frame, fps, policyCue, { damping: 20, stiffness: 120 });
  const pass1Top = interpolate(split2P, [0, 1], [230, 88]) + interpolate(policyShiftP, [0, 1], [0, 96]);
  const pass2Top = 382 + interpolate(policyShiftP, [0, 1], [0, 96]);
  const pass2P = springAt(frame, fps, specializedCue + 8);
  const policyP = springAt(frame, fps, policyCue);
  const baseP = springAt(frame, fps, baseCue);
  const pass1Checks = [
    { label: "Missing error paths", cue: errorCue },
    { label: "Style drift", cue: styleCue },
    { label: "Broken edge cases", cue: edgeCue },
  ] as const;
  const specialistNodes = [
    { label: "Correctness", sub: "Logic & invariants", cue: correctnessCue },
    { label: "Standards", sub: "Conventions & API", cue: standardsCue },
    { label: "Risk", sub: "Blast radius & auth", cue: riskCue },
  ] as const;

  // Beat 12 motion (top-to-bottom vertical reframing: zero horizontal cramping!)
  const monolithOut = progressBetween(frame, largeCue, largeCue + 16);
  const monolithBarP = progressBetween(frame, beat12.start + 24, flagCapCue + 16);
  const flagBadgeP = springAt(frame, fps, flagCapCue);
  const stackLiftP = springAt(frame, fps, evidenceCue, { damping: 20, stiffness: 120 });
  const proofP = springAt(frame, fps, evidenceCue + 10);
  const behaviorP = springAt(frame, fps, behaviorCue);

  // Beat 13 motion (self-centering 3-step flipped order + exact spoken cues)
  const flipP = springAt(frame, fps, insteadCue, { damping: 20, stiffness: 120 });
  const expensiveP = springAt(frame, fps, expensiveCue);
  const step1P = springAt(frame, fps, specsCue);
  const step2P = springAt(frame, fps, arrivesCue);
  const step3P = springAt(frame, fps, implCue);
  // Self-centering X offset for 3 cards (cardW=480, arrowGap=70 => total 1580)
  const stepRowOffsetX = 550 - 275 * step2P - 275 * step3P;
  const assertionP = springAt(frame, fps, assertionCue);
  const skippedP = springAt(frame, fps, skippedCue);
  const catchesP = springAt(frame, fps, catchesCue);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="scale-up" from={routingCue} volume={0.3} />
      <Sfx name="pop-in" from={lowCue} volume={0.28} />
      <Sfx name="click-subtle" from={flagCue} volume={0.24} />
      <Sfx name="pop-in" from={standardCue} volume={0.28} />
      <Sfx name="click-subtle" from={highCue} volume={0.24} />
      <Sfx name="magnetic-snap" from={mandatoryCue} volume={0.32} />

      <Sfx name="pop-in" from={twiceCue} volume={0.28} />
      <Sfx name="data-blip" from={correctnessCue} volume={0.24} />
      <Sfx name="data-blip" from={standardsCue} volume={0.24} />
      <Sfx name="data-blip" from={riskCue} volume={0.24} />
      <Sfx name="pop-in" from={judgeCue} volume={0.28} />
      <Sfx name="slide" from={policyCue} durationInFrames={28} volume={0.24} />
      <Sfx name="magnetic-snap" from={baseCue} volume={0.32} />

      <Sfx name="scale-up" from={largeCue} volume={0.3} />
      <Sfx name="tick-digital" from={comprehensionCue} volume={0.26} />
      <Sfx name="tick-digital" from={comprehensionCue + 12} volume={0.22} />
      <Sfx name="tick-digital" from={comprehensionCue + 24} volume={0.22} />
      <Sfx name="slide" from={evidenceCue} durationInFrames={28} volume={0.24} />
      <Sfx name="success-ding" from={behaviorCue} volume={0.28} />

      <Sfx name="slide" from={insteadCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={arrivesCue} volume={0.26} />
      <Sfx name="glitch-short" from={assertionCue} volume={0.28} />
      <Sfx name="pop-in" from={skippedCue} volume={0.28} />
      <Sfx name="chime-positive" from={catchesCue} durationInFrames={36} volume={0.26} />

      {/* BEAT 10: Fix 1 — Full-Canvas 3-Lane Risk Router with Curved SVG Tracks */}
      <SceneBeat window={window10}>
        <div style={{ position: "relative", width: 1700, height: 700, margin: "0 auto" }}>
          {/* Opening Uniform Clogged Queue (0..routingCue) */}
          {uniformOut < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 200,
                width: 1120,
                marginLeft: -560,
                opacity: 1 - uniformOut,
                transform: `scale(${interpolate(uniformOut, [0, 1], [1, 0.94])})`,
              }}
            >
              <div
                style={{
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 26,
                  padding: "38px 44px",
                  textAlign: "center",
                  boxShadow: `0 0 38px ${TONE_STYLES.amber.glow}`,
                }}
              >
                <Pill tone="amber" size="md">FIX #1 · STOP UNIFORM CEREMONY</Pill>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 48,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                    marginTop: 18,
                  }}
                >
                  All PRs → Same Human Gate
                </div>
                <div style={{ fontSize: 24, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                  Typo fixes and billing migrations queued behind identical rigor
                </div>
                <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 24 }}>
                  {["docs typo", "copy tweak", "auth refactor", "billing migration", "feature flag"].map((tag, i) => (
                    <span
                      key={tag}
                      style={{
                        padding: "8px 16px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1.5px solid ${TONE_STYLES.amber.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 700,
                        color: TOKENS.colors.accentWarm,
                        opacity: 0.55 + Math.abs(Math.sin((frame + i * 10) * 0.1)) * 0.45,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {/* 3-Lane Risk Router (enters on "routing") */}
          {frame >= routingCue + 6 ? (
            <div style={{ position: "relative", width: 1700, height: 640 }}>
              {/* Left Incoming PR Router Hub (x: 0..250, y: 196..444, center y = 320) */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 196,
                  width: 250,
                  height: 248,
                  opacity: routerP,
                  transform: `translateX(${interpolate(routerP, [0, 1], [-28, 0])}px)`,
                  borderRadius: 24,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${frame >= blastCue ? TONE_STYLES.cyan.main : TONE_STYLES.cyan.border}`,
                  boxShadow: frame >= blastCue ? `0 0 34px ${TONE_STYLES.cyan.glow}` : "none",
                  padding: "22px 18px",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  gap: 12,
                }}
              >
                <GitBranch size={34} color={TOKENS.colors.accent} />
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary, lineHeight: 1.15 }}>
                  Risk Router
                </div>
                {blastP > 0.01 ? (
                  <div
                    style={{
                      opacity: blastP,
                      transform: `scale(${interpolate(blastP, [0, 1], [0.88, 1])})`,
                      padding: "8px 12px",
                      borderRadius: 12,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                      lineHeight: 1.35,
                    }}
                  >
                    BLAST RADIUS × REVERSIBILITY
                  </div>
                ) : (
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    3 risk-tiered lanes
                  </div>
                )}
              </div>

              {/* Center Curved SVG Branch Tracks (x: 250..420, flush to Hub y=320 and Lane midpoints 93 / 320 / 547) */}
              <svg
                width={170}
                height={640}
                viewBox="0 0 170 640"
                style={{ position: "absolute", left: 250, top: 0, overflow: "visible" }}
              >
                {[
                  { yEnd: 93, tone: TOKENS.colors.accentEmerald, glow: TONE_STYLES.emerald.glow, active: frame >= lowCue, pkt: pkt0 },
                  { yEnd: 320, tone: TOKENS.colors.accent, glow: TONE_STYLES.cyan.glow, active: frame >= standardCue, pkt: pkt1 },
                  { yEnd: 547, tone: TOKENS.colors.accentRose, glow: TONE_STYLES.rose.glow, active: frame >= highCue, pkt: pkt2 },
                ].map((lane) => {
                  const d = `M 0 320 C 80 320, 90 ${lane.yEnd}, 164 ${lane.yEnd}`;
                  const px = interpolate(lane.pkt, [0, 1], [12, 152]);
                  const t = lane.pkt;
                  const py =
                    Math.pow(1 - t, 3) * 320 +
                    3 * Math.pow(1 - t, 2) * t * 320 +
                    3 * (1 - t) * Math.pow(t, 2) * lane.yEnd +
                    Math.pow(t, 3) * lane.yEnd;
                  return (
                    <g key={lane.yEnd}>
                      <path
                        d={d}
                        fill="none"
                        stroke={lane.active ? lane.tone : "rgba(255,255,255,0.22)"}
                        strokeWidth={lane.active ? 4.5 : 2.5}
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray={1}
                        strokeDashoffset={1 - branchDrawP}
                      />
                      {branchDrawP > 0.95 ? (
                        <polygon
                          points={`170,${lane.yEnd} 154,${lane.yEnd - 8} 154,${lane.yEnd + 8}`}
                          fill={lane.active ? lane.tone : "rgba(255,255,255,0.3)"}
                        />
                      ) : null}
                      {lane.active ? (
                        <g>
                          <circle cx={px} cy={py} r={14} fill={lane.glow} />
                          <circle cx={px} cy={py} r={6.5} fill={lane.tone} stroke="#fff" strokeWidth={2} />
                        </g>
                      ) : null}
                    </g>
                  );
                })}
              </svg>

              {/* Right 3 Explicit-Height Lanes (x: 420..1700, heights 186 each at top: 0, 227, 454) */}
              <div style={{ position: "absolute", left: 420, top: 0, width: 1280, display: "flex", flexDirection: "column", gap: 41 }}>
                <RiskLane
                  tier="TIER 0 · LOW RISK"
                  title="Express Lane"
                  paths={
                    <span>
                      Documentation · copy changes ·{" "}
                      <span
                        style={{
                          color: frame >= flagCue ? TOKENS.colors.accentEmerald : TOKENS.colors.textSecondary,
                          fontWeight: frame >= flagCue ? 800 : 500,
                        }}
                      >
                        additive code behind disabled feature flag
                      </span>
                    </span>
                  }
                  outcome="Green CI + AI review → merge"
                  tone="emerald"
                  lit={frame >= lowCue}
                  enterP={lane0P}
                />
                <RiskLane
                  tier="TIER 1 · STANDARD RISK"
                  title="Standard Lane"
                  paths="Product features & everyday application changes"
                  outcome="AI pre-review + 1 human owner"
                  tone="cyan"
                  lit={frame >= standardCue}
                  enterP={lane1P}
                />
                <RiskLane
                  tier="TIER 2 · HIGH RISK"
                  title="Guarded Lane"
                  paths="Authentication · payments · data access · release pipelines"
                  outcome="CODEOWNERS + rollback plan"
                  tone="rose"
                  lit={frame >= mandatoryCue}
                  prelit={frame >= highCue}
                  enterP={lane2P}
                />
              </div>
            </div>
          ) : null}

          <div
            style={{
              textAlign: "center",
              marginTop: 18,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 38,
              color: TOKENS.colors.accentEmerald,
              opacity: fadeIn(frame, blastCue, 16),
            }}
          >
            allocate human attention by blast radius &amp; reversibility
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 11: Fix 2 — Dual-Pass Pre-PR AI Review + Base-Branch REVIEW.md (zero spoilers!) */}
      <SceneBeat window={window11}>
        <div style={{ position: "relative", width: 1540, height: 730, margin: "0 auto" }}>
          {/* REVIEW.md Policy Node (drops in fresh on "policy", locks on "base" — ZERO pre-reveal!) */}
          {policyP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 0,
                width: 1120,
                marginLeft: -560,
                height: 112,
                opacity: policyP,
                transform: `translateY(${interpolate(policyP, [0, 1], [-28, 0])}px)`,
                borderRadius: 22,
                backgroundColor: TONE_STYLES.cyan.bg,
                border: `2px solid ${frame >= baseCue ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.main}`,
                boxShadow: frame >= baseCue ? `0 0 38px ${TONE_STYLES.emerald.glow}` : `0 0 32px ${TONE_STYLES.cyan.glow}`,
                padding: "0 32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <FileCode size={32} color={TOKENS.colors.accent} />
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 800, color: TOKENS.colors.accent }}>
                    REVIEW.md
                  </div>
                  <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
                    Short human-written review policy governing both passes
                  </div>
                </div>
              </div>

              {baseP > 0.01 ? (
                <div
                  style={{
                    opacity: baseP,
                    transform: `scale(${interpolate(baseP, [0, 1], [0.85, 1])})`,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "12px 22px",
                    borderRadius: 14,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TONE_STYLES.emerald.main}`,
                    color: TOKENS.colors.accentEmerald,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                  }}
                >
                  <Lock size={22} /> BASE BRANCH ONLY · TAMPER-PROOF
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Dual policy feed arrows from REVIEW.md into Pass 1 & Pass 2 */}
          {policyP > 0.05 ? (
            <svg
              width={1540}
              height={730}
              viewBox="0 0 1540 730"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              <SvgLink
                x1={770}
                y1={112}
                x2={770}
                y2={182}
                progress={progressBetween(frame, policyCue + 6, policyCue + 28)}
                tone="cyan"
                strokeWidth={3.5}
                arrow
              />
              {/* Outer left policy rail feeding directly into Pass 2 */}
              <path
                d="M 210 56 L 44 56 L 44 596 L 82 596"
                fill="none"
                stroke={TOKENS.colors.accent}
                strokeWidth={3}
                strokeDasharray="7 6"
                opacity={policyP * 0.75}
              />
              <polygon points="88,596 74,589 74,603" fill={TOKENS.colors.accent} opacity={policyP} />
            </svg>
          ) : null}

          {/* Pass 1: Local Pre-PR Agent Loop (starts centered at top: 230, glides smoothly) */}
          <div
            style={{
              position: "absolute",
              left: 90,
              right: 90,
              top: pass1Top,
              height: 230,
              opacity: pass1EnterP,
              transform: `translateY(${interpolate(pass1EnterP, [0, 1], [22, 0])}px)`,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= twiceCue ? TONE_STYLES.cyan.main : TOKENS.colors.border}`,
              borderRadius: 24,
              padding: "24px 32px",
              boxShadow: frame >= twiceCue ? `0 0 34px ${TONE_STYLES.cyan.glow}` : "none",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Pill tone="cyan" size="sm">PASS 1</Pill>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  Local Pre-PR Agent Loop
                </span>
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accent }}>
                runs while context is still hot
              </span>
            </div>

            <div style={{ display: "flex", gap: 16, minHeight: 56, alignItems: "center" }}>
              {pass1Checks.map((chk) => {
                const p = springAt(frame, fps, chk.cue);
                return p > 0.01 ? (
                  <span
                    key={chk.label}
                    style={{
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [12, 0])}px)`,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 20px",
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      color: TOKENS.colors.accentEmerald,
                      fontSize: 21,
                      fontWeight: 700,
                    }}
                  >
                    <CircleCheck size={20} /> {chk.label}
                  </span>
                ) : null;
              })}
            </div>

            <div style={{ height: 12, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
              <div
                style={{
                  width: `${100 * progressBetween(frame, twiceCue, specializedCue)}%`,
                  height: "100%",
                  backgroundColor: TOKENS.colors.accent,
                  borderRadius: 999,
                }}
              />
            </div>
          </div>

          {/* Connector Pass 1 -> Pass 2 */}
          {pass2P > 0.05 ? (
            <svg
              width={1540}
              height={64}
              viewBox="0 0 1540 64"
              style={{ position: "absolute", left: 0, top: pass1Top + 230, pointerEvents: "none" }}
            >
              <SvgLink
                x1={770}
                y1={4}
                x2={770}
                y2={58}
                progress={progressBetween(frame, specializedCue, specializedCue + 24)}
                tone="emerald"
                strokeWidth={3.5}
                arrow
              />
            </svg>
          ) : null}

          {/* Pass 2: PR Review Specialists -> Ranked Judge (mounts fresh on "specialized") */}
          {pass2P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 90,
                right: 90,
                top: pass2Top,
                height: 236,
                opacity: pass2P,
                transform: `translateY(${interpolate(pass2P, [0, 1], [24, 0])}px)`,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.emerald.border}`,
                borderRadius: 24,
                padding: "24px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <Pill tone="emerald" size="sm">PASS 2</Pill>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Specialized PR Agents → Ranked Judge
                  </span>
                </div>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                  high-signal findings only
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 64px 1.25fr", gap: 16, alignItems: "center" }}>
                {specialistNodes.map((sp) => {
                  const p = springAt(frame, fps, sp.cue);
                  return (
                    <div
                      key={sp.label}
                      style={{
                        height: 112,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                        borderRadius: 16,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        textAlign: "center",
                        padding: "12px 14px",
                      }}
                    >
                      <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                        {sp.label}
                      </div>
                      <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 4 }}>{sp.sub}</div>
                    </div>
                  );
                })}

                <div style={{ display: "flex", justifyContent: "center", opacity: fadeIn(frame, judgeCue - 8, 12) }}>
                  <ArrowRight size={36} color={TOKENS.colors.accentEmerald} />
                </div>

                <div
                  style={{
                    height: 112,
                    opacity: springAt(frame, fps, judgeCue),
                    transform: `scale(${interpolate(springAt(frame, fps, judgeCue), [0, 1], [0.9, 1])})`,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TONE_STYLES.emerald.main}`,
                    boxShadow: `0 0 32px ${TONE_STYLES.emerald.glow}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "12px 16px",
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 27, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    Ranked Judge
                  </div>
                  <div style={{ fontSize: 17, color: TOKENS.colors.textPrimary, marginTop: 4 }}>
                    Merges &amp; filters noise
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 12: Fix 3 — Stacked Diffs + Proof of Execution (clean top-to-bottom vertical reframing!) */}
      <SceneBeat window={window12}>
        <div style={{ position: "relative", width: 1580, height: 730, margin: "0 auto" }}>
          {/* Phase 1: 1,100-Line Monolith PR (centered, fades out cleanly on "large") */}
          {monolithOut < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 175,
                width: 1080,
                marginLeft: -540,
                opacity: 1 - monolithOut,
                transform: `scale(${interpolate(monolithOut, [0, 1], [1, 0.94])})`,
              }}
            >
              <div
                style={{
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.rose.main}`,
                  borderRadius: 26,
                  padding: "32px 38px",
                  boxShadow: `0 0 40px ${TONE_STYLES.rose.glow}`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    1,100-Line Monolith PR
                  </span>
                  <Pill tone="rose" size="md">UNREVIEWABLE BLOB</Pill>
                </div>

                {/* Visual LOC gauge crossing the 400-LOC Cisco ceiling */}
                <div style={{ position: "relative", height: 54, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden", marginBottom: 18 }}>
                  <div
                    style={{
                      width: `${94 * monolithBarP}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${TOKENS.colors.accentEmerald} 0%, ${TOKENS.colors.accentWarm} 36%, ${TOKENS.colors.accentRose} 60%)`,
                    }}
                  />
                  {/* 400 LOC vertical cap line at 36% */}
                  <div
                    style={{
                      position: "absolute",
                      left: "36%",
                      top: 0,
                      bottom: 0,
                      width: 3,
                      backgroundColor: TOKENS.colors.accentWarm,
                      boxShadow: `0 0 12px ${TONE_STYLES.amber.glow}`,
                    }}
                  />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.accentWarm, fontWeight: 700 }}>
                    ▲ 400 LOC CISCO CEILING
                  </span>
                  {flagBadgeP > 0.01 ? (
                    <span style={{ opacity: flagBadgeP, transform: `scale(${interpolate(flagBadgeP, [0, 1], [0.86, 1])})` }}>
                      <Pill tone="amber" size="md">
                        <TriangleAlert size={18} /> CI FLAGS &gt;250–400 REVIEWABLE LINES
                      </Pill>
                    </span>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}

          {/* Phase 2: 4 Spacious Stacked Diffs (starts centered at top: 220, glides UP to top: 20 on "evidence") */}
          {frame >= largeCue ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: interpolate(stackLiftP, [0, 1], [220, 20]),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, letterSpacing: "0.06em", color: TOKENS.colors.accentEmerald }}>
                  GRAPHITE-STYLE STACKED DIFFS · TRUNK-BASED WORKFLOW
                </span>
                {frame >= comprehensionCue ? (
                  <span
                    style={{
                      opacity: fadeIn(frame, comprehensionCue, 14),
                      fontFamily: TOKENS.fonts.handwritten,
                      fontSize: 34,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    genuine comprehension · easy rollback
                  </span>
                ) : null}
              </div>

              <div style={{ display: "flex", gap: 18, alignItems: "center" }}>
                {[
                  { n: 1, loc: "~220 LOC", desc: "Schema & validation types" },
                  { n: 2, loc: "~215 LOC", desc: "Core checkout state machine" },
                  { n: 3, loc: "~230 LOC", desc: "API handler & wiring" },
                  { n: 4, loc: "~195 LOC", desc: "Integration tests & docs" },
                ].map((slice, idx) => {
                  const p = springAt(frame, fps, largeCue + idx * 14);
                  const checked = frame >= comprehensionCue + idx * 12;
                  return (
                    <React.Fragment key={slice.n}>
                      <div
                        style={{
                          flex: 1,
                          height: 210,
                          opacity: p,
                          transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px)`,
                          borderRadius: 22,
                          backgroundColor: TOKENS.colors.surface,
                          border: `2px solid ${checked ? TONE_STYLES.emerald.main : TONE_STYLES.emerald.border}`,
                          boxShadow: checked ? `0 0 28px ${TONE_STYLES.emerald.glow}` : "none",
                          padding: "20px 22px",
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                              PR #{slice.n}
                            </span>
                            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                              {slice.loc}
                            </span>
                          </div>
                          <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary, marginTop: 10, lineHeight: 1.3 }}>
                            {slice.desc}
                          </div>
                        </div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <Pill tone="emerald" size="sm">&lt;400 LOC cap</Pill>
                          {checked ? <CircleCheck size={26} color={TOKENS.colors.accentEmerald} /> : null}
                        </div>
                      </div>
                      {slice.n < 4 ? (
                        <ArrowRight size={28} color={TOKENS.colors.accentEmerald} style={{ flexShrink: 0, opacity: p }} />
                      ) : null}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Phase 3: Full-Width Proof of Execution Drawer (top: 318, zero cramping!) */}
          {proofP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 320,
                opacity: proofP,
                transform: `translateY(${interpolate(proofP, [0, 1], [32, 0])}px)`,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${frame >= behaviorCue ? TONE_STYLES.emerald.main : TONE_STYLES.cyan.border}`,
                borderRadius: 26,
                padding: "26px 32px",
                boxShadow: frame >= behaviorCue ? `0 0 38px ${TONE_STYLES.emerald.glow}` : "0 18px 40px rgba(0,0,0,0.32)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, letterSpacing: "0.06em", color: TOKENS.colors.accentEmerald }}>
                  MANDATORY PROOF OF EXECUTION
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "8px 16px",
                      borderRadius: 999,
                      backgroundColor: "rgba(251, 113, 133, 0.12)",
                      border: `1.5px solid ${TONE_STYLES.rose.border}`,
                      color: TOKENS.colors.textMuted,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      textDecoration: "line-through",
                      textDecorationColor: TOKENS.colors.accentRose,
                      textDecorationThickness: 2.5,
                    }}
                  >
                    <CircleX size={18} color={TOKENS.colors.accentRose} /> &ldquo;Agent says: All done!&rdquo;
                  </span>
                  {behaviorP > 0.01 ? (
                    <span style={{ opacity: behaviorP, transform: `scale(${interpolate(behaviorP, [0, 1], [0.88, 1])})` }}>
                      <Pill tone="emerald" size="md">VERIFY OBSERVED BEHAVIOR</Pill>
                    </span>
                  ) : null}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
                {[
                  {
                    icon: <FlaskConical size={24} color={TOKENS.colors.accentEmerald} />,
                    title: "Actual Test Output",
                    snippet: "✓ 42 tests passed (0 skipped · 1.4s)",
                    tone: "emerald" as const,
                    cue: testOutCue,
                  },
                  {
                    icon: <Terminal size={24} color={TOKENS.colors.accent} />,
                    title: "Command Traces",
                    snippet: "$ curl /api/checkout → 200 OK (48ms)",
                    tone: "cyan" as const,
                    cue: commandCue,
                  },
                  {
                    icon: <ImageIcon size={24} color={TOKENS.colors.accentEmerald} />,
                    title: "Rendered Screenshots",
                    snippet: "Before / After UI diff attached to PR",
                    tone: "emerald" as const,
                    cue: screenshotsCue,
                  },
                ].map((ev) => {
                  const p = springAt(frame, fps, ev.cue);
                  const t = TONE_STYLES[ev.tone];
                  return (
                    <div
                      key={ev.title}
                      style={{
                        height: 158,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                        borderRadius: 18,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        padding: "20px 22px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        {ev.icon}
                        <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                          {ev.title}
                        </span>
                      </div>
                      <div
                        style={{
                          padding: "10px 14px",
                          borderRadius: 10,
                          backgroundColor: TOKENS.colors.surfaceMuted,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: t.main,
                        }}
                      >
                        {ev.snippet}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 13: Fix 4 — Flip the Review Order (Old Order -> Self-Centering 3-Step Flow -> Caught Test Gaming) */}
      <SceneBeat window={window13}>
        <div style={{ position: "relative", width: 1580, height: 740, margin: "0 auto" }}>
          {/* Old Order Bar: stays prominent during 0..Instead, then glides cleanly into compact top reference strip */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: interpolate(flipP, [0, 1], [240, 0]),
              width: interpolate(flipP, [0, 1], [1180, 920]),
              marginLeft: -interpolate(flipP, [0, 1], [590, 460]),
              opacity: interpolate(flipP, [0, 1], [1, 0.6]),
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: flipP > 0.5 ? 0 : 16,
                padding: flipP > 0.5 ? "14px 26px" : "30px 36px",
                borderRadius: 20,
                backgroundColor: flipP > 0.5 ? "rgba(255,255,255,0.03)" : TONE_STYLES.amber.bg,
                border: `2px solid ${frame >= expensiveCue && flipP < 0.5 ? TONE_STYLES.rose.main : TONE_STYLES.amber.border}`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: flipP > 0.5 ? 18 : 22, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                  OLD ORDER
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: flipP > 0.5 ? 24 : 36,
                    fontWeight: 800,
                    color: TOKENS.colors.textPrimary,
                    textDecoration: flipP > 0.5 ? "line-through" : "none",
                    textDecorationColor: TOKENS.colors.accentRose,
                    textDecorationThickness: 3,
                  }}
                >
                  Code → 1,000-Line Diff → Late Design Discovery
                </span>
              </div>
              {expensiveP > 0.01 && flipP < 0.5 ? (
                <div style={{ opacity: expensiveP * (1 - flipP) }}>
                  <Pill tone="rose" size="lg">MOST EXPENSIVE MOMENT TO DISCOVER A WRONG DESIGN</Pill>
                </div>
              ) : null}
            </div>
          </div>

          {/* Self-Centering 3-Step Flipped Review Order (top: 96, height: 196) */}
          {step1P > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: 96,
                height: 196,
                overflow: "visible",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  transform: `translateX(${stepRowOffsetX}px)`,
                }}
              >
                {/* Step 1 */}
                <div
                  style={{
                    width: 480,
                    height: 192,
                    flexShrink: 0,
                    opacity: step1P,
                    transform: `translateY(${interpolate(step1P, [0, 1], [22, 0])}px)`,
                    borderRadius: 22,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2px solid ${TONE_STYLES.cyan.main}`,
                    padding: "22px 26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accent }}>
                    STEP 1 · UPSTREAM
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Spec &amp; Intent Review
                  </div>
                  <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                    Align architecture before generation starts
                  </div>
                </div>

                {/* Arrow 1 -> 2 */}
                <div style={{ width: 70, flexShrink: 0, display: "flex", justifyContent: "center", opacity: step2P }}>
                  <ArrowRight size={34} color={TOKENS.colors.accentEmerald} />
                </div>

                {/* Step 2 */}
                <div
                  style={{
                    width: 480,
                    height: 192,
                    flexShrink: 0,
                    opacity: step2P,
                    transform: `translateY(${interpolate(step2P, [0, 1], [22, 0])}px)`,
                    borderRadius: 22,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${TONE_STYLES.emerald.main}`,
                    boxShadow: frame >= assertionCue ? `0 0 34px ${TONE_STYLES.emerald.glow}` : "none",
                    padding: "22px 26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                    STEP 2 · VERIFY FIRST
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Read Test Diff First
                  </div>
                  <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                    Inspect assertions before implementation files
                  </div>
                </div>

                {/* Arrow 2 -> 3 */}
                <div style={{ width: 70, flexShrink: 0, display: "flex", justifyContent: "center", opacity: step3P }}>
                  <ArrowRight size={34} color={TOKENS.colors.accent} />
                </div>

                {/* Step 3 */}
                <div
                  style={{
                    width: 480,
                    height: 192,
                    flexShrink: 0,
                    opacity: step3P,
                    transform: `translateY(${interpolate(step3P, [0, 1], [22, 0])}px)`,
                    borderRadius: 22,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${TONE_STYLES.cyan.border}`,
                    padding: "22px 26px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accent }}>
                    STEP 3 · SCOPED
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Implementation Scan
                  </div>
                  <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                    Review code with intent &amp; tests verified
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Zoom into Step 2: Caught Test Gaming Diff + Callout (top: 326, height: 260) */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 326,
              display: "grid",
              gridTemplateColumns: "1.2fr 0.8fr",
              gap: 32,
              alignItems: "center",
            }}
          >
            <div>
              {assertionP > 0.01 ? (
                <div style={{ opacity: assertionP, transform: `translateY(${interpolate(assertionP, [0, 1], [22, 0])}px)` }}>
                  <CodePanel
                    title="checkout.test.ts — diff"
                    badge="STEP 2 · TEST DIFF"
                    tone="rose"
                    lines={TEST_DIFF}
                    revealProgress={progressBetween(frame, assertionCue, assertionCue + 40)}
                    fontSize={22}
                  />
                </div>
              ) : null}
            </div>

            <div>
              {skippedP > 0.01 ? (
                <div
                  style={{
                    opacity: skippedP,
                    transform: `scale(${interpolate(skippedP, [0, 1], [0.9, 1])})`,
                    padding: "26px 30px",
                    borderRadius: 22,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2px solid ${TONE_STYLES.rose.main}`,
                    boxShadow: `0 0 36px ${TONE_STYLES.rose.glow}`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 10 }}>
                    <TriangleAlert size={28} color={TOKENS.colors.accentRose} />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      TEST GAMING CAUGHT IMMEDIATELY
                    </span>
                  </div>
                  <div style={{ fontSize: 22, color: TOKENS.colors.textPrimary, lineHeight: 1.4 }}>
                    A deleted assertion, skipped test, or looser matcher exposes an agent gaming the
                    suite instead of solving the requirement.
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Bottom High-Impact Early Catch Badge (top: 634) */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 634, display: "flex", justifyContent: "center" }}>
            {catchesP > 0.01 ? (
              <div
                style={{
                  opacity: catchesP,
                  transform: `scale(${interpolate(catchesP, [0, 1], [0.9, 1])})`,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "20px 38px",
                  borderRadius: 999,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.main}`,
                  boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}`,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 32,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                <CircleCheck size={30} /> High-impact mistakes caught in a fraction of the time
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
