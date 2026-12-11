import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { GaugeRing, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const outrightFloat = (p: number): number => p * 34;

const VBar: React.FC<{
  left: number;
  height: number;
  color: string;
  topLabel: string;
  bottomLabel: string;
}> = ({ left, height, color, topLabel, bottomLabel }) => (
  <div style={{ position: "absolute", left, bottom: 210, width: 150, display: "flex", flexDirection: "column", alignItems: "center" }}>
    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, fontWeight: 800, color, marginBottom: 10 }}>{topLabel}</div>
    <div
      style={{
        width: 110,
        height: Math.max(4, height),
        borderRadius: "12px 12px 0 0",
        background: `linear-gradient(180deg, ${color}, ${color}55)`,
        border: `2px solid ${color}`,
        borderBottom: "none",
      }}
    />
    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 10, textAlign: "center", lineHeight: 1.3 }}>
      {bottomLabel}
    </div>
  </div>
);

export const AnatomyChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip4 = clips[0];
  const clip5 = clips[1];
  const clip6 = clips[2];
  const b4 = clipRange(clip4, chapter.startFrame, 0, chapter.durationInFrames);
  const b5 = clipRange(clip5, chapter.startFrame, 0, chapter.durationInFrames);
  const b6 = clipRange(clip6, chapter.startFrame, 0, chapter.durationInFrames);

  const catalogedCue = cueFrame(clip4, "cataloged", 382, chapter.startFrame);
  const stickinessCue = cueFrame(clip4, "stickiness", 508, chapter.startFrame);
  const jumpedCue = cueFrame(clip4, "jumped", 620, chapter.startFrame);
  const plowingCue = cueFrame(clip4, "plowing", 883, chapter.startFrame);

  const delayCue = cueFrame(clip5, "delay", 100, chapter.startFrame);
  const medianCue = cueFrame(clip5, "median", 328, chapter.startFrame);
  const surfaceCue = cueFrame(clip5, "surface", 444, chapter.startFrame);
  const crackedCue = cueFrame(clip5, "cracked", 818, chapter.startFrame);

  const contradictingCue = cueFrame(clip6, "contradicting", 204, chapter.startFrame);
  const actedCue = cueFrame(clip6, "acted", 475, chapter.startFrame);
  const biasCue = cueFrame(clip6, "bias", 665, chapter.startFrame);
  const outweighCue = cueFrame(clip6, "outweigh", 837, chapter.startFrame);

  const w4 = sceneWindow(frame, b4.start, b4.end);
  const w5 = sceneWindow(frame, b5.start, b5.end);
  const w6 = sceneWindow(frame, b6.start, b6.end, { keepAtEnd: true });

  const chipsP = springAt(frame, fps, catalogedCue);
  const stickP = springAt(frame, fps, stickinessCue);
  const jumpedP = progressBetween(frame, jumpedCue, jumpedCue + 40);
  const sweRoseP = progressBetween(frame, stickinessCue + 6, stickinessCue + 46);
  const meterP = progressBetween(frame, plowingCue, plowingCue + 60);
  const badgeX = interpolate(stickP, [0, 1], [0, -380]);
  const badgeY = interpolate(stickP, [0, 1], [0, -120]);
  const badgeScale = interpolate(stickP, [0, 1], [1, 0.82]);

  const delayP = progressBetween(frame, delayCue, delayCue + 50);
  const medianP = springAt(frame, fps, medianCue);
  const surfaceP = progressBetween(frame, surfaceCue, surfaceCue + 70);
  const crackedP = springAt(frame, fps, crackedCue);

  const ringP = progressBetween(frame, b6.start + 6, b6.start + 70);
  const actedP = springAt(frame, fps, actedCue);
  const biasP = springAt(frame, fps, biasCue);
  const outweighP = progressBetween(frame, outweighCue, outweighCue + 40);
  const tilt = interpolate(outweighP, [0, 1], [0, 7]);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="rose">
      <Sfx name="pop-in" from={catalogedCue} volume={0.32} />
      <Sfx name="slide" from={stickinessCue} volume={0.28} />
      <Sfx name="scale-up" from={jumpedCue} volume={0.34} />
      <Sfx name="thud-low" from={plowingCue} volume={0.34} />
      <Sfx name="click-subtle" from={delayCue} volume={0.3} />
      <Sfx name="ping-radar" from={medianCue} volume={0.32} />
      <Sfx name="riser-short" from={surfaceCue} durationInFrames={70} volume={0.2} />
      <Sfx name="thud-low" from={crackedCue} volume={0.34} />
      <Sfx name="data-blip" from={contradictingCue} volume={0.3} />
      <Sfx name="scale-down" from={actedCue} volume={0.32} />
      <Sfx name="slide" from={biasCue} volume={0.28} />
      <Sfx name="power-down" from={outweighCue} durationInFrames={50} volume={0.3} />

      {/* ---- P4: Traverse stickiness ---- */}
      <SceneBeat window={w4}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div
            style={{
              position: "absolute",
              left: 430,
              top: 150,
              width: 900,
              transform: `translate(${badgeX}px, ${badgeY}px) scale(${badgeScale})`,
              transformOrigin: "center top",
            }}
          >
            <div
              style={{
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${CYAN}`,
                borderRadius: 22,
                padding: "26px 34px",
                textAlign: "center",
                boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}`,
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                Traverse · 2,518 trajectories
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                arXiv:2609.17930 · 20–200 steps per run
              </div>
              <div style={{ position: "relative", height: 34, marginTop: 18, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.05)" }}>
                <div
                  style={{
                    position: "absolute",
                    top: 13,
                    left: 14,
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    backgroundColor: CYAN,
                    transform: `translateX(${((frame * 3) % 760)}px)`,
                    opacity: 0.9,
                  }}
                />
                <div style={{ position: "absolute", right: 14, top: 7, fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
                  20–200 steps →
                </div>
              </div>
            </div>
            {chipsP > 0.01 ? (
              <div style={{ display: "flex", gap: 14, justifyContent: "center", marginTop: 22, opacity: chipsP }}>
                {["SWE · CODING", "COMPUTER USE", "SCIENCE", "6,967 MISTAKES"].map((c) => (
                  <Pill key={c} tone="cyan" size="md">
                    {c}
                  </Pill>
                ))}
              </div>
            ) : null}
          </div>

          {stickP > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: stickP }}>
              <div style={{ position: "absolute", left: 250, top: 330, fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                SWE tasks
              </div>
              <div style={{ position: "absolute", left: 880, top: 330, fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                Computer use
              </div>
              <VBar left={250} height={28} color={EMERALD} topLabel="3.0%" bottomLabel="after a clean step" />
              <VBar left={430} height={Math.max(4, 330 * sweRoseP)} color={ROSE} topLabel="40.4%" bottomLabel="after one mistake" />
              <div style={{ position: "absolute", left: 600, bottom: 470, fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 900, color: ROSE, opacity: sweRoseP * (0.6 + 0.4 * Math.abs(Math.sin(frame / 13))) }}>
                13.5×
              </div>
              <VBar left={900} height={44} color={EMERALD} topLabel="5.3%" bottomLabel="after a clean move" />
              <VBar left={1090} height={Math.max(4, 480 * jumpedP)} color={ROSE} topLabel="58.1%" bottomLabel="right after a failure" />
              <div style={{ position: "absolute", left: 1270, bottom: 510, fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 900, color: ROSE, opacity: jumpedP * (0.6 + 0.4 * Math.abs(Math.sin(frame / 13))) }}>
                11×
              </div>
              <div style={{ position: "absolute", left: 200, right: 200, bottom: 252, height: 2, backgroundColor: TOKENS.colors.borderStrong }} />
            </div>
          ) : null}

          {meterP > 0.01 ? (
            <div style={{ position: "absolute", left: 220, right: 220, bottom: 36 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 22, marginBottom: 10 }}>
                <span style={{ color: TOKENS.colors.textSecondary }}>continue or declare done without fixing</span>
                <span style={{ color: ROSE, fontWeight: 800 }}>72.6%</span>
              </div>
              <div style={{ height: 30, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                <div style={{ width: `${72.6 * meterP}%`, height: "100%", backgroundColor: ROSE, borderRadius: 999 }} />
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P5: fault-to-symptom timeline ---- */}
      <SceneBeat window={w5}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 80, top: 70, fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 700, letterSpacing: "0.06em", color: TOKENS.colors.textSecondary }}>
            100-STEP TRAJECTORY · arXiv:2611.13254 · n = 95 FAILED RUNS
          </div>
          <svg width={1760} height={560} viewBox="0 0 1760 560" style={{ position: "absolute", top: 150 }}>
            {/* latency span */}
            {surfaceP > 0.01 ? (
              <rect x={120 + 1580 * 0.18} y={238} width={1580 * (0.85 - 0.18) * surfaceP} height={34} rx={8} fill={ROSE} opacity={0.32} />
            ) : null}
            {/* bracket */}
            {delayP > 0.01 ? (
              <g stroke={CYAN} strokeWidth={3} opacity={delayP}>
                <line x1={120} y1={180} x2={120 + 1580 * delayP} y2={180} />
                <line x1={120} y1={168} x2={120} y2={192} />
                <line x1={120 + 1580 * 0.85} y1={168} x2={120 + 1580 * 0.85} y2={192} opacity={delayP > 0.85 ? 1 : 0} />
              </g>
            ) : null}
            {/* main track */}
            <line x1={120} y1={255} x2={1700} y2={255} stroke={EMERALD} strokeWidth={7} strokeLinecap="round" />
            {Array.from({ length: 21 }, (_, i) => 120 + i * 79).map((x) => (
              <line key={x} x1={x} y1={240} x2={x} y2={270} stroke={EMERALD} strokeWidth={3} opacity={0.4} />
            ))}
            <text x={120} y={310} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={19}>0%</text>
            <text x={1700} y={310} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={19}>100%</text>
            {/* origin fault pin */}
            {medianP > 0.01 ? (
              <g opacity={medianP}>
                <line x1={120 + 1580 * 0.18} y1={255} x2={120 + 1580 * 0.18} y2={340} stroke={AMBER} strokeWidth={4} />
                <polygon points={`${120 + 1580 * 0.18 - 13},340 ${120 + 1580 * 0.18 + 13},340 ${120 + 1580 * 0.18},366`} fill={AMBER} />
                <text x={120 + 1580 * 0.18 - 24} y={344} textAnchor="end" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={23} fontWeight={800}>
                  ORIGIN FAULT · 18% (MEDIAN)
                </text>
              </g>
            ) : null}
            {/* agent dot travelling the latency gap */}
            {frame >= surfaceCue && frame < crackedCue ? (
              <circle
                cx={120 + 1580 * (0.18 + 0.67 * progressBetween(frame, surfaceCue, crackedCue))}
                cy={255}
                r={13}
                fill={ROSE}
                stroke={TOKENS.colors.textPrimary}
                strokeWidth={3}
              />
            ) : null}
            {/* crash pin */}
            {surfaceP > 0.5 ? (
              <g opacity={surfaceP}>
                <line x1={120 + 1580 * 0.85} y1={255} x2={120 + 1580 * 0.85} y2={150} stroke={ROSE} strokeWidth={4} />
                <text x={120 + 1580 * 0.85} y={132} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={23} fontWeight={800}>
                  VISIBLE CRASH · +67% LATER
                </text>
                <text x={120 + 1580 * 0.85} y={104} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={19}>
                  ≈85% of the run
                </text>
              </g>
            ) : null}
          </svg>

          {/* connector from origin pin down to the cracked stack */}
          <svg width={1760} height={880} viewBox="0 0 1760 880" style={{ position: "absolute", inset: 0 }}>
            {crackedP > 0.01 ? (
              <line
                x1={120 + 1580 * 0.18}
                y1={516}
                x2={470}
                y2={780}
                stroke={AMBER}
                strokeWidth={3}
                strokeDasharray="9 8"
                opacity={crackedP * 0.8}
              />
            ) : null}
          </svg>

          {/* cracked foundation + stacked blocks */}
          <div style={{ position: "absolute", left: 300, bottom: 24, width: 340 }}>
            <div style={{ display: "flex", flexDirection: "column-reverse", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 300,
                  height: 84,
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `2.5px solid ${AMBER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 20,
                  fontWeight: 800,
                  color: AMBER,
                }}
              >
                cracked foundation
              </div>
              {(crackedP > 0.01) &&
                (["plausible code", "migration", "workarounds"] as const).map((label, i) => {
                  const p = fadeIn(frame, stagger(crackedCue, i, 6), 10);
                  return (
                    <div
                      key={label}
                      style={{
                        width: 300 - i * 34,
                        height: 64,
                        borderRadius: 12,
                        backgroundColor: TOKENS.colors.surfaceElevated,
                        border: `2px solid ${TOKENS.colors.borderStrong}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 22,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [26, 0])}px) rotate(${(i - 1) * 1.6}deg)`,
                      }}
                    >
                      {label}
                    </div>
                  );
                })}
            </div>
            {crackedP > 0.4 ? (
              <div style={{ textAlign: "center", marginTop: 12, fontFamily: TOKENS.fonts.mono, fontSize: 19, color: ROSE, fontWeight: 700 }}>
                built on a fault from dozens of calls earlier
              </div>
            ) : null}
          </div>
          <div style={{ position: "absolute", right: 140, bottom: 150, fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textSecondary, maxWidth: 520, lineHeight: 1.4 }}>
            cause at 18% · symptom at 85% — <span style={{ color: ROSE }}>debug the gap, not the crash</span>
          </div>
        </div>
      </SceneBeat>

      {/* ---- P6: ignored evidence (thesis) ---- */}
      <SceneBeat window={w6}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 60, top: 30 }}>
            <SectionTitle title="Ignored Evidence & Confirmation Bias" tone="amber" align="left" style={{ marginBottom: 0 }} />
          </div>
          <div
            style={{
              position: "absolute",
              left: 120,
              top: 190,
              transform: `translateX(${interpolate(actedP, [0, 1], [220, 0])}px)`,
              display: "flex",
              alignItems: "center",
              gap: 44,
            }}
          >
            <GaugeRing percent={72} progress={ringP} tone="amber" size={300} label="68 / 95 runs · contradicting evidence in logs" />
            {frame >= contradictingCue ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {["FAILING TRACE", "0 ROWS RETURNED", "SCHEMA MISMATCH"].map((c, i) => {
                  const p = springAt(frame, fps, stagger(contradictingCue, i, 10));
                  return (
                    <Pill key={c} tone="rose" size="lg" style={{ opacity: p, transform: `translateX(${interpolate(p, [0, 1], [30, 0])}px)` }}>
                      ✕ {c}
                    </Pill>
                  );
                })}
              </div>
            ) : null}
          </div>
          {actedP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 640,
                top: 500,
                opacity: actedP,
                transform: `scale(${interpolate(actedP, [0, 1], [0.7, 1])})`,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `2px solid ${ROSE}`,
                borderRadius: 18,
                padding: "16px 24px",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 23,
                fontWeight: 800,
                color: ROSE,
              }}
            >
              only ~10% acted on · 7 / 68 runs
            </div>
          ) : null}

          {biasP > 0.01 ? (
            <div style={{ position: "absolute", right: 110, top: 200, width: 700, opacity: biasP }}>
              <div style={{ textAlign: "center", fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, letterSpacing: "0.06em", color: TOKENS.colors.textSecondary, marginBottom: 26 }}>
                CONFIRMATION BIAS
              </div>
              <div style={{ position: "relative", height: 300 }}>
                <div style={{ position: "absolute", left: 330, top: 0, width: 8, height: 240, backgroundColor: TOKENS.colors.borderStrong, borderRadius: 4 }} />
                <div
                  style={{
                    position: "absolute",
                    left: 40,
                    right: 40,
                    top: 8,
                    height: 8,
                    borderRadius: 4,
                    backgroundColor: TOKENS.colors.borderStrong,
                    transform: `rotate(${tilt}deg)`,
                    transformOrigin: "center",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 10,
                    top: 60 + outweighP * 46,
                    width: 270,
                    height: 118,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `2.5px solid ${AMBER}`,
                    padding: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 24,
                    fontWeight: 800,
                    color: AMBER,
                  }}
                >
                  Prior reasoning hypothesis
                </div>
                <div
                  style={{
                    position: "absolute",
                    right: 10,
                    top: 60 - outrightFloat(outweighP),
                    width: 270,
                    height: 118,
                    borderRadius: 16,
                    backgroundColor: frame >= outweighCue ? "rgba(255,255,255,0.04)" : TONE_STYLES.rose.bg,
                    border: `2.5px solid ${frame >= outweighCue ? TOKENS.colors.textMuted : ROSE}`,
                    padding: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 24,
                    fontWeight: 800,
                    color: frame >= outweighCue ? TOKENS.colors.textMuted : ROSE,
                  }}
                >
                  Raw tool error output
                </div>
              </div>
              <div style={{ textAlign: "center", fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: frame >= outweighCue ? TOKENS.colors.textMuted : TOKENS.colors.textSecondary }}>
                {frame >= outweighCue ? "treated as background noise" : "earlier thoughts outweigh raw output"}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
