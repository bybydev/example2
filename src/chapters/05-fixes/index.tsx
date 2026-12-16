import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BookOpen, CheckCircle2, Eye, ShieldCheck, Sigma } from "lucide-react";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import type { SemanticTone } from "../../theme/tokens";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import { SvgPathDraw } from "../../ui/diagrams";
import type { ChapterComponentProps } from "../index";

const LAYER_HEIGHT = 150;
const LAYER_GAP = 14;
const LAYER_STEP = LAYER_HEIGHT + LAYER_GAP;

const MiniChip: React.FC<{ label: string; tone: SemanticTone; reveal?: number }> = ({
  label,
  tone,
  reveal = 1,
}) => {
  const t = TONE_STYLES[tone];
  const p = Math.max(0, Math.min(1, reveal));
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        height: 48,
        padding: "0 16px",
        borderRadius: 10,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [8, 0])}px)`,
      }}
    >
      <CheckCircle2 size={17} color={t.main} strokeWidth={2.6} />
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 14,
          fontWeight: 700,
          color: t.main,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    </div>
  );
};

const ScoreCard: React.FC<{
  label: string;
  value: string;
  tone: SemanticTone;
  reveal: number;
}> = ({ label, value, tone, reveal }) => {
  const t = TONE_STYLES[tone];
  const p = Math.max(0, Math.min(1, reveal));
  return (
    <div
      style={{
        width: 256,
        height: 66,
        padding: "0 16px",
        borderRadius: 12,
        backgroundColor: t.bg,
        border: `1.5px solid ${t.border}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        opacity: p,
        transform: `translateY(${interpolate(p, [0, 1], [8, 0])}px)`,
      }}
    >
      <span style={{ fontSize: 17, color: TOKENS.colors.textPrimary }}>{label}</span>
      <span
        style={{
          fontFamily: TOKENS.fonts.mono,
          fontSize: 28,
          fontWeight: 900,
          color: t.main,
        }}
      >
        {value}
      </span>
    </div>
  );
};

const Layer: React.FC<{
  top: number;
  index: string;
  title: string;
  subtitle: string;
  tone: SemanticTone;
  icon: React.ReactNode;
  reveal: number;
  emphasis?: number;
  children?: React.ReactNode;
}> = ({ top, index, title, subtitle, tone, icon, reveal, emphasis = 0, children }) => {
  const t = TONE_STYLES[tone];
  const clamped = Math.max(0, Math.min(1, reveal));
  return (
    <div
      style={{
        position: "absolute",
        left: 330,
        top,
        width: 1100,
        height: LAYER_HEIGHT,
        display: "flex",
        alignItems: "center",
        gap: 20,
        padding: "0 24px",
        borderRadius: 18,
        backgroundColor: TOKENS.colors.surface,
        border: `1.5px solid ${t.border}`,
        boxShadow: `0 0 ${26 + emphasis * 22}px ${t.glow}, 0 18px 40px rgba(0, 0, 0, 0.34)`,
        opacity: clamped,
        transform: `translateY(${interpolate(clamped, [0, 1], [18, 0])}px)`,
      }}
    >
      <div
        style={{
          width: 74,
          flexShrink: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 8,
        }}
      >
        <span
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 13,
            fontWeight: 800,
            letterSpacing: "0.1em",
            color: t.main,
          }}
        >
          {index}
        </span>
        {icon}
      </div>
      <div style={{ width: 1, height: 86, backgroundColor: TOKENS.colors.border }} />
      <div style={{ width: 286, flexShrink: 0 }}>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 29,
            fontWeight: 700,
            letterSpacing: "-0.01em",
            lineHeight: 1.1,
            color: TOKENS.colors.textPrimary,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 7,
            fontSize: 15,
            lineHeight: 1.3,
            color: TOKENS.colors.textSecondary,
          }}
        >
          {subtitle}
        </div>
      </div>
      <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 12 }}>{children}</div>
    </div>
  );
};

export const FixesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const clip = clips[0];
  const beat = clipRange(clip, chapter.startFrame, 0, chapter.durationInFrames);

  const groundingCue = cueFrame(clip, "grounding", 67, chapter.startFrame);
  const abstainCue = cueFrame(clip, "abstain", 283, chapter.startFrame);
  const entropyCue = cueFrame(clip, "entropy", 509, chapter.startFrame);
  const clustersCue = cueFrame(clip, "clusters", 556, chapter.startFrame);
  const verifyCue = cueFrame(clip, "verify", 845, chapter.startFrame);
  const citationCue = cueFrame(clip, "citation", 928, chapter.startFrame, 0);
  const sourceCue = cueFrame(clip, "source", 959, chapter.startFrame, 1);
  const codeCue = cueFrame(clip, "code", 979, chapter.startFrame);
  const visibleCue = cueFrame(clip, "visible", 1073, chapter.startFrame);
  const differenceCue = cueFrame(clip, "difference", 1100, chapter.startFrame);
  const liabilityCue = cueFrame(clip, "liability", 1143, chapter.startFrame);

  const window = sceneWindow(frame, beat.start, beat.end, {
    fadeInFrames: 0,
    keepAtEnd: true,
  });

  const groundP = springAt(frame, fps, groundingCue, { damping: 16, stiffness: 160 });
  const stackP = springAt(frame, fps, abstainCue, { damping: 20, stiffness: 90 });
  const layer2P = springAt(frame, fps, abstainCue + 12, { damping: 17, stiffness: 150 });
  const layer3P = springAt(frame, fps, entropyCue, { damping: 17, stiffness: 140 });
  const clusterP = springAt(frame, fps, clustersCue, { damping: 16, stiffness: 160 });
  const layer4P = springAt(frame, fps, verifyCue, { damping: 14, stiffness: 180 });
  const citationP = springAt(frame, fps, citationCue, { damping: 15, stiffness: 190 });
  const sourceP = springAt(frame, fps, sourceCue, { damping: 15, stiffness: 190 });
  const codeP = springAt(frame, fps, codeCue, { damping: 15, stiffness: 190 });
  const beaconP = springAt(frame, fps, visibleCue, { damping: 14, stiffness: 170 });
  const shieldP = springAt(frame, fps, visibleCue + 4, { damping: 17, stiffness: 120 });
  const bannerP = springAt(frame, fps, differenceCue, { damping: 17, stiffness: 120 });
  const liabilityP = springAt(frame, fps, liabilityCue, { damping: 15, stiffness: 170 });
  const titleFade = 1 - progressBetween(frame, verifyCue - 10, verifyCue + 4);

  const baseTop = interpolate(stackP, [0, 1], [500, 650]);
  const layer1Top = baseTop;
  const layer2Top = baseTop - LAYER_STEP;
  const layer3Top = baseTop - LAYER_STEP * 2;
  const layer4Top = baseTop - LAYER_STEP * 3;

  const ring = pulse(frame, visibleCue, 46);
  const ring2 = pulse(frame, visibleCue + 23, 46);
  const l1Pulse = pulse(frame, groundingCue + 18, 120) * Math.max(0, 1 - layer2P);
  const l2Pulse = pulse(frame, abstainCue + 24, 120) * Math.max(0, 1 - layer3P);
  const l3Pulse = pulse(frame, clustersCue + 8, 120) * Math.max(0, 1 - layer4P);
  const l4Pulse = pulse(frame, citationCue, 120);
  const warnPulse = pulse(frame, clustersCue + 8, 60);

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={groundingCue} volume={0.22} />
      <Sfx name="success-ding" from={abstainCue} durationInFrames={30} volume={0.2} />
      <Sfx name="data-blip" from={entropyCue} volume={0.22} />
      <Sfx name="magnetic-snap" from={clustersCue} volume={0.22} />
      <Sfx name="tick-digital" from={verifyCue} volume={0.24} />
      <Sfx name="click-subtle" from={citationCue} volume={0.16} />
      <Sfx name="click-subtle" from={sourceCue} volume={0.14} />
      <Sfx name="click-subtle" from={codeCue} volume={0.14} />
      <Sfx name="ping-radar" from={visibleCue} durationInFrames={34} volume={0.16} />
      <Sfx name="chime-positive" from={visibleCue + 4} volume={0.2} />
      <Sfx name="success-ding" from={liabilityCue} durationInFrames={24} volume={0.14} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: "100%", height: "100%" }}>
          {/* Opening question */}
          <div
            style={{
              position: "absolute",
              top: 70,
              left: 0,
              width: 1720,
              textAlign: "center",
              opacity: titleFade,
              transform: `translateY(${(1 - titleFade) * -16}px)`,
            }}
          >
            <div
              style={{
                fontFamily: TOKENS.fonts.mono,
                fontSize: 15,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: TOKENS.colors.accentEmerald,
              }}
            >
              THE DEFENSE STACK
            </div>
            <div
              style={{
                marginTop: 12,
                fontFamily: TOKENS.fonts.display,
                fontSize: 50,
                fontWeight: 700,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
                color: TOKENS.colors.textPrimary,
              }}
            >
              So what actually helps?
            </div>
          </div>

          {/* Layer 01 — grounding */}
          <Layer
            top={layer1Top}
            index="01"
            title="GROUNDING"
            subtitle="answer only from the source you supplied"
            tone="cyan"
            icon={<BookOpen size={32} color={TOKENS.colors.accent} strokeWidth={2} />}
            reveal={1}
            emphasis={l1Pulse}
          >
            <MiniChip label="answer only from the source" tone="cyan" reveal={groundP} />
            <MiniChip label="citations you can check" tone="cyan" reveal={groundP - 0.1} />
          </Layer>

          {/* Layer 02 — abstention */}
          <Layer
            top={layer2Top}
            index="02"
            title="ABSTAIN"
            subtitle="make honest uncertainty score better"
            tone="emerald"
            icon={<ShieldCheck size={32} color={TOKENS.colors.accentEmerald} strokeWidth={2} />}
            reveal={layer2P}
            emphasis={l2Pulse}
          >
            <ScoreCard label="I don't know" value="+1" tone="emerald" reveal={layer2P} />
            <ScoreCard label="Confident guess" value="0" tone="rose" reveal={layer2P - 0.1} />
          </Layer>

          {/* Layer 03 — semantic entropy */}
          <Layer
            top={layer3Top}
            index="03"
            title="MEASURE UNCERTAINTY"
            subtitle="semantic entropy · sample and cluster by meaning"
            tone="amber"
            icon={<Sigma size={32} color={TOKENS.colors.accentWarm} strokeWidth={2} />}
            reveal={layer3P}
            emphasis={l3Pulse}
          >
            <div style={{ position: "relative", width: 620, height: 92 }}>
              {/* Five sampled answers */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  opacity: Math.max(0, 1 - clusterP),
                }}
              >
                {["Sydney", "Sydney", "Canberra", "Sydney", "Canberra"].map((answer, i) => {
                  const local = progressBetween(frame, entropyCue + 2 + i * 4, entropyCue + 20 + i * 4);
                  return (
                    <div
                      key={`${answer}-${i}`}
                      style={{
                        width: 104,
                        height: 52,
                        borderRadius: 10,
                        backgroundColor: TONE_STYLES.amber.bg,
                        border: `1px solid ${TONE_STYLES.amber.border}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: TOKENS.fonts.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: TOKENS.colors.accentWarm,
                        opacity: local,
                        transform: `translateY(${interpolate(local, [0, 1], [10, 0])}px)`,
                      }}
                    >
                      {answer}
                    </div>
                  );
                })}
              </div>

              {/* Two meaning clusters */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: Math.min(1, clusterP),
                  transform: `translateY(${interpolate(Math.min(1, clusterP), [0, 1], [10, 0])}px)`,
                }}
              >
                <div
                  style={{
                    width: 208,
                    height: 76,
                    padding: "0 14px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 4,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    MEANING A · 3
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    “Sydney”
                  </span>
                </div>
                <div
                  style={{
                    width: 208,
                    height: 76,
                    padding: "0 14px",
                    borderRadius: 12,
                    backgroundColor: TONE_STYLES.amber.bg,
                    border: `1.5px solid ${TONE_STYLES.amber.border}`,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: 4,
                  }}
                >
                  <span
                    style={{
                      fontFamily: TOKENS.fonts.mono,
                      fontSize: 11,
                      fontWeight: 800,
                      letterSpacing: "0.1em",
                      color: TOKENS.colors.textMuted,
                    }}
                  >
                    MEANING B · 2
                  </span>
                  <span style={{ fontSize: 20, fontWeight: 700, color: TOKENS.colors.textPrimary }}>
                    “Canberra”
                  </span>
                </div>
                <span
                  style={{
                    padding: "6px 10px",
                    borderRadius: 999,
                    border: `1px solid ${TONE_STYLES.rose.border}`,
                    backgroundColor: TONE_STYLES.rose.bg,
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 11,
                    fontWeight: 800,
                    color: TOKENS.colors.accentRose,
                    whiteSpace: "nowrap",
                    opacity: 0.72 + warnPulse * 0.28,
                  }}
                >
                  DISAGREE → WARNING
                </span>
              </div>
            </div>
          </Layer>

          {/* Layer 04 — verification */}
          <Layer
            top={layer4Top}
            index="04"
            title="VERIFY"
            subtitle="treat every output as a draft, then check it"
            tone="emerald"
            icon={<Eye size={32} color={TOKENS.colors.accentEmerald} strokeWidth={2} />}
            reveal={layer4P}
            emphasis={l4Pulse}
          >
            <MiniChip label="citation ✓" tone="emerald" reveal={citationP} />
            <MiniChip label="source ✓" tone="emerald" reveal={sourceP} />
            <MiniChip label="code ✓" tone="emerald" reveal={codeP} />

            {beaconP > 0.01 ? (
              <div
                style={{
                  marginLeft: 14,
                  width: 158,
                  flexShrink: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 8,
                  opacity: Math.min(1, beaconP),
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: 44,
                    height: 44,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      border: `2px solid ${TOKENS.colors.accentEmerald}`,
                      opacity: (1 - ring) * 0.5,
                      transform: `scale(${1 + ring * 0.9})`,
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      border: `2px solid ${TOKENS.colors.accentEmerald}`,
                      opacity: (1 - ring2) * 0.35,
                      transform: `scale(${1 + ring2 * 0.9})`,
                    }}
                  />
                  <div
                    style={{
                      width: 16,
                      height: 16,
                      borderRadius: "50%",
                      backgroundColor: TOKENS.colors.accentEmerald,
                      boxShadow: `0 0 22px ${TOKENS.colors.accentEmeraldGlow}`,
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 10.5,
                    fontWeight: 800,
                    letterSpacing: "0.06em",
                    color: TOKENS.colors.accentEmerald,
                    textAlign: "center",
                    lineHeight: 1.25,
                  }}
                >
                  FAILURE MADE VISIBLE
                </span>
              </div>
            ) : null}
          </Layer>

          {/* Shield outline */}
          {shieldP > 0.01 ? (
            <svg
              width={1320}
              height={760}
              viewBox="0 0 1320 760"
              style={{ position: "absolute", left: 220, top: 80, overflow: "visible" }}
            >
              <SvgPathDraw
                d="M 40 30 H 1280 V 560 Q 1280 700 660 745 Q 40 700 40 560 Z"
                progress={Math.min(1, shieldP)}
                tone="emerald"
                strokeWidth={4}
                opacity={0.75}
              />
            </svg>
          ) : null}

          {/* Closing banner */}
          {bannerP > 0.01 ? (
            <div
              style={{
                position: "absolute",
                top: 852,
                left: 280,
                width: 1200,
                height: 86,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                borderRadius: 16,
                backgroundColor: TONE_STYLES.emerald.bg,
                border: `1.5px solid ${TONE_STYLES.emerald.border}`,
                boxShadow: `0 0 ${18 + Math.max(0, liabilityP) * 26}px ${
                  TONE_STYLES.emerald.glow
                }`,
                opacity: Math.min(1, bannerP),
                transform: `translateY(${interpolate(
                  Math.max(0, Math.min(1, bannerP)),
                  [0, 1],
                  [12, 0]
                )}px) scale(${1 + Math.max(0, liabilityP - 1) * 0.02})`,
              }}
            >
              <ShieldCheck size={28} color={TOKENS.colors.accentEmerald} strokeWidth={2.2} />
              <span
                style={{
                  fontFamily: TOKENS.fonts.display,
                  fontSize: 29,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                  color: TOKENS.colors.textPrimary,
                }}
              >
                A useful tool, not a liability
              </span>
            </div>
          ) : null}
        </div>
      </SceneBeat>
    </Stage>
  );
};
