import type React from "react";
import type { ChapterInfo, ClipInfo } from "../lib/timeline";
import { HookChapter } from "./01-hook";
import { PretrainingGapChapter } from "./02-pretraining-gap";
import { RewardModelChapter } from "./03-reward-model";
import { PpoLeashChapter } from "./04-ppo-leash";
import { RewardHackingChapter } from "./05-reward-hacking";
import { DpoBeyondChapter } from "./06-dpo-beyond";
import { RecapChapter } from "./07-recap";
import { OutroChapter } from "./08-outro";

export type ChapterComponentProps = {
  chapter: ChapterInfo;
  clips: ClipInfo[];
};

export const CHAPTER_COMPONENTS: Record<string, React.FC<ChapterComponentProps>> = {
  "01-hook": HookChapter,
  "02-pretraining-gap": PretrainingGapChapter,
  "03-reward-model": RewardModelChapter,
  "04-ppo-leash": PpoLeashChapter,
  "05-reward-hacking": RewardHackingChapter,
  "06-dpo-beyond": DpoBeyondChapter,
  "07-recap": RecapChapter,
  "08-outro": OutroChapter,
};
