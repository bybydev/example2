import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { WhyLocalChapter } from "./02-why-local";
import { QuantizationChapter } from "./03-quantization";
import { MemoryChapter } from "./04-memory";
import { SpeedChapter } from "./05-speed";
import { PickChapter } from "./06-pick";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-why-local": WhyLocalChapter,
  "03-quantization": QuantizationChapter,
  "04-memory": MemoryChapter,
  "05-speed": SpeedChapter,
  "06-pick": PickChapter,
  "07-outro": OutroChapter,
};
