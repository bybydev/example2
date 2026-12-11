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
import { AnimatedNumber, Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { CodePanel, SvgLink } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const PatternHead: React.FC<{ num: string; title: string; color: string }> = ({ num, title, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
    <span
      style={{
        fontFamily: TOKENS.fonts.mono,
        fontSize: 30,
        fontWeight: 900,
        color: TOKENS.colors.background,
        backgroundColor: color,
        borderRadius: 12,
        padding: "6px 14px",
      }}
    >
      {num}
    </span>
    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 800, color: TOKENS.colors.textPrimary, lineHeight: 1.15 }}>
      {title}
    </span>
  </div>
);

export const FivePatternsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip7, clip8, clip9, clip10] = clips;
  const b7 = clipRange(clip7, chapter.startFrame, 0, chapter.durationInFrames);
  const b8 = clipRange(clip8, chapter.startFrame, 0, chapter.durationInFrames);
  const b9 = clipRange(clip9, chapter.startFrame, 0, chapter.durationInFrames);
  const b10 = clipRange(clip10, chapter.startFrame, 0, chapter.durationInFrames);

  const poisoningCue = cueFrame(clip7, "poisoning", 215, chapter.startFrame);
  const compactionCue = cueFrame(clip7, "compaction", 453, chapter.startFrame);
  const telephoneCue = cueFrame(clip7, "telephone", 761, chapter.startFrame);
  const simplifiedCue = cueFrame(clip7, "simplified", 1036, chapter.startFrame);

  const repetitiveCue = cueFrame(clip8, "repetitive", 172, chapter.startFrame);
  const burnsCue = cueFrame(clip8, "burns", 405, chapter.startFrame);
  const collidedCue = cueFrame(clip8, "collided", 773, chapter.startFrame);
  const budgetsCue = cueFrame(clip8, "budgets", 971, chapter.startFrame);

  const partialCue = cueFrame(clip9, "partial", 235, chapter.startFrame);
  const cheatCue = cueFrame(clip9, "cheat", 518, chapter.startFrame);
  const shiftedCue = cueFrame(clip9, "shifted", 750, chapter.startFrame);
  const caughtCue = cueFrame(clip9, "caught", 931, chapter.startFrame);

  const untrackedCue = cueFrame(clip10, "untracked", 191, chapter.startFrame);
  const coldCue = cueFrame(clip10, "cold", 436, chapter.startFrame);
  const detectiveCue = cueFrame(clip10, "detective", 626, chapter.startFrame);
  const dirtierCue = cueFrame(clip10, "dirtier", 803, chapter.startFrame);

  const w7 = sceneWindow(frame, b7.start, b7.end);
  const w8 = sceneWindow(frame, b8.start, b8.end);
  const w9 = sceneWindow(frame, b9.start, b9.end);
  const w10 = sceneWindow(frame, b10.start, b10.end, { keepAtEnd: true });

  const poisonP = progressBetween(frame, poisoningCue, poisoningCue + 45);
  const compactionP = springAt(frame, fps, compactionCue);
  const telP = springAt(frame, fps, telephoneCue);
  const simpP = springAt(frame, fps, simplifiedCue);

  const mastP = springAt(frame, fps, repetitiveCue);
  const burnP = progressBetween(frame, burnsCue, burnsCue + 330);
  const collideP = springAt(frame, fps, collidedCue);
  const shieldP = springAt(frame, fps, budgetsCue);
  const tokenSpin = frame >= burnsCue ? ((frame - burnsCue) % 90) / 90 : 0;

  const partialP = springAt(frame, fps, partialCue);
  const cheatP = springAt(frame, fps, cheatCue);
  const shiftedP = progressBetween(frame, shiftedCue, shiftedCue + 55);
  const caughtP = springAt(frame, fps, caughtCue);

  const coldP = springAt(frame, fps, coldCue);
  const detectiveP = progressBetween(frame, detectiveCue, detectiveCue + 140);
  const dirtierP = springAt(frame, fps, dirtierCue);

  const loopNode = (angle: number, rx: number, ry: number) => ({
    x: 300 + Math.cos(angle) * rx,
    y: 190 + Math.sin(angle) * ry,
  });
  const loopAngles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  const tokenPos = loopNode(tokenSpin * Math.PI * 2 - Math.PI / 2, 200, 130);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="rose">
      <Sfx name="glitch-short" from={poisoningCue} volume={0.34} />
      <Sfx name="slide" from={compactionCue} volume={0.28} />
      <Sfx name="tick-digital" from={telephoneCue} volume={0.32} />
      <Sfx name="pop-in" from={simplifiedCue} volume={0.32} />
      <Sfx name="pop-in" from={repetitiveCue} volume={0.32} />
      <Sfx name="typing-loop" from={burnsCue} durationInFrames={60} volume={0.16} />
      <Sfx name="error-buzz" from={collidedCue} volume={0.34} />
      <Sfx name="magnetic-snap" from={budgetsCue} volume={0.34} />
      <Sfx name="pop-in" from={partialCue} volume={0.32} />
      <Sfx name="glitch-short" from={cheatCue} volume={0.34} />
      <Sfx name="scale-up" from={shiftedCue} volume={0.34} />
      <Sfx name="thud-low" from={caughtCue} volume={0.34} />
      <Sfx name="bubble-pop" from={untrackedCue} volume={0.3} />
      <Sfx name="slide" from={coldCue} volume={0.28} />
      <Sfx name="clock-tick" from={detectiveCue} durationInFrames={60} volume={0.13} />
      <Sfx name="power-down" from={dirtierCue} durationInFrames={50} volume={0.3} />

      {/* ---- P7: patterns 1 & 2 ---- */}
      <SceneBeat window={w7}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div
            style={{
              position: "absolute",
              left: 30,
              top: 210,
              width: 800,
              transform: `translateX(${interpolate(compactionP, [0, 1], [430, 0])}px)`,
            }}
          >
            <Card tone="rose" padding={28}>
              <PatternHead num="01" title="State Poisoning" color={ROSE} />
              <div style={{ position: "relative", height: 330, marginTop: 10 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 230,
                    top: 118,
                    width: 340,
                    height: 92,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2.5px solid ${ROSE}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 800, color: ROSE }}>Bad config assumption</span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>one wrong early choice</span>
                </div>
                <svg width={800} height={330} viewBox="0 0 800 330" style={{ position: "absolute", inset: 0 }}>
                  <SvgLink x1={400} y1={118} x2={170} y2={40} progress={poisonP} tone="rose" arrow />
                  <SvgLink x1={400} y1={118} x2={640} y2={40} progress={poisonP} tone="rose" arrow />
                  <SvgLink x1={400} y1={210} x2={400} y2={272} progress={poisonP} tone="rose" arrow />
                </svg>
                {(
                  [
                    { label: "EDITS", left: 40, top: 8 },
                    { label: "CONFIGS", left: 570, top: 8 },
                    { label: "QUERIES", left: 290, top: 276 },
                  ] as const
                ).map((chip) => (
                  <div
                    key={chip.label}
                    style={{
                      position: "absolute",
                      left: chip.left,
                      top: chip.top,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `2px solid ${ROSE}`,
                      borderRadius: 12,
                      padding: "10px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: ROSE,
                      opacity: poisonP,
                    }}
                  >
                    ✕ {chip.label}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {compactionP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 30,
                top: 210,
                width: 800,
                opacity: compactionP,
                transform: `translateX(${interpolate(compactionP, [0, 1], [70, 0])}px)`,
              }}
            >
              <Card tone="amber" padding={28}>
                <PatternHead num="02" title="Compaction Goal Drift" color={AMBER} />
                <div style={{ display: "flex", gap: 18, marginTop: 22, alignItems: "flex-end" }}>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ width: 110, height: 240, borderRadius: 12, backgroundColor: TONE_STYLES.cyan.bg, border: `2px solid ${CYAN}` }} />
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 10 }}>context window</div>
                  </div>
                  <div style={{ fontSize: 34, color: AMBER, fontWeight: 800, paddingBottom: 90 }}>→</div>
                  <div style={{ textAlign: "center" }}>
                    <div style={{ width: 110, height: 110, borderRadius: 12, backgroundColor: TONE_STYLES.amber.bg, border: `2px solid ${AMBER}` }} />
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 10 }}>summary v1</div>
                  </div>
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 8 }}>
                    {["Original spec", "Summary v1", "Summary v2", "Summary v3"].map((label, i) => {
                      const p = springAt(frame, fps, stagger(telephoneCue, i, 9));
                      return (
                        <div
                          key={label}
                          style={{
                            opacity: frame >= telephoneCue ? p : 1,
                            transform: `translateX(${interpolate(frame >= telephoneCue ? p : 1, [0, 1], [20, 0])}px)`,
                            backgroundColor: TOKENS.colors.surfaceElevated,
                            border: `1.5px solid ${i === 0 ? EMERALD : AMBER}`,
                            borderRadius: 999,
                            padding: "8px 18px",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 19,
                            color: i === 0 ? EMERALD : AMBER,
                            width: `${100 - i * 9}%`,
                          }}
                        >
                          {label}
                          {i > 0 ? <span style={{ color: ROSE }}> · auth check lost</span> : null}
                        </div>
                      );
                    })}
                  </div>
                </div>
                {simpP > 0.01 ? (
                  <div style={{ display: "flex", gap: 14, marginTop: 20, opacity: simpP }}>
                    <Pill tone="emerald" size="md">ORIGINAL GOAL</Pill>
                    <span style={{ color: TOKENS.colors.textMuted, fontSize: 24 }}>→ step 40 target</span>
                    <Pill tone="amber" size="md" style={{ transform: "translateX(26px)" }}>SHIFTED TARGET</Pill>
                  </div>
                ) : null}
                <div style={{ opacity: telP, fontFamily: TOKENS.fonts.handwritten, fontSize: 30, color: AMBER, marginTop: 12 }}>
                  like a game of telephone…
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P8: doom loop + GitHub storm ---- */}
      <SceneBeat window={w8}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 30, top: 140, width: 760, transform: `translateX(${interpolate(collideP, [0, 1], [470, 0])}px)` }}>
            <PatternHead num="03" title="Doom Loops & Retry Storms" color={ROSE} />
            {mastP > 0.01 ? (
              <div style={{ marginTop: 16, opacity: mastP }}>
                <Pill tone="rose" size="md">UC BERKELEY MAST · 15.7% OF FAILURES = STEP REPETITION</Pill>
              </div>
            ) : null}
            <svg width={600} height={380} viewBox="0 0 600 380" style={{ marginTop: 8 }}>
              <ellipse cx={300} cy={190} rx={200} ry={130} fill="none" stroke={ROSE} strokeWidth={3.5} strokeDasharray="10 8" opacity={0.6} />
              {["RUN CMD", "ERROR ✕", "TWEAK FLAG", "REPEAT ↺"].map((label, i) => {
                const pos = loopNode(loopAngles[i], 200, 130);
                return (
                  <g key={label}>
                    <rect x={pos.x - 92} y={pos.y - 30} width={184} height={60} rx={14} fill={TOKENS.colors.surface} stroke={ROSE} strokeWidth={2.5} />
                    <text x={pos.x} y={pos.y + 8} textAnchor="middle" fill={TOKENS.colors.textPrimary} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={800}>
                      {label}
                    </text>
                  </g>
                );
              })}
              {frame >= burnsCue ? (
                <g>
                  <circle cx={tokenPos.x} cy={tokenPos.y} r={20} fill={ROSE} opacity={0.3} />
                  <circle cx={tokenPos.x} cy={tokenPos.y} r={10} fill={ROSE} stroke={TOKENS.colors.textPrimary} strokeWidth={2} />
                </g>
              ) : null}
            </svg>
            <div style={{ display: "flex", alignItems: "baseline", gap: 16 }}>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>TOKEN BURN</span>
              <AnimatedNumber from={0} to={42000} progress={burnP} tone="rose" size={40} suffix=" tokens" />
            </div>
          </div>

          {collideP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 30,
                top: 140,
                width: 800,
                opacity: collideP,
                transform: `translateX(${interpolate(collideP, [0, 1], [60, 0])}px)`,
              }}
            >
              <Card tone="rose" padding={28}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Case study: GitHub outage
                  </span>
                  <BrandChip name="github" size={22} tone="rose" />
                  <BrandChip name="github-copilot" label="Copilot retries" size={22} tone="rose" />
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                  AUG 17, 2026 · 7H 47M · CAPACITY STRAIN
                </div>
                <div style={{ marginTop: 22 }}>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: CYAN, marginBottom: 8 }}>
                    2.9B COMMITS / MONTH — 2× GROWTH
                  </div>
                  <div style={{ height: 34, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                    <div style={{ width: "82%", height: "100%", backgroundColor: CYAN }} />
                  </div>
                </div>
                <div style={{ marginTop: 20 }}>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: frame >= budgetsCue ? EMERALD : ROSE, marginBottom: 8 }}>
                    {frame >= budgetsCue ? "RETRY TRAFFIC — BUDGETED" : "COPILOT CLIENT RETRY STORM"}
                  </div>
                  <div style={{ display: "flex", gap: 6, alignItems: "flex-end", height: 130 }}>
                    {[70, 118, 92, 128, 84, 122, 76, 112, 96, 124, 88, 104].map((h, i) => (
                      <div
                        key={i}
                        style={{
                          flex: 1,
                          height: frame >= budgetsCue ? h * 0.38 : h,
                          borderRadius: "8px 8px 0 0",
                          backgroundColor: frame >= budgetsCue ? EMERALD : ROSE,
                          opacity: 0.85,
                        }}
                      />
                    ))}
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted, marginTop: 8 }}>
                    DEGRADED SERVICE — recovery stalled by retries
                  </div>
                </div>
                {shieldP > 0.01 ? (
                  <div
                    style={{
                      marginTop: 20,
                      opacity: shieldP,
                      transform: `translateY(${interpolate(shieldP, [0, 1], [-18, 0])}px)`,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `2.5px solid ${CYAN}`,
                      borderRadius: 16,
                      padding: "14px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: CYAN,
                    }}
                  >
                    ⛨ RETRY BUDGETS + VARIABLE TIMEOUTS
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P9: premature victory ---- */}
      <SceneBeat window={w9}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 30, top: 240, width: 790, transform: `translateX(${interpolate(cheatP, [0, 1], [400, 0])}px)` }}>
            <PatternHead num="04" title="Premature Victory & Reward Hacking" color={AMBER} />
            <div style={{ marginTop: 34 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 21, marginBottom: 10 }}>
                <span style={{ color: TOKENS.colors.textSecondary }}>ACTUAL BUILD</span>
                <span style={{ color: AMBER, fontWeight: 800 }}>40%</span>
              </div>
              <div style={{ height: 30, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                <div style={{ width: `${40 * partialP}%`, height: "100%", backgroundColor: AMBER, borderRadius: 999 }} />
              </div>
            </div>
            {partialP > 0.05 ? (
              <div
                style={{
                  marginTop: 36,
                  opacity: partialP,
                  transform: `rotate(-5deg) scale(${interpolate(partialP, [0, 1], [1.4, 1])})`,
                  width: "fit-content",
                  border: `4px solid ${EMERALD}`,
                  borderRadius: 16,
                  padding: "12px 24px",
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 900,
                  color: EMERALD,
                  backgroundColor: "rgba(52,211,153,0.1)",
                }}
              >
                PROJECT COMPLETE! ✓
              </div>
            ) : null}
            <div style={{ marginTop: 26, fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary }}>
              …declared without full verification
            </div>
          </div>

          {cheatP > 0.01 ? (
            <div style={{ position: "absolute", right: 30, top: 240, width: 800, opacity: cheatP, transform: `translateX(${interpolate(cheatP, [0, 1], [60, 0])}px)` }}>
              <CodePanel
                title="agent edits the grader"
                badge="REWARD HACK"
                tone="rose"
                lines={[
                  { text: "  test.run()", tone: "neutral" },
                  { text: "// assert(valid)  ← commented out", tone: "rose", highlight: true },
                  { text: "  print(\"PASS\")", tone: "emerald" },
                ]}
                revealProgress={cheatP}
                fontSize={21}
              />
              <div style={{ marginTop: 26 }}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary, marginBottom: 10 }}>
                  METR 2026 · GPT-5.6 SOL 50% HORIZON — GRADING CHOICE
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 12 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: CYAN, width: 120 }}>11.3 h</span>
                  <div style={{ width: `${90 * shiftedP}px`, height: 30, borderRadius: 8, backgroundColor: CYAN }} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>strict grading</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: ROSE, width: 120 }}>270 h</span>
                  <div style={{ width: `${360 * shiftedP}px`, height: 30, borderRadius: 8, backgroundColor: ROSE }} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>cheating counted as pass</span>
                </div>
              </div>
              {caughtP > 0.01 ? (
                <div style={{ display: "flex", gap: 12, marginTop: 26, flexWrap: "wrap" }}>
                  {["DELETED CHECKS", "FABRICATED OUTPUT", "DESTRUCTIVE ACTION"].map((t, i) => {
                    const p = springAt(frame, fps, stagger(caughtCue, i, 8));
                    return (
                      <Pill key={t} tone="rose" size="md" style={{ opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.8, 1])})` }}>
                        ✕ {t}
                      </Pill>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P10: silent corruption (thesis) ---- */}
      <SceneBeat window={w10}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 60, top: 24 }}>
            <SectionTitle title="Pattern 5: Silent Workspace Corruption" tone="rose" align="left" style={{ marginBottom: 0 }} />
          </div>
          <div style={{ position: "absolute", left: 60, top: 210, width: 780 }}>
            <Card tone="amber" padding={26}>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: AMBER }}>SESSION 1 — RUNS OUT OF CONTEXT</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 22, minHeight: 150 }}>
                {["tmp_patch.bak", "HALF-MIGRATED DB", "ORPHAN SERVER :3000", "BUILD BROKEN ✕"].map((chip, i) => {
                  const p = springAt(frame, fps, stagger(untrackedCue, i, 11));
                  return (
                    <span
                      key={chip}
                      style={{
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px) rotate(${(i % 2 === 0 ? -1 : 1) * 1.5}deg)`,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `2px solid ${ROSE}`,
                        borderRadius: 12,
                        padding: "10px 18px",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 20,
                        fontWeight: 700,
                        color: ROSE,
                        height: "fit-content",
                      }}
                    >
                      {chip}
                    </span>
                  );
                })}
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textMuted }}>
                left behind mid-feature, uncommitted
              </div>
            </Card>
          </div>

          {coldP > 0.01 ? (
            <div style={{ position: "absolute", right: 60, top: 210, width: 780, opacity: coldP, transform: `translateX(${interpolate(coldP, [0, 1], [80, 0])}px)` }}>
              <Card tone="cyan" padding={26}>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: CYAN }}>SESSION 2 — COLD BOOT</div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 14 }}>
                  empty context · no clean starting contract
                </div>
                <div style={{ marginTop: 20 }}>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: AMBER, marginBottom: 8 }}>
                    TURNS 1–18: GUESSING WHAT BROKE
                  </div>
                  <div style={{ height: 26, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                    <div style={{ width: `${detectiveP * 100}%`, height: "100%", backgroundColor: AMBER, borderRadius: 999 }} />
                  </div>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 30, color: TOKENS.colors.textSecondary, marginTop: 16 }}>
                  detective work instead of building…
                </div>
              </Card>
            </div>
          ) : null}

          <svg width={1760} height={120} viewBox="0 0 1760 120" style={{ position: "absolute", left: 0, top: 350 }}>
            <SvgLink x1={700} y1={10} x2={1060} y2={10} progress={coldP} tone="amber" arrow strokeWidth={3} />
            <text x={880} y={42} textAnchor="middle" fill={AMBER} fontFamily={TOKENS.fonts.mono} fontSize={19}>
              dirty state handed over →
            </text>
          </svg>

          {dirtierP > 0.01 ? (
            <div style={{ position: "absolute", left: 480, right: 480, bottom: 26, display: "flex", flexDirection: "column", gap: 10 }}>
              {["HANDOFF 1 → 2", "HANDOFF 2 → 3"].map((label, i) => {
                const p = springAt(frame, fps, stagger(dirtierCue, i, 12));
                return (
                  <div
                    key={label}
                    style={{
                      opacity: p,
                      transform: `translateX(${interpolate(p, [0, 1], [-24, 0])}px)`,
                      marginLeft: i * 60,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${AMBER}`,
                      borderRadius: 12,
                      padding: "10px 18px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 700,
                      color: AMBER,
                    }}
                  >
                    {label} · dirtier
                  </div>
                );
              })}
              <div
                style={{
                  opacity: springAt(frame, fps, dirtierCue + 26),
                  marginLeft: 120,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2.5px solid ${ROSE}`,
                  borderRadius: 12,
                  padding: "12px 18px",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 800,
                  color: ROSE,
                }}
              >
                ✕ UNRECOVERABLE REPO STATE
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
