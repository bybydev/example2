# Remotion App Screenshots

Generate App Store and Mac App Store marketing screenshots with Remotion across multiple apps, platforms (`iOS` and `macOS`), and versions. Each app manages its own theme, components, fonts, and raw screen captures.

## Project Structure

```text
public/apps/<App>/
  fonts/                      # App-specific .woff2/.ttf/.otf fonts
  shared/                     # App icons and shared graphics
  <Platform>/<Version>/       # Raw UI captures for that platform & version

src/
  shared/
    types.ts                  # Shared types & createSlide helper
    presets.ts                # Default canvas sizes per platform
    ids.ts                    # Canonical target keys & Remotion-safe Still IDs
    fonts.ts                  # useAppFonts() FontFace + staticFile() loader
  apps/
    registry.ts               # Central registry of all screenshot targets
    BYOKchat/
      theme.ts                # Brand colors, typography, and font specs
      components/             # BYOKchat-specific macOS & iOS frames
      macOS/1.0/index.ts      # BYOKchat_macOS_1.0 slides
      iOS/1.4/index.ts        # BYOKchat_iOS_1.4 slides
  Root.tsx                    # Registers all <Still>s grouped into Studio <Folder>s

scripts/
  render-screenshots.mjs      # Target validation & multi-still render script

.github/workflows/
  render.yml                  # Manual-only GitHub Actions render & prerelease workflow
```

## Default Canvas Sizes

Configured in `src/shared/presets.ts`:

- **iOS**: `1320 × 2868` (6.9" iPhone App Store screenshot)
- **macOS**: `2880 × 1800` (16:10 Retina Mac App Store screenshot)

## Current Targets

- `BYOKchat_macOS_1.0` (`src/apps/BYOKchat/macOS/1.0/index.ts`)
- `BYOKchat_iOS_1.4` (`src/apps/BYOKchat/iOS/1.4/index.ts`)

## Rendering via GitHub Actions (Manual Only)

The workflow in `.github/workflows/render.yml` runs **only on manual trigger** (`workflow_dispatch`):

1. Open **Actions → Render App Screenshots → Run workflow**.
2. Choose **App name** (e.g. `BYOKchat`), **Platform** (`macOS` or `iOS`), **Version** (e.g. `1.0` or `1.4`), and **Format** (`png` or `jpeg`).
3. The workflow validates the target, renders every registered screenshot still, and creates a **new GitHub prerelease** tagged `<App>_<Platform>_<Version>-build-<run_id>-<attempt>` containing:
   - All rendered screenshot image files (`<App>_<Platform>_<Version>_01_<slug>.png`, …)
   - A `.zip` bundle (`<App>_<Platform>_<Version>_screenshots.zip`)

## Adding a New Version to an Existing App

1. Add raw captures to `public/apps/<App>/<Platform>/<Version>/`.
2. Create `src/apps/<App>/<Platform>/<Version>/index.ts` exporting a `ScreenshotTarget`.
3. Import and add it to `SCREENSHOT_TARGETS` in `src/apps/registry.ts`.
4. Trigger **Render App Screenshots** with the new version string.

## Adding a New App

1. Create `public/apps/<NewApp>/fonts/`, `shared/`, and `<Platform>/<Version>/`.
2. Create `src/apps/<NewApp>/theme.ts`, custom components, and `<Platform>/<Version>/index.ts`.
   - Load custom fonts by listing font files in your app's `FontSpec[]` and calling `useAppFonts(...)` in your components.
   - Load images with Remotion's `<Img src={staticFile("apps/<NewApp>/...")} />`.
3. Register the target in `src/apps/registry.ts`.
4. Add `<NewApp>` under `on.workflow_dispatch.inputs.app.options` in `.github/workflows/render.yml`.

## CLI Usage

```bash
# List all discovered targets
npm run list

# Validate a target
npm run render -- --validate --app BYOKchat --platform macOS --version 1.0

# Render all screenshots for a target
npm run render -- --app BYOKchat --platform macOS --version 1.0 --format png

# Preview all apps/versions in Remotion Studio
npm run dev
```
