import React from "react";
import { CheckCircle2 } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;

const CAUSE_PILLARS = [
  {
    num: "01",
    title: "Early Mistakes Stick",
    detail: "13.5× next-step error spike · 69.5% never recover",
    tone: "rose" as const,
  },
  {
    num: "02",
    title: "Stateful Compounding",
    detail: "every turn mutates shared files, DB & context logs",
    tone: "amber" as const,
  },
  {
    num: "03",
    title: "Confirmation Bias",
    detail: "72% of failed runs ignored clear warning logs",
    tone: "amber" as const,
  },
] as const;

const ROWS: { title: string; detail: string; tone: SemanticTone }[] = [
  {
    title: "Machine-readable done conditions",
    detail: "goals anchored on disk · feature_list.json gates every status flip",
    tone: "cyan",
  },
  {
    title: "Decoupled Brain / Hands / Session",
    detail: "stateless loop + disposable sandboxes + clean context resets",
    tone: "cyan",
  },
  {
    title: "Independent context verifiers",
    detail: "separate-context grading backed by real environment probes",
    tone: "emerald",
  },
  {
    title: "Circuit breakers + plan-aware rollbacks",
    detail: "hard retry budgets · invalidate the flawed plan, not just disk",
    tone: "amber",
  },
  {
    title: "Write-ahead intent & idempotency keys",
    detail: "replayed steps never duplicate real-world external side effects",
    tone: "emerald",
  },
];

export const RecapOutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip17 = clips[0];
  const clip18 = clips[1];
  const b17 = clipRange(clip17, chapter.startFrame, 0, chapter.durationInFrames);
  const b18 = clipRange(clip18, chapter.startFrame, 0, chapter.durationInFrames);

  // Phase A cues (0 -> 13.7s root-cause recap)
  const stickCue = cueFrame(clip17, "stick", 217, chapter.startFrame);
  const compoundCue = cueFrame(clip17, "compound", 232, chapter.startFrame);
  const biasCue = cueFrame(clip17, "bias", 313, chapter.startFrame);
  const fiveCue = cueFrame(clip17, "five", 412, chapter.startFrame);

  // Phase B cues (14.8s -> 35.2s 5-layer blueprint)
  const anchorCue = cueFrame(clip17, "anchor", 445, chapter.startFrame);
  const decoupleCue = cueFrame(clip17, "decouple", 536, chapter.startFrame);
  const verifiersCue = cueFrame(clip17, "verifiers", 711, chapter.startFrame);
  const breakersCue = cueFrame(clip17, "breakers", 796, chapter.startFrame);
  const keysCue = cueFrame(clip17, "keys", 915, chapter.startFrame);
  const treatCue = cueFrame(clip17, "treat", 924, chapter.startFrame);

  const w17 = sceneWindow(frame, b17.start, b17.end);
  const causeCues = [stickCue, compoundCue, biasCue];
  const layerCues = [anchorCue, decoupleCue, verifiersCue, breakersCue, keysCue];

  const fiveP = springAt(frame, fps, fiveCue);
  const railP = progressBetween(frame, anchorCue, keysCue + 24);
  const treatP = springAt(frame, fps, treatCue);

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="click-subtle" from={stickCue} volume={0.26} />
      <Sfx name="click-subtle" from={biasCue} volume={0.26} />
      <Sfx name="slide" from={fiveCue} volume={0.28} />
      <Sfx name="pop-in" from={anchorCue} volume={0.28} />
      <Sfx name="pop-in" from={decoupleCue} volume={0.28} />
      <Sfx name="pop-in" from={verifiersCue} volume={0.28} />
      <Sfx name="pop-in" from={breakersCue} volume={0.28} />
      <Sfx name="success-ding" from={keysCue} durationInFrames={45} volume={0.32} />

      <SceneBeat window={w17}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Phase A (0 -> "five"): Root-Cause Synthesis Recap (eliminates 14.8s empty blueprint screen!) */}
          {fiveP < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: 60,
                right: 60,
                top: 90,
                opacity: 1 - fiveP,
                transform: `translateY(${interpolate(fiveP, [0, 1], [0, -34])}px)`,
              }}
            >
              <div style={{ textAlign: "center" }}>
                <Pill tone="rose" size="md">WHY LONG AGENT RUNS DERAIL</Pill>
                <h2
                  style={{
                    margin: "18px 0 0",
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 52,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Not one late hallucination — an early silent cascade
                </h2>
              </div>

              {/* Signature Trajectory Rail recap graphic */}
              <svg width={1640} height={170} viewBox="0 0 1640 170" style={{ display: "block", margin: "28px auto 0" }}>
                <line x1={60} y1={52} x2={1580} y2={52} stroke={EMERALD} strokeWidth={6} strokeLinecap="round" opacity={0.55} />
                <path d="M 340 52 C 600 58, 780 132, 1140 144 L 1560 148" fill="none" stroke={ROSE} strokeWidth={6} strokeLinecap="round" />
                <circle cx={340} cy={52} r={12} fill={AMBER} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                <text x={340} y={28} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                  EARLY FAULT
                </text>
                <text x={1350} y={128} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                  SILENT DERAILMENT
                </text>
              </svg>

              {/* 3 Root-Cause Cards (entering on "stick", "compound", "bias") */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 28, marginTop: 28 }}>
                {CAUSE_PILLARS.map((item, i) => {
                  const p = springAt(frame, fps, causeCues[i]);
                  const t = TONE_STYLES[item.tone];
                  return (
                    <div
                      key={item.title}
                      style={{
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                      }}
                    >
                      <Card tone={item.tone} padding={26} style={{ height: 210, boxSizing: "border-box" }}>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 900, color: t.main }}>
                          CAUSE {item.num}
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 10 }}>
                          {item.title}
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 12, lineHeight: 1.4 }}>
                          {item.detail}
                        </div>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Phase B ("five" -> end): The 5-Layer Agent Reliability Blueprint */}
          {fiveP > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: fiveP }}>
              <div style={{ position: "absolute", left: 56, top: 16, right: 56 }}>
                <SectionTitle
                  title="The 5-Layer Agent Reliability Blueprint"
                  tone="emerald"
                  align="left"
                  style={{ marginBottom: 0 }}
                />
              </div>

              {/* Glowing vertical emerald rail with milestone nodes aligned to each row center */}
              <svg width={150} height={580} viewBox="0 0 150 580" style={{ position: "absolute", left: 40, top: 142 }}>
                <line x1={52} y1={48} x2={52} y2={504} stroke="rgba(255,255,255,0.1)" strokeWidth={6} strokeLinecap="round" />
                <line
                  x1={52}
                  y1={48}
                  x2={52}
                  y2={48 + 456 * railP}
                  stroke={EMERALD}
                  strokeWidth={6}
                  strokeLinecap="round"
                />
                {ROWS.map((row, i) => {
                  const p = springAt(frame, fps, layerCues[i]);
                  const cy = 48 + i * 114;
                  const t = TONE_STYLES[row.tone];
                  return (
                    <g key={row.title}>
                      <circle
                        cx={52}
                        cy={cy}
                        r={12}
                        fill={p > 0.2 ? t.main : TOKENS.colors.surface}
                        stroke={p > 0.2 ? TOKENS.colors.textPrimary : TOKENS.colors.borderStrong}
                        strokeWidth={3}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* 5 Fixed-Coordinate Blueprint Rows (no empty dead boxes before cue!) */}
              <div style={{ position: "absolute", left: 152, top: 142, right: 56, height: 560 }}>
                {ROWS.map((row, i) => {
                  const p = springAt(frame, fps, layerCues[i]);
                  const tone = TONE_STYLES[row.tone];
                  if (p <= 0.01) {
                    return null;
                  }
                  return (
                    <div
                      key={row.title}
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: i * 114,
                        height: 98,
                        borderRadius: 18,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${tone.border}`,
                        boxShadow: `0 0 24px ${tone.glow}`,
                        padding: "0 28px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        opacity: p,
                        transform: `translateX(${interpolate(p, [0, 1], [36, 0])}px)`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 24,
                            fontWeight: 900,
                            color: TOKENS.colors.background,
                            backgroundColor: tone.main,
                            borderRadius: 12,
                            padding: "6px 14px",
                            flexShrink: 0,
                          }}
                        >
                          L{i + 1}
                        </span>
                        <div>
                          <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 29, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                            {row.title}
                          </div>
                          <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                            {row.detail}
                          </div>
                        </div>
                      </div>
                      <CheckCircle2 size={28} color={tone.main} />
                    </div>
                  );
                })}
              </div>

              {/* Smoothly animated closing takeaway banner (top: 744 -> 136px margin inside 880!) */}
              {treatP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 152,
                    right: 56,
                    top: 742,
                    opacity: treatP,
                    transform: `translateY(${interpolate(treatP, [0, 1], [16, 0])}px)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `2px solid ${EMERALD}`,
                    borderRadius: 16,
                    padding: "14px 28px",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Treat long agents like distributed systems — and they start shipping like them.
                  </span>
                  <Pill tone="emerald" size="md">PRODUCTION READY ✓</Pill>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* OutroScene already manages its own internal SceneBeat with keepAtEnd: true */}
      <OutroScene
        clip={clip18}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={b18.start}
      />
    </Stage>
  );
};
