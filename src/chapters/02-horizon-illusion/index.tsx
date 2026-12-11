import React from "react";
import { Database, FileCode2, ScrollText } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
  stagger,
} from "../../ui/motion";
import { Latex } from "../../ui/math";
import { Pill, SceneBeat } from "../../ui/primitives";
import { SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const AMBER = TONE_STYLES.amber.main;
const ROSE = TONE_STYLES.rose.main;
const CYAN = TONE_STYLES.cyan.main;

// Decay curve for p=0.95, n=1..100 inside 740x390 plot (x: 68..708, y: 332..32).
const PLOT_X0 = 68;
const PLOT_W = 640;
const PLOT_Y0 = 332;
const PLOT_H = 300;

const pinAt = (n: number) => ({
  x: PLOT_X0 + ((n - 1) / 99) * PLOT_W,
  y: PLOT_Y0 - Math.pow(0.95, n) * PLOT_H,
});

const buildCurve = (): { line: string; area: string } => {
  const pts: string[] = [];
  for (let n = 1; n <= 100; n += 1) {
    const pt = pinAt(n);
    pts.push(`${n === 1 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
  }
  const last = pinAt(100);
  const first = pinAt(1);
  return {
    line: pts.join(" "),
    area: `${pts.join(" ")} L ${last.x.toFixed(1)} ${PLOT_Y0} L ${first.x.toFixed(1)} ${PLOT_Y0} Z`,
  };
};
const DECAY = buildCurve();

const BASELINE_Y = 636;
const PX_PER_HOUR = 36; // 12h = 432px (top at y=204)

const HorizonBar: React.FC<{
  centerX: number;
  height: number;
  color: string;
  label: string;
  sub: string;
  tag?: string;
  tagColor?: string;
  tagOpacity?: number;
  opacity: number;
}> = ({ centerX, height, color, label, sub, tag, tagColor, tagOpacity = 1, opacity }) => {
  const safeH = Math.max(4, height);
  const barTop = BASELINE_Y - safeH;
  const badgeColor = tagColor ?? color;

  return (
    <div style={{ opacity }}>
      {tag && tagOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: centerX - 150,
            top: barTop - 56,
            width: 300,
            display: "flex",
            justifyContent: "center",
            opacity: tagOpacity,
            transform: `translateY(${interpolate(tagOpacity, [0, 1], [12, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 18,
              fontWeight: 800,
              color: badgeColor,
              border: `2px solid ${badgeColor}`,
              borderRadius: 999,
              padding: "6px 15px",
              backgroundColor: TOKENS.colors.surface,
              boxShadow: `0 0 22px ${badgeColor}33`,
              whiteSpace: "nowrap",
            }}
          >
            {tag}
          </span>
        </div>
      ) : null}

      {/* Bar body anchored strictly to BASELINE_Y */}
      <div
        style={{
          position: "absolute",
          left: centerX - 96,
          top: barTop,
          width: 192,
          height: safeH,
          borderRadius: "16px 16px 0 0",
          background: `linear-gradient(180deg, ${color} 0%, ${color}44 100%)`,
          border: `2.5px solid ${color}`,
          borderBottom: "none",
          boxShadow: `0 0 36px ${color}3a`,
        }}
      />

      {/* Labels anchored cleanly BELOW BASELINE_Y so bar bottoms never drift */}
      <div
        style={{
          position: "absolute",
          left: centerX - 140,
          top: BASELINE_Y + 18,
          width: 280,
          textAlign: "center",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 30,
            fontWeight: 800,
            color: TOKENS.colors.textPrimary,
            lineHeight: 1.15,
          }}
        >
          {label}
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            color: TOKENS.colors.textSecondary,
            marginTop: 5,
          }}
        >
          {sub}
        </div>
      </div>
    </div>
  );
};

const STEP_X = [10, 224, 438, 652] as const;
const STATE_CARDS = [
  { label: "FILES", sub: "code & configs", x: 20, Icon: FileCode2 },
  { label: "DATABASE", sub: "rows & schema", x: 298, Icon: Database },
  { label: "CONTEXT LOG", sub: "assumptions", x: 576, Icon: ScrollText },
] as const;

export const HorizonIllusionChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip2 = clips[0];
  const clip3 = clips[1];
  const b2 = clipRange(clip2, chapter.startFrame, 0, chapter.durationInFrames);
  const b3 = clipRange(clip3, chapter.startFrame, 0, chapter.durationInFrames);

  // P2 cues
  const metrCue = cueFrame(clip2, "metr", 162, chapter.startFrame);
  const printCue = cueFrame(clip2, "print", 342, chapter.startFrame);
  const coinCue = cueFrame(clip2, "coin", 464, chapter.startFrame);
  const eightyCue = cueFrame(clip2, "eighty", 563, chapter.startFrame);
  const collapsesCue = cueFrame(clip2, "collapses", 670, chapter.startFrame);
  const messinessCue = cueFrame(clip2, "messiness", 764, chapter.startFrame);
  const celebrateCue = cueFrame(clip2, "celebrate", 957, chapter.startFrame);

  // P3 cues
  const accuracyCue = cueFrame(clip3, "accuracy", 216, chapter.startFrame);
  const dropsCue = cueFrame(clip3, "drops", 372, chapter.startFrame);
  const hundredCue = cueFrame(clip3, "hundred", 444, chapter.startFrame);
  const statefulCue = cueFrame(clip3, "stateful", 691, chapter.startFrame);
  const mutatesCue = cueFrame(clip3, "mutates", 745, chapter.startFrame);
  const misstepCue = cueFrame(clip3, "misstep", 965, chapter.startFrame);

  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end, { keepAtEnd: true });

  // P2 motion
  const bar1Grow = progressBetween(frame, b2.start + 12, metrCue + 45);
  const bar1Height = interpolate(bar1Grow, [0, 1], [110, 12 * PX_PER_HOUR]);
  const printP = springAt(frame, fps, printCue);
  const coinP = springAt(frame, fps, coinCue);
  const eightyP = springAt(frame, fps, eightyCue);
  const collapseP = progressBetween(frame, collapsesCue, collapsesCue + 46);
  const messyP = springAt(frame, fps, messinessCue);
  const stripP = springAt(frame, fps, celebrateCue);

  // Self-centering 1 -> 2 -> 3 bar group (slots at 550, 880, 1210; center = 880)
  const barsShiftX =
    interpolate(eightyP, [0, 1], [330, 165]) - interpolate(messyP, [0, 1], [0, 165]);
  const bar2Height = interpolate(collapseP, [0, 1], [12 * PX_PER_HOUR, 1.5 * PX_PER_HOUR]);
  const bar3Height = interpolate(messyP, [0, 1], [8, 6.4 * PX_PER_HOUR]);

  // P3 motion
  const curveP = progressBetween(frame, accuracyCue, accuracyCue + 64);
  const pin20P = springAt(frame, fps, dropsCue);
  const pin100P = springAt(frame, fps, hundredCue);
  const statefulP = springAt(frame, fps, statefulCue);
  const mutatesActive = frame >= mutatesCue && frame < misstepCue;
  const mutPacketP = mutatesActive ? ((frame - mutatesCue) % 52) / 52 : 0;
  const poisonP = springAt(frame, fps, misstepCue);

  // Math column starts perfectly centered in 1760 (width 760 -> left=500) and glides to left=48 on "stateful"
  const mathShiftX = interpolate(statefulP, [0, 1], [452, 0]);
  const mathScale = interpolate(statefulP, [0, 1], [1.04, 0.96]);

  const p20 = pinAt(20);
  const p100 = pinAt(100);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={printCue} volume={0.3} />
      <Sfx name="click-subtle" from={eightyCue} volume={0.26} />
      <Sfx name="scale-down" from={collapsesCue} volume={0.34} />
      <Sfx name="thud-low" from={messinessCue} volume={0.34} />
      <Sfx name="slide" from={celebrateCue} volume={0.28} />
      <Sfx name="click-subtle" from={accuracyCue} volume={0.28} />
      <Sfx name="data-blip" from={dropsCue} volume={0.3} />
      <Sfx name="data-blip" from={hundredCue} volume={0.3} />
      <Sfx name="slide" from={statefulCue} volume={0.28} />
      <Sfx name="error-buzz" from={misstepCue} volume={0.34} />

      {/* ---------- Paragraph 2: METR Time Horizon Cliff ---------- */}
      <SceneBeat window={w2}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 26,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            METR TIME HORIZON 1.1 · SOFTWARE ENGINEERING BENCHMARK
          </div>

          {/* Scale gridlines (0h, 4h, 8h, 12h) */}
          <svg width={1760} height={880} viewBox="0 0 1760 880" style={{ position: "absolute", inset: 0 }}>
            {[0, 4, 8, 12].map((hr) => {
              const y = BASELINE_Y - hr * PX_PER_HOUR;
              return (
                <g key={hr}>
                  <line
                    x1={250}
                    y1={y}
                    x2={1510}
                    y2={y}
                    stroke={hr === 0 ? TOKENS.colors.borderStrong : TOKENS.colors.border}
                    strokeWidth={hr === 0 ? 2.5 : 1.5}
                    strokeDasharray={hr === 0 ? undefined : "6 8"}
                  />
                  <text
                    x={232}
                    y={y + 7}
                    textAnchor="end"
                    fill={hr === 0 ? TOKENS.colors.textSecondary : TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={19}
                    fontWeight={700}
                  >
                    {hr}h
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Self-centering 1 -> 2 -> 3 bar wrapper */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              transform: `translateX(${barsShiftX}px)`,
            }}
          >
            <HorizonBar
              centerX={550}
              height={bar1Height}
              color={EMERALD}
              label="12 hours"
              sub="Claude Opus 4.6"
              tag={coinP > 0.2 ? "50% SUCCESS · COIN FLIP" : "50% SUCCESS RATE"}
              tagColor={AMBER}
              tagOpacity={printP}
              opacity={1}
            />

            {eightyP > 0.01 ? (
              <>
                {/* Drop indicator line showing 12h -> 1.5h collapse */}
                {collapseP > 0.2 ? (
                  <svg
                    width={1760}
                    height={880}
                    viewBox="0 0 1760 880"
                    style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
                  >
                    <line
                      x1={880}
                      y1={BASELINE_Y - 12 * PX_PER_HOUR + 10}
                      x2={880}
                      y2={BASELINE_Y - bar2Height - 66}
                      stroke={AMBER}
                      strokeWidth={2.5}
                      strokeDasharray="6 6"
                      opacity={collapseP * 0.7}
                    />
                    <text
                      x={880}
                      y={BASELINE_Y - 12 * PX_PER_HOUR + 42}
                      textAnchor="middle"
                      fill={AMBER}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={19}
                      fontWeight={800}
                      opacity={collapseP}
                    >
                      −87.5% WINDOW
                    </text>
                  </svg>
                ) : null}
                <HorizonBar
                  centerX={880}
                  height={bar2Height}
                  color={AMBER}
                  label={collapseP > 0.35 ? "1.5 hours" : "90 min"}
                  sub="80% reliability bar"
                  tag={collapseP > 0.45 ? "STILL FAILS 1 IN 5" : "RAISING TO 80%"}
                  tagColor={AMBER}
                  tagOpacity={eightyP}
                  opacity={eightyP}
                />
              </>
            ) : null}

            {messyP > 0.01 ? (
              <HorizonBar
                centerX={1210}
                height={bar3Height}
                color={ROSE}
                label="~6.4 hours"
                sub="high-messiness tasks"
                tag="~50% DROP"
                tagColor={ROSE}
                tagOpacity={messyP}
                opacity={messyP}
              />
            ) : null}
          </div>

          {/* Bottom Sprint vs Marathon contrast strip */}
          {stripP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 260,
                right: 260,
                top: 758,
                opacity: stripP,
                transform: `translateY(${interpolate(stripP, [0, 1], [20, 0])}px)`,
                display: "flex",
                borderRadius: 18,
                overflow: "hidden",
                border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 23,
                fontWeight: 800,
              }}
            >
              <div
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "16px 0",
                  backgroundColor: TONE_STYLES.emerald.bg,
                  color: EMERALD,
                }}
              >
                BENCHMARK SPRINT · 50%
              </div>
              <div
                style={{
                  flex: 1,
                  textAlign: "center",
                  padding: "16px 0",
                  backgroundColor: TONE_STYLES.amber.bg,
                  color: AMBER,
                }}
              >
                PRODUCTION MARATHON · 80%+
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- Paragraph 3: p^n Decay Curve + Stateful Chain ---------- */}
      <SceneBeat window={w3}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left (starts centered, glides left on "stateful"): Equation + Decay Curve */}
          <div
            style={{
              position: "absolute",
              left: 48,
              top: 112,
              width: 760,
              transform: `translateX(${mathShiftX}px) scale(${mathScale})`,
              transformOrigin: "left top",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
              <Latex
                tex={String.raw`P_{\mathrm{all}} \;=\; \textcolor{#34D399}{p}^{\,n}`}
                display
                size={62}
                align="left"
              />
              <Pill tone="emerald" size="md">
                p = 0.95 / step
              </Pill>
            </div>
            <div
              style={{
                marginTop: 10,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                color: TOKENS.colors.textSecondary,
              }}
            >
              independent steps assumption (best-case ceiling)
            </div>

            <svg width={740} height={390} viewBox="0 0 740 390" style={{ marginTop: 22 }}>
              {/* Horizontal gridlines */}
              {[0, 0.5, 1].map((v) => {
                const y = PLOT_Y0 - v * PLOT_H;
                return (
                  <g key={v}>
                    <line
                      x1={PLOT_X0}
                      y1={y}
                      x2={PLOT_X0 + PLOT_W}
                      y2={y}
                      stroke={v === 0 ? TOKENS.colors.borderStrong : TOKENS.colors.border}
                      strokeWidth={v === 0 ? 2 : 1.5}
                      strokeDasharray={v === 0 ? undefined : "6 6"}
                    />
                    <text
                      x={PLOT_X0 - 12}
                      y={y + 6}
                      textAnchor="end"
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                    >
                      {Math.round(v * 100)}%
                    </text>
                  </g>
                );
              })}
              {/* Y axis */}
              <line x1={PLOT_X0} y1={PLOT_Y0} x2={PLOT_X0} y2={20} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />

              {/* X ticks */}
              {[1, 20, 50, 100].map((n) => {
                const x = pinAt(n).x;
                return (
                  <g key={n}>
                    <line x1={x} y1={PLOT_Y0} x2={x} y2={PLOT_Y0 + 8} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
                    <text
                      x={x}
                      y={PLOT_Y0 + 28}
                      textAnchor="middle"
                      fill={TOKENS.colors.textMuted}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={17}
                    >
                      {n}
                    </text>
                  </g>
                );
              })}
              <text
                x={PLOT_X0 + PLOT_W}
                y={PLOT_Y0 + 52}
                textAnchor="end"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={17}
              >
                consecutive steps (n) →
              </text>

              {/* Shaded area + Decay path */}
              {curveP > 0.05 ? (
                <path d={DECAY.area} fill={TONE_STYLES.cyan.bg} opacity={curveP * 0.65} />
              ) : null}
              <SvgPathDraw d={DECAY.line} progress={curveP} tone="cyan" strokeWidth={4.5} />

              {/* n = 20 pin (on "drops") */}
              {pin20P > 0.01 ? (
                <g opacity={pin20P}>
                  <line x1={p20.x} y1={p20.y} x2={p20.x} y2={PLOT_Y0} stroke={AMBER} strokeWidth={2} strokeDasharray="5 5" />
                  <circle cx={p20.x} cy={p20.y} r={10} fill={AMBER} stroke={TOKENS.colors.background} strokeWidth={3} />
                  <rect x={p20.x + 14} y={p20.y - 42} width={220} height={38} rx={10} fill={TOKENS.colors.surface} stroke={AMBER} strokeWidth={1.8} />
                  <text x={p20.x + 124} y={p20.y - 17} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                    n = 20 → 35.8%
                  </text>
                </g>
              ) : null}

              {/* n = 100 pin (on "hundred") */}
              {pin100P > 0.01 ? (
                <g opacity={pin100P}>
                  <circle cx={p100.x} cy={p100.y} r={10} fill={ROSE} stroke={TOKENS.colors.background} strokeWidth={3} />
                  <rect x={p100.x - 236} y={p100.y - 54} width={226} height={38} rx={10} fill={TOKENS.colors.surface} stroke={ROSE} strokeWidth={1.8} />
                  <text x={p100.x - 123} y={p100.y - 29} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                    n = 100 → 0.6%
                  </text>
                </g>
              ) : null}
            </svg>
          </div>

          {/* Right: Stateful Chain Diagram (enters on "stateful", non-overlapping geometry) */}
          {statefulP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 870,
                top: 160,
                width: 840,
                opacity: statefulP,
                transform: `translateX(${interpolate(statefulP, [0, 1], [54, 0])}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 21,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: poisonP > 0.1 ? ROSE : CYAN,
                  }}
                >
                  REAL AGENTS ARE STATEFUL
                </span>
                <Pill tone={poisonP > 0.1 ? "rose" : "amber"} size="sm">
                  {poisonP > 0.1 ? "CORRELATED CASCADE" : "SHARED MUTABLE STATE"}
                </Pill>
              </div>

              {/* Explicit-coordinate Step chain + connectors + Shared State cards */}
              <div style={{ position: "relative", width: 840, height: 420 }}>
                {/* Step -> Step and Step -> Shared State SVG links */}
                <svg width={840} height={420} viewBox="0 0 840 420" style={{ position: "absolute", inset: 0 }}>
                  {/* Horizontal step links */}
                  {[0, 1, 2].map((i) => {
                    const poisoned = frame >= misstepCue && i >= 1;
                    return (
                      <SvgLink
                        key={i}
                        x1={STEP_X[i] + 172}
                        y1={48}
                        x2={STEP_X[i + 1] - 4}
                        y2={48}
                        progress={statefulP}
                        tone={poisoned ? "rose" : "cyan"}
                        strokeWidth={3}
                        arrow
                      />
                    );
                  })}

                  {/* Step -> Shared State arrows (flush from bottom of steps y=98 to top of state boxes y=226) */}
                  {[
                    { x1: STEP_X[0] + 85, x2: 142, idx: 0 },
                    { x1: STEP_X[1] + 85, x2: 420, idx: 1 },
                    { x1: STEP_X[2] + 85, x2: 420, idx: 1 },
                    { x1: STEP_X[3] + 85, x2: 698, idx: 2 },
                  ].map((edge, idx) => {
                    const poisoned = frame >= stagger(misstepCue, edge.idx, 6);
                    return (
                      <React.Fragment key={idx}>
                        <SvgLink
                          x1={edge.x1}
                          y1={98}
                          x2={edge.x2}
                          y2={224}
                          progress={statefulP}
                          tone={poisoned ? "rose" : "cyan"}
                          strokeWidth={2.5}
                          dashed={!poisoned}
                          arrow
                        />
                        {mutatesActive ? (
                          <SvgPacket
                            x1={edge.x1}
                            y1={98}
                            x2={edge.x2}
                            y2={224}
                            progress={(mutPacketP + idx * 0.22) % 1}
                            tone="cyan"
                            radius={7}
                          />
                        ) : null}
                      </React.Fragment>
                    );
                  })}
                </svg>

                {/* 4 Step nodes */}
                {STEP_X.map((x, i) => {
                  const p = springAt(frame, fps, stagger(statefulCue + 6, i, 7));
                  const poisoned = frame >= stagger(misstepCue, Math.max(0, i - 1), 5) && i >= 1;
                  return (
                    <div
                      key={i}
                      style={{
                        position: "absolute",
                        left: x,
                        top: 0,
                        width: 170,
                        height: 96,
                        borderRadius: 16,
                        backgroundColor: poisoned ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                        border: `2.5px solid ${poisoned ? ROSE : CYAN}`,
                        boxShadow: poisoned ? `0 0 26px ${TONE_STYLES.rose.glow}` : "none",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: p,
                        transform: `scale(${interpolate(p, [0, 1], [0.88, 1])})`,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 25,
                          fontWeight: 800,
                          color: poisoned ? ROSE : TOKENS.colors.textPrimary,
                        }}
                      >
                        Step {i + 1}
                      </span>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          color: poisoned ? ROSE : i === 0 ? EMERALD : TOKENS.colors.textMuted,
                          marginTop: 2,
                        }}
                      >
                        {poisoned ? (i === 1 ? "✕ bad step" : "✕ poisoned") : "✓ clean"}
                      </span>
                    </div>
                  );
                })}

                {/* 3 Non-overlapping Shared State cards (x = 20, 298, 576; width = 244; 34px gaps) */}
                {STATE_CARDS.map(({ label, sub, x, Icon }, i) => {
                  const poisoned = frame >= stagger(misstepCue + 4, i, 7);
                  return (
                    <div
                      key={label}
                      style={{
                        position: "absolute",
                        left: x,
                        top: 228,
                        width: 244,
                        height: 112,
                        borderRadius: 16,
                        backgroundColor: poisoned ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                        border: `2.5px solid ${poisoned ? ROSE : TOKENS.colors.borderStrong}`,
                        boxShadow: poisoned ? `0 0 24px ${TONE_STYLES.rose.glow}` : "none",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <Icon size={22} color={poisoned ? ROSE : CYAN} />
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.display,
                            fontSize: 22,
                            fontWeight: 800,
                            color: poisoned ? ROSE : TOKENS.colors.textPrimary,
                          }}
                        >
                          {label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: poisoned ? ROSE : TOKENS.colors.textMuted,
                        }}
                      >
                        {poisoned ? "✕ contaminated" : sub}
                      </span>
                    </div>
                  );
                })}

                {/* Bottom callout on "misstep" */}
                {poisonP > 0.01 ? (
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: 372,
                      textAlign: "center",
                      opacity: poisonP,
                      transform: `translateY(${interpolate(poisonP, [0, 1], [14, 0])}px)`,
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 29,
                      fontWeight: 800,
                      color: ROSE,
                    }}
                  >
                    One misstep poisons the board for every turn after
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
