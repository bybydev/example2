import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { PretrainingChapter } from "./02-pretraining";
import { DataAndScaleChapter } from "./03-data-and-scale";
import { PostTrainingChapter } from "./04-post-training";
import { ReasoningRLChapter } from "./05-reasoning-rl";
import { SafetyEvalsChapter } from "./06-safety-evals";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-pretraining": PretrainingChapter,
  "03-data-and-scale": DataAndScaleChapter,
  "04-post-training": PostTrainingChapter,
  "05-reasoning-rl": ReasoningRLChapter,
  "06-safety-evals": SafetyEvalsChapter,
  "07-outro": OutroChapter,
};
