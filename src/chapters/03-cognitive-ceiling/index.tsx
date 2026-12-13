import React from "react";
import { Bot, CircleAlert, Clock, ShieldAlert, TriangleAlert, User } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { CodePanel } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { AnimatedNumber, MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const buildCheckoutCode = (showIllusion: boolean, showNullBug: boolean): CodeLine[] => [
  { text: "export function charge(user, cart) {", tone: "emerald" },
  { text: "  const total = cart.items", tone: "neutral" },
  {
    text: "    .reduce((sum, item) => sum + item.price, 0)",
    tone: showIllusion ? "rose" : "neutral",
    highlight: showIllusion,
  },
  {
    text: "  if (user.isGuest) {",
    tone: showNullBug ? "rose" : "neutral",
    highlight: showNullBug,
  },
  { text: "    return checkout(total)", tone: "neutral" },
  { text: "  }", tone: "neutral" },
  { text: "  return pay(user, total)", tone: "neutral" },
  { text: "}", tone: "emerald" },
];

const CurveChart: React.FC<{
  frame: number;
  fps: number;
  smartBearCue: number;
  ceilingCue: number;
  skimmingCue: number;
  assistedCue: number;
  brainsCue: number;
}> = ({ frame, fps, smartBearCue, ceilingCue, skimmingCue, assistedCue, brainsCue }) => {
  // Exact plot coordinates: x 110..1450 maps 0..800 LOC; y 540..70 maps 0..100%
  const xForLoc = (loc: number) => 110 + (loc / 800) * 1340;
  const yForPct = (pct: number) => 540 - (pct / 100) * 470;

  // Piecewise Bezier with exact anchor at (408 LOC, 79%) so marker dot sits sub-pixel flush on curve
  const curveD = [
    `M ${xForLoc(0)} ${yForPct(52)}`,
    `C ${xForLoc(110)} ${yForPct(72)}, ${xForLoc(190)} ${yForPct(88)}, ${xForLoc(300)} ${yForPct(90)}`,
    `C ${xForLoc(345)} ${yForPct(90)}, ${xForLoc(380)} ${yForPct(86)}, ${xForLoc(408)} ${yForPct(79)}`,
    `C ${xForLoc(455)} ${yForPct(68)}, ${xForLoc(540)} ${yForPct(40)}, ${xForLoc(800)} ${yForPct(22)}`,
  ].join(" ");

  const areaD = `${curveD} L ${xForLoc(800)} ${yForPct(0)} L ${xForLoc(0)} ${yForPct(0)} Z`;

  const drawP = progressBetween(frame, ceilingCue, skimmingCue);
  const skimP = fadeIn(frame, skimmingCue, 22);
  const assistP = springAt(frame, fps, assistedCue);
  const studyP = fadeIn(frame, smartBearCue, 18);
  const pillPulse =
    frame >= brainsCue
      ? 1 + Math.sin((frame - brainsCue) * 0.2) * 0.045 * Math.exp(-(frame - brainsCue) / 80)
      : 1;

  const peakX = xForLoc(300);
  const peakY = yForPct(90);
  const markerX = xForLoc(408);
  const markerY = yForPct(79);
  const clipWidth = interpolate(drawP, [0, 1], [0, 1340]);

  return (
    <svg
      width={1560}
      height={650}
      viewBox="0 0 1560 650"
      style={{ overflow: "visible", display: "block", margin: "0 auto" }}
    >
      <defs>
        <linearGradient id="ciscoAreaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(56, 189, 248, 0.14)" />
          <stop offset="46%" stopColor="rgba(52, 211, 153, 0.22)" />
          <stop offset="62%" stopColor="rgba(245, 158, 11, 0.18)" />
          <stop offset="100%" stopColor="rgba(251, 113, 133, 0.2)" />
        </linearGradient>
        <linearGradient id="ciscoStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={TOKENS.colors.accent} />
          <stop offset="44%" stopColor={TOKENS.colors.accentEmerald} />
          <stop offset="56%" stopColor={TOKENS.colors.accentWarm} />
          <stop offset="100%" stopColor={TOKENS.colors.accentRose} />
        </linearGradient>
        <clipPath id="ciscoDrawClip">
          <rect x={110} y={50} width={clipWidth} height={500} />
        </clipPath>
      </defs>

      {/* Optimal 200-400 LOC emerald zone */}
      <rect
        x={xForLoc(200)}
        y={70}
        width={xForLoc(400) - xForLoc(200)}
        height={470}
        fill="rgba(52, 211, 153, 0.12)"
        stroke="rgba(52, 211, 153, 0.25)"
        strokeWidth={1.5}
      />

      {/* Skimming / rubber-stamp rose zone (>400 LOC) */}
      {skimP > 0.01 ? (
        <rect
          x={xForLoc(400)}
          y={70}
          width={xForLoc(800) - xForLoc(400)}
          height={470}
          fill="rgba(251, 113, 133, 0.1)"
          opacity={skimP}
        />
      ) : null}

      {/* Horizontal & vertical subtle gridlines */}
      {[0, 25, 50, 75, 100].map((p) => (
        <line
          key={p}
          x1={110}
          x2={1450}
          y1={yForPct(p)}
          y2={yForPct(p)}
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={1}
        />
      ))}
      {[200, 400, 600, 800].map((loc) => (
        <line
          key={loc}
          x1={xForLoc(loc)}
          x2={xForLoc(loc)}
          y1={70}
          y2={540}
          stroke="rgba(255,255,255,0.06)"
          strokeWidth={1}
          strokeDasharray="4 6"
        />
      ))}

      {/* Main axes */}
      <line x1={110} x2={1450} y1={540} y2={540} stroke="rgba(255,255,255,0.32)" strokeWidth={2} />
      <line x1={110} x2={110} y1={70} y2={540} stroke="rgba(255,255,255,0.32)" strokeWidth={2} />

      {/* X ticks */}
      {[0, 200, 400, 600, 800].map((loc) => (
        <text
          key={loc}
          x={xForLoc(loc)}
          y={576}
          textAnchor="middle"
          fill={TOKENS.colors.textSecondary}
          fontFamily={TOKENS.fonts.mono}
          fontSize={20}
          fontWeight={700}
        >
          {loc}
        </text>
      ))}

      {/* Y ticks */}
      {[0, 25, 50, 75, 100].map((p) => (
        <text
          key={p}
          x={92}
          y={yForPct(p) + 6}
          textAnchor="end"
          fill={TOKENS.colors.textSecondary}
          fontFamily={TOKENS.fonts.mono}
          fontSize={18}
          fontWeight={600}
        >
          {p}%
        </text>
      ))}

      {/* Axis labels */}
      <text
        x={780}
        y={620}
        textAnchor="middle"
        fill={TOKENS.colors.textSecondary}
        fontFamily={TOKENS.fonts.mono}
        fontSize={20}
        fontWeight={700}
        letterSpacing={2}
      >
        LINES OF CODE REVIEWED IN ONE SITTING
      </text>
      <text
        x={28}
        y={305}
        textAnchor="middle"
        fill={TOKENS.colors.textSecondary}
        fontFamily={TOKENS.fonts.mono}
        fontSize={18}
        fontWeight={700}
        letterSpacing={1.8}
        transform="rotate(-90 28 305)"
      >
        DEFECT DETECTION
      </text>

      {/* Optimal band header */}
      <text
        x={xForLoc(300)}
        y={46}
        textAnchor="middle"
        fill={TOKENS.colors.accentEmerald}
        fontFamily={TOKENS.fonts.mono}
        fontSize={21}
        fontWeight={800}
      >
        200–400 LOC · 70–90% BUGS CAUGHT
      </text>

      {/* Subtle pre-curve scan indicator before ceilingCue */}
      {frame < ceilingCue ? (
        <g opacity={0.75}>
          <line
            x1={xForLoc(200 + ((frame % 120) / 120) * 200)}
            x2={xForLoc(200 + ((frame % 120) / 120) * 200)}
            y1={70}
            y2={540}
            stroke={TOKENS.colors.accentEmerald}
            strokeWidth={2.5}
            strokeDasharray="6 6"
          />
          {studyP > 0.01 ? (
            <g opacity={studyP}>
              <rect
                x={xForLoc(520)}
                y={220}
                width={420}
                height={76}
                rx={16}
                fill={TOKENS.colors.surface}
                stroke={TONE_STYLES.cyan.border}
                strokeWidth={1.8}
              />
              <text
                x={xForLoc(520) + 210}
                y={252}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={19}
                fontWeight={800}
              >
                SMARTBEAR / CISCO STUDY
              </text>
              <text
                x={xForLoc(520) + 210}
                y={280}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.sans}
                fontSize={18}
                fontWeight={600}
              >
                2,500 code reviews · 3.2M LOC measured
              </text>
            </g>
          ) : null}
        </g>
      ) : null}

      {/* Soft gradient area under curve */}
      {drawP > 0.01 ? <path d={areaD} fill="url(#ciscoAreaGrad)" clipPath="url(#ciscoDrawClip)" /> : null}

      {/* Main defect-detection curve */}
      {drawP > 0.01 ? (
        <path
          d={curveD}
          fill="none"
          stroke="url(#ciscoStrokeGrad)"
          strokeWidth={5.5}
          strokeLinecap="round"
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - drawP}
        />
      ) : null}

      {/* Peak dot at 300 LOC */}
      {drawP > 0.36 ? (
        <g>
          <circle cx={peakX} cy={peakY} r={18} fill={TONE_STYLES.emerald.glow} />
          <circle cx={peakX} cy={peakY} r={9} fill={TOKENS.colors.accentEmerald} stroke="#fff" strokeWidth={3} />
          <text
            x={peakX}
            y={peakY - 20}
            textAnchor="middle"
            fill={TOKENS.colors.accentEmerald}
            fontFamily={TOKENS.fonts.mono}
            fontSize={18}
            fontWeight={800}
          >
            PEAK (~90%)
          </text>
        </g>
      ) : null}

      {/* Skimming Zone Label (positioned cleanly in top-right open area, zero overlap) */}
      {skimP > 0.01 ? (
        <g opacity={skimP}>
          <text
            x={xForLoc(610)}
            y={46}
            textAnchor="middle"
            fill={TOKENS.colors.accentRose}
            fontFamily={TOKENS.fonts.mono}
            fontSize={20}
            fontWeight={800}
          >
            &gt;500 LOC/HR → SKIMMING · RUBBER-STAMP ZONE
          </text>
        </g>
      ) : null}

      {/* 408 LOC AI-Assisted P75 Marker + Clean Leader Callout (zero curve collision) */}
      {assistP > 0.01 ? (
        <g opacity={assistP}>
          <line
            x1={markerX}
            x2={markerX}
            y1={70}
            y2={540}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={4}
            strokeDasharray="10 7"
          />
          <circle cx={markerX} cy={markerY} r={22} fill={TONE_STYLES.amber.glow} />
          <circle cx={markerX} cy={markerY} r={10} fill={TOKENS.colors.accentWarm} stroke="#fff" strokeWidth={3} />

          {/* Clean horizontal leader line from curve point into open right-side callout box */}
          <line
            x1={markerX + 12}
            x2={920}
            y1={markerY}
            y2={markerY}
            stroke={TOKENS.colors.accentWarm}
            strokeWidth={2.5}
          />
          <g transform={`translate(920, 114) scale(${pillPulse})`} style={{ transformOrigin: "250px 55px" }}>
            <rect
              x={0}
              y={0}
              width={510}
              height={110}
              rx={18}
              fill={TOKENS.colors.surface}
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={2.5}
            />
            <text
              x={24}
              y={42}
              fill={TOKENS.colors.accentWarm}
              fontFamily={TOKENS.fonts.mono}
              fontSize={22}
              fontWeight={800}
            >
              408 LOC · AI-ASSISTED P75 (LinearB)
            </text>
            <text
              x={24}
              y={80}
              fill={TOKENS.colors.textPrimary}
              fontFamily={TOKENS.fonts.sans}
              fontSize={21}
              fontWeight={700}
            >
              Blows past human inspection bandwidth
            </text>
          </g>
        </g>
      ) : null}
    </svg>
  );
};

export const CognitiveCeilingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip4, clip5, clip6] = clips;
  const beat4 = clipRange(clip4, chapter.startFrame, 0, chapter.durationInFrames);
  const beat5 = clipRange(clip5, chapter.startFrame, 0, chapter.durationInFrames);
  const beat6 = clipRange(clip6, chapter.startFrame, 0, chapter.durationInFrames);

  // Beat 4 cues
  const smartBearCue = cueFrame(clip4, "SmartBear", 151, chapter.startFrame);
  const ceilingCue = cueFrame(clip4, "ceiling", 299, chapter.startFrame);
  const skimmingCue = cueFrame(clip4, "skimming", 724, chapter.startFrame);
  const assistedCue = cueFrame(clip4, "assisted", 796, chapter.startFrame);
  const brainsCue = cueFrame(clip4, "brains", 964, chapter.startFrame);

  // Beat 5 cues (each defect bar synced to its exact spoken word!)
  const illusionCue = cueFrame(clip5, "illusion", 190, chapter.startFrame);
  const spotlessCue = cueFrame(clip5, "spotless", 407, chapter.startFrame);
  const auditedCue = cueFrame(clip5, "audited", 574, chapter.startFrame);
  const logicCue = cueFrame(clip5, "Logic", 794, chapter.startFrame);
  const errorCue = cueFrame(clip5, "error", 872, chapter.startFrame);
  const readabilityCue = cueFrame(clip5, "readability", 961, chapter.startFrame);
  const performanceCue = cueFrame(clip5, "performance", 1012, chapter.startFrame);

  // Beat 6 cues
  const mentalCue = cueFrame(clip6, "mental", 310, chapter.startFrame);
  const skimmedCue = cueFrame(clip6, "skimmed", 494, chapter.startFrame);
  const reconstructCue = cueFrame(clip6, "reconstruct", 555, chapter.startFrame);
  const trustCue = cueFrame(clip6, "trust", 668, chapter.startFrame);
  const hesitateCue = cueFrame(clip6, "hesitate", 777, chapter.startFrame);

  const window4 = sceneWindow(frame, beat4.start, beat4.end, {});
  const window5 = sceneWindow(frame, beat5.start, beat5.end, {});
  const window6 = sceneWindow(frame, beat6.start, beat6.end, { keepAtEnd: true });

  // Beat 5 motion
  const codeReveal = progressBetween(frame, beat5.start + 10, illusionCue + 10);
  const showIllusion = frame >= illusionCue;
  const showNullBug = frame >= spotlessCue;
  const illusionP = springAt(frame, fps, illusionCue);
  const nullBugP = springAt(frame, fps, spotlessCue);
  const glide5P = springAt(frame, fps, auditedCue, { damping: 20, stiffness: 120 });
  const auditCardP = springAt(frame, fps, auditedCue + 14);
  const perfP = springAt(frame, fps, performanceCue);

  const defectBars = [
    { label: "Logic & Correctness Bugs", value: "+75%", pct: 54, tone: "rose" as const, cue: logicCue },
    { label: "Error Handling & Concurrency", value: "~2x", pct: 70, tone: "amber" as const, cue: errorCue },
    { label: "Readability Flaws", value: ">3x", pct: 84, tone: "amber" as const, cue: readabilityCue },
    { label: "Performance Inefficiencies", value: "~8x", pct: 100, tone: "rose" as const, cue: performanceCue },
  ];

  // Beat 6 motion
  const skimDropP = springAt(frame, fps, skimmedCue, { damping: 18, stiffness: 110 });
  const reconP = springAt(frame, fps, reconstructCue, { damping: 18, stiffness: 120 });
  const authorMentalPct =
    frame < skimmedCue
      ? 100 * progressBetween(frame, beat6.start + 60, mentalCue + 30)
      : interpolate(skimDropP, [0, 1], [100, 25]);
  const reviewerLoadPct = interpolate(reconP, [0, 1], [25, 100]);
  const swapped = frame >= reconstructCue;
  const trustP = springAt(frame, fps, trustCue);
  const hesitateP = springAt(frame, fps, hesitateCue);
  const packetP = frame >= beat6.start + 90 ? ((frame - beat6.start - 90) % 72) / 72 : 0;
  const clockAngle = frame >= hesitateCue ? (frame - hesitateCue) * 4.5 : 0;

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="rose">
      <Sfx name="marker-draw" from={ceilingCue} volume={0.3} />
      <Sfx name="power-down" from={skimmingCue} durationInFrames={54} volume={0.22} />
      <Sfx name="ping-radar" from={assistedCue} volume={0.3} />
      <Sfx name="thud-low" from={brainsCue} volume={0.3} />
      <Sfx name="glitch-short" from={illusionCue} volume={0.28} />
      <Sfx name="slide" from={auditedCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={logicCue} volume={0.28} />
      <Sfx name="pop-in" from={errorCue} volume={0.24} />
      <Sfx name="pop-in" from={readabilityCue} volume={0.24} />
      <Sfx name="thud-low" from={performanceCue} volume={0.32} />
      <Sfx name="slide" from={reconstructCue} durationInFrames={28} volume={0.24} />
      <Sfx name="pop-in" from={trustCue} volume={0.28} />
      <Sfx name="clock-tick" from={hesitateCue} durationInFrames={60} volume={0.15} />

      {/* BEAT 4: Cisco 200-400 LOC Biological Ceiling */}
      <SceneBeat window={window4}>
        <div style={{ width: "100%", maxWidth: 1620, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              marginBottom: 14,
              padding: "0 110px",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              The 200–400 Line Biological Ceiling
            </span>
            <Pill tone="cyan" size="sm">SmartBear / Cisco · 2,500 Reviews</Pill>
          </div>
          <CurveChart
            frame={frame}
            fps={fps}
            smartBearCue={smartBearCue}
            ceilingCue={ceilingCue}
            skimmingCue={skimmingCue}
            assistedCue={assistedCue}
            brainsCue={brainsCue}
          />
        </div>
      </SceneBeat>

      {/* BEAT 5: Almost-Right Illusion + CodeRabbit 470-PR Breakdown (symmetrical 780 + 60 + 860 = 1700px) */}
      <SceneBeat window={window5}>
        <div style={{ position: "relative", width: 1700, height: 690, margin: "0 auto" }}>
          {/* Left Code Panel (starts centered at left: 460, glides to left: 0) */}
          <div
            style={{
              position: "absolute",
              left: interpolate(glide5P, [0, 1], [460, 0]),
              top: 26,
              width: 780,
            }}
          >
            <div style={slideUpStyle(frame, fps, beat5.start + 8, 18)}>
              <CodePanel
                title="checkout.ts — spotless idiomatic syntax"
                badge={showIllusion ? "ALMOST-RIGHT ILLUSION" : "LOOKS CLEAN ✓"}
                tone={showIllusion ? "rose" : "emerald"}
                lines={buildCheckoutCode(showIllusion, showNullBug)}
                revealProgress={codeReveal}
                fontSize={21}
              />
            </div>

            <div style={{ minHeight: 160, marginTop: 22, display: "flex", flexDirection: "column", gap: 12 }}>
              {illusionP > 0.01 ? (
                <div
                  style={{
                    opacity: illusionP,
                    transform: `translateY(${interpolate(illusionP, [0, 1], [16, 0])}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 20px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  }}
                >
                  <CircleAlert size={24} color={TOKENS.colors.accentRose} />
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      LINE 3 · HIDDEN LOGIC FLAW
                    </div>
                    <div style={{ fontSize: 19, color: TOKENS.colors.textPrimary }}>
                      Ignores item quantity &amp; active promo discount
                    </div>
                  </div>
                </div>
              ) : null}

              {nullBugP > 0.01 ? (
                <div
                  style={{
                    opacity: nullBugP,
                    transform: `translateY(${interpolate(nullBugP, [0, 1], [16, 0])}px)`,
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "14px 20px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  }}
                >
                  <TriangleAlert size={24} color={TOKENS.colors.accentWarm} />
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                      LINE 4 · UNGUARDED NULL ACCESS
                    </div>
                    <div style={{ fontSize: 19, color: TOKENS.colors.textPrimary }}>
                      Crashes silently on expired session (user === null)
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>

          {/* Right CodeRabbit 470-PR Breakdown Card (60px gap at left: 840, width: 860) */}
          {auditCardP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 840,
                top: 26,
                width: 860,
                opacity: auditCardP,
                transform: `translateX(${interpolate(auditCardP, [0, 1], [36, 0])}px)`,
              }}
            >
              <div
                style={{
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${frame >= performanceCue ? TONE_STYLES.rose.main : TONE_STYLES.amber.border}`,
                  borderRadius: 26,
                  padding: "28px 34px",
                  boxShadow:
                    frame >= performanceCue
                      ? `0 0 42px ${TONE_STYLES.rose.glow}`
                      : "0 18px 40px rgba(0,0,0,0.32)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, letterSpacing: "0.06em", color: TOKENS.colors.accentWarm }}>
                    CODERABBIT · 470 OPEN-SOURCE PR AUDIT
                  </span>
                  <Pill tone="amber" size="sm">~1.7x OVERALL</Pill>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "baseline",
                    gap: 16,
                    marginBottom: 26,
                    paddingBottom: 18,
                    borderBottom: `1px solid ${TOKENS.colors.border}`,
                  }}
                >
                  <AnimatedNumber
                    from={0}
                    to={10.83}
                    decimals={2}
                    progress={progressBetween(frame, auditedCue, logicCue)}
                    tone="amber"
                    size={54}
                  />
                  <span style={{ fontSize: 22, color: TOKENS.colors.textSecondary }}>
                    issues/PR in AI-authored diffs vs.{" "}
                    <strong style={{ color: TOKENS.colors.textPrimary }}>6.45</strong> human
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                  {defectBars.map((bar) => {
                    const enterP = springAt(frame, fps, bar.cue);
                    const barP = progressBetween(frame, bar.cue, bar.cue + 32);
                    const t = TONE_STYLES[bar.tone];
                    return (
                      <div key={bar.label} style={{ height: 64 }}>
                        {enterP > 0.01 ? (
                          <div
                            style={{
                              opacity: enterP,
                              transform: `translateY(${interpolate(enterP, [0, 1], [14, 0])}px)`,
                            }}
                          >
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
                              <span style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                                {bar.label}
                              </span>
                              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: t.main }}>
                                {bar.value}
                              </span>
                            </div>
                            <div
                              style={{
                                height: 22,
                                borderRadius: 999,
                                backgroundColor: "rgba(255,255,255,0.07)",
                                border: `1px solid ${TOKENS.colors.border}`,
                                overflow: "hidden",
                              }}
                            >
                              <div
                                style={{
                                  width: `${bar.pct * barP}%`,
                                  height: "100%",
                                  backgroundColor: t.main,
                                  borderRadius: 999,
                                  boxShadow: `0 0 18px ${t.glow}`,
                                }}
                              />
                            </div>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>

                <div style={{ minHeight: 54, marginTop: 22, display: "flex", justifyContent: "center", alignItems: "center" }}>
                  {perfP > 0.01 ? (
                    <div
                      style={{
                        opacity: perfP,
                        transform: `scale(${interpolate(perfP, [0, 1], [0.9, 1])})`,
                        padding: "10px 24px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `1.5px solid ${TONE_STYLES.rose.main}`,
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 24,
                        fontWeight: 800,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      Subtle bugs hiding behind polished syntax
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 6: Accountability Without Authorship */}
      <SceneBeat window={window6}>
        <div
          style={{
            width: 1580,
            margin: "0 auto",
            transform: `translateY(${interpolate(trustP, [0, 1], [44, 0]) + interpolate(hesitateP, [0, 1], [68, 0])}px)`,
          }}
        >
          <div style={slideUpStyle(frame, fps, beat6.start + 6, 16)}>
            <SectionTitle title="Accountability Without Authorship" tone="rose" align="center" style={{ marginBottom: 28 }} />
          </div>

          {/* Explicit-height 3-column transfer diagram (580 + 420 + 580 = 1580) */}
          <div style={{ display: "grid", gridTemplateColumns: "580px 420px 580px", alignItems: "center" }}>
            {/* Left Author Card: smooth mental model collapse from 100% emerald → 25% amber */}
            <div style={slideUpStyle(frame, fps, beat6.start + 14, 18)}>
              <div
                style={{
                  height: 270,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${frame >= skimmedCue ? TONE_STYLES.amber.main : TONE_STYLES.emerald.border}`,
                  borderRadius: 24,
                  padding: "26px 30px",
                  boxShadow: frame >= skimmedCue ? `0 0 32px ${TONE_STYLES.amber.glow}` : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    {frame >= skimmedCue ? (
                      <Bot size={22} color={TOKENS.colors.accentWarm} />
                    ) : (
                      <User size={22} color={TOKENS.colors.accentEmerald} />
                    )}
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: frame >= skimmedCue ? TOKENS.colors.accentWarm : TOKENS.colors.accentEmerald,
                      }}
                    >
                      {frame >= skimmedCue ? "AGENT DUMP → AUTHOR SKIMS" : "HUMAN AUTHOR"}
                    </span>
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    {frame >= skimmedCue ? "Skims agent output" : "Writes from scratch"}
                  </div>
                </div>
                <MeterBar
                  label="Author mental model"
                  percent={authorMentalPct}
                  tone={frame >= skimmedCue ? "amber" : "emerald"}
                  valueLabel={`${Math.round(authorMentalPct)}%`}
                  height={22}
                />
              </div>
            </div>

            {/* Center SVG Transfer Bridge (flush to both 270px cards) */}
            <svg width={420} height={270} viewBox="0 0 420 270" style={{ overflow: "visible", display: "block" }}>
              <line
                x1={8}
                x2={406}
                y1={135}
                y2={135}
                stroke={swapped ? TOKENS.colors.accentRose : TOKENS.colors.accent}
                strokeWidth={swapped ? 7 : 4}
                strokeLinecap="round"
              />
              <polygon
                points="412,135 388,121 388,149"
                fill={swapped ? TOKENS.colors.accentRose : TOKENS.colors.accent}
              />

              {frame >= beat6.start + 90 ? (
                <g>
                  {swapped ? (
                    <g transform={`translate(${interpolate(packetP, [0, 1], [34, 340])}, 135)`}>
                      <rect
                        x={-52}
                        y={-19}
                        width={104}
                        height={38}
                        rx={12}
                        fill={TONE_STYLES.rose.bg}
                        stroke={TOKENS.colors.accentRose}
                        strokeWidth={2.5}
                      />
                      <text
                        x={0}
                        y={6}
                        textAnchor="middle"
                        fill={TOKENS.colors.textPrimary}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={14}
                        fontWeight={800}
                      >
                        +480 LOC
                      </text>
                    </g>
                  ) : (
                    <g>
                      <circle cx={interpolate(packetP, [0, 1], [24, 382])} cy={135} r={24} fill={TONE_STYLES.cyan.glow} />
                      <circle
                        cx={interpolate(packetP, [0, 1], [24, 382])}
                        cy={135}
                        r={10}
                        fill={TOKENS.colors.accent}
                        stroke="#fff"
                        strokeWidth={2}
                      />
                    </g>
                  )}
                </g>
              ) : null}

              <text
                x={210}
                y={196}
                textAnchor="middle"
                fill={swapped ? TOKENS.colors.accentRose : TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
                letterSpacing={0.8}
              >
                {swapped ? "RECONSTRUCT INTENT FROM ZERO" : "SHARED MENTAL MODEL"}
              </text>
            </svg>

            {/* Right Reviewer Card */}
            <div style={slideUpStyle(frame, fps, beat6.start + 22, 18)}>
              <div
                style={{
                  height: 270,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${swapped ? TONE_STYLES.rose.main : TONE_STYLES.cyan.border}`,
                  borderRadius: 24,
                  padding: "26px 30px",
                  boxShadow: swapped ? `0 0 38px ${TONE_STYLES.rose.glow}` : "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <ShieldAlert size={22} color={swapped ? TOKENS.colors.accentRose : TOKENS.colors.accent} />
                    <span
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 19,
                        fontWeight: 800,
                        letterSpacing: "0.06em",
                        color: swapped ? TOKENS.colors.accentRose : TOKENS.colors.accent,
                      }}
                    >
                      REVIEWER BURDEN
                    </span>
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    {swapped ? "Starts from zero" : "Verifies shared tradeoffs"}
                  </div>
                </div>
                <MeterBar
                  label="Cognitive reconstruction load"
                  percent={reviewerLoadPct}
                  tone={swapped ? "rose" : "cyan"}
                  valueLabel={swapped ? "OVERLOAD" : "LOW"}
                  height={22}
                />
              </div>
            </div>
          </div>

          {/* Qodo Lower Peer Trust Pill */}
          <div style={{ minHeight: 68, marginTop: 26, display: "flex", justifyContent: "center", alignItems: "center" }}>
            {trustP > 0.01 ? (
              <div style={{ opacity: trustP, transform: `scale(${interpolate(trustP, [0, 1], [0.9, 1])})` }}>
                <Pill tone="amber" size="lg">Qodo Survey · Lower Peer Trust · Blurred Authorship</Pill>
              </div>
            ) : null}
          </div>

          {/* Untouched 400-line PR Hesitation Bar with Live Ticking Clock */}
          <div style={{ minHeight: 136, marginTop: 14 }}>
            {hesitateP > 0.01 ? (
              <div
                style={{
                  opacity: hesitateP,
                  transform: `translateY(${interpolate(hesitateP, [0, 1], [20, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2px solid ${TONE_STYLES.rose.main}`,
                  borderRadius: 22,
                  padding: "22px 32px",
                  boxShadow: `0 0 32px ${TONE_STYLES.rose.glow}`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <svg width={56} height={56} viewBox="0 0 56 56">
                    <circle cx={28} cy={28} r={24} fill="rgba(19,27,46,0.8)" stroke={TOKENS.colors.accentRose} strokeWidth={3} />
                    <line x1={28} y1={28} x2={28} y2={15} stroke={TOKENS.colors.textPrimary} strokeWidth={3} strokeLinecap="round" />
                    <line
                      x1={28}
                      y1={28}
                      x2={28 + Math.sin((clockAngle * Math.PI) / 180) * 16}
                      y2={28 - Math.cos((clockAngle * Math.PI) / 180) * 16}
                      stroke={TOKENS.colors.accentRose}
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                    <circle cx={28} cy={28} r={3.5} fill={TOKENS.colors.accentRose} />
                  </svg>
                  <div>
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                      Untouched 400-line PR sitting in the queue
                    </div>
                    <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      Fear of missing a silent production outage stretches wait times even further
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, color: TOKENS.colors.accentRose, fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 800 }}>
                  <Clock size={22} />
                  <span>
                    <AnimatedNumber
                      from={3.4}
                      to={17.6}
                      decimals={1}
                      suffix="h WAIT"
                      progress={progressBetween(frame, hesitateCue, hesitateCue + 120)}
                      tone="rose"
                      size={26}
                    />
                  </span>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
