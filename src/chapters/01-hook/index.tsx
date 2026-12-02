import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Wrench,
  XCircle,
} from "lucide-react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { BrandSting } from "../../ui/BrandSting";
import { SvgLink, SvgPathDraw } from "../../ui/diagrams";
import { BrandChip, BrandLogo } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  slideUpStyle,
  springAt,
  stagger,
} from "../../ui/motion";
import { MeterBar, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const PILLARS = [
  { label: "Loop & Tools", angle: -150, tone: "cyan" as const },
  { label: "Context & Cache", angle: -30, tone: "amber" as const },
  { label: "Verifiers", angle: 15, tone: "emerald" as const },
  { label: "Sandbox", angle: 65, tone: "cyan" as const },
  { label: "Sub-Agents", angle: 135, tone: "emerald" as const },
  { label: "Thin Design", angle: 195, tone: "amber" as const },
];

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c1 = clips[0];
  const c2 = clips[1];
  const c3 = clips[2];

  const b1 = clipRange(c1, chapter.startFrame, 0, 773);
  const b2 = clipRange(c2, chapter.startFrame, b1.end, 92);
  const b3 = clipRange(c3, chapter.startFrame, b2.end, 926);

  // Beat 1 stays visible underneath BrandSting's wipe-in, then clears behind the opaque curtain.
  const w1 = sceneWindow(frame, b1.start, b2.start + 18, { fadeOutFrames: 2 });
  // Beat 3 appears right as BrandSting sweeps off so the curtain wipes directly into Beat 3.
  const w3 = sceneWindow(frame, b2.end - 12, b3.end, { fadeInFrames: 4, keepAtEnd: true });

  // Beat 1 cues
  const b1Loops = cueFrame(c1, "loops", 160, chapter.startFrame);
  const b1Navigates = cueFrame(c1, "navigates", 280, chapter.startFrame);
  const b1Weights = cueFrame(c1, "weights", 480, chapter.startFrame);
  const b1Harness = cueFrame(c1, "harness", 700, chapter.startFrame);

  // Beat 3 cues (Prompt -> Context -> Harness thesis)
  const b3Stateless = cueFrame(c3, "stateless", 60, chapter.startFrame);
  const b3Prompt = cueFrame(c3, "prompt", 280, chapter.startFrame);
  const b3Context = cueFrame(c3, "context", 430, chapter.startFrame);
  const b3Harness = cueFrame(c3, "harness", 580, chapter.startFrame);
  const b3Dependable = cueFrame(c3, "dependable", 760, chapter.startFrame);

  // Beat 1 animation progresses
  const splitDraw = progressBetween(frame, b1.start + 6, b1.start + 34);
  const leftFailProgress = progressBetween(frame, b1Loops, b1Loops + 34);
  const rightSuccessProgress = progressBetween(frame, b1Navigates, b1Navigates + 56);
  const weightsPulse = pulse(frame, b1Weights, 36);
  const harnessHalo = springAt(frame, fps, b1Harness, { damping: 16, stiffness: 130 });
  const loopSpinDeg = frame >= b1Loops ? ((frame - b1Loops) * 9) % 360 : 0;

  // Beat 3 animation progresses
  const statelessActive = fadeIn(frame, b3Stateless, 14);
  const promptActive = fadeIn(frame, b3Prompt, 12);
  const contextActive = fadeIn(frame, b3Context, 12);
  const harnessEngActive = fadeIn(frame, b3Harness, 14);
  const orbitRingDraw = progressBetween(frame, b3Harness, b3Harness + 32);
  const dependableActive = fadeIn(frame, b3Dependable, 14);

  const rightChecks = [
    "Explore unfamiliar repository",
    "Edit 5 targeted files",
    "Run automated test suite",
    "Ship verified working patch",
  ];

  return (
    <AbsoluteFill>
      <Stage chapterIndex="01" chapterTitle={chapter.title} tone="cyan">
        {/* Beat 1 SFX */}
        <Sfx name="glitch-short" from={b1Loops} volume={0.28} />
        <Sfx name="scale-up" from={b1Navigates} durationInFrames={44} volume={0.26} />
        <Sfx name="click-subtle" from={b1Weights} volume={0.24} />
        <Sfx name="chime-positive" from={b1Harness} durationInFrames={44} volume={0.28} />

        {/* Beat 3 SFX */}
        <Sfx name="pop-in" from={b3Stateless} volume={0.26} />
        <Sfx name="click-subtle" from={b3Prompt} volume={0.22} />
        <Sfx name="click-subtle" from={b3Context} volume={0.24} />
        <Sfx name="magnetic-snap" from={b3Harness} volume={0.3} />
        <Sfx name="success-ding" from={b3Dependable} durationInFrames={36} volume={0.28} />

      {/* BEAT 1: Same Model, Massive Gap (Full-Canvas Split Comparison — No SectionTitle) */}
      <SceneBeat window={w1}>
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 920,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* SVG Y-Split Connectors */}
          <svg
            width={1760}
            height={920}
            viewBox="0 0 1760 920"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <SvgPathDraw
              d="M 880 164 C 880 240, 440 218, 440 302"
              progress={splitDraw}
              tone={frame >= b1Loops ? "rose" : "neutral"}
              strokeWidth={4}
              opacity={frame >= b1Loops ? 0.95 : 0.45}
            />
            <SvgPathDraw
              d="M 880 164 C 880 240, 1320 218, 1320 302"
              progress={splitDraw}
              tone={frame >= b1Navigates ? "emerald" : "cyan"}
              strokeWidth={4}
              opacity={frame >= b1Navigates ? 0.95 : 0.55}
            />
            {/* Expanding glow ring around Wrapper B on "harness" */}
            {harnessHalo > 0.02 ? (
              <rect
                x={924}
                y={284}
                width={792}
                height={528}
                rx={32}
                fill="rgba(56, 189, 248, 0.06)"
                stroke={TOKENS.colors.accent}
                strokeWidth={3}
                strokeDasharray="12 8"
                opacity={harnessHalo}
              />
            ) : null}
          </svg>

          {/* Top Center: Identical Frontier Model Hub */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              paddingTop: 12,
              position: "relative",
              zIndex: 2,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 24,
                padding: "20px 36px",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  frame >= b1Weights ? TOKENS.colors.accent : TOKENS.colors.borderStrong
                }`,
                boxShadow:
                  frame >= b1Weights
                    ? `0 0 ${28 + Math.sin(weightsPulse * Math.PI) * 26}px ${TOKENS.colors.accentGlow}`
                    : "0 16px 36px rgba(0,0,0,0.35)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <BrandLogo name="claude" size={40} badge tone="cyan" />
                <BrandLogo name="openai" size={40} badge tone="neutral" />
                <BrandLogo name="gemini" size={40} badge tone="cyan" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accent,
                  }}
                >
                  IDENTICAL WEIGHTS · SAME API CALL
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 34,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Frontier Language Model
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Split: Bare Wrapper vs Full Agent Harness */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 96,
              padding: "0 56px",
              marginTop: 112,
              flex: 1,
              alignItems: "start",
              position: "relative",
              zIndex: 2,
            }}
          >
            {/* Left: Bare Wrapper */}
            <div
              style={{
                padding: "32px 36px",
                borderLeft: `4px solid ${
                  frame >= b1Loops ? TOKENS.colors.accentRose : TOKENS.colors.border
                }`,
                backgroundColor:
                  frame >= b1Loops ? "rgba(251, 113, 133, 0.06)" : "rgba(255,255,255,0.02)",
                borderRadius: "0 24px 24px 0",
                display: "flex",
                flexDirection: "column",
                gap: 24,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color: frame >= b1Loops ? TOKENS.colors.accentRose : TOKENS.colors.textMuted,
                    }}
                  >
                    SETUP A · BARE WRAPPER
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 34,
                      fontWeight: 700,
                      marginTop: 4,
                    }}
                  >
                    Naive Prompt Loop
                  </div>
                </div>
                <div
                  style={{
                    transform: `rotate(${loopSpinDeg}deg)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <RefreshCw
                    size={36}
                    color={frame >= b1Loops ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                  />
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {[
                  { label: "Blind file guesses & retry spiral", failed: frame >= b1Loops },
                  { label: "No compiler or test feedback", failed: frame >= b1Loops + 10 },
                  { label: "Build broken · session abandoned", failed: frame >= b1Loops + 20 },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      fontSize: 23,
                      color: item.failed ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                    }}
                  >
                    <XCircle
                      size={26}
                      color={item.failed ? TOKENS.colors.accentRose : TOKENS.colors.textMuted}
                    />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 12 }}>
                <MeterBar
                  label="Task Completion"
                  percent={interpolate(leftFailProgress, [0, 1], [6, 22])}
                  tone="rose"
                  valueLabel={frame >= b1Loops ? "22% · FAILED" : "RUNNING..."}
                  height={24}
                />
              </div>
            </div>

            {/* Right: Engineered Agent Harness */}
            <div
              style={{
                padding: "32px 36px",
                borderLeft: `4px solid ${
                  frame >= b1Navigates ? TOKENS.colors.accentEmerald : TOKENS.colors.border
                }`,
                backgroundColor:
                  frame >= b1Navigates ? "rgba(52, 211, 153, 0.06)" : "rgba(255,255,255,0.02)",
                borderRadius: "0 24px 24px 0",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                      color:
                        frame >= b1Harness
                          ? TOKENS.colors.accent
                          : frame >= b1Navigates
                            ? TOKENS.colors.accentEmerald
                            : TOKENS.colors.textMuted,
                    }}
                  >
                    SETUP B · ENGINEERED RUNTIME
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 34,
                      fontWeight: 700,
                      marginTop: 4,
                    }}
                  >
                    Full Agent Harness
                  </div>
                </div>
                {harnessHalo > 0.05 ? (
                  <Pill tone="cyan" size="sm">
                    AGENT HARNESS
                  </Pill>
                ) : null}
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                <BrandChip name="claude-code" size={20} tone="neutral" />
                <BrandChip name="cursor" size={20} tone="neutral" />
                <BrandChip name="openai" label="Codex" size={20} tone="neutral" />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                {rightChecks.map((label, idx) => {
                  const done = frame >= stagger(b1Navigates, idx, 12);
                  return (
                    <div
                      key={label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 14,
                        fontSize: 22,
                        color: done ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                      }}
                    >
                      <CheckCircle2
                        size={26}
                        color={done ? TOKENS.colors.accentEmerald : TOKENS.colors.textMuted}
                      />
                      <span>{label}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ marginTop: 6 }}>
                <MeterBar
                  label="Task Completion"
                  percent={interpolate(rightSuccessProgress, [0, 1], [10, 78])}
                  tone="emerald"
                  valueLabel={frame >= b1Navigates ? "78% · PATCH SHIPPED" : "READY"}
                  height={24}
                />
              </div>
            </div>
          </div>

          {/* Handwritten Annotation anchored to "harness" */}
          <div
            style={{
              height: 70,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
              paddingRight: 96,
              opacity: harnessHalo,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 42,
                fontWeight: 700,
                color: TOKENS.colors.accent,
              }}
            >
              ↑ The real differentiator is the harness
            </span>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3: From Prompts to Harness Engineering (Spacious Thesis Beat, keepAtEnd) */}
      <SceneBeat window={w3}>
        <SectionTitle title="What Is an AI Agent Harness?" tone="cyan" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.9fr 1.1fr",
            gap: 64,
            alignItems: "center",
            flex: 1,
          }}
        >
          {/* Left: 3-Era Evolution Timeline */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28, paddingLeft: 12 }}>
            {[
              {
                step: "ERA 01",
                title: "Prompt Engineering",
                detail: "Clever wording for a single turn",
                active: promptActive,
                tone: "neutral" as const,
                icon: Sparkles,
              },
              {
                step: "ERA 02",
                title: "Context Engineering",
                detail: "Curating what enters the token window",
                active: contextActive,
                tone: "amber" as const,
                icon: Layers,
              },
              {
                step: "ERA 03",
                title: "Harness Engineering",
                detail: "Loop, tools, memory, verifiers & sandboxes",
                active: harnessEngActive,
                tone: "cyan" as const,
                icon: Wrench,
              },
            ].map((era, idx) => {
              const t = TONE_STYLES[era.tone];
              const Icon = era.icon;
              const isLit = era.active > 0.25;
              return (
                <div
                  key={era.step}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 24,
                    padding: "22px 26px",
                    borderRadius: 20,
                    backgroundColor: isLit ? t.bg : "rgba(255, 255, 255, 0.025)",
                    border: `1.5px solid ${isLit ? t.border : TOKENS.colors.border}`,
                    boxShadow:
                      idx === 2 && isLit ? `0 0 32px ${TOKENS.colors.accentGlow}` : "none",
                  }}
                >
                  <div
                    style={{
                      width: 56,
                      height: 56,
                      borderRadius: 16,
                      backgroundColor: isLit ? t.bg : "rgba(255,255,255,0.04)",
                      border: `1.5px solid ${isLit ? t.main : TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={28} color={isLit ? t.main : TOKENS.colors.textMuted} />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 14,
                        fontWeight: 700,
                        letterSpacing: "0.08em",
                        color: isLit ? t.main : TOKENS.colors.textMuted,
                      }}
                    >
                      {era.step}
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 30,
                        fontWeight: 700,
                        color: isLit ? TOKENS.colors.textPrimary : TOKENS.colors.textSecondary,
                      }}
                    >
                      {era.title}
                    </div>
                    <div style={{ fontSize: 19, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                      {era.detail}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Open-Canvas Concentric Orbital Architecture */}
          <div style={{ position: "relative", width: 820, height: 640, margin: "0 auto" }}>
            <svg width={820} height={640} viewBox="0 0 820 640">
              {/* Outer harness orbit ring */}
              <circle
                cx={410}
                cy={320}
                r={228}
                fill="none"
                stroke={TOKENS.colors.accent}
                strokeWidth={2.5}
                strokeDasharray="10 9"
                opacity={0.18 + orbitRingDraw * 0.72}
              />
              {/* Radial spokes to all 6 pillars */}
              {PILLARS.map((p) => {
                const rad = (p.angle * Math.PI) / 180;
                const x2 = 410 + Math.cos(rad) * 228;
                const y2 = 320 + Math.sin(rad) * 228;
                return (
                  <SvgLink
                    key={p.label}
                    x1={410}
                    y1={320}
                    x2={x2}
                    y2={y2}
                    progress={orbitRingDraw}
                    tone={dependableActive > 0.3 ? p.tone : "cyan"}
                    strokeWidth={2.5}
                    opacity={0.7}
                  />
                );
              })}
            </svg>

            {/* Center: Stateless LLM Core */}
            <div
              style={{
                position: "absolute",
                left: 410 - 108,
                top: 320 - 74,
                width: 216,
                height: 148,
                borderRadius: 28,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${
                  statelessActive > 0.2 ? TOKENS.colors.borderStrong : TOKENS.colors.border
                }`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
                boxShadow: "0 16px 36px rgba(0,0,0,0.45)",
              }}
            >
              <Cpu size={34} color={TOKENS.colors.textSecondary} />
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 24,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Stateless LLM
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 13,
                  color: TOKENS.colors.textMuted,
                }}
              >
                text-in → text-out
              </div>
            </div>

            {/* 6 Orbiting Harness Pillars */}
            {PILLARS.map((p, idx) => {
              const rad = (p.angle * Math.PI) / 180;
              const cx = 410 + Math.cos(rad) * 246;
              const cy = 320 + Math.sin(rad) * 228;
              const t = TONE_STYLES[p.tone];
              const lit = frame >= stagger(b3Harness, idx, 6);
              const bright = dependableActive > 0.25;
              return (
                <div
                  key={p.label}
                  style={{
                    position: "absolute",
                    left: cx - 104,
                    top: cy - 30,
                    width: 208,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: lit ? t.bg : TOKENS.colors.surfaceMuted,
                    border: `1.5px solid ${lit ? t.border : TOKENS.colors.border}`,
                    boxShadow: bright ? `0 0 24px ${t.glow}` : "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: lit ? t.main : TOKENS.colors.textMuted,
                  }}
                >
                  {p.label === "Sandbox" ? (
                    <ShieldCheck size={18} color={lit ? t.main : TOKENS.colors.textMuted} />
                  ) : p.label === "Verifiers" ? (
                    <AlertTriangle size={18} color={lit ? t.main : TOKENS.colors.textMuted} />
                  ) : null}
                  <span>{p.label}</span>
                </div>
              );
            })}

            <div
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                textAlign: "center",
                ...slideUpStyle(frame, fps, b3Dependable, 14),
              }}
            >
              <Pill tone="emerald" size="md">
                6 RUNTIME LAYERS → DEPENDABLE AUTONOMY
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>
      </Stage>

      {/* BEAT 2: Full-bleed 1920x1080 Spokio Studio Brand Sting (outside Stage, zero dark frame) */}
      <Sequence from={b2.start} durationInFrames={b2.duration} name="BrandSting">
        <BrandSting durationInFrames={b2.duration} sound="bass" tagline="AI SYSTEMS" />
      </Sequence>
    </AbsoluteFill>
  );
};
