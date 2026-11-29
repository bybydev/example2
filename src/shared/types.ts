import type React from "react";

export type Platform = "iOS" | "macOS";

export type CanvasSize = {
  width: number;
  height: number;
};

export type FontSpec = {
  /** CSS font-family name used in styles */
  family: string;
  /** Path relative to public/, e.g. "apps/BYOKchat/fonts/PlusJakartaSans-Variable-latin.woff2" */
  file: string;
  /** Single weight (e.g. 700) or variable weight range (e.g. "200 800") */
  weight?: string | number;
  style?: "normal" | "italic" | "oblique";
  /** Optional unicode-range subset descriptor for multi-subset WOFF2 fonts */
  unicodeRange?: string;
};

export type ScreenshotMeta = {
  app: string;
  platform: Platform;
  version: string;
  variant: string;
  targetKey: string;
  slug: string;
  fileName: string;
  index: number;
};

export type SlideDefinition<P extends Record<string, unknown>> = {
  /** URL/filename-safe slide identifier, e.g. "hero", "providers" */
  slug: string;
  component: React.ComponentType<P>;
  props: P;
  /** Optional per-slide override; defaults to platform canvas size */
  width?: number;
  height?: number;
};

export type AnySlideDefinition = {
  slug: string;
  component: React.ComponentType<Record<string, unknown>>;
  props: Record<string, unknown>;
  width?: number;
  height?: number;
};

export type ScreenshotTarget = {
  app: string;
  platform: Platform;
  version: string;
  /** Optional visual variant name (e.g. "light", "dark", "fancy"); defaults to "default" */
  variant?: string;
  /** Optional target-level override; defaults to platform canvas size */
  size?: CanvasSize;
  slides: readonly AnySlideDefinition[];
};

export function createSlide<P extends Record<string, unknown>>(
  slide: SlideDefinition<P>
): AnySlideDefinition {
  return {
    slug: slide.slug,
    component: slide.component as React.ComponentType<Record<string, unknown>>,
    props: slide.props,
    width: slide.width,
    height: slide.height,
  };
}
