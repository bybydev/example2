import React from "react";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

/**
 * 07-outro — Separate CTA-only paragraph.
 * <OutroScene /> owns Like / Subscribe / Comment / sign-off choreography and
 * reserves the right-side YouTube end-screen safe zones.
 */
export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <OutroScene
        clip={clips[0]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        signoffWord="thanks"
      />
    </Stage>
  );
};
