import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { WhyDiffusionWonChapter } from "./02-why-diffusion-won";
import { ForwardAndReverseChapter } from "./03-forward-and-reverse";
import { LatentDiffusionChapter } from "./04-latent-diffusion";
import { TextGuidanceChapter } from "./05-text-guidance";
import { ModernEvolutionChapter } from "./06-modern-evolution";
import { BeyondImagesChapter } from "./07-beyond-images";
import { RecapAndOutroChapter } from "./08-recap-and-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-why-diffusion-won": WhyDiffusionWonChapter,
  "03-forward-and-reverse": ForwardAndReverseChapter,
  "04-latent-diffusion": LatentDiffusionChapter,
  "05-text-guidance": TextGuidanceChapter,
  "06-modern-evolution": ModernEvolutionChapter,
  "07-beyond-images": BeyondImagesChapter,
  "08-recap-and-outro": RecapAndOutroChapter,
};
