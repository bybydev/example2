import React from "react";
import {
  Bot,
  ChevronRight,
  CircleCheck,
  Cpu,
  EyeOff,
  GitCommitHorizontal,
  ShieldAlert,
  TrendingUp,
  TriangleAlert,
} from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { CodePanel, SvgLink } from "../../ui/diagrams";
import type { CodeLine } from "../../ui/diagrams";
import { AnimatedNumber, MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const PR_LINES: CodeLine[] = [
  { text: "feat(payments): split checkout flow", tone: "cyan", highlight: true },
  { text: " src/checkout/session.ts  |  +212 -48", tone: "neutral" },
  { text: " src/checkout/retry.ts    |  +96 -12", tone: "neutral" },
  { text: " test/checkout.test.ts    |  +140 -0", tone: "neutral" },
];

const DIFF_LINES: CodeLine[] = [
  { text: "function notify(user) {", tone: "neutral" },
  { text: "  send(user.profile.email)", tone: "rose", highlight: true },
  { text: "}", tone: "neutral" },
  { text: "// bot: missing null check on user", tone: "emerald" },
];

const NITPICKS = [
  "Style nit: prefer const",
  "Speculative warning",
  "Minor variable rename",
  "Duplicate comment",
  "Trailing whitespace",
  "Unused helper import",
] as const;

export const BotsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const [clip7, clip8, clip9] = clips;
  const beat7 = clipRange(clip7, chapter.startFrame, 0, chapter.durationInFrames);
  const beat8 = clipRange(clip8, chapter.startFrame, 0, chapter.durationInFrames);
  const beat9 = clipRange(clip9, chapter.startFrame, 0, chapter.durationInFrames);

  // Beat 7 cues
  const installCue = cueFrame(clip7, "install", 143, chapter.startFrame);
  const floodCue = cueFrame(clip7, "flood", 422, chapter.startFrame);
  const collapseCue = cueFrame(clip7, "collapse", 584, chapter.startFrame);
  const dashboardsCue = cueFrame(clip7, "dashboards", 745, chapter.startFrame);

  // Beat 8 cues
  const seventyCue = cueFrame(clip8, "seventy", 149, chapter.startFrame);
  const boundariesCue = cueFrame(clip8, "boundaries", 285, chapter.startFrame);
  const standardsCue = cueFrame(clip8, "standards", 581, chapter.startFrame);
  const quicklyCue = cueFrame(clip8, "quickly", 718, chapter.startFrame);
  const violatesCue = cueFrame(clip8, "violates", 794, chapter.startFrame);
  const duplicatesCue = cueFrame(clip8, "duplicates", 847, chapter.startFrame);

  // Beat 9 cues
  const automaticallyCue = cueFrame(clip9, "automatically", 179, chapter.startFrame);
  const bounceCue = cueFrame(clip9, "bounce", 296, chapter.startFrame);
  const secondCue = cueFrame(clip9, "Second", 436, chapter.startFrame);
  const approvalCue = cueFrame(clip9, "approval", 497, chapter.startFrame);
  const pushesCue = cueFrame(clip9, "pushes", 548, chapter.startFrame);
  const staleCue = cueFrame(clip9, "stale", 596, chapter.startFrame);
  const filtersCue = cueFrame(clip9, "filters", 764, chapter.startFrame);

  const window7 = sceneWindow(frame, beat7.start, beat7.end, {});
  const window8 = sceneWindow(frame, beat8.start, beat8.end, {});
  const window9 = sceneWindow(frame, beat9.start, beat9.end, { keepAtEnd: true });

  // Beat 7 motion
  const botBadgeP = springAt(frame, fps, installCue);
  const glide7P = springAt(frame, fps, dashboardsCue, { damping: 20, stiffness: 120 });
  const dashP = springAt(frame, fps, dashboardsCue + 12);
  const dashBarsP = progressBetween(frame, dashboardsCue + 16, dashboardsCue + 52);
  const collapsed = frame >= collapseCue;

  // Beat 8 motion
  const zoomP = springAt(frame, fps, seventyCue, { damping: 20, stiffness: 90 });
  const mapRevealP = fadeIn(frame, seventyCue, 24);
  const linkDrawP = progressBetween(frame, seventyCue + 10, boundariesCue + 16);
  const banner8P = springAt(frame, fps, boundariesCue);
  const standardsP = springAt(frame, fps, standardsCue);
  const violatesP = springAt(frame, fps, violatesCue);
  const duplicatesP = springAt(frame, fps, duplicatesCue);

  // Beat 9 motion
  const trapGlideP = springAt(frame, fps, secondCue, { damping: 20, stiffness: 120 });
  const trap2P = springAt(frame, fps, secondCue + 12);
  const v1P = springAt(frame, fps, approvalCue);
  const v2P = springAt(frame, fps, pushesCue);
  const staleP = springAt(frame, fps, staleCue);
  const filtersP = springAt(frame, fps, filtersCue);
  const rounds = frame >= bounceCue ? Math.min(9, 1 + Math.floor((frame - bounceCue) / 36)) : 1;
  const tokenBurnP = progressBetween(frame, bounceCue, secondCue + 80);
  const packetFwd = frame >= automaticallyCue ? ((frame - automaticallyCue) % 52) / 52 : 0;
  const packetRet = frame >= automaticallyCue ? (((frame - automaticallyCue) + 26) % 52) / 52 : 0;

  // Beat 8 service nodes (1640 x 590 blueprint canvas; center diff panel is x: 490..1150, y: 125..405)
  const outerServices = [
    { key: "auth", label: "Auth Service", sub: "Session & token rules", x: 36, y: 34, linkX1: 396, linkY1: 102, linkX2: 490, linkY2: 200 },
    { key: "billing", label: "Billing Service", sub: "Idempotency invariant", x: 1244, y: 34, linkX1: 1244, linkY1: 102, linkX2: 1150, linkY2: 200 },
    { key: "data", label: "Data Layer", sub: "Schema & tenant isolation", x: 36, y: 400, linkX1: 396, linkY1: 468, linkX2: 490, linkY2: 335 },
    { key: "gateway", label: "API Gateway", sub: "Shared notification bus", x: 1244, y: 400, linkX1: 1244, linkY1: 468, linkX2: 1150, linkY2: 335 },
  ] as const;

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      <Sfx name="pop-in" from={installCue} volume={0.26} />
      <Sfx name="bubble-pop" from={floodCue} volume={0.28} />
      <Sfx name="bubble-pop" from={floodCue + 12} volume={0.2} />
      <Sfx name="bubble-pop" from={floodCue + 24} volume={0.2} />
      <Sfx name="toggle-off" from={collapseCue} volume={0.28} />
      <Sfx name="error-buzz" from={dashboardsCue} volume={0.28} />
      <Sfx name="scale-down" from={seventyCue} volume={0.28} />
      <Sfx name="pop-in" from={standardsCue} volume={0.28} />
      <Sfx name="pop-in" from={violatesCue} volume={0.28} />
      <Sfx name="ping-radar" from={duplicatesCue} volume={0.28} />
      <Sfx name="typing-loop" from={bounceCue} durationInFrames={60} volume={0.14} />
      <Sfx name="slide" from={secondCue} durationInFrames={28} volume={0.24} />
      <Sfx name="glitch-short" from={staleCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={filtersCue} volume={0.32} />

      {/* BEAT 7: Alert Fatigue & Dashboard Latency Masking (symmetrical 820 + 60 + 820 = 1700px) */}
      <SceneBeat window={window7}>
        <div style={{ position: "relative", width: 1700, height: 640, margin: "0 auto" }}>
          {/* Left PR Thread Card (fixed 630px height, starts centered at 440, glides to 0) */}
          <div
            style={{
              position: "absolute",
              left: interpolate(glide7P, [0, 1], [440, 0]),
              top: 0,
              width: 820,
              height: 630,
            }}
          >
            <div
              style={{
                height: "100%",
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.cyan.border}`,
                borderRadius: 26,
                padding: "26px 30px",
                boxShadow: "0 18px 40px rgba(0,0,0,0.32)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
                  <span style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                    PR #482 · feat(payments)
                  </span>
                  {botBadgeP > 0.01 ? (
                    <span
                      style={{
                        opacity: botBadgeP,
                        transform: `scale(${interpolate(botBadgeP, [0, 1], [0.85, 1])})`,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "8px 16px",
                        borderRadius: 999,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1.5px solid ${TONE_STYLES.amber.border}`,
                        color: TOKENS.colors.accentWarm,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 18,
                        fontWeight: 800,
                      }}
                    >
                      <Bot size={19} /> AI Review Bot · 0m 12s
                    </span>
                  ) : null}
                </div>

                <CodePanel
                  title="files changed (3)"
                  tone="cyan"
                  lines={PR_LINES}
                  revealProgress={progressBetween(frame, beat7.start + 10, installCue + 30)}
                  fontSize={19}
                />
              </div>

              {/* Fixed-height 240px Comments Zone (zero card jumping) */}
              <div style={{ height: 240, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                {frame < floodCue ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 12,
                      padding: "22px 24px",
                      borderRadius: 16,
                      backgroundColor: "rgba(255,255,255,0.03)",
                      border: `1.5px dashed ${TOKENS.colors.border}`,
                      color: TOKENS.colors.textSecondary,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 20,
                    }}
                  >
                    <Bot size={22} color={TOKENS.colors.accentWarm} />
                    <span>{frame >= installCue ? "Bot posting automated comments" : "Waiting for automated review"}</span>
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        style={{
                          width: 9,
                          height: 9,
                          borderRadius: "50%",
                          backgroundColor: TOKENS.colors.accentWarm,
                          opacity: 0.35 + Math.abs(Math.sin((frame + i * 10) * 0.14)) * 0.65,
                        }}
                      />
                    ))}
                  </div>
                ) : !collapsed ? (
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                    {NITPICKS.map((label, idx) => {
                      const p = springAt(frame, fps, floodCue + idx * 10);
                      return (
                        <div
                          key={label}
                          style={{
                            height: 64,
                            opacity: p,
                            transform: `translateY(${interpolate(p, [0, 1], [16, 0])}px)`,
                            padding: "12px 16px",
                            borderRadius: 14,
                            backgroundColor: TONE_STYLES.amber.bg,
                            border: `1.5px solid ${TONE_STYLES.amber.border}`,
                            color: TOKENS.colors.accentWarm,
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 18,
                            fontWeight: 700,
                            display: "flex",
                            alignItems: "center",
                            gap: 10,
                          }}
                        >
                          <TriangleAlert size={18} />
                          <span>{label}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={slideUpStyle(frame, fps, collapseCue, 14)}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "20px 24px",
                        borderRadius: 16,
                        backgroundColor: "rgba(255,255,255,0.04)",
                        border: `1.5px solid ${TOKENS.colors.borderStrong}`,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12, color: TOKENS.colors.textSecondary, fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 700 }}>
                        <ChevronRight size={22} />
                        <span>6 bot comments collapsed</span>
                      </div>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: TOKENS.colors.textMuted, fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700 }}>
                        <EyeOff size={18} /> Ignored by reviewer
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Leadership Dashboard Illusion Card (flush 630px height, 60px gap at left: 880) */}
          {dashP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 880,
                top: 0,
                width: 820,
                height: 630,
                opacity: dashP,
                transform: `translateX(${interpolate(dashP, [0, 1], [36, 0])}px)`,
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.rose.main}`,
                  borderRadius: 26,
                  padding: "28px 34px",
                  boxShadow: `0 0 38px ${TONE_STYLES.rose.glow}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, letterSpacing: "0.06em", color: TOKENS.colors.accentRose }}>
                    LEADERSHIP DASHBOARD · DX WARNING
                  </span>
                  <Pill tone="rose" size="sm">LATENCY MASKED</Pill>
                </div>

                {/* Fake-Fast Bot Metric: proportional tiny 4% bar so 12s vs 17.6h is unmistakably clear! */}
                <div
                  style={{
                    padding: "20px 24px",
                    borderRadius: 18,
                    backgroundColor: "rgba(52, 211, 153, 0.06)",
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 21, fontWeight: 700, color: TOKENS.colors.textSecondary }}>
                      Bot First Response (reported as &ldquo;pickup&rdquo;)
                    </span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 28, fontWeight: 800, color: TOKENS.colors.accentEmerald }}>
                        12s
                      </span>
                      <Pill tone="amber" size="sm">ILLUSION</Pill>
                    </div>
                  </div>
                  <div style={{ height: 22, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.07)", overflow: "hidden" }}>
                    <div
                      style={{
                        width: `${Math.max(3.5, 4.5 * dashBarsP)}%`,
                        height: "100%",
                        borderRadius: 999,
                        backgroundColor: TOKENS.colors.accentEmerald,
                      }}
                    />
                  </div>
                </div>

                {/* Real Human Review Pickup Time: full 100% rose bar + climbing sparkline */}
                <div
                  style={{
                    padding: "22px 24px",
                    borderRadius: 18,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `2px solid ${TONE_STYLES.rose.main}`,
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 21, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      First Human Review (actual reality)
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 32, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      17.6h
                    </span>
                  </div>
                  <div style={{ height: 24, borderRadius: 999, backgroundColor: "rgba(255,255,255,0.08)", overflow: "hidden", marginBottom: 16 }}>
                    <div
                      style={{
                        width: `${100 * dashBarsP}%`,
                        height: "100%",
                        borderRadius: 999,
                        background: `linear-gradient(90deg, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentRose})`,
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 700, color: TOKENS.colors.accentRose }}>
                      <TrendingUp size={18} /> CLIMBING EVERY QUARTER
                    </span>
                    <svg width={170} height={42} viewBox="0 0 170 42">
                      <polyline
                        points="6,36 58,28 110,18 164,6"
                        fill="none"
                        stroke={TOKENS.colors.accentRose}
                        strokeWidth={3.5}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx={164} cy={6} r={5} fill={TOKENS.colors.accentRose} />
                    </svg>
                  </div>
                </div>

                <div style={{ fontSize: 21, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
                  Instant bot comments trick dashboards while human queues keep growing.
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* BEAT 8: 70% Architectural Context Blind Spot (Connected Microservice Blueprint) */}
      <SceneBeat window={window8}>
        <div style={{ width: 1640, margin: "0 auto" }}>
          <div
            style={{
              position: "relative",
              width: 1640,
              height: 590,
              transform: `scale(${interpolate(zoomP, [0, 1], [1.14, 1.0])})`,
              transformOrigin: "center center",
            }}
          >
            {/* Outer blueprint boundary (enters on camera zoom-out, zero pre-reveal) */}
            {mapRevealP > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  opacity: mapRevealP,
                  border: `2px dashed rgba(251, 113, 133, 0.32)`,
                  borderRadius: 28,
                  backgroundColor: "rgba(15, 23, 42, 0.42)",
                }}
              />
            ) : null}

            {/* Connected Microservice Architecture SVG Links */}
            {mapRevealP > 0.01 ? (
              <svg
                width={1640}
                height={590}
                viewBox="0 0 1640 590"
                style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
              >
                {outerServices.map((svc) => {
                  const conflict =
                    (svc.key === "billing" && frame >= violatesCue) ||
                    (svc.key === "gateway" && frame >= duplicatesCue);
                  return (
                    <SvgLink
                      key={svc.key}
                      x1={svc.linkX1}
                      y1={svc.linkY1}
                      x2={svc.linkX2}
                      y2={svc.linkY2}
                      progress={linkDrawP}
                      tone={conflict ? "rose" : "neutral"}
                      strokeWidth={conflict ? 4 : 2.5}
                      dashed={!conflict}
                      opacity={conflict ? 1 : 0.45 * mapRevealP}
                    />
                  );
                })}
              </svg>
            ) : null}

            {/* 4 Explicit-Coordinate Outer Service Boxes */}
            {mapRevealP > 0.01
              ? outerServices.map((svc) => {
                  const isBilling = svc.key === "billing";
                  const isGateway = svc.key === "gateway";
                  const lit =
                    (isBilling && frame >= violatesCue) ||
                    (isGateway && frame >= duplicatesCue);
                  const litP = isBilling ? violatesP : isGateway ? duplicatesP : 0;

                  return (
                    <div
                      key={svc.key}
                      style={{
                        position: "absolute",
                        left: svc.x,
                        top: svc.y,
                        width: 360,
                        height: 136,
                        opacity: mapRevealP,
                        borderRadius: 20,
                        backgroundColor: lit ? TONE_STYLES.rose.bg : TOKENS.colors.surface,
                        border: `2px solid ${lit ? TONE_STYLES.rose.main : TOKENS.colors.border}`,
                        boxShadow: lit ? `0 0 34px ${TONE_STYLES.rose.glow}` : "none",
                        padding: "18px 22px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span
                          style={{
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 19,
                            fontWeight: 800,
                            color: lit ? TOKENS.colors.accentRose : TOKENS.colors.textPrimary,
                          }}
                        >
                          {svc.label.toUpperCase()}
                        </span>
                        {lit ? (
                          <ShieldAlert size={22} color={TOKENS.colors.accentRose} />
                        ) : (
                          <Cpu size={20} color={TOKENS.colors.textMuted} />
                        )}
                      </div>
                      {lit && litP > 0.01 ? (
                        <div style={{ opacity: litP, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                          {isBilling ? "Violates product invariant!" : "Duplicates existing service!"}
                        </div>
                      ) : (
                        <div style={{ fontSize: 18, color: TOKENS.colors.textMuted }}>{svc.sub}</div>
                      )}
                    </div>
                  );
                })
              : null}

            {/* Center Isolated Diff Spotlight Window (x: 490..1150, y: 120..405) */}
            <div
              style={{
                position: "absolute",
                left: 490,
                top: 120,
                width: 660,
                borderRadius: 20,
                boxShadow:
                  frame >= quicklyCue
                    ? `0 0 42px ${TONE_STYLES.emerald.glow}`
                    : `0 0 28px rgba(52, 211, 153, 0.16)`,
              }}
            >
              <CodePanel
                title="isolated-diff-window.ts"
                badge="BOT SPOTLIGHT ✓"
                tone="emerald"
                lines={DIFF_LINES}
                revealProgress={progressBetween(frame, beat8.start + 10, seventyCue + 10)}
                fontSize={21}
              />
              <div
                style={{
                  textAlign: "center",
                  marginTop: 12,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 800,
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                Isolated diff check: missing null check → caught
              </div>
            </div>

            {/* Bottom Center 70% Blind Spot Banner (clear of all 4 corner cards) */}
            {banner8P > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: "50%",
                  bottom: 16,
                  transform: `translateX(-50%) scale(${interpolate(banner8P, [0, 1], [0.92, 1])})`,
                  opacity: banner8P,
                  padding: "12px 26px",
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `2px solid ${TONE_STYLES.rose.main}`,
                  color: TOKENS.colors.accentRose,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 19,
                  fontWeight: 800,
                  whiteSpace: "nowrap",
                }}
              >
                70% MISSED (QODO) · ARCHITECTURE · BOUNDARIES · BUSINESS RULES
              </div>
            ) : null}
          </div>

          {/* Bottom 34.6% Adherence Meter */}
          <div style={{ minHeight: 118, marginTop: 20 }}>
            {standardsP > 0.01 ? (
              <div
                style={{
                  opacity: standardsP,
                  transform: `translateY(${interpolate(standardsP, [0, 1], [18, 0])}px)`,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 22,
                  padding: "20px 30px",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 32,
                  alignItems: "center",
                }}
              >
                <MeterBar
                  label="Teams reporting agents reliably follow written organizational standards"
                  percent={34.6 * progressBetween(frame, standardsCue, standardsCue + 40)}
                  tone="amber"
                  valueLabel="34.6%"
                  height={24}
                />
                <Pill tone="amber" size="lg">Access ≠ Adherence</Pill>
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 9: Two New Automation Traps (symmetrical 820 + 60 + 760 = 1640px, separated SVG lanes) */}
      <SceneBeat window={window9}>
        <div
          style={{
            width: 1640,
            margin: "0 auto",
            transform: `translateY(${interpolate(filtersP, [0, 1], [56, 0])}px)`,
          }}
        >
          <div style={slideUpStyle(frame, fps, beat9.start + 6, 16)}>
            <SectionTitle title="Two New Automation Traps" tone="amber" align="center" style={{ marginBottom: 24 }} />
          </div>

          <div style={{ position: "relative", width: 1640, height: 390 }}>
            {/* Trap 1: Agent <-> Bot Ping-Pong (820 x 380, centered at 410, glides to 0 on "Second") */}
            <div
              style={{
                position: "absolute",
                left: interpolate(trapGlideP, [0, 1], [410, 0]),
                top: 0,
                width: 820,
                height: 380,
              }}
            >
              <div
                style={{
                  height: "100%",
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  borderRadius: 24,
                  padding: "24px 28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                    TRAP 1 · AGENT ↔ BOT PING-PONG
                  </span>
                  {frame >= bounceCue ? (
                    <Pill tone="rose" size="sm">
                      Round {rounds} ·{" "}
                      <AnimatedNumber from={12} to={84} suffix="k tok" progress={tokenBurnP} tone="rose" size={16} />
                    </Pill>
                  ) : (
                    <Pill tone="neutral" size="sm">NO ROUND CAP</Pill>
                  )}
                </div>

                {/* Separated forward (y=42) & return (y=148) SVG lanes: 106px clearance! */}
                <div style={{ display: "grid", gridTemplateColumns: "200px 364px 200px", alignItems: "center" }}>
                  <div
                    style={{
                      height: 150,
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `2px solid ${TONE_STYLES.cyan.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: 12,
                    }}
                  >
                    <Bot size={28} color={TOKENS.colors.accent} />
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 8 }}>
                      Coding Agent
                    </div>
                    <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>pushes revision</div>
                  </div>

                  <svg width={364} height={190} viewBox="0 0 364 190" style={{ overflow: "visible", display: "block" }}>
                    {/* Forward lane at y = 42 */}
                    <line x1={8} x2={350} y1={42} y2={42} stroke={TOKENS.colors.accent} strokeWidth={4} strokeLinecap="round" />
                    <polygon points="356,42 336,32 336,52" fill={TOKENS.colors.accent} />
                    {/* Return lane at y = 148 */}
                    <line x1={356} x2={14} y1={148} y2={148} stroke={TOKENS.colors.accentWarm} strokeWidth={4} strokeLinecap="round" />
                    <polygon points="8,148 28,138 28,158" fill={TOKENS.colors.accentWarm} />

                    {frame >= automaticallyCue ? (
                      <g>
                        <circle cx={interpolate(packetFwd, [0, 1], [18, 340])} cy={42} r={20} fill={TONE_STYLES.cyan.glow} />
                        <circle cx={interpolate(packetFwd, [0, 1], [18, 340])} cy={42} r={9} fill={TOKENS.colors.accent} stroke="#fff" strokeWidth={2} />
                        <circle cx={interpolate(packetRet, [0, 1], [346, 24])} cy={148} r={20} fill={TONE_STYLES.amber.glow} />
                        <circle cx={interpolate(packetRet, [0, 1], [346, 24])} cy={148} r={9} fill={TOKENS.colors.accentWarm} stroke="#fff" strokeWidth={2} />
                      </g>
                    ) : null}

                    {/* Clean center pill at y = 95 (53px clear of both lanes!) */}
                    <rect x={62} y={76} width={240} height={38} rx={19} fill={TOKENS.colors.surfaceMuted} stroke={TOKENS.colors.border} strokeWidth={1.5} />
                    <text x={182} y={100} textAnchor="middle" fill={TOKENS.colors.textSecondary} fontFamily={TOKENS.fonts.mono} fontSize={16} fontWeight={700}>
                      v1 → v2 → v3 bouncing
                    </text>
                  </svg>

                  <div
                    style={{
                      height: 150,
                      borderRadius: 18,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `2px solid ${TONE_STYLES.amber.border}`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      textAlign: "center",
                      padding: 12,
                    }}
                  >
                    <Bot size={28} color={TOKENS.colors.accentWarm} />
                    <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 24, fontWeight: 800, color: TOKENS.colors.textPrimary, marginTop: 8 }}>
                      Review Bot
                    </div>
                    <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>requests changes</div>
                  </div>
                </div>

                <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
                  Models bounce revisions for hours — burning tokens while nudging code sideways.
                </div>
              </div>
            </div>

            {/* Trap 2: Stale Approval Git Timeline (760 x 380, 60px gap at left: 880) */}
            {trap2P > 0.01 ? (
              <div
                style={{
                  position: "absolute",
                  left: 880,
                  top: 0,
                  width: 760,
                  height: 380,
                  opacity: trap2P,
                  transform: `translateX(${interpolate(trap2P, [0, 1], [34, 0])}px)`,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    backgroundColor: TOKENS.colors.surface,
                    border: `2px solid ${frame >= staleCue ? TONE_STYLES.rose.main : TONE_STYLES.rose.border}`,
                    borderRadius: 24,
                    padding: "24px 28px",
                    boxShadow: frame >= staleCue ? `0 0 36px ${TONE_STYLES.rose.glow}` : "none",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                      TRAP 2 · STALE APPROVAL
                    </span>
                    {staleP > 0.01 ? (
                      <span style={{ opacity: staleP }}>
                        <Pill tone="rose" size="sm">BYPASSES REVIEW</Pill>
                      </span>
                    ) : null}
                  </div>

                  {/* Commit Timeline Rows */}
                  <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    <div
                      style={{
                        opacity: v1P,
                        transform: `translateY(${interpolate(v1P, [0, 1], [14, 0])}px)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 20px",
                        borderRadius: 14,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        <GitCommitHorizontal size={22} color={TOKENS.colors.accentEmerald} /> commit v1 (reviewed)
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: TOKENS.colors.accentEmerald, fontFamily: TOKENS.fonts.mono, fontSize: 19, fontWeight: 800 }}>
                        <CircleCheck size={20} /> APPROVED
                      </span>
                    </div>

                    <div
                      style={{
                        opacity: v2P,
                        transform: `translateY(${interpolate(v2P, [0, 1], [14, 0])}px)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "14px 20px",
                        borderRadius: 14,
                        backgroundColor: TONE_STYLES.rose.bg,
                        border: `1.5px solid ${TONE_STYLES.rose.main}`,
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 10, fontFamily: TOKENS.fonts.mono, fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                        <GitCommitHorizontal size={22} color={TOKENS.colors.accentRose} /> silent push v2 (agent)
                      </span>
                      <span style={{ color: TOKENS.colors.accentRose, fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800 }}>
                        UNVERIFIED
                      </span>
                    </div>

                    <div
                      style={{
                        opacity: staleP,
                        transform: `translateY(${interpolate(staleP, [0, 1], [12, 0])}px)`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "12px 20px",
                        borderRadius: 14,
                        backgroundColor: "rgba(251, 113, 133, 0.2)",
                        border: `2px dashed ${TONE_STYLES.rose.main}`,
                      }}
                    >
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                        Green sign-off never invalidated
                      </span>
                      <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: TOKENS.colors.accentRose }}>
                        MERGED → main
                      </span>
                    </div>
                  </div>

                  <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, textAlign: "center" }}>
                    Dismiss stale approvals automatically on every new push.
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Bottom Accountability Rule */}
          <div style={{ minHeight: 100, marginTop: 22 }}>
            {filtersP > 0.01 ? (
              <div
                style={{
                  opacity: filtersP,
                  transform: `translateY(${interpolate(filtersP, [0, 1], [18, 0])}px)`,
                  textAlign: "center",
                  padding: "22px 32px",
                  borderRadius: 20,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.main}`,
                  boxShadow: `0 0 32px ${TONE_STYLES.emerald.glow}`,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 800,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Fast first-pass filter <span style={{ color: TOKENS.colors.accentRose, margin: "0 8px" }}>≠</span>{" "}
                architectural accountability
              </div>
            ) : null}
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
