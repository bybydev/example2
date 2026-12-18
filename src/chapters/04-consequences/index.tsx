import React from "react";
import { Stage } from "../../ui/Stage";
import type { ChapterComponentProps } from "../index";
import { QuirksBeat } from "./QuirksBeat";
import { WindowBillBeat } from "./WindowBillBeat";

/**
 * Chapter 04 — Why Tokens Matter (paragraphs 5 & 6).
 *
 * Both beats are full-canvas busy diagrams without SectionTitle:
 *  - Paragraph 5: context-window budget -> pricing cards -> sticker price vs cost per task.
 *  - Paragraph 6: strawberry letter-count quirk -> multilingual tax chart -> version bars -> checklist.
 */
export const ConsequencesChapter: React.FC<ChapterComponentProps> = ({ chapter, clips }) => {
  const clip5 = clips[0];
  const clip6 = clips[1];
  const beat6Start = clip6 ? Math.max(0, clip6.startFrame - chapter.startFrame) : 1224;

  return (
    <Stage chapterIndex="04" chapterTitle={chapter.title} tone="amber">
      {clip5 ? <WindowBillBeat clip={clip5} chapterStartFrame={chapter.startFrame} /> : null}
      {clip6 ? (
        <QuirksBeat clip={clip6} chapterStartFrame={chapter.startFrame} beatStart={beat6Start} />
      ) : null}
    </Stage>
  );
};
