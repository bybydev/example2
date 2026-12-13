import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bot, Layers, User } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { clipRange, cueFrame, pulse, sceneWindow, springAt } from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, glideX, glideY, Reveal, Tag } from "../shared";

const FACTORY_STAGES: { title: string; sub: string }[] = [
  { title: "Intake", sub: "tickets & signals" },
  { title: "Sandbox", sub: "isolated run" },
  { title: "Tests", sub: "automated checks" },
  { title: "Governance", sub: "release rules" },
];

const LADDER: {
  level: string;
  title: string;
  role: string;
  desc: string;
  bottleneck: string;
  humanPos: number;
  tone: SemanticTone;
}[] = [
  {
    level: "L1",
    title: "Assisted Coding",
    role: "Execution Engine",
    desc: "Human prompts locally and approves every diff.",
    bottleneck: "review queue",
    humanPos: 0,
    tone: "amber",
  },
  {
    level: "L2",
    title: "Verification Loops",
    role: "Outcome Reviewer",
    desc: "Parallel agents repair against automated checks.",
    bottleneck: "loop quality",
    humanPos: 1,
    tone: "cyan",
  },
  {
    level: "L3",
    title: "Event Pipelines",
    role: "Orchestrator",
    desc: "Signals trigger runs; humans handle exceptions.",
    bottleneck: "spec clarity",
    humanPos: 2,
    tone: "cyan",
  },
  {
    level: "L4",
    title: "Dark Factory",
    role: "System Designer",
    desc: "Specs compile into verified software.",
    bottleneck: "verification",
    humanPos: 3,
    tone: "emerald",
  },
];

const ROLE_SLOTS = ["Code", "Review", "Policy", "Design"];

export const OrgVsDevChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);

  // P2 cues
  const shapiroCue = cueFrame(clipA, "Shapiro", 236, chapter.startFrame);
  const autocompleteCue = cueFrame(clipA, "autocomplete", 435, chapter.startFrame);
  const biggerCue = cueFrame(clipA, "bigger", 589, chapter.startFrame);
  const intakeCue = cueFrame(clipA, "intake", 713, chapter.startFrame);
  const envCue = cueFrame(clipA, "environments", 744, chapter.startFrame);
  const testingCue = cueFrame(clipA, "testing", 777, chapter.startFrame);
  const govCue = cueFrame(clipA, "governance", 809, chapter.startFrame);
  const parallelCue = cueFrame(clipA, "parallel", 881, chapter.startFrame);

  // P3 cues
  const fourCue = cueFrame(clipB, "four", 113, chapter.startFrame, 0);
  const l1Cue = cueFrame(clipB, "Level", 234, chapter.startFrame, 0);
  const executionCue = cueFrame(clipB, "execution", 288, chapter.startFrame);
  const l2Cue = cueFrame(clipB, "Two", 442, chapter.startFrame);
  const loopsCue = cueFrame(clipB, "loops", 523, chapter.startFrame);
  const l3Cue = cueFrame(clipB, "Three", 630, chapter.startFrame);
  const orchestratorsCue = cueFrame(clipB, "orchestrators", 768, chapter.startFrame);
  const l4Cue = cueFrame(clipB, "Four", 864, chapter.startFrame, 1);
  const designersCue = cueFrame(clipB, "designers", 1058, chapter.startFrame);
  const upstreamCue = cueFrame(clipB, "leap", 1100, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end);
  const windowB = sceneWindow(frame, beatB.start, beatB.end, { keepAtEnd: true });

  // P2 smooth motion: start grouped vertically centered, lift on "bigger"
  const p2Expand = easeBetween(frame, biggerCue, biggerCue + 36);
  const titleLiftY = interpolate(p2Expand, [0, 1], [120, 0]);
  const nodeGlideX = glideX(frame, biggerCue, biggerCue + 38, -565);
  const nodeGlideY = glideY(frame, biggerCue, biggerCue + 38, 175);
  const stageCues = [intakeCue, envCue, testingCue, govCue];
  const haloPulse = pulse(frame, beatA.start + 10, 64);

  // P3 smooth motion: opening header glides up when L1 enters, cards stay self-centered via springs
  const p3OpenLift = springAt(frame, fps, l1Cue, { damping: 18, stiffness: 130 });
  const s2 = springAt(frame, fps, l2Cue, { damping: 18, stiffness: 130 });
  const s3 = springAt(frame, fps, l3Cue, { damping: 18, stiffness: 130 });
  const s4 = springAt(frame, fps, l4Cue, { damping: 18, stiffness: 130 });
  const ladderX = 645 - 215 * s2 - 215 * s3 - 215 * s4;

  // Monotonically ascending leverage arc tracks L1 -> L2 -> L3 -> L4
  const arcTarget =
    0.22 * springAt(frame, fps, l1Cue) +
    0.26 * s2 +
    0.26 * s3 +
    0.26 * springAt(frame, fps, designersCue);

  const cardEnterCues = [l1Cue, l2Cue, l3Cue, l4Cue];
  const cardHighlightCues = [executionCue, loopsCue, orchestratorsCue, designersCue];

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="click-subtle" from={shapiroCue} volume={0.3} />
      <Sfx name="pop-in" from={autocompleteCue} volume={0.2} />
      <Sfx name="scale-up" from={biggerCue} volume={0.26} />
      <Sfx name="data-blip" from={intakeCue} volume={0.26} />
      <Sfx name="data-blip" from={testingCue} volume={0.2} />
      <Sfx name="error-buzz" from={parallelCue} volume={0.28} />
      <Sfx name="pop-in" from={l1Cue} volume={0.28} />
      <Sfx name="slide" from={l2Cue} volume={0.24} />
      <Sfx name="slide" from={l3Cue} volume={0.24} />
      <Sfx name="chime-positive" from={l4Cue} volume={0.28} />

      {/* ---------- P2: personal tiers vs org factory (spacious thesis) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          {/* Title starts grouped near vertical center, lifts cleanly on "bigger" */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 1680,
              transform: `translateY(${titleLiftY}px)`,
            }}
          >
            <SectionTitle
              eyebrow="THE CONFUSION TO CLEAR UP FIRST"
              title="Developer Speed vs. Factory Maturity"
              tone="cyan"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Org factory frame (expands on "bigger") */}
          {frame >= biggerCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={biggerCue}
              distance={18}
              style={{ position: "absolute", left: 30, top: 150, width: 1620, height: 645 }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: 26,
                  border: `2.5px solid ${TONE_STYLES.cyan.border}`,
                  backgroundColor: "rgba(56,189,248,0.05)",
                  boxShadow: `0 0 40px rgba(56,189,248,0.08)`,
                }}
              >
                <div style={{ position: "absolute", left: 28, top: -20 }}>
                  <Tag tone="cyan" size={20}>
                    ORG SOFTWARE FACTORY
                  </Tag>
                </div>

                {/* 4 pipeline stages synced to exact spoken words */}
                {FACTORY_STAGES.map((stage, i) => {
                  const x = 36 + i * 402;
                  return frame >= stageCues[i] ? (
                    <Reveal
                      key={stage.title}
                      frame={frame}
                      fps={fps}
                      start={stageCues[i]}
                      distance={18}
                      style={{ position: "absolute", left: x, top: 58, width: 360, height: 146 }}
                    >
                      <NodeBox
                        tag={`STAGE ${i + 1}`}
                        title={stage.title}
                        subtitle={stage.sub}
                        tone="cyan"
                        style={{ height: "100%" }}
                      />
                    </Reveal>
                  ) : null;
                })}

                {/* Flush arrows drawn progressively as each next stage mounts */}
                <svg
                  width={1620}
                  height={645}
                  viewBox="0 0 1620 645"
                  style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}
                >
                  {[0, 1, 2].map((i) => {
                    const xStart = 36 + i * 402 + 362;
                    const xEnd = 36 + (i + 1) * 402 - 4;
                    return (
                      <SvgLink
                        key={i}
                        x1={xStart}
                        y1={131}
                        x2={xEnd}
                        y2={131}
                        progress={easeBetween(frame, stageCues[i + 1], stageCues[i + 1] + 20)}
                        tone="cyan"
                        strokeWidth={3.5}
                        arrow
                      />
                    );
                  })}

                  {/* 5 converging agent lanes from Local Dev right border (x=436) to Manual Review left border (x=1208) */}
                  {frame >= parallelCue ? (
                    <>
                      {[0, 1, 2, 3, 4].map((i) => {
                        const yStart = 352 + i * 32;
                        const yEnd = 416;
                        const trackProg = easeBetween(frame, parallelCue + i * 4, parallelCue + 24 + i * 4);
                        return (
                          <React.Fragment key={i}>
                            <SvgLink
                              x1={436}
                              y1={yStart}
                              x2={1208}
                              y2={yEnd}
                              progress={trackProg}
                              tone="emerald"
                              strokeWidth={2}
                              dashed
                              opacity={0.42}
                            />
                            <SvgPacket
                              x1={438}
                              y1={yStart}
                              x2={1202}
                              y2={yEnd}
                              progress={pulse(frame, parallelCue + i * 10, 52)}
                              tone="emerald"
                              radius={9}
                            />
                          </React.Fragment>
                        );
                      })}
                    </>
                  ) : null}
                </svg>

                {/* Manual review choke point on "parallel" */}
                {frame >= parallelCue ? (
                  <>
                    <Reveal
                      frame={frame}
                      fps={fps}
                      start={parallelCue}
                      distance={18}
                      style={{ position: "absolute", left: 1214, top: 326, width: 370, height: 180 }}
                    >
                      <NodeBox
                        tag="STILL LEVEL 1"
                        title="Manual Review"
                        subtitle="single human choke point"
                        tone="amber"
                        glow
                        style={{ height: "100%" }}
                      />
                    </Reveal>
                    <Reveal
                      frame={frame}
                      fps={fps}
                      start={parallelCue + 22}
                      distance={12}
                      style={{ position: "absolute", left: 660, top: 538 }}
                    >
                      <Tag tone="amber" size={19}>
                        5 parallel agents → same company bottleneck
                      </Tag>
                    </Reveal>
                  </>
                ) : null}
              </div>
            </Reveal>
          ) : null}

          {/* Local dev node: grouped below centered title, glides cleanly into Org frame bottom-left on "bigger" */}
          <div
            style={{
              position: "absolute",
              left: 635,
              top: 295,
              width: 396,
              transform: `translate(${nodeGlideX}px, ${nodeGlideY}px)`,
            }}
          >
            {/* Clean rounded-rect halo matching the card geometry */}
            <div
              style={{
                position: "absolute",
                inset: -12,
                borderRadius: 28,
                border: `2px solid ${TONE_STYLES.amber.border}`,
                opacity: (1 - p2Expand) * 0.55 * (1 - haloPulse),
                transform: `scale(${0.99 + 0.04 * haloPulse})`,
                pointerEvents: "none",
              }}
            />
            <NodeBox
              tag="INDIVIDUAL · LEVELS 0–5"
              title="Local Dev"
              subtitle="one laptop, one engineer"
              tone="amber"
              glow
            >
              <div style={{ display: "flex", gap: 10, marginTop: 14, alignItems: "center" }}>
                <User size={24} color={TOKENS.colors.accentWarm} />
                <Bot size={24} color={TOKENS.colors.accentEmerald} />
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  personal coding tiers
                </span>
              </div>
            </NodeBox>

            <div style={{ display: "flex", gap: 10, marginTop: 18, minHeight: 44, flexWrap: "wrap" }}>
              {frame >= shapiroCue ? (
                <Reveal frame={frame} fps={fps} start={shapiroCue} distance={14}>
                  <Tag tone="amber" size={17}>
                    Shapiro 0–5
                  </Tag>
                </Reveal>
              ) : null}
              {frame >= autocompleteCue ? (
                <Reveal frame={frame} fps={fps} start={autocompleteCue} distance={14}>
                  <Tag tone="amber" size={17}>
                    Autocomplete → Local Agents
                  </Tag>
                </Reveal>
              ) : null}
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ---------- P3: the four-level ladder (full-canvas) ---------- */}
      <SceneBeat window={windowB}>
        <div style={BOX_STYLE}>
          {/* Opening framing sub-beat before L1 enters (prevents 9.6s empty screen!) */}
          {p3OpenLift < 0.99 ? (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 28,
                opacity: interpolate(p3OpenLift, [0, 0.7], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(p3OpenLift, [0, 1], [0, -80])}px)`,
                pointerEvents: "none",
              }}
            >
              <Tag tone="cyan" size={20}>
                <Layers size={20} /> PLATFORM ENGINEERING MATURITY MODEL
              </Tag>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 60,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                  letterSpacing: "-0.02em",
                }}
              >
                Four Organizational Stages
              </div>
              <div style={{ display: "flex", gap: 22, marginTop: 8 }}>
                {["L1", "L2", "L3", "L4"].map((lvl, idx) => {
                  const lit = frame >= fourCue + idx * 8;
                  const tone = LADDER[idx].tone;
                  const t = TONE_STYLES[tone];
                  return (
                    <div
                      key={lvl}
                      style={{
                        width: 110,
                        height: 68,
                        borderRadius: 16,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 30,
                        fontWeight: 800,
                        backgroundColor: lit ? t.bg : "rgba(255,255,255,0.03)",
                        border: `2px solid ${lit ? t.main : TOKENS.colors.border}`,
                        color: lit ? t.main : TOKENS.colors.textMuted,
                      }}
                    >
                      {lvl}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Top leverage axis + monotonically ascending leverage curve */}
          {frame >= l1Cue ? (
            <>
              <Reveal
                frame={frame}
                fps={fps}
                start={l1Cue}
                distance={14}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 6,
                  width: 1680,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 21,
                  fontWeight: 800,
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                HUMAN LEVERAGE MOVES UPSTREAM ↗
              </Reveal>

              <svg
                width={1680}
                height={180}
                viewBox="0 0 1680 180"
                style={{ position: "absolute", left: 0, top: 36, overflow: "visible" }}
              >
                <SvgPathDraw
                  d="M 80 158 L 1600 158"
                  progress={easeBetween(frame, l1Cue, l1Cue + 30)}
                  tone="neutral"
                  strokeWidth={2}
                  opacity={0.45}
                />
                {/* Monotonically ascending leverage curve (L1 low -> L4 high) */}
                <SvgPathDraw
                  d="M 150 148 C 560 142, 1080 96, 1525 22"
                  progress={arcTarget}
                  tone="emerald"
                  strokeWidth={5}
                />
                {arcTarget > 0.94 ? (
                  <polygon
                    points="1534,18 1515,17 1524,33"
                    fill={TOKENS.colors.accentEmerald}
                    opacity={interpolate(arcTarget, [0.94, 1], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })}
                  />
                ) : null}
              </svg>
            </>
          ) : null}

          {/* Self-centering 4-column ascending staircase */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 230,
              width: 1680,
              height: 560,
              transform: `translateX(${ladderX}px)`,
            }}
          >
            <div style={{ display: "flex", gap: 40, alignItems: "flex-start" }}>
              {LADDER.map((lvl, i) => {
                const visible = frame >= cardEnterCues[i];
                const highlighted = frame >= cardHighlightCues[i];
                const stepLift = (3 - i) * 16; // gentle ascending staircase: L1 +48 -> L4 +0
                if (!visible) {
                  return <div key={lvl.level} style={{ width: 390, height: 500, flexShrink: 0 }} />;
                }
                const t = TONE_STYLES[lvl.tone];
                return (
                  <Reveal
                    key={lvl.level}
                    frame={frame}
                    fps={fps}
                    start={cardEnterCues[i]}
                    distance={28}
                    style={{ width: 390, height: 500, flexShrink: 0, marginTop: stepLift }}
                  >
                    <div
                      style={{
                        height: "100%",
                        backgroundColor: TOKENS.colors.surface,
                        border: `2.5px solid ${highlighted ? t.main : t.border}`,
                        borderRadius: 24,
                        padding: "28px 28px",
                        boxShadow: highlighted
                          ? `0 0 38px ${t.glow}, 0 18px 40px rgba(0,0,0,0.38)`
                          : "0 14px 32px rgba(0,0,0,0.3)",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 58,
                            fontWeight: 800,
                            color: t.main,
                            lineHeight: 1,
                          }}
                        >
                          {lvl.level}
                        </span>
                        {/* Compact visual track showing Human Node moving upstream */}
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                          {ROLE_SLOTS.map((slot, sIdx) => {
                            const isHuman = sIdx === lvl.humanPos;
                            return (
                              <div
                                key={slot}
                                style={{
                                  width: isHuman ? 28 : 10,
                                  height: 10,
                                  borderRadius: 999,
                                  backgroundColor: isHuman ? t.main : "rgba(255,255,255,0.12)",
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>

                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 32,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          marginTop: 14,
                          lineHeight: 1.15,
                        }}
                      >
                        {lvl.title}
                      </div>

                      <div style={{ marginTop: 18 }}>
                        <Tag tone={lvl.tone} size={18}>
                          <User size={17} /> {lvl.role}
                        </Tag>
                      </div>

                      <div
                        style={{
                          fontSize: 22,
                          lineHeight: 1.45,
                          color: TOKENS.colors.textSecondary,
                          marginTop: 20,
                        }}
                      >
                        {lvl.desc}
                      </div>

                      <div
                        style={{
                          marginTop: "auto",
                          paddingTop: 14,
                          borderTop: `1px solid ${TOKENS.colors.border}`,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 16,
                          color: TOKENS.colors.textMuted,
                        }}
                      >
                        bottleneck:{" "}
                        <span style={{ color: t.main, fontWeight: 700 }}>{lvl.bottleneck}</span>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {frame >= upstreamCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={upstreamCue}
              distance={14}
              style={{
                position: "absolute",
                left: 0,
                bottom: 8,
                width: 1680,
                textAlign: "center",
              }}
            >
              <Pill tone="emerald" size="md">
                typing syntax → shaping constraints
              </Pill>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
