import React from "react";
import { useCurrentFrame } from "remotion";
import { Sfx } from "../../lib/audio";
import { clipRange, cueFrame, sceneWindow } from "../../ui/motion";
import { SceneBeat } from "../../ui/primitives";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { InfraScene } from "./infra";
import { MoeScene } from "./moe";

export type SystemsCues = Record<string, number>;

export const SystemsChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const frame = useCurrentFrame();
  const firstClip = clips[0];
  const secondClip = clips[1];

  // ===================== Paragraph 8: MoE and architecture refinements =====================
  const beatOne = clipRange(firstClip, chapter.startFrame, 0, 918);
  const insteadCue = cueFrame(firstClip, "Instead", 107, chapter.startFrame);
  const denseCue = cueFrame(firstClip, "dense", 128, chapter.startFrame);
  const ffnCue = cueFrame(firstClip, "feed", 139, chapter.startFrame);
  const mixtureCue = cueFrame(firstClip, "Mixture", 203, chapter.startFrame);
  const expertsCue = cueFrame(firstClip, "Experts", 215, chapter.startFrame);
  const routerCue = cueFrame(firstClip, "router", 283, chapter.startFrame);
  const fewCue = cueFrame(firstClip, "few", 328, chapter.startFrame);
  const deepseekCue = cueFrame(firstClip, "DeepSeek", 356, chapter.startFrame);
  const totalCue = cueFrame(firstClip, "total", 440, chapter.startFrame);
  const activeCue = cueFrame(firstClip, "active", 517, chapter.startFrame);
  const capacityCue = cueFrame(firstClip, "capacity", 585, chapter.startFrame);
  const wholeCue = cueFrame(firstClip, "whole", 625, chapter.startFrame);
  const rotaryCue = cueFrame(firstClip, "Rotary", 673, chapter.startFrame);
  const contextCue = cueFrame(firstClip, "context", 726, chapter.startFrame);
  const groupedCue = cueFrame(firstClip, "grouped", 748, chapter.startFrame);
  const memoryCue = cueFrame(firstClip, "memory", 787, chapter.startFrame);
  const multiCue = cueFrame(firstClip, "multi", 814, chapter.startFrame);
  const aheadCue = cueFrame(firstClip, "ahead", 880, chapter.startFrame);

  const cuesOne: SystemsCues = {
    instead: insteadCue,
    dense: denseCue,
    ffn: ffnCue,
    mixture: mixtureCue,
    experts: expertsCue,
    router: routerCue,
    few: fewCue,
    deepseek: deepseekCue,
    total: totalCue,
    active: activeCue,
    capacity: capacityCue,
    whole: wholeCue,
    rotary: rotaryCue,
    context: contextCue,
    grouped: groupedCue,
    memory: memoryCue,
    multi: multiCue,
    ahead: aheadCue,
  };

  // ===================== Paragraph 9: Parallelism, numerics, reliability =====================
  const beatTwo = clipRange(secondClip, chapter.startFrame, 918, 971);
  const shardsCue = cueFrame(secondClip, "shards", 1034 - 918, chapter.startFrame);
  const thousandsCue = cueFrame(secondClip, "thousands", 1082 - 918, chapter.startFrame);
  const gpusCue = cueFrame(secondClip, "GPUs", 1101 - 918, chapter.startFrame);
  const dataCue = cueFrame(secondClip, "data", 1147 - 918, chapter.startFrame, 0);
  const tensorCue = cueFrame(secondClip, "tensor", 1158 - 918, chapter.startFrame);
  const pipelineCue = cueFrame(secondClip, "pipeline", 1173 - 918, chapter.startFrame);
  const contextParCue = cueFrame(secondClip, "context", 1187 - 918, chapter.startFrame);
  const lowPrecisionCue = cueFrame(secondClip, "low", 1231 - 918, chapter.startFrame);
  const eightBitCue = cueFrame(secondClip, "eight", 1275 - 918, chapter.startFrame);
  const gradientCue = cueFrame(secondClip, "gradient", 1333 - 918, chapter.startFrame);
  const lrCue = cueFrame(secondClip, "learning", 1374 - 918, chapter.startFrame);
  const stableCue = cueFrame(secondClip, "stable", 1417 - 918, chapter.startFrame);
  const machinesCue = cueFrame(secondClip, "Machines", 1441 - 918, chapter.startFrame);
  const failCue = cueFrame(secondClip, "fail", 1457 - 918, chapter.startFrame);
  const metaCue = cueFrame(secondClip, "Meta", 1499 - 918, chapter.startFrame);
  const inter466Cue = cueFrame(secondClip, "466", 1518 - 918, chapter.startFrame);
  const fiftyFourCue = cueFrame(secondClip, "54", 1573 - 918, chapter.startFrame);
  const includingCue = cueFrame(secondClip, "including", 704, chapter.startFrame);
  const inter419Cue = cueFrame(secondClip, "419", 1634 - 918, chapter.startFrame);
  const unexpectedCue = cueFrame(secondClip, "unexpected", 1655 - 918, chapter.startFrame);
  const checkpointCue = cueFrame(secondClip, "Checkpointing", 1701 - 918, chapter.startFrame);
  const healthCue = cueFrame(secondClip, "health", 1718 - 918, chapter.startFrame);
  const automaticCue = cueFrame(secondClip, "automatic", 1741 - 918, chapter.startFrame);
  const optionalCue = cueFrame(secondClip, "optional", 1774 - 918, chapter.startFrame);
  const survivesCue = cueFrame(secondClip, "survives", 1831 - 918, chapter.startFrame);
  const finishCue = cueFrame(secondClip, "finish", 1860 - 918, chapter.startFrame);

  const cuesTwo: SystemsCues = {
    shards: shardsCue,
    thousands: thousandsCue,
    gpus: gpusCue,
    data: dataCue,
    tensor: tensorCue,
    pipeline: pipelineCue,
    context: contextParCue,
    lowPrecision: lowPrecisionCue,
    eightBit: eightBitCue,
    gradient: gradientCue,
    lr: lrCue,
    stable: stableCue,
    machines: machinesCue,
    fail: failCue,
    meta: metaCue,
    inter466: inter466Cue,
    fiftyFour: fiftyFourCue,
    including: includingCue,
    inter419: inter419Cue,
    unexpected: unexpectedCue,
    checkpoint: checkpointCue,
    health: healthCue,
    automatic: automaticCue,
    optional: optionalCue,
    survives: survivesCue,
    finish: finishCue,
  };

  const windowOne = sceneWindow(frame, beatOne.start, beatOne.end, { fadeInFrames: 0 });
  const windowTwo = sceneWindow(frame, beatTwo.start, beatTwo.end, { keepAtEnd: true });

  return (
    <Stage chapterIndex="05" chapterTitle={chapter.title} tone="cyan">
      {/* Paragraph 8 SFX */}
      <Sfx name="slide" from={insteadCue} durationInFrames={24} volume={0.2} />
      <Sfx name="pop-in" from={ffnCue} volume={0.2} />
      <Sfx name="pop-in" from={mixtureCue} volume={0.24} />
      <Sfx name="data-blip" from={expertsCue} volume={0.18} />
      <Sfx name="pop-in" from={routerCue} volume={0.22} />
      <Sfx name="data-blip" from={fewCue} volume={0.2} />
      <Sfx name="pop-in" from={deepseekCue} volume={0.22} />
      <Sfx name="tick-digital" from={totalCue} volume={0.14} />
      <Sfx name="tick-digital" from={activeCue} volume={0.14} />
      <Sfx name="slide" from={capacityCue} durationInFrames={22} volume={0.2} />
      <Sfx name="pop-in" from={rotaryCue} volume={0.22} />
      <Sfx name="data-blip" from={groupedCue} volume={0.2} />
      <Sfx name="tick-digital" from={memoryCue} volume={0.14} />
      <Sfx name="pop-in" from={multiCue} volume={0.22} />
      <Sfx name="pop-in" from={aheadCue} volume={0.16} />

      {/* Paragraph 9 SFX */}
      <Sfx name="slide" from={shardsCue} durationInFrames={22} volume={0.2} />
      <Sfx name="pop-in" from={dataCue} volume={0.2} />
      <Sfx name="pop-in" from={tensorCue} volume={0.2} />
      <Sfx name="pop-in" from={pipelineCue} volume={0.2} />
      <Sfx name="pop-in" from={contextParCue} volume={0.2} />
      <Sfx name="data-blip" from={lowPrecisionCue} volume={0.2} />
      <Sfx name="pop-in" from={gradientCue} volume={0.22} />
      <Sfx name="thud-low" from={failCue} durationInFrames={26} volume={0.2} />
      <Sfx name="pop-in" from={metaCue} volume={0.22} />
      <Sfx name="tick-digital" from={inter466Cue} volume={0.15} />
      <Sfx name="data-blip" from={fiftyFourCue} volume={0.2} />
      <Sfx name="pop-in" from={unexpectedCue} volume={0.22} />
      <Sfx name="pop-in" from={checkpointCue} volume={0.22} />
      <Sfx name="pop-in" from={healthCue} volume={0.22} />
      <Sfx name="pop-in" from={automaticCue} volume={0.22} />
      <Sfx name="chime-positive" from={optionalCue} durationInFrames={34} volume={0.18} />

      <SceneBeat window={windowOne}>
        <MoeScene cues={cuesOne} />
      </SceneBeat>
      <SceneBeat window={windowTwo}>
        <InfraScene cues={cuesTwo} />
      </SceneBeat>
    </Stage>
  );
};
