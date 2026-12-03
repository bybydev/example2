import React from "react";
import { Building, CircleCheck, FileCode, OctagonAlert, ShieldAlert, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { BrandChip, BrandLogo } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  sceneWindow,
  slideUpStyle,
  springAt,
  stagger,
} from "../../ui/motion";
import { Card, Pill, SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const ThePanicChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Paragraph 2 — Rumor vs Reality
  const clip2 = clips[0];
  const b2 = clipRange(clip2, chapter.startFrame, 0, 960);
  const c2Crypto = cueFrame(clip2, "cryptographers", Math.round(b2.duration * 0.22), chapter.startFrame);
  const c2Diff = cueFrame(clip2, "different", Math.round(b2.duration * 0.55), chapter.startFrame);
  const c2Claude = cueFrame(clip2, "Claude", Math.round(b2.duration * 0.68), chapter.startFrame);
  const c2Lattices = cueFrame(clip2, "lattices", Math.round(b2.duration * 0.86), chapter.startFrame);
  const w2 = sceneWindow(frame, b2.start, b2.end);

  // Paragraph 3 — Galactic Verdict
  const clip3 = clips[1];
  const b3 = clipRange(clip3, chapter.startFrame, b2.end, 940);
  const c3Galactic = cueFrame(clip3, "galactic", Math.round(b3.duration * 0.20), chapter.startFrame);
  const c3Universe = cueFrame(clip3, "universe", Math.round(b3.duration * 0.48), chapter.startFrame);
  const c3Safe = cueFrame(clip3, "safe", Math.round(b3.duration * 0.72), chapter.startFrame);
  const c3Shock = cueFrame(clip3, "shockwave", Math.round(b3.duration * 0.82), chapter.startFrame);
  const w3 = sceneWindow(frame, b3.start, b3.end);

  // Paragraph 4 — NSA + 8 Rivals Coalition
  const clip4 = clips[2];
  const b4 = clipRange(clip4, chapter.startFrame, b3.end, 950);
  const c4Urgent = cueFrame(clip4, "urgent", Math.round(b4.duration * 0.14), chapter.startFrame);
  const c4Clarified = cueFrame(clip4, "clarified", Math.round(b4.duration * 0.30), chapter.startFrame);
  const c4Comp = cueFrame(clip4, "competitors", Math.round(b4.duration * 0.56), chapter.startFrame);
  const c4Joint = cueFrame(clip4, "joint", Math.round(b4.duration * 0.70), chapter.startFrame);
  const w4 = sceneWindow(frame, b4.start, b4.end, { keepAtEnd: true });

  // Beat 2 helpers
  const realityActive = frame >= c2Diff;
  const falseStampSpring = springAt(frame, fps, c2Diff, { damping: 14, stiffness: 210 });
  const latticeCircle = progressBetween(frame, c2Lattices, c2Lattices + 22);

  // Beat 3 helpers
  const galacticSweep = progressBetween(frame, c3Galactic, c3Galactic + 38);
  const safeGlow = fadeIn(frame, c3Safe, 14);
  const shockReveal = springAt(frame, fps, c3Shock, { damping: 16, stiffness: 150 });

  // Beat 4 helpers
  const coalition: Array<
    | { kind: "brand"; name: "openai" | "anthropic" | "gcp" | "apple" | "aws" | "cloudflare"; label: string }
    | { kind: "text"; badge: string; label: string; color: string }
  > = [
    { kind: "brand", name: "openai", label: "OpenAI" },
    { kind: "brand", name: "anthropic", label: "Anthropic" },
    { kind: "brand", name: "gcp", label: "Google" },
    { kind: "text", badge: "MS", label: "Microsoft", color: TOKENS.colors.accent },
    { kind: "brand", name: "apple", label: "Apple" },
    { kind: "brand", name: "aws", label: "Amazon" },
    { kind: "brand", name: "cloudflare", label: "Cloudflare" },
    { kind: "text", badge: "OR", label: "Oracle", color: TOKENS.colors.accentRose },
  ];
  const jointBar = progressBetween(frame, c4Joint, c4Joint + 24);

  return (
    <Stage chapterIndex="02" chapterTitle="The Panic" tone="amber">
      {/* Beat 2 SFX (no entry whoosh — plays under Brand Sting exit) */}
      <Sfx name="pop-in" from={c2Crypto} volume={0.28} />
      <Sfx name="slide" from={c2Diff} durationInFrames={28} volume={0.26} />
      <Sfx name="click-subtle" from={c2Claude} volume={0.28} />
      <Sfx name="marker-draw" from={c2Lattices} volume={0.28} />

      {/* Beat 3 SFX */}
      <Sfx name="scale-up" from={c3Galactic} volume={0.28} />
      <Sfx name="marker-draw" from={c3Universe} volume={0.26} />
      <Sfx name="success-ding" from={c3Safe} durationInFrames={30} volume={0.24} />
      <Sfx name="thud-low" from={c3Shock} volume={0.30} />

      {/* Beat 4 SFX */}
      <Sfx name="thud-low" from={c4Urgent} volume={0.28} />
      <Sfx name="click-subtle" from={c4Clarified} volume={0.26} />
      <Sfx name="pop-in" from={c4Comp} volume={0.28} />
      <Sfx name="magnetic-snap" from={c4Joint} volume={0.30} />

      {/* BEAT 2 — Rumor vs Reality (Full-Canvas Split, No SectionTitle) */}
      <SceneBeat window={w2}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 2px 1.15fr",
            gap: 54,
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left: THE RUMOR */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 28,
              opacity: realityActive ? 0.52 : 1,
            }}
          >
            <Pill tone="rose" size="lg" style={{ alignSelf: "flex-start" }}>
              <OctagonAlert size={22} /> THE VIRAL RUMOR
            </Pill>

            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 44,
                fontWeight: 700,
                lineHeight: 1.16,
                color: TOKENS.colors.textPrimary,
              }}
            >
              “An AI model shattered RSA-2048 overnight.”
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontSize: 23,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                <span style={{ color: TOKENS.colors.accentRose, fontFamily: TOKENS.fonts.mono }}>
                  01
                </span>
                <span>MIT crypto workshop abruptly shifted schedule</span>
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  fontSize: 23,
                  color: frame >= c2Crypto ? TOKENS.colors.textPrimary : TOKENS.colors.textMuted,
                  fontWeight: frame >= c2Crypto ? 600 : 400,
                }}
              >
                <span style={{ color: TOKENS.colors.accentWarm, fontFamily: TOKENS.fonts.mono }}>
                  02
                </span>
                <span>21-cryptographer CIRG review portal went live</span>
              </div>
            </div>

            {/* Struck-out RSA block + FALSE ALARM stamp */}
            <div style={{ position: "relative", marginTop: 12 }}>
              <div
                style={{
                  padding: "24px 28px",
                  borderRadius: 20,
                  backgroundColor: "rgba(251, 113, 133, 0.08)",
                  border: `1.5px dashed ${TONE_STYLES.rose.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 15,
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    CLAIMED TARGET
                  </div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 34,
                      fontWeight: 800,
                      color: TOKENS.colors.accentRose,
                      textDecoration: realityActive ? "line-through" : "none",
                    }}
                  >
                    RSA-2048 / Banking
                  </div>
                </div>
                {realityActive ? (
                  <div
                    style={{
                      transform: `rotate(-8deg) scale(${interpolate(falseStampSpring, [0, 1], [1.45, 1])})`,
                      opacity: falseStampSpring,
                      padding: "8px 18px",
                      borderRadius: 10,
                      border: `3px solid ${TOKENS.colors.accentRose}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 900,
                      color: TOKENS.colors.accentRose,
                      letterSpacing: "0.08em",
                    }}
                  >
                    FALSE ALARM
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Center Hairline Divider */}
          <div
            style={{
              height: "78%",
              width: 2,
              background: `linear-gradient(180deg, transparent, ${TOKENS.colors.borderStrong}, transparent)`,
            }}
          />

          {/* Right: THE REALITY */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 26,
              opacity: realityActive ? 1 : 0.28,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
              <Pill tone="cyan" size="lg">
                <FileCode size={22} /> THE REALITY (NOV 30)
              </Pill>
              <BrandChip name="anthropic" size={22} tone="neutral" />
              <BrandChip name="claude" size={22} tone="cyan" />
            </div>

            {/* 4 Papers fanned cleanly */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                {
                  num: "PAPER 1",
                  title: "Quasi-Polynomial Quantum Shortcut on Structured Lattices",
                  tag: "Theoretical Attack",
                  tone: "amber" as const,
                },
                {
                  num: "PAPERS 2–4",
                  title: "New Lattice Reductions & Stronger Unstructured Bounds",
                  tag: "Lean 4 Verified",
                  tone: "emerald" as const,
                },
              ].map((paper, idx) => {
                const pSpring = springAt(frame, fps, stagger(c2Claude, idx, 10));
                const t = TONE_STYLES[paper.tone];
                return (
                  <div
                    key={paper.num}
                    style={{
                      transform: `translateX(${interpolate(pSpring, [0, 1], [18, 0])}px)`,
                      padding: "20px 24px",
                      borderRadius: 18,
                      backgroundColor: TOKENS.colors.surface,
                      border: `1.5px solid ${frame >= c2Claude ? t.border : TOKENS.colors.border}`,
                      boxShadow: frame >= c2Claude ? `0 0 24px ${t.glow}` : "none",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 6,
                      }}
                    >
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          color: t.main,
                        }}
                      >
                        {paper.num}
                      </span>
                      <Pill tone={paper.tone} size="sm">
                        {paper.tag}
                      </Pill>
                    </div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 25,
                        fontWeight: 700,
                        color: TOKENS.colors.textPrimary,
                        lineHeight: 1.25,
                      }}
                    >
                      {paper.title}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Target callout highlighted cleanly around text on "lattices" */}
            <div style={{ padding: "8px 0", marginTop: 6 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  color: TOKENS.colors.textMuted,
                  marginBottom: 10,
                  letterSpacing: "0.08em",
                }}
              >
                ACTUAL TARGET
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap" }}>
                <span
                  style={{
                    position: "relative",
                    display: "inline-block",
                    padding: "8px 18px",
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    color: TOKENS.colors.accent,
                    lineHeight: 1.15,
                  }}
                >
                  Structured Lattices (PQC)
                  {latticeCircle > 0 ? (
                    <span
                      style={{
                        position: "absolute",
                        inset: 0,
                        borderRadius: 16,
                        border: `3px solid ${TOKENS.colors.accent}`,
                        backgroundColor: "rgba(56, 189, 248, 0.08)",
                        boxShadow: `0 0 24px ${TOKENS.colors.accentGlow}`,
                        clipPath: `inset(0 ${(1 - latticeCircle) * 100}% 0 0 round 16px)`,
                        pointerEvents: "none",
                      }}
                    />
                  ) : null}
                </span>
                <Pill tone="emerald" size="sm">
                  RSA Untouched
                </Pill>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 3 — The "Galactic" Verdict (Full-Canvas Scale Axis, No SectionTitle) */}
      <SceneBeat window={w3}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 44,
            height: "100%",
          }}
        >
          {/* Top verdict label */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 17,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.textSecondary,
                  marginBottom: 8,
                }}
              >
                CIRG INDEPENDENT ASSESSMENT (21 CRYPTOGRAPHERS)
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 58,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Verdict:{" "}
                <span style={{ color: TOKENS.colors.accentWarm }}>“Galactic”</span> Algorithm
              </div>
            </div>
            <div
              style={{
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 38,
                color: TOKENS.colors.accentWarm,
                opacity: fadeIn(frame, c3Universe, 14),
              }}
            >
              Works on paper. Impossible in this universe.
            </div>
          </div>

          {/* Open-Canvas Logarithmic Cost Scale SVG */}
          <div style={{ width: "100%" }}>
            <svg width={1760} height={270} viewBox="0 0 1760 270" style={{ overflow: "visible" }}>
              {/* Background track */}
              <rect
                x={20}
                y={104}
                width={1720}
                height={52}
                rx={26}
                fill="rgba(255,255,255,0.05)"
                stroke={TOKENS.colors.border}
                strokeWidth={1.5}
              />

              {/* Practical threat zone (tiny green/cyan zone on far left) */}
              <rect
                x={24}
                y={108}
                width={260}
                height={44}
                rx={22}
                fill={TONE_STYLES.emerald.bg}
                stroke={TOKENS.colors.accentEmerald}
                strokeWidth={2}
              />

              {/* Known classical/quantum lattice attacks zone */}
              <rect
                x={300}
                y={108}
                width={420}
                height={44}
                rx={22}
                fill={TONE_STYLES.cyan.bg}
                stroke={TOKENS.colors.accent}
                strokeWidth={1.5}
              />

              {/* Animated Galactic Overshoot Bar */}
              {galacticSweep > 0 ? (
                <rect
                  x={736}
                  y={108}
                  width={Math.max(20, 998 * galacticSweep)}
                  height={44}
                  rx={22}
                  fill="url(#galacticGrad)"
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={2}
                />
              ) : null}

              <defs>
                <linearGradient id="galacticGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="rgba(245, 158, 11, 0.35)" />
                  <stop offset="100%" stopColor="rgba(251, 113, 133, 0.72)" />
                </linearGradient>
              </defs>

              {/* Axis Markers & Labels */}
              <text
                x={154}
                y={84}
                textAnchor="middle"
                fill={TOKENS.colors.accentEmerald}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
              >
                PRACTICAL ATTACK
              </text>
              <text
                x={154}
                y={194}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
              >
                Today's Hardware
              </text>

              <text
                x={510}
                y={84}
                textAnchor="middle"
                fill={TOKENS.colors.accent}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={800}
              >
                KNOWN LATTICE ATTACKS
              </text>
              <text
                x={510}
                y={194}
                textAnchor="middle"
                fill={TOKENS.colors.textSecondary}
                fontFamily={TOKENS.fonts.mono}
                fontSize={16}
              >
                Already Impractical
              </text>

              <text
                x={1240}
                y={84}
                textAnchor="middle"
                fill={TOKENS.colors.accentWarm}
                fontFamily={TOKENS.fonts.mono}
                fontSize={22}
                fontWeight={800}
                opacity={0.3 + galacticSweep * 0.7}
              >
                ANTHROPIC PAPER 1 → GALACTIC SCALE (ASTRONOMICAL COST)
              </text>
              <text
                x={1240}
                y={194}
                textAnchor="middle"
                fill={TOKENS.colors.accentRose}
                fontFamily={TOKENS.fonts.mono}
                fontSize={18}
                fontWeight={700}
                opacity={0.25 + galacticSweep * 0.75}
              >
                Drastically slower than existing attacks on real NIST parameters
              </text>
            </svg>
          </div>

          {/* Bottom Split: Today Safe vs The Real Shock */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36 }}>
            <div
              style={{
                padding: "26px 30px",
                borderRadius: 22,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: safeGlow > 0.1 ? `0 0 32px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                display: "flex",
                alignItems: "center",
                gap: 20,
                opacity: 0.4 + safeGlow * 0.6,
              }}
            >
              <CircleCheck size={46} color={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    letterSpacing: "0.08em",
                  }}
                >
                  DEPLOYED CRYPTOGRAPHY TODAY
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    marginTop: 4,
                  }}
                >
                  TLS, Banking & ML-KEM: 100% Safe
                </div>
              </div>
            </div>

            <div
              style={{
                padding: "26px 30px",
                borderRadius: 22,
                backgroundColor: TONE_STYLES.amber.bg,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                boxShadow: frame >= c3Shock ? `0 0 36px ${TOKENS.colors.accentWarmGlow}` : "none",
                display: "flex",
                alignItems: "center",
                gap: 20,
                transform: `translateY(${interpolate(shockReveal, [0, 1], [14, 0])}px)`,
              }}
            >
              <Sparkles size={46} color={TOKENS.colors.accentWarm} strokeWidth={2.2} />
              <div style={{ opacity: frame >= c3Shock ? 1 : 0.35 }}>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    letterSpacing: "0.08em",
                  }}
                >
                  WHY THE SHOCKWAVE STAYED
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 30,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    marginTop: 4,
                  }}
                >
                  AI Just Invented Frontier Cryptanalysis
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 4 — NSA + 8 Rivals Coalition (Spacious Title + Logo Wall) */}
      <SceneBeat window={w4}>
        <SectionTitle
          title="The 48-Hour Wake-Up Call"
          tone="amber"
          style={{ marginBottom: 38 }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.86fr 1.14fr",
            gap: 52,
            alignItems: "center",
          }}
        >
          {/* Left: NSA Advisory Card */}
          <Card
            tone="amber"
            glow={frame >= c4Urgent}
            padding={34}
            style={{ display: "flex", flexDirection: "column", gap: 22 }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ShieldAlert size={28} color={TOKENS.colors.accentWarm} />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                    letterSpacing: "0.08em",
                  }}
                >
                  NSA ADVISORY · DEC 2026
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 28,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.2,
                  }}
                >
                  “Immediate Actions to Push Toward Post-Quantum”
                </div>
              </div>
            </div>

            <div
              style={{
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${frame >= c4Clarified ? TONE_STYLES.cyan.border : TOKENS.colors.border}`,
                opacity: frame >= c4Clarified ? 1 : 0.35,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  color: TOKENS.colors.accent,
                  marginBottom: 6,
                }}
              >
                NSA / CISA / ONCD CLARIFICATION
              </div>
              <div
                style={{
                  fontSize: 20,
                  lineHeight: 1.4,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                No overnight collapse — but shrinking safety margins mean legacy migration cannot
                wait.
              </div>
            </div>
          </Card>

          {/* Right: 8-Company Coalition Open Wall */}
          <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 18,
              }}
            >
              {coalition.map((co, idx) => {
                const cSpring = springAt(frame, fps, stagger(c4Comp, idx, 4), {
                  damping: 16,
                  stiffness: 180,
                });
                const shown = frame >= stagger(c4Comp, idx, 4);
                return (
                  <div
                    key={co.label}
                    style={{
                      padding: "18px 14px",
                      borderRadius: 18,
                      backgroundColor: shown
                        ? TOKENS.colors.surface
                        : "rgba(28, 40, 66, 0.35)",
                      border: `1.5px solid ${
                        frame >= c4Joint
                          ? TONE_STYLES.emerald.border
                          : shown
                            ? TOKENS.colors.borderStrong
                            : TOKENS.colors.border
                      }`,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                      transform: `scale(${shown ? interpolate(cSpring, [0, 1], [0.88, 1]) : 0.94})`,
                    }}
                  >
                    <div
                      style={{
                        opacity: shown ? 1 : 0.28,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      {co.kind === "brand" ? (
                        <BrandLogo name={co.name} size={36} />
                      ) : (
                        <div
                          style={{
                            width: 36,
                            height: 36,
                            borderRadius: 10,
                            backgroundColor: "rgba(255,255,255,0.08)",
                            border: `1.5px solid ${co.color}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontFamily: TOKENS.fonts.mono,
                            fontSize: 15,
                            fontWeight: 800,
                            color: co.color,
                          }}
                        >
                          <Building size={20} color={co.color} />
                        </div>
                      )}
                      <span
                        style={{
                          fontFamily: TOKENS.fonts.sans,
                          fontSize: 18,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        {co.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Unifying joint statement banner */}
            <div style={slideUpStyle(frame, fps, b4.start + 6, 12)}>
              <div
                style={{
                  padding: "22px 28px",
                  borderRadius: 20,
                  backgroundColor: TONE_STYLES.emerald.bg,
                  border: `2px solid ${TONE_STYLES.emerald.border}`,
                  boxShadow:
                    jointBar > 0.2 ? `0 0 36px ${TOKENS.colors.accentEmeraldGlow}` : "none",
                  opacity: 0.25 + jointBar * 0.75,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    letterSpacing: "0.08em",
                    marginBottom: 6,
                  }}
                >
                  COORDINATED JOINT STATEMENT · 8 COMPETITORS
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 27,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                    lineHeight: 1.3,
                  }}
                >
                  “Accelerate migration to NIST Post-Quantum Cryptography standards as soon as
                  possible.”
                </div>
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
