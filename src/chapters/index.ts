import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { BenchmarksChapter } from "./02-benchmarks";
import { AnatomyChapter } from "./03-anatomy";
import { GradersChapter } from "./04-graders";
import { ProductionChapter } from "./05-production";
import { RecapChapter } from "./06-recap";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-benchmarks": BenchmarksChapter,
  "03-anatomy": AnatomyChapter,
  "04-graders": GradersChapter,
  "05-production": ProductionChapter,
  "06-recap": RecapChapter,
  "07-outro": OutroChapter,
};
