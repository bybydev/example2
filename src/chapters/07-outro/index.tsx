import React from "react";
import { OutroScene } from "../../ui/OutroScene";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";

/**
 * Closing chapter — renders the reusable `<OutroScene />` CTA with its built-in
 * Whisper-synced Like / Subscribe / Comments / sign-off interactions and keeps
 * YouTube's right-side end-screen card zones unobstructed.
 */
export const OutroChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  return (
    <Stage chapterIndex="07" chapterTitle={chapter.title} tone="emerald">
      <OutroScene
        clip={clips[0]}
        chapterStartFrame={chapter.startFrame}
        durationInFrames={chapter.durationInFrames}
        commentWord="comments"
      />
    </Stage>
  );
};
