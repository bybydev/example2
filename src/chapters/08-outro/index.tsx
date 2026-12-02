import React from "react";
import { Check, Sparkles } from "lucide-react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import type { ChapterComponentProps } from "../index";
import { Sfx } from "../../lib/audio";
import { TOKENS, TONE_STYLES } from "../../theme/tokens";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import { SvgLink, SvgPacket } from "../../ui/diagrams";
import {
  clipRange,
  cueFrame,
  progressBetween,
  pulse,
  sceneWindow,
  springAt,
} from "../../ui/motion";
import { Pill, SceneBeat, SectionTitle } from "../../ui/primitives";

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const c19 = clips[0];
  const c20 = clips[1];

  const r19 = clipRange(c19, chapter.startFrame, 0, 920);
  const r20 = clipRange(c20, chapter.startFrame, r19.end, Math.max(1, chapter.durationInFrames - r19.end));
  const w19 = sceneWindow(frame, r19.start, r19.end);
  const w20 = sceneWindow(frame, r20.start, r20.end, { fadeInFrames: 1, keepAtEnd: true });

  // Beat 19 cues
  const judgmentCue = cueFrame(c19, "judgment", Math.round(r19.duration * 0.14), chapter.startFrame);
  const softenedCue = cueFrame(c19, "softened", Math.round(r19.duration * 0.28), chapter.startFrame);
  const reasoningCue = cueFrame(c19, "reasoning", Math.round(r19.duration * 0.42), chapter.startFrame);
  const budgetCue = cueFrame(c19, "budget", Math.round(r19.duration * 0.62), chapter.startFrame);
  const verifyCue = cueFrame(c19, "verify", Math.round(r19.duration * 0.78), chapter.startFrame);
  const billsCue = cueFrame(c19, "bills", Math.round(r19.duration * 0.90), chapter.startFrame);

  const diamondGlow = springAt(frame, fps, judgmentCue);
  const linksDraw = progressBetween(frame, softenedCue, reasoningCue + 20);
  const pktStream = pulse(frame, budgetCue, 36);
  const verifyPop = springAt(frame, fps, verifyCue);
  const billsPop = springAt(frame, fps, billsCue);

  const emerald = TONE_STYLES.emerald;

  return (
    <Stage chapterIndex="08" chapterTitle={chapter.title} tone="emerald">
      {/* Beat 19 SFX */}
      <Sfx name="chime-positive" from={judgmentCue} durationInFrames={38} volume={0.28} />
      <Sfx name="pop-in" from={softenedCue} volume={0.28} />
      <Sfx name="pop-in" from={reasoningCue} volume={0.28} />
      <Sfx name="magnetic-snap" from={budgetCue} volume={0.28} />
      <Sfx name="success-ding" from={verifyCue} durationInFrames={32} volume={0.28} />
      <Sfx name="scale-down" from={billsCue} durationInFrames={32} volume={0.24} />

      {/* BEAT 19: Spacious Synthesis — Distillation Transfers Judgment */}
      <SceneBeat window={w19}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            height: 860,
          }}
        >
          <SectionTitle title="Distillation Transfers Judgment" tone="emerald" align="center" />

          {/* Converging 3-Pillar Open-Canvas Diagram */}
          <div style={{ position: "relative", width: 1760, height: 530 }}>
            <svg
              width={1760}
              height={530}
              viewBox="0 0 1760 530"
              style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
            >
              <SvgLink x1={590} y1={95} x2={1045} y2={235} progress={linksDraw} tone="cyan" strokeWidth={3.5} arrow />
              <SvgLink x1={590} y1={265} x2={1045} y2={265} progress={linksDraw} tone="amber" strokeWidth={3.5} arrow />
              <SvgLink x1={590} y1={435} x2={1045} y2={295} progress={linksDraw} tone="emerald" strokeWidth={3.5} arrow />

              {frame >= budgetCue ? (
                <>
                  <SvgPacket x1={590} y1={95} x2={1045} y2={235} progress={pktStream} tone="cyan" radius={7} />
                  <SvgPacket x1={590} y1={265} x2={1045} y2={265} progress={pktStream} tone="amber" radius={7} />
                  <SvgPacket x1={590} y1={435} x2={1045} y2={295} progress={pktStream} tone="emerald" radius={7} />
                </>
              ) : null}
            </svg>

            {/* Left 3 Pillars */}
            {[
              {
                top: 38,
                title: "Temperature-Softened Logits",
                detail: "Dark knowledge & concept geometry",
                tone: "cyan" as const,
                lit: frame >= softenedCue,
              },
              {
                top: 208,
                title: "Hidden States & On-Policy",
                detail: "Internal attention + Reverse-KL focus",
                tone: "amber" as const,
                lit: frame >= softenedCue + 12,
              },
              {
                top: 378,
                title: "Chain-of-Thought Traces",
                detail: "Worked textbooks of reasoning habits",
                tone: "emerald" as const,
                lit: frame >= reasoningCue,
              },
            ].map((pillar) => {
              const t = TONE_STYLES[pillar.tone];
              return (
                <div
                  key={pillar.title}
                  style={{
                    position: "absolute",
                    left: 80,
                    top: pillar.top,
                    width: 500,
                    padding: "20px 26px",
                    borderRadius: 20,
                    backgroundColor: pillar.lit ? t.bg : "rgba(255,255,255,0.03)",
                    border: `1.5px solid ${pillar.lit ? t.main : TOKENS.colors.border}`,
                    opacity: pillar.lit ? 1 : 0.35,
                  }}
                >
                  <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 28, fontWeight: 700, color: t.main }}>
                    {pillar.title}
                  </div>
                  <div style={{ fontSize: 18, color: TOKENS.colors.textSecondary, marginTop: 4 }}>
                    {pillar.detail}
                  </div>
                </div>
              );
            })}

            {/* Right Centerpiece Capstone */}
            <div
              style={{
                position: "absolute",
                right: 90,
                top: 110,
                width: 610,
                padding: "42px 40px",
                borderRadius: 32,
                background: `radial-gradient(circle at 30% 20%, ${emerald.glow}, rgba(28, 40, 66, 0.88) 72%)`,
                border: `2.5px solid ${emerald.main}`,
                boxShadow: `0 0 56px ${emerald.glow}`,
                opacity: 0.3 + diamondGlow * 0.7,
                transform: `scale(${interpolate(diamondGlow, [0, 1], [0.94, 1])})`,
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <Sparkles size={26} color={emerald.main} />
                <span style={{ fontFamily: TOKENS.fonts.mono, fontSize: 17, fontWeight: 800, color: emerald.main }}>
                  THE CORE GOAL
                </span>
              </div>
              <div style={{ fontFamily: TOKENS.fonts.display, fontSize: 44, fontWeight: 700, lineHeight: 1.12 }}>
                Frontier Intuition.
                <br />
                Practical Scale.
              </div>
              <div style={{ fontSize: 21, lineHeight: 1.4, color: TOKENS.colors.textSecondary }}>
                Capture a massive teacher’s judgment inside a nimble student built for your budget.
              </div>
            </div>
          </div>

          {/* Bottom 3 Verification Pills */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 24,
              opacity: 0.25 + verifyPop * 0.75,
            }}
          >
            <Pill tone="cyan" size="lg">
              <Check size={20} />
              Human + Synthetic Data
            </Pill>
            <Pill tone="emerald" size="lg">
              <Check size={20} />
              Golden Eval Verified
            </Pill>
            <div style={{ opacity: 0.3 + billsPop * 0.7 }}>
              <Pill tone="amber" size="lg">
                No Frontier-Scale Bills
              </Pill>
            </div>
          </div>
        </div>
      </SceneBeat>

      {/* BEAT 20: Reusable Spokio Studio Outro (keeps right end-screen zone clear, keepAtEnd built-in) */}
      <div style={{ position: "absolute", inset: 0, opacity: w20.visible ? w20.opacity : 1 }}>
        <OutroScene
          clip={c20}
          chapterStartFrame={chapter.startFrame}
          durationInFrames={chapter.durationInFrames}
          likeWord="like"
          subscribeWord="subscribe"
          commentWord="comment"
          signoffWord="next"
          headline="Thanks for watching!"
          signoff="See you in the next one!"
        />
      </div>
    </Stage>
  );
};
