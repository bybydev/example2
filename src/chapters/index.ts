import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { BaseVsPostChapter } from "./02-base-vs-post";
import { SftChapter } from "./03-sft";
import { PreferencesChapter } from "./04-preferences";
import { RlvrChapter } from "./05-rlvr";
import { RecipeChapter } from "./06-recipe";
import { RecapOutroChapter } from "./07-recap-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-base-vs-post": BaseVsPostChapter,
  "03-sft": SftChapter,
  "04-preferences": PreferencesChapter,
  "05-rlvr": RlvrChapter,
  "06-recipe": RecipeChapter,
  "07-recap-outro": RecapOutroChapter,
};
