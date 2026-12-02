import React from "react";
import { Cpu } from "lucide-react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import type { ChapterComponentProps } from "../index";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { SvgLink } from "../../ui/diagrams";
import { clipRange, cueFrame, progressBetween, sceneWindow } from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";

const BLUEPRINT_NODES = [
  {
    role: "STEERING WHEEL",
    title: "Loop & Tool Schemas",
    x: 240,
    y: 115,
    tone: "cyan" as const,
    cueKey: "steering" as const,
  },
  {
    role: "FUEL LINE",
    title: "Context & KV-Cache",
    x: 880,
    y: 85,
    tone: "amber" as const,
    cueKey: "fuel" as const,
  },
  {
    role: "BRAKES",
    title: "Deterministic Verifiers",
    x: 1520,
    y: 115,
    tone: "emerald" as const,
    cueKey: "brakes" as const,
  },
  {
    role: "ROLL CAGE",
    title: "Sandboxes & Gates",
    x: 240,
    y: 590,
    tone: "rose" as const,
    cueKey: "brakes" as const,
  },
  {
    role: "FRESH ENGINES",
    title: "Isolated Sub-Agents",
    x: 880,
    y: 625,
    tone: "cyan" as const,
    cueKey: "reliability" as const,
  },
  {
    role: "LIGHT CHASSIS",
    title: "Thin General Design",
    x: 1520,
    y: 590,
    tone: "emerald" as const,
    cueKey: "reliability" as const,
  },
];

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();

  const c24 = clips[0];
  const c25 = clips[1];

  const b24 = clipRange(c24, chapter.startFrame, 0, 860);
  const b25 = clipRange(c25, chapter.startFrame, b24.end, 520);

  const w24 = sceneWindow(frame, b24.start, b24.end);
  const w25 = sceneWindow(frame, b25.start, b25.end, { keepAtEnd: true });

  // Beat 24 cues
  const b24Vehicle = cueFrame(c24, "vehicle", 160, chapter.startFrame);
  const b24Steering = cueFrame(c24, "steering", 290, chapter.startFrame);
  const b24Fuel = cueFrame(c24, "fuel", 410, chapter.startFrame);
  const b24Brakes = cueFrame(c24, "brakes", 540, chapter.startFrame);
  const b24Reliability = cueFrame(c24, "reliability", 760, chapter.startFrame);

  const cueMap = {
    steering: b24Steering,
    fuel: b24Fuel,
    brakes: b24Brakes,
    reliability: b24Reliability,
  };

  const spokeDraw = progressBetween(frame, b24Vehicle, b24Vehicle + 30);

  return (
    <Stage chapterIndex="08" chapterTitle={chapter.title} tone="cyan">
      {/* Beat 24 SFX */}
      <Sfx name="whoosh-soft" from={b24Vehicle} durationInFrames={32} volume={0.22} />
      <Sfx name="pop-in" from={b24Steering} volume={0.26} />
      <Sfx name="pop-in" from={b24Fuel} volume={0.26} />
      <Sfx name="magnetic-snap" from={b24Brakes} volume={0.28} />
      <Sfx name="chime-positive" from={b24Reliability} durationInFrames={42} volume={0.28} />

      {/* BEAT 24: Complete Engine-vs-Vehicle Radial Blueprint (Spacious Recap Beat) */}
      <SceneBeat window={w24}>
        <SectionTitle
          title="The Model Is the Engine. The Harness Is the Vehicle."
          tone="cyan"
          align="center"
        />

        <div style={{ position: "relative", width: 1760, height: 730 }}>
          <svg
            width={1760}
            height={730}
            viewBox="0 0 1760 730"
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            {/* Outer chassis ellipse */}
            <ellipse
              cx={880}
              cy={355}
              rx={700}
              ry={265}
              fill="none"
              stroke={TOKENS.colors.accent}
              strokeWidth={2}
              strokeDasharray="10 9"
              opacity={0.14 + spokeDraw * 0.4}
            />

            {/* Spokes from LLM Engine core to all 6 pillar cards */}
            {BLUEPRINT_NODES.map((node) => {
              const active = frame >= cueMap[node.cueKey];
              return (
                <SvgLink
                  key={node.title}
                  x1={880}
                  y1={355}
                  x2={node.x}
                  y2={node.y}
                  progress={Math.max(0.25, spokeDraw)}
                  tone={active ? node.tone : "neutral"}
                  strokeWidth={active ? 3.5 : 2}
                  opacity={active ? 0.9 : 0.35}
                />
              );
            })}
          </svg>

          {/* Center Engine Core */}
          <div
            style={{
              position: "absolute",
              left: 880 - 150,
              top: 355 - 88,
              width: 300,
              height: 176,
              borderRadius: 30,
              backgroundColor: TOKENS.colors.surface,
              border: `2.5px solid ${TOKENS.colors.accent}`,
              boxShadow: `0 0 46px ${TOKENS.colors.accentGlow}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
          >
            <Cpu size={40} color={TOKENS.colors.accent} />
            <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 30, fontWeight: 700 }}>
              LLM Engine
            </div>
            <div style={{ fontFamily: TOKENS.fonts.mono, fontSize: 14, color: TOKENS.colors.textSecondary }}>
              RAW INTELLIGENCE &amp; POWER
            </div>
          </div>

          {/* 6 Blueprint Pillar Badges */}
          {BLUEPRINT_NODES.map((node) => {
            const active = frame >= cueMap[node.cueKey];
            const t = TONE_STYLES[node.tone];
            return (
              <div
                key={node.title}
                style={{
                  position: "absolute",
                  left: node.x - 185,
                  top: node.y - 54,
                  width: 370,
                  height: 108,
                  borderRadius: 20,
                  backgroundColor: active ? TOKENS.colors.surface : "rgba(20, 27, 48, 0.55)",
                  border: `2px solid ${active ? t.border : TOKENS.colors.border}`,
                  boxShadow: active ? `0 0 30px ${t.glow}` : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 6,
                  opacity: active ? 1 : 0.42,
                }}
              >
                <div
                  style={{
                    fontFamily: TOKENS.fonts.mono,
                    fontSize: 14,
                    fontWeight: 800,
                    letterSpacing: "0.08em",
                    color: active ? t.main : TOKENS.colors.textMuted,
                  }}
                >
                  {node.role}
                </div>
                <div
                  style={{
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 25,
                    fontWeight: 700,
                    color: TOKENS.colors.textPrimary,
                  }}
                >
                  {node.title}
                </div>
              </div>
            );
          })}
        </div>
      </SceneBeat>

      {/* BEAT 25: Reusable Spokio Studio Outro (keepAtEnd built-in) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: w25.opacity * 0.25,
          background:
            "radial-gradient(circle at 24% 52%, rgba(56, 189, 248, 0.22), transparent 52%)",
        }}
      />
      <OutroScene
        clip={c25}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={b25.duration}
        likeWord="like"
        subscribeWord="subscribe"
        commentWord="comment"
        signoffWord="watching"
        headline="Thanks for watching!"
        signoff="See you in the next one!"
      />
    </Stage>
  );
};
