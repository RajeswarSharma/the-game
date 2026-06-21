---
phase: TG-01-runtime-and-3d-prototype
plan: "03"
subsystem: web-3d
tags: [react, vite, three, react-three-fiber, drei, rapier, scene]
requires:
  - phase: TG-01-runtime-and-3d-prototype
    provides: Web workspace and shared package from plan 01-01
provides:
  - R3F prototype canvas
  - Generic test field
  - Stable exploration camera
  - Full-viewport prototype shell
affects: [web, scene, phase-1, phase-3]
tech-stack:
  added: [three, "@react-three/fiber", "@react-three/drei", "@react-three/rapier"]
  patterns:
    - Scene code lives under apps/web/src/scene
    - DOM shell code lives under apps/web/src/ui and apps/web/src/app
key-files:
  created:
    - apps/web/src/scene/sceneConstants.ts
    - apps/web/src/scene/PrototypeScene.tsx
    - apps/web/src/scene/TestField.tsx
    - apps/web/src/scene/PrototypeCamera.tsx
    - apps/web/src/ui/PrototypeShell.tsx
    - apps/web/src/app/App.css
  modified:
    - apps/web/package.json
    - apps/web/src/app/App.tsx
    - package-lock.json
key-decisions:
  - "The first scene is a generic test field rather than authored biome terrain."
  - "The app opens directly into the prototype scene shell."
patterns-established:
  - "R3F Canvas entrypoint uses `data-testid=\"prototype-canvas\"` for later smoke tests."
  - "Prototype scene constants are isolated in `sceneConstants.ts`."
requirements-completed: [SCENE-01, SCENE-02, SCENE-03]
duration: 6 min
completed: 2026-06-21
---

# Phase 1 Plan 03: Prototype Scene Summary

**React Three Fiber generic test field with stable camera and full-viewport scene shell**

## Performance

- **Duration:** 6 min
- **Started:** 2026-06-21T08:23:00Z
- **Completed:** 2026-06-21T08:29:00Z
- **Tasks:** 3 completed
- **Files modified:** 9

## Accomplishments

- Added Three.js, React Three Fiber, Drei, and Rapier to the web workspace.
- Created constants for the prototype field size, camera start, camera target, and label.
- Built an R3F scene with a canvas test id, daylight lighting, stable camera, flat ground, test blocks, and a vehicle staging pad.
- Replaced the placeholder app with a full-viewport prototype shell using the UI contract background color.

## Task Commits

1. **Task 1: Install 3D dependencies and create scene constants** - `865a73a` (feat)
2. **Task 2: Build generic test field and camera** - `bf4921a` (feat)
3. **Task 3: Wire scene into app shell** - `b87ecb4` (feat)

## Files Created/Modified

- `apps/web/src/scene/sceneConstants.ts` - Shared constants for field and camera setup.
- `apps/web/src/scene/PrototypeScene.tsx` - R3F canvas, lights, camera, and test field.
- `apps/web/src/scene/TestField.tsx` - Generic terrain, obstacles, grid, and vehicle staging pad.
- `apps/web/src/scene/PrototypeCamera.tsx` - Perspective camera plus stable OrbitControls target.
- `apps/web/src/ui/PrototypeShell.tsx` - Full-viewport scene container.
- `apps/web/src/app/App.css` - Full viewport sizing and dark app background.

## Decisions Made

- Used primitive geometry only for the test field to honor D-03 and D-04.
- Made the 3D scene the first screen rather than preserving a landing or hero shell.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- `npm run build --workspace @the-game/web` passed but Vite warned that the bundled 3D stack chunk is larger than 500 kB. This is expected for the initial unoptimized prototype and should be revisited in performance/asset hardening phases.

## User Setup Required

None - no external service configuration required.

## Verification

- `npm run typecheck --workspace @the-game/web` passed.
- `npm run build --workspace @the-game/web` passed.
- `apps/web/src/scene/PrototypeScene.tsx` contains `data-testid="prototype-canvas"`.

## Next Phase Readiness

Wave 3 can add the cube avatar, vehicle primitive, controls, and physics wrappers on top of the scene entrypoint.

---
*Phase: TG-01-runtime-and-3d-prototype*
*Completed: 2026-06-21*
