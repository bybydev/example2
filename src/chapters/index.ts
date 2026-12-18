import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { NotWordsChapter } from "./02-not-words";
import { BpeChapter } from "./03-bpe";
import { ConsequencesChapter } from "./04-consequences";
import { RecapChapter } from "./05-recap";
import { OutroChapter } from "./06-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-not-words": NotWordsChapter,
  "03-bpe": BpeChapter,
  "04-consequences": ConsequencesChapter,
  "05-recap": RecapChapter,
  "06-outro": OutroChapter,
};
