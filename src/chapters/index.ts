import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { NextTokenChapter } from "./02-next-token";
import { GuessingGameChapter } from "./03-guessing-game";
import { RealityCheckChapter } from "./04-reality-check";
import { FixesChapter } from "./05-fixes";
import { RecapChapter } from "./06-recap";
import { ClosingChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-next-token": NextTokenChapter,
  "03-guessing-game": GuessingGameChapter,
  "04-reality-check": RealityCheckChapter,
  "05-fixes": FixesChapter,
  "06-recap": RecapChapter,
  "07-outro": ClosingChapter,
};
