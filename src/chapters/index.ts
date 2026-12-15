import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { ObjectiveChapter } from "./02-objective";
import { DataChapter } from "./03-data";
import { ScalingChapter } from "./04-scaling";
import { SystemsChapter } from "./05-systems";
import { BaseModelChapter } from "./06-base-model";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-objective": ObjectiveChapter,
  "03-data": DataChapter,
  "04-scaling": ScalingChapter,
  "05-systems": SystemsChapter,
  "06-base-model": BaseModelChapter,
  "07-outro": OutroChapter,
};
