import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { CHAPTER_COMPONENTS } from "./chapters";
import { BackgroundMusic, VoiceoverTrack } from "./lib/audio";
import { CaptionsOverlay } from "./lib/captions";
import { chapterById, chapterClips, timeline } from "./lib/timeline";
import { TOKENS } from "./theme/tokens";
import { BRAND_STING_DEFAULT_FRAMES, BrandSting } from "./ui/BrandSting";

export type VideoProps = {
  showCaptions?: boolean;
  musicVolume?: number;
  /** Silent post-hook Spokio Studio brand sting duration in frames (set 0 to disable). */
  brandStingFrames?: number;
};

export const Video: React.FC<VideoProps> = ({
  showCaptions = false,
  musicVolume = 0.08,
  brandStingFrames = BRAND_STING_DEFAULT_FRAMES,
}) => {
  const hasBrandSting = brandStingFrames > 0 && timeline.chapters.length > 1;
  const stingStartFrame = hasBrandSting
    ? timeline.chapters[0].startFrame + timeline.chapters[0].durationInFrames
    : 0;
  const stingOffset = hasBrandSting ? brandStingFrames : 0;

  const syncedClips = hasBrandSting
    ? timeline.clips.map((clip) =>
        clip.startFrame >= stingStartFrame
          ? { ...clip, startFrame: clip.startFrame + stingOffset }
          : clip
      )
    : timeline.clips;

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.background }}>
      <BackgroundMusic volume={musicVolume} />
      {timeline.chapters.map((chapter, index) => {
        const Component = CHAPTER_COMPONENTS[chapter.id];
        if (!Component) {
          return null;
        }
        const from = index > 0 ? chapter.startFrame + stingOffset : chapter.startFrame;
        return (
          <Sequence
            key={chapter.id}
            from={from}
            durationInFrames={chapter.durationInFrames}
            name={chapter.title}
          >
            <Component chapter={chapter} clips={chapterClips(chapter.id)} />
          </Sequence>
        );
      })}
      {hasBrandSting ? (
        <Sequence
          from={stingStartFrame}
          durationInFrames={brandStingFrames}
          name="Spokio Studio Brand Sting"
        >
          <BrandSting durationInFrames={brandStingFrames} sound="bass" volume={0.32} />
        </Sequence>
      ) : null}
      <VoiceoverTrack clips={syncedClips} />
      <CaptionsOverlay clips={syncedClips} enabled={showCaptions} />
    </AbsoluteFill>
  );
};

export type ChapterPreviewProps = {
  chapterId: string;
  showCaptions?: boolean;
  musicVolume?: number;
};

export const ChapterPreview: React.FC<ChapterPreviewProps> = ({
  chapterId,
  showCaptions = false,
  musicVolume = 0.08,
}) => {
  const chapter = chapterById(chapterId);
  const Component = CHAPTER_COMPONENTS[chapter.id];
  const clips = chapterClips(chapter.id);

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.background }}>
      <BackgroundMusic volume={musicVolume} startFrom={chapter.startFrame} />
      {Component ? <Component chapter={chapter} clips={clips} /> : null}
      <VoiceoverTrack clips={clips} offsetFrame={chapter.startFrame} />
      <CaptionsOverlay
        clips={clips}
        offsetFrame={chapter.startFrame}
        enabled={showCaptions}
      />
    </AbsoluteFill>
  );
};
