import React from "react";
import {
  Check,
  Cpu,
  CreditCard,
  Database,
  FileJson,
  FileText,
  Globe,
  Lock,
  Mail,
  MessageSquareOff,
  Server,
  Terminal,
} from "lucide-react";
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
import { AnimatedNumber, Card, Pill, SceneBeat } from "../../ui/primitives";
import { CodePanel, NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const EMERALD = TONE_STYLES.emerald.main;
const ROSE = TONE_STYLES.rose.main;
const AMBER = TONE_STYLES.amber.main;
const CYAN = TONE_STYLES.cyan.main;

const LAYER_DEFS = [
  {
    num: "01",
    title: "Stateless Brain",
    sub: "harness · runs the control loop with no sticky memory inside",
    Icon: Cpu,
    tone: "cyan" as const,
  },
  {
    num: "02",
    title: "Disposable Hands",
    sub: "ephemeral sandboxes · execute tools, destroy & recreate cleanly",
    Icon: Terminal,
    tone: "cyan" as const,
  },
  {
    num: "03",
    title: "Append-Only Session",
    sub: "durable event log · state survives crashes outside context window",
    Icon: Database,
    tone: "emerald" as const,
  },
] as const;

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

  // P13 cues
  const distributedCue = cueFrame(clip13, "distributed", 205, chapter.startFrame);
  const externalizingCue = cueFrame(clip13, "externalizing", 293, chapter.startFrame);
  const initializerCue = cueFrame(clip13, "initializer", 485, chapter.startFrame);
  const failingCue = cueFrame(clip13, "failing", 728, chapter.startFrame);
  const changeCue = cueFrame(clip13, "change", 958, chapter.startFrame);

  // P14 cues
  const coupleCue = cueFrame(clip14, "couple", 266, chapter.startFrame);
  const tanglesCue = cueFrame(clip14, "tangles", 455, chapter.startFrame);
  const splitCue = cueFrame(clip14, "split", 583, chapter.startFrame);
  const brainCue = cueFrame(clip14, "brain", 688, chapter.startFrame);
  const disposableCue = cueFrame(clip14, "disposable", 721, chapter.startFrame);
  const appendCue = cueFrame(clip14, "append", 803, chapter.startFrame);
  const commitsCue = cueFrame(clip14, "commits", 971, chapter.startFrame);

  // P15 cues
  const separatesCue = cueFrame(clip15, "separates", 39, chapter.startFrame);
  const neverCue = cueFrame(clip15, "never", 116, chapter.startFrame);
  const handCue = cueFrame(clip15, "hand", 254, chapter.startFrame);
  const probesCue = cueFrame(clip15, "probes", 441, chapter.startFrame);
  const compactCue = cueFrame(clip15, "compact", 676, chapter.startFrame);
  const selectionCue = cueFrame(clip15, "selection", 773, chapter.startFrame);

  // P16 cues
  const borrowCue = cueFrame(clip16, "borrow", 53, chapter.startFrame);
  const wrapCue = cueFrame(clip16, "wrap", 235, chapter.startFrame);
  const escalationCue = cueFrame(clip16, "escalation", 356, chapter.startFrame);
  const tripCue = cueFrame(clip16, "trip", 538, chapter.startFrame);
  const invalidateCue = cueFrame(clip16, "invalidate", 629, chapter.startFrame);
  const keysCue = cueFrame(clip16, "keys", 810, chapter.startFrame);

  const w13 = sceneWindow(frame, b13.start, b13.end);
  const w14 = sceneWindow(frame, b14.start, b14.end);
  const w15 = sceneWindow(frame, b15.start, b15.end);
  const w16 = sceneWindow(frame, b16.start, b16.end, { keepAtEnd: true });

  // P13 motion
  const distP = springAt(frame, fps, distributedCue);
  const extP = springAt(frame, fps, externalizingCue);
  const initP = springAt(frame, fps, initializerCue);
  const failP = springAt(frame, fps, failingCue);
  const changeP = springAt(frame, fps, changeCue);
  const verified = frame >= changeCue;

  // P14 motion
  const coupleP = springAt(frame, fps, coupleCue);
  const tanglesP = springAt(frame, fps, tanglesCue);
  const splitP = springAt(frame, fps, splitCue);
  const commitP = springAt(frame, fps, commitsCue);
  const layerCues = [brainCue, disposableCue, appendCue];

  // P15 motion
  const firewallP = springAt(frame, fps, separatesCue);
  const neverP = springAt(frame, fps, neverCue);
  const handP = springAt(frame, fps, handCue);
  const handPacket = frame >= handCue ? ((frame - handCue) % 64) / 64 : 0;
  const probesP = springAt(frame, fps, probesCue);
  const scoutP = springAt(frame, fps, compactCue);
  const scoutBarP = progressBetween(frame, selectionCue, selectionCue + 64);

  // P16 motion
  const borrowP = springAt(frame, fps, borrowCue);
  const wrapP = springAt(frame, fps, wrapCue);
  const escP = springAt(frame, fps, escalationCue);
  const tripP = progressBetween(frame, tripCue, tripCue + 48);
  const invP = springAt(frame, fps, invalidateCue);
  const keysP = springAt(frame, fps, keysCue);
  const tripped = frame >= tripCue;

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="click-subtle" from={distributedCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={externalizingCue} volume={0.34} />
      <Sfx name="pop-in" from={initializerCue} volume={0.32} />
      <Sfx name="click-subtle" from={failingCue} volume={0.3} />
      <Sfx name="success-ding" from={changeCue} durationInFrames={40} volume={0.32} />
      <Sfx name="error-buzz" from={tanglesCue} volume={0.3} />
      <Sfx name="scale-up" from={splitCue} volume={0.32} />
      <Sfx name="data-blip" from={disposableCue} volume={0.3} />
      <Sfx name="chime-positive" from={commitsCue} durationInFrames={50} volume={0.3} />
      <Sfx name="magnetic-snap" from={separatesCue} volume={0.34} />
      <Sfx name="slide" from={handCue} volume={0.26} />
      <Sfx name="tick-digital" from={probesCue} volume={0.3} />
      <Sfx name="pop-in" from={compactCue} volume={0.3} />
      <Sfx name="chime-positive" from={selectionCue} durationInFrames={50} volume={0.3} />
      <Sfx name="pop-in" from={borrowCue} volume={0.3} />
      <Sfx name="tick-digital" from={escalationCue} volume={0.3} />
      <Sfx name="toggle-off" from={tripCue} volume={0.34} />
      <Sfx name="success-ding" from={keysCue} durationInFrames={40} volume={0.32} />

      {/* ---- P13: Fix 1 — Externalized Machine-Readable Done Conditions ---- */}
      <SceneBeat window={w13}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Phase A (0 -> externalizing): Paradigm Shift Intro (eliminates 9.8s dead stretch & empty skeleton!) */}
          {extP < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: 240,
                top: 260,
                width: 1280,
                opacity: 1 - extP,
                transform: `translateY(${interpolate(extP, [0, 1], [0, -60])}px)`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 44,
              }}
            >
              <Card tone="rose" padding={32} style={{ width: 520, textAlign: "center", opacity: interpolate(distP, [0, 1], [1, 0.52]) }}>
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                  <MessageSquareOff size={44} color={ROSE} />
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: ROSE }}>
                  STOP TREATING AGENTS LIKE
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 8 }}>
                  Ephemeral Chat Threads
                </div>
              </Card>

              <span style={{ fontSize: 44, fontWeight: 900, color: CYAN, opacity: distP }}>→</span>

              <Card
                tone="cyan"
                glow
                padding={32}
                style={{
                  width: 560,
                  textAlign: "center",
                  opacity: distP,
                  transform: `scale(${interpolate(distP, [0, 1], [0.9, 1])})`,
                }}
              >
                <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
                  <Server size={44} color={CYAN} />
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: CYAN }}>
                  START APPLYING
                </div>
                <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 38, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 8 }}>
                  Distributed Systems
                </div>
              </Card>
            </div>
          ) : null}

          {/* Phase B (externalizing -> end): Fix 1 Architecture (starts centered, glides left on "failing") */}
          {extP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 40,
                top: 66,
                width: 780,
                opacity: extP,
                transform: `translateX(${interpolate(failP, [0, 1], [450, 0])}px)`,
              }}
            >
              <Pill tone="cyan" size="lg">
                FIX 1 · MACHINE-READABLE DONE CONDITIONS
              </Pill>

              {/* Flush Chat -> Disk Anchor Diagram (exact geometry: chat bottom=72, arrow 76->148, disk top=152) */}
              <div style={{ position: "relative", width: 780, height: 292, marginTop: 28 }}>
                <div
                  style={{
                    position: "absolute",
                    left: 80,
                    top: 0,
                    width: 620,
                    height: 72,
                    borderRadius: "20px 20px 20px 6px",
                    backgroundColor: TOKENS.colors.surfaceElevated,
                    border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                    padding: "0 24px",
                    boxSizing: "border-box",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    opacity: 0.65,
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.sans, fontSize: 21, color: TOKENS.colors.textSecondary }}>
                    Ephemeral chat prompt: “finish the refactor”
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: ROSE, fontWeight: 700 }}>
                    DRIFTS
                  </span>
                </div>

                <svg width={780} height={292} viewBox="0 0 780 292" style={{ position: "absolute", inset: 0 }}>
                  <SvgLink x1={390} y1={76} x2={390} y2={148} progress={extP} tone="cyan" arrow strokeWidth={3.5} />
                  <text x={412} y={118} fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={800}>
                    EXTERNALIZE
                  </text>
                </svg>

                <div
                  style={{
                    position: "absolute",
                    left: 80,
                    top: 154,
                    width: 620,
                    height: 118,
                    borderRadius: 18,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `2.5px solid ${CYAN}`,
                    boxShadow: `0 0 32px ${TONE_STYLES.cyan.glow}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 800, color: CYAN }}>
                    Goal Anchored on Disk
                  </span>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 6 }}>
                    source of truth · immune to compaction drift
                  </span>
                </div>
              </div>

              {/* Initializer Pass 3 files (on "initializer") */}
              {initP > 0.01 ? (
                <div style={{ marginTop: 22 }}>
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800, color: TOKENS.colors.textSecondary, marginBottom: 14 }}>
                    ANTHROPIC INITIALIZER PASS GENERATES
                  </div>
                  <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                    {[
                      { name: "feature_list.json", Icon: FileJson },
                      { name: "init.sh", Icon: Terminal },
                      { name: "claude-progress.txt", Icon: FileText },
                    ].map(({ name, Icon }, i) => {
                      const p = springAt(frame, fps, stagger(initializerCue, i, 10));
                      return (
                        <span
                          key={name}
                          style={{
                            opacity: p,
                            transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            backgroundColor: TOKENS.colors.surface,
                            border: `2px solid ${CYAN}`,
                            borderRadius: 12,
                            padding: "12px 18px",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 19,
                            fontWeight: 700,
                            color: CYAN,
                          }}
                        >
                          <Icon size={20} color={CYAN} />
                          <span>{name}</span>
                        </span>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Right column: feature_list.json CodePanel (ONLY mounts on "failing" — zero empty wireframe!) */}
          {failP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 880,
                top: 106,
                width: 840,
                opacity: failP,
                transform: `translateX(${interpolate(failP, [0, 1], [54, 0])}px)`,
              }}
            >
              <CodePanel
                title="feature_list.json"
                badge={verified ? "VERIFIED PASS ✓" : "ALL FAILING"}
                tone={verified ? "emerald" : "cyan"}
                lines={[
                  { text: "[", tone: "neutral" },
                  { text: '  { "id": "auth_01", "desc": "JWT refresh edge cases",', tone: "neutral" },
                  verified
                    ? { text: '    "passes": true },   // ← flipped by test runner', tone: "emerald", highlight: true }
                    : { text: '    "passes": false },  // ← starts failing', tone: "amber", highlight: true },
                  { text: '  { "id": "pay_02", "desc": "idempotent checkout retry",', tone: "neutral" },
                  verified
                    ? { text: '    "passes": true }', tone: "emerald", highlight: true }
                    : { text: '    "passes": false }', tone: "amber", highlight: true },
                  { text: "]", tone: "neutral" },
                ]}
                revealProgress={failP}
                fontSize={20}
              />

              {/* Wrapped lock & verification badges (zero horizontal overflow!) */}
              {changeP > 0.01 ? (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: 12,
                    marginTop: 22,
                    opacity: changeP,
                    transform: `translateY(${interpolate(changeP, [0, 1], [14, 0])}px)`,
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 10,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `2px solid ${CYAN}`,
                      borderRadius: 999,
                      padding: "10px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 19,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    <Lock size={19} color={CYAN} /> Immutable spec — agent cannot edit descriptions
                  </span>
                  <Pill tone="emerald" size="md">
                    ✓ Status flips ONLY after real verification passes
                  </Pill>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P14: Fix 2 — Decouple Brain, Hands, and Session + Clean Resets ---- */}
      <SceneBeat window={w14}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Phase A (0 -> split): Single Container Monolith (stays alive while narrated, cracks on "tangles") */}
          {splitP < 0.98 ? (
            <div
              style={{
                position: "absolute",
                left: 330,
                top: 140,
                width: 1100,
                textAlign: "center",
                opacity: 1 - splitP,
                transform: `scale(${interpolate(splitP, [0, 1], [1, 0.9])})`,
              }}
            >
              <Pill tone="rose" size="lg">
                BEFORE · TIGHTLY COUPLED SINGLE CONTAINER
              </Pill>
              <div
                style={{
                  marginTop: 28,
                  height: 360,
                  borderRadius: 24,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `3px solid ${ROSE}`,
                  boxShadow: tanglesP > 0.1 ? `0 0 42px ${TONE_STYLES.rose.glow}` : "none",
                  padding: "36px 48px",
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 24,
                }}
              >
                <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 40, fontWeight: 800, color: ROSE }}>
                  Monolithic Agent Container
                </span>
                <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                  {["AGENT MEMORY", "CONTROL LOOP", "SANDBOX FILESYSTEM"].map((part, i) => (
                    <React.Fragment key={part}>
                      {i > 0 ? (
                        <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 900, color: coupleP > 0.2 ? ROSE : AMBER }}>
                          ⇄
                        </span>
                      ) : null}
                      <span
                        style={{
                          padding: "14px 22px",
                          borderRadius: 14,
                          backgroundColor: TOKENS.colors.surface,
                          border: `2px solid ${coupleP > 0.2 ? ROSE : TONE_STYLES.rose.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 20,
                          fontWeight: 800,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {part}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
                {tanglesP > 0.01 ? (
                  <div
                    style={{
                      opacity: tanglesP,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: AMBER,
                    }}
                  >
                    ✕ One crash or context decay tangles everything together
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Phase B (split -> end): Three Decoupled Layers (IMMEDIATELY LABELED — zero blank rectangles!) */}
          {splitP > 0.01 ? (
            <div style={{ position: "absolute", inset: 0, opacity: splitP }}>
              <div style={{ position: "absolute", left: 0, right: 0, top: 28, textAlign: "center" }}>
                <Pill tone="cyan" size="lg">
                  FIX 2 · DECOUPLE BRAIN, HANDS &amp; SESSION (MANAGED AGENTS PATTERN)
                </Pill>
              </div>

              {/* 3 explicit-height architectural layers with separated bidirectional SVG lanes */}
              <div style={{ position: "relative", left: 260, top: 112, width: 1240, height: 540 }}>
                <svg width={1240} height={540} viewBox="0 0 1240 540" style={{ position: "absolute", inset: 0 }}>
                  {/* Layer 1 (y: 0..136) <-> Layer 2 (y: 196..332): separated lanes x=460 down, x=780 up */}
                  <SvgLink x1={460} y1={138} x2={460} y2={192} progress={splitP} tone="cyan" arrow strokeWidth={3} />
                  <SvgLink x1={780} y1={194} x2={780} y2={140} progress={splitP} tone="emerald" arrow strokeWidth={3} />
                  <text x={442} y={171} textAnchor="end" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    dispatch tool call
                  </text>
                  <text x={798} y={171} textAnchor="start" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    stdout / diff
                  </text>

                  {/* Layer 2 (y: 196..332) <-> Layer 3 (y: 392..528): separated lanes x=460 down, x=780 up */}
                  <SvgLink x1={460} y1={334} x2={460} y2={388} progress={splitP} tone="cyan" arrow strokeWidth={3} />
                  <SvgLink x1={780} y1={390} x2={780} y2={336} progress={splitP} tone="emerald" arrow strokeWidth={3} />
                  <text x={442} y={367} textAnchor="end" fill={CYAN} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    append event
                  </text>
                  <text x={798} y={367} textAnchor="start" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={15} fontWeight={700}>
                    replay durable state
                  </text>
                </svg>

                {LAYER_DEFS.map((layer, i) => {
                  const enterP = springAt(frame, fps, stagger(splitCue + 4, i, 8));
                  const lit = frame >= layerCues[i];
                  const t = TONE_STYLES[layer.tone];
                  const Icon = layer.Icon;
                  return (
                    <div
                      key={layer.title}
                      style={{
                        position: "absolute",
                        left: 0,
                        top: i * 196,
                        width: 1240,
                        height: 136,
                        opacity: enterP,
                        transform: `translateY(${interpolate(enterP, [0, 1], [18, 0])}px)`,
                        borderRadius: 20,
                        backgroundColor: lit ? t.bg : TOKENS.colors.surface,
                        border: `2.5px solid ${lit ? t.main : TOKENS.colors.borderStrong}`,
                        boxShadow: lit ? `0 0 30px ${t.glow}` : "none",
                        padding: "0 34px",
                        boxSizing: "border-box",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
                        <div
                          style={{
                            width: 58,
                            height: 58,
                            borderRadius: 16,
                            backgroundColor: TOKENS.colors.surfaceElevated,
                            border: `2px solid ${t.main}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Icon size={28} color={t.main} />
                        </div>
                        <div>
                          <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                            {layer.title}
                          </div>
                          <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                            {layer.sub}
                          </div>
                        </div>
                      </div>
                      <Pill tone={layer.tone} size="sm">
                        LAYER {layer.num}
                      </Pill>
                    </div>
                  );
                })}
              </div>

              {/* Clean Reset Handoff Cycle (enters on "commits") */}
              {commitP > 0.01 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 160,
                    right: 160,
                    top: 726,
                    opacity: commitP,
                    transform: `translateY(${interpolate(commitP, [0, 1], [16, 0])}px)`,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 18,
                  }}
                >
                  {["GIT COMMIT ✓", "UPDATE PROGRESS LOG", "FRESH CONTEXT WINDOW · 0% DRIFT"].map((label, i) => {
                    const p = springAt(frame, fps, stagger(commitsCue, i, 9));
                    return (
                      <React.Fragment key={label}>
                        {i > 0 ? <span style={{ color: EMERALD, fontSize: 28, fontWeight: 800, opacity: p }}>→</span> : null}
                        <span
                          style={{
                            opacity: p,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `2px solid ${EMERALD}`,
                            borderRadius: 999,
                            padding: "13px 24px",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 20,
                            fontWeight: 800,
                            color: EMERALD,
                            whiteSpace: "nowrap",
                          }}
                        >
                          {label}
                        </span>
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P15: Fix 3 — Separate-Context Independent Verifiers ---- */}
      <SceneBeat window={w15}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          <div style={{ position: "absolute", left: 36, top: 32 }}>
            <Pill tone="emerald" size="lg">
              FIX 3 · SEPARATE GENERATION FROM VERIFICATION
            </Pill>
          </div>

          {/* Unified Builder + Firewall + Verifier group (width 1044): starts centered (left=358 via translateX 322), glides cleanly to left=36 on "compact" -> ZERO OVERLAP! */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 155,
              width: 1044,
              height: 600,
              transform: `translateX(${interpolate(scoutP, [0, 1], [322, 0])}px)`,
            }}
          >
            {/* Clean bridge SVG from Builder (right edge 448) over Firewall to Verifier (left edge 580) */}
            <svg width={1044} height={100} viewBox="0 0 1044 100" style={{ position: "absolute", left: 0, top: 0 }}>
              {handP > 0.01 ? (
                <>
                  <SvgLink x1={300} y1={52} x2={730} y2={52} progress={handP} tone="cyan" arrow strokeWidth={3} dashed />
                  <SvgPacket x1={300} y1={52} x2={730} y2={52} progress={handPacket} tone="cyan" radius={8} label="finished patch" />
                </>
              ) : null}
            </svg>

            {/* Builder Agent (x: 0..450, y: 84..314) */}
            <div style={{ position: "absolute", left: 0, top: 84, width: 450 }}>
              <NodeBox
                title="Builder Agent"
                subtitle="messy working context · wrote the patch"
                tag="GENERATION"
                tone="cyan"
                glow
                style={{ height: 226, boxSizing: "border-box" }}
              />
              {neverP > 0.01 ? (
                <div style={{ marginTop: 22, opacity: neverP, transform: `translateY(${interpolate(neverP, [0, 1], [12, 0])}px)` }}>
                  <Pill tone="rose" size="md">
                    ✕ NEVER GRADES ITS OWN WORK
                  </Pill>
                </div>
              ) : null}
            </div>

            {/* Context Firewall (x: 486..542, y: 84..496) */}
            {firewallP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 486,
                  top: 84,
                  width: 56,
                  height: 410,
                  borderRadius: 999,
                  background: `linear-gradient(180deg, ${EMERALD}, ${CYAN})`,
                  boxShadow: `0 0 36px ${TONE_STYLES.emerald.glow}`,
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
                    fontWeight: 900,
                    letterSpacing: "0.14em",
                    color: TOKENS.colors.background,
                  }}
                >
                  CONTEXT FIREWALL
                </span>
              </div>
            ) : null}

            {/* Independent Verifier (x: 578..1044, y: 84..314) + 3 probes */}
            <div style={{ position: "absolute", left: 578, top: 84, width: 466 }}>
              <NodeBox
                title="Independent Verifier"
                subtitle="clean context window · fresh eyes"
                tag="VERIFICATION"
                tone="emerald"
                glow
                style={{ height: 226, boxSizing: "border-box" }}
              />
              {probesP > 0.01 ? (
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 22 }}>
                  {["UNIT & TYPE CHECKS", "BROWSER PROBE / MCP", "TRACE AUDIT"].map((chip, i) => {
                    const p = springAt(frame, fps, stagger(probesCue, i, 10));
                    return (
                      <Pill
                        key={chip}
                        tone="emerald"
                        size="md"
                        style={{
                          opacity: p,
                          transform: `translateX(${interpolate(p, [0, 1], [22, 0])}px)`,
                          alignSelf: "flex-start",
                        }}
                      >
                        ✓ {chip}
                      </Pill>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </div>

          {/* Right: Scout 4B Verifier Benchmark Card (x = 1132..1724, width 592 — ZERO overlap!) */}
          {scoutP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 1132,
                top: 239,
                width: 592,
                opacity: scoutP,
                transform: `translateX(${interpolate(scoutP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Card tone="emerald" glow padding={30}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 32, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    Scout · 4B Verifier
                  </span>
                  <Pill tone="emerald" size="sm">COMPACT MODEL</Pill>
                </div>
                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 8 }}>
                  TERMINAL-BENCH 2.0 · TRAVERSE STUDY
                </div>

                <div style={{ display: "flex", alignItems: "baseline", gap: 16, marginTop: 28 }}>
                  <AnimatedNumber from={81.8} to={90.2} progress={scoutBarP} decimals={1} suffix="%" tone="emerald" size={60} />
                  <Pill tone="emerald" size="md">+8.4 PTS</Pill>
                </div>

                {/* Comparison bar showing 81.8% baseline marker + climb to 90.2% */}
                <div style={{ position: "relative", height: 30, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", border: `1px solid ${TOKENS.colors.border}`, overflow: "hidden", marginTop: 18 }}>
                  <div
                    style={{
                      width: `${interpolate(scoutBarP, [0, 1], [81.8, 90.2])}%`,
                      height: "100%",
                      background: `linear-gradient(90deg, ${CYAN}, ${EMERALD})`,
                      borderRadius: 999,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: "81.8%",
                      top: 0,
                      bottom: 0,
                      width: 2.5,
                      backgroundColor: TOKENS.colors.textPrimary,
                      opacity: 0.75,
                    }}
                  />
                </div>

                <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 12 }}>
                  81.8% (Opus 4.6 pass@1) → 90.2% (+ Scout 4B)
                </div>
              </Card>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---- P16: Fixes 4 & 5 — Circuit Breakers, Retry Budgets & Idempotency ---- */}
      <SceneBeat window={w16}>
        <div style={{ position: "relative", width: 1760, height: 880 }}>
          {/* Left: Fix 4 (width 816). Starts centered (left=472 via translateX 432), glides cleanly to left=40 on "keys" (never negative!) */}
          <div
            style={{
              position: "absolute",
              left: 40,
              top: 52,
              width: 816,
              transform: `translateX(${interpolate(keysP, [0, 1], [432, 0])}px)`,
            }}
          >
            <Pill tone="cyan" size="lg">
              FIX 4 · CIRCUIT BREAKER &amp; ESCALATION
            </Pill>

            {/* 3-State Circuit Breaker */}
            {borrowP > 0.01 ? (
              <div style={{ display: "flex", gap: 14, marginTop: 22, opacity: borrowP }}>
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
                      backgroundColor: s.active ? `${s.color}28` : "rgba(255,255,255,0.04)",
                      border: `2.5px solid ${s.active ? s.color : TOKENS.colors.borderStrong}`,
                      boxShadow: s.active ? `0 0 24px ${s.color}44` : "none",
                      borderRadius: 14,
                      padding: "13px 0",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: s.active ? s.color : TOKENS.colors.textMuted,
                    }}
                  >
                    {s.label}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Hard Attempt Cap strip (enters on "wrap" -> bridges 1.8s..11.9s smoothly!) */}
            {wrapP > 0.01 ? (
              <div
                style={{
                  marginTop: 18,
                  opacity: wrapP,
                  transform: `translateY(${interpolate(wrapP, [0, 1], [12, 0])}px)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "11px 20px",
                  borderRadius: 12,
                  backgroundColor: TONE_STYLES.cyan.bg,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: CYAN,
                }}
              >
                <span>GUARDED TOOL &amp; BUILD LOOP</span>
                <span style={{ color: tripped ? AMBER : EMERALD }}>
                  {tripped ? "BUDGET EXHAUSTED → TRIPPED" : "ATTEMPT CAP: 2 MAX"}
                </span>
              </div>
            ) : null}

            {/* 4-Rung Progressive Escalation Ladder */}
            {escP > 0.01 ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 18 }}>
                {[
                  { label: "Hard retry cap (max 2 attempts)", color: CYAN, active: !tripped },
                  { label: "Pause & switch to fallback strategy", color: CYAN, active: !tripped },
                  { label: "Trip breaker · rollback Git + invalidate plan", color: AMBER, active: tripped },
                  { label: "Hand off cleanly to human engineer", color: ROSE, active: invP > 0.2 },
                ].map((rung, i) => {
                  const p = springAt(frame, fps, stagger(escalationCue, i, 10));
                  return (
                    <div
                      key={rung.label}
                      style={{
                        opacity: p,
                        transform: `translateX(${interpolate(p, [0, 1], [24, 0])}px)`,
                        marginLeft: i * 32,
                        backgroundColor: rung.active ? `${rung.color}18` : TOKENS.colors.surface,
                        border: `2px solid ${rung.active ? rung.color : TOKENS.colors.border}`,
                        borderRadius: 14,
                        padding: "12px 20px",
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 23,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, color: rung.color, fontWeight: 900, marginRight: 10 }}>
                        R{i + 1}
                      </span>
                      {rung.label}
                    </div>
                  );
                })}
              </div>
            ) : null}

            {/* Derailed Rail Snapping Back to Last Green Commit (on "trip") */}
            {tripP > 0.01 ? (
              <div
                style={{
                  marginTop: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  borderRadius: 18,
                  padding: "14px 20px",
                  opacity: Math.min(1, tripP * 3),
                }}
              >
                <svg width={776} height={154} viewBox="0 0 776 154">
                  {/* Main emerald rail */}
                  <line x1={28} y1={52} x2={748} y2={52} stroke={EMERALD} strokeWidth={6} strokeLinecap="round" />
                  {/* Abandoned derailed rose spur */}
                  <path d="M 160 52 C 330 58, 430 124, 680 132" fill="none" stroke={ROSE} strokeWidth={5} strokeDasharray="8 7" opacity={0.55} />
                  {/* Snap-back rollback curve from derailed spur back to green commit */}
                  <SvgPathDraw d="M 650 126 C 470 122, 320 16, 178 44" progress={tripP} tone="emerald" strokeWidth={4} />
                  {tripP > 0.85 ? <polygon points="172,46 188,36 186,52" fill={EMERALD} /> : null}

                  <circle cx={160} cy={52} r={14} fill={EMERALD} stroke={TOKENS.colors.textPrimary} strokeWidth={3} />
                  <text x={160} y={96} textAnchor="middle" fill={EMERALD} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                    LAST GREEN COMMIT
                  </text>

                  {invP > 0.01 ? (
                    <g opacity={invP}>
                      <rect x={474} y={96} width={280} height={38} rx={10} fill={TONE_STYLES.rose.bg} stroke={ROSE} strokeWidth={1.8} />
                      <text x={614} y={121} textAnchor="middle" fill={ROSE} fontFamily={TOKENS.fonts.mono} fontSize={17} fontWeight={800}>
                        ✕ BROKEN PLAN DISCARDED
                      </text>
                    </g>
                  ) : null}
                </svg>
              </div>
            ) : null}
          </div>

          {/* Right: Fix 5 — Idempotent Side Effects (ONLY mounts on "keys" — zero empty dashed placeholder!) */}
          {keysP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 904,
                top: 96,
                width: 816,
                opacity: keysP,
                transform: `translateX(${interpolate(keysP, [0, 1], [54, 0])}px)`,
              }}
            >
              <Pill tone="emerald" size="lg">
                FIX 5 · IDEMPOTENT SIDE EFFECTS
              </Pill>

              <CodePanel
                title="write_ahead_intent.log"
                badge="SAFE REPLAY"
                tone="emerald"
                lines={[
                  { text: "  intent:          send_customer_invoice", tone: "cyan" },
                  { text: "  idempotency_key: req_94a2_inv_0081", tone: "emerald", highlight: true },
                  { text: "  status:          COMMITTED · replay = no-op", tone: "neutral" },
                ]}
                revealProgress={keysP}
                fontSize={20}
                style={{ marginTop: 26 }}
              />

              <div style={{ display: "flex", gap: 16, marginTop: 28 }}>
                {[
                  { label: "Email", Icon: Mail },
                  { label: "Billing", Icon: CreditCard },
                  { label: "External API", Icon: Globe },
                ].map(({ label, Icon }, i) => {
                  const p = springAt(frame, fps, stagger(keysCue + 6, i, 9));
                  return (
                    <div
                      key={label}
                      style={{
                        flex: 1,
                        opacity: p,
                        transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                        backgroundColor: TOKENS.colors.surface,
                        border: `2px solid ${EMERALD}`,
                        boxShadow: `0 0 22px ${TONE_STYLES.emerald.glow}`,
                        borderRadius: 16,
                        padding: "20px 12px",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      <Icon size={32} color={EMERALD} />
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        {label}
                      </span>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: TOKENS.fonts.mono, fontSize: 16, color: EMERALD, fontWeight: 800 }}>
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
