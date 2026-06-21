# Phase 1: Runtime And 3D Prototype - Context

**Gathered:** 2026-06-21
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 1 delivers the project runtime foundation and the first tiny playable browser 3D prototype. It must prove a developer can run the supported stack and a player can enter a browser scene, move a cube avatar, see basic terrain through a third-person camera, interact with a recognizable starter-vehicle stub, and view performance instrumentation. It does not implement real multiplayer, real chunk streaming, durable gameplay persistence, resource systems, caves, camps, looting, or final asset polish.

</domain>

<decisions>
## Implementation Decisions

### Prototype Depth
- **D-01:** Build a playable slice, not just a scaffold. Phase 1 should produce a tiny walk-and-drive prototype that proves movement, camera, terrain, vehicle stub, and metrics.
- **D-02:** The prototype should feel cohesive enough that a player can load it, move around, and understand the core exploration direction, while keeping all gameplay systems outside Phase 1 as stubs or placeholders.

### First Scene Shape
- **D-03:** Use a generic test field for Phase 1. The first terrain should be plain ground with simple boxes, lights, and physics probes instead of a Cube Wanderers forest valley blockout or cinematic showcase.
- **D-04:** The generic scene should still leave clear extension points for Phase 3 terrain/chunk work, but it must not spend Phase 1 time on authored biome art.

### Avatar And Vehicle Fidelity
- **D-05:** Use recognizable primitive silhouettes. The avatar should read as a cube character and the vehicle should read as a starter jeep/off-road vehicle using primitive geometry, but both should remain low-detail and procedural.
- **D-06:** Avoid near-final art polish. Shape readability matters; final textures, optimized GLB assets, customization, and production asset pipeline belong to later phases.

### Backend And Local Infra Strictness
- **D-07:** Mock backend first. Prioritize the frontend scene coming online while still creating backend and shared-package shells.
- **D-08:** Phase 1 should include minimal Fastify/server and shared package entry points, but real profile/session/gameplay persistence can wait. PostgreSQL and Redis setup may be present as local infrastructure scaffolding without deep schema or gameplay integration.

### Performance Instrumentation
- **D-09:** Include a lightweight in-app/debug overlay showing FPS, entity count, loaded chunk placeholder count, and network activity placeholder status.
- **D-10:** Include smoke checks for canvas/nonblank scene and basic threshold checks. Do not require full production-grade automated performance gates yet.

### the agent's Discretion
- The planner may choose exact package manager/workspace mechanics if they satisfy the stack constraints and are documented.
- The planner may choose exact primitive dimensions and colors for the generic field, cube avatar, and starter jeep silhouette, as long as they are readable and consistent with `assets-inspiration/`.
- The planner may choose exact test tooling details within the researched stack, favoring Vitest and Playwright where applicable.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Project Scope
- `.planning/PROJECT.md` — Living project context, core value, constraints, and key decisions.
- `.planning/REQUIREMENTS.md` — Phase 1 requirement IDs and traceability.
- `.planning/ROADMAP.md` — Phase 1 goal, success criteria, and planned plan breakdown.
- `.planning/STATE.md` — Current project state and blocker notes.
- `requirement.md` — Original canonical requirements and MVP acceptance criteria.

### Research
- `.planning/research/STACK.md` — Target stack, exact versions, Node/Vite compatibility warning, installation guidance.
- `.planning/research/SUMMARY.md` — Research synthesis and roadmap implications.
- `.planning/research/ARCHITECTURE.md` — Recommended app/server/shared architecture and data flow.
- `.planning/research/PITFALLS.md` — Phase 1 pitfalls: runtime mismatch, unproven travel loop, late performance measurement.

### Asset Inspiration
- `assets-inspiration/readme.md` — Global cube/voxel art direction and subfolder routing.
- `assets-inspiration/characters/readme.md` — Cube avatar construction and style guidance.
- `assets-inspiration/vechicles/readme.md` — Starter jeep/off-road vehicle silhouette guidance; preserve `vechicles` spelling.
- `assets-inspiration/terrain/readme.md` — Terrain style guidance for future phases; Phase 1 uses a generic test field only.
- `assets-inspiration/game-menu/readme.md` — HUD/menu visual direction for performance overlay styling if a visible overlay is built.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- No application code exists yet.
- `assets-inspiration/` contains reference PNGs and implementation-readable guides. These are source references, not runtime assets.

### Established Patterns
- Greenfield repository with GSD planning docs already committed.
- Project guide exists at `AGENTS.md`.
- Runtime stack is TypeScript monorepo-oriented: `apps/web`, `apps/server`, `packages/shared`.

### Integration Points
- New work should create the initial app/server/shared workspace.
- `apps/web` should own the Vite/React/R3F scene and overlay.
- `apps/server` should own the minimal Fastify/realtime shell.
- `packages/shared` should own early protocol/domain constants used by both sides.

</code_context>

<specifics>
## Specific Ideas

- The first scene is deliberately a generic test field, not the branded forest valley. Use ground, simple blocks, lights, physics probes, and a vehicle area.
- The avatar should be cube-like and the starter vehicle should be jeep-like, but both should be primitive geometry rather than final assets.
- The visible prototype should prove "walk and drive around" before Phase 2 multiplayer or Phase 3 chunks.

</specifics>

<deferred>
## Deferred Ideas

- Cube Wanderers-style forest valley blockout — belongs in terrain/world presentation work after the generic test field proves the runtime.
- Cinematic scene composition — defer until the scene, camera, movement, vehicle, and performance path are stable.
- Near-final avatar/vehicle art, GLB assets, customization, and production asset pipeline — defer to later UI/asset phases.
- Real profile/session/gameplay persistence — defer to Phase 2+.

</deferred>

---

*Phase: 1-Runtime And 3D Prototype*
*Context gathered: 2026-06-21*
