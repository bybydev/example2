import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { RedundantMathChapter } from "./02-redundant-math";
import { InsideKvCacheChapter } from "./03-inside-kv-cache";
import { PrefillVsDecodeChapter } from "./04-prefill-vs-decode";
import { MemoryWallChapter } from "./05-memory-wall";
import { ModelCompressionChapter } from "./06-model-compression";
import { ServingAtScaleChapter } from "./07-serving-at-scale";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-redundant-math": RedundantMathChapter,
  "03-inside-kv-cache": InsideKvCacheChapter,
  "04-prefill-vs-decode": PrefillVsDecodeChapter,
  "05-memory-wall": MemoryWallChapter,
  "06-model-compression": ModelCompressionChapter,
  "07-serving-at-scale": ServingAtScaleChapter,
  "08-outro": OutroChapter,
};
