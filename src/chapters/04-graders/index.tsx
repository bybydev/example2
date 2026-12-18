import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Card, GaugeRing, Pill, SceneBeat } from "../../ui/primitives";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const GavelIcon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="m13.5 4.5 6 6-2.6 2.6-6-6 2.6-2.6Z" />
    <path d="m6.5 11.5 6 6-3.2 3.2H3.5v-5.8l3-3.4Z" />
    <path d="m14.5 14.5 6 6" />
  </svg>
);

const Dial: React.FC<{ angle: number; color: string }> = ({ angle, color }) => (
  <svg width={58} height={58} viewBox="0 0 58 58">
    <circle cx={29} cy={29} r={24} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" strokeWidth={2} />
    <path d="M10 38 A22 22 0 0 1 48 38" fill="none" stroke={color} strokeWidth={2} strokeOpacity={0.5} />
    <line x1={12} y1={29} x2={17} y2={29} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
    <line x1={41} y1={29} x2={46} y2={29} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
    <line x1={29} y1={10} x2={29} y2={15} stroke="rgba(255,255,255,0.35)" strokeWidth={2} />
    <g transform={`rotate(${angle} 29 29)`}>
      <line x1={29} y1={29} x2={29} y2={14} stroke={color} strokeWidth={3} strokeLinecap="round" />
      <circle cx={29} cy={29} r={4} fill={color} />
    </g>
  </svg>
);

const CaseRow: React.FC<{ name: string; verdict: string; tone: "emerald" | "rose" | "amber" }> = ({
  name,
  verdict,
  tone,
}) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        padding: "8px 14px",
        borderRadius: 12,
        backgroundColor: t.bg,
        border: `1px solid ${t.border}`,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 17,
        fontWeight: 700,
        color: TOKENS.colors.textPrimary,
      }}
    >
      <span>{name}</span>
      <span style={{ color: t.main }}>{verdict}</span>
    </div>
  );
};

const PlaceholderBox: React.FC<{ label: string; height?: number }> = ({ label, height = 176 }) => (
  <div
    style={{
      height,
      borderRadius: 16,
      border: "2px dashed rgba(255,255,255,0.16)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: TOKENS.fonts.mono,
      fontSize: 17,
      fontWeight: 600,
      color: TOKENS.colors.textMuted,
      letterSpacing: "0.04em",
      textAlign: "center",
      padding: 18,
    }}
  >
    {label}
  </div>
);

/**
 * 04-graders — Two beats:
 * P6: Grader ladder (code base → amber judge tier → cyan human top) with bias/tags and A/B card.
 * P7: Calibration instrument: split labels vs scores, bridge agreement gauge, rubric + stamp.
 */
export const GradersChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ladderClip = clips[0];
  const calClip = clips[1];
  const beat1 = clipRange(ladderClip, chapter.startFrame, 0, chapter.durationInFrames);
  const beat2 = clipRange(calClip, chapter.startFrame, 0, chapter.durationInFrames);

  // P6 — Grader Ladder
  const ladderCue = cueFrame(ladderClip, "ladder", 40, chapter.startFrame);
  const schemaCue = cueFrame(ladderClip, "schema", 155, chapter.startFrame);
  const judgeCue = cueFrame(ladderClip, "judge", 255, chapter.startFrame, 0);
  const biasesCue = cueFrame(ladderClip, "biases", 345, chapter.startFrame);
  const pairwiseCue = cueFrame(ladderClip, "pairwise", 590, chapter.startFrame);
  const humanCue = cueFrame(ladderClip, "human", 760, chapter.startFrame);

  const window1 = sceneWindow(frame, beat1.start, beat1.end);
  const ladderSpring = springAt(frame, fps, ladderCue, { damping: 16, stiffness: 150 });
  const ladderShift = interpolate(ladderSpring, [0, 1], [390, 0]);
  const railProgress = progressBetween(frame, ladderCue, ladderCue + 28);
  const railLabelsOpacity = progressBetween(frame, ladderCue + 6, ladderCue + 20);
  const judgeSpring = springAt(frame, fps, judgeCue, { damping: 15, stiffness: 170 });
  const humanSpring = springAt(frame, fps, humanCue, { damping: 15, stiffness: 170 });
  const longerCue = cueFrame(ladderClip, "longer", 481, chapter.startFrame);
  const lengthCue = cueFrame(ladderClip, "length", 638, chapter.startFrame);
  const biasPosSpring = springAt(frame, fps, biasesCue, { damping: 14, stiffness: 190 });
  const biasVerbSpring = springAt(frame, fps, longerCue, { damping: 14, stiffness: 190 });
  const connectorProgress = progressBetween(frame, biasesCue, biasesCue + 16);
  const connectorProgress2 = progressBetween(frame, longerCue, longerCue + 16);
  const lengthProgress = progressBetween(frame, lengthCue, lengthCue + 18);
  const lengthPct = interpolate(lengthProgress, [0, 1], [30, 55]);
  const pairwiseStyle = slideUpStyle(frame, fps, pairwiseCue, 22);

  // P7 — Calibrate the Judge
  const calibrationCue = cueFrame(calClip, "calibration", 60, chapter.startFrame);
  const hundredCue = cueFrame(calClip, "hundred", 150, chapter.startFrame);
  const instrumentCue = cueFrame(calClip, "instrument", 250, chapter.startFrame, 0);
  const sampleCue = cueFrame(calClip, "sample", 345, chapter.startFrame);
  const agreementCue = cueFrame(calClip, "agreement", 410, chapter.startFrame);
  const rubricCue = cueFrame(calClip, "rubric", 490, chapter.startFrame);
  const deterministicCue = cueFrame(calClip, "deterministic", 560, chapter.startFrame);
  const sourceCue = cueFrame(calClip, "source", 690, chapter.startFrame);

  const window2 = sceneWindow(frame, beat2.start, beat2.end, { keepAtEnd: true });
  const calSpring = springAt(frame, fps, calibrationCue, { damping: 16, stiffness: 150 });
  const gaugeY = interpolate(calSpring, [0, 1], [266, 0]);
  const gaugeScale = interpolate(calSpring, [0, 1], [1.32, 1]);
  const columnSpring = springAt(frame, fps, calibrationCue, { damping: 16, stiffness: 170 });
  const hundredSpring = springAt(frame, fps, hundredCue, { damping: 14, stiffness: 190 });
  const instrumentStyle = slideUpStyle(frame, fps, instrumentCue, 16);
  const sampleSpring = springAt(frame, fps, sampleCue, { damping: 15, stiffness: 180 });
  const agreementSpring = springAt(frame, fps, agreementCue, { damping: 14, stiffness: 160 });
  const bridgeProgress = progressBetween(frame, calibrationCue + 8, calibrationCue + 28);
  const agreementProgress = progressBetween(frame, agreementCue, agreementCue + 26);
  const rubricSpring = springAt(frame, fps, rubricCue, { damping: 16, stiffness: 175 });
  const deterministicSpring = springAt(frame, fps, deterministicCue, { damping: 14, stiffness: 200 });
  const stampSpring = springAt(frame, fps, sourceCue, { damping: 12, stiffness: 220 });
  const noteStyle = slideUpStyle(frame, fps, sourceCue, 18);
  const agreementReached = frame >= agreementCue;
  const needleAngle = Math.sin(frame * 0.18) * 17 + 4;

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {/* P6 SFX */}
      <Sfx name="slide" from={ladderCue} volume={0.24} />
      <Sfx name="data-blip" from={schemaCue} volume={0.24} />
      <Sfx name="power-up" from={judgeCue} durationInFrames={24} volume={0.22} />
      <Sfx name="error-buzz" from={biasesCue} volume={0.24} />
      <Sfx name="toggle-on" from={pairwiseCue} volume={0.24} />
      <Sfx name="chime-positive" from={humanCue} durationInFrames={32} volume={0.24} />
      {/* P7 SFX */}
      <Sfx name="swish" from={calibrationCue} volume={0.24} />
      <Sfx name="error-buzz" from={hundredCue} volume={0.22} />
      <Sfx name="tick-digital" from={instrumentCue} volume={0.22} />
      <Sfx name="data-blip" from={sampleCue} volume={0.24} />
      <Sfx name="scale-up" from={agreementCue} volume={0.26} />
      <Sfx name="page-turn" from={rubricCue} volume={0.26} />
      <Sfx name="toggle-on" from={deterministicCue} volume={0.24} />
      <Sfx name="success-ding" from={sourceCue} durationInFrames={30} volume={0.28} />

      {/* ============ P6 — The Grader Ladder ============ */}
      <SceneBeat window={window1} align="center">
        <div style={{ position: "relative", width: 1740, height: 860 }}>
          {/* Ladder workspace (starts centered on base, glides left on ladder cue) */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 0,
              width: 880,
              height: 860,
              transform: `translateX(${ladderShift}px)`,
            }}
          >
            {/* Rails — flank the tier cards so they stay visible */}
            <svg width={880} height={860} viewBox="0 0 880 860" style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
              <SvgPathDraw d="M 18 600 L 18 120" progress={railProgress} tone="amber" strokeWidth={4} />
              <SvgPathDraw d="M 862 600 L 862 120" progress={railProgress} tone="amber" strokeWidth={4} />
              <g opacity={railLabelsOpacity} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700} fill={TOKENS.colors.textSecondary}>
                <text x={876} y={224}>
                  HUMAN
                </text>
                <text x={876} y={458}>
                  JUDGE
                </text>
                <text x={876} y={720}>
                  CODE
                </text>
              </g>
            </svg>

            {/* CODE base */}
            <div style={{ position: "absolute", left: 40, top: 600, width: 800, height: 230, zIndex: 2 }}>
              <Card
                tone="emerald"
                glow
                padding={26}
                style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="emerald" size="sm">
                    CODE
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textMuted }}>
                    DETERMINISTIC · FAST · BORING
                  </span>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 700, color: TOKENS.colors.textPrimary, lineHeight: 1.1 }}>
                  Exact match, unit test, schema, regex
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    marginTop: "auto",
                  }}
                >
                  {["exact match", "unit test", "schema check", "regex"].map((label, idx) => {
                    const chipP = springAt(frame, fps, schemaCue + idx * 4, {
                      damping: 14,
                      stiffness: 200,
                    });
                    return (
                      <span
                        key={label}
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: TOKENS.colors.accentEmerald,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1px solid ${TONE_STYLES.emerald.border}`,
                          padding: "8px 14px",
                          borderRadius: 12,
                          opacity: Math.min(1, chipP),
                          transform: `translateY(${interpolate(chipP, [0, 1], [12, 0])}px)`,
                        }}
                      >
                        {label}
                      </span>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* JUDGE tier */}
            {frame >= judgeCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 40,
                  top: 345,
                  width: 800,
                  height: 220,
                  zIndex: 3,
                  opacity: Math.min(1, judgeSpring),
                  transform: `translateY(${interpolate(judgeSpring, [0, 1], [86, 0])}px)`,
                }}
              >
                <Card
                  tone="amber"
                  glow
                  padding={24}
                  style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10 }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Pill tone="amber" size="sm">
                      JUDGE
                    </Pill>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textMuted }}>
                      MODEL AS JUDGE
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <GavelIcon size={30} color={TONE_STYLES.amber.main} />
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary, lineHeight: 1.1 }}>
                      Scales, with known biases
                    </div>
                  </div>
                  <div style={{ fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                    Useful for open-ended answers, once you control how it compares and calibrate it.
                  </div>
                </Card>
              </div>
            ) : null}

            {/* HUMAN tier */}
            {frame >= humanCue ? (
              <div
                style={{
                  position: "absolute",
                  left: 40,
                  top: 120,
                  width: 800,
                  height: 190,
                  zIndex: 4,
                  opacity: Math.min(1, humanSpring),
                  transform: `translateY(${interpolate(humanSpring, [0, 1], [64, 0])}px)`,
                }}
              >
                <Card
                  tone="cyan"
                  glow
                  padding={24}
                  style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 10 }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Pill tone="cyan" size="sm">
                      HUMAN
                    </Pill>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textMuted }}>
                      RARE JUDGMENT CALLS
                    </span>
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary, lineHeight: 1.1 }}>
                    Review the hard tail
                  </div>
                  <div style={{ fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                    For the rare cases where correctness is a judgment call.
                  </div>
                </Card>
              </div>
            ) : null}
          </div>

          {/* Bias tags pinned to judge tier */}
          <svg width={1740} height={860} viewBox="0 0 1740 860" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
            <SvgLink x1={880} y1={400} x2={1016} y2={400} progress={connectorProgress} tone="amber" strokeWidth={2.5} dashed />
            <SvgLink x1={880} y1={478} x2={1016} y2={478} progress={connectorProgress2} tone="amber" strokeWidth={2.5} dashed />
          </svg>

          {frame >= biasesCue ? (
            <div
              style={{
                position: "absolute",
                left: 1024,
                top: 372,
                opacity: Math.min(1, biasPosSpring),
                transform: `translateX(${interpolate(biasPosSpring, [0, 1], [26, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 22px",
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                }}
              >
                <span style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: TONE_STYLES.amber.main }} />
                position bias
              </div>
            </div>
          ) : null}
          {frame >= longerCue ? (
            <div
              style={{
                position: "absolute",
                left: 1024,
                top: 450,
                opacity: Math.min(1, biasVerbSpring),
                transform: `translateX(${interpolate(biasVerbSpring, [0, 1], [26, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 22px",
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 800,
                  color: TONE_STYLES.amber.main,
                }}
              >
                <span style={{ width: 9, height: 9, borderRadius: 999, backgroundColor: TONE_STYLES.amber.main }} />
                verbosity bias
              </div>
            </div>
          ) : null}

          {/* Pairwise A vs B + length control */}
          {frame >= pairwiseCue ? (
            <div
              style={{
                position: "absolute",
                left: 1024,
                top: 550,
                width: 676,
                ...pairwiseStyle,
              }}
            >
              <Card tone="neutral" padding={22} style={{ height: 260, boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="amber" size="sm">
                    PAIRWISE · A vs B
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    control for length
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "stretch", gap: 12 }}>
                  <div
                    style={{
                      flex: 1,
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1px solid ${TONE_STYLES.cyan.border}`,
                    }}
                  >
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TONE_STYLES.cyan.main }}>A</div>
                    <div style={{ fontSize: 17, color: TOKENS.colors.textPrimary, marginTop: 4 }}>correct, concise answer</div>
                  </div>
                  <div
                    style={{
                      alignSelf: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    vs
                  </div>
                  <div
                    style={{
                      flex: 1,
                      padding: "12px 14px",
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1px solid ${TONE_STYLES.amber.border}`,
                    }}
                  >
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 800, color: TONE_STYLES.amber.main }}>B</div>
                    <div style={{ fontSize: 17, color: TOKENS.colors.textPrimary, marginTop: 4 }}>padded, longer answer</div>
                  </div>
                </div>
                <div style={{ marginTop: "auto" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.textMuted, marginBottom: 6 }}>
                    <span>length control</span>
                    <span>match length before comparing</span>
                  </div>
                  <div style={{ position: "relative", height: 8, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)" }}>
                    <div style={{ width: `${lengthPct}%`, height: "100%", borderRadius: 999, backgroundColor: TONE_STYLES.amber.main }} />
                    <div
                      style={{
                        position: "absolute",
                        left: `${lengthPct}%`,
                        top: -5,
                        width: 18,
                        height: 18,
                        borderRadius: 999,
                        backgroundColor: TOKENS.colors.textPrimary,
                        border: `3px solid ${TONE_STYLES.amber.main}`,
                        marginLeft: -9,
                      }}
                    />
                  </div>
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ============ P7 — Calibrate the Judge ============ */}
      <SceneBeat window={window2} align="center">
        <div style={{ position: "relative", width: 1740, height: 880 }}>
          {/* Gauge */}
          <div
            style={{
              position: "absolute",
              left: 775,
              top: 20,
              width: 190,
              transform: `translateY(${gaugeY}px) scale(${gaugeScale})`,
              transformOrigin: "center center",
            }}
          >
            <GaugeRing
              percent={82}
              progress={agreementReached ? agreementProgress : 0}
              tone={agreementReached ? "emerald" : "amber"}
              size={190}
              strokeWidth={16}
              valueLabel={agreementReached ? `${Math.round(82 * agreementProgress)}%` : "?"}
              label="judge agreement"
            />
          </div>

          {/* Score-without-labels warning tag on "hundred" */}
          {frame >= hundredCue ? (
            <div
              style={{
                position: "absolute",
                left: 1110,
                top: 264,
                opacity: Math.min(1, hundredSpring),
                transform: `translateX(${interpolate(hundredSpring, [0, 1], [24, 0])}px)`,
              }}
            >
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "12px 18px",
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TONE_STYLES.rose.main,
                }}
              >
                100 cases · a score you cannot verify yet
              </div>
            </div>
          ) : null}

          {/* Instrument strip on "instrument" */}
          <div
            style={{
              position: "absolute",
              left: 690,
              top: 254,
              width: 360,
              height: 86,
              ...instrumentStyle,
            }}
          >
            <div
              style={{
                height: "100%",
                boxSizing: "border-box",
                padding: "10px 16px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                display: "flex",
                alignItems: "center",
                gap: 14,
              }}
            >
              <Dial angle={needleAngle} color={TONE_STYLES.amber.main} />
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 800, letterSpacing: "0.1em", color: TONE_STYLES.amber.main }}>
                  MEASUREMENT INSTRUMENT
                </span>
                <span style={{ fontSize: 19, fontWeight: 600, color: TOKENS.colors.textPrimary }}>instruments drift</span>
              </div>
            </div>
          </div>

          {/* Human labels column */}
          {frame >= calibrationCue ? (
            <div
              style={{
                position: "absolute",
                left: 100,
                top: 360,
                width: 680,
                height: 280,
                opacity: Math.min(1, columnSpring),
                transform: `translateY(${interpolate(columnSpring, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card
                tone="cyan"
                padding={22}
                style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="cyan" size="sm">
                    HUMAN LABELS
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    ground truth
                  </span>
                </div>
                {frame < sampleCue ? (
                  <PlaceholderBox label="label a small sample by hand" height={188} />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                      opacity: Math.min(1, sampleSpring),
                      transform: `translateY(${interpolate(sampleSpring, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 2 }}>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 37, fontWeight: 800, color: TOKENS.colors.accent, letterSpacing: "-0.03em" }}>
                        50 labeled cases
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                        hand-checked
                      </span>
                    </div>
                    <CaseRow name="case 014 · refund approved" verdict="PASS" tone="emerald" />
                    <CaseRow name="case 027 · edge-case refund" verdict="FAIL" tone="rose" />
                    <CaseRow name="case 031 · missing order" verdict="PASS" tone="emerald" />
                  </div>
                )}
              </Card>
            </div>
          ) : null}

          {/* Judge scores column */}
          {frame >= calibrationCue ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 360,
                width: 680,
                height: 280,
                opacity: Math.min(1, columnSpring),
                transform: `translateY(${interpolate(columnSpring, [0, 1], [24, 0])}px)`,
              }}
            >
              <Card
                tone="amber"
                padding={22}
                style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 12 }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="amber" size="sm">
                    JUDGE SCORES
                  </Pill>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                    model output
                  </span>
                </div>
                {frame < agreementCue ? (
                  <PlaceholderBox label="compare the judge to those labels" height={188} />
                ) : (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 9,
                      opacity: Math.min(1, agreementSpring),
                      transform: `translateY(${interpolate(agreementSpring, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 2 }}>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 37, fontWeight: 800, color: TOKENS.colors.accentEmerald, letterSpacing: "-0.03em" }}>
                        41 of 50 match
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                        82% agreement
                      </span>
                    </div>
                    <CaseRow name="case 014 · judge approved" verdict="AGREE" tone="emerald" />
                    <CaseRow name="case 027 · judge rejected" verdict="AGREE" tone="emerald" />
                    <CaseRow name="case 031 · judge rejected" verdict="DRIFT" tone="amber" />
                  </div>
                )}
              </Card>
            </div>
          ) : null}

          {/* Comparison bridge */}
          <svg width={1740} height={880} viewBox="0 0 1740 880" style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
            <SvgLink
              x1={780}
              y1={500}
              x2={960}
              y2={500}
              progress={bridgeProgress}
              tone={agreementReached ? "emerald" : "amber"}
              strokeWidth={3}
              dashed={!agreementReached}
              arrow
            />
          </svg>
          {frame >= calibrationCue ? (
            <div
              style={{
                position: "absolute",
                left: 812,
                top: 516,
                width: 116,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.06em",
                color: agreementReached ? TONE_STYLES.emerald.main : TOKENS.colors.textMuted,
                opacity: Math.min(1, columnSpring),
              }}
            >
              {agreementReached ? "AGREEMENT" : "COMPARE"}
            </div>
          ) : null}

          {/* Rubric card */}
          {frame >= rubricCue ? (
            <div
              style={{
                position: "absolute",
                left: 420,
                top: 668,
                width: 900,
                height: 178,
                opacity: Math.min(1, rubricSpring),
                transform: `translateY(${interpolate(rubricSpring, [0, 1], [22, 0])}px)`,
              }}
            >
              <Card
                tone="emerald"
                glow={frame >= sourceCue}
                padding={22}
                style={{ height: "100%", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: 14 }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Pill tone="emerald" size="sm">
                    RUBRIC
                  </Pill>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {frame >= deterministicCue ? (
                      <span
                        style={{
                          opacity: Math.min(1, deterministicSpring),
                          transform: `translateY(${interpolate(deterministicSpring, [0, 1], [-8, 0])}px)`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 14,
                          fontWeight: 700,
                          color: TOKENS.colors.accentEmerald,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1px solid ${TONE_STYLES.emerald.border}`,
                          padding: "5px 10px",
                          borderRadius: 999,
                        }}
                      >
                        + deterministic checks stay
                      </span>
                    ) : null}
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textMuted }}>
                      fix rubric, not prompt
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  {["correct", "cited", "safe"].map((criterion, idx) => {
                    const w = progressBetween(frame, rubricCue + idx * 4, rubricCue + 12 + idx * 4);
                    return (
                      <span
                        key={criterion}
                        style={{
                          opacity: w,
                          transform: `translateY(${interpolate(w, [0, 1], [10, 0])}px)`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: TOKENS.colors.accentEmerald,
                          backgroundColor: TONE_STYLES.emerald.bg,
                          border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                          padding: "10px 20px",
                          borderRadius: 14,
                        }}
                      >
                        {idx + 1}. {criterion}
                      </span>
                    );
                  })}
                </div>

                {/* Validated stamp on source cue */}
                {frame >= sourceCue ? (
                  <div
                    style={{
                      position: "absolute",
                      right: 26,
                      top: 58,
                      opacity: Math.min(1, stampSpring),
                      transform: `rotate(-7deg) scale(${interpolate(stampSpring, [0, 1], [2.1, 1])})`,
                      border: `4px solid ${TONE_STYLES.emerald.main}`,
                      borderRadius: 12,
                      padding: "8px 18px",
                      backgroundColor: "rgba(19, 27, 46, 0.88)",
                      boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 34,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: TONE_STYLES.emerald.main,
                    }}
                  >
                    VALIDATED
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}

          {/* Handwritten note */}
          <div
            style={{
              position: "absolute",
              left: 1330,
              top: 696,
              width: 390,
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 48,
              fontWeight: 700,
              lineHeight: 1.05,
              color: TONE_STYLES.amber.main,
              transform: `${noteStyle.transform} rotate(-4deg)`,
              opacity: noteStyle.opacity,
            }}
          >
            measure the measurement
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
