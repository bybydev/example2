import React from "react";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

export const ClosingChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="cyan">
      <OutroScene
        clip={clips[0]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        headline="Thanks for watching!"
        signoff="See you in the next one!"
      />
    </Stage>
  );
};
