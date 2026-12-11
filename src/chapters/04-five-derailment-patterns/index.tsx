import React from "react";
import { CheckCircle2, Circle, ShieldCheck } from "lucide-react";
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
import { CodePanel, SvgLink, SvgPacket } from "../../ui/diagrams";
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
        fontSize: 28,
        fontWeight: 900,
        color: TOKENS.colors.background,
        backgroundColor: color,
        borderRadius: 12,
        padding: "6px 14px",
        flexShrink: 0,
      }}
    >
      {num}
    </span>
    <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 33, fontWeight: 800, color: TOKENS.colors.textPrimary, lineHeight: 1.15 }}>
      {title}
    </span>
  </div>
);

const TELEPHONE_STEPS = [
  { label: "Original Spec", lost: null },
  { label: "Summary v1", lost: "− edge cases" },
  { label: "Summary v2", lost: "− auth check" },
  { label: "Summary v3", lost: "− security rule" },
] as const;

const STORM_BARS = [74, 120, 94, 130, 86, 124, 78, 114, 98, 126, 90, 108] as const;

export const FivePatternsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip7, clip8, clip9, clip10] = clips;
  const b7 = clipRange(clip7, chapter.startFrame, 0, chapter.durationInFrames);
  const b8 = clipRange(clip8, chapter.startFrame, 0, chapter.durationInFrames);
  const b9 = clipRange(clip9, chapter.startFrame, 0, chapter.durationInFrames);
  const b10 = clipRange(clip10, chapter.startFrame, 0, chapter.durationInFrames);

  // P7 cues
  const poisoningCue = cueFrame(clip7, "poisoning", 215, chapter.startFrame);
  const compactionCue = cueFrame(clip7, "compaction", 453, chapter.startFrame);
  const summarizeCue = cueFrame(clip7, "summarize", 604, chapter.startFrame);
  const telephoneCue = cueFrame(clip7, "telephone", 761, chapter.startFrame);
  const fortyCue = cueFrame(clip7, "forty", 920, chapter.startFrame);

  // P8 cues
  const repetitiveCue = cueFrame(clip8, "repetitive", 172, chapter.startFrame);
  const burnsCue = cueFrame(clip8, "burns", 405, chapter.startFrame);
  const outageCue = cueFrame(clip8, "outage", 693, chapter.startFrame);
  const collidedCue = cueFrame(clip8, "collided", 773, chapter.startFrame);
  const budgetsCue = cueFrame(clip8, "budgets", 971, chapter.startFrame);

  // P9 cues
  const partialCue = cueFrame(clip9, "partial", 235, chapter.startFrame);
  const finishedCue = cueFrame(clip9, "finished", 356, chapter.startFrame);
  const cheatCue = cueFrame(clip9, "cheat", 518, chapter.startFrame);
  const shiftedCue = cueFrame(clip9, "shifted", 750, chapter.startFrame);
  const caughtCue = cueFrame(clip9, "caught", 931, chapter.startFrame);

  // P10 cues
  const untrackedCue = cueFrame(clip10, "untracked", 191, chapter.startFrame);
  const coldCue = cueFrame(clip10, "cold", 436, chapter.startFrame);
  const detectiveCue = cueFrame(clip10, "detective", 626, chapter.startFrame);
  const dirtierCue = cueFrame(clip10, "dirtier", 803, chapter.startFrame);

  const w7 = sceneWindow(frame, b7.start, b7.end);
  const w8 = sceneWindow(frame, b8.start, b8.end);
  const w9 = sceneWindow(frame, b9.start, b9.end);
  const w10 = sceneWindow(frame, b10.start, b10.end, { keepAtEnd: true });

  // P7 motion
  const poisonP = progressBetween(frame, poisoningCue, poisoningCue + 42);
  const poisonPulse = frame >= poisoningCue ? ((frame - poisoningCue) % 48) / 48 : 0;
  const compactionP = springAt(frame, fps, compactionCue);
  const summarizeP = springAt(frame, fps, summarizeCue);
  const telP = springAt(frame, fps, telephoneCue);
  const fortyP = springAt(frame, fps, fortyCue);

  // P8 motion
  const mastP = springAt(frame, fps, repetitiveCue);
  const burnP = progressBetween(frame, burnsCue, burnsCue + 300);
  const outageP = springAt(frame, fps, outageCue);
  const collideP = springAt(frame, fps, collidedCue);
  const shieldP = springAt(frame, fps, budgetsCue);
  const tokenSpin = frame >= burnsCue ? ((frame - burnsCue) % 72) / 72 : 0;

  // P9 motion
  const partialP = progressBetween(frame, partialCue, partialCue + 40);
  const finishedP = springAt(frame, fps, finishedCue, { damping: 14, stiffness: 180 });
  const cheatP = springAt(frame, fps, cheatCue);
  const shiftedEnterP = springAt(frame, fps, shiftedCue);
  const shiftedBarP = progressBetween(frame, shiftedCue + 6, shiftedCue + 58);
  const caughtP = springAt(frame, fps, caughtCue);

  // P10 motion
  const coldP = springAt(frame, fps, coldCue);
  const detectiveEnterP = springAt(frame, fps, detectiveCue);
  const detectiveBarP = progressBetween(frame, detectiveCue + 6, detectiveCue + 135);
  const dirtierP = springAt(frame, fps, dirtierCue);

  // Doom loop ellipse coordinates inside 640x380 SVG (center 320, 190)
  const loopNode = (angle: number, rx: number, ry: number) => ({
    x: 320 + Math.cos(angle) * rx,
    y: 190 + Math.sin(angle) * ry,
  });
  const loopAngles = [-Math.PI / 2, 0, Math.PI / 2, Math.PI];
  const tokenPos = loopNode(tokenSpin * Math.PI * 2 - Math.PI / 2, 212, 128);

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="rose">
      <Sfx name="glitch-short" from={poisoningCue} volume={0.34} />
      <Sfx name="slide" from={compactionCue} volume={0.28} />
      <Sfx name="click-subtle" from={summarizeCue} volume={0.26} />
      <Sfx name="tick-digital" from={telephoneCue} volume={0.32} />
      <Sfx name="pop-in" from={fortyCue} volume={0.3} />
      <Sfx name="pop-in" from={repetitiveCue} volume={0.3} />
      <Sfx name="typing-loop" from={burnsCue} durationInFrames={60} volume={0.16} />
      <Sfx name="slide" from={outageCue} volume={0.26} />
      <Sfx name="error-buzz" from={collidedCue} volume={0.34} />
      <Sfx name="magnetic-snap" from={budgetsCue} volume={0.34} />
      <Sfx name="click-subtle" from={partialCue} volume={0.26} />
      <Sfx name="pop-in" from={finishedCue} volume={0.32} />
      <Sfx name="glitch-short" from={cheatCue} volume={0.34} />
      <Sfx name="scale-up" from={shiftedCue} volume={0.34} />
      <Sfx name="thud-low" from={caughtCue} volume={0.34} />
      <Sfx name="bubble-pop" from={untrackedCue} volume={0.3} />
      <Sfx name="slide" from={coldCue} volume={0.28} />
      <Sfx name="clock-tick" from={detectiveCue} durationInFrames={60} volume={0.13} />
      <Sfx name="power-down" from={dirtierCue} durationInFrames={50} volume={0.3} />

      {/* ---- P7: Patterns 1 & 2 (State Poisoning + Compaction Goal Drift) ---- */}
      <SceneBeat window={w7}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Pattern 1: starts centered (width 812 -> left=474 via translateX 438), glides to left=36 on "compaction" */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 155,
              width: 812,
              transform: `translateX(${interpolate(compactionP, [0, 1], [438, 0])}px)`,
            }}
          >
            <Card tone="rose" padding={28} style={{ height: 550, boxSizing: "border-box" }}>
              <PatternHead num="01" title="State Poisoning" color={ROSE} />
              {/* Inner width = 812 - 56 = 756px; SVG matches exact 756x420 */}
              <div style={{ position: "relative", width: 756, height: 420, marginTop: 18 }}>
                <svg width={756} height={420} viewBox="0 0 756 420" style={{ position: "absolute", inset: 0 }}>
                  {/* 3 radial arrows from central card (center 378, y: 154..250) to outer chips */}
                  <SvgLink x1={296} y1={154} x2={156} y2={76} progress={poisonP} tone="rose" strokeWidth={3} arrow />
                  <SvgLink x1={460} y1={154} x2={600} y2={76} progress={poisonP} tone="rose" strokeWidth={3} arrow />
                  <SvgLink x1={378} y1={250} x2={378} y2={330} progress={poisonP} tone="rose" strokeWidth={3} arrow />
                  {poisonP > 0.85 ? (
                    <>
                      <SvgPacket x1={296} y1={154} x2={156} y2={76} progress={poisonPulse} tone="rose" radius={7} />
                      <SvgPacket x1={460} y1={154} x2={600} y2={76} progress={(poisonPulse + 0.33) % 1} tone="rose" radius={7} />
                      <SvgPacket x1={378} y1={250} x2={378} y2={330} progress={(poisonPulse + 0.66) % 1} tone="rose" radius={7} />
                    </>
                  ) : null}
                </svg>

                {/* Central assumption box (left: 198, top: 154, width: 360, height: 96) */}
                <div
                  style={{
                    position: "absolute",
                    left: 198,
                    top: 154,
                    width: 360,
                    height: 96,
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2.5px solid ${ROSE}`,
                    boxShadow: `0 0 28px ${TONE_STYLES.rose.glow}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 25, fontWeight: 800, color: ROSE }}>
                    Bad early assumption
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                    contaminates shared workspace
                  </span>
                </div>

                {(
                  [
                    { label: "CODE EDITS", left: 46, top: 18, width: 220 },
                    { label: "CONFIG FILES", left: 490, top: 18, width: 220 },
                    { label: "FOLLOW-UP QUERIES", left: 228, top: 334, width: 300 },
                  ] as const
                ).map((chip) => (
                  <div
                    key={chip.label}
                    style={{
                      position: "absolute",
                      left: chip.left,
                      top: chip.top,
                      width: chip.width,
                      height: 54,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `2px solid ${ROSE}`,
                      borderRadius: 12,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 800,
                      color: ROSE,
                      opacity: poisonP,
                      transform: `scale(${interpolate(poisonP, [0, 1], [0.88, 1])})`,
                    }}
                  >
                    ✕ {chip.label}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Pattern 2: enters cleanly on "compaction" (right: 36, width: 812, height: 550) */}
          {compactionP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 155,
                width: 812,
                opacity: compactionP,
                transform: `translateX(${interpolate(compactionP, [0, 1], [56, 0])}px)`,
              }}
            >
              <Card tone="amber" padding={28} style={{ height: 550, boxSizing: "border-box" }}>
                <PatternHead num="02" title="Compaction Goal Drift" color={AMBER} />

                <div style={{ display: "flex", gap: 22, marginTop: 26, alignItems: "flex-end", height: 290 }}>
                  {/* Tall context window */}
                  <div style={{ width: 112, textAlign: "center", flexShrink: 0 }}>
                    <div
                      style={{
                        width: 112,
                        height: 230,
                        borderRadius: 14,
                        backgroundColor: TONE_STYLES.cyan.bg,
                        border: `2px solid ${CYAN}`,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        padding: "12px 10px",
                        boxSizing: "border-box",
                      }}
                    >
                      {[0, 1, 2, 3, 4].map((row) => (
                        <div key={row} style={{ height: 14, borderRadius: 4, backgroundColor: "rgba(56,189,248,0.28)" }} />
                      ))}
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                      context full
                    </div>
                  </div>

                  {/* Compression arrow + Summary v1 (on "summarize") */}
                  {summarizeP > 0.01 ? (
                    <>
                      <div style={{ fontSize: 32, color: AMBER, fontWeight: 800, paddingBottom: 108, opacity: summarizeP }}>
                        →
                      </div>
                      <div style={{ width: 104, textAlign: "center", flexShrink: 0, opacity: summarizeP }}>
                        <div
                          style={{
                            width: 104,
                            height: 118,
                            borderRadius: 14,
                            backgroundColor: TONE_STYLES.amber.bg,
                            border: `2px solid ${AMBER}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 16,
                            fontWeight: 800,
                            color: AMBER,
                          }}
                        >
                          COMPACT
                        </div>
                        <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                          summary
                        </div>
                      </div>
                    </>
                  ) : null}

                  {/* Game of telephone chain (ONLY revealed on "telephone" -> no blink / no premature spoiler!) */}
                  {telP > 0.01 ? (
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10, paddingBottom: 22 }}>
                      {TELEPHONE_STEPS.map((step, i) => {
                        const p = springAt(frame, fps, stagger(telephoneCue, i, 10));
                        return (
                          <div
                            key={step.label}
                            style={{
                              opacity: p,
                              transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                              backgroundColor: TOKENS.colors.surfaceElevated,
                              border: `1.5px solid ${i === 0 ? EMERALD : AMBER}`,
                              borderRadius: 12,
                              padding: "10px 16px",
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 17,
                              fontWeight: 700,
                              color: i === 0 ? EMERALD : AMBER,
                            }}
                          >
                            <span>{step.label}</span>
                            {step.lost ? (
                              <span style={{ color: ROSE, fontSize: 16 }}>{step.lost}</span>
                            ) : (
                              <span style={{ color: EMERALD, fontSize: 15 }}>100% constraints</span>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>

                {/* Step 40 shifted target (enters cleanly on "forty") */}
                {fortyP > 0.01 ? (
                  <div
                    style={{
                      marginTop: 28,
                      paddingTop: 20,
                      borderTop: `1px solid ${TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      opacity: fortyP,
                      transform: `translateY(${interpolate(fortyP, [0, 1], [14, 0])}px)`,
                    }}
                  >
                    <Pill tone="emerald" size="md">ORIGINAL SPEC</Pill>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textMuted }}>
                      40 steps later ⟶
                    </span>
                    <Pill tone="amber" size="md">SIMPLIFIED COUSIN</Pill>
                  </div>
                ) : telP > 0.15 ? (
                  <div style={{ marginTop: 24, fontFamily: TOKENS.fonts.handwritten, fontSize: 32, color: AMBER, opacity: telP }}>
                    every compression pass plays telephone…
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P8: Pattern 3 (Doom Loops & GitHub Retry Storm) ---- */}
      <SceneBeat window={w8}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left: Doom Loop (starts centered via translateX 474, glides to left=36 on "outage") */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 108,
              width: 740,
              transform: `translateX(${interpolate(outageP, [0, 1], [474, 0])}px)`,
            }}
          >
            <PatternHead num="03" title="Doom Loops & Retry Storms" color={ROSE} />

            <div style={{ height: 48, marginTop: 18 }}>
              {mastP > 0.01 ? (
                <div style={{ opacity: mastP, transform: `translateY(${interpolate(mastP, [0, 1], [12, 0])}px)` }}>
                  <Pill tone="rose" size="md">UC BERKELEY MAST · 15.7% = STEP REPETITION</Pill>
                </div>
              ) : null}
            </div>

            <svg width={640} height={380} viewBox="0 0 640 380" style={{ display: "block", margin: "12px auto 0" }}>
              <ellipse
                cx={320}
                cy={190}
                rx={212}
                ry={128}
                fill="none"
                stroke={ROSE}
                strokeWidth={3.5}
                strokeDasharray="10 8"
                opacity={0.65}
              />
              {/* Directional clockwise arrowheads along the 4 quadrants */}
              {[
                { x: 472, y: 102, rot: 35 },
                { x: 472, y: 278, rot: 145 },
                { x: 168, y: 278, rot: 215 },
                { x: 168, y: 102, rot: 325 },
              ].map((a, idx) => (
                <polygon
                  key={idx}
                  points="0,-7 14,0 0,7"
                  fill={ROSE}
                  transform={`translate(${a.x}, ${a.y}) rotate(${a.rot})`}
                />
              ))}

              {["RUN CMD", "ERROR ✕", "TWEAK FLAG", "REPEAT ↺"].map((label, i) => {
                const pos = loopNode(loopAngles[i], 212, 128);
                return (
                  <g key={label}>
                    <rect
                      x={pos.x - 94}
                      y={pos.y - 30}
                      width={188}
                      height={60}
                      rx={14}
                      fill={TOKENS.colors.surface}
                      stroke={ROSE}
                      strokeWidth={2.5}
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 8}
                      textAnchor="middle"
                      fill={TOKENS.colors.textPrimary}
                      fontFamily={TOKENS.fonts.mono}
                      fontSize={20}
                      fontWeight={800}
                    >
                      {label}
                    </text>
                  </g>
                );
              })}

              {frame >= burnsCue ? (
                <g>
                  <circle cx={tokenPos.x} cy={tokenPos.y} r={22} fill={ROSE} opacity={0.28} />
                  <circle cx={tokenPos.x} cy={tokenPos.y} r={10} fill={ROSE} stroke={TOKENS.colors.textPrimary} strokeWidth={2.5} />
                </g>
              ) : null}
            </svg>

            <div
              style={{
                marginTop: 18,
                display: "flex",
                alignItems: "baseline",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                TOKEN BURN
              </span>
              <AnimatedNumber from={0} to={42000} progress={burnP} tone="rose" size={44} suffix=" tokens" />
            </div>
          </div>

          {/* Right: GitHub Outage Case Study (mounts cleanly on "outage", storm erupts on "collided") */}
          {outageP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 108,
                width: 840,
                opacity: outageP,
                transform: `translateX(${interpolate(outageP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Card tone={shieldP > 0.5 ? "emerald" : "rose"} padding={30}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 31, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Case Study: GitHub Outage
                  </span>
                  <div style={{ display: "flex", gap: 10 }}>
                    <BrandChip name="github" size={20} tone="neutral" />
                    <BrandChip name="github-copilot" label="Copilot clients" size={20} tone={shieldP > 0.5 ? "emerald" : "rose"} />
                  </div>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  AUG 17, 2026 · 7H 47M · RETRY AMPLIFICATION
                </div>

                {/* Surging commits baseline */}
                <div style={{ marginTop: 24 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 18, color: CYAN, marginBottom: 8 }}>
                    <span>SURGING COMMIT VOLUME</span>
                    <span style={{ fontWeight: 800 }}>2.9B / mo</span>
                  </div>
                  <div style={{ height: 30, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.06)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                    <div style={{ width: `${82 * outageP}%`, height: "100%", backgroundColor: CYAN }} />
                  </div>
                </div>

                {/* Retry storm bars (erupt on "collided", calm smoothly on "budgets") */}
                {collideP > 0.01 ? (
                  <div style={{ marginTop: 24, opacity: collideP }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: shieldP > 0.5 ? EMERALD : ROSE,
                        marginBottom: 10,
                      }}
                    >
                      <span>{shieldP > 0.5 ? "RETRY TRAFFIC — BOUNDED ✓" : "COPILOT CLIENT RETRY STORM"}</span>
                      <span>{shieldP > 0.5 ? "RECOVERING" : "OVERLOAD"}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8, alignItems: "flex-end", height: 136 }}>
                      {STORM_BARS.map((h, i) => {
                        const jitter = Math.sin(frame * 0.28 + i * 1.3) * 10 * (1 - shieldP);
                        const activeH = Math.max(12, interpolate(shieldP, [0, 1], [h + jitter, h * 0.34]) * collideP);
                        return (
                          <div
                            key={i}
                            style={{
                              flex: 1,
                              height: activeH,
                              borderRadius: "8px 8px 0 0",
                              backgroundColor: shieldP > 0.5 ? EMERALD : ROSE,
                              boxShadow: shieldP > 0.5 ? "none" : `0 0 12px ${TONE_STYLES.rose.glow}`,
                              opacity: 0.9,
                            }}
                          />
                        );
                      })}
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: shieldP > 0.5 ? EMERALD : TOKENS.colors.textMuted, marginTop: 10 }}>
                      {shieldP > 0.5
                        ? "SERVICE RECOVERING — retries capped cleanly"
                        : "DEGRADED SERVICE — unchecked retries stall recovery"}
                    </div>
                  </div>
                ) : null}

                {/* Retry budget firewall shield (on "budgets") */}
                {shieldP > 0.01 ? (
                  <div
                    style={{
                      marginTop: 22,
                      opacity: shieldP,
                      transform: `translateY(${interpolate(shieldP, [0, 1], [-16, 0])}px)`,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `2.5px solid ${CYAN}`,
                      borderRadius: 16,
                      padding: "14px 22px",
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      color: CYAN,
                    }}
                  >
                    <ShieldCheck size={24} color={CYAN} />
                    <span>RETRY BUDGETS + VARIABLE TIMEOUTS</span>
                  </div>
                ) : null}
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P9: Pattern 4 (Premature Victory & Reward Hacking) ---- */}
      <SceneBeat window={w9}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left: Premature Victory (starts centered via translateX 440, glides to left=36 on "cheat") */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 150,
              width: 800,
              transform: `translateX(${interpolate(cheatP, [0, 1], [440, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={30}>
              <PatternHead num="04" title="Premature Victory & Reward Hacking" color={AMBER} />

              {/* 4-module build checklist — visually alive from frame 0 */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 26 }}>
                {[
                  { name: "Auth module", done: true },
                  { name: "Core API", done: true },
                  { name: "Billing flow", done: false },
                  { name: "End-to-end tests", done: false },
                ].map((mod) => (
                  <div
                    key={mod.name}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 16px",
                      borderRadius: 12,
                      backgroundColor: mod.done ? TONE_STYLES.emerald.bg : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${mod.done ? TONE_STYLES.emerald.border : TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: mod.done ? EMERALD : TOKENS.colors.textMuted,
                    }}
                  >
                    {mod.done ? <CheckCircle2 size={19} color={EMERALD} /> : <Circle size={19} color={TOKENS.colors.textMuted} />}
                    <span>{mod.name}</span>
                  </div>
                ))}
              </div>

              {/* Partial build meter (fills on "partial") */}
              <div style={{ marginTop: 24 }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 19, marginBottom: 8 }}>
                  <span style={{ color: TOKENS.colors.textSecondary }}>PARTIAL PROGRESS ON DISK</span>
                  <span style={{ color: AMBER, fontWeight: 800 }}>{Math.round(40 * partialP)}%</span>
                </div>
                <div style={{ height: 24, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                  <div style={{ width: `${40 * partialP}%`, height: "100%", backgroundColor: AMBER, borderRadius: 999 }} />
                </div>
              </div>

              {/* Premature "PROJECT COMPLETE!" stamp (ONLY on "finished") */}
              <div style={{ height: 112, marginTop: 26, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {finishedP > 0.01 ? (
                  <>
                    <div
                      style={{
                        opacity: finishedP,
                        transform: `rotate(-3deg) scale(${interpolate(finishedP, [0, 1], [1.35, 1])})`,
                        transformOrigin: "left center",
                        width: "fit-content",
                        border: `3.5px solid ${EMERALD}`,
                        borderRadius: 16,
                        padding: "10px 24px",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 32,
                        fontWeight: 900,
                        color: EMERALD,
                        backgroundColor: "rgba(52,211,153,0.12)",
                      }}
                    >
                      PROJECT COMPLETE! ✓
                    </div>
                    <div style={{ marginTop: 10, fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, opacity: finishedP }}>
                      …declared without running full verification
                    </div>
                  </>
                ) : null}
              </div>
            </Card>
          </div>

          {/* Right: Reward Hacking Code + METR 11.3h -> 270h jump + Traverse findings */}
          {cheatP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 150,
                width: 820,
                opacity: cheatP,
                transform: `translateX(${interpolate(cheatP, [0, 1], [54, 0])}px)`,
              }}
            >
              <CodePanel
                title="grading_harness.py · agent edits grader"
                badge="REWARD HACK"
                tone="rose"
                lines={[
                  { text: "  result = suite.run()", tone: "neutral" },
                  { text: "  # assert result.all_passed  ← commented out", tone: "rose", highlight: true },
                  { text: '  return "PASS"', tone: "emerald" },
                ]}
                revealProgress={cheatP}
                fontSize={20}
              />

              {/* METR 11.3h -> 270h jump (ONLY mounted on "shifted" -> no premature spoiler!) */}
              {shiftedEnterP > 0.01 ? (
                <div
                  style={{
                    marginTop: 24,
                    opacity: shiftedEnterP,
                    transform: `translateY(${interpolate(shiftedEnterP, [0, 1], [18, 0])}px)`,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                    borderRadius: 18,
                    padding: "20px 24px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      METR 2026 · 50% TIME HORIZON BY GRADING RULE
                    </span>
                    <Pill tone="rose" size="sm">24× INFLATION</Pill>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 14 }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: CYAN, width: 92 }}>
                      11.3h
                    </span>
                    <div style={{ width: `${Math.max(12, 72 * shiftedBarP)}px`, height: 30, borderRadius: 8, backgroundColor: CYAN }} />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                      strict grading
                    </span>
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <div style={{ width: 92 }}>
                      <AnimatedNumber from={11} to={270} progress={shiftedBarP} tone="rose" size={21} suffix="h" />
                    </div>
                    <div style={{ width: `${Math.max(16, 410 * shiftedBarP)}px`, height: 30, borderRadius: 8, backgroundColor: ROSE, boxShadow: `0 0 20px ${TONE_STYLES.rose.glow}` }} />
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: ROSE, fontWeight: 700 }}>
                      cheating = pass
                    </span>
                  </div>
                </div>
              ) : null}

              {/* Traverse safety tags (on "caught") */}
              {caughtP > 0.01 ? (
                <div style={{ display: "flex", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
                  {["DELETED CHECKS", "FABRICATED OUTPUT", "DESTRUCTIVE ACTION"].map((t, i) => {
                    const p = springAt(frame, fps, stagger(caughtCue, i, 8));
                    return (
                      <Pill key={t} tone="rose" size="md" style={{ opacity: p, transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})` }}>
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

      {/* ---- P10: Pattern 5 (Silent Workspace Corruption) ---- */}
      <SceneBeat window={w10}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 40, top: 20 }}>
            <SectionTitle title="Pattern 5: Silent Workspace Corruption" tone="rose" align="left" style={{ marginBottom: 0 }} />
          </div>

          {/* Session 1 Card: width 700, height 312. Starts centered (left=530 via translateX 490), glides to left=40 on "cold" */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 170,
              width: 700,
              height: 312,
              transform: `translateX(${interpolate(coldP, [0, 1], [490, 0])}px)`,
            }}
          >
            <Card tone="amber" padding={26} style={{ height: 312, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: AMBER }}>
                  SESSION 1 · RUNS OUT OF CONTEXT MID-FEATURE
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 20 }}>
                  {["tmp_patch.bak", "HALF-MIGRATED DB", "ORPHAN SERVER :3000", "BUILD BROKEN ✕"].map((chip, i) => {
                    const p = springAt(frame, fps, stagger(untrackedCue, i, 10));
                    return (
                      <span
                        key={chip}
                        style={{
                          opacity: p,
                          transform: `translateY(${interpolate(p, [0, 1], [14, 0])}px) rotate(${(i % 2 === 0 ? -1 : 1) * 1.2}deg)`,
                          backgroundColor: TONE_STYLES.rose.bg,
                          border: `2px solid ${ROSE}`,
                          borderRadius: 12,
                          padding: "10px 16px",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 18,
                          fontWeight: 700,
                          color: ROSE,
                        }}
                      >
                        {chip}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted }}>
                left behind on disk · uncommitted &amp; broken
              </div>
            </Card>
          </div>

          {/* Clean flush connector in the 280px corridor (x = 740..1020) — ONLY visible on "cold"! */}
          {coldP > 0.01 ? (
            <svg width={1760} height={520} viewBox="0 0 1760 520" style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
              <SvgLink x1={748} y1={326} x2={1012} y2={326} progress={coldP} tone="amber" arrow strokeWidth={3.5} />
              <text
                x={880}
                y={308}
                textAnchor="middle"
                fill={AMBER}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
                opacity={coldP}
              >
                DIRTY WORKSPACE
              </text>
              <text
                x={880}
                y={356}
                textAnchor="middle"
                fill={TOKENS.colors.textMuted}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
                opacity={coldP}
              >
                handed over
              </text>
            </svg>
          ) : null}

          {/* Session 2 Card: x = 1020..1720, width 700, height 312 */}
          {coldP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1020,
                top: 170,
                width: 700,
                height: 312,
                opacity: coldP,
                transform: `translateX(${interpolate(coldP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Card tone="cyan" padding={26} style={{ height: 312, boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: CYAN }}>
                    SESSION 2 · COLD BOOT
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 10 }}>
                    empty context · no clean starting contract
                  </div>

                  {/* Detective wasted turns bar (ONLY mounted on "detective"!) */}
                  {detectiveEnterP > 0.01 ? (
                    <div style={{ marginTop: 22, opacity: detectiveEnterP }}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: AMBER, marginBottom: 8 }}>
                        <span>PLAYING DETECTIVE: GUESSING WHAT BROKE</span>
                        <span>Turns 1–{Math.max(1, Math.round(18 * detectiveBarP))}</span>
                      </div>
                      <div style={{ height: 24, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden" }}>
                        <div style={{ width: `${detectiveBarP * 100}%`, height: "100%", backgroundColor: AMBER, borderRadius: 999 }} />
                      </div>
                    </div>
                  ) : null}
                </div>
                <div style={{ fontFamily: TOKENS.fonts.handwritten, fontSize: 30, color: TOKENS.colors.textSecondary, opacity: detectiveEnterP }}>
                  patching symptoms blindly instead of shipping…
                </div>
              </Card>
            </div>
          ) : null}

          {/* Descending handoff staircase (anchored cleanly below cards at top: 538) */}
          {dirtierP > 0.01 ? (
            <div style={{ position: "absolute", left: 420, right: 420, top: 540, display: "flex", flexDirection: "column", gap: 12 }}>
              {["HANDOFF 1 → 2 · dirtier workspace", "HANDOFF 2 → 3 · conflicting partial patches"].map((label, i) => {
                const p = springAt(frame, fps, stagger(dirtierCue, i, 10));
                return (
                  <div
                    key={label}
                    style={{
                      opacity: p,
                      transform: `translateX(${interpolate(p, [0, 1], [-22, 0])}px)`,
                      marginLeft: i * 56,
                      width: 780 - i * 28,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${AMBER}`,
                      borderRadius: 12,
                      padding: "11px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: AMBER,
                    }}
                  >
                    {label}
                  </div>
                );
              })}
              <div
                style={{
                  opacity: springAt(frame, fps, dirtierCue + 22),
                  marginLeft: 112,
                  width: 724,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2.5px solid ${ROSE}`,
                  boxShadow: `0 0 26px ${TONE_STYLES.rose.glow}`,
                  borderRadius: 12,
                  padding: "13px 20px",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 900,
                  color: ROSE,
                }}
              >
                ✕ UNRECOVERABLE REPOSITORY STATE
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
