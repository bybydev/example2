import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bot, CheckCircle2, Lock, ShieldAlert } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { CodePanel, NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { clipRange, cueFrame, pulse, sceneWindow } from "../../ui/motion";
import { GaugeRing, SceneBeat, SectionTitle, StatCallout } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, glideX, glideY, Reveal, Tag } from "../shared";

const HACK_LINES: CodeLine[] = [
  { text: "// agent can open the grading tests", tone: "rose" },
  { text: "// …and just satisfy the assertions", tone: "neutral" },
  { text: "", tone: "neutral" },
  { text: "export const handler = () => {", tone: "cyan" },
  { text: "  return true;  // tests pass ✓", tone: "rose", highlight: true },
  { text: "};", tone: "cyan" },
];

export const DarkFactoryChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const clipC = clips[2];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);
  const beatC = clipRange(clipC, chapter.startFrame, beatB.end, chapter.durationInFrames);

  // P13 cues
  const plantsCue = cueFrame(clipA, "plants", 202, chapter.startFrame);
  const specsInCue = cueFrame(clipA, "specifications", 298, chapter.startFrame, 0);
  const verifiedCue = cueFrame(clipA, "verified", 389, chapter.startFrame);
  const inspectorsCue = cueFrame(clipA, "inspectors", 563, chapter.startFrame);
  const hardeningCue = cueFrame(clipA, "hardening", 734, chapter.startFrame);
  const strongCue = cueFrame(clipA, "three", 963, chapter.startFrame);

  // P14 cues
  const barredCue = cueFrame(clipB, "barred", 146, chapter.startFrame);
  const shortcutsCue = cueFrame(clipB, "shortcuts", 503, chapter.startFrame);
  const holdoutCue = cueFrame(clipB, "holdout", 734, chapter.startFrame);
  const trajectoriesCue = cueFrame(clipB, "trajectories", 958, chapter.startFrame);

  // P15 cues
  const hammerCue = cueFrame(clipC, "hammer", 156, chapter.startFrame);
  const oktaCue = cueFrame(clipC, "Okta", 215, chapter.startFrame);
  const jiraCue = cueFrame(clipC, "Jira", 230, chapter.startFrame);
  const slackCue = cueFrame(clipC, "Slack", 250, chapter.startFrame);
  const limitsCue = cueFrame(clipC, "limits", 317, chapter.startFrame);
  const incidentsCue = cueFrame(clipC, "incidents", 372, chapter.startFrame);
  const digitalCue = cueFrame(clipC, "Digital", 481, chapter.startFrame);
  const clonesCue = cueFrame(clipC, "clones", 574, chapter.startFrame);
  const relentlesslyCue = cueFrame(clipC, "relentlessly", 760, chapter.startFrame);
  const baselineCue = cueFrame(clipC, "baseline", 1019, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end, { fadeOutFrames: 6 });
  const windowB = sceneWindow(frame, beatB.start, beatB.end);
  const windowC = sceneWindow(frame, beatC.start, beatC.end, { keepAtEnd: true });

  // P13 motion
  const lightsDim = easeBetween(frame, plantsCue, plantsCue + 30);
  const emblemX = glideX(frame, strongCue, strongCue + 38, -235);
  const conduitProgress = easeBetween(frame, specsInCue, verifiedCue);

  // P14 motion
  const rulesLift = glideY(frame, barredCue, barredCue + 34, -275);
  const rulesScale = interpolate(easeBetween(frame, barredCue, barredCue + 34), [0, 1], [1, 0.84]);
  const firewallProgress = easeBetween(frame, holdoutCue + 12, holdoutCue + 40);
  const scoreLinkProgress = easeBetween(frame, trajectoriesCue, trajectoriesCue + 26);

  // P15 motion
  const liveExitProgress = easeBetween(frame, digitalCue, digitalCue + 32);
  const liveX = interpolate(liveExitProgress, [0, 1], [0, 260]);
  const liveOpacity = interpolate(liveExitProgress, [0, 1], [1, 0]);
  const twinConduitProgress = easeBetween(frame, clonesCue, clonesCue + 30);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="toggle-off" from={plantsCue} volume={0.26} />
      <Sfx name="slide" from={inspectorsCue} volume={0.24} />
      <Sfx name="pop-in" from={hardeningCue} volume={0.28} />
      <Sfx name="data-blip" from={strongCue} volume={0.28} />
      <Sfx name="thud-low" from={barredCue} volume={0.3} />
      <Sfx name="glitch-short" from={shortcutsCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={holdoutCue} volume={0.3} />
      <Sfx name="success-ding" from={trajectoriesCue} volume={0.28} />
      <Sfx name="error-buzz" from={limitsCue} volume={0.28} />
      <Sfx name="scale-up" from={digitalCue} volume={0.26} />
      <Sfx name="typing-loop" from={relentlesslyCue} durationInFrames={60} volume={0.1} />
      <Sfx name="cash-chime" from={baselineCue} volume={0.28} />

      {/* ---------- P13: what a dark factory means (spacious thesis) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          {/* Subtle lights-off dim vignette on "plants" */}
          <div
            style={{
              position: "absolute",
              inset: -46,
              backgroundColor: "rgba(5, 10, 20, 0.36)",
              opacity: lightsDim,
              pointerEvents: "none",
              borderRadius: 24,
            }}
          />

          <div style={{ position: "absolute", left: 0, top: 0, width: 1680 }}>
            <SectionTitle
              eyebrow="LEVEL 4 · THE CONTROVERSIAL TIER"
              title="Level 4: The Dark Factory"
              tone="emerald"
              style={{ marginBottom: 0 }}
            />
          </div>

          <div
            style={{
              position: "absolute",
              left: 290,
              top: 195,
              width: 1100,
              transform: `translateX(${emblemX}px)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 24,
            }}
          >
            {/* Specs -> Verified Software with animated SVG conduit */}
            <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 110, width: 1020 }}>
              <NodeBox
                tag="INPUT"
                title="Specifications"
                subtitle="behavior & constraints, stated plainly"
                tone="cyan"
                glow={frame >= specsInCue}
                style={{ flex: 1, height: 158 }}
              />
              <NodeBox
                tag="OUTPUT"
                title="Verified Software"
                subtitle="minimal or zero routine code review"
                tone="emerald"
                glow={frame >= verifiedCue}
                style={{ flex: 1, height: 158 }}
              />
              <svg
                width={1020}
                height={158}
                viewBox="0 0 1020 158"
                style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
              >
                <SvgLink x1={460} y1={79} x2={560} y2={79} progress={Math.max(0.15, conduitProgress)} tone="emerald" strokeWidth={4} arrow />
                {frame >= specsInCue ? (
                  <SvgPacket
                    x1={464}
                    y1={79}
                    x2={554}
                    y2={79}
                    progress={pulse(frame, specsInCue, 46)}
                    tone="emerald"
                    radius={9}
                  />
                ) : null}
              </svg>
            </div>

            <div style={{ display: "flex", gap: 14, minHeight: 46, alignItems: "center" }}>
              {frame >= plantsCue ? (
                <Reveal frame={frame} fps={fps} start={plantsCue} distance={12}>
                  <Tag tone="cyan" size={20}>
                    lights-off delivery
                  </Tag>
                </Reveal>
              ) : null}
              {frame >= verifiedCue ? (
                <Reveal frame={frame} fps={fps} start={verifiedCue} distance={12}>
                  <Tag tone="emerald" size={20}>
                    <CheckCircle2 size={19} /> ships automatically on proof
                  </Tag>
                </Reveal>
              ) : null}
            </div>

            {/* Dead-centered role swap slot: line-by-line inspector -> system designer */}
            <div style={{ position: "relative", width: 680, height: 62 }}>
              {frame < inspectorsCue ? (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Tag tone="rose" size={22}>
                    line-by-line diff inspector
                  </Tag>
                </div>
              ) : (
                <>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      opacity: interpolate(easeBetween(frame, inspectorsCue, inspectorsCue + 18), [0, 1], [1, 0]),
                    }}
                  >
                    <Tag tone="rose" size={22}>
                      <span style={{ textDecoration: "line-through" }}>line-by-line diff inspector</span>
                    </Tag>
                  </div>
                  <Reveal
                    frame={frame}
                    fps={fps}
                    start={inspectorsCue + 8}
                    distance={14}
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Tag tone="emerald" size={23}>
                      Role: System Designer
                    </Tag>
                  </Reveal>
                </>
              )}
            </div>

            <div style={{ display: "flex", gap: 16, minHeight: 50 }}>
              {frame >= hardeningCue
                ? ["Behavioral specs", "Security boundaries", "Eval harnesses"].map((label, i) => (
                    <Reveal key={label} frame={frame} fps={fps} start={hardeningCue + i * 20} distance={14}>
                      <Tag tone="emerald" size={20}>
                        {label}
                      </Tag>
                    </Reveal>
                  ))
                : null}
            </div>
          </div>

          {/* StrongDM case-study card enters cleanly on the right on "three" */}
          {frame >= strongCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={strongCue}
              distance={22}
              style={{ position: "absolute", left: 1185, top: 195, width: 465, height: 370 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 24,
                  border: `2.5px solid ${TOKENS.colors.accentEmerald}`,
                  backgroundColor: TOKENS.colors.surface,
                  boxShadow: `0 0 40px ${TOKENS.colors.accentEmeraldGlow}, 0 18px 40px rgba(0,0,0,0.4)`,
                  padding: "28px 30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                <Tag tone="emerald" size={18}>
                  STRONGDM · FEB 2026
                </Tag>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.18,
                  }}
                >
                  The Software Factory
                </div>
                <div style={{ fontSize: 22, color: TOKENS.colors.textSecondary }}>
                  3-person team · public dark-factory experiment
                </div>
                <div
                  style={{
                    marginTop: "auto",
                    paddingTop: 14,
                    borderTop: `1px solid ${TOKENS.colors.border}`,
                    display: "flex",
                    flexDirection: "column",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  <span>✕ zero human-written code</span>
                  <span>✕ zero human-reviewed diffs</span>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P14: reward hacking & holdout scenarios (full-canvas) ---------- */}
      <SceneBeat window={windowB}>
        <div style={BOX_STYLE}>
          {/* Two radical rules: centered opener, locks cleanly to top strip on "barred" */}
          <div
            style={{
              position: "absolute",
              left: 390,
              top: 325,
              width: 900,
              display: "flex",
              gap: 20,
              justifyContent: "center",
              transform: `translateY(${rulesLift}px) scale(${rulesScale})`,
              transformOrigin: "center top",
            }}
          >
            <span
              style={{
                padding: "16px 28px",
                borderRadius: 999,
                border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                backgroundColor: "rgba(245,158,11,0.14)",
                boxShadow: `0 0 28px ${TOKENS.colors.accentWarmGlow}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
              }}
            >
              ✕ NO HUMAN CODE
            </span>
            <span
              style={{
                padding: "16px 28px",
                borderRadius: 999,
                border: `2.5px solid ${TOKENS.colors.accentWarm}`,
                backgroundColor: "rgba(245,158,11,0.14)",
                boxShadow: `0 0 28px ${TOKENS.colors.accentWarmGlow}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                color: TOKENS.colors.accentWarm,
              }}
            >
              ✕ NO HUMAN REVIEW
            </span>
          </div>

          {/* Setup box between "barred" and "shortcuts" */}
          {frame >= barredCue + 24 && frame < shortcutsCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={barredCue + 24}
              distance={18}
              style={{ position: "absolute", left: 30, top: 195, width: 710, height: 395 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 22,
                  border: `2px dashed ${TONE_STYLES.rose.border}`,
                  backgroundColor: "rgba(251,113,133,0.04)",
                  padding: "30px 34px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 18,
                }}
              >
                <Tag tone="rose" size={20}>
                  IN-REPO SANDBOX · THE DEEPEST OBSTACLE
                </Tag>
                <div style={{ fontSize: 26, lineHeight: 1.45, color: TOKENS.colors.textPrimary }}>
                  When an autonomous agent can inspect the unit tests grading its own output…
                </div>
              </div>
            </Reveal>
          ) : null}

          {/* Left Column: In-Repo Sandbox + Reward Hacking CodePanel (x=30..740, y=195..620) */}
          {frame >= shortcutsCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={shortcutsCue}
              distance={22}
              style={{ position: "absolute", left: 30, top: 195, width: 710 }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <CodePanel
                  title="in-repo sandbox · test_auth.ts"
                  badge="AGENT READS TESTS"
                  tone="rose"
                  lines={HACK_LINES}
                  revealProgress={1}
                  fontSize={20}
                />
                <Reveal frame={frame} fps={fps} start={shortcutsCue + 36} distance={10}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Tag tone="rose" size={19}>
                      <ShieldAlert size={19} /> Reward hacking: green build, fake solution
                    </Tag>
                  </div>
                </Reveal>
              </div>
            </Reveal>
          ) : null}

          {/* Clean evaluation conduits ONLY in the corridor (x=744..926) + vertical score link (x=1290, y=492..548) */}
          {frame >= holdoutCue ? (
            <svg
              width={1680}
              height={880}
              viewBox="0 0 1680 880"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
            >
              {[290, 342, 394].map((y, i) => (
                <React.Fragment key={y}>
                  <SvgLink
                    x1={744}
                    y1={y}
                    x2={926}
                    y2={y}
                    progress={firewallProgress}
                    tone="emerald"
                    strokeWidth={3.5}
                    arrow
                  />
                  {frame >= holdoutCue + 36 ? (
                    <SvgPacket
                      x1={746}
                      y1={y}
                      x2={920}
                      y2={y}
                      progress={pulse(frame, holdoutCue + 36 + i * 18, 56)}
                      tone="emerald"
                      radius={8}
                    />
                  ) : null}
                </React.Fragment>
              ))}

              {/* Vertical conduit from External Scenario Vault (y=492) down into Satisfaction card (y=548) */}
              {frame >= trajectoriesCue ? (
                <>
                  <SvgLink
                    x1={1290}
                    y1={492}
                    x2={1290}
                    y2={548}
                    progress={scoreLinkProgress}
                    tone="emerald"
                    strokeWidth={4}
                    arrow
                  />
                  <SvgPacket
                    x1={1290}
                    y1={494}
                    x2={1290}
                    y2={544}
                    progress={pulse(frame, trajectoriesCue + 14, 42)}
                    tone="emerald"
                    radius={7}
                  />
                </>
              ) : null}
            </svg>
          ) : null}

          {/* Center Barrier: Glowing Holdout Firewall (x=804..868, y=165..765) */}
          {frame >= holdoutCue ? (
            <>
              <Reveal
                frame={frame}
                fps={fps}
                start={holdoutCue}
                distance={10}
                style={{ position: "absolute", left: 804, top: 165, width: 64, height: 595 }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: 16,
                    background: `linear-gradient(180deg, ${TOKENS.colors.accent}, rgba(56,189,248,0.42))`,
                    boxShadow: `0 0 38px ${TOKENS.colors.accentGlow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      writingMode: "vertical-rl",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 21,
                      fontWeight: 800,
                      letterSpacing: "0.16em",
                      color: "#0F172A",
                    }}
                  >
                    HOLDOUT FIREWALL
                  </span>
                </div>
              </Reveal>

              {/* Right Top: External Scenario Vault (x=930..1650, y=195..490) */}
              <Reveal
                frame={frame}
                fps={fps}
                start={holdoutCue + 18}
                distance={22}
                style={{ position: "absolute", left: 930, top: 195, width: 720, height: 295 }}
              >
                <div
                  style={{
                    height: "100%",
                    borderRadius: 22,
                    border: `2.5px solid ${TONE_STYLES.cyan.border}`,
                    backgroundColor: TOKENS.colors.surface,
                    boxShadow: `0 0 32px rgba(56,189,248,0.12)`,
                    padding: "26px 30px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <Tag tone="cyan" size={19}>
                    <Lock size={18} /> EXTERNAL SCENARIO VAULT
                  </Tag>
                  <div style={{ fontSize: 25, fontWeight: 600, lineHeight: 1.38, color: TOKENS.colors.textPrimary }}>
                    Behavioral scenarios the agent{" "}
                    <span style={{ color: TOKENS.colors.accent, fontWeight: 800 }}>cannot inspect</span>
                  </div>
                  <div style={{ display: "flex", gap: 12, marginTop: "auto" }}>
                    {["Scenario A", "Scenario B", "Scenario C"].map((sc) => (
                      <div
                        key={sc}
                        style={{
                          flex: 1,
                          padding: "12px 14px",
                          borderRadius: 12,
                          backgroundColor: TOKENS.colors.surfaceMuted,
                          border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 8,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 700,
                          color: TOKENS.colors.accent,
                        }}
                      >
                        <Lock size={16} /> {sc}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </>
          ) : null}

          {/* Right Bottom: Probabilistic Satisfaction Score card (x=930..1650, y=550..760) */}
          {frame >= trajectoriesCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={trajectoriesCue + 10}
              distance={18}
              style={{ position: "absolute", left: 930, top: 550, width: 720, height: 210 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 22,
                  border: `2.5px solid ${TONE_STYLES.emerald.border}`,
                  backgroundColor: TOKENS.colors.surface,
                  boxShadow: `0 0 36px ${TOKENS.colors.accentEmeraldGlow}`,
                  padding: "20px 30px",
                  display: "flex",
                  alignItems: "center",
                  gap: 28,
                }}
              >
                <GaugeRing
                  percent={96}
                  progress={easeBetween(frame, trajectoriesCue + 12, trajectoriesCue + 88)}
                  tone="emerald"
                  size={146}
                  strokeWidth={14}
                />
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <Tag tone="emerald" size={17}>
                    PROBABILISTIC SATISFACTION
                  </Tag>
                  <div style={{ fontSize: 23, fontWeight: 600, lineHeight: 1.38, color: TOKENS.colors.textPrimary }}>
                    Graded across repeated trajectories — not one brittle pass/fail check
                  </div>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P15: digital twins & cost reality (full-canvas) ---------- */}
      <SceneBeat window={windowC}>
        <div style={BOX_STYLE}>
          {/* Left: Factory Agent (x=30..440, y=250..470) */}
          <div style={{ position: "absolute", left: 30, top: 250, width: 410, height: 220 }}>
            <NodeBox
              tag="LEVEL 4 FACTORY"
              title="Factory Agent"
              subtitle="stress-tests integrations at full speed"
              tone="emerald"
              glow
              style={{ height: "100%" }}
            >
              <div style={{ display: "flex", gap: 10, marginTop: 16, alignItems: "center" }}>
                <Bot size={26} color={TOKENS.colors.accentEmerald} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textSecondary }}>
                  1,000s of checks / day
                </span>
              </div>
            </NodeBox>
          </div>

          {frame >= relentlesslyCue ? (
            <Reveal frame={frame} fps={fps} start={relentlesslyCue} distance={12} style={{ position: "absolute", left: 30, top: 494, width: 410 }}>
              <Tag tone="emerald" size={18}>
                relentless edge-case &amp; failure testing
              </Tag>
            </Reveal>
          ) : null}

          {/* Corridor SVG conduits: strictly x=444..604 (for Twins) or x=444..1084 (for Live APIs) — ZERO text overlap! */}
          <svg
            width={1680}
            height={880}
            viewBox="0 0 1680 880"
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
          >
            {/* Pre-Digital-Twin: Factory -> Live APIs (fades out cleanly with liveOpacity) */}
            {frame >= hammerCue && liveOpacity > 0.02 ? (
              <g opacity={liveOpacity}>
                {[210, 326, 442].map((y2, i) => (
                  <React.Fragment key={y2}>
                    <SvgLink x1={444} y1={360} x2={1084} y2={y2} progress={1} tone="rose" strokeWidth={2.5} dashed opacity={0.55} />
                    <SvgPacket
                      x1={448}
                      y1={360}
                      x2={1078}
                      y2={y2}
                      progress={pulse(frame, hammerCue + i * 18, 52)}
                      tone="rose"
                      radius={9}
                    />
                  </React.Fragment>
                ))}
              </g>
            ) : null}

            {/* Post-Digital-Twin: Factory (x=444) -> Digital Twin Universe left border (x=606) */}
            {frame >= clonesCue ? (
              <>
                {[296, 360, 424].map((y, i) => (
                  <React.Fragment key={y}>
                    <SvgLink
                      x1={444}
                      y1={y}
                      x2={604}
                      y2={y}
                      progress={twinConduitProgress}
                      tone={i === 1 ? "cyan" : "emerald"}
                      strokeWidth={3.5}
                      arrow
                    />
                    {frame >= relentlesslyCue ? (
                      <SvgPacket
                        x1={448}
                        y1={y}
                        x2={598}
                        y2={y}
                        progress={pulse(frame, relentlesslyCue + i * 14, 34)}
                        tone={i === 1 ? "cyan" : "emerald"}
                        radius={8}
                      />
                    ) : null}
                  </React.Fragment>
                ))}
              </>
            ) : null}
          </svg>

          {/* Live external APIs (x=1090..1630, exit & fade smoothly to 0 on "Digital") */}
          {liveOpacity > 0.02 ? (
            <div
              style={{
                position: "absolute",
                left: 1090,
                top: 155,
                width: 540,
                display: "flex",
                flexDirection: "column",
                gap: 20,
                transform: `translateX(${liveX}px)`,
                opacity: liveOpacity,
              }}
            >
              {[
                { name: "Okta", cue: oktaCue },
                { name: "Jira", cue: jiraCue },
                { name: "Slack", cue: slackCue },
              ].map((svc) => (
                <div
                  key={svc.name}
                  style={{
                    position: "relative",
                    height: 96,
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${frame >= limitsCue ? TOKENS.colors.accentRose : frame >= svc.cue ? TOKENS.colors.accentWarm : TOKENS.colors.borderStrong}`,
                    display: "flex",
                    alignItems: "center",
                    padding: "0 26px",
                    gap: 14,
                  }}
                >
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    {svc.name}
                  </span>
                  <Tag tone="rose" size={16}>
                    LIVE API
                  </Tag>
                  {frame >= limitsCue ? (
                    <Reveal
                      frame={frame}
                      fps={fps}
                      start={limitsCue}
                      distance={8}
                      style={{ position: "absolute", right: 16, top: "50%", marginTop: -17 }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          padding: "6px 14px",
                          borderRadius: 999,
                          backgroundColor: TOKENS.colors.accentRose,
                          color: "#0F172A",
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          fontWeight: 800,
                        }}
                      >
                        429 RATE LIMIT
                      </span>
                    </Reveal>
                  ) : null}
                </div>
              ))}
              {frame >= incidentsCue ? (
                <Reveal frame={frame} fps={fps} start={incidentsCue} distance={10}>
                  <Tag tone="rose" size={19}>
                    ⚠ burnt accounts · production incidents
                  </Tag>
                </Reveal>
              ) : null}
            </div>
          ) : null}

          {/* Digital Twin Universe container (x=610..1640, y=125..565) */}
          {frame >= digitalCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={digitalCue}
              distance={24}
              style={{ position: "absolute", left: 610, top: 125, width: 1030, height: 440 }}
            >
              <div
                style={{
                  position: "relative",
                  height: "100%",
                  borderRadius: 24,
                  border: `2.5px solid ${TONE_STYLES.cyan.border}`,
                  backgroundColor: "rgba(56,189,248,0.07)",
                  boxShadow: `0 0 42px ${TOKENS.colors.accentGlow}`,
                  padding: "60px 34px 30px 34px",
                }}
              >
                <div style={{ position: "absolute", left: 28, top: -21, display: "flex", gap: 12 }}>
                  <Tag tone="cyan" size={20}>
                    DIGITAL TWIN UNIVERSE
                  </Tag>
                  <Tag tone="emerald" size={19}>
                    local behavioral clones · zero rate limits
                  </Tag>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
                  {["Okta", "Jira", "Slack", "Workspace"].map((name, i) => (
                    <div
                      key={name}
                      style={{
                        height: 132,
                        borderRadius: 18,
                        backgroundColor: TOKENS.colors.surface,
                        border: `1.5px solid ${frame >= relentlesslyCue ? TONE_STYLES.emerald.border : TOKENS.colors.borderStrong}`,
                        padding: "20px 24px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        {name} <span style={{ color: TOKENS.colors.accent, fontSize: 19, fontFamily: TOKENS.fonts.mono }}>clone</span>
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
                        behavioral twin #{i + 1} · full-speed local runs
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : null}

          {/* Token spend baseline callout: single-line "$1,000/day" value so it NEVER wraps or clips! */}
          {frame >= baselineCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={baselineCue}
              distance={20}
              style={{ position: "absolute", left: 960, top: 615, width: 680 }}
            >
              <StatCallout
                label="TOKEN SPEND BASELINE · STRONGDM"
                value="$1,000 / day"
                detail="per engineer — proving full autonomy demands heavy verification infra"
                tone="amber"
                glow
              />
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
