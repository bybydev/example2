import React from "react";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

/**
 * 08-outro — Reusable Spokio Studio closing beat.
 * Syncs Like / Subscribe / Comment / sign-off cues to Whisper timings and keeps the
 * right-hand YouTube end-screen card zones clean.
 */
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
