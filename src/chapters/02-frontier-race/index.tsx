import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { BrandLogo } from "../../ui/logos";
import { SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const Reveal: React.FC<{
  frame: number;
  fps: number;
  at: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  distance?: number;
  scaleFrom?: number;
}> = ({ frame, fps, at, children, style, distance = 18, scaleFrom = 1 }) => {
  const p = springAt(frame, fps, at, { damping: 16, stiffness: 150, mass: 0.85 });
  if (p <= 0.01) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [distance, 0])}px) scale(${interpolate(
          p,
          [0, 1],
          [scaleFrom, 1]
        )})`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Panel: React.FC<{
  tone?: SemanticTone;
  children: React.ReactNode;
  style?: React.CSSProperties;
  glow?: boolean;
}> = ({ tone = "neutral", children, style, glow = false }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        height: "100%",
        boxSizing: "border-box",
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${tone === "neutral" ? TOKENS.colors.border : t.border}`,
        borderRadius: 24,
        padding: "24px 26px",
        boxShadow: glow
          ? `0 0 36px ${t.glow}, 0 18px 38px rgba(0, 0, 0, 0.34)`
          : "0 18px 38px rgba(0, 0, 0, 0.3)",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const BeatShell: React.FC<{
  visible: boolean;
  opacity: number;
  translateY: number;
  children: React.ReactNode;
}> = ({ visible, opacity, translateY, children }) => {
  if (!visible) {
    return null;
  }
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      {children}
    </div>
  );
};

const LaneLabel: React.FC<{
  logo: "openai" | "gemini" | "anthropic";
  title: string;
  subtitle: string;
  tone: SemanticTone;
}> = ({ logo, title, subtitle, tone }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        width: 260,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 8,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            borderRadius: 14,
            backgroundColor: TOKENS.colors.surfaceElevated,
            border: `1.5px solid ${t.border}`,
          }}
        >
          <BrandLogo name={logo} size={28} />
        </span>
        <span
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            color: TOKENS.colors.textPrimary,
          }}
        >
          {title}
        </span>
      </div>
      <div
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: t.main,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

/** Paragraph 2 — three-lane frontier release cadence (full-canvas diagram). */
const FrontierCadenceBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const modelsCue = cueFrame(clip, "models", 14, chapter.startFrame);
  const benchmarkCue = cueFrame(clip, "benchmark", 140, chapter.startFrame);
  const familyCue = cueFrame(clip, "family", 300, chapter.startFrame);
  const reservedCue = cueFrame(clip, "reserved", 480, chapter.startFrame);
  const shippingCue = cueFrame(clip, "shipping", 650, chapter.startFrame);

  const axisP = progressBetween(frame, beat.start, beat.start + 24);
  const monthXs = [
    { label: "SEP", x: 500 },
    { label: "OCT", x: 840 },
    { label: "NOV", x: 1180 },
    { label: "DEC", x: 1520 },
  ];
  const familyModels = [
    { name: "Argon", date: "Oct 13", tone: "cyan" as SemanticTone },
    { name: "Carbon", date: "Oct 28", tone: "cyan" as SemanticTone },
    { name: "Hydrogen", date: "Nov 12", tone: "cyan" as SemanticTone },
    { name: "Neon", date: "Nov 18", tone: "cyan" as SemanticTone },
    { name: "Helium", date: "Dec 18", tone: "cyan" as SemanticTone },
    { name: "Titanium", date: "Dec 16", tone: "rose" as SemanticTone },
  ];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={modelsCue} volume={0.24} />
      <Sfx name="pop-in" from={benchmarkCue} volume={0.28} />
      <Sfx name="data-blip" from={familyCue} volume={0.26} />
      <Sfx name="magnetic-snap" from={reservedCue} volume={0.26} />
      <Sfx name="success-ding" from={shippingCue} volume={0.26} />

      {/* Month axis */}
      <div
        style={{
          position: "absolute",
          top: 6,
          left: 300,
          width: 1460,
          height: 78,
          opacity: axisP,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 34,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.12em",
            color: TOKENS.colors.textMuted,
          }}
        >
          2026 RELEASE CADENCE · TOP MODEL PER LAB
        </div>
        {monthXs.map((m) => (
          <div
            key={m.label}
            style={{
              position: "absolute",
              left: m.x - 40,
              top: 22,
              width: 80,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 19,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            {m.label}
          </div>
        ))}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 54,
            width: "100%",
            height: 1.5,
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.05), rgba(255,255,255,0.22), rgba(255,255,255,0.05))",
          }}
        />
      </div>

      {/* Grid columns + lane dividers (structural scaffold) */}
      <div
        style={{
          position: "absolute",
          left: 300,
          top: 96,
          width: 1440,
          height: 820,
          opacity: axisP,
        }}
      >
        {monthXs.map((m) => (
          <div
            key={`grid-${m.label}`}
            style={{
              position: "absolute",
              left: m.x + 60,
              top: 0,
              width: 1,
              height: "100%",
              backgroundColor: "rgba(255, 255, 255, 0.055)",
            }}
          />
        ))}
        {[340, 610].map((y) => (
          <div
            key={`row-${y}`}
            style={{
              position: "absolute",
              left: 0,
              top: y,
              width: "100%",
              height: 1,
              backgroundColor: "rgba(255, 255, 255, 0.07)",
            }}
          />
        ))}
      </div>

      {/* LANE 1 — OpenAI */}
      <div style={{ position: "absolute", left: 10, top: 112, width: 1740, height: 228 }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1740, height: 228, opacity: axisP }}>
          <LaneLabel logo="openai" title="OpenAI" subtitle="GPT-6 · SOL · TERRA" tone="cyan" />
          <div
            style={{
              position: "absolute",
              left: 280,
              top: 114,
              width: 1460,
              height: 2,
              background:
                "linear-gradient(90deg, rgba(56,189,248,0.5), rgba(56,189,248,0.12))",
            }}
          />
        </div>

        <Reveal
          frame={frame}
          fps={fps}
          at={modelsCue}
          style={{ left: 300, top: 40 }}
          scaleFrom={0.92}
        >
          <Panel tone="cyan" glow style={{ width: 330, height: 148, padding: 0 }}>
            <div style={{ padding: "20px 24px" }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accent,
                }}
              >
                SEP 2026 · FLAGSHIP
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 34,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                GPT-6 Astra
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontSize: 17,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                Called “artificial general intelligence”
              </div>
            </div>
          </Panel>
        </Reveal>

        {/* Benchmark chips */}
        <Reveal frame={frame} fps={fps} at={benchmarkCue} style={{ left: 660, top: 16 }}>
          <div
            style={{
              width: 372,
              padding: "14px 20px",
              borderRadius: 16,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              FrontierMath T4
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              98%
            </span>
          </div>
        </Reveal>
        <Reveal frame={frame} fps={fps} at={benchmarkCue + 5} style={{ left: 660, top: 102 }}>
          <div
            style={{
              width: 372,
              padding: "14px 20px",
              borderRadius: 16,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              ExploitBench
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 28,
                fontWeight: 800,
                color: TOKENS.colors.accent,
              }}
            >
              100%
            </span>
          </div>
        </Reveal>

        {/* Late-year OpenAI releases */}
        {[
          { label: "Sol", date: "Sep 29", left: 1072 },
          { label: "Terra", date: "Oct 26", left: 1252 },
          { label: "GPT-6.3 Astra", date: "Dec", left: 1432 },
        ].map((item, idx) => (
          <Reveal
            key={item.label}
            frame={frame}
            fps={fps}
            at={shippingCue + idx * 8}
            style={{ left: item.left, top: 76 }}
            scaleFrom={0.9}
          >
            <div
              style={{
                width: 168,
                padding: "14px 14px",
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                textAlign: "center",
                boxShadow: "0 12px 26px rgba(0,0,0,0.28)",
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 21,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                  whiteSpace: "nowrap",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                }}
              >
                {item.date}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* LANE 2 — Google */}
      <div style={{ position: "absolute", left: 10, top: 382, width: 1740, height: 228 }}>
        <Reveal
          frame={frame}
          fps={fps}
          at={familyCue}
          style={{ left: 0, top: 0, width: 1740, height: 228 }}
        >
          <LaneLabel logo="gemini" title="Google" subtitle="GEMINI 4 FAMILY" tone="cyan" />
          <div
            style={{
              position: "absolute",
              left: 280,
              top: 114,
              width: 1460,
              height: 2,
              background:
                "linear-gradient(90deg, rgba(56,189,248,0.5), rgba(56,189,248,0.12))",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 300,
              top: 18,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.08em",
              color: TOKENS.colors.textSecondary,
            }}
          >
            SIX MODELS · ONE FAMILY
          </div>
          {familyModels.map((m, idx) => {
            const t = TONE_STYLES[m.tone];
            return (
              <Reveal
                key={m.name}
                frame={frame}
                fps={fps}
                at={familyCue + idx * 5}
                style={{ left: 300 + idx * 234, top: 66 }}
                scaleFrom={0.88}
              >
                <div
                  style={{
                    width: 216,
                    padding: "16px 14px",
                    borderRadius: 16,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${t.border}`,
                    textAlign: "center",
                    boxShadow: `0 0 22px ${t.glow}`,
                  }}
                >
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      backgroundColor: t.main,
                      margin: "0 auto 10px",
                    }}
                  />
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 24,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {m.name}
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 14,
                      fontWeight: 700,
                      color: t.main,
                    }}
                  >
                    {m.name === "Titanium" ? "Cyber model" : m.date}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </Reveal>
      </div>

      {/* LANE 3 — Anthropic */}
      <div style={{ position: "absolute", left: 10, top: 652, width: 1740, height: 228 }}>
        <Reveal
          frame={frame}
          fps={fps}
          at={reservedCue}
          style={{ left: 0, top: 0, width: 1740, height: 228 }}
        >
          <LaneLabel logo="anthropic" title="Anthropic" subtitle="FABLE · MYTHOS 5.2" tone="emerald" />
          <div
            style={{
              position: "absolute",
              left: 280,
              top: 114,
              width: 1460,
              height: 2,
              background:
                "linear-gradient(90deg, rgba(52,211,153,0.5), rgba(52,211,153,0.12))",
            }}
          />
        </Reveal>
        <Reveal
          frame={frame}
          fps={fps}
          at={reservedCue + 6}
          style={{ left: 360, top: 28 }}
          scaleFrom={0.92}
        >
          <div
            style={{
              width: 760,
              height: 164,
              borderRadius: 84,
              backgroundColor: TOKENS.colors.surface,
              border: `1.5px solid ${TOKENS.colors.borderStrong}`,
              boxShadow: "0 18px 38px rgba(0,0,0,0.32)",
              display: "flex",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Split capsule */}
            <div
              style={{
                width: 380,
                padding: "24px 28px 24px 42px",
                background: "rgba(52, 211, 153, 0.1)",
                borderRight: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                GENERAL ACCESS · NOV 2026
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 31,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Claude Fable 5.2
              </div>
            </div>
            <div
              style={{
                flex: 1,
                padding: "24px 34px 24px 28px",
                background: "rgba(251, 113, 133, 0.1)",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                LOCKED · VETTED ACCESS ONLY
              </div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 31,
                  fontWeight: 700,
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Claude Mythos 5.2
              </div>
              <div style={{ fontSize: 16, color: TOKENS.colors.textSecondary }}>
                Verified cyber &amp; bio access
              </div>
            </div>
            <div
              style={{
                position: "absolute",
                left: 380 - 11,
                top: 81 - 11,
                width: 22,
                height: 22,
                borderRadius: 999,
                backgroundColor: TOKENS.colors.background,
                border: `2px solid ${TOKENS.colors.borderStrong}`,
              }}
            />
          </div>
        </Reveal>
      </div>
    </BeatShell>
  );
};

/** Paragraph 3 — from answers to finished work (full-canvas workbench). */
const AgenticWorkbenchBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const finishingCue = cueFrame(clip, "finishing", 60, chapter.startFrame);
  const migrationsCue = cueFrame(clip, "migrations", 190, chapter.startFrame);
  const devicesCue = cueFrame(clip, "devices", 290, chapter.startFrame);
  const theoremCue = cueFrame(clip, "Theorem", 360, chapter.startFrame);
  const roboticsCue = cueFrame(clip, "Robotics", 560, chapter.startFrame);
  // Anchored to the sentence start ("The agentic era...") so the closing lockup
  // has enough settle time before the beat fades out.
  const roadmapCue = cueFrame(clip, "The", 809, chapter.startFrame, 1);

  const openingP = springAt(frame, fps, beat.start, { damping: 17, stiffness: 140 });
  const finishP = springAt(frame, fps, finishingCue, { damping: 17, stiffness: 135, mass: 0.9 });
  const underlineP = progressBetween(frame, roadmapCue, roadmapCue + 26);

  const openingOpacity = Math.max(0, 1 - finishP * 1.8);
  const openingX = interpolate(finishP, [0, 1], [0, -260]);
  const openingScale = interpolate(finishP, [0, 1], [1, 0.72]);

  const tiles = [
    { key: "coding", title: "CODING", tone: "cyan" as SemanticTone, left: 40 },
    { key: "devices", title: "DEVICES & PROOF", tone: "emerald" as SemanticTone, left: 610 },
    { key: "robotics", title: "EMBODIED AI", tone: "cyan" as SemanticTone, left: 1180 },
  ];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="swish" from={finishingCue} volume={0.22} />
      <Sfx name="slide" from={finishingCue + 2} volume={0.24} />
      <Sfx name="pop-in" from={migrationsCue} volume={0.26} />
      <Sfx name="data-blip" from={devicesCue} volume={0.24} />
      <Sfx name="success-ding" from={theoremCue} volume={0.26} />
      <Sfx name="data-blip" from={roboticsCue} volume={0.26} />
      <Sfx name="chime-positive" from={roadmapCue} durationInFrames={36} volume={0.24} />

      {/* Opening: chat bubble + cursor */}
      {openingOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: 560,
            top: 250,
            width: 640,
            height: 420,
            opacity: openingP * openingOpacity,
            transform: `translateX(${openingX}px) scale(${openingScale})`,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 20,
              top: 20,
              width: 520,
              height: 300,
              borderRadius: 42,
              backgroundColor: TOKENS.colors.surface,
              border: `2px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 42px ${TOKENS.colors.accentGlow}, 0 22px 44px rgba(0,0,0,0.35)`,
              padding: "34px 38px",
              boxSizing: "border-box",
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 700, color: TOKENS.colors.accent }}>
              CHAT REPLY · ANSWERS
            </div>
            {[100, 78, 88].map((w, i) => (
              <div
                key={i}
                style={{
                  width: `${w}%`,
                  height: 18,
                  borderRadius: 999,
                  backgroundColor: "rgba(255, 255, 255, 0.14)",
                }}
              />
            ))}
            <div
              style={{
                marginTop: 6,
                fontFamily: TOKENS.fonts.handwritten,
                fontSize: 34,
                fontWeight: 700,
                color: TOKENS.colors.textSecondary,
              }}
            >
              answer only?
            </div>
          </div>
          <svg
            width={180}
            height={180}
            viewBox="0 0 160 160"
            style={{ position: "absolute", left: 430, top: 190 }}
          >
            <path
              d="M34 22 L34 118 L58 94 L76 134 L94 126 L76 86 L112 84 Z"
              fill={TOKENS.colors.accent}
              stroke="#E0F7FF"
              strokeWidth={4}
              strokeLinejoin="round"
            />
            <rect x={112} y={98} width={26} height={7} rx={3} fill="#E0F7FF" />
          </svg>
        </div>
      ) : null}

      {/* Workbench header */}
      {finishP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            top: 38,
            left: 0,
            width: "100%",
            textAlign: "center",
            opacity: finishP,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: "0.18em",
            color: TOKENS.colors.textSecondary,
          }}
        >
          FROM ANSWERING QUESTIONS <span style={{ color: TOKENS.colors.accent }}>→</span> FINISHING WORK
        </div>
      ) : null}

      {/* Three workbench tiles */}
      {tiles.map((tile, idx) => {
        const t = TONE_STYLES[tile.tone];
        const tileP = springAt(frame, fps, finishingCue + idx * 7, {
          damping: 17,
          stiffness: 140,
        });
        if (tileP <= 0.01) {
          return null;
        }
        return (
          <div
            key={tile.key}
            style={{
              position: "absolute",
              left: tile.left,
              top: 132,
              width: 540,
              height: 620,
              opacity: tileP,
              transform: `translateY(${interpolate(tileP, [0, 1], [36, 0])}px)`,
            }}
          >
            <Panel tone={tile.tone} style={{ padding: "26px 28px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 800,
                    letterSpacing: "0.12em",
                    color: t.main,
                  }}
                >
                  0{idx + 1} · {tile.title}
                </span>
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: 999,
                    backgroundColor: t.main,
                  }}
                />
              </div>

              {tile.key === "coding" ? (
                <>
                  <div style={{ marginTop: 18, minHeight: 54 }}>
                    {frame >= migrationsCue ? (
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          opacity: springAt(frame, fps, migrationsCue),
                        }}
                      >
                        Software migrations
                      </div>
                    ) : (
                      <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                        Hard engineering, end to end
                      </div>
                    )}
                  </div>
                  <div
                    style={{
                      marginTop: 20,
                      minHeight: 238,
                      borderRadius: 16,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TOKENS.colors.border}`,
                      padding: "18px 20px",
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      lineHeight: 1.7,
                    }}
                  >
                    <div style={{ color: TOKENS.colors.textMuted }}>// codebase migration</div>
                    <div style={{ color: TOKENS.colors.accentRose }}>- auth_service_v1.ts</div>
                    <div style={{ color: TOKENS.colors.accentRose }}>- scheduler_legacy.py</div>
                    <div style={{ color: TOKENS.colors.accentEmerald }}>+ auth_service_v2.ts</div>
                    <div style={{ color: TOKENS.colors.accentEmerald }}>+ scheduler_queue.py</div>
                    {frame >= migrationsCue + 14 ? (
                      <div
                        style={{
                          marginTop: 16,
                          color: TOKENS.colors.accent,
                          opacity: springAt(frame, fps, migrationsCue + 14),
                        }}
                      >
                        ✓ 1,284 checks passing
                      </div>
                    ) : null}
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      fontSize: 18,
                      lineHeight: 1.4,
                      color: TOKENS.colors.textSecondary,
                    }}
                  >
                    GPT-6.3 Astra leads coding, design &amp; legal benchmarks
                  </div>
                </>
              ) : null}

              {tile.key === "devices" ? (
                <>
                  <div style={{ marginTop: 18, minHeight: 54 }}>
                    {frame >= devicesCue ? (
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          opacity: springAt(frame, fps, devicesCue),
                        }}
                      >
                        Three working devices
                      </div>
                    ) : (
                      <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                        Hardware &amp; formal proof
                      </div>
                    )}
                  </div>

                  {/* Three device outlines */}
                  {frame >= devicesCue ? (
                    <div
                      style={{
                        marginTop: 12,
                        display: "flex",
                        gap: 14,
                        opacity: springAt(frame, fps, devicesCue),
                      }}
                    >
                      {["handheld", "board", "sensor"].map((kind, i) => (
                        <div
                          key={kind}
                          style={{
                            flex: 1,
                            height: 86,
                            borderRadius: 14,
                            backgroundColor: TONE_STYLES.emerald.bg,
                            border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            opacity: springAt(frame, fps, devicesCue + i * 6),
                          }}
                        >
                          <svg width={64} height={58} viewBox="0 0 64 58">
                            {kind === "handheld" ? (
                              <>
                                <rect x={17} y={4} width={30} height={50} rx={6} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                                <rect x={23} y={13} width={18} height={24} rx={2} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                                <circle cx={32} cy={46} r={3} fill={TOKENS.colors.accentEmerald} />
                              </>
                            ) : null}
                            {kind === "board" ? (
                              <>
                                <rect x={8} y={8} width={48} height={42} rx={5} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                                <circle cx={22} cy={22} r={5} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                                <circle cx={42} cy={36} r={4} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                                <path d="M22 27 L22 40 L38 40" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                              </>
                            ) : null}
                            {kind === "sensor" ? (
                              <>
                                <circle cx={32} cy={29} r={19} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                                <circle cx={32} cy={29} r={8} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2} />
                                <path d="M32 10 L32 4 M32 54 L32 48 M13 29 L7 29 M57 29 L51 29" stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} strokeLinecap="round" />
                              </>
                            ) : null}
                          </svg>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  {/* Fermat proof card */}
                  {frame >= theoremCue ? (
                    <div
                      style={{
                        marginTop: 20,
                        borderRadius: 18,
                        backgroundColor: TONE_STYLES.emerald.bg,
                        border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                        padding: "20px 22px",
                        opacity: springAt(frame, fps, theoremCue),
                        transform: `translateY(${interpolate(
                          springAt(frame, fps, theoremCue),
                          [0, 1],
                          [14, 0]
                        )}px)`,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 700,
                          letterSpacing: "0.08em",
                          color: TOKENS.colors.accentEmerald,
                        }}
                      >
                        CLAUDE FABLE 5.2 · FORMAL PROOF
                      </div>
                      <div
                        style={{
                          marginTop: 8,
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 29,
                          fontWeight: 700,
                          lineHeight: 1.15,
                          color: TOKENS.colors.textPrimary,
                        }}
                      >
                        Fermat&apos;s Last Theorem
                      </div>
                      <div
                        style={{
                          marginTop: 10,
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 19,
                          fontWeight: 700,
                          color: TOKENS.colors.accentEmerald,
                        }}
                      >
                        <span
                          style={{
                            padding: "4px 12px",
                            borderRadius: 999,
                            backgroundColor: "rgba(19,27,46,0.6)",
                            border: `1px solid ${TONE_STYLES.emerald.border}`,
                          }}
                        >
                          ✓ LEAN · 30 HOURS
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: 22,
                        minHeight: 170,
                        borderRadius: 18,
                        border: `1.5px dashed ${TOKENS.colors.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 19,
                        color: TOKENS.colors.textMuted,
                      }}
                    >
                      proof pending cue
                    </div>
                  )}
                </>
              ) : null}

              {tile.key === "robotics" ? (
                <>
                  <div style={{ marginTop: 18, minHeight: 54 }}>
                    {frame >= roboticsCue ? (
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          opacity: springAt(frame, fps, roboticsCue),
                        }}
                      >
                        Whole-body control
                      </div>
                    ) : (
                      <div style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
                        Long-running engineering &amp; science
                      </div>
                    )}
                  </div>
                  <div
                    style={{
                      marginTop: 18,
                      minHeight: 320,
                      borderRadius: 18,
                      backgroundColor: TOKENS.colors.surfaceMuted,
                      border: `1px solid ${TOKENS.colors.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {frame >= roboticsCue ? (
                      <svg
                        width={300}
                        height={300}
                        viewBox="0 0 300 300"
                        style={{ opacity: springAt(frame, fps, roboticsCue) }}
                      >
                        <circle cx={150} cy={150} r={132} fill="none" stroke="rgba(56,189,248,0.18)" strokeWidth={2} strokeDasharray="6 10" />
                        {/* Head */}
                        <circle cx={150} cy={62} r={24} fill="none" stroke={TOKENS.colors.accent} strokeWidth={4} />
                        <circle cx={141} cy={60} r={3.5} fill={TOKENS.colors.accent} />
                        <circle cx={159} cy={60} r={3.5} fill={TOKENS.colors.accent} />
                        {/* Torso */}
                        <path d="M150 86 L150 190" stroke={TOKENS.colors.accent} strokeWidth={5} strokeLinecap="round" />
                        <path d="M112 112 L188 112 L180 178 L120 178 Z" fill="rgba(56,189,248,0.12)" stroke={TOKENS.colors.accent} strokeWidth={4} strokeLinejoin="round" />
                        {/* Arms */}
                        <path d="M112 116 L76 150 L88 192" fill="none" stroke={TOKENS.colors.accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M188 116 L224 150 L212 192" fill="none" stroke={TOKENS.colors.accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                        {/* Legs */}
                        <path d="M128 180 L116 246 L128 274" fill="none" stroke={TOKENS.colors.accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M172 180 L184 246 L172 274" fill="none" stroke={TOKENS.colors.accent} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
                        {/* Joint arcs */}
                        <circle cx={76} cy={150} r={9} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                        <circle cx={224} cy={150} r={9} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                        <circle cx={116} cy={246} r={8} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                        <circle cx={184} cy={246} r={8} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentEmerald} strokeWidth={3} />
                      </svg>
                    ) : (
                      <div style={{ fontSize: 19, color: TOKENS.colors.textMuted }}>
                        Gemini Robotics 2.5
                      </div>
                    )}
                  </div>
                  {frame >= roboticsCue ? (
                    <div
                      style={{
                        marginTop: 16,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        color: TOKENS.colors.accent,
                        opacity: springAt(frame, fps, roboticsCue + 6),
                      }}
                    >
                      GEMINI ROBOTICS 2.5 · whole-body control
                    </div>
                  ) : (
                    <div
                      style={{
                        marginTop: 16,
                        fontSize: 18,
                        color: TOKENS.colors.textSecondary,
                      }}
                    >
                      Gemini 4 targets long-running tasks
                    </div>
                  )}
                </>
              ) : null}
            </Panel>
          </div>
        );
      })}

      {/* Closing line + underline */}
      {frame >= roadmapCue ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 800,
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: springAt(frame, fps, roadmapCue),
            transform: `translateY(${interpolate(
              springAt(frame, fps, roadmapCue),
              [0, 1],
              [18, 0]
            )}px)`,
          }}
        >
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 42,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            The agentic era is not a slogan.{" "}
            <span style={{ color: TOKENS.colors.accent }}>It is a product roadmap.</span>
          </div>
          <svg width={620} height={18} viewBox="0 0 620 18">
            <path
              d="M6 10 C 120 2, 250 16, 380 8 S 560 4, 614 10"
              fill="none"
              stroke={TOKENS.colors.accentEmerald}
              strokeWidth={5}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - underlineP}
            />
          </svg>
        </div>
      ) : null}
    </BeatShell>
  );
};

/** Paragraph 4 — price collapse + China open weights (spacious titled chart beat). */
const PriceCollapseBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  const collapsedCue = cueFrame(clip, "collapsed", 60, chapter.startFrame);
  const approachedCue = cueFrame(clip, "approached", 150, chapter.startFrame);
  const fasterCue = cueFrame(clip, "faster", 270, chapter.startFrame);
  const licenseCue = cueFrame(clip, "license", 390, chapter.startFrame);
  const chinaCue = cueFrame(clip, "China", 470, chapter.startFrame);
  // Anchored to "eighty" (the ~80% stat it accompanies) so the humanoid row
  // settles before the beat fades out.
  const robotsCue = cueFrame(clip, "eighty", 698, chapter.startFrame);

  const chartP = springAt(frame, fps, collapsedCue, { damping: 17, stiffness: 140 });
  const robotsP = springAt(frame, fps, robotsCue, { damping: 16, stiffness: 150 });

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={collapsedCue} volume={0.24} />
      <Sfx name="pop-in" from={approachedCue} volume={0.28} />
      <Sfx name="data-blip" from={fasterCue} volume={0.26} />
      <Sfx name="success-ding" from={licenseCue} volume={0.26} />
      <Sfx name="chime-positive" from={chinaCue} durationInFrames={36} volume={0.24} />
      <Sfx name="data-blip" from={robotsCue} volume={0.24} />

      <div style={{ position: "absolute", top: 14, left: 0, width: "100%" }}>
        <SectionTitle
          title="The price of frontier intelligence collapsed"
          tone="cyan"
          style={{ marginBottom: 0 }}
        />
      </div>

      {/* LEFT: descending price steps */}
      <div style={{ position: "absolute", left: 56, top: 178, width: 1000, height: 700 }}>
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            letterSpacing: "0.1em",
            color: TOKENS.colors.textMuted,
            opacity: chartP,
          }}
        >
          OPENAI API PRICE · $ / MILLION TOKENS (INPUT / OUTPUT)
        </div>

        {/* Baseline axis */}
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 560,
            width: 940,
            height: 2,
            backgroundColor: "rgba(255,255,255,0.22)",
            opacity: chartP,
          }}
        />

        {/* Astra slab */}
        {chartP > 0.01 ? (
          <div
            style={{
              position: "absolute",
              left: 64,
              top: 550 - 420 * chartP,
              width: 220,
              height: 420 * chartP,
              borderRadius: "18px 18px 0 0",
              background:
                "linear-gradient(180deg, rgba(56,189,248,0.85), rgba(56,189,248,0.18))",
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              boxShadow: `0 0 34px ${TOKENS.colors.accentGlow}`,
              boxSizing: "border-box",
              padding: "20px 20px",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: "#E0F7FF" }}>
              GPT-6 ASTRA
            </div>
            <div style={{ marginTop: 10, fontFamily: TOKENS.fonts.mono, fontSize: 34, fontWeight: 800, color: "#FFFFFF" }}>
              $10
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 22, fontWeight: 700, color: "rgba(224,247,255,0.85)" }}>
              / $50
            </div>
            <div style={{ marginTop: 8, fontSize: 16, color: "rgba(224,247,255,0.8)" }}>Sep 2026</div>
          </div>
        ) : null}

        {/* Sol slab */}
        <Reveal frame={frame} fps={fps} at={approachedCue} style={{ left: 356, top: 432 }}>
          <div
            style={{
              width: 240,
              height: 128,
              borderRadius: "16px 16px 0 0",
              background:
                "linear-gradient(180deg, rgba(56,189,248,0.58), rgba(56,189,248,0.1))",
              border: `1.5px solid ${TONE_STYLES.cyan.border}`,
              padding: "16px 20px",
              boxSizing: "border-box",
            }}
          >
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
              GPT-6.1 SOL
            </div>
            <div style={{ marginTop: 6, fontFamily: TOKENS.fonts.mono, fontSize: 30, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
              $2 <span style={{ fontSize: 21, color: TOKENS.colors.textSecondary }}>/ $10</span>
            </div>
          </div>
          <div
            style={{
              marginTop: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.cyan.bg,
              border: `1px solid ${TONE_STYLES.cyan.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 700,
              color: TOKENS.colors.accent,
              whiteSpace: "nowrap",
            }}
          >
            1/5 cost · near-Astra
          </div>
        </Reveal>

        {/* Terra slab */}
        <Reveal frame={frame} fps={fps} at={fasterCue} style={{ left: 668, top: 474 }}>
          <div
            style={{
              width: 250,
              height: 86,
              borderRadius: "16px 16px 0 0",
              background:
                "linear-gradient(180deg, rgba(245,158,11,0.72), rgba(245,158,11,0.14))",
              border: `1.5px solid ${TONE_STYLES.amber.border}`,
              padding: "12px 18px",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                GPT-6.1 TERRA
              </div>
              <div style={{ marginTop: 4, fontFamily: TOKENS.fonts.mono, fontSize: 25, fontWeight: 800, color: TOKENS.colors.textPrimary }}>
                $1 <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>/ $5</span>
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 32 - i * 7,
                    height: 4,
                    borderRadius: 999,
                    backgroundColor: "#FDE68A",
                    opacity: 0.9 - i * 0.2,
                  }}
                />
              ))}
            </div>
          </div>
          <div
            style={{
              marginTop: 14,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "8px 14px",
              borderRadius: 999,
              backgroundColor: TONE_STYLES.amber.bg,
              border: `1px solid ${TONE_STYLES.amber.border}`,
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 700,
              color: TOKENS.colors.accentWarm,
              whiteSpace: "nowrap",
            }}
          >
            3× faster · 50% cheaper
          </div>
        </Reveal>
      </div>

      {/* RIGHT: Gemma open weights card */}
      <Reveal frame={frame} fps={fps} at={licenseCue} style={{ left: 1104, top: 198 }}>
        <Panel tone="emerald" glow style={{ width: 600, height: 176, padding: "24px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div
              style={{
                width: 58,
                height: 58,
                borderRadius: 16,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <svg width={34} height={34} viewBox="0 0 34 34">
                <path d="M6 10 L17 4 L28 10 L28 24 L17 30 L6 24 Z" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2.5} strokeLinejoin="round" />
                <path d="M6 10 L17 16 L28 10 M17 16 L17 30" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              </svg>
            </div>
            <div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.09em", color: TOKENS.colors.accentEmerald }}>
                OPEN WEIGHTS · PERMISSIVE LICENSE
              </div>
              <div style={{ marginTop: 4, fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                Gemma 4 <span style={{ color: TOKENS.colors.accentEmerald, fontSize: 25 }}>· Apache 2.0</span>
              </div>
              <div style={{ marginTop: 4, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                Google open-sourced its latest lightweight family
              </div>
            </div>
          </div>
        </Panel>
      </Reveal>

      {/* RIGHT: China catch-up panel */}
      <Reveal frame={frame} fps={fps} at={chinaCue} style={{ left: 1104, top: 404 }}>
        <Panel tone="cyan" style={{ width: 600, height: 432, padding: "26px 30px" }}>
          <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, fontWeight: 700, letterSpacing: "0.1em", color: TOKENS.colors.accent }}>
            CHINA · OPEN WEIGHTS + ROBOTICS
          </div>
          <div style={{ marginTop: 14, display: "flex", alignItems: "baseline", gap: 14 }}>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 84, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.04em", color: TOKENS.colors.accent }}>
              ~80%
            </span>
            <span style={{ fontSize: 20, lineHeight: 1.3, color: TOKENS.colors.textSecondary, maxWidth: 220 }}>
              of the world&apos;s humanoid robots built in China
            </span>
          </div>

          {/* Open-weight gap gauge */}
          <div style={{ marginTop: 26 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: TOKENS.colors.textSecondary, marginBottom: 10 }}>
              <span>US frontier</span>
              <span>China open-weight</span>
            </div>
            <div
              style={{
                position: "relative",
                height: 16,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.08)",
                border: `1px solid ${TOKENS.colors.border}`,
              }}
            >
              <div style={{ position: "absolute", left: 0, top: 3, width: 16, height: 8, borderRadius: 999, backgroundColor: TOKENS.colors.accent }} />
              <div style={{ position: "absolute", left: "46%", top: 3, width: 16, height: 8, borderRadius: 999, backgroundColor: TOKENS.colors.accentWarm }} />
              <div
                style={{
                  position: "absolute",
                  left: "5%",
                  top: 21,
                  width: "41%",
                  height: 2,
                  backgroundColor: TOKENS.colors.accentWarm,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "5%",
                  top: 16,
                  width: 2,
                  height: 12,
                  backgroundColor: TOKENS.colors.accentWarm,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: "46%",
                  top: 16,
                  width: 2,
                  height: 12,
                  backgroundColor: TOKENS.colors.accentWarm,
                }}
              />
            </div>
            <div style={{ marginTop: 34, fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
              3–6 MONTHS BEHIND · OPEN-WEIGHT MODELS
            </div>
          </div>

          {/* Humanoid silhouette row */}
          {robotsP > 0.01 ? (
            <div
              style={{
                marginTop: 22,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexDirection: "row-reverse",
                opacity: robotsP,
                transform: `translateY(${interpolate(robotsP, [0, 1], [14, 0])}px) scale(${interpolate(
                  robotsP,
                  [0, 1],
                  [0.94, 1]
                )})`,
              }}
            >
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <svg key={i} width={38} height={58} viewBox="0 0 38 58">
                  <circle cx={19} cy={8} r={6} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={2.4} />
                  <rect x={11} y={17} width={16} height={21} rx={5} fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={2.4} />
                  <path d="M11 21 L4 30 M27 21 L34 30 M14 38 L12 53 M24 38 L26 53" stroke={TOKENS.colors.accentWarm} strokeWidth={2.4} strokeLinecap="round" fill="none" />
                </svg>
              ))}
            </div>
          ) : null}
        </Panel>
      </Reveal>
    </BeatShell>
  );
};

export const FrontierRaceChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const clip2 = clips[0];
  const clip3 = clips[1];
  const clip4 = clips[2];
  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      <FrontierCadenceBeat chapter={chapter} clip={clip2} isLast={false} />
      <AgenticWorkbenchBeat chapter={chapter} clip={clip3} isLast={false} />
      <PriceCollapseBeat chapter={chapter} clip={clip4} isLast />
    </Stage>
  );
};
