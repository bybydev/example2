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
        padding: "7px 15px",
        borderRadius: 999,
        backgroundColor: t.bg,
        border: `1px solid ${t.border}`,
        fontFamily: TOKENS.fonts.mono,
        fontSize: 16,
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

/** Paragraph 11 — the largest IPO ever & Nvidia's round trip. */
const MoneyBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const moneyCue = cueFrame(clip, "money", 20, chapter.startFrame);
  const shareCue = cueFrame(clip, "share", 154, chapter.startFrame);
  const placementCue = cueFrame(clip, "placement", 500, chapter.startFrame);
  const touchedCue = cueFrame(clip, "touched", 550, chapter.startFrame);
  const lostCue = cueFrame(clip, "lost", 650, chapter.startFrame);
  const halfCue = cueFrame(clip, "half", 662, chapter.startFrame);
  // Anchored to "amid" (start of the scandal clause) so the drop line, tags and
  // caption settle before the beat fades out.
  const amidCue = cueFrame(clip, "amid", 691, chapter.startFrame);

  const plaqueP = springAt(frame, fps, moneyCue, { damping: 17, stiffness: 140 });
  const shareP = springAt(frame, fps, shareCue, { damping: 13, stiffness: 190, mass: 0.75 });
  const placeP = springAt(frame, fps, placementCue, { damping: 16, stiffness: 150 });
  const touchedP = springAt(frame, fps, touchedCue, { damping: 18, stiffness: 130 });
  const towerP = springAt(frame, fps, touchedCue, { damping: 16, stiffness: 140 });
  const amidP = springAt(frame, fps, amidCue, { damping: 16, stiffness: 150 });
  const dropP = progressBetween(frame, lostCue, lostCue + 32);

  const ipoShiftX = interpolate(touchedP, [0, 1], [415, 0]);
  const ipoScale = interpolate(touchedP, [0, 1], [1, 0.985]);

  // Nvidia tower geometry (inside right panel 800x700, padding box)
  const baseY = 512;
  const peakY = 116;
  const towerH = baseY - peakY;

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={moneyCue} volume={0.24} />
      <Sfx name="cash-chime" from={shareCue} durationInFrames={34} volume={0.26} />
      <Sfx name="data-blip" from={placementCue} volume={0.24} />
      <Sfx name="pop-in" from={touchedCue} volume={0.26} />
      <Sfx name="error-buzz" from={amidCue} durationInFrames={24} volume={0.16} />

      <div style={{ position: "absolute", top: 6, left: 0, width: "100%" }}>
        <SectionTitle title="The money was just as dramatic" tone="amber" style={{ marginBottom: 0 }} />
      </div>

      {/* LEFT — Anthropic IPO plaque (centered then shifts left on "touched") */}
      <div
        style={{
          position: "absolute",
          left: 40,
          top: 148,
          width: 850,
          height: 690,
          opacity: plaqueP,
          transform: `translateX(${ipoShiftX}px) scale(${ipoScale}) translateY(${interpolate(
            plaqueP,
            [0, 1],
            [24, 0]
          )}px)`,
        }}
      >
        <Panel tone="amber" glow={shareP > 0.5} style={{ width: "100%", height: "100%", padding: "28px 32px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 12,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accentWarm,
              }}
            >
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: 999,
                  backgroundColor: TOKENS.colors.accentWarm,
                  boxShadow: `0 0 14px ${TOKENS.colors.accentWarm}`,
                }}
              />
              ANTHROPIC · ANT · NASDAQ
            </span>
            <Chip tone="amber">NOV 2026</Chip>
          </div>

          {/* rising glow line */}
          <svg width={786} height={64} viewBox="0 0 786 64" style={{ marginTop: 10 }}>
            <path
              d="M4 54 C 120 52, 200 44, 300 42 S 480 30, 590 20 S 730 10, 782 5"
              fill="none"
              stroke={TOKENS.colors.accentWarm}
              strokeWidth={3.5}
              strokeLinecap="round"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={1 - progressBetween(frame, moneyCue, moneyCue + 30)}
              style={{ filter: `drop-shadow(0 0 10px ${TONE_STYLES.amber.glow})` }}
            />
            <circle
              cx={782}
              cy={5}
              r={6}
              fill={TOKENS.colors.accentWarm}
              opacity={progressBetween(frame, moneyCue + 24, moneyCue + 34)}
            />
          </svg>

          {/* Price tag */}
          <Reveal frame={frame} fps={fps} at={shareCue} style={{ left: 32, top: 178 }} scaleFrom={0.9}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 20 }}>
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 156,
                  fontWeight: 700,
                  lineHeight: 0.86,
                  letterSpacing: "-0.055em",
                  color: TOKENS.colors.accentWarm,
                  textShadow: `0 0 38px ${TONE_STYLES.amber.glow}`,
                }}
              >
                $83
              </span>
              <span
                style={{
                  paddingBottom: 14,
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 40,
                  fontWeight: 600,
                  color: TOKENS.colors.textSecondary,
                }}
              >
                / share
              </span>
            </div>
          </Reveal>

          {/* Valuation ribbon */}
          <Reveal frame={frame} fps={fps} at={shareCue + 6} style={{ left: 32, top: 356 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
              <Chip tone="amber" style={{ fontSize: 22, padding: "11px 20px" }}>
                ~$93.5B raised
              </Chip>
              <Chip tone="amber" style={{ fontSize: 22, padding: "11px 20px" }}>
                ~$1.5T valuation
              </Chip>
            </div>
            <div
              style={{
                marginTop: 16,
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 18px",
                borderRadius: 12,
                background:
                  "linear-gradient(90deg, rgba(245,158,11,0.28), rgba(245,158,11,0.08))",
                border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                opacity: Math.min(1, shareP * 1.2),
              }}
            >
              <svg width={26} height={22} viewBox="0 0 26 22">
                <path d="M2 18 L5 6 L10 12 L13 3 L16 12 L21 6 L24 18 Z" fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={2.2} strokeLinejoin="round" />
                <line x1={2} y1={20} x2={24} y2={20} stroke={TOKENS.colors.accentWarm} strokeWidth={2.2} />
              </svg>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  color: TOKENS.colors.accentWarm,
                }}
              >
                LARGEST IPO EVER
              </span>
            </div>
          </Reveal>

          {/* Private placement row */}
          <Reveal frame={frame} fps={fps} at={placementCue} style={{ left: 32, top: 548 }} distance={16}>
            <div
              style={{
                width: 784,
                boxSizing: "border-box",
                padding: "18px 22px",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surfaceMuted,
                border: `1px solid ${TOKENS.colors.border}`,
                opacity: Math.min(1, placeP * 1.2),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                {["Nvidia", "Google", "Microsoft", "+4 more"].map((name) => (
                  <span
                    key={name}
                    style={{
                      padding: "8px 16px",
                      borderRadius: 12,
                      backgroundColor: TOKENS.colors.surfaceElevated,
                      border: `1px solid ${TOKENS.colors.border}`,
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 18,
                      fontWeight: 700,
                      color: TOKENS.colors.textPrimary,
                    }}
                  >
                    {name}
                  </span>
                ))}
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontSize: 18, color: TOKENS.colors.textSecondary }}>
                  Bought in a concurrent private placement
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 24,
                    fontWeight: 800,
                    color: TOKENS.colors.accentWarm,
                  }}
                >
                  $26B
                </span>
              </div>
            </div>
          </Reveal>
        </Panel>
      </div>

      {/* RIGHT — Nvidia tower */}
      <div
        style={{
          position: "absolute",
          left: 920,
          top: 148,
          width: 800,
          height: 690,
          opacity: springAt(frame, fps, touchedCue, { damping: 17, stiffness: 140 }),
          transform: `translateX(${interpolate(touchedP, [0, 1], [36, 0])}px)`,
        }}
      >
        <Panel tone="cyan" style={{ width: "100%", height: "100%", padding: "28px 32px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.accent,
              }}
            >
              NVIDIA · VALUATION ROUND TRIP
            </span>
            <Chip tone="rose">LEADERSHIP SCANDAL</Chip>
          </div>

          <div style={{ position: "relative", marginTop: 18, height: 540 }}>
            {/* baseline */}
            <div
              style={{
                position: "absolute",
                left: 20,
                top: baseY,
                width: 740,
                height: 2,
                backgroundColor: "rgba(255,255,255,0.22)",
              }}
            />
            {/* tower */}
            <div
              style={{
                position: "absolute",
                left: 232,
                top: baseY - towerH * towerP,
                width: 168,
                height: towerH * towerP,
                borderRadius: "18px 18px 0 0",
                background:
                  "linear-gradient(180deg, rgba(56,189,248,0.85), rgba(56,189,248,0.16))",
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 32px ${TOKENS.colors.accentGlow}`,
                boxSizing: "border-box",
                padding: "18px 18px",
                overflow: "hidden",
              }}
            >
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, fontWeight: 700, color: "#E0F7FF" }}>
                NVDA
              </div>
              <div style={{ marginTop: 8, fontFamily: TOKENS.fonts.mono, fontSize: 36, fontWeight: 800, color: "#FFFFFF" }}>
                $5.8T
              </div>
              <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 700, color: "rgba(224,247,255,0.85)" }}>
                Oct peak
              </div>
              {towerP > 0.6 ? (
                <div style={{ marginTop: 18, display: "flex", flexDirection: "column", gap: 7 }}>
                  {[0.9, 0.75, 0.85, 0.6, 0.8, 0.7].map((w, i) => (
                    <div
                      key={i}
                      style={{
                        height: 4,
                        width: `${w * 100}%`,
                        borderRadius: 999,
                        backgroundColor: "rgba(224,247,255,0.35)",
                      }}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            {/* crest marker */}
            <div
              style={{
                position: "absolute",
                left: 232 - 20,
                top: baseY - towerH * towerP - 10,
                width: 208,
                display: "flex",
                justifyContent: "center",
                opacity: Math.min(1, towerP * 1.2),
              }}
            >
              <Chip tone="cyan" style={{ fontSize: 17 }}>
                $5.8T · OCT PEAK
              </Chip>
            </div>

            {/* scandal drop line */}
            <svg width={740} height={540} viewBox="0 0 740 540" style={{ position: "absolute", left: 20, top: 0, pointerEvents: "none" }}>
              <path
                d="M160 84 L 640 336"
                fill="none"
                stroke={TOKENS.colors.accentRose}
                strokeWidth={6}
                strokeLinecap="round"
                pathLength={1}
                strokeDasharray={1}
                strokeDashoffset={1 - dropP}
                style={{ filter: `drop-shadow(0 0 14px ${TONE_STYLES.rose.glow})` }}
              />
              <circle
                cx={640}
                cy={336}
                r={10}
                fill={TOKENS.colors.accentRose}
                opacity={dropP > 0.92 ? 1 : 0}
              />
            </svg>

            <Reveal frame={frame} fps={fps} at={halfCue} style={{ left: 404, top: 404 }}>
              <div
                style={{
                  padding: "12px 20px",
                  borderRadius: 16,
                  backgroundColor: TONE_STYLES.rose.bg,
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  boxShadow: `0 0 26px ${TONE_STYLES.rose.glow}`,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 32,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.accentRose,
                  }}
                >
                  ~half by Dec
                </div>
                <div style={{ marginTop: 3, fontSize: 17, color: TOKENS.colors.textSecondary }}>
                  valuation cut roughly in half
                </div>
              </div>
            </Reveal>

            {/* tags */}
            <Reveal frame={frame} fps={fps} at={amidCue} style={{ left: 28, top: 452 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <Chip tone="rose" style={{ fontSize: 18, padding: "10px 18px", width: "fit-content" }}>
                  leadership scandal
                </Chip>
                <Chip tone="rose" style={{ fontSize: 18, padding: "10px 18px", width: "fit-content" }}>
                  federal investigations
                </Chip>
              </div>
            </Reveal>

            <div
              style={{
                position: "absolute",
                left: 28,
                top: 26,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.08em",
                color: TOKENS.colors.textMuted,
                opacity: Math.min(1, amidP * 1.2),
              }}
            >
              DOWN ROUGHLY HALF · AMID SCANDAL &amp; INVESTIGATIONS
            </div>
          </div>
        </Panel>
      </div>
    </BeatShell>
  );
};

/** Paragraph 12 — concrete, copper & the data-center backlash (full-canvas dashboard). */
const InfrastructureBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: isLast });

  const copperCue = cueFrame(clip, "copper", 75, chapter.startFrame);
  const investmentCue = cueFrame(clip, "investment", 198, chapter.startFrame);
  const doubleCue = cueFrame(clip, "double", 397, chapter.startFrame);
  const emissionsCue = cueFrame(clip, "emissions", 539, chapter.startFrame);
  const seventyCue = cueFrame(clip, "seventy", 580, chapter.startFrame);
  const governmentsCue = cueFrame(clip, "governments", 632, chapter.startFrame);
  const fiveCue = cueFrame(clip, "five", 679, chapter.startFrame, 1);
  const moratoriumsCue = cueFrame(clip, "moratoriums", 725, chapter.startFrame);

  const silP = springAt(frame, fps, copperCue, { damping: 17, stiffness: 140 });
  const capexP = springAt(frame, fps, copperCue + 2, { damping: 16, stiffness: 150 });
  const fwdP = springAt(frame, fps, investmentCue, { damping: 16, stiffness: 150 });
  const chartP = springAt(frame, fps, doubleCue, { damping: 17, stiffness: 140 });
  const govP = springAt(frame, fps, governmentsCue, { damping: 18, stiffness: 130 });
  const fiveP = springAt(frame, fps, fiveCue, { damping: 13, stiffness: 190, mass: 0.75 });
  const morP = springAt(frame, fps, moratoriumsCue, { damping: 16, stiffness: 150 });
  const chartDrawP = progressBetween(frame, doubleCue + 4, doubleCue + 36);
  const emTitleP = springAt(frame, fps, seventyCue, { damping: 15, stiffness: 170 });

  const chartX = interpolate(govP, [0, 1], [370, 40]);

  const elecPath =
    "M 40 300 C 180 296, 300 280, 420 250 C 540 220, 640 168, 740 112 L 820 76 L 820 320 L 40 320 Z";
  const elecLine =
    "M 40 300 C 180 296, 300 280, 420 250 C 540 220, 640 168, 740 112 L 820 76";

  const usRows: Array<Array<number>> = [
    [2, 3, 4, 5, 6, 7, 8, 9],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    [2, 3, 4, 5, 6, 7, 8],
    [8, 9, 10],
  ];

  const markers = [
    { row: 1, col: 2 },
    { row: 2, col: 6 },
    { row: 3, col: 9 },
  ];

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={copperCue} volume={0.24} />
      <Sfx name="pop-in" from={investmentCue} volume={0.26} />
      <Sfx name="data-blip" from={doubleCue} volume={0.24} />
      <Sfx name="slide" from={governmentsCue} volume={0.24} />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 14,
          left: 0,
          width: "100%",
          textAlign: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: "0.18em",
          color: TOKENS.colors.textSecondary,
        }}
      >
        CONCRETE &amp; COPPER · <span style={{ color: TOKENS.colors.accentWarm }}>THE DATA-CENTER BUILD-OUT</span>
      </div>

      {/* Top band — capex card, skyline, forward bar */}
      <Reveal frame={frame} fps={fps} at={copperCue} style={{ left: 40, top: 74 }} distance={20}>
        <Panel tone="amber" glow style={{ width: 400, height: 186, padding: "22px 26px" }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.09em",
              color: TOKENS.colors.accentWarm,
            }}
          >
            2025 · DATA-CENTER INVESTMENT
          </div>
          <div
            style={{
              marginTop: 6,
              fontFamily: TOKENS.fonts.display,
              fontSize: 78,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: "-0.04em",
              color: TOKENS.colors.accentWarm,
              opacity: Math.min(1, capexP * 1.2),
            }}
          >
            $565B
          </div>
          <div style={{ marginTop: 6, fontSize: 17, color: TOKENS.colors.textSecondary }}>
            drew concrete and copper investment
          </div>
        </Panel>
      </Reveal>

      {/* Skyline */}
      <div
        style={{
          position: "absolute",
          left: 470,
          top: 56,
          width: 820,
          height: 214,
          opacity: silP,
          transform: `translateY(${interpolate(silP, [0, 1], [18, 0])}px)`,
        }}
      >
        <svg width={820} height={214} viewBox="0 0 820 214">
          {/* pylons */}
          {[54, 766].map((x) => (
            <g key={x} stroke={TOKENS.colors.accentWarm} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d={`M${x} 200 L${x} 40 M${x - 30} 70 L${x + 30} 70 M${x - 22} 104 L${x + 22} 104 M${x - 34} 70 L${x - 22} 104 L${x - 34} 142 L${x} 200 L${x + 34} 142 L${x + 22} 104 L${x + 34} 70`} />
            </g>
          ))}
          {/* power lines */}
          <path
            d="M54 82 C 240 118, 580 118, 766 82 M54 112 C 240 150, 580 150, 766 112"
            fill="none"
            stroke="rgba(245,158,11,0.4)"
            strokeWidth={2.5}
            strokeDasharray="7 8"
          />
          {/* data center silhouette */}
          {[
            { x: 150, w: 120, h: 92 },
            { x: 280, w: 150, h: 128 },
            { x: 440, w: 130, h: 104 },
            { x: 580, w: 96, h: 76 },
          ].map((b) => (
            <g key={b.x}>
              <rect
                x={b.x}
                y={200 - b.h}
                width={b.w}
                height={b.h}
                rx={6}
                fill="rgba(245,158,11,0.08)"
                stroke={TOKENS.colors.accentWarm}
                strokeWidth={3}
              />
              {Array.from({ length: Math.floor((b.h - 22) / 20) }).map((_, i) => (
                <g key={i}>
                  <line
                    x1={b.x + 14}
                    y1={200 - b.h + 18 + i * 20}
                    x2={b.x + b.w - 14}
                    y2={200 - b.h + 18 + i * 20}
                    stroke="rgba(245,158,11,0.35)"
                    strokeWidth={2}
                  />
                  <circle cx={b.x + 22} cy={200 - b.h + 28 + i * 20} r={3} fill={TOKENS.colors.accentWarm} />
                </g>
              ))}
            </g>
          ))}
          <line x1={110} y1={200} x2={710} y2={200} stroke="rgba(255,255,255,0.2)" strokeWidth={2} />
        </svg>
      </div>

      {/* Forward $4T projection */}
      <Reveal frame={frame} fps={fps} at={investmentCue} style={{ left: 1320, top: 74 }} distance={20}>
        <Panel tone="amber" style={{ width: 400, height: 186, padding: "22px 26px" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: "0.09em",
                color: TOKENS.colors.accentWarm,
              }}
            >
              BY 2030 · IEA FORECAST
            </span>
            <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, fontWeight: 700, color: TOKENS.colors.accentWarm }}>
              +$4T
            </span>
          </div>
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                height: 46,
                width: Math.max(20, 260 * Math.min(1, fwdP * 1.1)),
                borderRadius: 10,
                background:
                  "linear-gradient(90deg, rgba(245,158,11,0.85), rgba(245,158,11,0.25))",
                boxShadow: `0 0 22px ${TONE_STYLES.amber.glow}`,
              }}
            />
          </div>
          <div style={{ marginTop: 12, fontSize: 19, lineHeight: 1.35, color: TOKENS.colors.textPrimary }}>
            more expected in data-center investment
          </div>
          <div style={{ marginTop: 3, fontSize: 15, color: TOKENS.colors.textMuted }}>
            International Energy Agency
          </div>
        </Panel>
      </Reveal>

      {/* Electricity area chart (centered → slides left on "governments") */}
      {frame >= doubleCue ? (
        <div
          style={{
            position: "absolute",
            left: chartX,
            top: 282,
            width: 1020,
            height: 640,
            opacity: Math.min(1, chartP * 1.2),
            transform: `translateY(${interpolate(chartP, [0, 1], [24, 0])}px)`,
          }}
        >
          <Panel tone="amber" style={{ width: "100%", height: "100%", padding: "24px 30px", position: "relative" }}>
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
                  DATA-CENTER ELECTRICITY USE · 2020 → 2030
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 36,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  Electricity use should double
                </div>
              </div>
              {frame >= emissionsCue ? (
                <div
                  style={{
                    padding: "10px 16px",
                    borderRadius: 16,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1.5px solid ${TONE_STYLES.rose.border}`,
                    opacity: Math.min(1, emTitleP * 1.2),
                    textAlign: "right",
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", color: TOKENS.colors.accentRose }}>
                    EMISSIONS ON TRACK
                  </div>
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 34, fontWeight: 700, lineHeight: 1.1, color: TOKENS.colors.accentRose }}>
                    +70% by 2030
                  </div>
                </div>
              ) : null}
            </div>

            <div style={{ position: "relative", marginTop: 18, height: 370 }}>
              <svg width={960} height={370} viewBox="0 0 960 370">
                {/* grid */}
                {[60, 130, 200, 270, 340].map((y) => (
                  <line key={y} x1={40} y1={y} x2={820} y2={y} stroke="rgba(255,255,255,0.07)" strokeWidth={1} />
                ))}
                <line x1={40} y1={320} x2={820} y2={320} stroke="rgba(255,255,255,0.28)" strokeWidth={2} />
                <line x1={40} y1={20} x2={40} y2={320} stroke="rgba(255,255,255,0.28)" strokeWidth={2} />

                {/* area fill */}
                <path d={elecPath} fill="url(#elecGrad)" opacity={chartDrawP} />
                <defs>
                  <linearGradient id="elecGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(245,158,11,0.55)" />
                    <stop offset="100%" stopColor="rgba(245,158,11,0.04)" />
                  </linearGradient>
                </defs>
                {/* line */}
                <path
                  d={elecLine}
                  fill="none"
                  stroke={TOKENS.colors.accentWarm}
                  strokeWidth={5}
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray={1}
                  strokeDashoffset={1 - chartDrawP}
                  style={{ filter: `drop-shadow(0 0 12px ${TONE_STYLES.amber.glow})` }}
                />

                {/* AI band (~75% of growth) */}
                <rect
                  x={470}
                  y={92}
                  width={350}
                  height={168}
                  rx={14}
                  fill="rgba(56,189,248,0.1)"
                  stroke={TONE_STYLES.cyan.border}
                  strokeWidth={1.5}
                  strokeDasharray="7 7"
                  opacity={progressBetween(frame, doubleCue + 20, doubleCue + 44)}
                />
                <g opacity={progressBetween(frame, doubleCue + 24, doubleCue + 48)}>
                  <text x={490} y={126} fill={TOKENS.colors.accent} fontFamily="JetBrains Mono, monospace" fontSize={19} fontWeight={800}>
                    ~75% of growth
                  </text>
                  <text x={490} y={152} fill={TOKENS.colors.textSecondary} fontFamily="JetBrains Mono, monospace" fontSize={15} fontWeight={700}>
                    driven by AI
                  </text>
                </g>

                {/* x labels */}
                {[
                  { x: 56, label: "2020" },
                  { x: 250, label: "2023" },
                  { x: 440, label: "2026" },
                  { x: 640, label: "2028" },
                  { x: 796, label: "2030" },
                ].map((tick) => (
                  <text
                    key={tick.label}
                    x={tick.x}
                    y={350}
                    fill={TOKENS.colors.textMuted}
                    fontFamily="JetBrains Mono, monospace"
                    fontSize={15}
                    fontWeight={700}
                  >
                    {tick.label}
                  </text>
                ))}
                <g opacity={chartDrawP}>
                  <circle cx={40} cy={300} r={6} fill={TOKENS.colors.background} stroke={TOKENS.colors.accentWarm} strokeWidth={3} />
                  <circle cx={820} cy={76} r={8} fill={TOKENS.colors.accentWarm} />
                  <text x={742} y={56} fill={TOKENS.colors.accentWarm} fontFamily="JetBrains Mono, monospace" fontSize={18} fontWeight={800}>
                    2× by 2030
                  </text>
                </g>
              </svg>
            </div>

            <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 10,
                  fontSize: 18,
                  color: TOKENS.colors.textSecondary,
                  opacity: morP,
                }}
              >
                <span style={{ width: 26, height: 3, borderRadius: 999, backgroundColor: TOKENS.colors.accent }} />
                AI driving about three quarters of the growth
              </div>
              <div
                style={{
                  marginLeft: "auto",
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 15,
                  fontWeight: 700,
                  color: TOKENS.colors.accentRose,
                }}
              >
                Emissions +70% · 2030
              </div>
            </div>
          </Panel>
        </div>
      ) : null}

      {/* US local-government map + 5x counter */}
      <Reveal frame={frame} fps={fps} at={governmentsCue} style={{ left: 1088, top: 282 }} distance={28}>
        <Panel tone="neutral" style={{ width: 632, height: 640, padding: "24px 28px", position: "relative" }}>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: "0.1em",
              color: TOKENS.colors.accentWarm,
            }}
          >
            LOCAL GOVERNMENTS · UNITED STATES
          </div>
          <div style={{ marginTop: 4, fontSize: 20, color: TOKENS.colors.textSecondary }}>
            Data-center moratoriums adopted
          </div>

          {/* US dot map */}
          <div style={{ position: "relative", marginTop: 14, height: 266 }}>
            <svg width={576} height={266} viewBox="0 0 576 266">
              {usRows.map((cols, r) =>
                cols.map((c) => {
                  const cx = 22 + c * 44;
                  const cy = 26 + r * 42;
                  const isMarker = markers.some((m) => m.row === r && m.col === c);
                  const markerIndex = markers.findIndex((m) => m.row === r && m.col === c);
                  return (
                    <g key={`${r}-${c}`}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={6}
                        fill={isMarker ? "rgba(245,158,11,0.18)" : "rgba(255,255,255,0.14)"}
                      />
                      {isMarker ? (
                        <>
                          <circle
                            cx={cx}
                            cy={cy}
                            r={7 + 8 * Math.min(1, Math.max(0, fiveP - markerIndex * 0.1))}
                            fill={TOKENS.colors.accentWarm}
                          />
                          <circle
                            cx={cx}
                            cy={cy}
                            r={14}
                            fill="none"
                            stroke={TOKENS.colors.accentWarm}
                            strokeWidth={2}
                            opacity={0.4 + 0.3 * Math.sin(Math.max(0, frame - fiveCue) * 0.12 + markerIndex)}
                          />
                        </>
                      ) : null}
                    </g>
                  );
                })
              )}
            </svg>
          </div>

          {/* 5x counter */}
          <div
            style={{
              marginTop: 12,
              display: "flex",
              alignItems: "flex-end",
              gap: 18,
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 112,
                fontWeight: 700,
                lineHeight: 0.86,
                letterSpacing: "-0.05em",
                color: TOKENS.colors.accentWarm,
                opacity: Math.min(1, fiveP * 1.2),
                transform: `scale(${interpolate(fiveP, [0, 1], [0.8, 1])})`,
                transformOrigin: "left bottom",
                display: "inline-block",
              }}
            >
              ~5×
            </span>
            <span style={{ paddingBottom: 8, fontSize: 21, lineHeight: 1.3, color: TOKENS.colors.textPrimary, fontWeight: 600 }}>
              as many moratoriums
              <br />
              as all of last year
            </span>
          </div>

          {/* comparison bars */}
          <div style={{ marginTop: 22, display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              { label: "All of 2025", width: 84, value: "1×" },
              { label: "Jan–Jul 2026", width: 420, value: "~5×" },
            ].map((row, idx) => (
              <div key={row.label} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <span style={{ width: 150, fontSize: 17, color: TOKENS.colors.textSecondary }}>{row.label}</span>
                <div style={{ flex: 1, height: 24, borderRadius: 8, backgroundColor: "rgba(255,255,255,0.05)", position: "relative" }}>
                  <div
                    style={{
                      position: "absolute",
                      left: 0,
                      top: 0,
                      bottom: 0,
                      width: `${row.width / 4.4}%`,
                      borderRadius: 8,
                      background:
                        idx === 1
                          ? "linear-gradient(90deg, rgba(245,158,11,0.9), rgba(245,158,11,0.35))"
                          : "rgba(255,255,255,0.25)",
                      boxShadow: idx === 1 ? `0 0 20px ${TONE_STYLES.amber.glow}` : "none",
                      opacity: idx === 1 ? Math.min(1, fiveP * 1.2) : 0.8,
                    }}
                  />
                </div>
                <span style={{ width: 52, textAlign: "right", fontFamily: TOKENS.fonts.mono, fontSize: 18, fontWeight: 800, color: idx === 1 ? TOKENS.colors.accentWarm : TOKENS.colors.textSecondary }}>
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </Panel>
      </Reveal>
    </BeatShell>
  );
};

/** Paragraph 13 — more usage, less trust (two-panel sentiment contrast). */
const SentimentBeat: React.FC<{
  chapter: ChapterComponentProps["chapter"];
  clip: ChapterComponentProps["clips"][number];
  isLast: boolean;
}> = ({ chapter, clip, isLast }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);
  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  const angryCue = cueFrame(clip, "angry", 42, chapter.startFrame);
  const chatbotCue = cueFrame(clip, "chatbots", 214, chapter.startFrame);
  const advancingCue = cueFrame(clip, "advancing", 415, chapter.startFrame);
  const worryCue = cueFrame(clip, "worry", 532, chapter.startFrame);
  const scientistsCue = cueFrame(clip, "Scientists", 602, chapter.startFrame);
  const divideCue = cueFrame(clip, "divide", 708, chapter.startFrame);

  const ringsP = springAt(frame, fps, angryCue, { damping: 17, stiffness: 140 });
  const chatP = springAt(frame, fps, chatbotCue, { damping: 17, stiffness: 140 });
  const advP = springAt(frame, fps, advancingCue, { damping: 16, stiffness: 150 });
  const worryP = springAt(frame, fps, worryCue, { damping: 16, stiffness: 150 });
  const sciP = springAt(frame, fps, scientistsCue, { damping: 16, stiffness: 150 });
  const trustP = springAt(frame, fps, divideCue, { damping: 15, stiffness: 160 });
  const chatArcP = progressBetween(frame, chatbotCue, chatbotCue + 34);
  const advGrowP = progressBetween(frame, advancingCue, advancingCue + 34);
  const worryGrowP = progressBetween(frame, worryCue, worryCue + 32);
  const dividerP = progressBetween(frame, angryCue, angryCue + 28);

  const ringR = 148;
  const ringCx = 384;
  const ringCy = 416;

  const baseBarY = 742;

  return (
    <BeatShell visible={win.visible} opacity={win.opacity} translateY={win.translateY}>
      <Sfx name="slide" from={angryCue} volume={0.24} />
      <Sfx name="pop-in" from={chatbotCue} volume={0.26} />
      <Sfx name="data-blip" from={advancingCue} volume={0.24} />
      <Sfx name="pop-in" from={worryCue} volume={0.26} />
      <Sfx name="scale-up" from={divideCue} durationInFrames={30} volume={0.22} />

      <div style={{ position: "absolute", top: 6, left: 0, width: "100%" }}>
        <SectionTitle title="More usage, less trust" tone="cyan" style={{ marginBottom: 0 }} />
      </div>

      {/* Center divider */}
      <div
        style={{
          position: "absolute",
          left: 876,
          top: 150,
          width: 2,
          height: 594,
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.05), rgba(255,255,255,0.25), rgba(255,255,255,0.05))",
          opacity: dividerP,
        }}
      />
      {frame >= divideCue ? (
        <div
          style={{
            position: "absolute",
            left: 874,
            top: 150,
            width: 6,
            height: 594,
            borderRadius: 999,
            background:
              "linear-gradient(180deg, rgba(56,189,248,0.0), rgba(56,189,248,0.8), rgba(251,113,133,0.8), rgba(251,113,133,0.0))",
            boxShadow: `0 0 30px ${TONE_STYLES.cyan.glow}`,
            opacity: trustP,
          }}
        />
      ) : null}

      {/* LEFT — adoption ring */}
      <div style={{ position: "absolute", left: 40, top: 150, width: 780, height: 640, opacity: ringsP }}>
        <div
          style={{
            position: "absolute",
            left: ringCx - 210,
            top: ringCy - 208,
            width: 420,
            height: 420,
          }}
        >
          <svg width={420} height={420} viewBox="0 0 420 420">
            <circle cx={210} cy={210} r={ringR + 26} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={2} strokeDasharray="5 9" />
            <circle cx={210} cy={210} r={ringR} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={22} />
            {/* 24% daily inner tick ring */}
            <circle
              cx={210}
              cy={210}
              r={ringR - 30}
              fill="none"
              stroke="rgba(52,211,153,0.4)"
              strokeWidth={6}
              pathLength={1}
              strokeDasharray={`${0.24 * Math.min(1, chatP * 1.2)} 1`}
              transform="rotate(-90 210 210)"
            />
            {/* 50% arc */}
            {chatArcP > 0.01 ? (
              <circle
                cx={210}
                cy={210}
                r={ringR}
                fill="none"
                stroke={TOKENS.colors.accent}
                strokeWidth={22}
                strokeLinecap="round"
                pathLength={0.5}
                strokeDasharray={`${chatArcP} 1`}
                transform="rotate(-90 210 210)"
                style={{ filter: `drop-shadow(0 0 18px ${TOKENS.colors.accentGlow})` }}
              />
            ) : null}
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
            }}
          >
            {frame >= chatbotCue ? (
              <>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 104,
                    fontWeight: 700,
                    lineHeight: 0.9,
                    letterSpacing: "-0.05em",
                    color: TOKENS.colors.accent,
                    opacity: Math.min(1, chatP * 1.2),
                    textShadow: `0 0 30px ${TOKENS.colors.accentGlow}`,
                  }}
                >
                  ~50%
                </div>
                <div
                  style={{
                    marginTop: 10,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 16,
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.textSecondary,
                    opacity: chatP,
                  }}
                >
                  OF US ADULTS
                  <br />
                  USE CHATBOTS
                </div>
              </>
            ) : (
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.1em",
                  color: TOKENS.colors.textMuted,
                }}
              >
                USAGE
              </div>
            )}
          </div>
        </div>

        {/* Adoption notes */}
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 16,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 15px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.cyan.bg,
            border: `1px solid ${TONE_STYLES.cyan.border}`,
            opacity: ringsP,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            color: TOKENS.colors.accent,
          }}
        >
          PEW RESEARCH · MORE USAGE
        </div>
        <Reveal frame={frame} fps={fps} at={chatbotCue + 8} style={{ left: 36, top: 592 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 16px",
                borderRadius: 999,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1px solid ${TONE_STYLES.emerald.border}`,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 17,
                fontWeight: 700,
                color: TOKENS.colors.accentEmerald,
              }}
            >
              24% DAILY
            </div>
            <span style={{ fontSize: 20, color: TOKENS.colors.textSecondary }}>
              ↑ from ~33% of adults in 2024
            </span>
          </div>
        </Reveal>
        <Reveal frame={frame} fps={fps} at={scientistsCue} style={{ left: 36, top: 648 }} distance={16}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "12px 20px",
              borderRadius: 16,
              backgroundColor: TONE_STYLES.emerald.bg,
              border: `1.5px solid ${TONE_STYLES.emerald.border}`,
              boxShadow: `0 0 24px ${TONE_STYLES.emerald.glow}`,
              opacity: Math.min(1, sciP * 1.2),
            }}
          >
            <svg width={26} height={26} viewBox="0 0 26 26">
              <circle cx={13} cy={13} r={10.5} fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              <path d="M13 7.5 L13 13 L17 15.5" fill="none" stroke={TOKENS.colors.accentEmerald} strokeWidth={2.2} strokeLinecap="round" />
            </svg>
            <span style={{ fontSize: 21, fontWeight: 600, color: TOKENS.colors.textPrimary }}>
              Scientists save <strong style={{ color: TOKENS.colors.accentEmerald }}>~8 hrs/week</strong> with AI tools
            </span>
          </div>
        </Reveal>
      </div>

      {/* RIGHT — trust bars */}
      <div style={{ position: "absolute", left: 900, top: 150, width: 820, height: 640 }}>
        <div
          style={{
            position: "absolute",
            left: 20,
            top: 16,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "7px 15px",
            borderRadius: 999,
            backgroundColor: TONE_STYLES.rose.bg,
            border: `1px solid ${TONE_STYLES.rose.border}`,
            opacity: ringsP,
            fontFamily: TOKENS.fonts.mono,
            fontSize: 15,
            fontWeight: 700,
            color: TOKENS.colors.accentRose,
          }}
        >
          PEW RESEARCH · LESS TRUST
        </div>

        {/* baseline */}
        <div
          style={{
            position: "absolute",
            left: 20,
            top: baseBarY - 150,
            width: 780,
            height: 2,
            backgroundColor: "rgba(255,255,255,0.22)",
            opacity: advP,
          }}
        />

        {/* bar 1 — 72% too fast */}
        <div style={{ position: "absolute", left: 100, top: 0, width: 300, height: 700 }}>
          {frame >= advancingCue ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 26 - 430 * 0.72 * advGrowP,
                  width: 280,
                  height: 0,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: baseBarY - 150 - 430 * 0.72 * advGrowP - 62,
                  width: 220,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 58,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: TOKENS.colors.accentRose,
                  opacity: Math.min(1, advP * 1.2),
                }}
              >
                72%
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: baseBarY - 150 - 430 * 0.72 * advGrowP,
                  width: 220,
                  height: 430 * 0.72 * advGrowP,
                  borderRadius: "18px 18px 0 0",
                  background:
                    "linear-gradient(180deg, rgba(251,113,133,0.95), rgba(251,113,133,0.24))",
                  border: `1.5px solid ${TONE_STYLES.rose.border}`,
                  boxShadow: `0 0 30px ${TONE_STYLES.rose.glow}`,
                }}
              />
              {/* 63% Feb ghost marker */}
              <div
                style={{
                  position: "absolute",
                  left: 8,
                  top: baseBarY - 150 - 430 * 0.63,
                  width: 264,
                  borderTop: `2px dashed rgba(255,255,255,0.45)`,
                  opacity: progressBetween(frame, advancingCue + 18, advancingCue + 34),
                }}
              />
              <div
                style={{
                  position: "absolute",
                  left: 6,
                  top: baseBarY - 150 - 430 * 0.63 - 28,
                  padding: "3px 10px",
                  borderRadius: 999,
                  backgroundColor: "rgba(19,27,46,0.9)",
                  border: `1px solid ${TOKENS.colors.border}`,
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 14,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  opacity: progressBetween(frame, advancingCue + 18, advancingCue + 34),
                }}
              >
                63% · Feb
              </div>
            </>
          ) : null}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: baseBarY - 150 + 40,
              width: 300,
              textAlign: "center",
              fontSize: 21,
              lineHeight: 1.3,
              fontWeight: 600,
              color: TOKENS.colors.textPrimary,
              opacity: advP,
            }}
          >
            say AI is advancing
            <br />
            too quickly
          </div>
        </div>

        {/* bar 2 — 62% want more regulation */}
        <div style={{ position: "absolute", left: 470, top: 0, width: 300, height: 700 }}>
          {frame >= worryCue ? (
            <>
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: baseBarY - 150 - 430 * 0.62 * worryGrowP - 62,
                  width: 220,
                  textAlign: "center",
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 58,
                  fontWeight: 700,
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                  color: TOKENS.colors.accentEmerald,
                  opacity: Math.min(1, worryP * 1.2),
                }}
              >
                62%
              </div>
              <div
                style={{
                  position: "absolute",
                  left: 30,
                  top: baseBarY - 150 - 430 * 0.62 * worryGrowP,
                  width: 220,
                  height: 430 * 0.62 * worryGrowP,
                  borderRadius: "18px 18px 0 0",
                  background:
                    "linear-gradient(180deg, rgba(52,211,153,0.24), rgba(52,211,153,0.06))",
                  border: `2px solid ${TONE_STYLES.emerald.border}`,
                  boxShadow: `0 0 26px ${TONE_STYLES.emerald.glow}`,
                }}
              />
            </>
          ) : null}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: baseBarY - 150 + 40,
              width: 300,
              textAlign: "center",
              fontSize: 21,
              lineHeight: 1.3,
              fontWeight: 600,
              color: TOKENS.colors.textPrimary,
              opacity: worryP,
            }}
          >
            worry government won&apos;t
            <br />
            regulate enough
          </div>
        </div>
      </div>

      {/* Bottom handwritten conclusion */}
      {frame >= divideCue ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 872,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 24,
            opacity: trustP,
            transform: `translateY(${interpolate(trustP, [0, 1], [16, 0])}px)`,
          }}
        >
          <span
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 52,
              fontWeight: 700,
              color: TOKENS.colors.accent,
            }}
          >
            usage ↑
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 34,
              fontWeight: 800,
              color: TOKENS.colors.textMuted,
            }}
          >
            ·
          </span>
          <span
            style={{
              fontFamily: TOKENS.fonts.handwritten,
              fontSize: 52,
              fontWeight: 700,
              color: TOKENS.colors.accentRose,
            }}
          >
            trust ↓
          </span>
        </div>
      ) : null}
    </BeatShell>
  );
};

export const MoneyAndBacklashChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="amber">
      <MoneyBeat chapter={chapter} clip={clips[0]} isLast={false} />
      <InfrastructureBeat chapter={chapter} clip={clips[1]} isLast={false} />
      <SentimentBeat chapter={chapter} clip={clips[2]} isLast />
    </Stage>
  );
};
