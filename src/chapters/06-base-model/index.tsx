import React from "react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { TOKENS } from "../../theme/tokens";
import { clipRange, cueFrame, sceneWindow } from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { CeilingPhase } from "./ceiling";
import { ModelPhase } from "./model";

export type BaseCues = Record<string, number>;

export const BaseModelChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const firstClip = clips[0];
  const beat = clipRange(firstClip, chapter.startFrame, 0, 976);

  // Paragraph 10: base model, post-training, and the capability ceiling
  const onceCue = cueFrame(firstClip, "Once", 15, chapter.startFrame);
  const pretrainingCue = cueFrame(firstClip, "pretraining", 25, chapter.startFrame, 0);
  const finishesCue = cueFrame(firstClip, "finishes", 38, chapter.startFrame);
  const baseCue = cueFrame(firstClip, "base", 75, chapter.startFrame, 0);
  const absorbedCue = cueFrame(firstClip, "absorbed", 108, chapter.startFrame);
  const patternsCue = cueFrame(firstClip, "patterns", 124, chapter.startFrame);
  const corpusCue = cueFrame(firstClip, "corpus", 148, chapter.startFrame, 0);
  const helpfulCue = cueFrame(firstClip, "helpful", 199, chapter.startFrame);
  const assistantCue = cueFrame(firstClip, "assistant", 203, chapter.startFrame);
  const askCue = cueFrame(firstClip, "Ask", 233, chapter.startFrame);
  const rawCue = cueFrame(firstClip, "raw", 254, chapter.startFrame);
  const questionCue = cueFrame(firstClip, "question", 271, chapter.startFrame, 0);
  const continueCue = cueFrame(firstClip, "continue", 303, chapter.startFrame);
  const moreCue = cueFrame(firstClip, "more", 314, chapter.startFrame);
  const questionsCue = cueFrame(firstClip, "questions", 322, chapter.startFrame);
  const objectiveCue = cueFrame(firstClip, "objective", 369, chapter.startFrame);
  const rewardedCue = cueFrame(firstClip, "rewarded", 380, chapter.startFrame);
  const postCue = cueFrame(firstClip, "post", 413, chapter.startFrame, 0);
  const supervisedCue = cueFrame(firstClip, "supervised", 447, chapter.startFrame);
  const fineCue = cueFrame(firstClip, "fine", 459, chapter.startFrame);
  const preferenceCue = cueFrame(firstClip, "preference", 487, chapter.startFrame);
  const learningCue = cueFrame(firstClip, "learning", 494, chapter.startFrame);
  const teachesCue = cueFrame(firstClip, "teaches", 508, chapter.startFrame);
  const followCue = cueFrame(firstClip, "follow", 527, chapter.startFrame);
  const instructionsCue = cueFrame(firstClip, "instructions", 533, chapter.startFrame);
  const behaveCue = cueFrame(firstClip, "behave", 558, chapter.startFrame);
  const safelyCue = cueFrame(firstClip, "safely", 564, chapter.startFrame);

  const stillCue = cueFrame(firstClip, "Still", 594, chapter.startFrame);
  const postShapeCue = cueFrame(firstClip, "post", 615, chapter.startFrame, 1);
  const mostlyCue = cueFrame(firstClip, "mostly", 637, chapter.startFrame);
  const shapesCue = cueFrame(firstClip, "shapes", 647, chapter.startFrame);
  const capabilitiesCue = cueFrame(firstClip, "capabilities", 658, chapter.startFrame);
  const pretraining2Cue = cueFrame(firstClip, "pretraining", 685, chapter.startFrame, 1);
  const alreadyCue = cueFrame(firstClip, "already", 698, chapter.startFrame);
  const builtCue = cueFrame(firstClip, "built", 706, chapter.startFrame);
  const cannotCue = cueFrame(firstClip, "cannot", 735, chapter.startFrame);
  const easilyCue = cueFrame(firstClip, "easily", 739, chapter.startFrame);
  const inventCue = cueFrame(firstClip, "invent", 749, chapter.startFrame);
  const knowledgeCue = cueFrame(firstClip, "knowledge", 758, chapter.startFrame);
  const neverCue = cueFrame(firstClip, "never", 780, chapter.startFrame);
  const dataCue = cueFrame(firstClip, "data", 794, chapter.startFrame);
  const inheritsCue = cueFrame(firstClip, "inherits", 818, chapter.startFrame);
  const blindCue = cueFrame(firstClip, "blind", 833, chapter.startFrame);
  const spotsCue = cueFrame(firstClip, "spots", 841, chapter.startFrame);
  const biasesCue = cueFrame(firstClip, "biases", 856, chapter.startFrame);
  const corpus2Cue = cueFrame(firstClip, "corpus", 881, chapter.startFrame, 1);
  const base2Cue = cueFrame(firstClip, "base", 922, chapter.startFrame, 1);
  const setsCue = cueFrame(firstClip, "sets", 934, chapter.startFrame);
  const ceilingCue = cueFrame(firstClip, "ceiling", 948, chapter.startFrame);

  const cues: BaseCues = {
    once: onceCue,
    pretraining: pretrainingCue,
    finishes: finishesCue,
    base: baseCue,
    absorbed: absorbedCue,
    patterns: patternsCue,
    corpus: corpusCue,
    helpful: helpfulCue,
    assistant: assistantCue,
    ask: askCue,
    raw: rawCue,
    question: questionCue,
    continueW: continueCue,
    more: moreCue,
    questions: questionsCue,
    objective: objectiveCue,
    rewarded: rewardedCue,
    post: postCue,
    supervised: supervisedCue,
    fine: fineCue,
    preference: preferenceCue,
    learning: learningCue,
    teaches: teachesCue,
    follow: followCue,
    instructions: instructionsCue,
    behave: behaveCue,
    safely: safelyCue,
    still: stillCue,
    postShape: postShapeCue,
    mostly: mostlyCue,
    shapes: shapesCue,
    capabilities: capabilitiesCue,
    pretraining2: pretraining2Cue,
    already: alreadyCue,
    built: builtCue,
    cannot: cannotCue,
    easily: easilyCue,
    invent: inventCue,
    knowledge: knowledgeCue,
    never: neverCue,
    data: dataCue,
    inherits: inheritsCue,
    blind: blindCue,
    spots: spotsCue,
    biases: biasesCue,
    corpus2: corpus2Cue,
    base2: base2Cue,
    sets: setsCue,
    ceiling: ceilingCue,
  };

  const window = sceneWindow(frame, beat.start, beat.end, { keepAtEnd: true });

  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="cyan">
      <Sfx name="pop-in" from={onceCue} volume={0.22} />
      <Sfx name="data-blip" from={baseCue} volume={0.18} />
      <Sfx name="data-blip" from={absorbedCue} volume={0.16} />
      <Sfx name="data-blip" from={patternsCue} volume={0.16} />
      <Sfx name="pop-in" from={helpfulCue} volume={0.18} />
      <Sfx name="slide" from={askCue} durationInFrames={24} volume={0.2} />
      <Sfx name="tick-digital" from={rawCue} volume={0.16} />
      <Sfx name="tick-digital" from={questionCue} volume={0.14} />
      <Sfx name="data-blip" from={continueCue} volume={0.18} />
      <Sfx name="data-blip" from={moreCue} volume={0.16} />
      <Sfx name="data-blip" from={questionsCue} volume={0.16} />
      <Sfx name="pop-in" from={objectiveCue} volume={0.18} />
      <Sfx name="data-blip" from={rewardedCue} volume={0.16} />
      <Sfx name="slide" from={postCue} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={supervisedCue} volume={0.22} />
      <Sfx name="data-blip" from={fineCue} volume={0.16} />
      <Sfx name="pop-in" from={preferenceCue} volume={0.22} />
      <Sfx name="data-blip" from={learningCue} volume={0.16} />
      <Sfx name="chime-positive" from={teachesCue} durationInFrames={30} volume={0.2} />
      <Sfx name="pop-in" from={followCue} volume={0.2} />
      <Sfx name="pop-in" from={behaveCue} volume={0.2} />
      <Sfx name="slide" from={stillCue} durationInFrames={26} volume={0.22} />
      <Sfx name="pop-in" from={postShapeCue} volume={0.22} />
      <Sfx name="tick-digital" from={shapesCue} volume={0.16} />
      <Sfx name="pop-in" from={capabilitiesCue} volume={0.24} />
      <Sfx name="data-blip" from={pretraining2Cue} volume={0.18} />
      <Sfx name="pop-in" from={builtCue} volume={0.22} />
      <Sfx name="pop-in" from={inventCue} volume={0.2} />
      <Sfx name="tick-digital" from={knowledgeCue} volume={0.14} />
      <Sfx name="data-blip" from={neverCue} volume={0.16} />
      <Sfx name="pop-in" from={inheritsCue} volume={0.2} />
      <Sfx name="pop-in" from={blindCue} volume={0.2} />
      <Sfx name="pop-in" from={biasesCue} volume={0.2} />
      <Sfx name="data-blip" from={corpus2Cue} volume={0.16} />
      <Sfx name="chime-positive" from={setsCue} durationInFrames={34} volume={0.2} />
      <Sfx name="data-blip" from={ceilingCue} volume={0.18} />

      <SceneBeat window={window}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          <ModelPhase frame={frame} cues={cues} />
          <CeilingPhase frame={frame} cues={cues} />
          <div
            style={{
              position: "absolute",
              top: 44,
              right: 44,
              textAlign: "right",
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: "0.07em",
              lineHeight: 1.45,
              color: TOKENS.colors.textMuted,
            }}
          >
            <div style={{ color: TOKENS.colors.textSecondary }}>SOURCE</div>
            <div>InstructGPT · Ouyang et al. · 2022</div>
          </div>
        </div>
      </SceneBeat>
    </Stage>
  );
};
