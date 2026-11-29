import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const VALID_PLATFORMS = new Set(["iOS", "macOS"]);
const VALID_FORMATS = new Set(["png", "jpeg"]);
const DEFAULT_VARIANT = "default";
const ALL_VARIANTS = "all";
const APPS_ROOT = path.resolve("src/apps");
const INVALID_TAG_PATTERN = /[\s~^:?*[\]\\]|\.\./;

function parseArgs(argv) {
  const args = {
    list: false,
    validate: false,
    app: "",
    platform: "",
    version: "",
    variant: ALL_VARIANTS,
    format: "png",
    outDir: "out",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--list") {
      args.list = true;
    } else if (token === "--validate") {
      args.validate = true;
    } else if (token === "--app") {
      args.app = argv[++i] ?? "";
    } else if (token === "--platform") {
      args.platform = argv[++i] ?? "";
    } else if (token === "--version") {
      args.version = argv[++i] ?? "";
    } else if (token === "--variant") {
      args.variant = (argv[++i] ?? "").trim() || ALL_VARIANTS;
    } else if (token === "--format") {
      args.format = argv[++i] ?? "";
    } else if (token === "--out-dir") {
      args.outDir = argv[++i] ?? "out";
    } else if (token === "--help" || token === "-h") {
      printUsage();
      process.exit(0);
    } else {
      throw new Error(`Unknown argument: ${token}`);
    }
  }

  return args;
}

function printUsage() {
  console.log(`Usage:
  node scripts/render-screenshots.mjs --list
  node scripts/render-screenshots.mjs --validate --app <App> --platform <iOS|macOS> --version <Version> [--variant <name|all>] [--format png|jpeg]
  node scripts/render-screenshots.mjs --app <App> --platform <iOS|macOS> --version <Version> [--variant <name|all>] [--format png|jpeg] [--out-dir out]`);
}

function isDirectory(dirPath) {
  try {
    return fs.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

function hasIndexModule(dirPath) {
  return (
    fs.existsSync(path.join(dirPath, "index.ts")) ||
    fs.existsSync(path.join(dirPath, "index.tsx"))
  );
}

/**
 * Discovers screenshot targets matching src/apps/<App>/<Platform>/<Version>/index.{ts,tsx}.
 */
function discoverTargets() {
  if (!isDirectory(APPS_ROOT)) {
    return [];
  }

  const targets = [];
  const appEntries = fs.readdirSync(APPS_ROOT, { withFileTypes: true });

  for (const appEntry of appEntries) {
    if (!appEntry.isDirectory()) {
      continue;
    }
    const appName = appEntry.name;
    const appDir = path.join(APPS_ROOT, appName);

    for (const platform of VALID_PLATFORMS) {
      const platformDir = path.join(appDir, platform);
      if (!isDirectory(platformDir)) {
        continue;
      }

      const versionEntries = fs.readdirSync(platformDir, {
        withFileTypes: true,
      });
      for (const versionEntry of versionEntries) {
        if (!versionEntry.isDirectory()) {
          continue;
        }
        const version = versionEntry.name;
        const versionDir = path.join(platformDir, version);
        if (!hasIndexModule(versionDir)) {
          continue;
        }

        targets.push({
          app: appName,
          platform,
          version,
          targetKey: `${appName}_${platform}_${version}`,
        });
      }
    }
  }

  targets.sort((a, b) => a.targetKey.localeCompare(b.targetKey));
  return targets;
}

function computeOutputSlug(targetKey, variant) {
  if (variant === ALL_VARIANTS || variant === DEFAULT_VARIANT) {
    return targetKey;
  }
  return `${targetKey}_${variant}`;
}

function validateArgs(args, targets) {
  if (!args.app || !args.platform || !args.version) {
    throw new Error("Missing required flags: --app, --platform, and --version.");
  }

  if (!VALID_PLATFORMS.has(args.platform)) {
    throw new Error(
      `Invalid platform "${args.platform}". Expected one of: ${Array.from(VALID_PLATFORMS).join(", ")}.`
    );
  }

  if (!VALID_FORMATS.has(args.format)) {
    throw new Error(
      `Invalid format "${args.format}". Expected one of: ${Array.from(VALID_FORMATS).join(", ")}.`
    );
  }

  if (
    INVALID_TAG_PATTERN.test(args.app) ||
    INVALID_TAG_PATTERN.test(args.version) ||
    INVALID_TAG_PATTERN.test(args.variant)
  ) {
    throw new Error(
      `Invalid characters in app ("${args.app}"), version ("${args.version}"), or variant ("${args.variant}").`
    );
  }

  const match = targets.find(
    (t) =>
      t.app === args.app &&
      t.platform === args.platform &&
      t.version === args.version
  );

  if (!match) {
    const available =
      targets.length > 0
        ? targets
            .map(
              (t) =>
                `  - ${t.app} / ${t.platform} / ${t.version} (${t.targetKey})`
            )
            .join("\n")
        : "  (none found under src/apps/<App>/<Platform>/<Version>/)";

    throw new Error(
      `Target not found: ${args.app}_${args.platform}_${args.version}\nAvailable targets:\n${available}`
    );
  }

  return match;
}

async function renderTarget(target, variant, format, outDir) {
  const { bundle } = await import("@remotion/bundler");
  const { getCompositions, renderStill } = await import("@remotion/renderer");

  const entryPoint = path.resolve("src/index.ts");
  const publicDir = path.resolve("public");

  console.log(`Bundling Remotion project from ${entryPoint}...`);
  const serveUrl = await bundle({
    entryPoint,
    publicDir: isDirectory(publicDir) ? publicDir : null,
  });

  console.log(
    `Loading registered stills for ${target.targetKey} (variant=${variant})...`
  );
  const compositions = await getCompositions(serveUrl);

  const versionMatches = compositions.filter((comp) => {
    const meta = comp.defaultProps?._screenshotMeta;
    return (
      meta &&
      typeof meta === "object" &&
      meta.app === target.app &&
      meta.platform === target.platform &&
      meta.version === target.version
    );
  });

  if (versionMatches.length === 0) {
    throw new Error(
      `Found folder src/apps/${target.app}/${target.platform}/${target.version}/, but no <Still>s were registered in src/apps/registry.ts.`
    );
  }

  const availableVariants = [];
  for (const comp of versionMatches) {
    const v = String(
      comp.defaultProps?._screenshotMeta?.variant ?? DEFAULT_VARIANT
    );
    if (!availableVariants.includes(v)) {
      availableVariants.push(v);
    }
  }

  const selected =
    variant === ALL_VARIANTS
      ? versionMatches
      : versionMatches.filter(
          (comp) =>
            String(
              comp.defaultProps?._screenshotMeta?.variant ?? DEFAULT_VARIANT
            ) === variant
        );

  if (selected.length === 0) {
    throw new Error(
      `Variant "${variant}" not found for ${target.targetKey}. Available variants: ${availableVariants.join(", ")}`
    );
  }

  selected.sort((a, b) => {
    const metaA = a.defaultProps._screenshotMeta;
    const metaB = b.defaultProps._screenshotMeta;
    const varOrderA = availableVariants.indexOf(metaA.variant ?? DEFAULT_VARIANT);
    const varOrderB = availableVariants.indexOf(metaB.variant ?? DEFAULT_VARIANT);
    if (varOrderA !== varOrderB) {
      return varOrderA - varOrderB;
    }
    return Number(metaA.index ?? 0) - Number(metaB.index ?? 0);
  });

  const outputSlug = computeOutputSlug(target.targetKey, variant);
  const rootOutDir = path.resolve(outDir, outputSlug);
  fs.rmSync(rootOutDir, { recursive: true, force: true });
  fs.mkdirSync(rootOutDir, { recursive: true });

  const useVariantSubdirs =
    variant === ALL_VARIANTS &&
    (availableVariants.length > 1 ||
      (availableVariants.length === 1 &&
        availableVariants[0] !== DEFAULT_VARIANT));

  const extension = format === "jpeg" ? "jpg" : "png";
  console.log(
    `Rendering ${selected.length} screenshot(s) across ${variant === ALL_VARIANTS ? availableVariants.join(", ") : variant} to ${rootOutDir} (${format})...`
  );

  for (const comp of selected) {
    const meta = comp.defaultProps._screenshotMeta;
    const stillVariant = String(meta.variant ?? DEFAULT_VARIANT);
    const destDir = useVariantSubdirs
      ? path.join(rootOutDir, stillVariant)
      : rootOutDir;
    fs.mkdirSync(destDir, { recursive: true });

    const fileName = `${meta.fileName}.${extension}`;
    const outputPath = path.join(destDir, fileName);

    await renderStill({
      composition: comp,
      serveUrl,
      output: outputPath,
      imageFormat: format,
      ...(format === "jpeg" ? { jpegQuality: 92 } : {}),
    });

    const relDisplay = useVariantSubdirs
      ? `${stillVariant}/${fileName}`
      : fileName;
    console.log(
      `  ✓ ${relDisplay} (${comp.width}x${comp.height}) [${comp.id}]`
    );
  }

  console.log(
    `Done. Rendered ${selected.length} screenshot(s) for ${outputSlug}.`
  );
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const targets = discoverTargets();

  if (args.list) {
    if (targets.length === 0) {
      console.log("No screenshot targets found.");
      return;
    }
    for (const target of targets) {
      console.log(
        `${target.targetKey}\t(app=${target.app}, platform=${target.platform}, version=${target.version})`
      );
    }
    return;
  }

  const target = validateArgs(args, targets);

  if (args.validate) {
    console.log(
      `Valid target: ${target.targetKey} (variant=${args.variant})`
    );
    return;
  }

  await renderTarget(target, args.variant, args.format, args.outDir);
}

main().catch((error) => {
  console.error(
    `Error: ${error instanceof Error ? error.message : String(error)}`
  );
  process.exit(1);
});
