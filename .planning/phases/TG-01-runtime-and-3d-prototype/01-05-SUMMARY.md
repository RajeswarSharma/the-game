---
phase: TG-01-runtime-and-3d-prototype
plan: "05"
subsystem: web-testing-instrumentation
tags: [react, playwright, vitest, performance-overlay, smoke-test]
requires:
  - phase: TG-01-runtime-and-3d-prototype
    provides: Prototype scene, avatar, vehicle, and app shell from plans 01-03 and 01-04
provides:
  - Prototype debug metrics overlay
  - Metrics Zustand store
  - Vitest and Playwright validation configuration
  - Browser smoke test for overlay and nonblank scene rendering
affects: [web, testing, phase-1, future-ui]
tech-stack:
  added: [vitest, playwright, "@playwright/test"]
  patterns:
    - Debug metrics live in a dedicated Zustand store.
    - Browser smoke tests sample rendered screenshots instead of exact FPS values.
key-files:
  created:
    - apps/web/src/state/metricsStore.ts
    - apps/web/src/ui/DebugOverlay.tsx
    - apps/web/e2e/prototype.spec.ts
    - playwright.config.ts
    - vitest.config.ts
  modified:
    - apps/web/src/ui/PrototypeShell.tsx
    - apps/web/src/app/App.css
    - package.json
    - package-lock.json
    - apps/web/package.json
key-decisions:
  - "The Phase 1 overlay exposes only FPS, Entities, Chunks, and Network placeholder metrics."
  - "Smoke tests assert labels and nonblank rendering, not exact FPS values."
  - "Vitest excludes Playwright e2e files so unit and browser suites stay separate."
patterns-established:
  - "Prototype shell renders DOM HUD/overlay outside the R3F scene."
  - "Playwright can use an optional local browser library cache for non-sudo dev shells."
requirements-completed: [PERF-01]
duration: 22 min
completed: 2026-06-21
---

# Phase 1 Plan 05: Performance Instrumentation And Smoke Tests Summary

**Prototype metrics overlay with FPS/entity/chunk/network readouts plus Playwright nonblank-scene smoke coverage**

## Performance

- **Duration:** 22 min
- **Started:** 2026-06-21T11:10:00Z
- **Completed:** 2026-06-21T11:32:34Z
- **Tasks:** 3 completed
- **Files modified:** 9

## Accomplishments

- Added `metricsStore.ts` for FPS, entity count, loaded chunk placeholder, and network placeholder state.
- Added a compact edge-anchored `DebugOverlay` with labels `FPS`, `Entities`, `Chunks`, and `Network`.
- Rendered the overlay from `PrototypeShell` above the 3D scene without putting metrics inside the R3F canvas.
- Added non-watch Vitest and Playwright config plus root/workspace scripts for typecheck, unit tests, e2e, and build.
- Added a Playwright smoke test that verifies overlay labels, finds the rendered canvas, and checks nonblank browser-composited pixels.

## Task Commits

1. **Task 1: Create metrics store and debug overlay** - `e472711` (feat)
2. **Task 2: Add Vitest and Playwright configuration** - `da8c30c` (test)
3. **Task 3: Add browser smoke tests** - `303b878` (test)

## Files Created/Modified

- `apps/web/src/state/metricsStore.ts` - Zustand metrics state and update actions.
- `apps/web/src/ui/DebugOverlay.tsx` - Visible performance/debug overlay.
- `apps/web/src/ui/PrototypeShell.tsx` - Renders the overlay over the scene.
- `apps/web/src/app/App.css` - Locks the prototype shell to full viewport height for stable canvas sizing.
- `apps/web/e2e/prototype.spec.ts` - Browser smoke test for overlay labels and nonblank scene pixels.
- `playwright.config.ts` - E2E test directory, web server config, Chromium project, and optional local browser library path.
- `vitest.config.ts` - Non-watch Vitest config excluding browser e2e tests.
- `package.json`, `apps/web/package.json`, `package-lock.json` - Test/build scripts and test dependencies.

## Decisions Made

- Kept metrics intentionally limited to non-sensitive prototype values: FPS, entity count, chunks loaded, and network status.
- Used screenshot pixel sampling for the nonblank canvas check because WebGL readback can be blank without depending on the browser-composited output.
- Added an optional `~/.cache/the-game/playwright-deps` library path in Playwright config so local non-sudo shells can run Chromium when system NSS/NSPR/ALSA packages are unavailable.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] Kept Playwright specs out of Vitest**
- **Found during:** Task 3 verification
- **Issue:** `npm run test` treated `apps/web/e2e/prototype.spec.ts` as a Vitest spec and failed because Playwright's `test()` cannot run inside Vitest.
- **Fix:** Added `**/e2e/**` and `apps/web/e2e/**` to `vitest.config.ts` excludes.
- **Files modified:** `vitest.config.ts`
- **Verification:** `npm run test` passed.
- **Committed in:** `303b878`

**2. [Rule 3 - Blocking] Made canvas smoke sampling use rendered screenshots**
- **Found during:** Task 3 verification
- **Issue:** Direct WebGL/2D canvas readback returned blank pixels even when the browser composited the scene.
- **Fix:** Switched the nonblank check to decode and sample Playwright's element screenshot PNG.
- **Files modified:** `apps/web/e2e/prototype.spec.ts`
- **Verification:** `npm run test:e2e` passed.
- **Committed in:** `303b878`

**3. [Rule 2 - Missing Critical] Stabilized prototype canvas sizing**
- **Found during:** Task 3 verification
- **Issue:** The R3F canvas host only had `min-height`, so the rendered canvas could settle at a small default height in browser tests.
- **Fix:** Set the prototype shell to `height: 100vh`, `position: relative`, and `overflow: hidden`.
- **Files modified:** `apps/web/src/app/App.css`
- **Verification:** `npm run test:e2e` passed against the full-height shell.
- **Committed in:** `303b878`

---

**Total deviations:** 3 auto-fixed (2 blocking, 1 missing critical).
**Impact on plan:** All fixes support the planned smoke-test and instrumentation goal without adding product scope.

## Issues Encountered

- The host did not have Chromium system libraries `libnspr4`, `libnss3`, `libnssutil3`, and `libasound.so.2`, and `npx playwright install-deps chromium` could not run because sudo requires a password. I downloaded the required Ubuntu packages as an unprivileged user, extracted them to `~/.cache/the-game/playwright-deps`, and configured Playwright to use that path when present.
- `npm run build` passes with the existing Vite large-chunk warning from the prototype 3D dependency bundle.

## User Setup Required

None - no external service configuration required.

## Verification

- `npm run typecheck` passed.
- `npm run test` passed.
- `npm run test:e2e` passed.
- `npm run build` passed.
- Grep criteria confirmed the e2e test contains `debug-overlay`, `prototype-canvas`, `FPS`, and `nonblank`, and does not assert `toHaveText("60")`.

## Self-Check: PASSED

- Required artifacts exist on disk.
- All three task commits exist.
- Plan-level verification commands pass.
- `PERF-01` is ready to mark complete.

## Next Phase Readiness

Phase 1 now has a runnable browser prototype with visible performance instrumentation and automated smoke coverage for blank-scene regressions. Phase-level verification can proceed.

---
*Phase: TG-01-runtime-and-3d-prototype*
*Completed: 2026-06-21*
