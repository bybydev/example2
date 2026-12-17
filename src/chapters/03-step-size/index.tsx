import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { Arrow2D, ParamDot } from "../../ui/gdViz";
import { Latex } from "../../ui/math";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

// ---------- P4 geometry: shared miniature quadratic bowl (lane SVG 520×380) ----------
const LANE_Y = (x: number): number => 300 - 0.0026 * Math.pow(x - 260, 2);
const LANE_CURVE = Array.from({ length: 49 }, (_, i) => {
  const x = 20 + i * 10;
  return `${i === 0 ? "M" : "L"} ${x} ${LANE_Y(x).toFixed(1)}`;
}).join(" ");

const TINY_DOTS = Array.from({ length: 16 }, (_, i) => {
  const x = 46 + i * 13;
  return { x, y: LANE_Y(x) };
});

const EXPLODE_POINTS: Array<[number, number]> = Array.from({ length: 10 }, (_, i) => {
  const amp = 76 + i * 23;
  const rawX = 260 + (i % 2 === 0 ? amp : -amp);
  const x = Math.max(18, Math.min(502, rawX));
  return [x, LANE_Y(x) - i * 7];
});
const EXPLODE_D = EXPLODE_POINTS.map(
  ([x, y], i) => `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
).join(" ");
const pointOnExplode = (t: number): [number, number] => {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (EXPLODE_POINTS.length - 1);
  const idx = Math.min(EXPLODE_POINTS.length - 2, Math.floor(scaled));
  const local = scaled - idx;
  const a = EXPLODE_POINTS[idx];
  const b = EXPLODE_POINTS[idx + 1];
  return [a[0] + (b[0] - a[0]) * local, a[1] + (b[1] - a[1]) * local];
};

// ---------- P5 geometry: LR range test + LR schedule ----------
const RANGE_MIN_X = 440;
const RANGE_LOSS_Y = (x: number): number =>
  470 - Math.pow((x - RANGE_MIN_X) / 300, 2) * 240;
const RANGE_CURVE = Array.from({ length: 71 }, (_, i) => {
  const x = 100 + i * 10;
  return `${i === 0 ? "M" : "L"} ${x} ${RANGE_LOSS_Y(x).toFixed(1)}`;
}).join(" ");
const RANGE_DANGER = Array.from({ length: 16 }, (_, i) => {
  const x = 650 + i * 10;
  return `${x},${RANGE_LOSS_Y(x).toFixed(1)}`;
}).join(" ");
const RANGE_DANGER_POLY = `650,500 ${RANGE_DANGER} 800,500`;

const SCHED_X0 = 80;
const SCHED_PEAK_X = 270;
const SCHED_X1 = 720;
const SCHED_BASE_Y = 420;
const SCHED_PEAK_Y = 150;
const SCHED_COSINE = Array.from({ length: 51 }, (_, i) => {
  const t = i / 50;
  const x = SCHED_PEAK_X + (SCHED_X1 - SCHED_PEAK_X) * t;
  const y = SCHED_BASE_Y - (SCHED_BASE_Y - SCHED_PEAK_Y) * 0.5 * (1 + Math.cos(Math.PI * t));
  return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
}).join(" ");

export const StepSizeChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipP4 = clips[0];
  const clipP5 = clips[1];
  const beatP4 = clipRange(clipP4, chapter.startFrame, 0, chapter.durationInFrames);
  const beatP5 = clipRange(clipP5, chapter.startFrame, 0, chapter.durationInFrames);

  // P4 cues
  const p4Window = sceneWindow(frame, beatP4.start, beatP4.end, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });
  const cueTiny = cueFrame(clipP4, "tiny", Math.round(beatP4.duration * 0.12), chapter.startFrame);
  const cueExplodes = cueFrame(clipP4, "explodes", Math.round(beatP4.duration * 0.33), chapter.startFrame);
  const cueThreshold = cueFrame(clipP4, "threshold", Math.round(beatP4.duration * 0.39), chapter.startFrame);
  const cueBalances = cueFrame(clipP4, "balances", Math.round(beatP4.duration * 0.77), chapter.startFrame);

  const tinyP = springAt(frame, fps, cueTiny, { damping: 18, stiffness: 125 });
  const explodesP = springAt(frame, fps, cueExplodes, { damping: 17, stiffness: 140 });
  const thresholdP = springAt(frame, fps, cueThreshold, { damping: 16, stiffness: 170 });
  const balancesP = springAt(frame, fps, cueBalances, { damping: 16, stiffness: 150 });

  const tinyProgress = progressBetween(frame, cueTiny + 4, cueTiny + 180);
  const tinyCount = 1 + Math.floor(tinyProgress * (TINY_DOTS.length - 1));
  const tinyActive = TINY_DOTS[tinyCount - 1];

  const explodeProgress = progressBetween(frame, cueExplodes + 4, cueExplodes + 96);
  const [explodeX, explodeY] = pointOnExplode(explodeProgress);

  const balancedProgress = progressBetween(frame, cueBalances + 4, cueBalances + 70);
  const balancedX = 40 + (252 - 40) * balancedProgress;
  const balancedY = LANE_Y(balancedX);

  const centerTranslateX = interpolate(tinyP, [0, 1], [-18, 0]);
  const centerTranslateY = interpolate(tinyP, [0, 1], [8, 0]);
  const centerScale = interpolate(tinyP, [0, 1], [1.42, 1]);

  // P5 cues
  const p5Window = sceneWindow(frame, beatP5.start, beatP5.end, { keepAtEnd: true });
  const cueOptimal = cueFrame(clipP5, "optimal", Math.round(beatP5.duration * 0.06), chapter.startFrame);
  const cueSweeping = cueFrame(clipP5, "sweeping", Math.round(beatP5.duration * 0.43), chapter.startFrame);
  const cueCompromise = cueFrame(clipP5, "compromise", Math.round(beatP5.duration * 0.59), chapter.startFrame);
  const cueCosine = cueFrame(clipP5, "cosine", Math.round(beatP5.duration * 0.66), chapter.startFrame);
  const cueWarmup = cueFrame(clipP5, "warmup", Math.round(beatP5.duration * 0.74), chapter.startFrame);

  const optimalP = springAt(frame, fps, cueOptimal, { damping: 16, stiffness: 170 });
  const sweepingP = springAt(frame, fps, cueSweeping, { damping: 18, stiffness: 130 });
  const compromiseP = springAt(frame, fps, cueCompromise, { damping: 17, stiffness: 170 });
  const cosineP = springAt(frame, fps, cueCosine, { damping: 18, stiffness: 120 });
  const warmupP = springAt(frame, fps, cueWarmup, { damping: 17, stiffness: 150 });

  const optimalMarker = progressBetween(frame, cueOptimal + 4, cueOptimal + 26);
  const sweepProgress = progressBetween(frame, cueSweeping + 6, cueSweeping + 96);
  const probeX = interpolate(sweepProgress, [0, 1], [120, 790]);
  const probeY = RANGE_LOSS_Y(probeX);
  const cosineDraw = progressBetween(frame, cueCosine + 6, cueCosine + 60);
  const warmupDraw = progressBetween(frame, cueWarmup + 4, cueWarmup + 44);
  const chartLeft = interpolate(cosineP, [0, 1], [430, 24]);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="cyan">
      {/* P4 SFX */}
      <Sfx name="slide" from={cueTiny} volume={0.22} durationInFrames={30} />
      <Sfx name="error-buzz" from={cueExplodes} volume={0.2} durationInFrames={24} />
      <Sfx name="magnetic-snap" from={cueThreshold} volume={0.24} />
      <Sfx name="chime-positive" from={cueBalances} volume={0.24} durationInFrames={36} />

      {/* P5 SFX */}
      <Sfx name="data-blip" from={cueOptimal} volume={0.24} />
      <Sfx name="tick-digital" from={cueSweeping} volume={0.18} durationInFrames={24} />
      <Sfx name="click-subtle" from={cueCompromise} volume={0.2} durationInFrames={20} />
      <Sfx name="slide" from={cueCosine} volume={0.2} durationInFrames={30} />
      <Sfx name="swish" from={cueWarmup} volume={0.22} />
      <Sfx name="chime-positive" from={cueWarmup + 34} volume={0.16} durationInFrames={30} />

      {/* ================= PARAGRAPH 4: Too small, too large, stability cliff ================= */}
      <SceneBeat window={p4Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Stability rail (mounts on "threshold") */}
          {thresholdP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 250,
                top: 44,
                width: 1260,
                height: 178,
                opacity: thresholdP,
                transform: `translateY(${interpolate(thresholdP, [0, 1], [-26, 0])}px)`,
              }}
            >
              <svg viewBox="0 0 1260 178" style={{ width: "100%", height: "100%", overflow: "visible" }}>
                <text x="20" y="26" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={800} letterSpacing="0.12em">
                  STABILITY RAIL · QUADRATIC BOWL
                </text>
                <text x="40" y="58" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize="24" fontWeight={800}>
                  stable iff ηλmax &lt; 2
                </text>
                <text x="1220" y="58" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="19" fontWeight={700} textAnchor="end">
                  above the edge: error grows every step
                </text>

                {/* Safe (0..2) and unstable (>2) bands mapped 0..3 across x = 70..1190 */}
                <rect x="70" y="98" width="746" height="30" rx="15" fill="rgba(52, 211, 153, 0.16)" stroke="rgba(52, 211, 153, 0.45)" strokeWidth="1.5" />
                <rect x="816" y="98" width="374" height="30" rx="15" fill="rgba(251, 113, 133, 0.16)" stroke="rgba(251, 113, 133, 0.45)" strokeWidth="1.5" />

                {/* Gate at edge = 2 */}
                <line x1="816" y1="76" x2="816" y2="150" stroke={TOKENS.colors.accentEmerald} strokeWidth="4" strokeLinecap="round" />
                <circle cx="816" cy="113" r="13" fill={TOKENS.colors.accentEmerald} stroke="#0F172A" strokeWidth="3" />
                <text x="816" y="156" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800} textAnchor="middle">
                  edge = 2
                </text>

                {/* Tick values 0,1,2,3 */}
                {[0, 1, 2, 3].map((tick) => {
                  const tx = 70 + (tick / 3) * 1120;
                  return (
                    <g key={tick}>
                      <line x1={tx} y1="128" x2={tx} y2="140" stroke="rgba(168, 184, 206, 0.75)" strokeWidth="2" />
                      <text x={tx} y="162" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700} textAnchor="middle">
                        {tick}
                      </text>
                    </g>
                  );
                })}
                <text x="1220" y="162" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700} textAnchor="end">
                  ηλmax
                </text>
                <text x="96" y="162" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700}>
                  converges
                </text>
              </svg>
            </div>
          ) : null}

          {/* CENTER lane (visible from frame 0; opens large then settles into its lane) */}
          <div
            style={{
              position: "absolute",
              left: 600,
              top: 242,
              width: 560,
              height: 500,
              transform: `translate(${centerTranslateX}px, ${centerTranslateY}px) scale(${centerScale})`,
              transformOrigin: "center 190px",
            }}
          >
            <svg viewBox="0 0 520 380" style={{ width: 560, height: 409, overflow: "visible", display: "block" }}>
              {/* Bowl curve */}
              <path d={LANE_CURVE} fill="none" stroke={TOKENS.colors.accent} strokeWidth="5" strokeLinecap="round" />
              {/* Floor baseline + step-size axis strip */}
              <line x1="26" y1="300" x2="494" y2="300" stroke="rgba(168, 184, 206, 0.22)" strokeWidth="1.5" strokeDasharray="5 7" />
              <line x1="40" y1="352" x2="480" y2="352" stroke="rgba(168, 184, 206, 0.35)" strokeWidth="2" />
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
                const tx = 40 + (i / 8) * 440;
                return (
                  <line key={i} x1={tx} y1="344" x2={tx} y2="360" stroke="rgba(168, 184, 206, 0.45)" strokeWidth={i % 4 === 0 ? 2.4 : 1.5} />
                );
              })}
              <text x="260" y="376" textAnchor="middle" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize="15" fontWeight={700}>
                step-size scale · ηλmax
              </text>

              {/* Balanced descent path revealed on "balances" */}
              {balancesP > 0.01 ? (
                <g>
                  <path
                    d={LANE_CURVE}
                    fill="none"
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth="6"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - balancedProgress}
                    opacity={0.9}
                  />
                  {[60, 110, 160, 210].map((px, idx) => (
                    <circle
                      key={px}
                      cx={px}
                      cy={LANE_Y(px)}
                      r="4.5"
                      fill={TOKENS.colors.accentEmerald}
                      stroke="#0F172A"
                      strokeWidth="2"
                      opacity={balancedProgress >= idx / 4 ? 1 : 0}
                    />
                  ))}
                  <ParamDot
                    cx={balancedX}
                    cy={balancedY}
                    r={9}
                    color={TOKENS.colors.accentEmerald}
                    glow="rgba(52, 211, 153, 0.28)"
                    opacity={balancesP}
                  />
                  <g opacity={balancesP}>
                    <rect x="278" y="34" width="184" height="42" rx="21" fill="rgba(52, 211, 153, 0.14)" stroke={TOKENS.colors.accentEmerald} strokeWidth="1.8" />
                    <text x="370" y="62" textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800}>
                      just right
                    </text>
                  </g>
                </g>
              ) : null}

              {/* Initial particle at the left rim (frame 0 alive) */}
              {balancesP <= 0.01 ? (
                <g>
                  <ParamDot cx={40} cy={LANE_Y(40)} r={9.5} color={TOKENS.colors.textPrimary} glow="rgba(56, 189, 248, 0.26)" />
                  <text x="54" y={LANE_Y(40) - 18} fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700}>
                    start
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* Optimal step formula (mounts on "balances") */}
          {balancesP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 620,
                top: 758,
                width: 520,
                height: 96,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  ...slideUpStyle(frame, fps, cueBalances + 12, 18),
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  padding: "10px 26px",
                  borderRadius: 18,
                  backgroundColor: "rgba(52, 211, 153, 0.08)",
                  border: "1px solid rgba(52, 211, 153, 0.32)",
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textSecondary }}>
                  BALANCED RATE
                </span>
                <Latex tex={String.raw`\eta^* = \frac{2}{\lambda_{\max} + \lambda_{\min}}`} display={false} size={34} color={TOKENS.colors.accentEmerald} />
              </div>
            </div>
          ) : null}

          {/* LEFT lane: too tiny (mounts on "tiny") */}
          {tinyP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 26,
                top: 282,
                width: 520,
                height: 520,
                opacity: tinyP,
                transform: `translate(${interpolate(tinyP, [0, 1], [-60, 0])}px, 0px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, height: 46, marginBottom: 4 }}>
                <Pill tone="amber" size="sm">
                  η ≪ 1/λmax
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Too small
                </span>
              </div>
              <svg viewBox="0 0 520 380" style={{ width: 520, height: 380, overflow: "visible", display: "block" }}>
                <path d={LANE_CURVE} fill="none" stroke="rgba(168, 184, 206, 0.55)" strokeWidth="4" strokeLinecap="round" />
                <path
                  d={LANE_CURVE}
                  fill="none"
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - Math.min(1, tinyProgress * 1.1)}
                  opacity={0.9}
                />
                {TINY_DOTS.slice(0, tinyCount).map((dot, idx) => (
                  <circle key={idx} cx={dot.x} cy={dot.y} r={idx === tinyCount - 1 ? 6 : 4} fill={TOKENS.colors.accentWarm} stroke="#0F172A" strokeWidth="1.6" opacity={idx === tinyCount - 1 ? 1 : 0.85} />
                ))}
                {tinyActive ? (
                  <ParamDot cx={tinyActive.x} cy={tinyActive.y} r={7} color={TOKENS.colors.accentWarm} glow="rgba(245, 158, 11, 0.26)" />
                ) : null}
                <text x="260" y="344" textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                  every update crawls
                </text>
                <text x="260" y="370" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize="17">
                  tiny progress, compute burned
                </text>
              </svg>
            </div>
          ) : null}

          {/* RIGHT lane: too large (mounts on "explodes") */}
          {explodesP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1214,
                top: 282,
                width: 520,
                height: 520,
                opacity: explodesP,
                transform: `translate(${interpolate(explodesP, [0, 1], [60, 0])}px, 0px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, height: 46, marginBottom: 4 }}>
                <Pill tone="rose" size="sm">
                  ηλmax &gt; 2
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  Too large
                </span>
              </div>
              <svg viewBox="0 0 520 380" style={{ width: 520, height: 380, overflow: "visible", display: "block" }}>
                <path d={LANE_CURVE} fill="none" stroke="rgba(168, 184, 206, 0.55)" strokeWidth="4" strokeLinecap="round" />
                <path
                  d={EXPLODE_D}
                  fill="none"
                  stroke={TOKENS.colors.accentRose}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - explodeProgress}
                />
                {explodeProgress > 0.01 ? (
                  <ParamDot cx={explodeX} cy={explodeY} r={8} color={TOKENS.colors.accentRose} glow="rgba(251, 113, 133, 0.3)" />
                ) : null}
                <Arrow2D x1={420} y1={348} x2={486} y2={276} color={TOKENS.colors.accentRose} strokeWidth={4} headSize={13} opacity={Math.min(1, explodeProgress * 2)} />
                <text x="486" y="366" textAnchor="end" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={800}>
                  loss ↑
                </text>
                <text x="260" y="344" textAnchor="middle" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                  overshoots every step
                </text>
                <text x="260" y="370" textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize="17">
                  error grows step after step
                </text>
              </svg>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ================= PARAGRAPH 5: Picking the rate, schedules & warmup ================= */}
      <SceneBeat window={p5Window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* LEFT: LR range test chart (starts centered, reframes left on "cosine") */}
          <div
            style={{
              position: "absolute",
              left: chartLeft,
              top: 108,
              width: 840,
              height: 720,
            }}
          >
            <svg viewBox="0 0 840 560" style={{ width: 840, height: 560, overflow: "visible", display: "block" }}>
              <text x="104" y="42" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize="34" fontWeight={700}>
                LR range test
              </text>
              <text x="104" y="74" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize="20">
                sweep upward, stop before the loss climbs
              </text>
              <Arrow2D x1={90} y1={500} x2={808} y2={500} color="rgba(168, 184, 206, 0.7)" strokeWidth={2.4} headSize={12} />
              <Arrow2D x1={90} y1={500} x2={90} y2={118} color="rgba(168, 184, 206, 0.7)" strokeWidth={2.4} headSize={12} />
              <text x="80" y="112" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700}>
                loss
              </text>
              <text x="806" y="536" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="17" fontWeight={700}>
                log learning rate →
              </text>

              {/* Danger zone on the right where loss climbs again */}
              {sweepingP > 0.01 ? (
                <g opacity={sweepingP}>
                  <polygon points={RANGE_DANGER_POLY} fill="rgba(251, 113, 133, 0.13)" />
                  <path
                    d={Array.from({ length: 16 }, (_, i) => `${i === 0 ? "M" : "L"} ${650 + i * 10} ${RANGE_LOSS_Y(650 + i * 10).toFixed(1)}`).join(" ")}
                    fill="none"
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    pathLength={1}
                    strokeDasharray={1}
                    strokeDashoffset={1 - sweepProgress}
                  />
                  <text x="812" y="158" textAnchor="end" fill={TOKENS.colors.accentRose} fontFamily={TOKENS.fonts.mono} fontSize="18" fontWeight={800}>
                    stop before the climb
                  </text>
                </g>
              ) : null}

              {/* Main U-shaped range-test curve (alive from frame 0) */}
              <path d={RANGE_CURVE} fill="none" stroke={TOKENS.colors.accent} strokeWidth="5.5" strokeLinecap="round" />

              {/* Optimal rate marker (mounts on "optimal") */}
              {optimalP > 0.01 ? (
                <g>
                  <line
                    x1={RANGE_MIN_X}
                    y1={156}
                    x2={RANGE_MIN_X}
                    y2={interpolate(optimalMarker, [0, 1], [156, 470])}
                    stroke={TOKENS.colors.accentEmerald}
                    strokeWidth="3"
                    strokeDasharray="8 7"
                    strokeLinecap="round"
                  />
                  <circle cx={RANGE_MIN_X} cy={470} r="19" fill="rgba(52, 211, 153, 0.18)" opacity={optimalP} />
                  <ParamDot cx={RANGE_MIN_X} cy={470} r={9.5} color={TOKENS.colors.accentEmerald} glow="rgba(52, 211, 153, 0.28)" opacity={optimalP} />
                  <text x={RANGE_MIN_X} y="534" textAnchor="middle" fill={TOKENS.colors.accentEmerald} fontFamily={TOKENS.fonts.mono} fontSize="21" fontWeight={800} opacity={optimalP}>
                    η*
                  </text>
                </g>
              ) : null}

              {/* Sweeping probe */}
              <g>
                <circle cx={probeX} cy={probeY} r="17" fill={probeX > 640 ? "rgba(251, 113, 133, 0.2)" : "rgba(245, 158, 11, 0.18)"} />
                <circle cx={probeX} cy={probeY} r="8.5" fill={probeX > 640 ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm} stroke="#0F172A" strokeWidth="2.5" />
                <text
                  x={Math.min(796, probeX + (probeX > 720 ? -18 : 18))}
                  y={probeY - 22}
                  textAnchor={probeX > 720 ? "end" : "start"}
                  fill={probeX > 640 ? TOKENS.colors.accentRose : TOKENS.colors.accentWarm}
                  fontFamily={TOKENS.fonts.mono}
                  fontSize="17"
                  fontWeight={800}
                >
                  probe
                </text>
              </g>
            </svg>

            {/* Formula slot below the chart (mounts on "optimal") */}
            {optimalP > 0.01 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 566, height: 88, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <div style={{ ...slideUpStyle(frame, fps, cueOptimal + 12, 16), display: "flex", alignItems: "center", gap: 16 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.textSecondary }}>
                    OPTIMAL FIXED RATE
                  </span>
                  <Latex tex={String.raw`\eta^* = \frac{2}{\lambda_{\max} + \lambda_{\min}}`} display={false} size={36} color={TOKENS.colors.accentEmerald} />
                </div>
              </div>
            ) : null}

            {/* Compromise pill (mounts on "compromise") */}
            {compromiseP > 0.01 ? (
              <div style={{ position: "absolute", left: 0, right: 0, top: 658, display: "flex", justifyContent: "center" }}>
                <div style={slideUpStyle(frame, fps, cueCompromise, 16)}>
                  <Pill tone="amber" size="md">
                    fixed rate = compromise
                  </Pill>
                </div>
              </div>
            ) : null}
          </div>

          {/* RIGHT: LR schedule panel (mounts on "cosine") */}
          {cosineP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 960,
                top: 128,
                width: 770,
                height: 660,
                opacity: cosineP,
                transform: `translate(${interpolate(cosineP, [0, 1], [46, 0])}px, 0px)`,
              }}
            >
              <svg viewBox="0 0 760 520" style={{ width: 770, height: 527, overflow: "visible", display: "block" }}>
                <text x="40" y="44" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.display} fontSize="34" fontWeight={700}>
                  LR schedule
                </text>
                <text x="40" y="76" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.sans} fontSize="20">
                  warmup ramp, then cosine decay
                </text>
                <Arrow2D x1={SCHED_X0} y1={SCHED_BASE_Y} x2={736} y2={SCHED_BASE_Y} color="rgba(168, 184, 206, 0.7)" strokeWidth={2.4} headSize={12} />
                <Arrow2D x1={SCHED_X0} y1={SCHED_BASE_Y} x2={SCHED_X0} y2={108} color="rgba(168, 184, 206, 0.7)" strokeWidth={2.4} headSize={12} />
                <text x="72" y="106" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700}>
                  lr
                </text>
                <text x="732" y="458" textAnchor="end" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={700}>
                  steps →
                </text>

                {/* Peak guide */}
                <line x1={SCHED_PEAK_X} y1={SCHED_PEAK_Y} x2={SCHED_X1} y2={SCHED_PEAK_Y} stroke="rgba(168, 184, 206, 0.22)" strokeWidth="1.5" strokeDasharray="4 7" />

                {/* Cosine decay path */}
                <path
                  d={SCHED_COSINE}
                  fill="none"
                  stroke={TOKENS.colors.accent}
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - cosineDraw}
                />
                <circle cx={SCHED_X1} cy={SCHED_BASE_Y} r="7" fill={TOKENS.colors.accent} opacity={cosineDraw > 0.95 ? 1 : 0} />

                {/* Warmup ramp reserved left segment */}
                {warmupP > 0.01 ? (
                  <g opacity={warmupP}>
                    <line
                      x1={SCHED_X0}
                      y1={SCHED_BASE_Y}
                      x2={interpolate(warmupDraw, [0, 1], [SCHED_X0, SCHED_PEAK_X])}
                      y2={interpolate(warmupDraw, [0, 1], [SCHED_BASE_Y, SCHED_PEAK_Y])}
                      stroke={TOKENS.colors.accentWarm}
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <circle cx={SCHED_PEAK_X} cy={SCHED_PEAK_Y} r="7" fill={TOKENS.colors.accentWarm} />
                    <path d={`M ${SCHED_X0} 438 L ${SCHED_X0} 448 L ${SCHED_PEAK_X} 448 L ${SCHED_PEAK_X} 438`} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth="2.5" />
                    <text x={(SCHED_X0 + SCHED_PEAK_X) / 2} y="478" textAnchor="middle" fill={TOKENS.colors.accentWarm} fontFamily={TOKENS.fonts.mono} fontSize="16" fontWeight={800}>
                      warmup: first few hundred steps
                    </text>
                  </g>
                ) : null}
              </svg>

              {/* Cosine label pill */}
              <div style={{ position: "absolute", right: 22, top: 64, ...slideUpStyle(frame, fps, cueCosine + 18, 12) }}>
                <Pill tone="cyan" size="sm">
                  cosine decay
                </Pill>
              </div>

              {/* Warmup basin pill (mounts on "warmup") */}
              {warmupP > 0.01 ? (
                <div style={{ position: "absolute", left: 0, right: 0, top: 548, display: "flex", justifyContent: "center" }}>
                  <div style={slideUpStyle(frame, fps, cueWarmup + 24, 16)}>
                    <Pill tone="emerald" size="md">
                      lands in a stable basin
                    </Pill>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
