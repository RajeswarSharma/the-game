# Phase 1: Runtime And 3D Prototype - Research

**Researched:** 2026-06-21
**Domain:** Greenfield TypeScript monorepo, browser 3D runtime, prototype scene, local service scaffolding
**Confidence:** HIGH

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- Build a playable slice, not just a scaffold.
- Use a generic test field, not a Cube Wanderers forest valley or cinematic showcase.
- Use recognizable primitive silhouettes for the cube avatar and starter jeep/off-road vehicle.
- Mock backend first: create server/shared shells and local service setup, but do not build deep persistence integration in Phase 1.
- Include debug overlay metrics plus smoke checks for canvas/nonblank scene and basic thresholds.

### the agent's Discretion
- Exact package manager/workspace mechanics if documented.
- Exact primitive dimensions/colors if readable and consistent with inspiration references.
- Exact test command names, favoring Vitest and Playwright where appropriate.

### Deferred Ideas (OUT OF SCOPE)
- Forest valley terrain blockout.
- Cinematic scene composition.
- Near-final avatar/vehicle art or GLB asset pipeline.
- Real profile/session/gameplay persistence.
</user_constraints>

<architectural_responsibility_map>
## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|--------------|----------------|-----------|
| Workspace and package scripts | Repository tooling | Web/server packages | Must make all later phases buildable and testable. |
| 3D scene, camera, avatar, vehicle stub | Browser/client | Shared package for constants/types | Phase 1 proves runtime and scene interaction in the browser. |
| Debug overlay and smoke checks | Browser/client | Test runner | Metrics are displayed in UI and verified through tests. |
| Backend shell | API/backend | Shared package | Backend is a minimal mockable endpoint/realtime shell for future phases. |
| PostgreSQL/Redis local services | Local infrastructure | Backend | Phase 1 needs run-ready local dependencies, not deep schemas. |
| Shared protocol/domain constants | Shared package | Client/server | Prevents immediate client/server drift. |
</architectural_responsibility_map>

<research_summary>
## Summary

Phase 1 should create a TypeScript workspace with three initial packages: `apps/web`, `apps/server`, and `packages/shared`. The web app should use React 19, Vite 8, Three.js, React Three Fiber 9, Drei, Rapier, Zustand, and test tooling. The server should start as a minimal Node/TypeScript Fastify + Socket.IO shell with health endpoints and mock realtime status. PostgreSQL and Redis should be available through local development configuration but only lightly integrated.

The prototype should be a vertical walking skeleton. A user can start the repo, open the web app, click or load into a generic test field, move a recognizable cube avatar, approach/enter/drive/exit a primitive jeep-like vehicle stub, and see debug metrics for FPS, entity count, chunks placeholder, and network placeholder. Tests should prove the app renders a nonblank canvas and the server shell responds.

**Primary recommendation:** Implement a minimal but playable web-first walking skeleton before adding brand terrain, final assets, real multiplayer, or durable gameplay state.
</research_summary>

<standard_stack>
## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Node.js | 22.17.0+ local target | Runtime/tooling | Satisfies Vite 8 requirements and is already installed on this machine. |
| TypeScript | 6.x | Shared app/server language | Keeps scene, server, and shared contracts typed. |
| Vite | 8.x | Web build/dev server | Current fast React tooling; requires Node 20.19+ or 22.12+. |
| React | 19.x | UI shell | Required by stack and R3F 9 compatibility. |
| Three.js | 0.184.x | 3D rendering | Browser 3D base layer. |
| @react-three/fiber | 9.x | React renderer for Three.js | Declarative scene composition. |
| @react-three/drei | 10.x | R3F helpers | Camera/control/utility helpers. |
| @react-three/rapier | 2.x | Browser physics | Fits primitive collision/vehicle prototype. |
| Fastify | 5.x | HTTP API shell | Lightweight backend foundation. |
| Socket.IO | 4.x | Realtime shell | Future multiplayer gateway, mocked/status-only in Phase 1. |
| PostgreSQL | 18-compatible service | Durable data dependency | Local service scaffolding for later persistence phases. |
| Redis | 8-compatible service | Presence/session dependency | Local service scaffolding for later realtime phases. |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | 5.x | Client state | Scene/gameplay/debug UI state. |
| Vitest | current | Unit/smoke tests | Shared utilities, server health, pure scene constants. |
| Playwright | current | Browser smoke tests | Canvas/nonblank scene and visible overlay checks. |
| Docker Compose | current | Local services | PostgreSQL and Redis dev dependencies. |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| npm workspaces | pnpm workspaces | pnpm is faster/stricter, but npm is simpler and available by default with Node 22. |
| Rapier | Cannon.js | Cannon is simpler but less aligned with modern R3F ecosystem patterns. |
| Socket.IO shell | Raw `ws` shell | Raw WebSocket can wait until profiling says Socket.IO overhead is a problem. |
| Playwright smoke checks | Manual visual QA only | Automated canvas/overlay checks catch blank-scene regressions earlier. |

**Installation:**
```bash
npm install react react-dom three @react-three/fiber @react-three/drei @react-three/rapier zustand socket.io-client
npm install fastify socket.io @fastify/websocket
npm install -D typescript vite vitest playwright eslint prettier @types/node @types/react @types/react-dom @types/three
```
</standard_stack>

<architecture_patterns>
## Architecture Patterns

### System Architecture Diagram

```text
Developer command
  -> npm workspace scripts
      -> apps/web Vite dev server
          -> React app shell
          -> R3F Canvas
              -> Generic test field
              -> Cube avatar primitive
              -> Jeep primitive + physics stub
          -> Debug overlay
      -> apps/server Fastify dev server
          -> /health
          -> mock realtime status
      -> docker compose services
          -> PostgreSQL
          -> Redis

packages/shared
  -> runtime constants, prototype entity names, protocol placeholders
  -> imported by apps/web and apps/server
```

### Recommended Project Structure

```text
apps/
  web/
    src/
      app/          # React shell and providers
      scene/        # R3F canvas, test field, avatar, vehicle, camera
      ui/           # Debug overlay and prototype shell UI
      state/        # Zustand stores
      test/         # web test helpers
  server/
    src/
      index.ts      # Fastify bootstrap
      health.ts     # health/status route
      realtime.ts   # Socket.IO shell/status hooks
packages/
  shared/
    src/
      index.ts
      prototype.ts  # constants/types for Phase 1 entities and metrics
```

### Pattern 1: Thin Runtime Shells
**What:** Build minimal package entry points and scripts first, then layer scene/server features on top.
**When to use:** Greenfield Phase 1 setup where later phases depend on stable command names.

### Pattern 2: Primitive-First 3D Components
**What:** Use Three/R3F primitives and materials to create readable avatar/vehicle silhouettes before importing production assets.
**When to use:** Phase 1 prototype with no final asset pipeline.

### Pattern 3: Testable Debug Metrics
**What:** Keep FPS/entity/chunk/network metrics in a state/store/service that the overlay renders and tests can inspect.
**When to use:** Smoke tests need deterministic selectors even when FPS itself varies.

### Anti-Patterns to Avoid
- **Starting with final art:** delays the runtime proof and fights the user's generic test-field decision.
- **Deep database schema design:** backend persistence is not a Phase 1 deliverable.
- **Client-only hardcoding without shared constants:** creates immediate drift when server/realtime work starts.
- **No automated canvas check:** blank WebGL canvases are common and easy to miss in CLI-only work.
</architecture_patterns>

<dont_hand_roll>
## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| 3D render loop and scene graph | Custom canvas/WebGL engine | Three.js + R3F | Mature rendering, loaders, controls, materials, ecosystem. |
| Physics/collision primitives | Custom collision math | Rapier/R3F Rapier | Avoids fragile bespoke collision behavior. |
| Dev/build pipeline | Custom bundler scripts | Vite | Faster and standard for React apps. |
| Browser smoke automation | Screenshot shell scripts | Playwright | Reliable browser launch, selectors, screenshots, canvas checks. |
| Server HTTP routing | Node `http` manually | Fastify | Better structure and future plugin ecosystem. |
</dont_hand_roll>

<common_pitfalls>
## Common Pitfalls

### Pitfall 1: Runtime Version Drift
**What goes wrong:** Vite install or dev server fails under Node 20.16.0.
**Why it happens:** PATH may still point at the older Node 20 install.
**How to avoid:** Use Node 22.17.0+ and document it in `.nvmrc` and `package.json` engines.
**Warning signs:** Vite engine warnings or `npm run dev` failing before app code runs.

### Pitfall 2: Prototype Looks Good But Is Not Playable
**What goes wrong:** Scene renders but player cannot complete a walk/enter/drive/exit flow.
**Why it happens:** Visual work displaces interaction loop work.
**How to avoid:** Treat the "walk and drive around" loop as a must-have for Phase 1.
**Warning signs:** Static canvas screenshots with no input or vehicle interaction test path.

### Pitfall 3: Mock Backend Becomes Invisible
**What goes wrong:** Web prototype ships without any server/shared foundation, making Phase 2 harder.
**Why it happens:** "Mock backend first" is misread as "no backend."
**How to avoid:** Create server health/realtime shell and shared protocol placeholders without deep persistence.
**Warning signs:** No `apps/server` or `packages/shared` after Phase 1.

### Pitfall 4: Blank Canvas Regressions
**What goes wrong:** Build passes but canvas is blank or WebGL initialization failed.
**Why it happens:** Type checks do not validate rendering.
**How to avoid:** Add Playwright smoke test for canvas existence/nonblank and overlay visibility.
**Warning signs:** No browser smoke check and no screenshot/canvas pixel assertion.
</common_pitfalls>

<code_examples>
## Code Examples

### Fastify Health Route Shape
```typescript
// apps/server/src/health.ts
export function healthPayload() {
  return {
    ok: true,
    service: "the-game-server",
    mode: "prototype"
  };
}
```

### Shared Prototype Constants
```typescript
// packages/shared/src/prototype.ts
export const PROTOTYPE_CHUNKS_LOADED = 1;
export const PROTOTYPE_NETWORK_STATUS = "offline mock";
```

### Debug Overlay Contract
```typescript
type PrototypeMetrics = {
  fps: number;
  entities: number;
  chunksLoaded: number;
  networkStatus: "offline mock" | "connected";
};
```
</code_examples>

<sota_updates>
## State of the Art (2024-2026)

| Old Approach | Current Approach | Impact |
|--------------|------------------|--------|
| React 18 baseline | React 19 with R3F 9 peer compatibility | Use current React/R3F versions together. |
| Node 20.16 local runtime | Node 22.17.0+ local runtime | Avoid Vite 8 engine failures. |
| Manual browser checks | Playwright smoke checks | Catch blank canvas and overlay regressions in CI/local verification. |

**New tools/patterns to consider:**
- Playwright canvas/screenshot smoke tests for WebGL app health.
- Store-backed debug metrics so UI and tests share observable state.

**Deprecated/outdated:**
- Vite 8 on Node 20.16.0: not supported by current Vite engine constraints.
</sota_updates>

<validation_architecture>
## Validation Architecture

Use a layered validation strategy:

1. `npm run typecheck` verifies TypeScript across workspaces.
2. `npm run test` runs Vitest unit/smoke tests for shared constants and server health behavior.
3. `npm run test:e2e` runs Playwright browser smoke checks for app load, visible debug overlay, canvas presence, and nonblank scene.
4. `npm run build` verifies production builds for web/server/shared packages.

Minimum Phase 1 smoke coverage:
- Web page renders `Enter Prototype` or directly loads the prototype scene.
- Canvas exists and contains nonblank pixels.
- Debug overlay contains exact labels `FPS`, `Entities`, `Chunks`, and `Network`.
- Server health endpoint returns a JSON object containing `"ok": true`.
- Shared package exports prototype constants imported by both web and server.
</validation_architecture>

<open_questions>
## Open Questions

1. **Package manager**
   - What we know: npm is available with Node 22.17.0.
   - What's unclear: whether the user prefers pnpm long-term.
   - Recommendation: Use npm workspaces for Phase 1 unless a later explicit preference changes it.

2. **Final deployment target**
   - What we know: Browser-first runtime and local dev services are required.
   - What's unclear: hosting/deployment platform.
   - Recommendation: Do not choose deployment platform in Phase 1.
</open_questions>

<sources>
## Sources

### Primary (HIGH confidence)
- `.planning/phases/TG-01-runtime-and-3d-prototype/01-CONTEXT.md` - locked user decisions.
- `.planning/research/STACK.md` - current stack and version compatibility.
- `.planning/research/ARCHITECTURE.md` - monorepo and client/server/shared structure.
- `assets-inspiration/characters/readme.md` - cube avatar primitive construction.
- `assets-inspiration/vechicles/readme.md` - starter vehicle primitive construction.
- `assets-inspiration/game-menu/readme.md` - dark translucent blue-accent UI direction.

### Secondary (MEDIUM confidence)
- `.planning/research/PITFALLS.md` - phase pitfalls and prevention strategies.
- `.planning/research/SUMMARY.md` - project research synthesis.
</sources>

<metadata>
## Metadata

**Research scope:**
- Core technology: TypeScript, React, Vite, Three.js, R3F, Rapier, Fastify, Socket.IO.
- Ecosystem: npm workspaces, Vitest, Playwright, Docker Compose.
- Patterns: thin shells, primitive-first scene, testable metrics.
- Pitfalls: Node runtime mismatch, visual-only prototype, invisible backend shell, blank canvas regressions.

**Confidence breakdown:**
- Standard stack: HIGH - already researched and compatible with Node 22.
- Architecture: HIGH - greenfield and constrained by roadmap.
- Pitfalls: HIGH - directly relevant to Phase 1.
- Code examples: MEDIUM - illustrative contracts, not copied from official docs.
</metadata>
