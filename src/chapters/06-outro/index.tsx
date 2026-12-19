import React from "react";
import { RefreshCw } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import { clipRange, cueFrame, fadeIn, progressBetween, sceneWindow, springAt } from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import { BeatCanvas, HandNote, MonoLabel, OverlaySvg, appear, pop } from "../kit";
import type { ChapterComponentProps } from "../index";

const clamp01 = (value: number) => Math.max(0, Math.min(1, value));

const RECAP_CHIPS: {
  num: string;
  label: string;
  sub: string;
  tone: SemanticTone;
}[] = [
  { num: "01", label: "Prompt trick", sub: "examples or one magic line", tone: "cyan" },
  { num: "02", label: "Vote", sub: "sample many, then vote", tone: "amber" },
  { num: "03", label: "RL training", sub: "learned long scratchpads", tone: "emerald" },
  { num: "04", label: "Fine print", sub: "read the fine print", tone: "rose" },
];

const CHIP_W = 350;
const CHIP_H = 150;
const CHIP_TOP = 436;
const CHIP_LEFTS = [72, 494, 916, 1338];
const LINE_Y = CHIP_TOP + CHIP_H / 2;
const LINE_X1 = 72;
const LINE_X2 = 1688;
const LINE_LEN = LINE_X2 - LINE_X1;
const GAP_ARROWS = [458, 880, 1302];

/**
 * Chapter 06 — Outro.
 * P12: spacious four-step arc recap (chips + per-step reveal + handwritten caveat).
 * P13: reusable Spokio Studio OutroScene (like / subscribe / comment / sign-off).
 */
export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const recapClip = clips[0];
  const ctaClip = clips[1];

  const beatRecap = clipRange(recapClip, chapter.startFrame, 0, 903);
  const beatCta = clipRange(
    ctaClip,
    chapter.startFrame,
    beatRecap.end,
    Math.max(1, chapter.durationInFrames - beatRecap.end)
  );
  const outroEnter = Math.max(0, beatCta.start - 6);

  const windowRecap = sceneWindow(frame, 0, outroEnter, {
    fadeInFrames: 0,
    keepAtEnd: false,
  });

  // ---- P12 cues ----
  const arcCue = cueFrame(recapClip, "arc", 46, chapter.startFrame);
  const trickCue = cueFrame(recapClip, "trick", 148, chapter.startFrame);
  const jumpedCue = cueFrame(recapClip, "jumped", 311, chapter.startFrame);
  const votingCue = cueFrame(recapClip, "voting", 382, chapter.startFrame);
  const habitCue = cueFrame(recapClip, "habit", 513, chapter.startFrame);
  const testimonyCue = cueFrame(recapClip, "testimony", 773, chapter.startFrame);

  const arcP = progressBetween(frame, arcCue, arcCue + 44);
  const packetOpacity = (idx: number) => {
    const p = progressBetween(frame, arcCue + idx * 8, arcCue + 34 + idx * 8);
    return Math.sin(Math.PI * p);
  };
  const packetX = (idx: number) => {
    const p = progressBetween(frame, arcCue + idx * 8, arcCue + 34 + idx * 8);
    return interpolate(p, [0, 1], [LINE_X1, LINE_X2]);
  };

  // Per-chip active/lift progress
  const trickP = clamp01(
    springAt(frame, fps, trickCue, { damping: 18, stiffness: 140, mass: 0.85 })
  );
  const votingP = clamp01(
    springAt(frame, fps, votingCue, { damping: 18, stiffness: 140, mass: 0.85 })
  );
  const habitP = clamp01(
    springAt(frame, fps, habitCue, { damping: 18, stiffness: 140, mass: 0.85 })
  );
  const testimonyP = clamp01(
    springAt(frame, fps, testimonyCue, { damping: 18, stiffness: 140, mass: 0.85 })
  );
  const activePs = [trickP, votingP, habitP, testimonyP];

  // Chip 1 prompt glyph
  const promptAppear = appear(frame, fps, trickCue, { y: 14 });
  const jumpedAppear = appear(frame, fps, jumpedCue, { y: 6 });
  const promptGlow = fadeIn(frame, jumpedCue, 10);

  // Chip 2 vote tally glyph
  const tallyPop = pop(frame, fps, votingCue, 0.82);
  const barP = clamp01(
    springAt(frame, fps, votingCue + 4, { damping: 14, stiffness: 170, mass: 0.8 })
  );

  // Chip 3 orbiting loop ring icon
  const orbitVisible = fadeIn(frame, habitCue, 10);
  const orbitSpin = Math.max(0, frame - habitCue) * 4.2;
  const orbitAngle = -Math.PI / 2 + Math.max(0, frame - habitCue) * 0.075;
  const orbitCenterX = CHIP_LEFTS[2] + CHIP_W / 2;
  const orbitCenterY = LINE_Y;
  const orbitRx = 195;
  const orbitRy = 96;
  const orbitX = orbitCenterX + Math.cos(orbitAngle) * orbitRx;
  const orbitY = orbitCenterY + Math.sin(orbitAngle) * orbitRy;

  // Chip 4 split written/real glyph
  const splitPop = pop(frame, fps, testimonyCue, 0.82);

  // Handwritten caveat line
  const caveatAppear = appear(frame, fps, testimonyCue + 4, { y: 16 });
  const underlineP = progressBetween(frame, testimonyCue + 6, testimonyCue + 34);

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      {/* P12 SFX */}
      <Sfx name="slide" from={arcCue} durationInFrames={30} volume={0.22} />
      <Sfx name="pop-in" from={votingCue} volume={0.24} />
      <Sfx name="magnetic-snap" from={habitCue} volume={0.26} />
      <Sfx name="marker-draw" from={testimonyCue} durationInFrames={28} volume={0.26} />

      {/* ================= P12: The whole arc in one breath ================= */}
      <SceneBeat window={windowRecap}>
        <BeatCanvas>
          {/* Spacious single-line title (alive at frame 0) */}
          <div style={{ position: "absolute", left: 0, right: 0, top: 188, textAlign: "center" }}>
            <div
              style={{
                fontFamily: TOKENS.fonts.display,
                fontSize: 64,
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                color: TOKENS.colors.textPrimary,
              }}
            >
              The whole arc, in one breath
            </div>
            <div
              style={{
                margin: "14px auto 0",
                width: 132,
                height: 4,
                borderRadius: 999,
                background: `linear-gradient(90deg, ${TOKENS.colors.accent}, ${TOKENS.colors.accentWarm}, ${TOKENS.colors.accentEmerald}, ${TOKENS.colors.accentRose})`,
                opacity: 0.9,
              }}
            />
          </div>

          {/* Connector line drawn across all four chips (on "arc") + traveling packets */}
          <OverlaySvg>
            <line
              x1={LINE_X1}
              y1={LINE_Y}
              x2={LINE_X2}
              y2={LINE_Y}
              stroke="rgba(255, 255, 255, 0.26)"
              strokeWidth={4}
              strokeLinecap="round"
              strokeDasharray={LINE_LEN}
              strokeDashoffset={LINE_LEN * (1 - arcP)}
            />
            {GAP_ARROWS.map((x, idx) => {
              const arrowOpacity = clamp01(
                (arcP * LINE_LEN - (x - LINE_X1)) / 26
              );
              return (
                <polygon
                  key={`arc-arrow-${x}`}
                  points={`${x - 7},${LINE_Y - 9} ${x + 9},${LINE_Y} ${x - 7},${LINE_Y + 9}`}
                  fill="rgba(255, 255, 255, 0.62)"
                  opacity={arrowOpacity}
                />
              );
            })}
            {[TOKENS.colors.accent, TOKENS.colors.accentWarm, TOKENS.colors.accentEmerald].map(
              (color, idx) => (
                <circle
                  key={`arc-packet-${idx}`}
                  cx={packetX(idx)}
                  cy={LINE_Y}
                  r={7}
                  fill={color}
                  opacity={packetOpacity(idx)}
                  style={{ filter: `drop-shadow(0 0 8px ${color})` }}
                />
              )
            )}
          </OverlaySvg>

          {/* Four connected chapter chips (alive at frame 0) */}
          {RECAP_CHIPS.map((chip, idx) => {
            const t = TONE_STYLES[chip.tone];
            const activeP = activePs[idx];
            const lift = interpolate(activeP, [0, 1], [0, -14]);
            const scale = interpolate(activeP, [0, 1], [1, 1.025]);
            return (
              <div
                key={chip.num}
                style={{
                  position: "absolute",
                  left: CHIP_LEFTS[idx],
                  top: CHIP_TOP,
                  width: CHIP_W,
                  height: CHIP_H,
                  transform: `translateY(${lift}px) scale(${scale})`,
                  transformOrigin: "center center",
                  zIndex: 2,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    boxSizing: "border-box",
                    borderRadius: 24,
                    backgroundColor: TOKENS.colors.surface,
                    backgroundImage: `linear-gradient(155deg, ${t.bg}, rgba(28, 40, 66, 0.98) 64%)`,
                    border: `2px solid ${t.border}`,
                    boxShadow: `0 0 ${38 * activeP}px ${t.glow}, 0 16px 32px rgba(0, 0, 0, 0.32)`,
                    padding: "20px 22px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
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
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "4px 13px",
                        borderRadius: 999,
                        backgroundColor: t.bg,
                        border: `1.5px solid ${t.border}`,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 16,
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        color: t.main,
                      }}
                    >
                      {chip.num}
                    </span>
                    <span
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        backgroundColor: t.main,
                        opacity: 0.35 + 0.65 * activeP,
                        boxShadow: `0 0 ${16 * activeP}px ${t.main}`,
                      }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: TOKENS.fonts.display,
                        fontSize: 32,
                        fontWeight: 700,
                        lineHeight: 1.1,
                        color: TOKENS.colors.textPrimary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {chip.label}
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 600,
                        color: TOKENS.colors.textSecondary,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {chip.sub}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Chip 1 glyph: magic sentence prompt + accuracy jump (on "trick" / "jumped") */}
          <div
            style={{
              position: "absolute",
              left: CHIP_LEFTS[0],
              top: 288,
              width: CHIP_W,
              height: 92,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3,
              ...promptAppear,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 92,
                boxSizing: "border-box",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 ${22 * promptGlow}px ${TOKENS.colors.accentGlow}, 0 10px 24px rgba(0, 0, 0, 0.24)`,
                padding: "10px 14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 6,
              }}
            >
              <div
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 16,
                  fontWeight: 700,
                  color: TOKENS.colors.accent,
                  textAlign: "center",
                  whiteSpace: "nowrap",
                }}
              >
                “Let's think step by step”
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 8,
                  ...jumpedAppear,
                }}
              >
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 600,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  steps written
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 13,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                  }}
                >
                  → accuracy ↑
                </span>
              </div>
            </div>
          </div>

          {/* Chip 2 glyph: tiny 3-bar vote tally (on "voting") */}
          <div
            style={{
              position: "absolute",
              left: CHIP_LEFTS[1] + (CHIP_W - 190) / 2,
              top: 288,
              width: 190,
              height: 92,
              display: "flex",
              justifyContent: "center",
              zIndex: 3,
              ...tallyPop,
            }}
          >
            <div
              style={{
                width: 190,
                height: 92,
                boxSizing: "border-box",
                borderRadius: 18,
                backgroundColor: TOKENS.colors.surface,
                border: `1.5px solid ${TONE_STYLES.amber.border}`,
                boxShadow: "0 10px 24px rgba(0, 0, 0, 0.24)",
                padding: "9px 14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  height: 46,
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "center",
                  gap: 12,
                }}
              >
                {[0.46, 0.7, 0.96].map((h, idx) => (
                  <div
                    key={`vote-bar-${idx}`}
                    style={{
                      width: 26,
                      height: 46 * h * barP,
                      borderRadius: "6px 6px 2px 2px",
                      backgroundColor:
                        idx === 2 ? TOKENS.colors.accentEmerald : "rgba(52, 211, 153, 0.55)",
                      boxShadow: idx === 2 ? "0 0 14px rgba(52, 211, 153, 0.38)" : "none",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <MonoLabel tone="amber" size={11}>
                  Vote
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 12,
                    fontWeight: 800,
                    color: TOKENS.colors.accentEmerald,
                    whiteSpace: "nowrap",
                  }}
                >
                  42 · 4 votes
                </span>
              </div>
            </div>
          </div>

          {/* Chip 3 orbit: dashed loop ring + spinning loop icon travelling around chip 3 (on "habit") */}
          <div
            style={{
              position: "absolute",
              left: orbitCenterX - orbitRx,
              top: orbitCenterY - orbitRy,
              width: orbitRx * 2,
              height: orbitRy * 2,
              borderRadius: "50%",
              border: "2px dashed rgba(52, 211, 153, 0.55)",
              opacity: orbitVisible,
              pointerEvents: "none",
              zIndex: 1,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: orbitX - 34,
              top: orbitY - 34,
              width: 68,
              height: 68,
              borderRadius: "50%",
              backgroundColor: TOKENS.colors.surface,
              border: "2px solid rgba(52, 211, 153, 0.8)",
              boxShadow: "0 0 24px rgba(52, 211, 153, 0.36), 0 8px 18px rgba(0, 0, 0, 0.28)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              opacity: orbitVisible,
              zIndex: 4,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `rotate(${orbitSpin}deg)`,
              }}
            >
              <RefreshCw size={32} strokeWidth={2.8} color={TOKENS.colors.accentEmerald} />
            </div>
          </div>

          {/* Chip 4 glyph: split written/real (on "testimony") */}
          <div
            style={{
              position: "absolute",
              left: CHIP_LEFTS[3] + (CHIP_W - 280) / 2,
              top: 288,
              width: 280,
              height: 92,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3,
              ...splitPop,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div
                style={{
                  width: 112,
                  height: 72,
                  boxSizing: "border-box",
                  borderRadius: "16px 6px 6px 16px",
                  backgroundColor: "rgba(56, 189, 248, 0.12)",
                  border: "1.5px solid rgba(56, 189, 248, 0.55)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <MonoLabel tone="cyan" size={11}>
                  written
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 25,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  clean
                </span>
              </div>
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 27,
                  fontWeight: 800,
                  color: TOKENS.colors.accentRose,
                }}
              >
                ≠
              </span>
              <div
                style={{
                  width: 112,
                  height: 72,
                  boxSizing: "border-box",
                  borderRadius: "6px 16px 16px 6px",
                  backgroundColor: "rgba(251, 113, 133, 0.14)",
                  border: "1.5px solid rgba(251, 113, 133, 0.6)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                }}
              >
                <MonoLabel tone="rose" size={11}>
                  real
                </MonoLabel>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 25,
                    fontWeight: 700,
                    lineHeight: 1.05,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  why?
                </span>
              </div>
            </div>
          </div>

          {/* Handwritten caveat under the chain (on "testimony") */}
          <div
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              top: 652,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              zIndex: 3,
              ...caveatAppear,
            }}
          >
            <HandNote tone="amber" size={58} style={{ textAlign: "center" }}>
              Caveat: a computation aid, not a sworn testimony.
            </HandNote>
            <div
              style={{
                marginTop: 4,
                width: 780,
                height: 4,
                borderRadius: 999,
                background:
                  "linear-gradient(90deg, transparent, rgba(245, 158, 11, 0.72), transparent)",
                transform: `scaleX(${underlineP})`,
                transformOrigin: "center center",
              }}
            />
          </div>
        </BeatCanvas>
      </SceneBeat>

      {/* ================= P13: Spokio Studio CTA outro ================= */}
      <OutroScene
        clip={ctaClip}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={outroEnter}
      />
    </Stage>
  );
};
