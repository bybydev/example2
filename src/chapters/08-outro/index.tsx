import React from "react";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="08" chapterTitle={chapter.title} tone="emerald">
      <OutroScene
        clip={clips[0]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
      />
    </Stage>
  );
};
