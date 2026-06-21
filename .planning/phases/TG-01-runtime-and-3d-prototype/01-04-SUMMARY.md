---
phase: TG-01-runtime-and-3d-prototype
plan: "04"
subsystem: web-3d-interaction
tags: [zustand, react-three-fiber, rapier, avatar, vehicle, controls]
requires:
  - phase: TG-01-runtime-and-3d-prototype
    provides: Prototype scene and app shell from plan 01-03
provides:
  - Local walking/driving mode state
  - Keyboard movement controls
  - Primitive cube avatar
  - Primitive jeep-like vehicle
  - Prototype physics wrapper
affects: [web, scene, phase-1, phase-4]
tech-stack:
  added: [zustand]
  patterns:
    - Local prototype state lives in a Zustand store
    - Primitive scene entities read positions from the prototype store
key-files:
  created:
    - apps/web/src/state/prototypeStore.ts
    - apps/web/src/scene/PrototypeControls.tsx
    - apps/web/src/scene/AvatarPrototype.tsx
    - apps/web/src/scene/VehiclePrototype.tsx
  modified:
    - apps/web/package.json
    - package-lock.json
    - apps/web/src/scene/sceneConstants.ts
    - apps/web/src/scene/PrototypeScene.tsx
key-decisions:
  - "Walking/driving is client-local prototype state only, not authoritative gameplay."
  - "Avatar and vehicle use primitive geometry to preserve readable silhouettes without final art."
patterns-established:
  - "Mode-specific movement routes through `moveAvatar` and `moveVehicle` store actions."
  - "Scene composition keeps controls/entities separate from app shell UI."
requirements-completed: [SCENE-04, SCENE-05, AVTR-01]
duration: 12 min
completed: 2026-06-21
---

# Phase 1 Plan 04: Avatar And Vehicle Summary

**Playable local walk/drive prototype with cube avatar, jeep-like vehicle, Zustand state, and Rapier scene wrapper**

## Performance

- **Duration:** 12 min
- **Started:** 2026-06-21T11:12:00Z
- **Completed:** 2026-06-21T11:25:00Z
- **Tasks:** 3 completed
- **Files modified:** 8

## Accomplishments

- Added Zustand-backed prototype state for walking/driving modes, avatar position, vehicle position, entity count, and movement actions.
- Added keyboard controls for WASD/arrow movement and `E` enter/exit toggling.
- Added a readable primitive cube avatar built from box meshes for head, torso, arms, legs, and boots.
- Added a readable primitive jeep/off-road vehicle with body shell, cabin, hood, bumpers, four wheels, roof light bar, and spare tire.
- Wrapped the scene entities in Rapier `Physics` and made vehicle positioning flow through local prototype state.

## Task Commits

1. **Task 1: Create local prototype state and controls** - `b7646fc` (feat)
2. **Task 2: Build primitive cube avatar** - `eb5702a` (feat)
3. **Task 3: Build primitive jeep-like vehicle and physics wrappers** - `e95f9c2` (feat)

## Files Created/Modified

- `apps/web/src/state/prototypeStore.ts` - Local walking/driving state and movement actions.
- `apps/web/src/scene/PrototypeControls.tsx` - Keyboard movement and enter/exit toggle.
- `apps/web/src/scene/AvatarPrototype.tsx` - Primitive cube avatar silhouette.
- `apps/web/src/scene/VehiclePrototype.tsx` - Primitive jeep/off-road silhouette.
- `apps/web/src/scene/PrototypeScene.tsx` - Renders avatar, vehicle, controls, and `Physics`.
- `apps/web/src/scene/sceneConstants.ts` - Adds avatar and vehicle start positions.

## Decisions Made

- Kept movement local and unstored to avoid implying Phase 1 server authority.
- Used primitive meshes and fixed colors for readability rather than introducing runtime assets or final customization.

## Deviations from Plan

None - plan executed exactly as written.

## Issues Encountered

- The user interruption occurred during the original Task 1 commit and left `HEAD` pointing at a zero-byte commit object. I backed up the affected Git refs/logs under `.git/gsd-repair-backup-20260621T111604Z`, moved `main` back to the last intact commit `9604d1b`, rebuilt the index from the working tree, and recommitted Task 1 as `b7646fc`.
- `npm run build --workspace @the-game/web` passed but Vite warned about large bundled chunks after adding physics. This remains expected for the unoptimized prototype.

## User Setup Required

None - no external service configuration required.

## Verification

- `npm run typecheck --workspace @the-game/web` passed.
- `npm run build --workspace @the-game/web` passed.
- Grep criteria confirmed `mode: "walking" | "driving"`, `enterVehicle`, `exitVehicle`, `moveAvatar`, `moveVehicle`, `AvatarPrototype`, `head`, `torso`, `VehiclePrototype`, `spare`, `wheel`, `Physics`, and `PrototypeControls`.

## Next Phase Readiness

Wave 4 can add the debug overlay and smoke tests against the now-playable prototype scene.

---
*Phase: TG-01-runtime-and-3d-prototype*
*Completed: 2026-06-21*
