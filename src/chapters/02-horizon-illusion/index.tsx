import React from "react";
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
import { SceneBeat } from "../../ui/primitives";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const AMBER = TONE_STYLES.amber.main;
const ROSE = TONE_STYLES.rose.main;
const CYAN = TONE_STYLES.cyan.main;

// Decay curve for p=0.95, n=1..100 mapped to a 700x360 plot (origin bottom-left).
const curvePath = (): string => {
  const pts: string[] = [];
  for (let n = 1; n <= 100; n += 2) {
    const x = 30 + ((n - 1) / 99) * 640;
    const y = 330 - Math.pow(0.95, n) * 300;
    pts.push(`${n === 1 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
};
const DECAY = curvePath();
const pinAt = (n: number) => ({
  x: 30 + ((n - 1) / 99) * 640,
  y: 330 - Math.pow(0.95, n) * 300,
});

const Bar: React.FC<{
  left: number;
  height: number;
  color: string;
  label: string;
  sub: string;
  tag?: string;
  tagColor?: string;
  p: number;
}> = ({ left, height, color, label, sub, tag, tagColor, p }) => (
  <div
    style={{
      position: "absolute",
      left,
      bottom: 150,
      width: 230,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      opacity: p,
    }}
  >
    {tag ? (
      <div
        style={{
          marginBottom: 14,
          fontFamily: TOKENS.fonts.mono,
          fontSize: 20,
          fontWeight: 800,
          color: tagColor ?? color,
          border: `2px solid ${tagColor ?? color}`,
          borderRadius: 999,
          padding: "7px 16px",
          backgroundColor: TOKENS.colors.surface,
          whiteSpace: "nowrap",
        }}
      >
        {tag}
      </div>
    ) : (
      <div style={{ height: 44 }} />
    )}
    <div
      style={{
        width: 190,
        height,
        borderRadius: "16px 16px 0 0",
        background: `linear-gradient(180deg, ${color}, ${color}55)`,
        border: `2px solid ${color}`,
        borderBottom: "none",
        boxShadow: `0 0 34px ${color}44`,
      }}
    />
    <div
      style={{
        fontFamily: TOKENS.fonts.display,
        fontSize: 27,
        fontWeight: 800,
        color: TOKENS.colors.textPrimary,
        marginTop: 16,
        textAlign: "center",
        lineHeight: 1.2,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontFamily: TOKENS.fonts.mono,
        fontSize: 19,
        color: TOKENS.colors.textSecondary,
        marginTop: 6,
        textAlign: "center",
      }}
    >
      {sub}
    </div>
  </div>
);

export const HorizonIllusionChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clip2 = clips[0];
  const clip3 = clips[1];
  const b2 = clipRange(clip2, chapter.startFrame, 0, chapter.durationInFrames);
  const b3 = clipRange(clip3, chapter.startFrame, 0, chapter.durationInFrames);

  const printCue = cueFrame(clip2, "print", 342, chapter.startFrame);
  const collapsesCue = cueFrame(clip2, "collapses", 670, chapter.startFrame);
  const messinessCue = cueFrame(clip2, "messiness", 764, chapter.startFrame);
  const celebrateCue = cueFrame(clip2, "celebrate", 957, chapter.startFrame);

  const accuracyCue = cueFrame(clip3, "accuracy", 216, chapter.startFrame);
  const dropsCue = cueFrame(clip3, "drops", 372, chapter.startFrame);
  const statefulCue = cueFrame(clip3, "stateful", 691, chapter.startFrame);
  const poisonsCue = cueFrame(clip3, "poisons", 978, chapter.startFrame);

  const w2 = sceneWindow(frame, b2.start, b2.end);
  const w3 = sceneWindow(frame, b3.start, b3.end, { keepAtEnd: true });

  const printP = springAt(frame, fps, printCue);
  const collapseP = progressBetween(frame, collapsesCue, collapsesCue + 55);
  const messyP = springAt(frame, fps, messinessCue);
  const stripP = springAt(frame, fps, celebrateCue);
  const bar1X = interpolate(printP, [0, 1], [0, -420]);
  const bar2Height = interpolate(collapseP, [0, 1], [520, 68]);

  const curveP = progressBetween(frame, accuracyCue, accuracyCue + 70);
  const pinsP = springAt(frame, fps, dropsCue);
  const statefulP = springAt(frame, fps, statefulCue);
  const mathX = interpolate(statefulP, [0, 1], [0, -330]);
  const mathScale = interpolate(statefulP, [0, 1], [1, 0.86]);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={printCue} volume={0.32} />
      <Sfx name="scale-down" from={collapsesCue} volume={0.34} />
      <Sfx name="thud-low" from={messinessCue} volume={0.34} />
      <Sfx name="slide" from={celebrateCue} volume={0.28} />
      <Sfx name="click-subtle" from={accuracyCue} volume={0.3} />
      <Sfx name="data-blip" from={dropsCue} volume={0.32} />
      <Sfx name="slide" from={statefulCue} volume={0.28} />
      <Sfx name="error-buzz" from={poisonsCue} volume={0.36} />

      {/* ---------- Paragraph 2: METR bars ---------- */}
      <SceneBeat window={w2}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 60,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            METR 2026 · TIME HORIZON (SOFTWARE ENGINEERING)
            <span style={{ opacity: 0.45 + 0.55 * Math.abs(Math.sin(frame / 16)), marginLeft: 18 }}>↓</span>
          </div>
          <Bar
            left={330 + bar1X}
            height={520}
            color={EMERALD}
            label="12 hours"
            sub="Claude Opus 4.6"
            tag={printP > 0.4 ? "50% SUCCESS · COIN FLIP" : undefined}
            tagColor={AMBER}
            p={1}
          />
          {collapseP > 0.01 ? (
            <Bar
              left={620}
              height={bar2Height}
              color={AMBER}
              label="1.5 hours"
              sub="80% reliability"
              tag="STILL FAILS 1 IN 5"
              tagColor={AMBER}
              p={Math.min(1, collapseP * 2)}
            />
          ) : null}
          {messyP > 0.01 ? (
            <Bar
              left={910}
              height={Math.max(2, 290 * messyP)}
              color={ROSE}
              label="~6.4 hours"
              sub="high-messiness tasks"
              tag="~50% DROP"
              tagColor={ROSE}
              p={1}
            />
          ) : null}
          <div
            style={{
              position: "absolute",
              left: 250,
              right: 250,
              bottom: 232,
              height: 2,
              backgroundColor: TOKENS.colors.borderStrong,
            }}
          />
          {stripP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 300,
                right: 300,
                bottom: 30,
                opacity: stripP,
                transform: `translateY(${interpolate(stripP, [0, 1], [24, 0])}px)`,
                display: "flex",
                borderRadius: 18,
                overflow: "hidden",
                border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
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

      {/* ---------- Paragraph 3: p^n + stateful chain ---------- */}
      <SceneBeat window={w3}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div
            style={{
              position: "absolute",
              left: 60,
              top: 90,
              width: 780,
              transform: `translateX(${mathX}px) scale(${mathScale})`,
              transformOrigin: "left top",
            }}
          >
            <Latex
              tex={String.raw`P_{\mathrm{all}} \;=\; \textcolor{#34D399}{p}^{\,n}`}
              display
              size={64}
              align="left"
            />
            <div
              style={{
                marginTop: 18,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 24,
                color: TOKENS.colors.textSecondary,
              }}
            >
              per-step accuracy <span style={{ color: EMERALD, fontWeight: 800 }}>p = 0.95</span>
            </div>
            <svg width={720} height={380} viewBox="0 0 720 380" style={{ marginTop: 24 }}>
              <line x1={30} y1={330} x2={690} y2={330} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
              <line x1={30} y1={330} x2={30} y2={16} stroke={TOKENS.colors.borderStrong} strokeWidth={2} />
              <SvgPathDraw d={DECAY} progress={curveP} tone="cyan" strokeWidth={4} />
              {pinsP > 0.01 ? (
                <g opacity={pinsP}>
                  <circle cx={pinAt(20).x} cy={pinAt(20).y} r={9} fill={AMBER} />
                  <text x={pinAt(20).x + 16} y={pinAt(20).y - 10} fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                    n=20 → 35.8%
                  </text>
                  <circle cx={pinAt(100).x} cy={pinAt(100).y} r={9} fill={ROSE} />
                  <text x={pinAt(100).x - 8} y={pinAt(100).y + 34} textAnchor="end" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={21} fontWeight={800}>
                    n=100 → 0.6%
                  </text>
                </g>
              ) : null}
              <text x={690} y={364} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={18}>
                steps n →
              </text>
            </svg>
          </div>

          {statefulP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 30,
                top: 120,
                width: 820,
                opacity: statefulP,
                transform: `translateX(${interpolate(statefulP, [0, 1], [60, 0])}px)`,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  color: ROSE,
                  marginBottom: 18,
                }}
              >
                REAL AGENTS ARE STATEFUL
              </div>
              <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
                {[1, 2, 3, 4].map((s, i) => {
                  const poisoned = frame >= poisonsCue && i >= 1;
                  const p = springAt(frame, fps, stagger(statefulCue + 10, i, 10));
                  return (
                    <React.Fragment key={s}>
                      {i > 0 ? (
                        <span style={{ color: poisoned ? ROSE : CYAN, fontSize: 30, fontWeight: 800 }}>→</span>
                      ) : null}
                      <div
                        style={{
                          width: 150,
                          height: 96,
                          borderRadius: 16,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: TOKENS.colors.surface,
                          border: `2px solid ${poisoned ? ROSE : CYAN}`,
                          boxShadow: poisoned ? `0 0 26px ${TONE_STYLES.rose.glow}` : "none",
                          opacity: p,
                          transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`,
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
                          Step {s}
                        </span>
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textMuted }}>
                          {poisoned ? "poisoned" : "clean?"}
                        </span>
                      </div>
                    </React.Fragment>
                  );
                })}
              </div>
              <svg width={820} height={300} viewBox="0 0 820 300" style={{ marginTop: 6 }}>
                <SvgLink x1={120} y1={0} x2={120} y2={70} progress={statefulP} tone="cyan" arrow />
                <SvgLink x1={300} y1={0} x2={300} y2={70} progress={statefulP} tone="cyan" arrow />
                <SvgLink x1={480} y1={0} x2={480} y2={70} progress={statefulP} tone="cyan" arrow />
                <SvgLink x1={660} y1={0} x2={660} y2={70} progress={statefulP} tone="cyan" arrow />
                {["FILES", "DATABASE", "CONTEXT LOG"].map((label, i) => {
                  const poisoned = frame >= stagger(poisonsCue, i, 14);
                  const x = [30, 270, 500][i];
                  return (
                    <g key={label} opacity={statefulP}>
                      <rect
                        x={x}
                        y={76}
                        width={220}
                        height={92}
                        rx={16}
                        fill={TOKENS.colors.surface}
                        stroke={poisoned ? ROSE : TOKENS.colors.borderStrong}
                        strokeWidth={2.5}
                      />
                      <text
                        x={x + 110}
                        y={122}
                        textAnchor="middle"
                        fill={poisoned ? ROSE : TOKENS.colors.textPrimary}
                        fontFamily={TOKENS.fonts.display}
                        fontSize={24}
                        fontWeight={800}
                      >
                        {label}
                      </text>
                      <text
                        x={x + 110}
                        y={150}
                        textAnchor="middle"
                        fill={poisoned ? ROSE : TOKENS.colors.textMuted}
                        fontFamily={TOKENS.fonts.mono}
                        fontSize={17}
                      >
                        {poisoned ? "✕ contaminated" : "shared state"}
                      </text>
                    </g>
                  );
                })}
                {frame >= poisonsCue ? (
                  <text x={410} y={228} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.display} fontSize={27} fontWeight={800}>
                    one misstep poisons the board
                  </text>
                ) : null}
              </svg>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
