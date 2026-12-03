import React from "react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import { CheckRow } from "../../ui/diagrams";
import { clipRange, cueFrame, sceneWindow } from "../../ui/motion";
import { SceneBeat, SectionTitle } from "../../ui/primitives";
import type { ChapterComponentProps } from "../index";

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();

  const c23 = clips[0];
  const c24 = clips[1];

  const b23 = clipRange(c23, chapter.startFrame, 0, 760);
  const b24 = clipRange(c24, chapter.startFrame, b23.end, Math.max(240, chapter.durationInFrames - b23.end));

  // P23 recap cues
  const ceilingCue = cueFrame(c23, "ceiling", 120, chapter.startFrame);
  const verifiableCue = cueFrame(c23, "verifiable", 260, chapter.startFrame);
  const tunableCue = cueFrame(c23, "tunable", 470, chapter.startFrame);
  const routingCue = cueFrame(c23, "routing", 620, chapter.startFrame);

  const w23 = sceneWindow(frame, b23.start, b23.end);

  return (
    <Stage chapterIndex="07" chapterTitle="Recap & Outro" tone="emerald">
      {/* Beat 23 Recap SFX */}
      <Sfx name="pop-in" from={ceilingCue} volume={0.26} />
      <Sfx name="pop-in" from={verifiableCue} volume={0.26} />
      <Sfx name="pop-in" from={tunableCue} volume={0.26} />
      <Sfx name="chime-positive" from={routingCue} durationInFrames={40} volume={0.26} />

      {/* ================================================================= */}
      {/* BEAT 23: 4-PART MENTAL MODEL RECAP (Spacious Single-Line Title)   */}
      {/* ================================================================= */}
      <SceneBeat window={w23}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
            maxWidth: 1460,
            width: "100%",
            margin: "0 auto",
          }}
        >
          <SectionTitle title="Reasoning Models: 4 Key Takeaways" tone="emerald" align="left" />

          <CheckRow
            icon="1"
            label="Test-Time Compute = Working Memory"
            detail="Thinking tokens break the fixed-compute-per-token ceiling by unrolling multiple forward passes."
            status="SYSTEM 2"
            tone="cyan"
            active={frame >= ceilingCue}
          />
          <CheckRow
            icon="2"
            label="RLVR & GRPO Teach Self-Correction"
            detail="Automated binary verifiers let models discover backtracking on their own and distill into smaller sizes."
            status="TRAINING"
            tone="emerald"
            active={frame >= verifiableCue}
          />
          <CheckRow
            icon="3"
            label="Effort Budgets & Tool-Interleaved Loops"
            detail="Reasoning is becoming a tunable cognitive gear that runs real tools and tests mid-thought."
            status="INFERENCE"
            tone="cyan"
            active={frame >= tunableCue}
          />
          <CheckRow
            icon="4"
            label="Smart Routing + Real Verifiers"
            detail="Keep fast models for simple tasks; cap thinking budgets and pair reasoning with compilers and tests."
            status="PLAYBOOK"
            tone="amber"
            active={frame >= routingCue}
          />
        </div>
      </SceneBeat>

      {/* ================================================================= */}
      {/* BEAT 24: REUSABLE SPOKIO STUDIO OUTRO (built-in keepAtEnd: true)  */}
      {/* ================================================================= */}
      <OutroScene
        clip={c24}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={b24.duration}
        likeWord="like"
        subscribeWord="subscribe"
        commentWord="comment"
        signoffWord="next"
        headline="Thanks for watching!"
        signoff="See you in the next one!"
      />
    </Stage>
  );
};
