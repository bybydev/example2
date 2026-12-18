import React from "react";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

/**
 * Chapter 06 — Spokio Studio outro CTA (paragraph 8).
 * Uses the reusable <OutroScene /> which syncs Like/Subscribe/Comment/sign-off to Whisper cues,
 * reserves the right-hand YouTube end-screen safe zones, and handles keepAtEnd internally.
 */
export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="06" chapterTitle={chapter.title} tone="emerald">
      <OutroScene
        clip={clips[0]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
      />
    </Stage>
  );
};
