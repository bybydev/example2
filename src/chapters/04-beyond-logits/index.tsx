import React from "react";
import { AlertTriangle, Check } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";

const ATTN_GRID = [
  [0.9, 0.2, 0.1, 0.1, 0.05],
  [0.3, 0.85, 0.2, 0.1, 0.1],
  [0.1, 0.35, 0.95, 0.2, 0.15],
  [0.15, 0.1, 0.4, 0.9, 0.2],
  [0.2, 0.1, 0.8, 0.25, 0.88],
];

const OFFLINE_TOKENS = ["The", "proof", "follows", "by", "induction."];
const DRIFT_TOKENS = ["The", "proof", "maybe", "loops", "into", "hallucination..."];

// Build smooth bimodal teacher curve and Forward/Reverse KL student curves in SVG space (0..700 x 0..220)
const gaussian = (x: number, mu: number, sigma: number, amp: number): number =>
  amp * Math.exp(-0.5 * ((x - mu) / sigma) ** 2);

const buildCurvePath = (fn: (x: number) => number, xStart = 30, xEnd = 670, baseline = 195): string => {
  const pts: string[] = [];
  for (let x = xStart; x <= xEnd; x += 8) {
    const y = baseline - fn(x);
    pts.push(`${x === xStart ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

const TEACHER_CURVE = buildCurvePath(
  (x) => gaussian(x, 210, 56, 150) + gaussian(x, 495, 56, 132)
);
const FORWARD_KL_STUDENT = buildCurvePath((x) => gaussian(x, 352, 165, 92));
const REVERSE_KL_STUDENT = buildCurvePath((x) => gaussian(x, 210, 48, 146));

export const BeyondLogitsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c7 = clips[0];
  const c8 = clips[1];
  const c9 = clips[2];

  const r7 = clipRange(c7, chapter.startFrame, 0, 1040);
  const r8 = clipRange(c8, chapter.startFrame, r7.end, 1040);
  const r9 = clipRange(c9, chapter.startFrame, r8.end, 1040);

  const w7 = sceneWindow(frame, r7.start, r7.end);
  const w8 = sceneWindow(frame, r8.start, r8.end);
  const w9 = sceneWindow(frame, r9.start, r9.end, { keepAtEnd: true });

  // Beat 7 cues
  const shallowCue = cueFrame(c7, "shallow", Math.round(r7.duration * 0.16), chapter.startFrame);
  const hoodCue = cueFrame(c7, "hood", Math.round(r7.duration * 0.30), chapter.startFrame);
  const bridgesCue = cueFrame(c7, "bridges", Math.round(r7.duration * 0.45), chapter.startFrame);
  const attentionCue = cueFrame(c7, "attention", Math.round(r7.duration * 0.56), chapter.startFrame);
  const secondCue = cueFrame(c7, "second", Math.round(r7.duration * 0.72), chapter.startFrame);
  const focusCue = cueFrame(c7, "focus", Math.round(r7.duration * 0.88), chapter.startFrame);

  // Beat 8 cues
  const offlineCue = cueFrame(c8, "offline", Math.round(r8.duration * 0.14), chapter.startFrame);
  const prefixesCue = cueFrame(c8, "prefixes", Math.round(r8.duration * 0.32), chapter.startFrame);
  const awkwardCue = cueFrame(c8, "awkward", Math.round(r8.duration * 0.50), chapter.startFrame);
  const snowballCue = cueFrame(c8, "snowball", Math.round(r8.duration * 0.66), chapter.startFrame);
  const exposureCue = cueFrame(c8, "exposure", Math.round(r8.duration * 0.78), chapter.startFrame);
  const quirkCue = cueFrame(c8, "quirk", Math.round(r8.duration * 0.90), chapter.startFrame);

  // Beat 9 cues
  const upgradesCue = cueFrame(c9, "upgrades", Math.round(r9.duration * 0.10), chapter.startFrame);
  const candidateCue = cueFrame(c9, "candidate", Math.round(r9.duration * 0.28), chapter.startFrame);
  const graderCue = cueFrame(c9, "grader", Math.round(r9.duration * 0.42), chapter.startFrame);
  const smearingCue = cueFrame(c9, "smearing", Math.round(r9.duration * 0.66), chapter.startFrame);
  const seekingCue = cueFrame(c9, "seeking", Math.round(r9.duration * 0.78), chapter.startFrame);
  const conflictingCue = cueFrame(c9, "conflicting", Math.round(r9.duration * 0.90), chapter.startFrame);

  // Beat 7 anims
  const bridgesDraw = progressBetween(frame, bridgesCue, bridgesCue + 24);
  const attnPop = springAt(frame, fps, attentionCue);
  const focusSync = progressBetween(frame, focusCue, focusCue + 20);

  // Beat 8 anims
  const offlineProg = progressBetween(frame, offlineCue, prefixesCue + 12);
  const driftProg = progressBetween(frame, awkwardCue, snowballCue + 20);
  const exposureBadge = springAt(frame, fps, exposureCue);

  // Beat 9 anims
  const loopPkt1 = pulse(frame, candidateCue, 42);
  const loopPkt2 = pulse(frame, graderCue, 42);
  const fwdCurveDraw = progressBetween(frame, smearingCue - 6, smearingCue + 24);
  const revCurveDraw = progressBetween(frame, seekingCue - 4, seekingCue + 24);
  const lockedPop = springAt(frame, fps, conflictingCue);

  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;
  const emerald = TONE_STYLES.emerald;
  const rose = TONE_STYLES.rose;

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 7 SFX */}
      <Sfx name="click-subtle" from={shallowCue} volume={0.28} />
      <Sfx name="slide" from={hoodCue} durationInFrames={28} volume={0.26} />
      <Sfx name="magnetic-snap" from={bridgesCue} volume={0.3} />
      <Sfx name="pop-in" from={attentionCue} volume={0.3} />
      <Sfx name="tick-digital" from={secondCue} volume={0.3} />
      <Sfx name="chime-positive" from={focusCue} durationInFrames={36} volume={0.26} />

      {/* Beat 8 SFX */}
      <Sfx name="pop-in" from={offlineCue} volume={0.3} />
      <Sfx name="data-blip" from={prefixesCue} volume={0.26} />
      <Sfx name="glitch-short" from={awkwardCue} volume={0.28} />
      <Sfx name="thud-low" from={snowballCue} volume={0.28} />
      <Sfx name="marker-draw" from={exposureCue} volume={0.26} />
      <Sfx name="error-buzz" from={quirkCue} volume={0.24} />

      {/* Beat 9 SFX */}
      <Sfx name="pop-in" from={upgradesCue} volume={0.28} />
      <Sfx name="data-blip" from={candidateCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={graderCue} volume={0.3} />
      <Sfx name="thud-low" from={smearingCue} volume={0.28} />
      <Sfx name="chime-positive" from={seekingCue} durationInFrames={38} volume={0.28} />
      <Sfx name="success-ding" from={conflictingCue} durationInFrames={32} volume={0.28} />

      {/* BEAT 7: Hidden-State & Attention Layer-Bridge Cross-Section */}
      <SceneBeat window={w7}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Column Headers */}
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 10,
              width: 340,
              textAlign: "center",
            }}
          >
            <Pill tone="amber" size="md">
              DEEP TEACHER · 12 LAYERS
            </Pill>
          </div>
          <div
            style={{
              position: "absolute",
              right: 90,
              top: 10,
              width: 340,
              textAlign: "center",
            }}
          >
            <Pill tone="cyan" size="md">
              SHALLOW STUDENT · 6 LAYERS
            </Pill>
          </div>

          {/* Connecting Projection Bridges SVG */}
          <svg
            width={1760}
            height={880}
            viewBox="0 0 1760 880"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Final Logits Top Link (always lit) */}
            <SvgLink x1={435} y1={105} x2={1325} y2={245} progress={1} tone="amber" strokeWidth={3.5} arrow opacity={0.85} />

            {/* Every-2nd-Layer Projection Bridges */}
            {[0, 1, 2, 3, 4, 5].map((sIdx) => {
              const tIdx = sIdx * 2 + 1; // L12, L10, L8, L6, L4, L2 (top-to-bottom indices)
              const tY = 105 + tIdx * 62;
              const sY = 245 + sIdx * 96;
              const isSecondHighlight = frame >= secondCue + sIdx * 4;
              return (
                <SvgLink
                  key={sIdx}
                  x1={435}
                  y1={tY}
                  x2={1325}
                  y2={sY}
                  progress={bridgesDraw}
                  tone={isSecondHighlight ? "emerald" : "cyan"}
                  strokeWidth={isSecondHighlight ? 3.5 : 2.5}
                  dashed
                  arrow
                />
              );
            })}
          </svg>

          {/* Left: 12-Layer Teacher Stack */}
          <div
            style={{
              position: "absolute",
              left: 90,
              top: 80,
              width: 340,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {Array.from({ length: 12 }).map((_, idx) => {
              const layerNum = 12 - idx;
              const isAligned = layerNum % 2 === 0;
              const active = frame >= hoodCue && isAligned;
              return (
                <div
                  key={layerNum}
                  style={{
                    height: 50,
                    borderRadius: 12,
                    padding: "0 18px",
                    backgroundColor: active ? amber.bg : "rgba(255,255,255,0.03)",
                    border: `1.5px solid ${active ? amber.main : TOKENS.colors.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                  }}
                >
                  <span style={{ fontWeight: 800, color: active ? amber.main : TOKENS.colors.textMuted }}>
                    Layer {layerNum}
                  </span>
                  <span style={{ color: TOKENS.colors.textSecondary, fontSize: 13 }}>
                    {isAligned ? "h_T · Attn" : "hidden"}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right: 6-Layer Student Stack */}
          <div
            style={{
              position: "absolute",
              right: 90,
              top: 215,
              width: 340,
              display: "flex",
              flexDirection: "column",
              gap: 32,
            }}
          >
            {[6, 5, 4, 3, 2, 1].map((layerNum) => {
              const glow = frame >= shallowCue;
              return (
                <div
                  key={layerNum}
                  style={{
                    height: 64,
                    borderRadius: 14,
                    padding: "0 20px",
                    backgroundColor: glow ? cyan.bg : "rgba(255,255,255,0.04)",
                    border: `2px solid ${glow ? cyan.main : TOKENS.colors.border}`,
                    boxShadow: frame >= focusCue ? `0 0 24px ${cyan.glow}` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                  }}
                >
                  <span style={{ fontWeight: 800, color: cyan.main }}>Student S{layerNum}</span>
                  <span style={{ color: TOKENS.colors.textSecondary, fontSize: 14 }}>
                    Aligned ← L{layerNum * 2}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Center Floating Attention-Map Alignment Panel */}
          <div
            style={{
              position: "absolute",
              left: 625,
              top: 250,
              width: 510,
              padding: "24px 28px",
              borderRadius: 24,
              backgroundColor: "rgba(19, 27, 46, 0.94)",
              border: `2px solid ${frame >= focusCue ? emerald.main : cyan.border}`,
              boxShadow: `0 0 42px ${frame >= focusCue ? emerald.glow : cyan.glow}`,
              opacity: 0.15 + attnPop * 0.85,
              transform: `scale(${interpolate(attnPop, [0, 1], [0.92, 1])})`,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: cyan.main }}>
                INTERMEDIATE ATTENTION MAPS
              </span>
              <Pill tone={frame >= focusCue ? "emerald" : "cyan"} size="sm">
                {frame >= focusCue ? "Focus Synced ✓" : "MSE + Cosine"}
              </Pill>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: 18, alignItems: "center" }}>
              {/* Teacher Attention Heatmap */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, color: amber.main }}>TEACHER L6</span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 32px)", gap: 4 }}>
                  {ATTN_GRID.flat().map((v, idx) => (
                    <div
                      key={idx}
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 6,
                        backgroundColor: `rgba(245, 158, 11, ${v})`,
                      }}
                    />
                  ))}
                </div>
              </div>

              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: emerald.main }}>
                ≈
              </span>

              {/* Student Attention Heatmap syncing toward Teacher */}
              <div style={{ display: "flex", flexDirection: "column", gap: 6, alignItems: "center" }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, color: cyan.main }}>STUDENT S3</span>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 32px)", gap: 4 }}>
                  {ATTN_GRID.flat().map((v, idx) => {
                    const blended = interpolate(focusSync, [0, 1], [0.22, v]);
                    return (
                      <div
                        key={idx}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 6,
                          backgroundColor: `rgba(56, 189, 248, ${blended})`,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
              DistilBERT aligns every 2nd layer so the student learns{" "}
              <strong style={{ color: emerald.main }}>which tokens deserve focus</strong>.
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 8: Autoregressive Drift & Exposure Bias (Full-Canvas, No SectionTitle) */}
      <SceneBeat window={w8}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 850,
            padding: "16px 0",
          }}
        >
          {/* Top Track: Offline Teacher-Forced */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Pill tone="emerald" size="md">
                  OFFLINE TRAINING
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                  Teacher-Forced Prefixes
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  color: emerald.main,
                  opacity: frame >= prefixesCue ? 1 : 0.35,
                }}
              >
                ✓ Always on-distribution
              </span>
            </div>

            <div
              style={{
                position: "relative",
                height: 150,
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "0 24px",
                borderRadius: 22,
                backgroundColor: "rgba(52, 211, 153, 0.06)",
                border: `1.5px solid ${emerald.border}`,
              }}
            >
              {OFFLINE_TOKENS.map((tok, idx) => {
                const show = offlineProg >= idx / OFFLINE_TOKENS.length;
                return (
                  <React.Fragment key={tok}>
                    <div
                      style={{
                        padding: "16px 28px",
                        borderRadius: 16,
                        backgroundColor: show ? emerald.bg : "rgba(255,255,255,0.03)",
                        border: `2px solid ${show ? emerald.main : TOKENS.colors.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 26,
                        fontWeight: 700,
                        color: show ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                      }}
                    >
                      {tok}
                    </div>
                    {idx < OFFLINE_TOKENS.length - 1 ? (
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, color: emerald.main }}>→</span>
                    ) : null}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Bottom Track: Live Inference Autoregressive Drift */}
          <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <Pill tone="rose" size="md">
                  LIVE INFERENCE
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                  Student Feeds Own Tokens Back In
                </span>
              </div>
              {frame >= exposureCue ? (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "8px 20px",
                    borderRadius: 999,
                    backgroundColor: rose.bg,
                    border: `2px solid ${rose.main}`,
                    opacity: exposureBadge,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 19,
                    fontWeight: 800,
                    color: rose.main,
                  }}
                >
                  <AlertTriangle size={20} />
                  EXPOSURE BIAS
                </div>
              ) : null}
            </div>

            {/* Widening Drift Cone SVG + Cascading Tokens */}
            <div style={{ position: "relative", height: 320, width: 1760 }}>
              <svg
                width={1760}
                height={320}
                viewBox="0 0 1760 320"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {/* Ideal straight ghost rail */}
                <line
                  x1={30}
                  y1={76}
                  x2={1700}
                  y2={76}
                  stroke="rgba(52, 211, 153, 0.25)"
                  strokeWidth={2.5}
                  strokeDasharray="10 10"
                />
                {/* Widening Rose Error Cone */}
                <polygon
                  points={`540,76 1710,${76 + driftProg * 210} 1710,${76 + driftProg * 40}`}
                  fill="rgba(251, 113, 133, 0.14)"
                  stroke={rose.border}
                  strokeWidth={1.5}
                  opacity={driftProg}
                />
              </svg>

              {DRIFT_TOKENS.map((tok, idx) => {
                const isDrift = idx >= 2;
                const yOffset = isDrift ? (idx - 1) * 46 * driftProg : 0;
                const xPos = 30 + idx * 276;
                const tone = idx < 2 ? cyan : idx === 2 ? amber : rose;
                const visible = idx < 2 || frame >= stagger(awkwardCue, idx - 2, 10);
                return (
                  <div
                    key={tok}
                    style={{
                      position: "absolute",
                      left: xPos,
                      top: 40 + yOffset,
                      padding: "16px 24px",
                      borderRadius: 16,
                      backgroundColor: visible ? tone.bg : "rgba(255,255,255,0.03)",
                      border: `2px solid ${visible ? tone.main : TOKENS.colors.border}`,
                      boxShadow: isDrift && visible ? `0 0 24px ${tone.glow}` : "none",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 24,
                      fontWeight: 700,
                      color: visible ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                    }}
                  >
                    {tok}
                  </div>
                );
              })}

              {frame >= quirkCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 30,
                    bottom: 8,
                    fontFamily: TOKENS.fonts.handwritten,
                    fontSize: 36,
                    fontWeight: 700,
                    color: amber.main,
                  }}
                >
                  One awkward token pushes the small model off the teacher’s map → errors snowball!
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 9: On-Policy 4-Node Loop + Forward vs. Reverse KL Curves (keepAtEnd) */}
      <SceneBeat window={w9}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 48,
            height: 870,
            alignItems: "stretch",
          }}
        >
          {/* LEFT: 4-Node Rectangle On-Policy Loop (no overlapping SvgLinks!) */}
          <div style={{ position: "relative", display: "flex", flexDirection: "column" }}>
            <div style={{ marginBottom: 16 }}>
              <Pill tone="cyan" size="md">
                UPGRADE 1 · ON-POLICY (GKD)
              </Pill>
            </div>

            <div style={{ position: "relative", width: 800, height: 730 }}>
              <svg
                width={800}
                height={730}
                viewBox="0 0 800 730"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {/* Top: Prompt -> Student Rollout */}
                <SvgLink x1={330} y1={130} x2={465} y2={130} progress={1} tone="cyan" strokeWidth={3.5} arrow />
                {/* Right: Student Rollout -> Teacher Live Grader */}
                <SvgLink x1={625} y1={225} x2={625} y2={425} progress={1} tone="amber" strokeWidth={3.5} arrow />
                {/* Bottom: Teacher Live Grader -> Weight Update */}
                <SvgLink x1={465} y1={525} x2={330} y2={525} progress={1} tone="emerald" strokeWidth={3.5} arrow />
                {/* Left: Weight Update -> Prompt (loop closes cleanly) */}
                <SvgLink x1={170} y1={425} x2={170} y2={225} progress={1} tone="cyan" strokeWidth={3.5} dashed arrow />

                {frame >= candidateCue ? (
                  <SvgPacket x1={625} y1={225} x2={625} y2={425} progress={loopPkt1} tone="cyan" radius={8} label="Own Tokens" />
                ) : null}
                {frame >= graderCue ? (
                  <SvgPacket x1={465} y1={525} x2={330} y2={525} progress={loopPkt2} tone="emerald" radius={8} label="Live Score" />
                ) : null}
              </svg>

              <NodeBox
                title="1. Prompt Batch"
                subtitle="Real user tasks"
                tag="START"
                tone="neutral"
                compact
                style={{ position: "absolute", left: 20, top: 65, width: 300 }}
              />
              <NodeBox
                title="2. Student Rollout"
                subtitle="Generates its own candidate text"
                tag="ON-POLICY"
                tone="cyan"
                glow={frame >= candidateCue}
                compact
                style={{ position: "absolute", left: 475, top: 65, width: 300 }}
              />
              <NodeBox
                title="3. Teacher Grader"
                subtitle="Scores student's exact trajectory"
                tag="LIVE FEEDBACK"
                tone="amber"
                glow={frame >= graderCue}
                compact
                style={{ position: "absolute", left: 475, top: 435, width: 300 }}
              />
              <NodeBox
                title="4. Gradient Update"
                subtitle="Corrects drift where it happens"
                tag="FIX BIAS"
                tone="emerald"
                glow={frame >= graderCue}
                compact
                style={{ position: "absolute", left: 20, top: 435, width: 300 }}
              />

              <div
                style={{
                  position: "absolute",
                  left: 20,
                  right: 20,
                  bottom: 18,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 36,
                  fontWeight: 700,
                  color: cyan.main,
                }}
              >
                “Corrects mistakes on the student’s own trajectories.”
              </div>
            </div>
          </div>

          {/* RIGHT: Forward KL (Mode-Covering) vs Reverse KL (Mode-Seeking) */}
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="emerald" size="md">
                UPGRADE 2 · REVERSE KL GEOMETRY
              </Pill>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: amber.main }}>
                ── Teacher (2 Valid Modes)
              </span>
            </div>

            {/* Upper Curve: Forward KL (Rose — Smeared) */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 22,
                backgroundColor: "rgba(251, 113, 133, 0.05)",
                border: `1.5px solid ${frame >= smearingCue ? rose.border : TOKENS.colors.border}`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                  Forward KL · Mode-Covering
                </span>
                <Pill tone="rose" size="sm">
                  Smeared Compromise
                </Pill>
              </div>
              <svg width={740} height={225} viewBox="0 0 700 220" style={{ width: "100%", height: "auto" }}>
                <line x1={25} y1={195} x2={675} y2={195} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                <SvgPathDraw d={TEACHER_CURVE} progress={1} tone="amber" strokeWidth={3.5} opacity={0.85} />
                <SvgPathDraw d={FORWARD_KL_STUDENT} progress={fwdCurveDraw} tone="rose" strokeWidth={5} />
                {fwdCurveDraw > 0.5 ? (
                  <text
                    x={352}
                    y={82}
                    textAnchor="middle"
                    fill={rose.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={800}
                  >
                    Wastes mass on empty valley!
                  </text>
                ) : null}
              </svg>
            </div>

            {/* Lower Curve: Reverse KL (Emerald — Mode-Seeking) */}
            <div
              style={{
                padding: "20px 24px",
                borderRadius: 22,
                backgroundColor: "rgba(52, 211, 153, 0.07)",
                border: `2px solid ${frame >= seekingCue ? emerald.main : TOKENS.colors.border}`,
                boxShadow: frame >= seekingCue ? `0 0 36px ${emerald.glow}` : "none",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                  Reverse KL · Mode-Seeking
                </span>
                <Pill tone="emerald" size="sm">
                  <Check size={15} />
                  Locked on Best Mode
                </Pill>
              </div>
              <svg width={740} height={225} viewBox="0 0 700 220" style={{ width: "100%", height: "auto" }}>
                <line x1={25} y1={195} x2={675} y2={195} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                <SvgPathDraw d={TEACHER_CURVE} progress={1} tone="amber" strokeWidth={3.5} opacity={0.75} />
                <SvgPathDraw d={REVERSE_KL_STUDENT} progress={revCurveDraw} tone="emerald" strokeWidth={5.5} />
                {lockedPop > 0.2 ? (
                  <text
                    x={475}
                    y={60}
                    textAnchor="middle"
                    fill={emerald.main}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={800}
                    opacity={lockedPop}
                  >
                    Sharp, high-quality answer ✓
                  </text>
                ) : null}
              </svg>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
