import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { FixedComputeCeilingChapter } from "./02-fixed-compute-ceiling";
import { RlvrTrainingChapter } from "./03-rlvr-training";
import { InferenceMechanicsChapter } from "./04-inference-mechanics";
import { EcosystemLandscapeChapter } from "./05-ecosystem-landscape";
import { FailureModesAndTradeoffsChapter } from "./06-failure-modes-and-tradeoffs";
import { OutroChapter } from "./07-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-fixed-compute-ceiling": FixedComputeCeilingChapter,
  "03-rlvr-training": RlvrTrainingChapter,
  "04-inference-mechanics": InferenceMechanicsChapter,
  "05-ecosystem-landscape": EcosystemLandscapeChapter,
  "06-failure-modes-and-tradeoffs": FailureModesAndTradeoffsChapter,
  "07-outro": OutroChapter,
};
