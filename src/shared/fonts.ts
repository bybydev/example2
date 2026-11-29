import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import type { FontSpec } from "./types";

const loadedFontPromises = new Map<string, Promise<void>>();

function loadSingleFont(font: FontSpec): Promise<void> {
  const weight = font.weight !== undefined ? String(font.weight) : "400";
  const style = font.style ?? "normal";
  const unicodeRange = font.unicodeRange;
  const cacheKey = `${font.family}|${weight}|${style}|${unicodeRange ?? "*"}|${font.file}`;

  const existing = loadedFontPromises.get(cacheKey);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const descriptors: FontFaceDescriptors = {
      weight,
      style,
      ...(unicodeRange ? { unicodeRange } : {}),
    };
    const face = new FontFace(
      font.family,
      `url('${staticFile(font.file)}')`,
      descriptors
    );
    const loadedFace = await face.load();
    document.fonts.add(loadedFace);
  })();

  loadedFontPromises.set(cacheKey, promise);
  return promise;
}

/**
 * Loads app-specific font files from public/ via FontFace + staticFile()
 * and pauses Remotion rendering until all fonts are ready.
 */
export function useAppFonts(fonts: readonly FontSpec[]): void {
  const [handle] = useState<number | null>(() =>
    fonts.length > 0 ? delayRender("Loading app fonts") : null
  );

  useEffect(() => {
    if (handle === null) {
      return;
    }

    let cancelled = false;

    Promise.all(fonts.map((font) => loadSingleFont(font)))
      .then(() => document.fonts.ready)
      .then(() => {
        if (!cancelled) {
          continueRender(handle);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          cancelRender(
            error instanceof Error ? error : new Error(String(error))
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [fonts, handle]);
}
