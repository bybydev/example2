import type { CanvasSize, Platform } from "./types";

/**
 * Single default App Store / Mac App Store screenshot resolution per platform.
 * - iOS: 6.9" iPhone display (1320 x 2868)
 * - macOS: 16:10 Retina Mac App Store display (2880 x 1800)
 */
export const PLATFORM_DEFAULT_SIZE: Record<Platform, CanvasSize> = {
  iOS: { width: 1320, height: 2868 },
  macOS: { width: 2880, height: 1800 },
};
