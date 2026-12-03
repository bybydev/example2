import React from "react";
import { FileText, Lock, ShieldAlert, ShieldCheck, TriangleAlert, Users } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { BrandChip } from "../../ui/logos";
import {
  clipRange,
  cueFrame,
  fadeIn,
  progressBetween,
  pulse,
  sceneWindow,
  slideUpStyle,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const HookChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip1 = clips[0];
  const beat = clipRange(clip1, chapter.startFrame, 0, chapter.durationInFrames);

  const rumorsCue = cueFrame(clip1, "rumors", Math.round(beat.duration * 0.08), chapter.startFrame);
  const anthropicCue = cueFrame(clip1, "Anthropic", Math.round(beat.duration * 0.25), chapter.startFrame);
  const rivalsCue = cueFrame(clip1, "rivals", Math.round(beat.duration * 0.42), chapter.startFrame);
  const twistCue = cueFrame(clip1, "twist", Math.round(beat.duration * 0.54), chapter.startFrame);
  const immediatelyCue = cueFrame(clip1, "immediately", Math.round(beat.duration * 0.80), chapter.startFrame);

  const win = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });
  const isTwist = frame >= twistCue;
  const isCalm = frame >= immediatelyCue;

  const rumorPulse = pulse(frame, rumorsCue, 42);
  const strikeProgress = progressBetween(frame, twistCue, twistCue + 16);
  const calmShift = progressBetween(frame, twistCue, twistCue + 24);
  const lockSpring = springAt(frame, fps, twistCue + 4, { damping: 15, stiffness: 150 });
  const noteOpacity = fadeIn(frame, immediatelyCue, 14);

  const timelineItems = [
    {
      cue: rumorsCue,
      icon: TriangleAlert,
      tag: "WEEKEND RUMOR",
      label: '"Frontier AI cracked RSA-2048?"',
      tone: "rose" as const,
      struck: true,
    },
    {
      cue: anthropicCue,
      icon: FileText,
      tag: "NOV 30 · ANTHROPIC",
      label: "4 Dense Lattice Math Papers",
      tone: "cyan" as const,
      struck: false,
    },
    {
      cue: Math.round((anthropicCue + rivalsCue) / 2),
      icon: ShieldAlert,
      tag: "DEC 1 · NSA ADVISORY",
      label: "Urgent Push Toward Post-Quantum",
      tone: "amber" as const,
      struck: false,
    },
    {
      cue: rivalsCue,
      icon: Users,
      tag: "DEC 2 · 8 TECH RIVALS",
      label: "Rare Joint Warning Letter",
      tone: "emerald" as const,
      struck: false,
    },
  ];

  // Mini isometric lattice points for the right-hand emblem
  const latticeNodes: Array<{ x: number; y: number }> = [];
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 5; col++) {
      const x = 90 + col * 72 + (row % 2 === 1 ? 26 : 0);
      const y = 76 + row * 58;
      latticeNodes.push({ x, y });
    }
  }

  return (
    <Stage
      chapterIndex="01"
      chapterTitle="Hook"
      tone={isTwist ? "cyan" : "rose"}
    >
      <Sfx name="glitch-short" from={rumorsCue} volume={0.26} />
      <Sfx name="pop-in" from={anthropicCue} volume={0.30} />
      <Sfx name="pop-in" from={rivalsCue} volume={0.30} />
      <Sfx name="tape-stop" from={twistCue} durationInFrames={22} volume={0.22} />
      <Sfx name="chime-positive" from={immediatelyCue} durationInFrames={42} volume={0.26} />

      <SceneBeat window={win}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.95fr 1.05fr",
            gap: 64,
            alignItems: "center",
            height: "100%",
          }}
        >
          {/* Left: Vertical Breaking Timeline Rail (open canvas, minimal framing) */}
          <div style={{ position: "relative", paddingLeft: 28 }}>
            {/* Continuous vertical rail */}
            <div
              style={{
                position: "absolute",
                left: 52,
                top: 44,
                bottom: 44,
                width: 3,
                borderRadius: 99,
                background: `linear-gradient(180deg, ${TOKENS.colors.accentRose} 0%, ${TOKENS.colors.accent} 40%, ${TOKENS.colors.accentWarm} 72%, ${TOKENS.colors.accentEmerald} 100%)`,
                opacity: 0.45,
              }}
            />

            <div style={{ display: "flex", flexDirection: "column", gap: 34 }}>
              {timelineItems.map((item, idx) => {
                const active = frame >= item.cue;
                const t = TONE_STYLES[item.tone];
                const Icon = item.icon;
                const itemSpring = springAt(frame, fps, item.cue, { damping: 16, stiffness: 160 });
                const scale = active ? interpolate(itemSpring, [0, 1], [0.95, 1]) : 0.96;

                return (
                  <div
                    key={item.tag}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 24,
                      transform: `scale(${scale})`,
                      transformOrigin: "left center",
                    }}
                  >
                    {/* Node dot */}
                    <div
                      style={{
                        position: "relative",
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: active ? t.bg : TOKENS.colors.surfaceMuted,
                        border: `2px solid ${active ? t.main : TOKENS.colors.border}`,
                        boxShadow: active ? `0 0 28px ${t.glow}` : "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                        opacity: active ? 1 : 0.35,
                      }}
                    >
                      {idx === 0 && active && !isTwist ? (
                        <div
                          style={{
                            position: "absolute",
                            inset: -8,
                            borderRadius: 20,
                            border: `2px solid ${TOKENS.colors.accentRose}`,
                            opacity: 1 - rumorPulse,
                            transform: `scale(${1 + rumorPulse * 0.3})`,
                          }}
                        />
                      ) : null}
                      <Icon
                        size={24}
                        color={active ? t.main : TOKENS.colors.textMuted}
                        strokeWidth={2.2}
                      />
                    </div>

                    {/* Open text block (no heavy card boxes) */}
                    <div
                      style={{
                        opacity: active ? (item.struck && isTwist ? 0.48 : 1) : 0.28,
                      }}
                    >
                      <div
                        style={{
                          fontFamily: TOKENS.fonts.mono,
                          fontSize: 15,
                          fontWeight: 800,
                          letterSpacing: "0.09em",
                          color: active ? t.main : TOKENS.colors.textMuted,
                          marginBottom: 4,
                        }}
                      >
                        {item.tag}
                      </div>
                      <div
                        style={{
                          position: "relative",
                          display: "inline-block",
                          fontFamily: TOKENS.fonts.display,
                          fontSize: 30,
                          fontWeight: 700,
                          color: TOKENS.colors.textPrimary,
                          lineHeight: 1.2,
                        }}
                      >
                        {item.label}
                        {item.struck && strikeProgress > 0 ? (
                          <div
                            style={{
                              position: "absolute",
                              left: -4,
                              top: "52%",
                              height: 4,
                              width: `${strikeProgress * 102}%`,
                              borderRadius: 99,
                              backgroundColor: TOKENS.colors.accentRose,
                              boxShadow: `0 0 12px ${TOKENS.colors.accentRoseGlow}`,
                            }}
                          />
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Bespoke Open-Canvas Lattice Lock Emblem & Twist Reveal */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
            }}
          >
            <div style={{ position: "relative", width: 520, height: 390 }}>
              <svg
                width={520}
                height={390}
                viewBox="0 0 520 390"
                style={{ overflow: "visible" }}
              >
                {/* Connecting lattice grid lines */}
                {latticeNodes.map((n, i) => {
                  const col = i % 5;
                  const row = Math.floor(i / 5);
                  const right = col < 4 ? latticeNodes[i + 1] : null;
                  const down = row < 4 ? latticeNodes[i + 5] : null;
                  const strokeColor = isTwist
                    ? TOKENS.colors.accent
                    : TOKENS.colors.accentRose;
                  return (
                    <g key={i} opacity={0.22 + calmShift * 0.25}>
                      {right ? (
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={right.x}
                          y2={right.y}
                          stroke={strokeColor}
                          strokeWidth={1.5}
                        />
                      ) : null}
                      {down ? (
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={down.x}
                          y2={down.y}
                          stroke={strokeColor}
                          strokeWidth={1.5}
                        />
                      ) : null}
                    </g>
                  );
                })}

                {/* Lattice vertices */}
                {latticeNodes.map((n, i) => (
                  <circle
                    key={`dot-${i}`}
                    cx={n.x}
                    cy={n.y}
                    r={isTwist ? 4.2 : 3.2}
                    fill={isTwist ? TOKENS.colors.accent : TOKENS.colors.accentRose}
                    opacity={0.45 + calmShift * 0.4}
                  />
                ))}

                {/* Ambient halo behind lock */}
                <circle
                  cx={260}
                  cy={195}
                  r={118}
                  fill={isTwist ? "rgba(56, 189, 248, 0.14)" : "rgba(251, 113, 133, 0.14)"}
                  stroke={isTwist ? TOKENS.colors.accent : TOKENS.colors.accentRose}
                  strokeWidth={2}
                  strokeDasharray={isTwist ? "none" : "10 8"}
                  opacity={0.85}
                />
              </svg>

              {/* Center Shield/Lock Icon */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  transform: `scale(${isTwist ? interpolate(lockSpring, [0, 1], [0.88, 1]) : 1})`,
                }}
              >
                {isTwist ? (
                  <ShieldCheck
                    size={92}
                    color={TOKENS.colors.accentEmerald}
                    strokeWidth={1.9}
                  />
                ) : (
                  <Lock
                    size={88}
                    color={TOKENS.colors.accentRose}
                    strokeWidth={1.9}
                  />
                )}
                <div style={{ marginTop: 14 }}>
                  <Pill tone={isTwist ? "emerald" : "rose"} size="md">
                    {isTwist ? "WEB ENCRYPTION STILL SAFE" : "ENCRYPTION PANIC?"}
                  </Pill>
                </div>
              </div>
            </div>

            {/* Hero title lockup below emblem */}
            <div style={{ textAlign: "center", ...slideUpStyle(frame, fps, beat.start + 6, 18) }}>
              <div
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 56,
                  fontWeight: 700,
                  lineHeight: 1.06,
                  letterSpacing: "-0.025em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                Post-Quantum Encryption
              </div>
              <div
                style={{
                  marginTop: 12,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                }}
              >
                <BrandChip name="anthropic" size={20} tone="cyan" />
                <BrandChip name="openai" size={20} tone="neutral" />
                <BrandChip name="cloudflare" size={20} tone="amber" />
              </div>
              <div
                style={{
                  marginTop: 18,
                  fontFamily: TOKENS.fonts.handwritten,
                  fontSize: 40,
                  fontWeight: 700,
                  color: isCalm ? TOKENS.colors.accentWarm : TOKENS.colors.textSecondary,
                  opacity: 0.25 + noteOpacity * 0.75,
                }}
              >
                Not broken today — so why did everyone panic?
              </div>
            </div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
