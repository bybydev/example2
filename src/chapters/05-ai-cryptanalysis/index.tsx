import React from "react";
import { BrainCircuit, CircleCheck, Microscope, ShieldAlert, ShieldCheck, TriangleAlert } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CheckRow, CodePanel, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
} from "../../ui/motion";
import { GaugeRing, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const AiCryptanalysisChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();

  // Paragraph 13 — Hardware Decades vs Math Afternoons
  const clip13 = clips[0];
  const b13 = clipRange(clip13, chapter.startFrame, 0, 960);
  const c13Freez = cueFrame(clip13, "freezers", Math.round(b13.duration * 0.18), chapter.startFrame);
  const c13Fore = cueFrame(clip13, "forecast", Math.round(b13.duration * 0.44), chapter.startFrame);
  const c13Lean = cueFrame(clip13, "Lean", Math.round(b13.duration * 0.62), chapter.startFrame);
  const c13After = cueFrame(clip13, "afternoon", Math.round(b13.duration * 0.88), chapter.startFrame);
  const w13 = sceneWindow(frame, b13.start, b13.end);

  // Paragraph 14 — Resolving the Paradox: Why Push Toward PQC Now?
  const clip14 = clips[1];
  const b14 = clipRange(clip14, chapter.startFrame, b13.end, 1080);
  const c14Wait = cueFrame(clip14, "Wait", Math.round(b14.duration * 0.04), chapter.startFrame);
  const c14Kill = cueFrame(clip14, "kill", Math.round(b14.duration * 0.44), chapter.startFrame);
  const c14Elim = cueFrame(clip14, "eliminates", Math.round(b14.duration * 0.68), chapter.startFrame);
  const c14Bridge = cueFrame(clip14, "bridge", Math.round(b14.duration * 0.90), chapter.startFrame);
  const w14 = sceneWindow(frame, b14.start, b14.end);

  // Paragraph 15 — Flip Side: AI Defending Cryptography
  const clip15 = clips[2];
  const b15 = clipRange(clip15, chapter.startFrame, b14.end, 1060);
  const c15Def = cueFrame(clip15, "defenses", Math.round(b15.duration * 0.26), chapter.startFrame);
  const c15Tight = cueFrame(clip15, "tighten", Math.round(b15.duration * 0.48), chapter.startFrame);
  const c15Lib = cueFrame(clip15, "libraries", Math.round(b15.duration * 0.68), chapter.startFrame);
  const c15Micro = cueFrame(clip15, "microscope", Math.round(b15.duration * 0.88), chapter.startFrame);
  const w15 = sceneWindow(frame, b15.start, b15.end, { keepAtEnd: true });

  // Beat 13 chart & 4-node diamond loop animations
  const hwCurve = progressBetween(frame, c13Freez, c13Freez + 40);
  const aiCurve = progressBetween(frame, c13Fore, c13After + 12);
  const loopCycle = frame >= c13Lean ? ((frame - c13Lean) % 96) / 96 : 0;
  const seg1 = loopCycle < 0.25 ? loopCycle * 4 : 0;
  const seg2 = loopCycle >= 0.25 && loopCycle < 0.5 ? (loopCycle - 0.25) * 4 : 0;
  const seg3 = loopCycle >= 0.5 && loopCycle < 0.75 ? (loopCycle - 0.5) * 4 : 0;
  const seg4 = loopCycle >= 0.75 ? (loopCycle - 0.75) * 4 : 0;

  // Beat 14 gauges
  const rsaGauge = progressBetween(frame, c14Kill, c14Kill + 28);
  const pqcGauge = progressBetween(frame, c14Elim, c14Elim + 28);

  // Beat 15 defensive beams & code patch
  const beamLeft = progressBetween(frame, c15Tight, c15Tight + 22);
  const beamRight = progressBetween(frame, c15Lib, c15Lib + 22);
  const codeReveal = progressBetween(frame, c15Lib, c15Lib + 36);
  const patched = frame >= c15Lib + 28;

  return (
    <Stage chapterIndex="05" chapterTitle="AI Meets Cryptanalysis" tone="amber">
      {/* Beat 13 SFX */}
      <Sfx name="slide" from={c13Freez} durationInFrames={26} volume={0.26} />
      <Sfx name="riser-short" from={c13Fore} durationInFrames={44} volume={0.20} />
      <Sfx name="data-blip" from={c13Lean} volume={0.28} />
      <Sfx name="thud-low" from={c13After} volume={0.30} />

      {/* Beat 14 SFX */}
      <Sfx name="click-subtle" from={c14Wait} volume={0.26} />
      <Sfx name="error-buzz" from={c14Kill} volume={0.26} />
      <Sfx name="chime-positive" from={c14Elim} durationInFrames={38} volume={0.26} />
      <Sfx name="thud-low" from={c14Bridge} volume={0.28} />

      {/* Beat 15 SFX */}
      <Sfx name="power-up" from={c15Def} durationInFrames={36} volume={0.22} />
      <Sfx name="success-ding" from={c15Tight} durationInFrames={30} volume={0.24} />
      <Sfx name="typing-loop" from={c15Lib} durationInFrames={38} volume={0.14} />
      <Sfx name="chime-positive" from={c15Micro} durationInFrames={40} volume={0.26} />

      {/* BEAT 13 — Hardware Decades vs Math Afternoons (Full-Canvas Dual Chart + 4-Node Diamond) */}
      <SceneBeat window={w13}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.22fr 0.78fr",
            gap: 44,
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left: Dual-Track Risk Curve SVG */}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 700 }}>
                Two Completely Different Clocks
              </span>
              <Pill tone="amber" size="sm">
                TIMELINE COMPRESSION
              </Pill>
            </div>

            <svg width={980} height={580} viewBox="0 0 980 580" style={{ overflow: "visible" }}>
              {/* Axes */}
              <line x1={76} y1={520} x2={930} y2={520} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
              <line x1={76} y1={48} x2={76} y2={520} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />

              {/* Subtle grid lines */}
              {[160, 280, 400].map((y) => (
                <line
                  key={y}
                  x1={76}
                  y1={y}
                  x2={930}
                  y2={y}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="6 6"
                />
              ))}

              <text x={500} y={564} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={700}>
                TIME (YEARS →)
              </text>
              <text
                x={28}
                y={284}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
                transform="rotate(-90 28 284)"
              >
                CRYPTANALYTIC POWER
              </text>

              {/* Curve 1: Physical Quantum Hardware (Predictable, Decade-Scale) */}
              <SvgPathDraw
                d="M 86 490 Q 420 450 900 320"
                progress={hwCurve}
                tone="cyan"
                strokeWidth={5}
              />
              {hwCurve > 0.5 ? (
                <text
                  x={720}
                  y={395}
                  fill={TOKENS.colors.accent}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize={20}
                  fontWeight={800}
                >
                  PHYSICAL QUBITS (Decades)
                </text>
              ) : null}

              {/* Curve 2: AI + Formal Proof Search (Sudden Vertical Step Jumps) */}
              <SvgPathDraw
                d="M 86 485 L 330 472 L 348 340 L 590 330 L 610 112 L 900 94"
                progress={aiCurve}
                tone="rose"
                strokeWidth={5.5}
              />

              {/* Step Jump Callout on "afternoon" */}
              {frame >= c13After ? (
                <g opacity={fadeIn(frame, c13After, 12)}>
                  <circle cx={610} cy={112} r={14} fill={TOKENS.colors.accentRose} />
                  <circle cx={610} cy={112} r={26} fill={TOKENS.colors.accentRoseGlow} />
                  <rect
                    x={310}
                    y={60}
                    width={280}
                    height={76}
                    rx={14}
                    fill={TONE_STYLES.rose.bg}
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth={2}
                  />
                  <text
                    x={450}
                    y={92}
                    textAnchor="middle"
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={17}
                    fontWeight={900}
                  >
                    AI MATH STEP JUMP
                  </text>
                  <text
                    x={450}
                    y={118}
                    textAnchor="middle"
                    fill={TOKENS.colors.textPrimary}
                    fontFamily={TOKENS.fonts.sans}
                    fontSize={17}
                  >
                    One surprising afternoon
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* Right: 4-Node Diamond AI + Lean 4 Verification Loop (Non-overlapping edges!) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
            <Pill tone="emerald" size="md">
              AUTONOMOUS PROOF SEARCH LOOP
            </Pill>

            <svg width={620} height={600} viewBox="0 0 620 600" style={{ overflow: "visible" }}>
              {/* 4 Diamond Edges (Top -> Right -> Bottom -> Left -> Top) */}
              <SvgLink x1={375} y1={115} x2={495} y2={252} progress={1} tone="cyan" strokeWidth={3} arrow />
              <SvgLink x1={495} y1={348} x2={375} y2={485} progress={1} tone="amber" strokeWidth={3} arrow />
              <SvgLink x1={245} y1={485} x2={125} y2={348} progress={1} tone="emerald" strokeWidth={3} arrow />
              <SvgLink x1={125} y1={252} x2={245} y2={115} progress={1} tone="cyan" strokeWidth={3} arrow />

              {/* Orbiting packets once "Lean" fires */}
              {seg1 > 0 ? <SvgPacket x1={375} y1={115} x2={495} y2={252} progress={seg1} tone="cyan" /> : null}
              {seg2 > 0 ? <SvgPacket x1={495} y1={348} x2={375} y2={485} progress={seg2} tone="amber" /> : null}
              {seg3 > 0 ? <SvgPacket x1={245} y1={485} x2={125} y2={348} progress={seg3} tone="emerald" /> : null}
              {seg4 > 0 ? <SvgPacket x1={125} y1={252} x2={245} y2={115} progress={seg4} tone="cyan" /> : null}

              {/* Node 1: Top — Frontier AI */}
              <rect x={190} y={36} width={240} height={86} rx={18} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accent} strokeWidth={2.2} />
              <text x={310} y={72} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>01 · REASONING</text>
              <text x={310} y={102} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={23} fontWeight={700}>Frontier AI Model</text>

              {/* Node 2: Right — Proof Search */}
              <rect x={410} y={256} width={200} height={86} rx={18} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accentWarm} strokeWidth={2.2} />
              <text x={510} y={292} textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>02 · SEARCH</text>
              <text x={510} y={322} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={22} fontWeight={700}>Math Conjecture</text>

              {/* Node 3: Bottom — Lean 4 Verifier */}
              <rect
                x={190}
                y={476}
                width={240}
                height={86}
                rx={18}
                fill={frame >= c13Lean ? TONE_STYLES.emerald.bg : TOKENS.colors.surface}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={frame >= c13Lean ? 3 : 2}
              />
              <text x={310} y={512} textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>03 · FORMAL CHECK</text>
              <text x={310} y={542} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={23} fontWeight={700}>Lean 4 Verifier</text>

              {/* Node 4: Left — Refine */}
              <rect x={10} y={256} width={200} height={86} rx={18} fill={TOKENS.colors.surface} stroke={TOKENS.colors.accent} strokeWidth={2.2} />
              <text x={110} y={292} textAnchor="middle" fill={TOKENS.colors.accent} fontFamily={TOKENS.fonts.mono} fontSize={14} fontWeight={800}>04 · ITERATE</text>
              <text x={110} y={322} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize={22} fontWeight={700}>1,000s / Night</text>
            </svg>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 14 — Resolving the Paradox: Why Push Toward PQC Now? (Spacious Decision Beat) */}
      <SceneBeat window={w14}>
        <SectionTitle
          title="Why Rush Into Lattices If AI Probed Them?"
          tone="amber"
          style={{ marginBottom: 36 }}
        />

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 52 }}>
          {/* Left: STAY ON RSA / ECC (Burning Bridge) */}
          <div
            style={{
              padding: 34,
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${frame >= c14Kill ? TOKENS.colors.accentRose : TOKENS.colors.border}`,
              boxShadow: frame >= c14Kill ? `0 0 42px ${TOKENS.colors.accentRoseGlow}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                  OPTION A · DO NOTHING
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  Stay on RSA &amp; ECC
                </div>
              </div>
              <GaugeRing
                percent={95}
                progress={rsaGauge}
                tone="rose"
                size={112}
                strokeWidth={11}
                valueLabel="HIGH"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <CheckRow
                label="Shor's Algorithm Kill Switch"
                detail="Proven polynomial-time break already exists"
                status="PROVEN"
                tone="rose"
                icon="!"
                active={frame >= c14Kill}
              />
              <CheckRow
                label="Harvest Now, Decrypt Later"
                detail="Encrypted traffic being archived right now"
                status="ACTIVE"
                tone="rose"
                icon="!"
                active={frame >= c14Kill}
              />
              <CheckRow
                label="AI Math Safety Margin"
                detail="Shrinking cushion on classical hardness"
                status="NARROWING"
                tone="amber"
                icon="!"
                active={frame >= c14Kill}
              />
            </div>

            <div
              style={{
                padding: "14px 20px",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1.5px solid ${TOKENS.colors.accentRose}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 900,
                color: TOKENS.colors.accentRose,
                opacity: frame >= c14Bridge ? 1 : 0.35,
              }}
            >
              <TriangleAlert size={22} /> STANDING ON A BURNING BRIDGE
            </div>
          </div>

          {/* Right: MIGRATE TO NIST PQC (Solid Ground) */}
          <div
            style={{
              padding: 34,
              borderRadius: 26,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${
                frame >= c14Elim ? TOKENS.colors.accentEmerald : TOKENS.colors.border
              }`,
              boxShadow:
                frame >= c14Elim ? `0 0 42px ${TOKENS.colors.accentEmeraldGlow}` : "none",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                  OPTION B · ACCELERATE NOW
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700 }}>
                  Adopt NIST PQC
                </div>
              </div>
              <GaugeRing
                percent={12}
                progress={pqcGauge}
                tone="emerald"
                size={112}
                strokeWidth={11}
                valueLabel="SAFE"
              />
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <CheckRow
                label="Eliminates the Shor Cliff"
                detail="Removes immediate HNDL exposure today"
                status="SOLVED"
                tone="emerald"
                active={frame >= c14Elim}
              />
              <CheckRow
                label="Paper 1 Quantum Shortcut"
                detail="Galactic scale — unusable in real universe"
                status="THEORETICAL"
                tone="cyan"
                active={frame >= c14Elim}
              />
              <CheckRow
                label="Hybrid + Non-Lattice Backups"
                detail="Layered defense buys decades of headroom"
                status="RESILIENT"
                tone="emerald"
                active={frame >= c14Elim}
              />
            </div>

            <div
              style={{
                padding: "14px 20px",
                borderRadius: 14,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 900,
                color: TOKENS.colors.accentEmerald,
                opacity: frame >= c14Elim ? 1 : 0.35,
              }}
            >
              <ShieldCheck size={22} /> SOLID GROUND + BUYING TIME
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 15 — The Flip Side: AI Defending Cryptography (Full-Canvas Hub & Spokes, No SectionTitle) */}
      <SceneBeat window={w15}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 34,
            height: "100%",
          }}
        >
          {/* Top Center Hub */}
          <div
            style={{
              padding: "22px 40px",
              borderRadius: 24,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `2px solid ${frame >= c15Def ? TOKENS.colors.accent : TOKENS.colors.border}`,
              boxShadow: frame >= c15Def ? `0 0 42px ${TOKENS.colors.accentGlow}` : "none",
              display: "flex",
              alignItems: "center",
              gap: 20,
            }}
          >
            {frame >= c15Micro ? (
              <Microscope size={44} color={TOKENS.colors.accentEmerald} />
            ) : (
              <BrainCircuit size={44} color={TOKENS.colors.accent} />
            )}
            <div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 800, color: TOKENS.colors.accent }}>
                THE DEFENSIVE MICROSCOPE
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 36, fontWeight: 700 }}>
                AI Reasoning + Formal Proof Verification
              </div>
            </div>
          </div>

          {/* Branching Connector SVG */}
          <svg width={1160} height={84} viewBox="0 0 1160 84" style={{ overflow: "visible" }}>
            <SvgLink x1={580} y1={0} x2={260} y2={80} progress={Math.max(0.2, beamLeft)} tone="emerald" strokeWidth={3.5} arrow />
            <SvgLink x1={580} y1={0} x2={900} y2={80} progress={Math.max(0.2, beamRight)} tone="cyan" strokeWidth={3.5} arrow />
          </svg>

          {/* Bottom Split: Formal Math Proofs vs Implementation Audits */}
          <div style={{ display: "grid", gridTemplateColumns: "0.95fr 1.05fr", gap: 44, width: "100%" }}>
            {/* Left: Stronger Mathematical Bounds */}
            <div
              style={{
                padding: 32,
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  frame >= c15Tight ? TOKENS.colors.accentEmerald : TOKENS.colors.border
                }`,
                boxShadow:
                  frame >= c15Tight ? `0 0 36px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Pill tone="emerald" size="md">
                  <CircleCheck size={18} /> MACHINE-VERIFIED PROOFS
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
                  Lean 4
                </span>
              </div>

              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Tighter Unstructured Lattice Bounds
              </div>

              <div style={{ fontSize: 21, lineHeight: 1.45, color: TOKENS.colors.textSecondary }}>
                Anthropic&apos;s companion Papers 2–4 formally verified reductions between SVP,
                SIS, and LWE — strengthening mathematical confidence in unstructured backups.
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
                <Pill tone="emerald" size="sm">0 Proof Gaps</Pill>
                <Pill tone="cyan" size="sm">Auditable by Anyone</Pill>
              </div>
            </div>

            {/* Right: Automated Crypto Library Auditing */}
            <CodePanel
              title="crypto_verify_signature.c"
              badge={patched ? "PATCHED · CONSTANT-TIME" : "AI AUDIT SCAN"}
              tone={patched ? "emerald" : "cyan"}
              revealProgress={Math.max(0.25, codeReveal)}
              fontSize={18}
              lines={[
                { text: "// Auditing production TLS / PQC library", tone: "neutral" },
                {
                  text: patched
                    ? "+ int diff = constant_time_memcmp(sig, exp, len);"
                    : "- if (memcmp(sig, expected, len) != 0) return ERR;",
                  tone: patched ? "emerald" : "rose",
                  highlight: true,
                },
                {
                  text: patched
                    ? "  // ✓ Timing side-channel eliminated before deploy"
                    : "  // ⚠ Timing leak detected on early byte mismatch",
                  tone: patched ? "emerald" : "amber",
                },
                { text: "  return select_mask(diff == 0, OK, ERR);", tone: "cyan" },
              ]}
            />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 19,
              color: TOKENS.colors.textSecondary,
              opacity: fadeIn(frame, c15Micro, 14),
            }}
          >
            <ShieldAlert size={20} color={TOKENS.colors.accentWarm} />
            <span>Higher offensive stakes — paired with a sharper defensive microscope.</span>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
