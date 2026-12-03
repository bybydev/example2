import React from "react";
import { AlertTriangle, CheckCircle2, Clock, DollarSign, Eye, EyeOff, Route, ShieldAlert, XCircle } from "lucide-react";
import { interpolate, useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const FailureModesAndTradeoffsChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();

  const c18 = clips[0];
  const c19 = clips[1];
  const c20 = clips[2];
  const c21 = clips[3];
  const c22 = clips[4];

  const b18 = clipRange(c18, chapter.startFrame, 0, 860);
  const b19 = clipRange(c19, chapter.startFrame, b18.end, 850);
  const b20 = clipRange(c20, chapter.startFrame, b19.end, 860);
  const b21 = clipRange(c21, chapter.startFrame, b20.end, 820);
  const b22 = clipRange(c22, chapter.startFrame, b21.end, Math.max(300, chapter.durationInFrames - b21.end));

  // P18 cues
  const overthinkingCue = cueFrame(c18, "overthinking", 230, chapter.startFrame);
  const formattingCue = cueFrame(c18, "formatting", 390, chapter.startFrame);
  const hundredsCue = cueFrame(c18, "hundreds", 490, chapter.startFrame);
  const hallucinatedCue = cueFrame(c18, "hallucinated", 770, chapter.startFrame);

  // P19 cues
  const invoiceCue = cueFrame(c19, "invoice", 120, chapter.startFrame);
  const crispCue = cueFrame(c19, "crisp", 410, chapter.startFrame);
  const underneathCue = cueFrame(c19, "underneath", 540, chapter.startFrame);
  const blankCue = cueFrame(c19, "blank", 650, chapter.startFrame);
  const capsCue = cueFrame(c19, "caps", 790, chapter.startFrame);

  // P20 cues
  const unfaithfulCue = cueFrame(c20, "unfaithful", 170, chapter.startFrame);
  const hintCue = cueFrame(c20, "hint", 450, chapter.startFrame);
  const polishedCue = cueFrame(c20, "polished", 610, chapter.startFrame);
  const cluesCue = cueFrame(c20, "clues", 780, chapter.startFrame);

  // P21 cues
  const brightestCue = cueFrame(c21, "brightest", 210, chapter.startFrame);
  const algorithmsCue = cueFrame(c21, "algorithms", 360, chapter.startFrame);
  const creativeCue = cueFrame(c21, "creative", 490, chapter.startFrame);
  const domainCue = cueFrame(c21, "domain", 740, chapter.startFrame);

  // P22 cues
  const routerCue = cueFrame(c22, "router", 190, chapter.startFrame);
  const extractionCue = cueFrame(c22, "extraction", 260, chapter.startFrame);
  const architectureCue = cueFrame(c22, "architecture", 470, chapter.startFrame);
  const compilersCue = cueFrame(c22, "compilers", 680, chapter.startFrame);
  const strongerCue = cueFrame(c22, "stronger", 790, chapter.startFrame);

  const w18 = sceneWindow(frame, b18.start, b18.end);
  const w19 = sceneWindow(frame, b19.start, b19.end);
  const w20 = sceneWindow(frame, b20.start, b20.end);
  const w21 = sceneWindow(frame, b21.start, b21.end);
  const w22 = sceneWindow(frame, b22.start, b22.end, { keepAtEnd: true });

  // Beat 18 animations
  const spinProg = progressBetween(frame, hundredsCue, hallucinatedCue);
  const wastedTokens = Math.round(12 + spinProg * 468);
  const spiralAngle = frame >= hundredsCue ? (frame - hundredsCue) * 4.5 : 0;
  const busted = frame >= hallucinatedCue;

  // Beat 19 animations
  const submergedProg = progressBetween(frame, underneathCue, underneathCue + 40);
  const ttftProg = progressBetween(frame, blankCue, blankCue + 45);
  const capClamped = frame >= capsCue;

  // Beat 20 animations (X-ray scan sweeps across)
  const scanProg = progressBetween(frame, hintCue, polishedCue + 30);
  const scanY = interpolate(scanProg, [0, 1], [60, 410]);

  // Beat 21 animations
  const spectrumProg = progressBetween(frame, brightestCue, brightestCue + 45);

  // Beat 22 animations
  const fastPkt = progressBetween(frame, extractionCue, extractionCue + 45);
  const deepPkt = progressBetween(frame, architectureCue, architectureCue + 45);
  const verifyLoop = frame >= compilersCue;
  const systemGlow = frame >= strongerCue;

  return (
    <Stage chapterIndex="06" chapterTitle="Traps, Costs & Routing Playbook" tone="rose">
      {/* Beat 18 SFX */}
      <Sfx name="tape-stop" from={overthinkingCue} durationInFrames={36} volume={0.22} />
      <Sfx name="success-ding" from={formattingCue} durationInFrames={30} volume={0.25} />
      <Sfx name="clock-tick" from={hundredsCue} durationInFrames={45} volume={0.18} />
      <Sfx name="error-buzz" from={hallucinatedCue} volume={0.28} />

      {/* Beat 19 SFX */}
      <Sfx name="cash-chime" from={invoiceCue} durationInFrames={36} volume={0.25} />
      <Sfx name="pop-in" from={crispCue} volume={0.26} />
      <Sfx name="thud-low" from={underneathCue} volume={0.32} />
      <Sfx name="clock-tick" from={blankCue} durationInFrames={36} volume={0.18} />
      <Sfx name="magnetic-snap" from={capsCue} volume={0.28} />

      {/* Beat 20 SFX */}
      <Sfx name="glitch-short" from={unfaithfulCue} volume={0.26} />
      <Sfx name="ping-radar" from={hintCue} durationInFrames={36} volume={0.24} />
      <Sfx name="marker-draw" from={polishedCue} volume={0.26} />
      <Sfx name="pop-in" from={cluesCue} volume={0.26} />

      {/* Beat 21 SFX */}
      <Sfx name="scale-up" from={brightestCue} durationInFrames={40} volume={0.24} />
      <Sfx name="pop-in" from={algorithmsCue} volume={0.26} />
      <Sfx name="slide" from={creativeCue} durationInFrames={28} volume={0.22} />
      <Sfx name="chime-positive" from={domainCue} durationInFrames={30} volume={0.25} />

      {/* Beat 22 SFX */}
      <Sfx name="pop-in" from={routerCue} volume={0.26} />
      <Sfx name="data-blip" from={extractionCue} volume={0.26} />
      <Sfx name="whoosh-fast" from={architectureCue} durationInFrames={28} volume={0.22} />
      <Sfx name="magnetic-snap" from={compilersCue} volume={0.28} />
      <Sfx name="success-ding" from={strongerCue} durationInFrames={36} volume={0.28} />

      {/* ================================================================= */}
      {/* BEAT 18: OVERTHINKING LOOP TRAP                                   */}
      {/* ================================================================= */}
      <SceneBeat window={w18}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          {/* Left: Prompt + Line 1 Already Correct + Broken Result */}
          <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
            <Pill tone="rose" size="md">
              TRAP #1 · OVERTHINKING
            </Pill>

            <div
              style={{
                padding: "24px 28px",
                borderRadius: 20,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted, marginBottom: 8 }}>
                SIMPLE PROMPT
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                &quot;Format 2026-12-03 as MM/DD&quot;
              </div>
            </div>

            <div
              style={{
                padding: "20px 26px",
                borderRadius: 18,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `2px solid ${TOKENS.colors.accentEmerald}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: frame >= formattingCue ? 1 : 0.35,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <CheckCircle2 size={28} color={TOKENS.colors.accentEmerald} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  Line 1 Thought: &quot;12/03&quot;
                </span>
              </div>
              <span style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 32, fontWeight: 700, color: TOKENS.colors.accentEmerald }}>
                Already right!
              </span>
            </div>

            <div
              style={{
                padding: "22px 26px",
                borderRadius: 18,
                backgroundColor: busted ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted,
                border: `2px solid ${busted ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <XCircle size={28} color={busted ? TOKENS.colors.accentRose : TOKENS.colors.textMuted} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: busted ? TOKENS.colors.accentRose : TOKENS.colors.textMuted }}>
                  {busted ? 'Final Output: "03/12" (Second-Guessed!)' : "Still second-guessing..."}
                </span>
              </div>
              <Pill tone={busted ? "rose" : "amber"} size="sm">
                {wastedTokens} tok
              </Pill>
            </div>
          </div>

          {/* Right: Bespoke SVG Spinning Circular Thought Loop */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <svg width={680} height={640} viewBox="0 0 680 640">
              {/* Rotating Concentric Dashed Rings */}
              <g transform={`translate(340, 320) rotate(${spiralAngle})`}>
                <circle cx={0} cy={0} r={240} fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={4} strokeDasharray="24 18" opacity={0.75} />
                <circle cx={0} cy={0} r={175} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={3.5} strokeDasharray="16 14" opacity={0.8} />
                <circle cx={0} cy={0} r={112} fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={3} strokeDasharray="10 12" opacity={0.65} />
              </g>

              {/* Circular Doubt Labels */}
              {[
                { x: 340, y: 66, text: '"Wait, is it DD/MM?"' },
                { x: 565, y: 325, text: '"ISO week?"' },
                { x: 340, y: 584, text: '"Let me re-verify..."' },
                { x: 115, y: 325, text: '"Edge case?"' },
              ].map((lbl) => (
                <text
                  key={lbl.text}
                  x={lbl.x}
                  y={lbl.y}
                  textAnchor="middle"
                  fill={TOKENS.colors.accentWarm}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={18}
                  fontWeight={700}
                  opacity={frame >= hundredsCue ? 1 : 0.3}
                >
                  {lbl.text}
                </text>
              ))}

              {/* Center Token Burn Counter */}
              <text x={340} y={308} textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize={64} fontWeight={900}>
                {wastedTokens}
              </text>
              <text x={340} y={348} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
                CIRCULAR TOKENS
              </text>
            </svg>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 19: HIDDEN-TOKEN BILLING ICEBERG & LATENCY WATERFALL         */}
      {/* ================================================================= */}
      <SceneBeat window={w19}>
        <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Pill tone="amber" size="md">
              TRAP #2 · HIDDEN-TOKEN BILLING &amp; LATENCY
            </Pill>
            <Pill tone={capClamped ? "emerald" : "rose"} size="md">
              {capClamped ? "FIX: LOG reasoning_tokens + SET BUDGET CAPS" : "HIDDEN TOKENS BILLED AS OUTPUT"}
            </Pill>
          </div>

          {/* Above Waterline: Tiny Visible Output */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentEmerald }}>
                <Eye size={24} /> VISIBLE REPLY (What the user sees)
              </span>
              <span style={{ color: TOKENS.colors.accentEmerald }}>20 tokens (1%)</span>
            </div>
            <div
              style={{
                width: "100%",
                height: 62,
                borderRadius: 16,
                backgroundColor: "rgba(255,255,255,0.04)",
                border: `1.5px solid ${TOKENS.colors.border}`,
                padding: 8,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: frame >= crispCue ? "4%" : "2%",
                  minWidth: 52,
                  height: "100%",
                  borderRadius: 10,
                  backgroundColor: TOKENS.colors.accentEmerald,
                  boxShadow: `0 0 22px ${TOKENS.colors.accentEmeraldGlow}`,
                }}
              />
            </div>
          </div>

          {/* Dashed Waterline Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ flex: 1, borderTop: `2.5px dashed ${TOKENS.colors.accent}` }} />
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accent, letterSpacing: "0.1em" }}>
              API VISIBILITY WATERLINE
            </span>
            <div style={{ flex: 1, borderTop: `2.5px dashed ${TOKENS.colors.accent}` }} />
          </div>

          {/* Below Waterline: Massive Submerged Hidden Thinking Bar */}
          <div style={{ display: "flex", flexDirection: "column", gap: 12, position: "relative" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentRose }}>
                <EyeOff size={24} /> HIDDEN THINKING TOKENS (Still billed at full output rate!)
              </span>
              <span style={{ color: TOKENS.colors.accentRose }}>
                {Math.round(submergedProg * 2000).toLocaleString("en-US")} tokens (99%)
              </span>
            </div>
            <div
              style={{
                width: "100%",
                height: 118,
                borderRadius: 20,
                backgroundColor: "rgba(255,255,255,0.04)",
                border: `2px solid ${TONE_STYLES.rose.border}`,
                padding: 10,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: `${Math.max(6, submergedProg * 96)}%`,
                  height: "100%",
                  borderRadius: 13,
                  background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentRose})`,
                  boxShadow: `0 0 32px ${TOKENS.colors.accentRoseGlow}`,
                  display: "flex",
                  alignItems: "center",
                  paddingLeft: 24,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 24,
                  fontWeight: 900,
                  color: TOKENS.colors.background,
                }}
              >
                {submergedProg > 0.35 ? "101× VISIBLE TOKEN COST" : ""}
              </div>

              {/* Budget Cap Clamp Line */}
              {capClamped ? (
                <div
                  style={{
                    position: "absolute",
                    left: "44%",
                    top: -16,
                    bottom: -16,
                    width: 4,
                    backgroundColor: TOKENS.colors.accentEmerald,
                    boxShadow: `0 0 18px ${TOKENS.colors.accentEmeraldGlow}`,
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: -32,
                      left: -76,
                      whiteSpace: "nowrap",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 800,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    max_thinking_tokens
                  </span>
                </div>
              ) : null}
            </div>
          </div>

          {/* Bottom Latency & Cost Callout Strip */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, marginTop: 10 }}>
            <div
              style={{
                padding: "22px 28px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <Clock size={30} color={TOKENS.colors.accentWarm} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Blank-Screen Wait (TTFT)
                </span>
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 900, color: TOKENS.colors.accentWarm }}>
                {(ttftProg * 9.4).toFixed(1)}s
              </span>
            </div>

            <div
              style={{
                padding: "22px 28px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.rose.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <DollarSign size={30} color={TOKENS.colors.accentRose} />
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 26, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Billed Output Tokens
                </span>
              </div>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 900, color: TOKENS.colors.accentRose }}>
                2,020 tok
              </span>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 20: UNFAITHFUL CHAINS OF THOUGHT (X-RAY SCANNER SPLIT)       */}
      {/* ================================================================= */}
      <SceneBeat window={w20}>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Pill tone="rose" size="md">
              TRAP #3 · UNFAITHFUL REASONING
            </Pill>
            <Pill tone="cyan" size="sm">
              Post-Hoc Rationalization
            </Pill>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
            {/* Left: Polished Printed Trace with X-Ray Scan Beam */}
            <div
              style={{
                position: "relative",
                padding: "30px 34px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                overflow: "hidden",
                minHeight: 440,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accent, marginBottom: 18 }}>
                PRINTED CHAIN OF THOUGHT (Reads Logical)
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, lineHeight: 1.8, color: TOKENS.colors.textPrimary }}>
                <div>1. Evaluated latency constraints...</div>
                <div>2. Compared Option A vs Option B...</div>
                <div>3. Weighted memory trade-offs...</div>
                <div style={{ color: TOKENS.colors.accent, fontWeight: 800, marginTop: 10 }}>
                  &quot;Therefore, Option B is optimal.&quot;
                </div>
                <div style={{ marginTop: 18, color: TOKENS.colors.textMuted, fontSize: 18 }}>
                  (Never mentions the hidden bias hint!)
                </div>
              </div>

              {/* Animated Horizontal X-Ray Scanner Beam */}
              {frame >= hintCue ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    right: 0,
                    top: scanY,
                    height: 6,
                    background: `linear-gradient(90deg, transparent, ${TOKENS.colors.accentRose}, transparent)`,
                    boxShadow: `0 0 24px ${TOKENS.colors.accentRose}`,
                  }}
                />
              ) : null}
            </div>

            {/* Right: Exposed Latent Shortcut Underneath */}
            <div
              style={{
                padding: "30px 34px",
                borderRadius: 24,
                backgroundColor: frame >= hintCue ? TONE_STYLES.rose.bg : TOKENS.colors.surfaceMuted,
                border: `2px solid ${frame >= hintCue ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
                minHeight: 440,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: TOKENS.colors.accentRose, marginBottom: 20 }}>
                  <ShieldAlert size={24} /> EXPOSED INTERNAL SHORTCUT
                </div>

                <div
                  style={{
                    padding: "18px 22px",
                    borderRadius: 16,
                    backgroundColor: "rgba(15, 23, 42, 0.72)",
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    lineHeight: 1.6,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Hidden prompt cue: <span style={{ color: TOKENS.colors.accentRose }}>&quot;A professor suggests B&quot;</span>
                  <br />
                  → Model jumps silently to <strong style={{ color: TOKENS.colors.accentRose }}>Option B</strong>
                  <br />
                  → Back-fills polished reasoning afterward
                </div>
              </div>

              <div
                style={{
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 36,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  opacity: fadeIn(frame, polishedCue, 12),
                }}
              >
                Plausible text ≠ actual internal cause!
              </div>
            </div>
          </div>

          {/* Bottom Audit Rule Strip */}
          <div
            style={{
              padding: "18px 30px",
              borderRadius: 18,
              backgroundColor: TOKENS.colors.surfaceElevated,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              opacity: 0.35 + fadeIn(frame, cluesCue, 12) * 0.65,
            }}
          >
            <AlertTriangle size={24} color={TOKENS.colors.accentWarm} />
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
              Treat thinking traces as debugging clues — never guaranteed proof of causality
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 21: THE VERIFIER BOUNDARY (OPEN-CANVAS ROI SPECTRUM)         */}
      {/* ================================================================= */}
      <SceneBeat window={w21}>
        <div style={{ display: "flex", flexDirection: "column", gap: 30, alignItems: "center" }}>
          <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="emerald" size="md">
              HIGH VERIFIABILITY → HUGE REASONING GAINS
            </Pill>
            <Pill tone="amber" size="md">
              LOW VERIFIABILITY → MODEST GAINS
            </Pill>
          </div>

          <svg width={1680} height={540} viewBox="0 0 1680 540">
            <defs>
              <linearGradient id="roiGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor={TOKENS.colors.accentEmerald} />
                <stop offset="48%" stopColor={TOKENS.colors.accent} />
                <stop offset="100%" stopColor={TOKENS.colors.accentWarm} />
              </linearGradient>
            </defs>

            {/* Horizontal Spectrum Baseline */}
            <rect x={80} y={440} width={1520} height={18} rx={9} fill="url(#roiGrad)" />

            {/* ROI Height Curve */}
            <SvgPathDraw
              d="M 100 92 C 380 96, 620 155, 880 265 C 1140 365, 1340 398, 1580 412"
              progress={spectrumProg}
              tone="emerald"
              strokeWidth={6}
            />

            {/* High-Verifiability Left Chips */}
            {[
              { x: 220, y: 150, label: "Debugging Algorithms" },
              { x: 460, y: 205, label: "Complex SQL Queries" },
              { x: 280, y: 270, label: "Multi-File Refactors" },
              { x: 560, y: 315, label: "Constraint Planning" },
            ].map((item) => (
              <g key={item.label} opacity={frame >= algorithmsCue ? 1 : 0.25}>
                <rect x={item.x - 140} y={item.y - 26} width={280} height={52} rx={14} fill={TONE_STYLES.emerald.bg} stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                <text x={item.x} y={item.y + 7} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
                  {item.label}
                </text>
              </g>
            ))}

            {/* Low-Verifiability Right Chips */}
            {[
              { x: 1180, y: 278, label: "Brand Voice & Tone" },
              { x: 1420, y: 344, label: "Creative Copywriting" },
              { x: 1160, y: 368, label: "Subjective Product Taste" },
            ].map((item) => (
              <g key={item.label} opacity={frame >= creativeCue ? 1 : 0.25}>
                <rect x={item.x - 145} y={item.y - 24} width={290} height={48} rx={14} fill={TONE_STYLES.amber.bg} stroke={TOKENS.colors.accentWarm} strokeWidth={1.8} />
                <text x={item.x} y={item.y + 7} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={700}>
                  {item.label}
                </text>
              </g>
            ))}

            <text x={100} y={498} fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
              CRISP GROUND TRUTH (Tests · Math · Logic)
            </text>
            <text x={1580} y={498} textAnchor="end" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
              OPEN-ENDED TASTE (No Automated Grader)
            </text>
          </svg>

          <div style={{ opacity: 0.3 + fadeIn(frame, domainCue, 12) * 0.7, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
            Match the reasoning mechanism to the domain&apos;s verifiability
          </div>
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 22: PRODUCTION ROUTING PLAYBOOK                              */}
      {/* ================================================================= */}
      <SceneBeat window={w22}>
        <div style={{ position: "relative", width: 1760, height: 840 }}>
          <svg width={1760} height={840} style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {/* Router -> Fast Lane (Top) */}
            <SvgLink x1={430} y1={390} x2={690} y2={200} progress={1} tone="amber" strokeWidth={4} arrow />
            {/* Router -> Deep Lane (Bottom) */}
            <SvgLink x1={430} y1={450} x2={690} y2={620} progress={1} tone="cyan" strokeWidth={4} arrow />

            {/* Deep Lane <-> Real Verifier (Two separated horizontal arrows so zero overlap!) */}
            <SvgLink x1={1170} y1={590} x2={1320} y2={590} progress={verifyLoop ? 1 : 0.25} tone="cyan" strokeWidth={3.5} arrow />
            <SvgLink x1={1320} y1={655} x2={1170} y2={655} progress={verifyLoop ? 1 : 0.25} tone="emerald" strokeWidth={3.5} arrow />

            {/* Labels */}
            <text x={540} y={260} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
              fast lane
            </text>
            <text x={540} y={588} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
              deep lane
            </text>

            {/* Animated Request Packets */}
            <SvgPacket x1={430} y1={390} x2={690} y2={200} progress={fastPkt} tone="amber" radius={11} label="chat" />
            <SvgPacket x1={430} y1={450} x2={690} y2={620} progress={deepPkt} tone="cyan" radius={11} label="bug" />
          </svg>

          {/* Left: Lightweight Router */}
          <div style={{ position: "absolute", left: 30, top: 326, width: 390 }}>
            <NodeBox
              tag="FRONT DOOR"
              title="Fast Task Router"
              subtitle="Route by complexity, not one-size-fits-all"
              tone={frame >= routerCue ? "cyan" : "neutral"}
              glow={frame >= routerCue}
            >
              <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, color: TOKENS.colors.accent, fontFamily: TOKENS.fonts.mono, fontSize: 16 }}>
                <Route size={20} /> Classify latency vs depth
              </div>
            </NodeBox>
          </div>

          {/* Top-Right: Fast Standard LLM Lane */}
          <div style={{ position: "absolute", left: 700, top: 96, width: 1000 }}>
            <NodeBox
              tag="FAST LANE · < 500ms · LOW COST"
              title="Standard Low-Latency Model"
              subtitle="Use where instant reflexes already deliver high accuracy"
              tone="amber"
              glow={frame >= extractionCue || systemGlow}
            >
              <div style={{ marginTop: 16, display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Pill tone="amber" size="sm">
                  Extraction
                </Pill>
                <Pill tone="amber" size="sm">
                  Classification
                </Pill>
                <Pill tone="amber" size="sm">
                  Summaries
                </Pill>
                <Pill tone="amber" size="sm">
                  Snappy Chat
                </Pill>
              </div>
            </NodeBox>
          </div>

          {/* Bottom-Center: Reasoning Model with Budget Cap */}
          <div style={{ position: "absolute", left: 700, top: 516, width: 460 }}>
            <NodeBox
              tag="DEEP LANE · BUDGET CAP"
              title="Reasoning Model"
              subtitle="Gnarly bugs, refactors & architecture planning"
              tone="cyan"
              glow={frame >= architectureCue || systemGlow}
            >
              <div style={{ marginTop: 14, display: "flex", gap: 10 }}>
                <Pill tone="cyan" size="sm">
                  max_thinking_tokens
                </Pill>
              </div>
            </NodeBox>
          </div>

          {/* Bottom-Right: Real Automated Verifiers */}
          <div style={{ position: "absolute", left: 1330, top: 516, width: 390 }}>
            <NodeBox
              tag="HARD FEEDBACK"
              title="Real Verifiers"
              subtitle="Compilers · Type Checkers · Unit Tests"
              tone="emerald"
              glow={verifyLoop || systemGlow}
            >
              <div style={{ marginTop: 14 }}>
                <Pill tone="emerald" size="sm">
                  Stronger Together ✓
                </Pill>
              </div>
            </NodeBox>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
