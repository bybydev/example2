import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Check, Lock, Mail, CreditCard, Globe } from "lucide-react";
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
import { AnimatedNumber, Pill, SceneBeat } from "../../ui/primitives";
import { CodePanel, NodeBox, SvgLink } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

export const DistributedSystemsFixesChapter: React.FC<ChapterComponentProps> = ({
  chapter,
  clips,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip13, clip14, clip15, clip16] = clips;
  const b13 = clipRange(clip13, chapter.startFrame, 0, chapter.durationInFrames);
  const b14 = clipRange(clip14, chapter.startFrame, 0, chapter.durationInFrames);
  const b15 = clipRange(clip15, chapter.startFrame, 0, chapter.durationInFrames);
  const b16 = clipRange(clip16, chapter.startFrame, 0, chapter.durationInFrames);

  const externalizingCue = cueFrame(clip13, "externalizing", 293, chapter.startFrame);
  const initializerCue = cueFrame(clip13, "initializer", 485, chapter.startFrame);
  const failingCue = cueFrame(clip13, "failing", 728, chapter.startFrame);
  const changeCue = cueFrame(clip13, "change", 958, chapter.startFrame);

  const decouplingCue = cueFrame(clip14, "decoupling", 47, chapter.startFrame);
  const tanglesCue = cueFrame(clip14, "tangles", 455, chapter.startFrame);
  const disposableCue = cueFrame(clip14, "disposable", 721, chapter.startFrame);
  const commitsCue = cueFrame(clip14, "commits", 971, chapter.startFrame);

  const separatesCue = cueFrame(clip15, "separates", 39, chapter.startFrame);
  const probesCue = cueFrame(clip15, "probes", 441, chapter.startFrame);
  const compactCue = cueFrame(clip15, "compact", 676, chapter.startFrame);
  const selectionCue = cueFrame(clip15, "selection", 773, chapter.startFrame);

  const borrowCue = cueFrame(clip16, "borrow", 53, chapter.startFrame);
  const escalationCue = cueFrame(clip16, "escalation", 356, chapter.startFrame);
  const tripCue = cueFrame(clip16, "trip", 538, chapter.startFrame);
  const keysCue = cueFrame(clip16, "keys", 810, chapter.startFrame);

  const w13 = sceneWindow(frame, b13.start, b13.end);
  const w14 = sceneWindow(frame, b14.start, b14.end);
  const w15 = sceneWindow(frame, b15.start, b15.end);
  const w16 = sceneWindow(frame, b16.start, b16.end, { keepAtEnd: true });

  const extP = springAt(frame, fps, externalizingCue);
  const initP = springAt(frame, fps, initializerCue);
  const failP = springAt(frame, fps, failingCue);
  const changeP = springAt(frame, fps, changeCue);
  const verified = frame >= changeCue;

  const decP = springAt(frame, fps, decouplingCue);
  const tanglesP = springAt(frame, fps, tanglesCue);
  const commitP = springAt(frame, fps, commitsCue);
  const monoOpacity = 1 - decP;

  const firewallP = springAt(frame, fps, separatesCue);
  const probesP = springAt(frame, fps, probesCue);
  const scoutP = springAt(frame, fps, compactCue);
  const scoutBarP = progressBetween(frame, selectionCue, selectionCue + 70);

  const borrowP = springAt(frame, fps, borrowCue);
  const escP = springAt(frame, fps, escalationCue);
  const tripP = progressBetween(frame, tripCue, tripCue + 50);
  const keysP = springAt(frame, fps, keysCue);
  const tripped = frame >= tripCue;

  const layerDefs = [
    { title: "Stateless Brain", sub: "harness · control loop, no memory inside" },
    { title: "Disposable Hands", sub: "sandboxes · execute tools, throw away freely" },
    { title: "Append-Only Session", sub: "event log · durable state lives outside context" },
  ];

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="magnetic-snap" from={externalizingCue} volume={0.34} />
      <Sfx name="pop-in" from={initializerCue} volume={0.32} />
      <Sfx name="click-subtle" from={failingCue} volume={0.3} />
      <Sfx name="success-ding" from={changeCue} durationInFrames={40} volume={0.32} />
      <Sfx name="scale-up" from={decouplingCue} volume={0.32} />
      <Sfx name="slide" from={tanglesCue} volume={0.26} />
      <Sfx name="data-blip" from={disposableCue} volume={0.3} />
      <Sfx name="chime-positive" from={commitsCue} durationInFrames={50} volume={0.3} />
      <Sfx name="magnetic-snap" from={separatesCue} volume={0.34} />
      <Sfx name="tick-digital" from={probesCue} volume={0.32} />
      <Sfx name="pop-in" from={compactCue} volume={0.32} />
      <Sfx name="chime-positive" from={selectionCue} durationInFrames={50} volume={0.3} />
      <Sfx name="pop-in" from={borrowCue} volume={0.32} />
      <Sfx name="tick-digital" from={escalationCue} volume={0.3} />
      <Sfx name="toggle-off" from={tripCue} volume={0.34} />
      <Sfx name="success-ding" from={keysCue} durationInFrames={40} volume={0.32} />

      {/* ---- P13: fix 1 done conditions ---- */}
      <SceneBeat window={w13}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 40, top: 60, width: 760 }}>
            <Pill tone="cyan" size="lg">
              FIX 1 · MACHINE-READABLE DONE CONDITIONS
            </Pill>
            <div style={{ position: "relative", height: 300, marginTop: 30 }}>
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: 0,
                  width: 460,
                  borderRadius: "20px 20px 20px 6px",
                  backgroundColor: TOKENS.colors.surfaceElevated,
                  border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                  padding: "16px 20px",
                  fontFamily: TOKENS.fonts.sans,
                  fontSize: 21,
                  color: TOKENS.colors.textSecondary,
                  opacity: 1 - extP * 0.55,
                  transform: `translateY(${interpolate(extP, [0, 1], [0, -14])}px)`,
                }}
              >
                ephemeral chat goal… “make it better” 💬
                <span style={{ marginLeft: 10 }}>
                  {[0, 1, 2].map((d) => (
                    <span
                      key={d}
                      style={{
                        display: "inline-block",
                        width: 8,
                        height: 8,
                        borderRadius: 999,
                        backgroundColor: CYAN,
                        marginRight: 5,
                        opacity: 0.35 + 0.65 * Math.abs(Math.sin((frame + d * 9) / 11)),
                      }}
                    />
                  ))}
                </span>
              </div>
              <svg width={700} height={290} viewBox="0 0 700 290" style={{ position: "absolute", inset: 0 }}>
                <SvgLink x1={260} y1={86} x2={380} y2={196} progress={extP} tone="cyan" arrow strokeWidth={3.5} />
              </svg>
              <div
                style={{
                  position: "absolute",
                  left: 210,
                  top: 150,
                  width: 520,
                  height: 118,
                  borderRadius: 18,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `2.5px solid ${CYAN}`,
                  boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: extP,
                  transform: `translateY(${interpolate(extP, [0, 1], [30, 0])}px) scale(${interpolate(extP, [0, 1], [0.85, 1])})`,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 27, fontWeight: 800, color: CYAN }}>Goal anchored on disk</span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                  source of truth · immune to compaction drift
                </span>
              </div>
            </div>

            {initP > 0.01 ? (
              <div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textSecondary, marginBottom: 12 }}>
                  INITIALIZER PASS CREATES
                </div>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  {["feature_list.json", "init.sh", "claude-progress.txt"].map((f, i) => {
                    const p = springAt(frame, fps, stagger(initializerCue, i, 12));
                    return (
                      <span
                        key={f}
                        style={{
                          opacity: p,
                          transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                          backgroundColor: TOKENS.colors.surface,
                          border: `2px solid ${CYAN}`,
                          borderRadius: 12,
                          padding: "12px 18px",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 700,
                          color: CYAN,
                        }}
                      >
                        📄 {f}
                      </span>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>

          <div style={{ position: "absolute", right: 40, top: 110, width: 800 }}>
            {failP <= 0.01 ? (
              <div
                style={{
                  position: "relative",
                  height: 276,
                  borderRadius: 18,
                  border: `2px dashed ${TOKENS.colors.borderStrong}`,
                  padding: "20px 24px",
                  overflow: "hidden",
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted, letterSpacing: "0.06em" }}>
                  feature_list.json — initializer output lands here
                </div>
                {[0, 1, 2, 3].map((i) => (
                  <div
                    key={i}
                    style={{
                      marginTop: 22,
                      height: 2,
                      width: `${72 - i * 9}%`,
                      borderTop: `2px dashed ${TOKENS.colors.borderStrong}`,
                    }}
                  />
                ))}
                <div
                  style={{
                    position: "absolute",
                    left: 24,
                    top: 64 + ((frame % 90) / 90) * 170,
                    width: 10,
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: CYAN,
                    opacity: 0.8,
                  }}
                />
              </div>
            ) : null}
            {failP > 0.01 ? (
              <div style={{ opacity: failP, transform: `translateX(${interpolate(failP, [0, 1], [50, 0])}px)` }}>
                <CodePanel
                  title="feature_list.json"
                  badge={verified ? "VERIFIED ✓" : "ALL FAILING"}
                  tone="cyan"
                  lines={[
                    { text: '  { "id": 1, "desc": "checkout works",', tone: "neutral" },
                    verified
                      ? { text: '    "passes": true }', tone: "emerald", highlight: true }
                      : { text: '    "passes": false }', tone: "amber", highlight: true },
                    { text: '  { "id": 2, "desc": "auth edge cases",', tone: "neutral" },
                    verified
                      ? { text: '    "passes": true }', tone: "emerald", highlight: true }
                      : { text: '    "passes": false }', tone: "amber", highlight: true },
                  ]}
                  revealProgress={failP}
                  fontSize={21}
                />
                <div style={{ display: "flex", gap: 14, marginTop: 22, alignItems: "center", opacity: changeP }}>
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `2px solid ${TOKENS.colors.borderStrong}`,
                      borderRadius: 999,
                      padding: "8px 18px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <Lock size={18} color={CYAN} /> spec locked — model cannot rewrite it
                  </span>
                  <Pill tone="emerald" size="md">
                    flip only after real verification
                  </Pill>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* ---- P14: fix 2 decoupling ---- */}
      <SceneBeat window={w14}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 330, top: 40, width: 1100, textAlign: "center" }}>
            {frame < decouplingCue + 30 ? (
              <div style={{ opacity: monoOpacity, transform: `scale(${interpolate(decP, [0, 1], [1, 0.94])})` }}>
                <Pill tone="rose" size="lg">
                  FIX 2 · DECOUPLE THE RUNTIME
                </Pill>
                <div
                  style={{
                    marginTop: 26,
                    height: 300,
                    borderRadius: 24,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `3px solid ${ROSE}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 800, color: ROSE }}>Single container</span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, color: TOKENS.colors.textSecondary }}>
                    MEMORY + LOOP + FILESYSTEM — tangled together
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          {frame >= decouplingCue + 30 ? (
            <div
              style={{
                position: "absolute",
                left: 260,
                top: 140,
                width: 1240,
                textAlign: "center",
                opacity: springAt(frame, fps, decouplingCue + 30),
              }}
            >
              <Pill tone="cyan" size="lg">
                FIX 2 · DECOUPLE THE RUNTIME — THREE INDEPENDENT PIECES
              </Pill>
            </div>
          ) : null}

          {decP > 0.01 ? (
            <div style={{ position: "absolute", left: 260, top: 210, width: 1240 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {layerDefs.map((layer, i) => {
                  const p = springAt(frame, fps, stagger(decouplingCue + 6, i, 13));
                  const lit = frame >= disposableCue;
                  return (
                    <div key={layer.title} style={{ position: "relative" }}>
                      <div
                        style={{
                          height: 118,
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [i % 2 === 0 ? -40 : 40, 0])}px)`,
                          borderRadius: 20,
                          backgroundColor: TOKENS.colors.surface,
                          border: `2.5px solid ${lit ? CYAN : TOKENS.colors.borderStrong}`,
                          boxShadow: lit ? `0 0 26px ${TONE_STYLES.cyan.glow}` : "none",
                          display: "flex",
                          alignItems: "center",
                          gap: 22,
                          padding: "0 30px",
                        }}
                      >
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 900, color: CYAN }}>
                          0{i + 1}
                        </span>
                        <span style={{ opacity: springAt(frame, fps, stagger(disposableCue, i, 10)) }}>
                          <span style={{ display: "block", fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                            {layer.title}
                          </span>
                          <span style={{ display: "block", fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                            {layer.sub}
                          </span>
                        </span>
                      </div>
                      {i < 2 ? (
                        <svg width={1240} height={22} viewBox="0 0 1240 22" style={{ display: "block" }}>
                          <SvgLink x1={620} y1={2} x2={620} y2={20} progress={p} tone="cyan" arrow strokeWidth={3} />
                        </svg>
                      ) : null}
                    </div>
                  );
                })}
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: TOKENS.colors.textMuted, marginTop: 10, textAlign: "center" }}>
                {frame < tanglesCue ? "one crash tangles everything…" : "Anthropic Managed Agents split — clean resets over lossy compaction"}
              </div>
            </div>
          ) : null}

          {commitP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 260,
                right: 260,
                bottom: 40,
                opacity: commitP,
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                gap: 16,
              }}
            >
              {["GIT COMMIT ✓", "UPDATE PROGRESS LOG", "CLEAN CONTEXT RESET · 0% DRIFT"].map((label, i) => (
                <React.Fragment key={label}>
                  {i > 0 ? <span style={{ color: EMERALD, fontSize: 28, fontWeight: 800 }}>→</span> : null}
                  <span
                    style={{
                      backgroundColor: TONE_STYLES.emerald.bg,
                      border: `2px solid ${EMERALD}`,
                      borderRadius: 999,
                      padding: "12px 22px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                      fontWeight: 800,
                      color: EMERALD,
                    }}
                  >
                    {label}
                  </span>
                </React.Fragment>
              ))}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P15: fix 3 verifiers ---- */}
      <SceneBeat window={w15}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <svg width={1760} height={880} viewBox="0 0 1760 880" style={{ position: "absolute", inset: 0 }}>
            <circle
              cx={500 + ((frame % 130) / 130) * 140}
              cy={375}
              r={10}
              fill={CYAN}
              stroke={TOKENS.colors.textPrimary}
              strokeWidth={2}
              opacity={Math.sin(((frame % 130) / 130) * Math.PI)}
            />
          </svg>
          <div style={{ position: "absolute", left: 40, top: 260, width: 500, transform: `translateX(${interpolate(scoutP, [0, 1], [180, 0])}px)` }}>
            <NodeBox title="Builder agent" subtitle="messy working context · wrote the patch" tag="GENERATION" tone="cyan" glow style={{ height: 230 }} />
            <div style={{ marginTop: 22, fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textMuted }}>
              never grades its own work
            </div>
          </div>

          {firewallP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 560,
                top: 260,
                width: 44,
                height: 360,
                borderRadius: 999,
                background: `linear-gradient(180deg, ${EMERALD}, ${CYAN})`,
                boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}`,
                transform: `scaleY(${firewallP})`,
                transformOrigin: "top",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  writingMode: "vertical-rl",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.background,
                }}
              >
                CONTEXT FIREWALL
              </span>
            </div>
          ) : null}

          <div style={{ position: "absolute", left: 640, top: 260, width: 520 }}>
            <NodeBox title="Independent verifier" subtitle="clean context window · fresh eyes" tag="VERIFICATION" tone="emerald" glow style={{ height: 230 }} />
            {probesP > 0.01 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24 }}>
                {["UNIT & TYPE CHECKS", "BROWSER PROBE / MCP", "TRACE AUDIT"].map((chip, i) => {
                  const p = springAt(frame, fps, stagger(probesCue, i, 11));
                  return (
                    <Pill key={chip} tone="emerald" size="md" style={{ opacity: p, transform: `translateX(${interpolate(p, [0, 1], [26, 0])}px)`, alignSelf: "flex-start" }}>
                      ✓ {chip}
                    </Pill>
                  );
                })}
              </div>
            ) : null}
          </div>

          {scoutP > 0.01 ? (
            <div style={{ position: "absolute", right: 40, top: 260, width: 520, opacity: scoutP, transform: `translateX(${interpolate(scoutP, [0, 1], [60, 0])}px)` }}>
              <div
                style={{
                  borderRadius: 20,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2.5px solid ${EMERALD}`,
                  boxShadow: `0 0 34px ${TONE_STYLES.emerald.glow}`,
                  padding: 26,
                }}
              >
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                  Scout · 4B verifier
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                  TERMINAL-BENCH 2.0 · BEST-OF-N SELECTION
                </div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, marginTop: 24 }}>
                  <AnimatedNumber from={81.8} to={90.2} progress={scoutBarP} decimals={1} suffix="%" tone="emerald" size={54} />
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, color: EMERALD, fontWeight: 800 }}>+8.4 pts</span>
                </div>
                <div style={{ height: 26, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden", marginTop: 14 }}>
                  <div style={{ width: `${interpolate(scoutBarP, [0, 1], [81.8, 90.2])}%`, height: "100%", backgroundColor: EMERALD, borderRadius: 999 }} />
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textMuted, marginTop: 10 }}>
                  from 81.8% (Opus 4.6 pass@1) — no frontier scale needed
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P16: fixes 4 & 5 ---- */}
      <SceneBeat window={w16}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 40, top: 90, width: 820, transform: `translateX(${interpolate(keysP, [0, 1], [0, -60])}px)` }}>
            <Pill tone="cyan" size="lg">
              FIX 4 · CIRCUIT BREAKER & ESCALATION
            </Pill>
            {borrowP > 0.01 ? (
              <div style={{ display: "flex", gap: 12, marginTop: 26, opacity: borrowP }}>
                {[
                  { label: "CLOSED", active: !tripped, color: EMERALD },
                  { label: "OPEN", active: tripped, color: AMBER },
                  { label: "HALF-OPEN", active: false, color: CYAN },
                ].map((s) => (
                  <span
                    key={s.label}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      backgroundColor: s.active ? `${s.color}33` : "rgba(255,255,255,0.04)",
                      border: `2.5px solid ${s.active ? s.color : TOKENS.colors.borderStrong}`,
                      borderRadius: 14,
                      padding: "14px 0",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 23,
                      fontWeight: 900,
                      color: s.active ? s.color : TOKENS.colors.textMuted,
                    }}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            ) : null}

            {escP > 0.01 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 26 }}>
                {[
                  { label: "Retry cap (2 attempts)", color: CYAN },
                  { label: "Fallback strategy", color: CYAN },
                  { label: "Rollback Git + invalidate plan", color: AMBER },
                  { label: "Human escalation", color: ROSE },
                ].map((rung, i) => {
                  const p = springAt(frame, fps, stagger(escalationCue, i, 12));
                  return (
                    <div
                      key={rung.label}
                      style={{
                        opacity: p,
                        transform: `translateX(${interpolate(p, [0, 1], [30, 0])}px)`,
                        marginLeft: i * 44,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${rung.color}`,
                        borderRadius: 14,
                        padding: "13px 20px",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 24,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, color: rung.color, fontWeight: 900 }}>R{i + 1} </span>
                      {rung.label}
                    </div>
                  );
                })}
              </div>
            ) : null}

            {tripP > 0.01 ? (
              <div style={{ marginTop: 30, opacity: tripP }}>
                <svg width={820} height={150} viewBox="0 0 820 150">
                  <SvgLink x1={760} y1={95} x2={120} y2={95} progress={tripP} tone="emerald" arrow strokeWidth={4} />
                  <circle cx={90} cy={95} r={16} fill={EMERALD} />
                  <text x={90} y={138} textAnchor="middle" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={18} fontWeight={800}>
                    LAST GREEN COMMIT
                  </text>
                  <text x={760} y={60} textAnchor="end" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={800}>
                    derailed rail snapped back ↩
                  </text>
                </svg>
              </div>
            ) : null}
          </div>

          {keysP <= 0.01 ? (
            <div
              style={{
                position: "absolute",
                right: 40,
                top: 90,
                width: 780,
                height: 430,
                borderRadius: 20,
                border: `2px dashed ${TOKENS.colors.borderStrong}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 24, fontWeight: 800, color: TOKENS.colors.textMuted, letterSpacing: "0.06em" }}>
                SIDE EFFECTS →
              </span>
              <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textMuted }}>
                every external write needs a guard
              </span>
            </div>
          ) : null}

          {keysP > 0.01 ? (
            <div style={{ position: "absolute", right: 40, top: 90, width: 780, opacity: keysP, transform: `translateX(${interpolate(keysP, [0, 1], [70, 0])}px)` }}>
              <Pill tone="emerald" size="lg">
                FIX 5 · IDEMPOTENT SIDE EFFECTS
              </Pill>
              <CodePanel
                title="write-ahead intent log"
                badge="SAFE REPLAY"
                tone="emerald"
                lines={[
                  { text: "  intent: send_invoice  № req_94a2", tone: "cyan" },
                  { text: "  idempotency_key: req_94a2", tone: "emerald", highlight: true },
                  { text: "  → replay detected · skip duplicate", tone: "neutral" },
                ]}
                revealProgress={keysP}
                fontSize={20}
                style={{ marginTop: 24 }}
              />
              <div style={{ display: "flex", gap: 14, marginTop: 24 }}>
                {[
                  { label: "Email", Icon: Mail },
                  { label: "Billing", Icon: CreditCard },
                  { label: "External API", Icon: Globe },
                ].map(({ label, Icon }, i) => {
                  const p = springAt(frame, fps, stagger(keysCue, i, 10));
                  return (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${EMERALD}`,
                        borderRadius: 16,
                        padding: "16px 0",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <Icon size={30} color={EMERALD} />
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 22, fontWeight: 700, color: TOKENS.colors.textPrimary }}>{label}</span>
                      <span style={{ display: "flex", alignItems: "center", gap: 5, fontFamily: TOKENS.fonts.mono, fontSize: 16, color: EMERALD, fontWeight: 800 }}>
                        <Check size={16} /> safe replay
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
