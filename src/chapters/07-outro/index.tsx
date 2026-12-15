import React from "react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { clipRange, cueFrame, sceneWindow } from "../../ui/motion";
import { OutroScene } from "../../ui/OutroScene";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { RecapPhase } from "./recap";

export type OutroCues = Record<string, number>;

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const firstClip = clips[0];
  const beat = clipRange(firstClip, chapter.startFrame, 0, 776);

  // Paragraph 11: four-part recap blueprint
  const wholeCue = cueFrame(firstClip, "whole", 34, chapter.startFrame);
  const pictureCue = cueFrame(firstClip, "picture", 38, chapter.startFrame);
  const pretrainingCue = cueFrame(firstClip, "Pretraining", 52, chapter.startFrame);
  const compressionCue = cueFrame(firstClip, "compression", 83, chapter.startFrame);
  const engineCue = cueFrame(firstClip, "engine", 91, chapter.startFrame, 0);
  const builtCue = cueFrame(firstClip, "built", 102, chapter.startFrame);
  const predictionCue = cueFrame(firstClip, "prediction", 134, chapter.startFrame, 0);
  const fuelCue = cueFrame(firstClip, "fuel", 167, chapter.startFrame);
  const carefullyCue = cueFrame(firstClip, "carefully", 180, chapter.startFrame);
  const filteredCue = cueFrame(firstClip, "filtered", 189, chapter.startFrame);
  const dataCue = cueFrame(firstClip, "data", 199, chapter.startFrame);
  const budgetCue = cueFrame(firstClip, "budget", 227, chapter.startFrame);
  const setCue = cueFrame(firstClip, "set", 241, chapter.startFrame);
  const scalingCue = cueFrame(firstClip, "scaling", 250, chapter.startFrame);
  const lawsCue = cueFrame(firstClip, "laws", 260, chapter.startFrame);
  const roomCue = cueFrame(firstClip, "room", 298, chapter.startFrame);
  const transformerCue = cueFrame(firstClip, "Transformer", 313, chapter.startFrame);
  const trainedCue = cueFrame(firstClip, "trained", 324, chapter.startFrame);
  const thousandsCue = cueFrame(firstClip, "thousands", 346, chapter.startFrame);
  const gpusCue = cueFrame(firstClip, "GPUs", 366, chapter.startFrame);
  const everythingCue = cueFrame(firstClip, "Everything", 398, chapter.startFrame);
  const laterCue = cueFrame(firstClip, "later", 425, chapter.startFrame);
  const instructionCue = cueFrame(firstClip, "instruction", 442, chapter.startFrame);
  const tuningCue = cueFrame(firstClip, "tuning", 454, chapter.startFrame);
  const reinforcementCue = cueFrame(firstClip, "reinforcement", 472, chapter.startFrame);
  const learningCue = cueFrame(firstClip, "learning", 480, chapter.startFrame);
  const buildsCue = cueFrame(firstClip, "builds", 500, chapter.startFrame);
  const baseCue = cueFrame(firstClip, "base", 521, chapter.startFrame);
  const modelCue = cueFrame(firstClip, "model", 527, chapter.startFrame, 0);
  const processCue = cueFrame(firstClip, "process", 541, chapter.startFrame);
  const producesCue = cueFrame(firstClip, "produces", 548, chapter.startFrame);
  const onceCue = cueFrame(firstClip, "Once", 572, chapter.startFrame);
  const seeCue = cueFrame(firstClip, "see", 589, chapter.startFrame);
  const piecesCue = cueFrame(firstClip, "pieces", 598, chapter.startFrame);
  const modernCue = cueFrame(firstClip, "modern", 614, chapter.startFrame);
  const languageCue = cueFrame(firstClip, "language", 628, chapter.startFrame);
  const modelsCue = cueFrame(firstClip, "models", 635, chapter.startFrame);
  const lookCue = cueFrame(firstClip, "look", 643, chapter.startFrame);
  const lessCue = cueFrame(firstClip, "less", 653, chapter.startFrame);
  const likeCue = cueFrame(firstClip, "like", 659, chapter.startFrame, 0);
  const magicCue = cueFrame(firstClip, "magic", 665, chapter.startFrame);
  const moreCue = cueFrame(firstClip, "more", 683, chapter.startFrame);
  const likeTwoCue = cueFrame(firstClip, "like", 686, chapter.startFrame, 1);
  const oneCue = cueFrame(firstClip, "one", 692, chapter.startFrame);
  const veryCue = cueFrame(firstClip, "very", 697, chapter.startFrame);
  const wellCue = cueFrame(firstClip, "well", 706, chapter.startFrame);
  const prediction2Cue = cueFrame(firstClip, "prediction", 728, chapter.startFrame, 1);
  const machineCue = cueFrame(firstClip, "machine", 734, chapter.startFrame);

  const cues: OutroCues = {
    whole: wholeCue,
    picture: pictureCue,
    pretraining: pretrainingCue,
    compression: compressionCue,
    engine: engineCue,
    built: builtCue,
    prediction: predictionCue,
    fuel: fuelCue,
    carefully: carefullyCue,
    filtered: filteredCue,
    data: dataCue,
    budget: budgetCue,
    set: setCue,
    scaling: scalingCue,
    laws: lawsCue,
    room: roomCue,
    transformer: transformerCue,
    trained: trainedCue,
    thousands: thousandsCue,
    gpus: gpusCue,
    everything: everythingCue,
    later: laterCue,
    instruction: instructionCue,
    tuning: tuningCue,
    reinforcement: reinforcementCue,
    learning: learningCue,
    builds: buildsCue,
    base: baseCue,
    model: modelCue,
    process: processCue,
    produces: producesCue,
    once: onceCue,
    see: seeCue,
    pieces: piecesCue,
    modern: modernCue,
    language: languageCue,
    models: modelsCue,
    look: lookCue,
    less: lessCue,
    like: likeCue,
    magic: magicCue,
    more: moreCue,
    like2: likeTwoCue,
    one: oneCue,
    very: veryCue,
    well: wellCue,
    prediction2: prediction2Cue,
    machine: machineCue,
  };

  const recapWindow = sceneWindow(frame, beat.start, beat.end, { fadeOutFrames: 12 });

  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <Sfx name="pop-in" from={compressionCue} volume={0.22} />
      <Sfx name="slide" from={fuelCue} durationInFrames={24} volume={0.2} />
      <Sfx name="data-blip" from={budgetCue} volume={0.18} />
      <Sfx name="slide" from={roomCue} durationInFrames={24} volume={0.22} />
      <Sfx name="pop-in" from={everythingCue} volume={0.18} />
      <Sfx name="chime-positive" from={magicCue} durationInFrames={36} volume={0.2} />
      <Sfx name="pop-in" from={machineCue} volume={0.16} />

      <SceneBeat window={recapWindow}>
        <div style={{ position: "relative", width: 1760, height: 972 }}>
          <RecapPhase frame={frame} cues={cues} />
        </div>
      </SceneBeat>

      <OutroScene
        clip={clips[1]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        startFrame={776}
      />
    </Stage>
  );
};
