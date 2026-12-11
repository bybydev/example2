import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { HorizonIllusionChapter } from "./02-horizon-illusion";
import { AnatomyChapter } from "./03-anatomy-of-derailment";
import { FivePatternsChapter } from "./04-five-derailment-patterns";
import { NaiveFixesChapter } from "./05-why-naive-fixes-fail";
import { DistributedSystemsFixesChapter } from "./06-distributed-systems-fixes";
import { RecapOutroChapter } from "./07-recap-and-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-horizon-illusion": HorizonIllusionChapter,
  "03-anatomy-of-derailment": AnatomyChapter,
  "04-five-derailment-patterns": FivePatternsChapter,
  "05-why-naive-fixes-fail": NaiveFixesChapter,
  "06-distributed-systems-fixes": DistributedSystemsFixesChapter,
  "07-recap-and-outro": RecapOutroChapter,
};
