---
phase: TG-01-runtime-and-3d-prototype
plan: "01"
subsystem: foundation
tags: [node, npm-workspaces, typescript, vite, react, fastify, socket-io]
requires: []
provides:
  - Node 22 runtime lock
  - npm workspace root
  - React Vite web shell
  - Fastify and Socket.IO server shell
  - Shared prototype constants package
affects: [phase-1, phase-2, web, server, shared]
tech-stack:
  added: [node-22, npm-workspaces, typescript, vite, react, fastify, socket.io, vitest, tsx]
  patterns:
    - TypeScript npm workspace with apps/web, apps/server, packages/shared
    - Shared source package consumed by web and server
key-files:
  created:
    - .nvmrc
    - package.json
    - tsconfig.base.json
    - packages/shared/src/prototype.ts
    - apps/web/src/app/App.tsx
    - apps/server/src/index.ts
    - apps/server/src/health.ts
  modified: []
key-decisions:
  - "Used npm workspaces for the greenfield monorepo."
  - "Added package-level tsconfig files so planned typecheck/build scripts are executable."
  - "Kept the backend as a mock-first Fastify and Socket.IO shell with no persistence integration."
patterns-established:
  - "Workspace packages define local build/typecheck/test scripts and inherit tsconfig.base.json."
  - "Prototype constants are exported from @the-game/shared and imported by web/server shells."
requirements-completed: [SETUP-01, SETUP-02, SETUP-03, SETUP-04]
duration: 9 min
completed: 2026-06-21
---

# Phase 1 Plan 01: Runtime Workspace Summary

**Node 22 npm workspace with React/Vite web shell, Fastify server shell, and shared prototype constants**

## Performance

- **Duration:** 9 min
- **Started:** 2026-06-21T08:09:00Z
- **Completed:** 2026-06-21T08:18:55Z
- **Tasks:** 3 completed
- **Files modified:** 17

## Accomplishments

- Locked the project to Node `22.17.0` and created root npm workspace scripts.
- Created `@the-game/shared` with prototype constants for chunks, network status, and entity labels.
- Created minimal `@the-game/web` and `@the-game/server` package shells that typecheck together.
- Added a Fastify `/health` endpoint and Socket.IO prototype status shell without exposing environment details.

## Task Commits

1. **Task 1: Lock Node 22 and create workspace root** - `e96c3a3` (chore)
2. **Task 2: Create shared package constants** - `0bd6b0f` (feat)
3. **Task 3: Create minimal web and server shells** - `1c692dd` (feat)
4. **Verification fix: Set package tsconfig root dirs** - `8ba0b6b` (fix)

## Files Created/Modified

- `.nvmrc` - Locks local runtime to Node `22.17.0`.
- `.gitignore` - Keeps generated dependencies and build outputs out of commits.
- `package.json` - Defines workspace scripts for dev, build, typecheck, unit tests, and e2e tests.
- `tsconfig.base.json` - Shared strict TypeScript compiler options.
- `packages/shared/src/prototype.ts` - Shared Phase 1 prototype constants and types.
- `apps/web/src/app/App.tsx` - Minimal React shell with `Enter Prototype` copy.
- `apps/server/src/health.ts` - Safe prototype health payload.
- `apps/server/src/index.ts` - Fastify bootstrap, `/health`, realtime status, and Socket.IO status event.

## Decisions Made

- Used npm workspaces because npm is available with the selected Node 22 runtime and satisfies the Phase 1 package manager discretion.
- Added package-level `tsconfig.json` files even though the plan omitted them from the file list, because package scripts cannot typecheck/build without them.
- Added `.gitignore` because `npm install` produced `node_modules/` in a greenfield repo.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing Critical] Added package tsconfig files**
- **Found during:** Task 2 and Task 3
- **Issue:** The plan required package `typecheck` scripts but did not list `apps/web/tsconfig.json` or `apps/server/tsconfig.json`.
- **Fix:** Added package-level TypeScript configs extending `tsconfig.base.json`.
- **Files modified:** `apps/web/tsconfig.json`, `apps/server/tsconfig.json`
- **Verification:** `npm run typecheck --workspaces --if-present` passed.
- **Committed in:** `1c692dd`

**2. [Rule 3 - Blocking] Set explicit `rootDir` for TypeScript 6 emitted packages**
- **Found during:** Plan-level `npm run build --workspaces --if-present`
- **Issue:** TypeScript 6 returned TS5011 for server/shared package builds without explicit `rootDir`.
- **Fix:** Added `"rootDir": "src"` to server and shared tsconfigs.
- **Files modified:** `apps/server/tsconfig.json`, `packages/shared/tsconfig.json`
- **Verification:** `npm run build --workspaces --if-present` passed.
- **Committed in:** `8ba0b6b`

---

**Total deviations:** 2 auto-fixed (1 missing critical, 1 blocking)
**Impact on plan:** Both fixes are scaffold hygiene required for the planned scripts to run. No scope expansion beyond Phase 1 runtime setup.

## Issues Encountered

- TypeScript 6 requires explicit `rootDir` for emitted packages; resolved with a package tsconfig update.

## User Setup Required

None - no external service configuration required.

## Verification

- `node --version` with the Node 22 PATH reported `v22.17.0`.
- `npm install` completed with `0` vulnerabilities.
- `npm run typecheck --workspaces --if-present` passed.
- `npm run build --workspaces --if-present` passed.

## Next Phase Readiness

Wave 2 can now add local PostgreSQL/Redis service configuration and replace the placeholder web shell with the R3F test field.

---
*Phase: TG-01-runtime-and-3d-prototype*
*Completed: 2026-06-21*
