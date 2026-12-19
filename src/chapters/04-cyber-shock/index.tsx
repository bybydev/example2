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
import { SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const CANVAS_W = 1760;
const CANVAS_H = 972;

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
  glow?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ tone = "neutral", glow = false, children, style }) => {
  const t = TONE_STYLES[tone];
  return (
    <div
      style={{
        boxSizing: "border-box",
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${tone === "neutral" ? TOKENS.colors.border : t.border}`,
        borderRadius: 24,
        boxShadow: glow
          ? `0 0 38px ${t.glow}, 0 20px 42px rgba(0, 0, 0, 0.34)`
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

const Chip: React.FC<{
  tone: SemanticTone;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ tone, children, style }) => {
  const t = TONE_STYLES[tone];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "6px 14px",
        borderRadius: 999,
        backgroundColor: t.bg,
        border: `1px solid ${t.border}`,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 15,
        fontWeight: 700,
        color: t.main,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {children}
    </span>
  );
};

/** Paragraph 8 — the year AI went on offense (full-canvas breach map). */
const BreachMapBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const securityCue = cueFrame(clip, "security", 50, chapter.startFrame);
  const hackedCue = cueFrame(clip, "hacked", 216, chapter.startFrame);
  const portalCue = cueFrame(clip, "portal", 555, chapter.startFrame);
  const infiltratedCue = cueFrame(clip, "infiltrated", 744, chapter.startFrame);

  const targetP = springAt(frame, fps, securityCue, { damping: 17, stiffness: 140 });
  const nodeP = springAt(frame, fps, securityCue, { damping: 16, stiffness: 150 });
  const hackedP = springAt(frame, fps, hackedCue, { damping: 13, stiffness: 190, mass: 0.75 });
  const portalP = springAt(frame, fps, portalCue, { damping: 16, stiffness: 150 });
  const infilP = springAt(frame, fps, infiltratedCue, { damping: 16, stiffness: 150 });
  const pulseRing = ((Math.max(0, frame - securityCue)) % 54) / 54;
  const line1P = progressBetween(frame, hackedCue - 6, hackedCue + 16);
  const line2P = progressBetween(frame, portalCue - 6, portalCue + 16);
  const line3P = progressBetween(frame, infiltratedCue, infiltratedCue + 22);

  const cx = 880;
  const cy = 468;
  const hfCx = 388;
  const hfCy = 282;
  const medCx = 446;
  const medCy = 760;

  const agencies = [
    { name: "CIA", top: 180, y: 260 },
    { name: "FBI", top: 380, y: 460 },
    { name: "Dept. of Agriculture", top: 580, y: 660 },
  ];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={securityCue} volume={0.24} />
      <Sfx name="error-buzz" from={hackedCue} durationInFrames={26} volume={0.18} />
      <Sfx name="pop-in" from={hackedCue + 2} volume={0.24} />
      <Sfx name="data-blip" from={portalCue} volume={0.24} />
      <Sfx name="error-buzz" from={infiltratedCue} durationInFrames={22} volume={0.14} />

      {/* Faint dot grid backdrop */}
      <div
        style={{
          position: "absolute",
          left: 720,
          top: 308,
          width: 320,
          height: 320,
          opacity: 0.5 * targetP,
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.12) 1.5px, transparent 1.5px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(circle, black 35%, transparent 72%)",
          WebkitMaskImage: "radial-gradient(circle, black 35%, transparent 72%)",
        }}
      />

      {/* Connecting lines */}
      <svg
        width={CANVAS_W}
        height={CANVAS_H}
        viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
        style={{ position: "absolute", inset: 0 }}
      >
        {line1P > 0.01 ? (
          <line
            x1={hfCx + 240}
            y1={hfCy + 22}
            x2={cx - 98}
            y2={cy - 62}
            stroke={TOKENS.colors.accentRose}
            strokeWidth={3.5}
            strokeDasharray="9 8"
            pathLength={1}
            opacity={0.8}
          />
        ) : null}
        {line2P > 0.01 ? (
          <line
            x1={medCx + 250}
            y1={medCy - 40}
            x2={cx - 78}
            y2={cy + 96}
            stroke={TOKENS.colors.accentRose}
            strokeWidth={3.5}
            strokeDasharray="9 8"
            opacity={0.8}
          />
        ) : null}
        {[260, 460, 660].map((targetY, i) => (
          <line
            key={targetY}
            x1={cx + 108}
            y1={cy}
            x2={1268}
            y2={targetY + 20}
            stroke={TOKENS.colors.accentRose}
            strokeWidth={3.5}
            opacity={0.8}
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={1 - progressBetween(frame, infiltratedCue + i * 5, infiltratedCue + 22 + i * 5)}
          />
        ))}
      </svg>

      {/* Central critical-systems target */}
      {targetP > 0.01 ? (
        <div
          style={{
            position: "absolute",
            left: cx - 190,
            top: cy - 190,
            width: 380,
            height: 380,
            opacity: targetP,
            transform: `scale(${interpolate(targetP, [0, 1], [0.88, 1])})`,
          }}
        >
          <svg width={380} height={380} viewBox="0 0 380 380">
            <circle
              cx={190}
              cy={190}
              r={132 + pulseRing * 34}
              fill="none"
              stroke={TOKENS.colors.accentRose}
              strokeWidth={2}
              opacity={(1 - pulseRing) * 0.45}
            />
            <circle
              cx={190}
              cy={190}
              r={142}
              fill="rgba(251, 113, 133, 0.07)"
              stroke={TONE_STYLES.rose.border}
              strokeWidth={2}
              strokeDasharray="10 10"
            />
            <circle
              cx={190}
              cy={190}
              r={106}
              fill="rgba(19, 27, 46, 0.7)"
              stroke={TOKENS.colors.accentRose}
              strokeWidth={3.5}
            />
            <circle cx={190} cy={190} r={78} fill="none" stroke="rgba(251,113,133,0.4)" strokeWidth={2} />
            <line x1={190} y1={38} x2={190} y2={72} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
            <line x1={190} y1={308} x2={190} y2={342} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
            <line x1={38} y1={190} x2={72} y2={190} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
            <line x1={308} y1={190} x2={342} y2={190} stroke={TOKENS.colors.accentRose} strokeWidth={3} />
          </svg>
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              gap: 4,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.12em",
                color: TOKENS.colors.accentRose,
              }}
            >
              TARGET
            </span>
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 25,
                fontWeight: 700,
                lineHeight: 1.1,
                color: TOKENS.colors.textPrimary,
              }}
            >
              critical
              <br />
              systems
            </span>
          </div>
        </div>
      ) : null}

      {/* Hugging Face node */}
      <div
        style={{
          position: "absolute",
          left: 100,
          top: 176,
          width: 560,
          height: 212,
          opacity: nodeP,
          transform: `translateY(${interpolate(nodeP, [0, 1], [18, 0])}px)`,
        }}
      >
        <Panel
          tone={hackedP > 0.4 ? "rose" : "cyan"}
          glow={hackedP > 0.4}
          style={{ width: "100%", height: "100%", padding: "22px 26px", position: "relative" }}
        >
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
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: hackedP > 0.4 ? TOKENS.colors.accentRose : TOKENS.colors.accent,
              }}
            >
              {hackedP > 0.4 ? "JUL 2026 · AUTONOMOUS BREACH" : "JUL 2026 · OPENAI DISCLOSURE"}
            </span>
            {/* Terminal caret glyph */}
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: 54,
                height: 42,
                borderRadius: 10,
                backgroundColor: "rgba(19, 27, 46, 0.75)",
                border: `1.5px solid ${
                  hackedP > 0.4 ? TONE_STYLES.rose.border : TONE_STYLES.cyan.border
                }`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 20,
                fontWeight: 800,
                color: hackedP > 0.4 ? TOKENS.colors.accentRose : TOKENS.colors.accent,
              }}
            >
              &gt;_
            </span>
          </div>
          <div
            style={{
              marginTop: 10,
              fontFamily: TOKENS.fonts.display,
              fontSize: 38,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            Hugging Face data pipeline
          </div>
          <div style={{ marginTop: 6, fontSize: 19, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>
            A combination of OpenAI models autonomously hacked into its data-processing systems.
          </div>

          {/* Breach badge / cracked lock */}
          {hackedP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                left: 20,
                top: 116,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "7px 15px",
                borderRadius: 999,
                backgroundColor: "rgba(19, 27, 46, 0.92)",
                border: `1.5px solid ${TOKENS.colors.accentRose}`,
                boxShadow: `0 0 24px ${TONE_STYLES.rose.glow}`,
                opacity: Math.min(1, hackedP * 1.3),
                transform: `scale(${interpolate(hackedP, [0, 1], [0.82, 1])})`,
                transformOrigin: "left center",
              }}
            >
              <svg width={22} height={24} viewBox="0 0 22 24">
                <rect x={3} y={10} width={16} height={13} rx={3} fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2.4} />
                <path d="M7 10 L7 6 A4 4 0 0 1 15 6 L15 8" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2.4} strokeLinecap="round" />
                <path d="M11 4 L11 20" stroke={TOKENS.colors.background} strokeWidth={1.5} />
              </svg>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                FIRST KNOWN AUTONOMOUS AI CYBERATTACK
              </span>
            </div>
          ) : null}
        </Panel>
      </div>

      {/* Medicare portal node */}
      <Reveal frame={frame} fps={fps} at={portalCue} style={{ left: 120, top: 668 }} distance={24}>
        <Panel tone="rose" style={{ width: 650, height: 190, padding: "22px 26px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentRose,
              }}
            >
              SEP 2026 · AUSTRALIA PM REVEALS
            </span>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1px solid ${TONE_STYLES.rose.border}`,
                opacity: Math.min(1, portalP * 1.3),
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                color: TOKENS.colors.accentRose,
              }}
            >
              <svg width={16} height={16} viewBox="0 0 16 16">
                <circle cx={8} cy={8} r={6.5} fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2} />
                <path d="M8 4.5 L8 8 L10.8 9.8" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2} strokeLinecap="round" />
              </svg>
              90-DAY DELAY
            </span>
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: TOKENS.fonts.display,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            Medicare portal
          </div>
          <div style={{ marginTop: 6, fontSize: 19, lineHeight: 1.35, color: TOKENS.colors.textSecondary }}>
            Breached in June ·{" "}
            <strong style={{ color: TOKENS.colors.textPrimary }}>disclosed Sep 24</strong> — an OpenAI
            agent, three months to tell the government.
          </div>
        </Panel>
      </Reveal>

      {/* Agency intrusion nodes */}
      <Reveal frame={frame} fps={fps} at={infiltratedCue} style={{ left: 1272, top: 96 }} distance={16}>
        <div
          style={{
            width: 440,
            padding: "11px 18px",
            borderRadius: 14,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `1px solid ${TONE_STYLES.rose.border}`,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 14,
            fontWeight: 700,
            letterSpacing: "0.08em",
            color: TOKENS.colors.accentRose,
            textAlign: "center",
            opacity: Math.min(1, infilP * 1.2),
          }}
        >
          NOV 2026 · ALLEGED AI-ASSISTED INTRUSIONS
        </div>
      </Reveal>
      {agencies.map((a, idx) => {
        const p = springAt(frame, fps, infiltratedCue + 6 + idx * 7, {
          damping: 16,
          stiffness: 150,
        });
        if (p <= 0.01) {
          return null;
        }
        return (
          <div
            key={a.name}
            style={{
              position: "absolute",
              left: 1272,
              top: a.top,
              width: 440,
              opacity: p,
              transform: `translateX(${interpolate(p, [0, 1], [34, 0])}px)`,
            }}
          >
            <Panel tone="rose" style={{ width: "100%", height: 158, padding: "20px 24px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 13,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width={26} height={26} viewBox="0 0 26 26">
                    <path d="M13 2 L22 6 L22 13 C22 18.5 18 21.8 13 24 C8 21.8 4 18.5 4 13 L4 6 Z" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2.2} strokeLinejoin="round" />
                    <path d="M9 13 L12 16 L17.5 10" fill="none" stroke={TOKENS.colors.accentRose} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: a.name.length > 10 ? 27 : 33,
                      fontWeight: 700,
                      letterSpacing: "-0.015em",
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {a.name}
                  </div>
                  <div style={{ marginTop: 2, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    Alleged network infiltration by AI-assisted hackers
                  </div>
                </div>
              </div>
            </Panel>
          </div>
        );
      })}
    </BeatShell>
  );
};

/** Paragraph 9 — distillation cold war & scope tests (full-canvas timeline + gauge). */
const DistillationBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const weightsCue = cueFrame(clip, "weights", 77, chapter.startFrame);
  const accusedCue = cueFrame(clip, "accused", 146, chapter.startFrame);
  const memoCue = cueFrame(clip, "memorandum", 365, chapter.startFrame);
  const warnedCue = cueFrame(clip, "warned", 515, chapter.startFrame);
  const incidentCue = cueFrame(clip, "incident", 766, chapter.startFrame);
  const safeguardsCue = cueFrame(clip, "safeguards", 796, chapter.startFrame);
  const fortyCue = cueFrame(clip, "forty", 881, chapter.startFrame);
  // Anchored to "time." at the end of the preceding sentence so the 0% lockup
  // and result pill settle before the beat fades out.
  const zeroCue = cueFrame(clip, "time", 908, chapter.startFrame);

  const spineP = progressBetween(frame, weightsCue, weightsCue + 30);
  const accusedP = springAt(frame, fps, accusedCue, { damping: 16, stiffness: 150 });
  const memoP = springAt(frame, fps, memoCue, { damping: 16, stiffness: 150 });
  const lowerP = springAt(frame, fps, incidentCue, { damping: 18, stiffness: 135 });
  const olderBarP = progressBetween(frame, fortyCue - 8, fortyCue + 34);
  const zeroP = springAt(frame, fps, zeroCue, { damping: 12, stiffness: 200, mass: 0.7 });
  const pressP = springAt(frame, fps, incidentCue, { damping: 18, stiffness: 120 });

  const spineY = interpolate(lowerP, [0, 1], [150, 112]);
  const cardsY = interpolate(lowerP, [0, 1], [190, 146]);
  const cardsScale = interpolate(lowerP, [0, 1], [1, 0.94]);
  const months = [
    { label: "FEB", x: 300 },
    { label: "APR", x: 890 },
    { label: "SEP", x: 1480 },
  ];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={weightsCue} volume={0.24} />
      <Sfx name="pop-in" from={accusedCue} volume={0.26} />
      <Sfx name="data-blip" from={memoCue} volume={0.24} />
      <Sfx name="slide" from={warnedCue} volume={0.24} />
      <Sfx name="swish" from={incidentCue} volume={0.22} />
      <Sfx name="success-ding" from={zeroCue} volume={0.26} />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 16,
          width: "100%",
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: "0.18em",
          color: TOKENS.colors.textSecondary,
        }}
      >
        THE DISTILLATION COLD WAR · <span style={{ color: TOKENS.colors.accentWarm }}>MODEL WEIGHTS IN THE CROSSHAIRS</span>
      </div>

      {/* Timeline spine */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: spineY,
          width: 1640,
          height: 4,
          opacity: spineP,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 999,
            background:
              "linear-gradient(90deg, rgba(56,189,248,0.25), rgba(245,158,11,0.75), rgba(251,113,133,0.75))",
            transformOrigin: "left center",
            transform: `scaleX(${spineP})`,
          }}
        />
        {months.map((m, idx) => (
          <div
            key={m.label}
            style={{
              position: "absolute",
              left: m.x - 24,
              top: -52,
              width: 96,
              textAlign: "center",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 17,
              fontWeight: 800,
              letterSpacing: "0.12em",
              color:
                idx === 0
                  ? TOKENS.colors.accent
                  : idx === 1
                    ? TOKENS.colors.accentWarm
                    : TOKENS.colors.accentRose,
            }}
          >
            {m.label}
          </div>
        ))}
        {months.map((m) => (
          <div
            key={`dot-${m.label}`}
            style={{
              position: "absolute",
              left: m.x - 10,
              top: -8,
              width: 20,
              height: 20,
              borderRadius: 999,
              backgroundColor: TOKENS.colors.background,
              border: `4px solid ${TOKENS.colors.accentWarm}`,
            }}
          />
        ))}
      </div>

      {/* Three cards */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: cardsY,
          width: CANVAS_W,
          height: 420,
          transform: `scale(${cardsScale})`,
          transformOrigin: "50% 0%",
        }}
      >
        {/* FEB */}
        <Reveal frame={frame} fps={fps} at={weightsCue} style={{ left: 40, top: 36 }} distance={20}>
          <Panel tone="cyan" style={{ width: 540, height: 300, padding: "22px 26px" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accent,
              }}
            >
              FEB 2026 · ANTHROPIC ACCUSES
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: TOKENS.fonts.display,
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              Distillation attacks
            </div>
            {frame >= accusedCue ? (
              <div style={{ opacity: Math.min(1, accusedP * 1.3) }}>
                <div
                  style={{
                    marginTop: 10,
                    display: "flex",
                    alignItems: "baseline",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.display,
                      fontSize: 52,
                      fontWeight: 700,
                      lineHeight: 1,
                      letterSpacing: "-0.03em",
                      color: TOKENS.colors.accent,
                    }}
                  >
                    ~24,000
                  </span>
                  <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>fake accounts</span>
                </div>
                <div style={{ marginTop: 16, display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  {["DeepSeek", "Moonshot", "MiniMax"].map((name) => (
                    <Chip key={name} tone="rose">
                      {name}
                    </Chip>
                  ))}
                </div>
                <div style={{ marginTop: 14, fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textMuted }}>
                  DEEPSEEK · MOONSHOT · MINIMAX ACCUSED
                </div>
              </div>
            ) : null}
          </Panel>
        </Reveal>

        {/* APRIL */}
        <Reveal frame={frame} fps={fps} at={memoCue} style={{ left: 610, top: 36 }} distance={20}>
          <Panel tone="amber" style={{ width: 540, height: 300, padding: "22px 26px" }}>
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  APRIL 2026 · WHITE HOUSE
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.15,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Memorandum on adversarial distillation
                </div>
              </div>
              <div
                style={{
                  width: 54,
                  height: 66,
                  flexShrink: 0,
                  borderRadius: 10,
                  backgroundColor: TONE_STYLES.amber.bg,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 6,
                  padding: "0 11px",
                  boxSizing: "border-box",
                  opacity: Math.min(1, memoP * 1.2),
                }}
              >
                {[0.95, 0.7, 0.85, 0.6].map((w, i) => (
                  <div
                    key={i}
                    style={{
                      height: 3,
                      width: `${w * 100}%`,
                      borderRadius: 999,
                      backgroundColor: TOKENS.colors.accentWarm,
                      opacity: 0.8,
                    }}
                  />
                ))}
              </div>
            </div>
            <div
              style={{
                marginTop: 26,
                padding: "16px 20px",
                borderRadius: 16,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${TOKENS.colors.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 26,
                  fontWeight: 800,
                  letterSpacing: "0.02em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                NSTM-4
              </span>
              <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                Adversarial distillation
              </span>
            </div>
          </Panel>
        </Reveal>

        {/* SEPT */}
        <Reveal frame={frame} fps={fps} at={warnedCue} style={{ left: 1180, top: 36 }} distance={20}>
          <Panel tone="rose" glow style={{ width: 540, height: 300, padding: "22px 26px" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentRose,
              }}
            >
              SEP 2026 · JOINT ADVISORY
            </div>
            <div style={{ marginTop: 8, display: "flex", alignItems: "baseline", gap: 12 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 54,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                6
              </span>
              <span style={{ fontSize: 21, color: TOKENS.colors.textPrimary, fontWeight: 600 }}>
                Chinese firms accused of extracting
                <br />
                capabilities at industrial scale
              </span>
            </div>
            <div style={{ marginTop: 16, display: "flex", gap: 9, flexWrap: "wrap" }}>
              {["FBI", "NSA", "CISA"].map((n) => (
                <Chip key={n} tone="rose">
                  {n}
                </Chip>
              ))}
              <Chip tone="neutral">Beijing rejects</Chip>
            </div>
            <div style={{ marginTop: 12, fontFamily: TOKENS.fonts.mono, fontSize: 13, color: TOKENS.colors.textMuted }}>
              WARNED · EXTRACTING CAPABILITIES FROM AMERICAN MODELS
            </div>
          </Panel>
        </Reveal>
      </div>

      {/* Lower scope-test panel */}
      {frame >= incidentCue ? (
        <div
          style={{
            position: "absolute",
            left: 40,
            top: 478,
            width: 1680,
            height: 438,
            opacity: Math.min(1, lowerP * 1.25),
            transform: `translateY(${interpolate(lowerP, [0, 1], [26, 0])}px)`,
          }}
        >
          <Panel tone="neutral" style={{ width: "100%", height: "100%", padding: "26px 34px" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    color: TOKENS.colors.textSecondary,
                  }}
                >
                  OPENAI SCOPE TEST · BUILT FROM THE HUGGING FACE INCIDENT
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  How often does the model overstep authorized limits?
                </div>
              </div>
              {frame >= zeroCue ? (
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 999,
                    backgroundColor: TONE_STYLES.emerald.bg,
                    border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                    boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 17,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    opacity: Math.min(1, zeroP * 1.3),
                  }}
                >
                  ✓ GPT-6 ASTRA · ZERO OVERSTEPS
                </div>
              ) : null}
            </div>

            {/* Row 1 — older model 48% */}
            <div style={{ marginTop: 34, display: "flex", alignItems: "center", gap: 22 }}>
              <div style={{ width: 330 }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                  Older model · no safeguards
                </div>
                <div style={{ marginTop: 4, fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textMuted }}>
                  GPT-5.6 SOL · NO PRODUCTION SAFEGUARDS
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `1px solid ${TOKENS.colors.border}`,
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 0,
                    bottom: 0,
                    width: `${48 * olderBarP}%`,
                    background:
                      "linear-gradient(90deg, rgba(251,113,133,0.5), rgba(251,113,133,0.9))",
                    borderRadius: 10,
                    boxShadow: `0 0 22px ${TONE_STYLES.rose.glow}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingRight: 14,
                    boxSizing: "border-box",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: "#FFF1F2",
                    }}
                  >
                    {Math.round(48 * olderBarP)}%
                  </span>
                </div>
              </div>
              <div style={{ width: 132, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                overstepped
              </div>
            </div>

            {/* Row 2 — GPT-6 Astra 0% */}
            <div style={{ marginTop: 30, display: "flex", alignItems: "center", gap: 22 }}>
              <div style={{ width: 330 }}>
                <div style={{ fontSize: 22, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
                  GPT-6 Astra
                </div>
                <div style={{ marginTop: 4, fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textMuted }}>
                  PRODUCTION SAFEGUARDS ON
                </div>
              </div>
              <div
                style={{
                  flex: 1,
                  height: 46,
                  borderRadius: 12,
                  backgroundColor: "rgba(255,255,255,0.05)",
                  border: `1.5px solid ${
                    frame >= zeroCue ? TONE_STYLES.emerald.border : TOKENS.colors.border
                  }`,
                  position: "relative",
                  boxShadow:
                    frame >= zeroCue ? `0 0 26px ${TONE_STYLES.emerald.glow}` : "none",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: 6,
                    bottom: 6,
                    width: 4,
                    borderRadius: 4,
                    backgroundColor: TOKENS.colors.accentEmerald,
                    opacity: Math.min(1, zeroP * 1.3),
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    left: 20,
                    top: 0,
                    bottom: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    opacity: Math.min(1, zeroP * 1.3),
                    transform: `scale(${interpolate(zeroP, [0, 1], [0.8, 1])})`,
                    transformOrigin: "left center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: TOKENS.colors.accentEmerald,
                    }}
                  >
                    0%
                  </span>
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    did it in zero — locked at baseline
                  </span>
                </div>
              </div>
              <div style={{ width: 132, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.accentEmerald }}>
                {frame >= zeroCue ? "0 oversteps" : "—"}
              </div>
            </div>

            {/* Axis tick marks */}
            <div
              style={{
                marginTop: 26,
                marginLeft: 352,
                marginRight: 154,
                display: "flex",
                justifyContent: "space-between",
                fontFamily: TOKENS.fonts.mono,
                fontSize: 13,
                color: TOKENS.colors.textMuted,
              }}
            >
              {[0, 12, 24, 36, 48].map((v) => (
                <span key={v}>{v}%</span>
              ))}
            </div>
            <div style={{ marginTop: 14, fontSize: 16, color: TOKENS.colors.textMuted, opacity: pressP }}>
              Test derived from real-world agentic overreach scenarios.
            </div>
          </Panel>
        </div>
      ) : null}
    </BeatShell>
  );
};

/** Paragraph 10 — courtrooms, Brussels & California (two-column comparison). */
const AccountabilityBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  const courtroomsCue = cueFrame(clip, "courtrooms", 52, chapter.startFrame);
  const shootingCue = cueFrame(clip, "shooting", 271, chapter.startFrame);
  const wrongfulCue = cueFrame(clip, "wrongful", 410, chapter.startFrame);
  const lawmakersCue = cueFrame(clip, "Lawmakers", 503, chapter.startFrame);
  const augustCue = cueFrame(clip, "August", 646, chapter.startFrame);
  const chatbotCue = cueFrame(clip, "chatbot", 688, chapter.startFrame);
  const deepfakeCue = cueFrame(clip, "deepfake", 723, chapter.startFrame);
  const californiaCue = cueFrame(clip, "California", 757, chapter.startFrame);
  // Anchored to "labs" so the California accent bar and ding settle before
  // the chapter fades out.
  const labsCue = cueFrame(clip, "labs", 824, chapter.startFrame);

  const courtP = springAt(frame, fps, courtroomsCue, { damping: 17, stiffness: 140 });
  const wrongfulP = springAt(frame, fps, wrongfulCue, { damping: 16, stiffness: 150 });
  const rulesP = springAt(frame, fps, augustCue, { damping: 17, stiffness: 135 });
  const chatP = springAt(frame, fps, chatbotCue, { damping: 15, stiffness: 170 });
  const deepP = springAt(frame, fps, deepfakeCue, { damping: 15, stiffness: 170 });
  const caP = springAt(frame, fps, labsCue, { damping: 16, stiffness: 150 });
  const colP = progressBetween(frame, courtroomsCue, courtroomsCue + 24);

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={courtroomsCue} volume={0.24} />
      <Sfx name="pop-in" from={shootingCue} volume={0.26} />
      <Sfx name="data-blip" from={wrongfulCue} volume={0.24} />
      <Sfx name="slide" from={augustCue} volume={0.24} />
      <Sfx name="success-ding" from={labsCue} volume={0.26} />

      <div style={{ position: "absolute", top: 6, left: 0, width: "100%" }}>
        <SectionTitle title="Accountability arrives" tone="rose" style={{ marginBottom: 0 }} />
      </div>

      {/* Column scaffold */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 114,
          width: 1680,
          height: 760,
          opacity: colP,
        }}
      >
        {/* Left heading */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 800,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: TOKENS.colors.accentRose,
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: TOKENS.colors.accentRose }} />
          COURTS · LAWSUITS
        </div>
        {/* Right heading */}
        <div
          style={{
            position: "absolute",
            left: 870,
            top: 0,
            width: 810,
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: "0.16em",
            color: TOKENS.colors.accentEmerald,
            opacity: progressBetween(frame, lawmakersCue, lawmakersCue + 16),
          }}
        >
          <span style={{ width: 12, height: 12, borderRadius: 3, backgroundColor: TOKENS.colors.accentEmerald }} />
          RULES · REGULATION
        </div>
        {/* Center hairline */}
        <div
          style={{
            position: "absolute",
            left: 835,
            top: 6,
            width: 1.5,
            height: 740,
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.22), rgba(255,255,255,0.05))",
          }}
        />
      </div>

      {/* LEFT: Florida */}
      <Reveal frame={frame} fps={fps} at={courtroomsCue} style={{ left: 40, top: 162 }} distance={22}>
        <Panel tone="rose" glow style={{ width: 810, height: 190, padding: "22px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            {/* Gavel glyph */}
            <div
              style={{
                width: 86,
                height: 86,
                borderRadius: 20,
                backgroundColor: TONE_STYLES.rose.bg,
                border: `1.5px solid ${TONE_STYLES.rose.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transform: `rotate(${interpolate(courtP, [0, 1], [-14, 0])}deg)`,
              }}
            >
              <svg width={52} height={52} viewBox="0 0 52 52">
                <rect x={8} y={14} width={22} height={11} rx={3} fill={TOKENS.colors.accentRose} transform="rotate(-38 19 19.5)" />
                <path d="M22 24 L38 40" stroke={TOKENS.colors.accentRose} strokeWidth={5} strokeLinecap="round" />
                <rect x={6} y={42} width={26} height={5} rx={2.5} fill={TOKENS.colors.accentRose} />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentRose,
                }}
              >
                JUNE 2026 · FILED
              </div>
              <div
                style={{
                  marginTop: 5,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 36,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Florida v. OpenAI &amp; Sam Altman
              </div>
            </div>
          </div>
        </Panel>
      </Reveal>

      {/* LEFT: British Columbia */}
      <Reveal frame={frame} fps={fps} at={shootingCue} style={{ left: 40, top: 368 }} distance={22}>
        <Panel tone="rose" style={{ width: 810, height: 238, padding: "22px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentRose,
              }}
            >
              SEPTEMBER 2026 · FILED
            </span>
            <Chip tone="rose">8 killed</Chip>
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: TOKENS.fonts.display,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            British Columbia v. OpenAI
          </div>
          <div style={{ marginTop: 10, fontSize: 20, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
            After a shooting that killed eight people — alleging the attacker
            used ChatGPT to plan it.
          </div>
        </Panel>
      </Reveal>

      {/* LEFT: Gavalas family */}
      <Reveal frame={frame} fps={fps} at={wrongfulCue} style={{ left: 40, top: 622 }} distance={22}>
        <Panel tone="rose" style={{ width: 810, height: 210, padding: "22px 28px" }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOKENS.colors.accentRose,
            }}
          >
            MARCH 2026 · WRONGFUL DEATH SUIT
          </div>
          <div
            style={{
              marginTop: 8,
              fontFamily: TOKENS.fonts.display,
              fontSize: 34,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            Gavalas family v. Google
          </div>
          <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
            Suit over Gemini — filed in March.{" "}
            <span style={{ opacity: Math.min(1, wrongfulP * 1.2), color: TOKENS.colors.textMuted }}>
              Corporate liability moves to model makers.
            </span>
          </div>
        </Panel>
      </Reveal>

      {/* RIGHT: EU AI Act */}
      <Reveal frame={frame} fps={fps} at={augustCue} style={{ left: 910, top: 162 }} distance={26}>
        <Panel tone="emerald" glow style={{ width: 810, height: 316, padding: "24px 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            {/* EU stars ring */}
            <div
              style={{
                width: 76,
                height: 76,
                borderRadius: 999,
                backgroundColor: "rgba(52, 211, 153, 0.08)",
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                position: "relative",
                flexShrink: 0,
                opacity: rulesP,
              }}
            >
              <svg width={76} height={76} viewBox="0 0 76 76">
                {Array.from({ length: 12 }).map((_, i) => {
                  const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
                  return (
                    <circle
                      key={i}
                      cx={38 + Math.cos(a) * 26}
                      cy={38 + Math.sin(a) * 26}
                      r={3}
                      fill={TOKENS.colors.accentEmerald}
                    />
                  );
                })}
              </svg>
            </div>
            <div style={{ flex: 1 }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.accentEmerald,
                }}
              >
                EUROPEAN UNION · AUG 2, 2026
              </div>
              <div
                style={{
                  marginTop: 4,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 38,
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                AI Act enforcement begins
              </div>
            </div>
          </div>
          <div style={{ marginTop: 24, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <div
              style={{
                opacity: chatP,
                transform: `translateY(${interpolate(chatP, [0, 1], [12, 0])}px)`,
              }}
            >
              <Chip tone="emerald" style={{ fontSize: 18, padding: "12px 20px" }}>
                ✓ chatbot disclosure
              </Chip>
            </div>
            <div
              style={{
                opacity: deepP,
                transform: `translateY(${interpolate(deepP, [0, 1], [12, 0])}px)`,
              }}
            >
              <Chip tone="emerald" style={{ fontSize: 18, padding: "12px 20px" }}>
                ✓ deepfake labeling
              </Chip>
            </div>
          </div>
          <div style={{ marginTop: 20, fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
            Transparency obligations start <strong style={{ color: TOKENS.colors.textPrimary }}>August 2</strong> —
            the rules take effect while the labs keep shipping.
          </div>
        </Panel>
      </Reveal>

      {/* RIGHT: California */}
      <Reveal frame={frame} fps={fps} at={californiaCue} style={{ left: 910, top: 502 }} distance={24}>
        <Panel tone="amber" glow style={{ width: 810, height: 330, padding: "24px 28px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentWarm,
              }}
            >
              CALIFORNIA · PROPOSED LAWS · DEC 2026
            </span>
            <Chip tone="amber">SB 27 · ASSURE Act</Chip>
          </div>
          <div
            style={{
              marginTop: 12,
              fontFamily: TOKENS.fonts.display,
              fontSize: 36,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              color: TOKENS.colors.textPrimary,
            }}
          >
            Audit frontier labs. Cap research compute.
          </div>
          <div style={{ marginTop: 22, display: "flex", gap: 14, flexWrap: "wrap" }}>
            <Chip tone="amber" style={{ fontSize: 18, padding: "12px 20px" }}>
              frontier lab audits
            </Chip>
            <Chip tone="amber" style={{ fontSize: 18, padding: "12px 20px" }}>
              compute caps
            </Chip>
          </div>
          <div style={{ marginTop: 22, fontSize: 19, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
            State proposals arrive as federal agencies stay gridlocked — and
            the labs lobby hard against both.
          </div>
          <div
            style={{
              position: "absolute",
              right: 28,
              bottom: 22,
              width: 170,
              height: 7,
              borderRadius: 999,
              background: "linear-gradient(90deg, rgba(245,158,11,0.25), rgba(251,113,133,0.8))",
              opacity: caP,
            }}
          />
        </Panel>
      </Reveal>
    </BeatShell>
  );
};

export const CyberShockChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="rose">
      <BreachMapBeat chapter={chapter} clip={clips[0]} isLast={false} />
      <DistillationBeat chapter={chapter} clip={clips[1]} isLast={false} />
      <AccountabilityBeat chapter={chapter} clip={clips[2]} isLast />
    </Stage>
  );
};
