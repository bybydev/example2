import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Bot, Bug, CheckCircle2, FileText, Lock, MessageSquare, ShieldCheck, User, Zap } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { BrandLogo } from "../../ui/logos";
import { AnimatedNumber, MeterBar, SceneBeat, SectionTitle } from "../../ui/primitives";
import { NodeBox, SvgLink, SvgPacket } from "../../ui/diagrams";
import { clipRange, cueFrame, pulse, sceneWindow } from "../../ui/motion";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { BOX_STYLE, easeBetween, glideX, glideY, Reveal, Tag } from "../shared";

const TRIGGERS = [
  { label: "CVE Advisory", sub: "security signal", Icon: Lock },
  { label: "Flaky Test Alert", sub: "CI failure signal", Icon: Bug },
  { label: "Customer Bug Ticket", sub: "filed automatically", Icon: FileText },
  { label: "Slack Thread", sub: "team signal", Icon: MessageSquare },
];

const BLUEPRINT_NODES = [
  { step: "01", title: "Git branch", kind: "Deterministic", tone: "cyan" as const },
  { step: "02", title: "Implement", kind: "Agentic", tone: "amber" as const },
  { step: "03", title: "Lint & test", kind: "Deterministic", tone: "cyan" as const },
  { step: "04", title: "Fix errors", kind: "Agentic", tone: "amber" as const },
  { step: "05", title: "Open PR", kind: "Deterministic", tone: "cyan" as const },
];

export const Level3PipelinesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clipA = clips[0];
  const clipB = clips[1];
  const clipC = clips[2];
  const beatA = clipRange(clipA, chapter.startFrame, 0, chapter.durationInFrames);
  const beatB = clipRange(clipB, chapter.startFrame, beatA.end, chapter.durationInFrames);
  const beatC = clipRange(clipC, chapter.startFrame, beatB.end, chapter.durationInFrames);

  // P10 cues
  const dispatchCue = cueFrame(clipA, "dispatch", 220, chapter.startFrame);
  const signalsCue = cueFrame(clipA, "signals", 358, chapter.startFrame);
  const advisoryCue = cueFrame(clipA, "advisory", 465, chapter.startFrame);
  const flakyCue = cueFrame(clipA, "flaky", 494, chapter.startFrame);
  const ticketCue = cueFrame(clipA, "ticket", 548, chapter.startFrame);
  const slackCue = cueFrame(clipA, "Slack", 571, chapter.startFrame);
  const isolatedRunCue = cueFrame(clipA, "isolated", 611, chapter.startFrame);
  const orchestratorsCue = cueFrame(clipA, "orchestrators", 760, chapter.startFrame);
  const specsCue = cueFrame(clipA, "specifications", 859, chapter.startFrame);
  const policiesCue = cueFrame(clipA, "policies", 913, chapter.startFrame);
  const triggerCues = [advisoryCue, flakyCue, ticketCue, slackCue];

  // P11 cues
  const mergingCue = cueFrame(clipB, "merging", 242, chapter.startFrame);
  const boxesCue = cueFrame(clipB, "boxes", 615, chapter.startFrame);
  const alternatesCue = cueFrame(clipB, "alternates", 834, chapter.startFrame);
  const focusedCue = cueFrame(clipB, "focused", 943, chapter.startFrame);

  // P12 cues
  const dividendsCue = cueFrame(clipC, "dividends", 341, chapter.startFrame);
  const stubbornCue = cueFrame(clipC, "stubborn", 457, chapter.startFrame);
  const ambiguousCue = cueFrame(clipC, "ambiguous", 641, chapter.startFrame);
  const tokenCue = cueFrame(clipC, "token", 820, chapter.startFrame);
  const burnsCue = cueFrame(clipC, "burns", 968, chapter.startFrame);
  const budgetsCue = cueFrame(clipC, "budgets", 999, chapter.startFrame);

  const windowA = sceneWindow(frame, beatA.start, beatA.end);
  const windowB = sceneWindow(frame, beatB.start, beatB.end);
  const windowC = sceneWindow(frame, beatC.start, beatC.end, { keepAtEnd: true });

  // P10 motion: human starts centered, elevates straight up to top-center balcony (zero overlap!)
  const humanY = glideY(frame, dispatchCue, dispatchCue + 36, -305);
  const busPulse = pulse(frame, signalsCue + 10, 56);
  const govLinesProgress = easeBetween(frame, policiesCue, policiesCue + 30);

  // P11 motion: hero stat shrinks cleanly top-left on "boxes"
  const statX = glideX(frame, boxesCue, boxesCue + 36, -370);
  const statY = glideY(frame, boxesCue, boxesCue + 36, -165);
  const statScale = interpolate(easeBetween(frame, boxesCue, boxesCue + 36), [0, 1], [1, 0.56]);
  const blueprintRunProgress = easeBetween(frame, focusedCue + 10, focusedCue + 175);

  // P12 motion: twin diagram collapses cleanly on "stubborn"; Card 1 glides left on "token" (early, synced!)
  const stubbornCollapse = easeBetween(frame, stubbornCue, stubbornCue + 28);
  const card1X = glideX(frame, tokenCue, tokenCue + 36, -405);
  const spendPercent = interpolate(easeBetween(frame, burnsCue, budgetsCue + 55), [0, 1], [22, 94]);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="slide" from={dispatchCue} volume={0.24} />
      <Sfx name="power-up" from={signalsCue} durationInFrames={36} volume={0.18} />
      <Sfx name="data-blip" from={advisoryCue} volume={0.26} />
      <Sfx name="data-blip" from={ticketCue} volume={0.2} />
      <Sfx name="toggle-on" from={policiesCue} volume={0.26} />
      <Sfx name="chime-positive" from={mergingCue} volume={0.28} />
      <Sfx name="scale-up" from={boxesCue} volume={0.26} />
      <Sfx name="pop-in" from={alternatesCue} volume={0.28} />
      <Sfx name="pop-in" from={alternatesCue + 40} volume={0.2} />
      <Sfx name="ping-radar" from={focusedCue} volume={0.26} />
      <Sfx name="chime-positive" from={dividendsCue} volume={0.28} />
      <Sfx name="slide" from={stubbornCue} volume={0.24} />
      <Sfx name="pop-in" from={ambiguousCue} volume={0.3} />
      <Sfx name="slide" from={tokenCue} volume={0.22} />
      <Sfx name="cash-chime" from={burnsCue} volume={0.28} />

      {/* ---------- P10: human prompts -> system signals (full-canvas) ---------- */}
      <SceneBeat window={windowA}>
        <div style={BOX_STYLE}>
          {/* Top Tier: Human starts centered, elevates straight up into Orchestrator Balcony (x=540..1140, y=15..190) */}
          <div
            style={{
              position: "absolute",
              left: 540,
              top: 320,
              width: 600,
              transform: `translateY(${humanY}px)`,
            }}
          >
            <NodeBox
              tag={frame >= orchestratorsCue ? "LEVEL 3 ROLE" : frame >= dispatchCue ? "STEPPING BACK" : "UP THROUGH LEVEL 2"}
              title={frame >= orchestratorsCue ? "Human Orchestrator" : "Human Dispatcher"}
              subtitle={
                frame >= orchestratorsCue
                  ? "writes specs · sets blast-radius policies · reviews exceptions"
                  : "manually opens a session and dispatches each agent"
              }
              tone={frame >= dispatchCue ? "cyan" : "amber"}
              glow
              style={{ height: 175 }}
            >
              <div style={{ display: "flex", gap: 10, marginTop: 12, alignItems: "center" }}>
                <User size={24} color={frame >= dispatchCue ? TOKENS.colors.accent : TOKENS.colors.accentWarm} />
                {frame >= dispatchCue ? (
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.accent }}>
                    out of the manual trigger path
                  </span>
                ) : (
                  <Tag tone="amber" size={17}>
                    ↓ Start session (manual)
                  </Tag>
                )}
              </div>
            </NodeBox>
          </div>

          {/* Dedicated governance pill strip directly below Orchestrator Balcony (y=210..260, zero collisions!) */}
          {frame >= specsCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={specsCue}
              distance={14}
              style={{
                position: "absolute",
                left: 0,
                top: 214,
                width: 1680,
                display: "flex",
                justifyContent: "center",
                gap: 16,
              }}
            >
              <Tag tone="emerald" size={18}>
                <ShieldCheck size={18} /> Specifications
              </Tag>
              {frame >= policiesCue ? (
                <>
                  <Tag tone="emerald" size={18}>
                    Blast-radius limits
                  </Tag>
                  <Tag tone="emerald" size={18}>
                    Exception review
                  </Tag>
                </>
              ) : null}
            </Reveal>
          ) : null}

          {/* Clean 3-column lower pipeline: Triggers (left) -> Event Bus (center) -> Agent Runs (right) */}
          <svg
            width={1680}
            height={880}
            viewBox="0 0 1680 880"
            style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
          >
            {/* Top-down governance dashed drop-lines from pill strip (y=266) down to Event Bus & Agent Runs */}
            {frame >= policiesCue ? (
              <>
                <SvgLink x1={710} y1={266} x2={710} y2={446} progress={govLinesProgress} tone="emerald" strokeWidth={2.5} dashed arrow />
                <SvgLink x1={1200} y1={266} x2={1200} y2={342} progress={govLinesProgress} tone="emerald" strokeWidth={2.5} dashed arrow />
                <SvgLink x1={1460} y1={266} x2={1460} y2={342} progress={govLinesProgress} tone="emerald" strokeWidth={2.5} dashed arrow />
              </>
            ) : null}

            {/* Trigger -> Event Bus connectors (x=424 -> x=546) */}
            {TRIGGERS.map((trig, i) => {
              if (frame < triggerCues[i]) {
                return null;
              }
              const y1 = 380 + i * 110;
              const y2 = 496 + i * 32;
              return (
                <React.Fragment key={trig.label}>
                  <SvgLink
                    x1={424}
                    y1={y1}
                    x2={546}
                    y2={y2}
                    progress={easeBetween(frame, triggerCues[i], triggerCues[i] + 18)}
                    tone="cyan"
                    strokeWidth={2.5}
                    arrow
                  />
                  <SvgPacket
                    x1={426}
                    y1={y1}
                    x2={542}
                    y2={y2}
                    progress={pulse(frame, triggerCues[i] + 10, 56)}
                    tone="cyan"
                    radius={7}
                  />
                </React.Fragment>
              );
            })}

            {/* Event Bus -> 3 Isolated Agent Runs fan-out connectors (x=874 -> x=1016) */}
            {frame >= isolatedRunCue
              ? [0, 1, 2].map((i) => {
                  const y1 = 502 + i * 44;
                  const y2 = 406 + i * 140;
                  const startF = isolatedRunCue + i * 16;
                  return (
                    <React.Fragment key={i}>
                      <SvgLink
                        x1={874}
                        y1={y1}
                        x2={1016}
                        y2={y2}
                        progress={easeBetween(frame, startF, startF + 20)}
                        tone="emerald"
                        strokeWidth={3}
                        arrow
                      />
                      <SvgPacket
                        x1={878}
                        y1={y1}
                        x2={1010}
                        y2={y2}
                        progress={pulse(frame, startF + 14, 52)}
                        tone="emerald"
                        radius={8}
                      />
                    </React.Fragment>
                  );
                })
              : null}
          </svg>

          {/* Column 1 (Left): 4 Event Triggers stacked cleanly at y=335, 445, 555, 665 */}
          {TRIGGERS.map((trig, i) =>
            frame >= triggerCues[i] ? (
              <Reveal
                key={trig.label}
                frame={frame}
                fps={fps}
                start={triggerCues[i]}
                distance={16}
                style={{ position: "absolute", left: 30, top: 335 + i * 110, width: 390, height: 90 }}
              >
                <div
                  style={{
                    height: "100%",
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "0 20px",
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    boxShadow: "0 10px 24px rgba(0,0,0,0.3)",
                  }}
                >
                  <trig.Icon size={24} color={TOKENS.colors.accent} style={{ flexShrink: 0 }} />
                  <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    <span style={{ fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      {trig.label}
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textMuted }}>
                      {trig.sub}
                    </span>
                  </div>
                </div>
              </Reveal>
            ) : null
          )}

          {/* Column 2 (Center): Glowing Event Bus hub (x=550..870, y=452..640) */}
          {frame >= signalsCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={signalsCue}
              distance={20}
              style={{ position: "absolute", left: 550, top: 452, width: 320, height: 188 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 22,
                  border: `2.5px solid ${TOKENS.colors.accent}`,
                  backgroundColor: "rgba(56,189,248,0.12)",
                  boxShadow: `0 0 ${26 + 20 * busPulse}px ${TOKENS.colors.accentGlow}`,
                  padding: "24px 26px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  <Zap size={28} color={TOKENS.colors.accent} /> Event Bus
                </span>
                <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary, lineHeight: 1.38 }}>
                  platform listens &amp; triggers runs automatically
                </span>
              </div>
            </Reveal>
          ) : null}

          {/* Column 3 (Right): 3 Parallel Headless Agent Runs (x=1020..1650, y=350, 490, 630) */}
          {frame >= isolatedRunCue
            ? [0, 1, 2].map((i) => (
                <Reveal
                  key={i}
                  frame={frame}
                  fps={fps}
                  start={isolatedRunCue + i * 16}
                  distance={18}
                  style={{ position: "absolute", left: 1020, top: 350 + i * 140, width: 630, height: 112 }}
                >
                  <div
                    style={{
                      height: "100%",
                      borderRadius: 18,
                      backgroundColor: TOKENS.colors.surface,
                      border: `2px solid ${TONE_STYLES.emerald.border}`,
                      boxShadow: "0 12px 28px rgba(0,0,0,0.3)",
                      padding: "0 24px",
                      display: "flex",
                      alignItems: "center",
                      gap: 16,
                    }}
                  >
                    <Bot size={28} color={TOKENS.colors.accentEmerald} />
                    <div>
                      <div style={{ fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        Isolated Agent Run #{i + 1}
                      </div>
                      <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textMuted }}>
                        no editor touched · auto-verified PR
                      </div>
                    </div>
                    <span style={{ marginLeft: "auto" }}>
                      <Tag tone="emerald" size={16}>
                        headless
                      </Tag>
                    </span>
                  </div>
                </Reveal>
              ))
            : null}
        </div>
      </SceneBeat>

      {/* ---------- P11: Stripe Minions blueprint (full-canvas) ---------- */}
      <SceneBeat window={windowB}>
        <div style={BOX_STYLE}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1680, display: "flex", justifyContent: "center" }}>
            <Tag tone="emerald" size={21}>
              STRIPE ENGINEERING · MINIONS · FEB 2026
            </Tag>
          </div>

          {/* Hero intro -> 1,300+ stat (centered opener, shrinks cleanly top-left on "boxes") */}
          <div
            style={{
              position: "absolute",
              left: 440,
              top: 225,
              width: 800,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 14,
              transform: `translate(${statX}px, ${statY}px) scale(${statScale})`,
              transformOrigin: "left top",
            }}
          >
            {frame < mergingCue ? (
              <>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 104,
                    fontWeight: 800,
                    letterSpacing: "0.02em",
                    color: TOKENS.colors.accentEmerald,
                    lineHeight: 1.05,
                  }}
                >
                  Stripe Minions
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 600,
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  Internal Level 3 autonomous coding agents
                </div>
              </>
            ) : (
              <>
                <AnimatedNumber
                  to={1300}
                  progress={easeBetween(frame, mergingCue, mergingCue + 64)}
                  suffix="+"
                  tone="emerald"
                  size={130}
                />
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  agent-generated PRs merged weekly
                </div>
                <Reveal frame={frame} fps={fps} start={mergingCue + 10} distance={12}>
                  <Tag tone="cyan" size={20}>
                    0 human-typed lines · still 100% human-reviewed
                  </Tag>
                </Reveal>
              </>
            )}
          </div>

          {/* Warm Devbox + 5-node Hybrid Blueprint Pipeline + Dedicated Execution Track below nodes */}
          {frame >= boxesCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={boxesCue}
              distance={24}
              style={{ position: "absolute", left: 70, top: 315, width: 1540, height: 470 }}
            >
              <div
                style={{
                  position: "relative",
                  height: "100%",
                  borderRadius: 24,
                  border: `2.5px solid ${TONE_STYLES.cyan.border}`,
                  backgroundColor: "rgba(56,189,248,0.06)",
                  boxShadow: `0 0 38px rgba(56,189,248,0.10)`,
                  padding: "56px 36px 28px 36px",
                }}
              >
                <div style={{ position: "absolute", left: 28, top: -22, display: "flex", gap: 12, alignItems: "center" }}>
                  <Tag tone="cyan" size={19}>
                    <BrandLogo name="aws" size={20} /> AWS EC2 WARM DEVBOX
                  </Tag>
                  <Tag tone="emerald" size={19}>
                    boots in ~10s
                  </Tag>
                </div>

                {/* 5 alternating Deterministic / Agentic Blueprint cards */}
                <div style={{ display: "flex", gap: 44, alignItems: "stretch", position: "relative" }}>
                  {BLUEPRINT_NODES.map((node, i) => {
                    const nodeCenterProgress = i / 4;
                    const isActiveStep =
                      frame >= focusedCue &&
                      Math.abs(blueprintRunProgress - nodeCenterProgress) < 0.14;
                    const t = TONE_STYLES[node.tone];
                    return frame >= alternatesCue + i * 20 ? (
                      <Reveal
                        key={node.title}
                        frame={frame}
                        fps={fps}
                        start={alternatesCue + i * 20}
                        distance={18}
                        style={{ flex: 1, height: 225 }}
                      >
                        <div
                          style={{
                            height: "100%",
                            borderRadius: 18,
                            border: `2.5px solid ${isActiveStep ? t.main : t.border}`,
                            backgroundColor:
                              node.tone === "cyan"
                                ? "rgba(56,189,248,0.12)"
                                : "rgba(245,158,11,0.12)",
                            boxShadow: isActiveStep ? `0 0 30px ${t.glow}` : "none",
                            padding: "20px 18px",
                            display: "flex",
                            flexDirection: "column",
                            gap: 10,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 15,
                              fontWeight: 700,
                              color: t.main,
                            }}
                          >
                            NODE {node.step}
                          </span>
                          <span
                            style={{
                              fontFamily: TOKENS.fonts.display,
                              fontSize: 27,
                              fontWeight: 700,
                              color: TOKENS.colors.textPrimary,
                              lineHeight: 1.15,
                            }}
                          >
                            {node.title}
                          </span>
                          <Tag tone={node.tone} size={16}>
                            {node.kind}
                          </Tag>
                          <div
                            style={{
                              marginTop: "auto",
                              fontFamily: TOKENS.fonts.mono,
                              fontSize: 15,
                              color: TOKENS.colors.textSecondary,
                              opacity: frame >= focusedCue ? 1 : 0,
                            }}
                          >
                            {node.tone === "cyan" ? "zero variance" : "scoped reasoning"}
                          </div>
                        </div>
                      </Reveal>
                    ) : (
                      <div key={node.title} style={{ flex: 1, height: 225 }} />
                    );
                  })}

                  {/* Flush SVG arrows between the 5 Blueprint nodes */}
                  <svg
                    width={1468}
                    height={225}
                    viewBox="0 0 1468 225"
                    style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}
                  >
                    {[0, 1, 2, 3].map((i) => {
                      const cardW = (1468 - 4 * 44) / 5; // 258.4
                      const x1 = i * (cardW + 44) + cardW + 4;
                      const x2 = x1 + 36;
                      return (
                        <SvgLink
                          key={i}
                          x1={x1}
                          y1={112}
                          x2={x2}
                          y2={112}
                          progress={easeBetween(
                            frame,
                            alternatesCue + (i + 1) * 20,
                            alternatesCue + (i + 1) * 20 + 16
                          )}
                          tone="cyan"
                          strokeWidth={3.5}
                          arrow
                        />
                      );
                    })}
                  </svg>
                </div>

                {/* Dedicated Execution Track cleanly BELOW the 5 nodes (ZERO text overlap!) */}
                <svg
                  width={1468}
                  height={110}
                  viewBox="0 0 1468 110"
                  style={{ marginTop: 26, display: "block", overflow: "visible" }}
                >
                  <line
                    x1={129}
                    y1={56}
                    x2={1339}
                    y2={56}
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth={4}
                    strokeLinecap="round"
                  />
                  {/* Vertical drop ticks connecting each node center down to the track */}
                  {[0, 1, 2, 3, 4].map((i) => {
                    const cardW = (1468 - 4 * 44) / 5;
                    const cx = i * (cardW + 44) + cardW / 2;
                    const nodeTone = BLUEPRINT_NODES[i].tone;
                    const reached = frame >= focusedCue && blueprintRunProgress >= i / 4 - 0.02;
                    return (
                      <g key={i}>
                        <line
                          x1={cx}
                          y1={0}
                          x2={cx}
                          y2={46}
                          stroke={reached ? TONE_STYLES[nodeTone].main : "rgba(255,255,255,0.16)"}
                          strokeWidth={2}
                          strokeDasharray="4 4"
                        />
                        <circle
                          cx={cx}
                          cy={56}
                          r={8}
                          fill={reached ? TONE_STYLES[nodeTone].main : TOKENS.colors.surfaceMuted}
                          stroke={TONE_STYLES[nodeTone].main}
                          strokeWidth={2.5}
                        />
                      </g>
                    );
                  })}

                  {/* Active Blueprint execution beam + glowing packet */}
                  {frame >= focusedCue ? (
                    <>
                      <SvgLink
                        x1={129}
                        y1={56}
                        x2={1339}
                        y2={56}
                        progress={blueprintRunProgress}
                        tone="emerald"
                        strokeWidth={5}
                      />
                      <SvgPacket
                        x1={129}
                        y1={56}
                        x2={1339}
                        y2={56}
                        progress={blueprintRunProgress}
                        tone="emerald"
                        radius={11}
                        label="hybrid Blueprint execution"
                      />
                    </>
                  ) : null}

                  <text
                    x={734}
                    y={96}
                    textAnchor="middle"
                    fill={TOKENS.colors.textMuted}
                    fontFamily={TOKENS.fonts.mono}
                    fontSize={16}
                    fontWeight={700}
                  >
                    {frame >= focusedCue
                      ? "separating rigid scripts from creative reasoning stops errors from snowballing"
                      : "warm cloud environment ready for Blueprint steps"}
                  </text>
                </svg>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------- P12: leverage & bottlenecks (spacious thesis) ---------- */}
      <SceneBeat window={windowC}>
        <div style={BOX_STYLE}>
          <div style={{ position: "absolute", left: 0, top: 0, width: 1680 }}>
            <SectionTitle
              eyebrow="LEVEL 3 ECONOMICS"
              title="Level 3: Leverage & New Bottlenecks"
              tone="cyan"
              style={{ marginBottom: 0 }}
            />
          </div>

          {/* Twin-beneficiary opener: cleanly fades out on "stubborn" to be replaced by compact summary pill */}
          {stubbornCollapse < 0.99 ? (
            <div
              style={{
                position: "absolute",
                left: 360,
                top: 195,
                width: 960,
                opacity: interpolate(stubbornCollapse, [0, 0.85], [1, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(stubbornCollapse, [0, 1], [0, -40])}px)`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 20,
              }}
            >
              <NodeBox
                tag="SHARED PLATFORM PRINCIPLE"
                title="Fast devbox · strict linters · modular docs"
                subtitle="whatever makes human developers faster makes coding agents stronger too"
                tone="cyan"
                glow
                style={{ width: 920, height: 150 }}
              />
              <svg width={920} height={66} viewBox="0 0 920 66">
                <SvgLink x1={460} y1={4} x2={250} y2={60} progress={1} tone="cyan" strokeWidth={3} arrow />
                <SvgLink x1={460} y1={4} x2={670} y2={60} progress={1} tone="emerald" strokeWidth={3} arrow />
              </svg>
              <div style={{ display: "flex", gap: 220 }}>
                <Tag tone="neutral" size={22}>
                  <User size={21} /> Human Devs
                </Tag>
                <Tag tone="emerald" size={22}>
                  <Bot size={21} /> AI Agents
                </Tag>
              </div>
              <div style={{ height: 52, marginTop: 8 }}>
                {frame >= dividendsCue ? (
                  <Reveal frame={frame} fps={fps} start={dividendsCue} distance={14}>
                    <Tag tone="emerald" size={25}>
                      <CheckCircle2 size={24} /> 2× Platform ROI
                    </Tag>
                  </Reveal>
                ) : null}
              </div>
            </div>
          ) : null}

          {/* Clean single-line collapsed ROI recap pill once bottleneck cards take over */}
          {frame >= stubbornCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={stubbornCue + 6}
              distance={10}
              style={{
                position: "absolute",
                left: 0,
                top: 136,
                width: 1680,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <Tag tone="emerald" size={18}>
                <CheckCircle2 size={18} /> Shared Platform = 2× ROI — yet two stubborn bottlenecks remain
              </Tag>
            </Reveal>
          ) : null}

          {/* Bottleneck Card 1: starts centered (left: 465, w: 750), glides cleanly to left: 60 on "token" */}
          {frame >= stubbornCue ? (
            <div
              style={{
                position: "absolute",
                left: 465,
                top: 230,
                width: 750,
                height: 440,
                transform: `translateX(${card1X}px)`,
              }}
            >
              <Reveal frame={frame} fps={fps} start={stubbornCue} distance={22} style={{ width: "100%", height: "100%" }}>
                <div
                  style={{
                    height: "100%",
                    borderRadius: 24,
                    border: `2.5px solid ${TONE_STYLES.amber.border}`,
                    backgroundColor: TOKENS.colors.surface,
                    boxShadow: "0 18px 40px rgba(0,0,0,0.35)",
                    padding: "32px 34px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  <Tag tone="amber" size={20}>
                    BOTTLENECK 1 · SPEC CLARITY
                  </Tag>
                  {frame >= ambiguousCue ? (
                    <>
                      <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.35, color: TOKENS.colors.textPrimary }}>
                        Vague ticket →{" "}
                        <span style={{ color: TOKENS.colors.accentWarm }}>12 subtly wrong PRs</span>
                      </div>
                      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
                        {Array.from({ length: 12 }, (_, i) =>
                          frame >= ambiguousCue + i * 8 ? (
                            <span
                              key={i}
                              style={{
                                width: 52,
                                height: 38,
                                borderRadius: 10,
                                border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                                backgroundColor: "rgba(245,158,11,0.14)",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontFamily: TOKENS.fonts.mono,
                                fontSize: 15,
                                fontWeight: 700,
                                color: TOKENS.colors.accentWarm,
                              }}
                            >
                              PR
                            </span>
                          ) : (
                            <span key={i} style={{ width: 52, height: 38 }} />
                          )
                        )}
                      </div>
                      <div style={{ marginTop: "auto", fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textMuted }}>
                        ambiguity multiplies across parallel runs
                      </div>
                    </>
                  ) : (
                    <div style={{ fontSize: 25, color: TOKENS.colors.textSecondary, lineHeight: 1.45 }}>
                      Specification quality becomes critical as parallel runs scale across the repo…
                    </div>
                  )}
                </div>
              </Reveal>
            </div>
          ) : null}

          {/* Bottleneck Card 2: symmetric right column (left: 870..1620), reveals right on "token" */}
          {frame >= tokenCue ? (
            <Reveal
              frame={frame}
              fps={fps}
              start={tokenCue}
              distance={24}
              style={{ position: "absolute", left: 870, top: 230, width: 750, height: 440 }}
            >
              <div
                style={{
                  height: "100%",
                  borderRadius: 24,
                  border: `2.5px solid ${TONE_STYLES.rose.border}`,
                  backgroundColor: TOKENS.colors.surface,
                  boxShadow: `0 0 36px ${TOKENS.colors.accentRoseGlow}, 0 18px 40px rgba(0,0,0,0.35)`,
                  padding: "32px 34px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <Tag tone="rose" size={20}>
                  BOTTLENECK 2 · TOKEN ECONOMICS
                </Tag>
                <div style={{ fontSize: 30, fontWeight: 700, lineHeight: 1.35, color: TOKENS.colors.textPrimary }}>
                  Unbounded retries →{" "}
                  <span style={{ color: TOKENS.colors.accentRose }}>compute spend spike</span>
                </div>
                <MeterBar
                  label="Autonomous token burn"
                  percent={spendPercent}
                  tone="rose"
                  valueLabel={frame >= burnsCue ? "HIGH" : "RISING"}
                  height={30}
                />
                <div style={{ marginTop: "auto", fontFamily: TOKENS.fonts.mono, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  bound retry loops · curate prompt context strictly
                </div>
              </div>
            </Reveal>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
