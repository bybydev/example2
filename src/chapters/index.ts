import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { LossLandscapeChapter } from "./02-loss-landscape";
import { StepSizeChapter } from "./03-step-size";
import { NoiseAndBatchingChapter } from "./04-noise-and-batching";
import { MomentumChapter } from "./05-momentum";
import { AdaptiveMethodsChapter } from "./06-adaptive-methods";
import { RecapAndOutroChapter } from "./07-recap-and-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-loss-landscape": LossLandscapeChapter,
  "03-step-size": StepSizeChapter,
  "04-noise-and-batching": NoiseAndBatchingChapter,
  "05-momentum": MomentumChapter,
  "06-adaptive-methods": AdaptiveMethodsChapter,
  "07-recap-and-outro": RecapAndOutroChapter,
};
