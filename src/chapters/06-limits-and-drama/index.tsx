import React from "react";
import { AlertTriangle, Check, EyeOff, FileSearch, Lock, Radar, Shield, ShieldCheck } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { Stage } from "../../ui/Stage";
import { SvgPathDraw } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";

const buildBellPath = (sigma: number, amp: number, w = 260, h = 230): string => {
  const cx = w / 2;
  const baseline = h - 24;
  const pts: string[] = [];
  for (let x = 14; x <= w - 14; x += 6) {
    const y = baseline - amp * Math.exp(-0.5 * ((x - cx) / sigma) ** 2);
    pts.push(`${x === 14 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(" ");
};

const GEN_SPECS = [
  { gen: "Gen 0", tag: "Human Data", sigma: 54, amp: 135, tone: "cyan" as const, note: "Rich long tails" },
  { gen: "Gen 1", tag: "Distilled", sigma: 42, amp: 150, tone: "cyan" as const, note: "Mildly trimmed" },
  { gen: "Gen 2", tag: "2nd Wave", sigma: 30, amp: 165, tone: "amber" as const, note: "Rare facts lost" },
  { gen: "Gen 3", tag: "3rd Wave", sigma: 18, amp: 182, tone: "rose" as const, note: "Bland averages" },
  { gen: "Gen 4", tag: "Collapse", sigma: 9, amp: 196, tone: "rose" as const, note: "Repetitive mush" },
];

export const LimitsAndDramaChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c13 = clips[0];
  const c14 = clips[1];
  const c15 = clips[2];

  const r13 = clipRange(c13, chapter.startFrame, 0, 1140);
  const r14 = clipRange(c14, chapter.startFrame, r13.end, 1000);
  const r15 = clipRange(c15, chapter.startFrame, r14.end, 1180);

  const w13 = sceneWindow(frame, r13.start, r13.end);
  const w14 = sceneWindow(frame, r14.start, r14.end);
  const w15 = sceneWindow(frame, r15.start, r15.end, { keepAtEnd: true });

  // Beat 13 cues
  const magicCue = cueFrame(c13, "magic", Math.round(r13.duration * 0.08), chapter.startFrame);
  const blindCue = cueFrame(c13, "blind", Math.round(r13.duration * 0.24), chapter.startFrame);
  const approachesCue = cueFrame(c13, "approaches", Math.round(r13.duration * 0.42), chapter.startFrame);
  const ensembleCue = cueFrame(c13, "ensemble", Math.round(r13.duration * 0.58), chapter.startFrame);
  const verifiableCue = cueFrame(c13, "verifiable", Math.round(r13.duration * 0.72), chapter.startFrame);
  const inventCue = cueFrame(c13, "invent", Math.round(r13.duration * 0.88), chapter.startFrame);

  // Beat 14 cues
  const recursiveCue = cueFrame(c14, "recursive", Math.round(r14.duration * 0.08), chapter.startFrame);
  const cyclesCue = cueFrame(c14, "cycles", Math.round(r14.duration * 0.26), chapter.startFrame);
  const trimsCue = cueFrame(c14, "trims", Math.round(r14.duration * 0.42), chapter.startFrame);
  const mushCue = cueFrame(c14, "mush", Math.round(r14.duration * 0.62), chapter.startFrame);
  const dedupCue = cueFrame(c14, "deduplication", Math.round(r14.duration * 0.78), chapter.startFrame);
  const oxygenCue = cueFrame(c14, "oxygen", Math.round(r14.duration * 0.90), chapter.startFrame);

  // Beat 15 cues
  const battleCue = cueFrame(c15, "battle", Math.round(r15.duration * 0.08), chapter.startFrame);
  const harvestingCue = cueFrame(c15, "harvesting", Math.round(r15.duration * 0.24), chapter.startFrame);
  const forbidCue = cueFrame(c15, "forbid", Math.round(r15.duration * 0.38), chapter.startFrame);
  const defensesCue = cueFrame(c15, "defenses", Math.round(r15.duration * 0.54), chapter.startFrame);
  const watermarksCue = cueFrame(c15, "watermarks", Math.round(r15.duration * 0.72), chapter.startFrame);
  const portableCue = cueFrame(c15, "portable", Math.round(r15.duration * 0.88), chapter.startFrame);

  // Beat 13 anims
  const studentCurve = progressBetween(frame, approachesCue - 12, approachesCue + 30);
  const breakoutCurve = progressBetween(frame, verifiableCue - 4, verifiableCue + 26);
  const ensemblePop = springAt(frame, fps, ensembleCue);
  const groundTruthLine = fadeIn(frame, inventCue, 14);

  // Beat 14 anims
  const safeguardPop = springAt(frame, fps, dedupCue);
  const oxygenGlow = fadeIn(frame, oxygenCue, 14);

  // Beat 15 anims
  const pretrainBar = progressBetween(frame, battleCue, battleCue + 24);
  const harvestBar = progressBetween(frame, harvestingCue, harvestingCue + 20);
  const tosStamp = springAt(frame, fps, forbidCue, { damping: 13, stiffness: 190 });
  const shieldRaise = progressBetween(frame, defensesCue, defensesCue + 22);
  const portableNote = fadeIn(frame, portableCue, 14);

  const cyan = TONE_STYLES.cyan;
  const amber = TONE_STYLES.amber;
  const emerald = TONE_STYLES.emerald;
  const rose = TONE_STYLES.rose;

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="rose">
      {/* Beat 13 SFX (trimmed tape-stop!) */}
      <Sfx name="tape-stop" from={magicCue} durationInFrames={34} volume={0.22} />
      <Sfx name="glitch-short" from={blindCue} volume={0.26} />
      <Sfx name="scale-up" from={approachesCue} durationInFrames={36} volume={0.24} />
      <Sfx name="pop-in" from={ensembleCue} volume={0.3} />
      <Sfx name="chime-positive" from={verifiableCue} durationInFrames={38} volume={0.28} />
      <Sfx name="click-subtle" from={inventCue} volume={0.28} />

      {/* Beat 14 SFX */}
      <Sfx name="pop-in" from={recursiveCue} volume={0.28} />
      <Sfx name="tick-digital" from={cyclesCue} volume={0.3} />
      <Sfx name="scale-down" from={trimsCue} durationInFrames={34} volume={0.26} />
      <Sfx name="thud-low" from={mushCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={dedupCue} volume={0.3} />
      <Sfx name="chime-positive" from={oxygenCue} durationInFrames={36} volume={0.26} />

      {/* Beat 15 SFX (trimmed power-up!) */}
      <Sfx name="thud-low" from={battleCue} volume={0.28} />
      <Sfx name="data-blip" from={harvestingCue} volume={0.28} />
      <Sfx name="error-buzz" from={forbidCue} volume={0.28} />
      <Sfx name="power-up" from={defensesCue} durationInFrames={45} volume={0.22} />
      <Sfx name="ping-radar" from={watermarksCue} durationInFrames={34} volume={0.24} />
      <Sfx name="chime-positive" from={portableCue} durationInFrames={36} volume={0.26} />

      {/* BEAT 13: The Teacher Ceiling & Breakout Exceptions */}
      <SceneBeat window={w13}>
        <div style={{ position: "relative", width: 1760, height: 870 }}>
          {/* Top Warning Pills */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="rose" size="md">
              <AlertTriangle size={18} />
              LIMIT 1 · THE TEACHER CEILING
            </Pill>
            <div style={{ display: "flex", gap: 12, opacity: frame >= blindCue ? 1 : 0.25 }}>
              <Pill tone="rose" size="sm">Inherited Blind Spots</Pill>
              <Pill tone="amber" size="sm">Factual Gaps</Pill>
              <Pill tone="rose" size="sm">Subtle Biases</Pill>
            </div>
          </div>

          {/* Open-Canvas Asymptotic Ceiling Graph */}
          <svg
            width={1760}
            height={680}
            viewBox="0 0 1760 680"
            style={{ marginTop: 20, overflow: "visible" }}
          >
            {/* Axes */}
            <line x1={120} y1={590} x2={1640} y2={590} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
            <line x1={120} y1={60} x2={120} y2={590} stroke={TOKENS.colors.borderStrong} strokeWidth={2.5} />
            <text x={880} y={642} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={18}>
              TRAINING COMPUTE &amp; DISTILLATION DATA →
            </text>
            <text
              x={68}
              y={325}
              textAnchor="middle"
              fill={TOKENS.colors.textSecondary}
              fontFamily={TOKENS.fonts.mono}
              fontSize={18}
              transform="rotate(-90 68 325)"
            >
              STUDENT CAPABILITY ↑
            </text>

            {/* Glowing Dashed Rose Teacher Ceiling Line */}
            <line
              x1={120}
              y1={235}
              x2={1640}
              y2={235}
              stroke={rose.main}
              strokeWidth={3.5}
              strokeDasharray="14 10"
            />
            <text
              x={1635}
              y={215}
              textAnchor="end"
              fill={rose.main}
              fontFamily={TOKENS.fonts.mono}
              fontSize={20}
              fontWeight={800}
            >
              TEACHER CEILING (100% IMITATION LIMIT)
            </text>

            {/* Pure Distillation Curve flattening right underneath ceiling */}
            <SvgPathDraw
              d="M 140,565 C 360,300 680,256 1280,248"
              progress={studentCurve}
              tone="cyan"
              strokeWidth={6}
            />
            {studentCurve > 0.6 ? (
              <text
                x={820}
                y={292}
                textAnchor="middle"
                fill={cyan.main}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
                fontWeight={800}
              >
                Pure Distillation (Approaches, rarely surpasses)
              </text>
            ) : null}

            {/* Breakout Arc: Multi-Teacher Ensemble + Verifiable RL */}
            <SvgPathDraw
              d="M 1100,252 C 1260,244 1370,138 1590,104"
              progress={breakoutCurve}
              tone="emerald"
              strokeWidth={6}
            />
          </svg>

          {/* Two Rare Exception Callout Badges on Right */}
          <div
            style={{
              position: "absolute",
              right: 85,
              top: 112,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: 0.15 + ensemblePop * 0.85,
            }}
          >
            <Pill tone="emerald" size="md">
              <Check size={18} />
              Exception 1: Multi-Teacher Ensemble
            </Pill>
            <div style={{ opacity: frame >= verifiableCue ? 1 : 0.25 }}>
              <Pill tone="emerald" size="md">
                <Check size={18} />
                Exception 2: + Verifiable RL (Math / Unit Tests)
              </Pill>
            </div>
          </div>

          {/* Bottom Ground Truth Rule */}
          <div
            style={{
              position: "absolute",
              left: 120,
              right: 120,
              bottom: 6,
              textAlign: "center",
              opacity: 0.25 + groundTruthLine * 0.75,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 38,
              fontWeight: 700,
              color: amber.main,
            }}
          >
            “Without external ground truth, pure imitation cannot invent brand-new knowledge.”
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 14: Recursive Model Collapse & Tail Shrinkage */}
      <SceneBeat window={w14}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 860,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Pill tone="rose" size="md">
              LIMIT 2 · RECURSIVE MODEL COLLAPSE (“HABSBURG AI”)
            </Pill>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary }}>
              Distilling distilled outputs without fresh human data
            </span>
          </div>

          {/* 5-Generation Distribution Decay Row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 22 }}>
            {GEN_SPECS.map((spec, idx) => {
              const t = TONE_STYLES[spec.tone];
              const lit =
                idx === 0 ||
                (idx <= 2 && frame >= stagger(cyclesCue, idx - 1, 10)) ||
                (idx === 3 && frame >= trimsCue) ||
                (idx === 4 && frame >= mushCue);
              return (
                <div
                  key={spec.gen}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    padding: "20px 14px",
                    borderRadius: 22,
                    backgroundColor: lit ? t.bg : "rgba(255,255,255,0.02)",
                    border: `1.5px solid ${lit ? t.border : TOKENS.colors.border}`,
                    opacity: lit ? 1 : 0.32,
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800, color: t.main }}>
                    {spec.gen}
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.sans, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                    {spec.tag}
                  </div>

                  <svg width={260} height={230} viewBox="0 0 260 230">
                    <line x1={14} y1={206} x2={246} y2={206} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                    <SvgPathDraw
                      d={buildBellPath(spec.sigma, spec.amp)}
                      progress={lit ? 1 : 0.2}
                      tone={spec.tone}
                      strokeWidth={4.5}
                    />
                    {/* Edge-case tail dots vanishing across generations */}
                    {idx === 0 ? (
                      <>
                        <circle cx={34} cy={196} r={5} fill={cyan.main} />
                        <circle cx={52} cy={190} r={5} fill={emerald.main} />
                        <circle cx={208} cy={190} r={5} fill={emerald.main} />
                        <circle cx={226} cy={196} r={5} fill={cyan.main} />
                      </>
                    ) : idx === 1 ? (
                      <>
                        <circle cx={52} cy={195} r={4} fill={amber.main} opacity={0.6} />
                        <circle cx={208} cy={195} r={4} fill={amber.main} opacity={0.6} />
                      </>
                    ) : null}
                  </svg>

                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 16,
                      fontWeight: 700,
                      color: t.main,
                    }}
                  >
                    {spec.note}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Emerald Safeguard Bar */}
          <div
            style={{
              padding: "22px 32px",
              borderRadius: 22,
              backgroundColor: emerald.bg,
              border: `2px solid ${emerald.main}`,
              boxShadow: oxygenGlow > 0.2 ? `0 0 38px ${emerald.glow}` : "none",
              opacity: 0.18 + safeguardPop * 0.82,
              transform: `translateY(${interpolate(safeguardPop, [0, 1], [16, 0])}px)`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <ShieldCheck size={32} color={emerald.main} />
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700 }}>
                Anti-Collapse Safeguards
              </span>
            </div>
            <div style={{ display: "flex", gap: 14 }}>
              <Pill tone="emerald" size="md">Real Human Writing</Pill>
              <Pill tone="cyan" size="md">Strict Deduplication</Pill>
              <Pill tone="emerald" size="md">Automated Verifiers</Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 15: Illicit API Distillation & Technical Defenses (keepAtEnd) */}
      <SceneBeat window={w15}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 870,
          }}
        >
          {/* Top Half: Asymmetric Economics + ToS Stamp */}
          <div
            style={{
              position: "relative",
              display: "flex",
              flexDirection: "column",
              gap: 24,
              padding: "26px 34px",
              borderRadius: 24,
              backgroundColor: "rgba(28, 40, 66, 0.55)",
              border: `1.5px solid ${TOKENS.colors.border}`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Pill tone="amber" size="md">
                ASYMMETRIC ECONOMICS · UNAUTHORIZED API DISTILLATION
              </Pill>

              {frame >= forbidCue ? (
                <div
                  style={{
                    padding: "8px 20px",
                    borderRadius: 12,
                    border: `2.5px solid ${rose.main}`,
                    backgroundColor: rose.bg,
                    color: rose.main,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 18,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    transform: `rotate(-2deg) scale(${interpolate(tosStamp, [0, 1], [1.35, 1])})`,
                    opacity: tosStamp,
                  }}
                >
                  ToS: COMPETING TRAINING PROHIBITED
                </div>
              ) : null}
            </div>

            {/* Cost Bars */}
            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ width: 290, fontFamily: TOKENS.fonts.mono, fontSize: 19, color: amber.main, fontWeight: 700 }}>
                  Frontier Pretraining
                </span>
                <div style={{ flex: 1, height: 38, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${96 * pretrainBar}%`,
                      height: "100%",
                      backgroundColor: amber.main,
                      boxShadow: `0 0 24px ${amber.glow}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "flex-end",
                      paddingRight: 16,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 800,
                      color: TOKENS.colors.background,
                    }}
                  >
                    $100M+ Compute
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ width: 290, fontFamily: TOKENS.fonts.mono, fontSize: 19, color: rose.main, fontWeight: 700 }}>
                  API Trace Harvesting
                </span>
                <div style={{ flex: 1, height: 38, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 16 }}>
                  <div
                    style={{
                      width: `${Math.max(2, 11 * harvestBar)}%`,
                      height: "100%",
                      borderRadius: 10,
                      backgroundColor: rose.main,
                      boxShadow: `0 0 24px ${rose.glow}`,
                    }}
                  />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: rose.main, opacity: harvestBar }}>
                    Tiny fraction of training cost
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Half: 4 Active Frontier API Defenses */}
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, opacity: 0.35 + shieldRaise * 0.65 }}>
              <Shield size={28} color={cyan.main} />
              <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700 }}>
                Technical Countermeasures Deployed by Labs
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 22 }}>
              {[
                { icon: Lock, title: "Hide Logprobs", detail: "Return sampled text only, never raw distribution vectors", tone: "cyan" as const },
                { icon: EyeOff, title: "Mask CoT Traces", detail: "Summarize or hide raw internal reasoning tokens", tone: "amber" as const },
                { icon: FileSearch, title: "Output Watermarks", detail: "Inject subtle statistical token signatures for attribution", tone: "emerald" as const },
                { icon: Radar, title: "Scraping Detection", detail: "Flag automated synthetic prompt-harvesting patterns", tone: "rose" as const },
              ].map((def, idx) => {
                const Icon = def.icon;
                const t = TONE_STYLES[def.tone];
                const lit = frame >= stagger(defensesCue, idx, 8) || frame >= watermarksCue;
                return (
                  <div
                    key={def.title}
                    style={{
                      padding: "24px 22px",
                      borderRadius: 20,
                      backgroundColor: lit ? t.bg : "rgba(255,255,255,0.02)",
                      border: `1.5px solid ${lit ? t.border : TOKENS.colors.border}`,
                      opacity: lit ? 1 : 0.35,
                      display: "flex",
                      flexDirection: "column",
                      gap: 12,
                    }}
                  >
                    <Icon size={28} color={t.main} />
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 700 }}>
                      {def.title}
                    </div>
                    <div style={{ fontSize: 17, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                      {def.detail}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 36,
              fontWeight: 700,
              color: cyan.main,
              opacity: 0.25 + portableNote * 0.75,
            }}
          >
            “Distillation made intelligence portable — and the industry is still writing the rules.”
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
