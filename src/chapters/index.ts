import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { MemoryWallChapter } from "./02-memory-wall";
import { BitMechanicsChapter } from "./03-bit-mechanics";
import { OutliersAndMethodsChapter } from "./04-outliers-and-methods";
import { PtqQatKvCacheChapter } from "./05-ptq-qat-kv-cache";
import { PracticalFormatsChapter } from "./06-practical-formats";
import { RecapChapter } from "./07-recap";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-memory-wall": MemoryWallChapter,
  "03-bit-mechanics": BitMechanicsChapter,
  "04-outliers-and-methods": OutliersAndMethodsChapter,
  "05-ptq-qat-kv-cache": PtqQatKvCacheChapter,
  "06-practical-formats": PracticalFormatsChapter,
  "07-recap": RecapChapter,
  "08-outro": OutroChapter,
};
