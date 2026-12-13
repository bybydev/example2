import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AlertTriangle, Bot, CheckCircle2, GitPullRequest, User } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { NodeBox, SvgLink, SvgPacket, SvgPathDraw } from "../../ui/diagrams";
import { BrandChip } from "../../ui/logos";
import { clipRange, cueFrame, pulse, sceneWindow } from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, Reveal, SvgBezierPacket, Tag } from "../shared";

const MANUAL_STEPS = ["Open ticket", "Gather context", "Prompt edits", "Open PR"];

export const Level1WallChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const clipC = clips[2];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);
  const beatC = clipRange(clipC, chapter.startFrame, beatB.end, chapter.durationInFrames);

  // P4 cues
  const seatsCue = cueFrame(clipA, "seats", 175, chapter.startFrame);
  const infraCue = cueFrame(clipA, "infrastructure", 304, chapter.startFrame);
  const pluginCue = cueFrame(clipA, "plugin", 448, chapter.startFrame);
  const ticketCue = cueFrame(clipA, "ticket", 648, chapter.startFrame);
  const tribalCue = cueFrame(clipA, "tribal", 679, chapter.startFrame);
  const editsCue = cueFrame(clipA, "edits", 753, chapter.startFrame);
  const pullCue = cueFrame(clipA, "pull", 791, chapter.startFrame);
  const untouchedCue = cueFrame(clipA, "untouched", 892, chapter.startFrame);
  const manualStepCues = [ticketCue, tribalCue, editsCue, pullCue];

  // P5 cues
  const surgesCue = cueFrame(clipB, "surges", 222, chapter.startFrame);
  const backlogsCue = cueFrame(clipB, "backlogs", 331, chapter.startFrame);
  const rubberCue = cueFrame(clipB, "rubber", 440, chapter.startFrame);
  const doraCue = cueFrame(clipB, "DORA", 762, chapter.startFrame);
  const amplifiesCue = cueFrame(clipB, "amplifies", 878, chapter.startFrame);

  // P6 cues
  const simultaneouslyCue = cueFrame(clipC, "simultaneously", 206, chapter.startFrame);
  const saturateCue = cueFrame(clipC, "saturate", 404, chapter.startFrame);
  const valleyCue = cueFrame(clipC, "valley", 628, chapter.startFrame);
  const managersCue = cueFrame(clipC, "managers", 667, chapter.startFrame);
  const rethinkingCue = cueFrame(clipC, "rethinking", 856, chapter.startFrame);
  const isolatedCue = cueFrame(clipC, "isolated", 894, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end);
  const windowB = sceneWindow(frame, beatB.start, beatB.end);
  const windowC = sceneWindow(frame, beatC.start, beatC.end, { keepAtEnd: true });

  // P4 smooth vertical reframe: title + badge start grouped in vertical center, lift on "plugin"
  const p4Lift = easeBetween(frame, pluginCue, pluginCue + 34);
  const p4HeaderY = interpolate(p4Lift, [0, 1], [160, 0]);
  const perimeterProgress = easeBetween(frame, untouchedCue, untouchedCue + 40);

  // P5 smooth motion
  const surgeSize = interpolate(easeBetween(frame, surgesCue, surgesCue + 28), [0, 1], [7, 12]);
  const doraShift = easeBetween(frame, doraCue, doraCue + 34);
  const wallScale = interpolate(doraShift, [0, 1], [1, 0.88]);
  const wallShiftY = interpolate(doraShift, [0, 1], [55, -18]);
  const bypassProgress = easeBetween(frame, rubberCue, rubberCue + 46);

  // P6 J-curve segments (synced strictly to narration — recovery waits until "rethinking"/"isolated")
  const curveBase = easeBetween(frame, beatC.start + 8, simultaneouslyCue);
  const curvePlunge = easeBetween(frame, saturateCue - 20, valleyCue + 24);
  const curveRecover = easeBetween(frame, rethinkingCue, isolatedCue + 75);
  const retreatArrow = easeBetween(frame, managersCue, managersCue + 36);

  return (
    <Stage chapterIndex="03" chapterTitle={chapter.title} tone="amber">
      <Sfx name="click-subtle" from={seatsCue} volume={0.22} />
      <Sfx name="toggle-on" from={infraCue} volume={0.26} />
      <Sfx name="pop-in" from={pluginCue} volume={0.3} />
      <Sfx name="tick-digital" from={ticketCue} volume={0.28} />
      <Sfx name="tick-digital" from={editsCue} volume={0.22} />
      <Sfx name="marker-draw" from={untouchedCue} volume={0.26} />
      <Sfx name="riser-short" from={surgesCue} durationInFrames={36} volume={0.16} />
      <Sfx name="thud-low" from={backlogsCue} volume={0.3} />
      <Sfx name="error-buzz" from={rubberCue} volume={0.28} />
      <Sfx name="slide" from={doraCue} volume={0.24} />
      <Sfx name="bubble-pop" from={simultaneouslyCue} volume={0.3} />
      <Sfx name="glitch-short" from={saturateCue} volume={0.28} />
      <Sfx name="power-down" from={valleyCue} durationInFrames={40} volume={0.22} />
      <Sfx name="power-up" from={isolatedCue} durationInFrames={40} volume={0.2} />

      {/* ---------- P4: why teams default to Level 1 (spacious thesis) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          {/* Title + LEVEL 1 badge grouped tightly; starts centered, lifts cleanly on "plugin" */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 1680,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 22,
              transform: `translateY(${p4HeaderY}px)`,
            }}
          >
            <SectionTitle
              eyebrow="LEVEL 1 · THE DEFAULT SETTING"
              title="Level 1: Assisted Coding"
              tone="amber"
              style={{ marginBottom: 0 }}
            />

            <div style={{ display: "flex", gap: 16, alignItems: "center", justifyContent: "center" }}>
              <span
                style={{
                  padding: "12px 28px",
                  borderRadius: 16,
                  border: `3px solid ${TOKENS.colors.accentWarm}`,
                  backgroundColor: "rgba(245,158,11,0.14)",
                  boxShadow: `0 0 28px ${TOKENS.colors.accentWarmGlow}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 36,
                  fontWeight: 800,
                  color: TOKENS.colors.accentWarm,
                }}
              >
                LEVEL 1
              </span>
              <Tag tone="amber" size={21}>
                Enterprise AI seats
              </Tag>
              {frame >= infraCue ? (
                <Reveal frame={frame} fps={fps} start={infraCue} distance={14}>
                  <Tag tone="emerald" size={21}>
                    <CheckCircle2 size={20} /> 0 infrastructure changes
                  </Tag>
                </Reveal>
              ) : null}
            </div>

            {/* Tool brand chips on "seats" (fades out softly once lower tiers mount to keep canvas clean) */}
            {frame >= seatsCue ? (
              <div
                style={{
                  display: "flex",
                  gap: 14,
                  opacity: interpolate(p4Lift, [0, 0.85], [1, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  }),
                }}
              >
                <Reveal frame={frame} fps={fps} start={seatsCue} distance={12}>
                  <BrandChip name="cursor" size={22} />
                </Reveal>
                <Reveal frame={frame} fps={fps} start={seatsCue + 10} distance={12}>
                  <BrandChip name="github-copilot" size={22} />
                </Reveal>
                <Reveal frame={frame} fps={fps} start={seatsCue + 20} distance={12}>
                  <BrandChip name="claude-code" size={22} />
                </Reveal>
              </div>
            ) : null}
          </div>

          {/* Local workstation loop on "plugin" */}
          {frame >= pluginCue ? (
            <div style={{ position: "absolute", left: 160, top: 280, width: 1360, height: 158 }}>
              <div style={{ display: "flex", gap: 64, height: "100%" }}>
                <Reveal frame={frame} fps={fps} start={pluginCue} style={{ flex: 1 }}>
                  <NodeBox
                    tag="STEP 1"
                    title="IDE plugin / CLI agent"
                    subtitle="installed on your machine"
                    tone="cyan"
                    style={{ height: 154 }}
                  />
                </Reveal>
                <Reveal frame={frame} fps={fps} start={pluginCue + 20} style={{ flex: 1 }}>
                  <NodeBox
                    tag="STEP 2"
                    title="Local machine"
                    subtitle="prompts run locally, alone"
                    tone="amber"
                    style={{ height: 154 }}
                  />
                </Reveal>
                <Reveal frame={frame} fps={fps} start={pluginCue + 40} style={{ flex: 1 }}>
                  <NodeBox
                    tag="STEP 3"
                    title="Open a PR"
                    subtitle="into the same old pipeline"
                    tone="amber"
                    style={{ height: 154 }}
                  />
                </Reveal>
              </div>
              {/* Flush SVG arrows between the 3 workstation nodes */}
              <svg
                width={1360}
                height={158}
                viewBox="0 0 1360 158"
                style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
              >
                <SvgLink
                  x1={414}
                  y1={77}
                  x2={470}
                  y2={77}
                  progress={easeBetween(frame, pluginCue + 18, pluginCue + 32)}
                  tone="cyan"
                  strokeWidth={3.5}
                  arrow
                />
                <SvgLink
                  x1={888}
                  y1={77}
                  x2={944}
                  y2={77}
                  progress={easeBetween(frame, pluginCue + 38, pluginCue + 52)}
                  tone="amber"
                  strokeWidth={3.5}
                  arrow
                />
              </svg>
            </div>
          ) : null}

          {/* Manual handoff chain + untouched perimeter */}
          <div style={{ position: "absolute", left: 110, top: 515, width: 1460, height: 240 }}>
            {frame >= untouchedCue ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 22,
                  border: `3px dashed ${TONE_STYLES.amber.border}`,
                  backgroundColor: "rgba(245,158,11,0.04)",
                  opacity: perimeterProgress,
                }}
              >
                <div style={{ position: "absolute", left: 26, top: -19 }}>
                  <Tag tone="amber" size={18}>
                    LEGACY MANUAL HANDOFFS — UNCHANGED
                  </Tag>
                </div>
              </div>
            ) : null}

            <div style={{ position: "relative", padding: "58px 36px 0 36px" }}>
              <div style={{ display: "flex", gap: 44 }}>
                {MANUAL_STEPS.map((step, i) =>
                  frame >= manualStepCues[i] ? (
                    <Reveal
                      key={step}
                      frame={frame}
                      fps={fps}
                      start={manualStepCues[i]}
                      distance={16}
                      style={{ flex: 1 }}
                    >
                      <div
                        style={{
                          height: 118,
                          borderRadius: 16,
                          backgroundColor: TOKENS.colors.surface,
                          border: `2px solid ${TONE_STYLES.amber.border}`,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          gap: 10,
                          padding: "0 16px",
                        }}
                      >
                        <User size={26} color={TOKENS.colors.accentWarm} />
                        <span
                          style={{
                            fontSize: 23,
                            fontWeight: 700,
                            color: TOKENS.colors.textPrimary,
                            textAlign: "center",
                          }}
                        >
                          {step}
                        </span>
                      </div>
                    </Reveal>
                  ) : (
                    <div key={step} style={{ flex: 1, height: 118 }} />
                  )
                )}
              </div>

              {/* Flush connectors between the 4 manual steps */}
              <svg
                width={1388}
                height={118}
                viewBox="0 0 1388 118"
                style={{ position: "absolute", left: 36, top: 58, overflow: "visible", pointerEvents: "none" }}
              >
                {[0, 1, 2].map((i) => {
                  const boxW = (1388 - 3 * 44) / 4; // 314px
                  const x1 = i * (boxW + 44) + boxW + 4;
                  const x2 = x1 + 36;
                  return (
                    <SvgLink
                      key={i}
                      x1={x1}
                      y1={59}
                      x2={x2}
                      y2={59}
                      progress={easeBetween(frame, manualStepCues[i + 1], manualStepCues[i + 1] + 18)}
                      tone="amber"
                      strokeWidth={3}
                      arrow
                    />
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* ---------- P5: the review wall (full-canvas) ---------- */}
      <SceneBeat window={windowB}>
        <div style={BOX_STYLE}>
          {/* Review wall diagram assembly: centered cleanly, scales smoothly up on "DORA" to make room below */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: 1680,
              height: 620,
              transform: `translateY(${wallShiftY}px) scale(${wallScale})`,
              transformOrigin: "center top",
            }}
          >
            {/* Top telemetry strip (zero overlap with flow nodes) */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 16,
                width: 1680,
                display: "flex",
                justifyContent: "center",
                gap: 20,
              }}
            >
              {frame >= surgesCue ? (
                <Reveal frame={frame} fps={fps} start={surgesCue} distance={12}>
                  <Tag tone="amber" size={21}>
                    +51% PR diff size
                  </Tag>
                </Reveal>
              ) : null}
              {frame >= backlogsCue ? (
                <Reveal frame={frame} fps={fps} start={backlogsCue + 16} distance={12}>
                  <Tag tone="rose" size={21}>
                    +441% review wait time
                  </Tag>
                </Reveal>
              ) : null}
            </div>

            {/* Source: AI coding agents (left: 110..460, y: 200..385) */}
            <div style={{ position: "absolute", left: 110, top: 200, width: 350, height: 185 }}>
              <NodeBox
                tag="SOURCE"
                title="AI Coding Agents"
                subtitle="large diffs in minutes"
                tone="cyan"
                glow
                style={{ height: "100%" }}
              />
            </div>

            {/* Narrow Senior Reviewer gate (left: 846..954, y: 105..480) */}
            <div
              style={{
                position: "absolute",
                left: 846,
                top: 105,
                width: 108,
                height: 375,
                borderRadius: 18,
                border: `3px solid ${TOKENS.colors.accentWarm}`,
                backgroundColor: "rgba(245,158,11,0.14)",
                boxShadow: `0 0 32px ${TOKENS.colors.accentWarmGlow}`,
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
                  letterSpacing: "0.14em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                SENIOR REVIEWER
              </span>
            </div>
            <div
              style={{
                position: "absolute",
                left: 770,
                top: 492,
                width: 260,
                textAlign: "center",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 700,
                color: TOKENS.colors.accentWarm,
              }}
            >
              fixed bandwidth
            </div>

            {/* Output: Merged PRs (left: 1220..1570, y: 200..385) */}
            <div style={{ position: "absolute", left: 1220, top: 200, width: 350, height: 185 }}>
              <NodeBox
                tag="OUTPUT"
                title="Merged PRs"
                subtitle="after human gate"
                tone="emerald"
                style={{ height: "100%" }}
              />
            </div>

            {/* Flow links, surging packets, and curved bypass lane */}
            <svg
              width={1680}
              height={640}
              viewBox="0 0 1680 640"
              style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
            >
              {/* Main incoming pipe */}
              <SvgLink x1={466} y1={292} x2={838} y2={292} progress={1} tone="cyan" strokeWidth={3} opacity={0.45} />
              {[230, 292, 354].map((y, i) => (
                <SvgPacket
                  key={y}
                  x1={466}
                  y1={292}
                  x2={838}
                  y2={y}
                  progress={pulse(frame, beatB.start + 14 + i * 14, frame >= surgesCue ? 38 : 54)}
                  tone={frame >= surgesCue ? "amber" : "cyan"}
                  radius={surgeSize}
                />
              ))}

              {/* Narrow trickle out of the reviewer gate */}
              <SvgLink x1={960} y1={292} x2={1214} y2={292} progress={1} tone="emerald" strokeWidth={3.5} arrow />
              <SvgPacket
                x1={964}
                y1={292}
                x2={1208}
                y2={292}
                progress={pulse(frame, beatB.start + 20, 96)}
                tone="emerald"
                radius={8}
              />

              {/* Rubber-stamp bypass curve cleanly below the gate, with true Bezier packet */}
              {frame >= rubberCue ? (
                <>
                  <SvgPathDraw
                    d="M 285 390 C 460 615, 1180 615, 1395 390"
                    progress={bypassProgress}
                    tone="rose"
                    strokeWidth={4.5}
                  />
                  <SvgBezierPacket
                    p0={[285, 390]}
                    p1={[460, 615]}
                    p2={[1180, 615]}
                    p3={[1395, 390]}
                    progress={pulse(frame, rubberCue + 12, 74)}
                    tone="rose"
                    radius={10}
                  />
                </>
              ) : null}
            </svg>

            {/* Queued PR backlog cards neatly stacked flush against the left face of the gate */}
            {frame >= backlogsCue
              ? [0, 1, 2, 3].map((i) => (
                  <Reveal
                    key={i}
                    frame={frame}
                    fps={fps}
                    start={backlogsCue + i * 14}
                    distance={14}
                    style={{
                      position: "absolute",
                      left: 615 + (i % 2) * 14,
                      top: 120 + i * 86,
                      width: 204,
                      height: 74,
                    }}
                  >
                    <div
                      style={{
                        transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 2.5}deg)`,
                        height: "100%",
                        borderRadius: 14,
                        backgroundColor: TOKENS.colors.surfaceElevated,
                        border: `2px solid ${TOKENS.colors.accentRose}`,
                        boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 10,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 700,
                        color: TOKENS.colors.accentRose,
                      }}
                    >
                      <GitPullRequest size={20} /> PR #{418 + i} queued
                    </div>
                  </Reveal>
                ))
              : null}

            {/* Bypass lane pill mounted cleanly under the nadir */}
            {frame >= rubberCue ? (
              <Reveal
                frame={frame}
                fps={fps}
                start={rubberCue + 18}
                distance={12}
                style={{
                  position: "absolute",
                  left: 0,
                  top: 572,
                  width: 1680,
                  display: "flex",
                  justifyContent: "center",
                }}
              >
                <Tag tone="rose" size={20}>
                  <AlertTriangle size={19} /> +31.3% PRs merged without review (Faros)
                </Tag>
              </Reveal>
            ) : null}
          </div>

          {/* Dedicated lower band for DORA 2025 amplifier callout (zero overlap with bypass lane!) */}
          {frame >= doraCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={doraCue}
              distance={26}
              style={{ position: "absolute", left: 140, top: 615, width: 1400, height: 205 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 24,
                  border: `2.5px solid ${TOKENS.colors.accentRose}`,
                  backgroundColor: TOKENS.colors.surface,
                  boxShadow: `0 0 42px ${TOKENS.colors.accentRoseGlow}, 0 18px 40px rgba(0,0,0,0.4)`,
                  padding: "24px 36px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 36,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  <Tag tone="rose" size={18}>
                    GOOGLE DORA 2025 · n = 5,000
                  </Tag>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    AI amplifies whatever delivery system it lands in
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 800,
                  }}
                >
                  <span style={{ color: TOKENS.colors.accent }}>AI Speed</span>
                  <span style={{ color: TOKENS.colors.textMuted }}>×</span>
                  <span style={{ color: TOKENS.colors.accentWarm }}>Fragile Pipeline</span>
                  <span style={{ color: TOKENS.colors.textMuted }}>=</span>
                  <span
                    style={{
                      color: TOKENS.colors.accentRose,
                      padding: "8px 20px",
                      borderRadius: 14,
                      backgroundColor: TONE_STYLES.rose.bg,
                      border: `2px solid ${TONE_STYLES.rose.border}`,
                      boxShadow: frame >= amplifiesCue ? `0 0 28px ${TOKENS.colors.accentRoseGlow}` : "none",
                    }}
                  >
                    Delivery Instability
                  </span>
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P6: the adoption valley (J-curve) ---------- */}
      <SceneBeat window={windowC}>
        <div style={BOX_STYLE}>
          <div style={{ position: "absolute", left: 110, top: 60, width: 1460, height: 730 }}>
            <svg width={1460} height={630} viewBox="0 0 1460 630" style={{ overflow: "visible" }}>
              {/* Subtle horizontal blueprint gridlines */}
              {[135, 220, 395, 480].map((y) => (
                <line
                  key={y}
                  x1={80}
                  y1={y}
                  x2={1410}
                  y2={y}
                  stroke="rgba(255,255,255,0.05)"
                  strokeWidth={1.5}
                />
              ))}

              {/* Shaded trough area under baseline */}
              <path
                d="M 520 310 C 640 340, 700 475, 830 482 C 915 486, 985 430, 1055 310 Z"
                fill="rgba(251,113,133,0.11)"
                opacity={curvePlunge}
              />
              {/* Shaded emerald recovery area above baseline */}
              <path
                d="M 1055 310 C 1150 225, 1255 140, 1370 86 L 1370 310 Z"
                fill="rgba(52,211,153,0.12)"
                opacity={curveRecover}
              />

              {/* Axes + baseline scaffold */}
              <SvgLink x1={80} y1={560} x2={1410} y2={560} progress={1} tone="neutral" strokeWidth={3} arrow />
              <SvgLink x1={80} y1={560} x2={80} y2={36} progress={1} tone="neutral" strokeWidth={3} arrow />
              <SvgLink x1={80} y1={310} x2={1410} y2={310} progress={1} tone="neutral" strokeWidth={2} dashed opacity={0.55} />

              {/* Curve segments */}
              <SvgPathDraw d="M 80 310 L 520 310" progress={curveBase} tone="neutral" strokeWidth={5} />
              <SvgPathDraw d="M 520 310 C 640 340, 700 475, 830 482" progress={curvePlunge} tone="rose" strokeWidth={6.5} />
              <SvgPathDraw d="M 830 482 C 1010 488, 1170 250, 1370 86" progress={curveRecover} tone="emerald" strokeWidth={6.5} />

              {/* Dashed retreat arrow curving out of the trough on "managers" */}
              {frame >= managersCue ? (
                <>
                  <path
                    d="M 836 485 Q 940 520, 1052 528"
                    fill="none"
                    stroke={TOKENS.colors.accentRose}
                    strokeWidth={3}
                    strokeDasharray="8 7"
                    pathLength={1}
                    strokeDashoffset={1 - retreatArrow}
                  />
                  {retreatArrow > 0.85 ? (
                    <polygon
                      points="1062,529 1046,521 1047,536"
                      fill={TOKENS.colors.accentRose}
                      opacity={interpolate(retreatArrow, [0.85, 1], [0, 1])}
                    />
                  ) : null}
                  <text
                    x={1074}
                    y={534}
                    fill={TOKENS.colors.accentRose}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={18}
                    fontWeight={700}
                    opacity={retreatArrow}
                  >
                    teams retreat here
                  </text>
                </>
              ) : null}

              {/* Axis labels */}
              <text x={1404} y={602} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={19} fontWeight={700}>
                TIME →
              </text>
              <text x={100} y={58} fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={20} fontWeight={700}>
                TEAM DELIVERY THROUGHPUT
              </text>
              <text x={1404} y={298} textAnchor="end" fill={TOKENS.colors.textMuted} fontFamily={TOKENS.fonts.mono} fontSize={17}>
                pre-AI baseline
              </text>
            </svg>

            {/* 4 spawned local agents neatly above the baseline */}
            {frame >= simultaneouslyCue
              ? [0, 1, 2, 3].map((i) => (
                  <Reveal
                    key={i}
                    frame={frame}
                    fps={fps}
                    start={simultaneouslyCue + i * 14}
                    distance={14}
                    style={{ position: "absolute", left: 135 + i * 106, top: 215 + (i % 2) * 26, width: 92, height: 50 }}
                  >
                    <div
                      style={{
                        height: "100%",
                        borderRadius: 12,
                        border: `2px solid ${TOKENS.colors.accentWarm}`,
                        backgroundColor: "rgba(245,158,11,0.14)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        color: TOKENS.colors.accentWarm,
                      }}
                    >
                      <Bot size={19} /> A{i + 1}
                    </div>
                  </Reveal>
                ))
              : null}

            {/* Warning callouts placed cleanly to the LEFT of the plunge (zero curve overlap!) */}
            {frame >= saturateCue ? (
              <>
                <Reveal frame={frame} fps={fps} start={saturateCue} style={{ position: "absolute", left: 120, top: 360 }}>
                  <Tag tone="rose" size={20}>
                    CI saturated · flaky builds
                  </Tag>
                </Reveal>
                <Reveal frame={frame} fps={fps} start={saturateCue + 24} style={{ position: "absolute", left: 120, top: 426 }}>
                  <Tag tone="rose" size={20}>
                    reviewers drown in diffs
                  </Tag>
                </Reveal>
              </>
            ) : null}

            {/* J-curve label cleanly centered below the X-axis (zero axis collision!) */}
            {frame >= valleyCue ? (
              <Reveal
                frame={frame}
                fps={fps}
                start={valleyCue}
                style={{ position: "absolute", left: 660, top: 610 }}
              >
                <Tag tone="rose" size={22}>
                  THE ADOPTION J-CURVE
                </Tag>
              </Reveal>
            ) : null}

            {/* Recovery label cleanly at top-right */}
            {frame >= isolatedCue ? (
              <Reveal frame={frame} fps={fps} start={isolatedCue} style={{ position: "absolute", left: 890, top: 52 }}>
                <Tag tone="emerald" size={21}>
                  <CheckCircle2 size={20} /> Sandbox + automated validation
                </Tag>
              </Reveal>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
