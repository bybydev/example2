import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

const popStyle = (
  frame: number,
  fps: number,
  start: number,
  dy = 18,
  scaleFrom = 0.95
): React.CSSProperties => {
  const p = springAt(frame, fps, start, { damping: 15, stiffness: 170, mass: 0.8 });
  return {
    opacity: Math.min(1, Math.max(0, p)),
    transform: `translateY(${interpolate(p, [0, 1], [dy, 0])}px) scale(${interpolate(
      p,
      [0, 1],
      [scaleFrom, 1]
    )})`,
  };
};

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const ShieldGlyph: React.FC = () => (
  <svg width={54} height={62} viewBox="0 0 54 62" style={{ flexShrink: 0 }}>
    <path
      d="M27 4 L48 12 V31 C48 45 39 54 27 59 C15 54 6 45 6 31 V12 Z"
      fill="rgba(56, 189, 248, 0.16)"
      stroke={TOKENS.colors.accent}
      strokeWidth={2.6}
      strokeLinejoin="round"
    />
    <path
      d="M18 31 L24.5 37.5 L36 25"
      fill="none"
      stroke={TOKENS.colors.accent}
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const OfflineGlyph: React.FC = () => (
  <svg width={58} height={54} viewBox="0 0 58 54" style={{ flexShrink: 0 }}>
    <path
      d="M8 22 C20 11 38 11 50 22"
      fill="none"
      stroke={TOKENS.colors.accentEmerald}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <path
      d="M16 31 C24 24 34 24 42 31"
      fill="none"
      stroke={TOKENS.colors.accentEmerald}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <circle cx={29} cy={41} r={4} fill={TOKENS.colors.accentEmerald} />
    <line x1={10} y1={8} x2={48} y2={48} stroke={TOKENS.colors.accentRose} strokeWidth={3.4} strokeLinecap="round" />
  </svg>
);

const MeterZeroGlyph: React.FC = () => {
  const needleAngle = -62;
  return (
    <svg width={92} height={62} viewBox="0 0 92 62" style={{ flexShrink: 0 }}>
      <path
        d="M8 52 A38 38 0 0 1 84 52"
        fill="none"
        stroke="rgba(255, 255, 255, 0.16)"
        strokeWidth={8}
        strokeLinecap="round"
      />
      <path
        d="M8 52 A38 38 0 0 1 30 20"
        fill="none"
        stroke={TOKENS.colors.accentWarm}
        strokeWidth={8}
        strokeLinecap="round"
      />
      <g transform={`rotate(${needleAngle} 46 52)`}>
        <line x1={46} y1={52} x2={46} y2={20} stroke={TOKENS.colors.textPrimary} strokeWidth={3} strokeLinecap="round" />
      </g>
      <circle cx={46} cy={52} r={5} fill={TOKENS.colors.accentWarm} />
      <line x1={12} y1={10} x2={80} y2={58} stroke={TOKENS.colors.accentRose} strokeWidth={3.4} strokeLinecap="round" />
    </svg>
  );
};

const LockGlyph: React.FC = () => (
  <svg width={34} height={38} viewBox="0 0 34 38">
    <path
      d="M9 17 V12 C9 6.5 13 3 17 3 C21 3 25 6.5 25 12 V17"
      fill="none"
      stroke={TOKENS.colors.accent}
      strokeWidth={3}
      strokeLinecap="round"
    />
    <rect x={5} y={16} width={24} height={18} rx={5} fill={TOKENS.colors.accent} />
    <circle cx={17} cy={24} r={2.6} fill={TOKENS.colors.background} />
  </svg>
);

const ChipGlyph: React.FC<{ color: string }> = ({ color }) => (
  <svg width={64} height={64} viewBox="0 0 64 64" style={{ flexShrink: 0 }}>
    <rect x={14} y={14} width={36} height={36} rx={8} fill="rgba(56, 189, 248, 0.14)" stroke={color} strokeWidth={2.6} />
    <rect x={24} y={24} width={16} height={16} rx={3} fill={color} opacity={0.85} />
    {[22, 32, 42].map((pos) => (
      <React.Fragment key={pos}>
        <line x1={pos} y1={5} x2={pos} y2={14} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={pos} y1={50} x2={pos} y2={59} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={5} y1={pos} x2={14} y2={pos} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
        <line x1={50} y1={pos} x2={59} y2={pos} stroke={color} strokeWidth={2.4} strokeLinecap="round" />
      </React.Fragment>
    ))}
  </svg>
);

const SlabGlyph: React.FC = () => (
  <div
    style={{
      width: 78,
      height: 78,
      borderRadius: 16,
      border: `2px solid ${TONE_STYLES.amber.border}`,
      backgroundColor: TONE_STYLES.amber.bg,
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 5,
      padding: 12,
      boxSizing: "border-box",
      flexShrink: 0,
    }}
  >
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
      <span
        key={i}
        style={{
          borderRadius: 3,
          backgroundColor: TOKENS.colors.accentWarm,
          opacity: i % 2 === 0 ? 0.95 : 0.55,
        }}
      />
    ))}
  </div>
);

const BoundMachineZone: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <div
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      width: 1080,
      height: 860,
      boxSizing: "border-box",
      borderRadius: 34,
      border: `2px solid ${TONE_STYLES.cyan.border}`,
      backgroundColor: "rgba(56, 189, 248, 0.035)",
      boxShadow: `inset 0 0 80px ${TONE_STYLES.cyan.glow}`,
    }}
  >
    <div
      style={{
        position: "absolute",
        left: 32,
        top: 26,
        display: "flex",
        alignItems: "center",
        gap: 14,
      }}
    >
      <span
        style={{
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: TOKENS.colors.accent,
          boxShadow: `0 0 14px ${TOKENS.colors.accent}`,
        }}
      />
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 22,
          fontWeight: 800,
          letterSpacing: "0.1em",
          color: TOKENS.colors.accent,
        }}
      >
        YOUR MACHINE
      </span>
      <span style={{ fontSize: 17, color: TOKENS.colors.textMuted }}>
        weights + inference
      </span>
    </div>
    {children}
  </div>
);

const CloudOutline: React.FC<{ caveatP: number; cutP?: number }> = ({ caveatP, cutP = 0 }) => {
  const path =
    "M 118 244 C 54 244 22 198 28 152 C 34 106 82 84 126 96 C 144 38 224 16 274 56 C 314 26 384 44 398 100 C 462 106 486 164 456 210 C 440 236 412 244 380 244 Z";
  return (
    <svg
      width={500}
      height={320}
      viewBox="0 0 500 320"
      style={{ position: "absolute", left: 1220, top: 96, overflow: "visible" }}
    >
      <path d={path} fill="rgba(56, 189, 248, 0.05)" stroke={TONE_STYLES.cyan.border} strokeWidth={3} />
      <path
        d={path}
        fill="rgba(251, 113, 133, 0.09)"
        stroke={TOKENS.colors.accentRose}
        strokeWidth={3.5}
        opacity={caveatP}
      />
      {cutP > 0 ? (
        <g opacity={cutP}>
          <line x1={32} y1={134} x2={72} y2={174} stroke={TOKENS.colors.accentRose} strokeWidth={5} strokeLinecap="round" />
          <line x1={72} y1={134} x2={32} y2={174} stroke={TOKENS.colors.accentRose} strokeWidth={5} strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};

export const WhyLocalChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p3 = clips[0];
  const p4 = clips[1];
  const b1 = clipRange(p3, chapter.startFrame, 0, 513);
  const b2 = clipRange(p4, chapter.startFrame, 513, 636);

  const cWeights = cueFrame(p3, "weights", 120, chapter.startFrame);
  const cPrivate = cueFrame(p3, "private", 366, chapter.startFrame);
  const cOffline = cueFrame(p3, "offline", 412, chapter.startFrame);
  // Explicit nth=0 keeps the cue on the exact token "no"@445 (not prefix "Nothing"@218).
  const cNo = cueFrame(p3, "no", 445, chapter.startFrame, 0);

  const cCompressed = cueFrame(p4, "compressed", 155, chapter.startFrame);
  const cInspect = cueFrame(p4, "inspect", 352, chapter.startFrame);
  const cCaveat = cueFrame(p4, "caveat", 482, chapter.startFrame);

  const win1 = sceneWindow(frame, b1.start, b1.end, { fadeInFrames: 10, fadeOutFrames: 1 });
  const win2 = sceneWindow(frame, b2.start, b2.end, { fadeInFrames: 0, keepAtEnd: true });

  const weightSnap = clamp01(springAt(frame, fps, cWeights, { damping: 11, stiffness: 190, mass: 0.7 }));
  const weightRing = weightSnap;
  const offlineP = clamp01(springAt(frame, fps, cOffline, { damping: 16, stiffness: 190, mass: 0.75 }));
  const stripSpring = springAt(frame, fps, cCompressed, { damping: 16, stiffness: 130, mass: 0.9 });
  const stripP = clamp01(stripSpring);
  const caveatP = clamp01(springAt(frame, fps, cCaveat, { damping: 15, stiffness: 160, mass: 0.8 }));
  const chipPulse = 0.5 + 0.5 * Math.sin(frame / 18);

  return (
    <Stage chapterIndex="02" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="magnetic-snap" from={cWeights} volume={0.28} />
      <Sfx name="power-up" from={cPrivate} durationInFrames={26} volume={0.22} />
      <Sfx name="toggle-off" from={cOffline} volume={0.26} />
      <Sfx name="tick-digital" from={cNo} volume={0.26} />
      <Sfx name="data-blip" from={cCompressed} volume={0.26} />
      <Sfx name="click-subtle" from={cInspect} volume={0.26} />
      <Sfx name="glitch-short" from={cCaveat} durationInFrames={18} volume={0.22} />

      {/* ---------------- Paragraph 3: What local means + benefits ---------------- */}
      <SceneBeat window={win1}>
        <div style={{ position: "relative", width: 1760, height: 900 }}>
          <BoundMachineZone>
            {/* Weight slab */}
            <div
              style={{
                position: "absolute",
                left: 70,
                top: 132,
                width: 430,
                height: 176,
                transform: `scale(${1 + 0.03 * Math.sin(weightSnap * Math.PI)}) translateY(${interpolate(
                  weightSnap,
                  [0, 1],
                  [-10, 0]
                )}px)`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: -16,
                  borderRadius: 30,
                  border: `2px dashed ${TOKENS.colors.accent}`,
                  opacity: weightRing * 0.85,
                  boxShadow: `0 0 34px ${TONE_STYLES.cyan.glow}`,
                }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  boxSizing: "border-box",
                  borderRadius: 24,
                  backgroundColor: TOKENS.colors.surface,
                  border: `2px solid ${TONE_STYLES.amber.border}`,
                  boxShadow: `0 0 34px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                  padding: "0 28px",
                  display: "flex",
                  alignItems: "center",
                  gap: 24,
                }}
              >
                <SlabGlyph />
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 40,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      lineHeight: 1.05,
                    }}
                  >
                    GGUF
                  </span>
                  <span style={{ fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    model weights
                  </span>
                  <span style={{ fontSize: 17, color: TOKENS.colors.textSecondary }}>
                    open file format
                  </span>
                </div>
              </div>
              {frame >= cWeights ? (
                <div
                  style={{
                    position: "absolute",
                    top: -22,
                    right: -20,
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 14px 6px 10px",
                    borderRadius: 999,
                    backgroundColor: TOKENS.colors.surfaceElevated,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    ...popStyle(frame, fps, cWeights, 10, 0.8),
                  }}
                >
                  <LockGlyph />
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 17,
                      fontWeight: 800,
                      color: TOKENS.colors.accent,
                    }}
                  >
                    stays local
                  </span>
                </div>
              ) : null}
            </div>

            {/* Chip tile */}
            <div
              style={{
                position: "absolute",
                left: 140,
                top: 386,
                width: 290,
                height: 142,
                boxSizing: "border-box",
                borderRadius: 22,
                backgroundColor: "rgba(23, 33, 56, 0.85)",
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                boxShadow: `0 0 ${22 + chipPulse * 18}px rgba(56, 189, 248, ${0.1 + chipPulse * 0.12})`,
                display: "flex",
                alignItems: "center",
                gap: 18,
                padding: "0 24px",
              }}
            >
              <ChipGlyph color={TOKENS.colors.accent} />
              <div>
                <div style={{ fontSize: 25, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  your chip
                </div>
                <div style={{ fontSize: 17, color: TOKENS.colors.textSecondary, marginTop: 2 }}>
                  inference runs here
                </div>
              </div>
            </div>

            {/* Benefits column */}
            {frame >= cPrivate ? (
              <div
                style={{
                  position: "absolute",
                  left: 575,
                  top: 132,
                  width: 455,
                  height: 136,
                  boxSizing: "border-box",
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                  padding: "0 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  ...popStyle(frame, fps, cPrivate, 18, 0.94),
                }}
              >
                <ShieldGlyph />
                <div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    Private
                  </div>
                  <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                    documents stay on your machine
                  </div>
                </div>
              </div>
            ) : null}

            {frame >= cOffline ? (
              <div
                style={{
                  position: "absolute",
                  left: 575,
                  top: 290,
                  width: 455,
                  height: 136,
                  boxSizing: "border-box",
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                  padding: "0 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  ...popStyle(frame, fps, cOffline, 18, 0.94),
                }}
              >
                <OfflineGlyph />
                <div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    Offline
                  </div>
                  <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                    keeps working with no network
                  </div>
                </div>
              </div>
            ) : null}

            {frame >= cNo ? (
              <div
                style={{
                  position: "absolute",
                  left: 575,
                  top: 448,
                  width: 455,
                  height: 146,
                  boxSizing: "border-box",
                  borderRadius: 22,
                  backgroundColor: TOKENS.colors.surface,
                  border: `1.5px solid ${TONE_STYLES.amber.border}`,
                  padding: "0 24px",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  ...popStyle(frame, fps, cNo, 18, 0.94),
                }}
              >
                <MeterZeroGlyph />
                <div>
                  <div style={{ fontSize: 26, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    No per-token meter
                  </div>
                  <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                    run it as much as you like
                  </div>
                </div>
              </div>
            ) : null}

            {/* Zone boundary caption */}
            <div
              style={{
                position: "absolute",
                left: 70,
                right: 70,
                top: 690,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <span style={{ flex: 1, borderTop: `1.5px dashed rgba(56, 189, 248, 0.28)` }} />
              <span
                style={{
                  fontFamily: TOKENS.fonts.mono,
                  fontSize: 18,
                  fontWeight: 700,
                  color: TOKENS.colors.textSecondary,
                  letterSpacing: "0.03em",
                }}
              >
                nothing leaves unless you send it
              </span>
              <span style={{ flex: 1, borderTop: `1.5px dashed rgba(56, 189, 248, 0.28)` }} />
            </div>
          </BoundMachineZone>

          {/* Network line to cloud */}
          <div
            style={{
              position: "absolute",
              left: 1080,
              top: 250,
              width: 190,
              height: 0,
              borderTop: `2.5px dashed ${offlineP > 0.4 ? TONE_STYLES.rose.border : TONE_STYLES.cyan.border}`,
              opacity: 1 - offlineP * 0.35,
            }}
          />
          <CloudOutline caveatP={0} cutP={offlineP} />
          <div
            style={{
              position: "absolute",
              left: 1220,
              top: 96,
              width: 500,
              height: 320,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              paddingTop: 16,
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: TOKENS.colors.accent,
              }}
            >
              CLOUD API
            </span>
            <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
              someone else&apos;s GPU
            </span>
          </div>

          {frame >= cOffline ? (
            <div
              style={{
                position: "absolute",
                left: 1110,
                top: 178,
                ...popStyle(frame, fps, cOffline, 12, 0.85),
              }}
            >
              <Pill tone="rose" size="sm">
                offline ✓
              </Pill>
            </div>
          ) : null}
        </div>
      </SceneBeat>

      {/* ---------------- Paragraph 4: GGUF, runners & hybrid caveat ---------------- */}
      <SceneBeat window={win2}>
        <div style={{ position: "relative", width: 1760, height: 900 }}>
          <BoundMachineZone>
            {/* Expanding GGUF slab -> compression strip */}
            <div
              style={{
                position: "absolute",
                left: 70,
                top: 118,
                width: interpolate(stripSpring, [0, 1], [420, 930]),
                height: 172,
                boxSizing: "border-box",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.amber.border}`,
                boxShadow: `0 0 32px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                overflow: "hidden",
              }}
            >
              {/* Base slab content */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  width: 420,
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 22,
                  padding: "0 26px",
                  boxSizing: "border-box",
                }}
              >
                <SlabGlyph />
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 38,
                      fontWeight: 800,
                      color: TOKENS.colors.accentWarm,
                      lineHeight: 1.05,
                    }}
                  >
                    GGUF
                  </span>
                  <span style={{ fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    compressed weights
                  </span>
                </div>
              </div>

              {/* Compression strip detail (revealed as slab expands) */}
              <div
                style={{
                  position: "absolute",
                  left: 440,
                  top: 0,
                  width: 470,
                  height: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 18,
                  opacity: stripP,
                  transform: `translateX(${interpolate(stripP, [0, 1], [-18, 0])}px)`,
                }}
              >
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", gap: 4 }}>
                    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                      <span
                        key={i}
                        style={{
                          width: 14,
                          height: 28,
                          borderRadius: 4,
                          backgroundColor: TONE_STYLES.amber.bg,
                          border: `1.5px solid ${TOKENS.colors.accentWarm}`,
                        }}
                      />
                    ))}
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.textSecondary }}>
                    16-bit cells
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 26,
                    fontWeight: 800,
                    color: TOKENS.colors.textMuted,
                  }}
                >
                  →
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    {[0, 1, 2, 3].map((b) => (
                      <div
                        key={b}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 3,
                          padding: "4px 5px",
                          borderRadius: 6,
                          border: `1.5px solid ${TOKENS.colors.accentEmerald}`,
                          backgroundColor: TONE_STYLES.emerald.bg,
                        }}
                      >
                        {[0, 1, 2, 3].map((c) => (
                          <span
                            key={c}
                            style={{
                              width: 7,
                              height: 18,
                              borderRadius: 2,
                              backgroundColor: TOKENS.colors.accentEmerald,
                              opacity: c % 2 === 0 ? 0.95 : 0.6,
                            }}
                          />
                        ))}
                        <span
                          style={{
                            width: 5,
                            height: 5,
                            borderRadius: "50%",
                            backgroundColor: TOKENS.colors.accentWarm,
                            marginLeft: 2,
                          }}
                        />
                      </div>
                    ))}
                  </div>
                  <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 15, color: TOKENS.colors.accentEmerald }}>
                    4-bit blocks + scale factors
                  </span>
                </div>
              </div>
            </div>

            {/* Chip tile */}
            <div
              style={{
                position: "absolute",
                left: 70,
                top: 356,
                width: 230,
                height: 142,
                boxSizing: "border-box",
                borderRadius: 22,
                backgroundColor: "rgba(23, 33, 56, 0.85)",
                border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "0 20px",
              }}
            >
              <ChipGlyph color={TOKENS.colors.accent} />
              <div>
                <div style={{ fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                  your chip
                </div>
                <div style={{ fontSize: 15, color: TOKENS.colors.textSecondary, marginTop: 2 }}>
                  runs inference
                </div>
              </div>
            </div>

            {/* Inspect chips */}
            {frame >= cInspect ? (
              <>
                <div
                  style={{
                    position: "absolute",
                    left: 330,
                    top: 356,
                    width: 300,
                    height: 142,
                    boxSizing: "border-box",
                    borderRadius: 22,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                    padding: "0 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    ...popStyle(frame, fps, cInspect, 18, 0.94),
                  }}
                >
                  <svg width={54} height={54} viewBox="0 0 54 54" style={{ flexShrink: 0 }}>
                    {[14, 27, 40].map((y, idx) => (
                      <g key={y}>
                        <line x1={4} y1={y} x2={50} y2={y} stroke={TOKENS.colors.accent} strokeWidth={3} strokeLinecap="round" opacity={0.55} />
                        <circle cx={idx === 1 ? 36 : 18} cy={y} r={5.5} fill={TOKENS.colors.accent} />
                      </g>
                    ))}
                  </svg>
                  <div>
                    <div style={{ fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      inspect settings
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                      context · threads · quant
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    position: "absolute",
                    left: 660,
                    top: 356,
                    width: 330,
                    height: 142,
                    boxSizing: "border-box",
                    borderRadius: 22,
                    backgroundColor: TOKENS.colors.surface,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    padding: "0 22px",
                    display: "flex",
                    alignItems: "center",
                    gap: 18,
                    ...popStyle(frame, fps, cInspect, 18, 0.94),
                  }}
                >
                  <svg width={58} height={54} viewBox="0 0 58 54" style={{ flexShrink: 0 }}>
                    <path d="M10 18 H42 M34 8 L44 18 L34 28" fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M48 36 H16 M24 26 L14 36 L24 46" fill="none" stroke={TOKENS.colors.accentWarm} strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <div>
                    <div style={{ fontSize: 23, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                      swap models
                    </div>
                    <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary, marginTop: 3 }}>
                      open weights · no lock-in
                    </div>
                  </div>
                </div>
              </>
            ) : null}

            {/* Runner rail + stack */}
            <div
              style={{
                position: "absolute",
                left: 70,
                right: 70,
                top: 630,
                borderTop: `1.5px dashed rgba(255, 255, 255, 0.16)`,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 70,
                top: 610,
                fontFamily: TOKENS.fonts.mono,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.1em",
                color: TOKENS.colors.textMuted,
              }}
            >
              RUNNERS
            </div>

            {frame >= cCompressed ? (
              <div
                style={{
                  position: "absolute",
                  left: 70,
                  top: 660,
                  width: 940,
                  height: 178,
                  ...popStyle(frame, fps, cCompressed, 20, 0.97),
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  <div
                    style={{
                      width: 250,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontSize: 22, fontWeight: 700, color: TOKENS.colors.textPrimary }}>Ollama</span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>local server</span>
                  </div>
                  <div
                    style={{
                      width: 260,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.cyan.bg,
                      border: `1.5px solid ${TONE_STYLES.cyan.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontSize: 22, fontWeight: 700, color: TOKENS.colors.textPrimary }}>LM Studio</span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>desktop chat</span>
                  </div>
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 22,
                      fontWeight: 800,
                      color: TOKENS.colors.textMuted,
                      marginLeft: 6,
                      opacity: 0.8,
                    }}
                  >
                    wrap ↓
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 14, paddingLeft: 36 }}>
                  <div
                    style={{
                      width: 300,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                      llama.cpp
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>GGUF engine</span>
                  </div>
                  <div
                    style={{
                      width: 230,
                      height: 58,
                      borderRadius: 16,
                      backgroundColor: TONE_STYLES.amber.bg,
                      border: `1.5px solid ${TONE_STYLES.amber.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: 10,
                    }}
                  >
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 21, fontWeight: 800, color: TOKENS.colors.accentWarm }}>
                      MLX
                    </span>
                    <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>Apple silicon</span>
                  </div>
                </div>
              </div>
            ) : null}
          </BoundMachineZone>

          {/* Network line + cloud */}
          <div
            style={{
              position: "absolute",
              left: 1080,
              top: 250,
              width: 190,
              height: 0,
              borderTop: `2.5px dashed ${caveatP > 0.4 ? TONE_STYLES.rose.border : TONE_STYLES.cyan.border}`,
            }}
          />
          <CloudOutline caveatP={caveatP} />
          <div
            style={{
              position: "absolute",
              left: 1220,
              top: 96,
              width: 500,
              height: 320,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              paddingTop: 16,
              boxSizing: "border-box",
            }}
          >
            <span
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 25,
                fontWeight: 800,
                letterSpacing: "0.08em",
                color: caveatP > 0.5 ? TOKENS.colors.accentRose : TOKENS.colors.accent,
              }}
            >
              CLOUD API
            </span>
            <span style={{ fontSize: 19, color: TOKENS.colors.textSecondary }}>
              someone else&apos;s GPU
            </span>
          </div>

          {/* Hybrid caveat panel */}
          {frame >= cCaveat ? (
            <div
              style={{
                position: "absolute",
                left: 1230,
                top: 458,
                width: 500,
                boxSizing: "border-box",
                borderRadius: 24,
                backgroundColor: TOKENS.colors.surface,
                border: `2px solid ${TONE_STYLES.amber.border}`,
                boxShadow: `0 0 34px ${TONE_STYLES.amber.glow}, 0 16px 34px rgba(0, 0, 0, 0.3)`,
                padding: "22px 26px",
                ...popStyle(frame, fps, cCaveat, 18, 0.95),
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <Pill tone="rose" size="sm">
                  HYBRID APPS
                </Pill>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 16, color: TOKENS.colors.textMuted }}>
                  one prompt · two places
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 18 }}>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: TOKENS.colors.accent,
                    backgroundColor: TONE_STYLES.cyan.bg,
                    border: `1px solid ${TONE_STYLES.cyan.border}`,
                    padding: "8px 16px",
                    borderRadius: 12,
                  }}
                >
                  LOCAL
                </span>
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 26, color: TOKENS.colors.textMuted }}>
                  ↔
                </span>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 20,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    backgroundColor: TONE_STYLES.rose.bg,
                    border: `1px solid ${TONE_STYLES.rose.border}`,
                    padding: "8px 16px",
                    borderRadius: 12,
                  }}
                >
                  CLOUD
                </span>
              </div>
              <div
                style={{
                  marginTop: 14,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 38,
                  fontWeight: 700,
                  color: TOKENS.colors.accentWarm,
                  transform: "rotate(-2deg)",
                  transformOrigin: "left center",
                }}
              >
                check which model answers
              </div>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
