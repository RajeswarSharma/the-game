# AGENTS.md

<!-- GSD:project-start source:PROJECT.md -->
## Project

Project name: `the-game`

the-game is a browser-based 3D multiplayer exploration and survival-travel game built around cute cube avatars, off-road vehicles, shared generated worlds, and persistent camps. The core fantasy is: pack your vehicle, travel with friends, explore unknown terrain, survive with limited resources, and decide whether to settle or keep moving.

Canonical source files:
- `requirement.md` - source requirements and MVP acceptance criteria.
- `.planning/PROJECT.md` - living project context and decisions.
- `.planning/REQUIREMENTS.md` - checkable v1 requirements and traceability.
- `.planning/ROADMAP.md` - phase structure and success criteria.
- `.planning/STATE.md` - current workflow position.
- `.planning/research/` - stack, feature, architecture, pitfall, and summary research.

Core value:

Friends can travel together through a performant browser 3D world, survive from their vehicle, discover useful places, and choose whether to settle or keep moving.

Important project constraints:
- Browser-first 3D performance: 30 FPS minimum on mid-range desktop/laptop hardware, 60 FPS target on stronger hardware.
- Server authority for inventory, crafting, resources, fuel, vehicle damage, camp ownership, looting, traps, spawn, and player health.
- Chunked world streaming with persistent generated chunk metadata and player-made changes.
- Shared world shards: players joining the same map share camps, resource state, roads, caves, traps, discoveries, and changes.
- Random first spawn: server-selected valid random locations, not a single fixed starter point; returning players resume from last safe location.
- Asset inspiration folders are reference material, not production runtime asset folders.
<!-- GSD:project-end -->

<!-- GSD:stack-start source:STACK.md -->
## Technology Stack

Target stack from `.planning/research/STACK.md`:

- TypeScript shared across frontend, backend, and shared packages.
- React 19 + Vite 8 for the browser app.
- Three.js + React Three Fiber 9 + Drei for 3D rendering.
- @react-three/rapier for browser-friendly physics.
- Zustand for local client state and TanStack Query for HTTP/server-state cache.
- Node.js/TypeScript backend with Fastify and Socket.IO.
- PostgreSQL for durable state.
- Redis for active sessions, presence, matchmaking, and shard coordination.
- Object storage/CDN for optimized GLB/GLTF, textures, and world assets.

Setup warning:

Vite 8 requires Node 20.19+ or 22.12+. This shell reported Node v20.16.0 during initialization, so Phase 1 must upgrade Node before scaffolding the app.
<!-- GSD:stack-end -->

<!-- GSD:conventions-start source:CONVENTIONS.md -->
## Conventions

Conventions are not yet established in code because this is a greenfield project.

Default conventions until code exists:
- Prefer a TypeScript workspace with `apps/web`, `apps/server`, and `packages/shared`.
- Put shared protocol, domain, item, recipe, and chunk schemas in `packages/shared`.
- Keep scene/canvas code separate from DOM UI/HUD code.
- Keep realtime transport separate from authoritative game services.
- Keep durable truth in PostgreSQL; use Redis for active/transient state.
- Do not put production runtime assets in `assets-inspiration/`.
<!-- GSD:conventions-end -->

<!-- GSD:architecture-start source:ARCHITECTURE.md -->
## Architecture

Architecture direction from `.planning/research/ARCHITECTURE.md`:

```text
Browser Client
  React UI + R3F Scene + Local Prediction
  Chunk Cache + Asset Cache + HUD/Menu/Inventory
        |
        | HTTPS API + Realtime Events
        v
Node/TypeScript Game Backend
  API Server + Realtime Gateway + Authoritative Game Services
  Party/Presence + Interest Management + Command Validation
        |
        +--> PostgreSQL: durable users, worlds, chunks, inventories, camps, vehicles
        +--> Redis: sessions, presence, shard room state, pub/sub, matchmaking
        +--> Object Storage/CDN: optimized runtime assets
```

Required patterns:
- Server-authoritative gameplay commands for inventory, crafting, fuel, repairs, resources, camp placement, looting, traps, player health, and spawn.
- Chunked world state with stored seed, biome, generation version, landmarks, roads, caves, oil pits, resources, and player changes.
- Spatial interest management so clients only receive nearby dynamic entities.
- Runtime assets live under a production path such as `public/assets` or `src/assets`; `assets-inspiration/` stays reference-only.
<!-- GSD:architecture-end -->

<!-- GSD:skills-start source:skills/ -->
## Project Skills

No project-local skills found yet. Add skills to any of `.codex/skills/`, `.agents/skills/`, `.cursor/skills/`, or `.github/skills/` with a `SKILL.md` index file when reusable project-specific workflows emerge.
<!-- GSD:skills-end -->

<!-- GSD:workflow-start source:GSD defaults -->
## GSD Workflow Enforcement

Before file-changing work, read `.planning/STATE.md`, `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, and `.planning/ROADMAP.md`.

Use these entry points:
- `$gsd-discuss-phase 1` to gather context and clarify Phase 1 approach.
- `$gsd-plan-phase 1` to create the Phase 1 implementation plan.
- `$gsd-ui-phase 1` when Phase 1 needs a UI/design contract.
- `$gsd-execute-phase 1` after Phase 1 planning is approved or auto-approved.

Do not make direct repo edits outside a GSD workflow unless the user explicitly asks to bypass it.

Asset-inspiration rule:
- Character work must read `assets-inspiration/characters/readme.md`.
- Vehicle work must read `assets-inspiration/vechicles/readme.md` and preserve the existing `vechicles` spelling.
- Game menu, HUD, and UI work must read `assets-inspiration/game-menu/readme.md`.
- Terrain, caves, landmarks, and biome work must read `assets-inspiration/terrain/readme.md`.
- Camp and village work must read `assets-inspiration/camp-and-villages/readme.md`.
- Resource, inventory, crafting, and item work must read `assets-inspiration/resources/readme.md`.
<!-- GSD:workflow-end -->

<!-- GSD:profile-start -->
## Developer Profile

> Profile not yet configured. Run `$gsd-profile-user` to generate your developer profile.
> This section is managed by `generate-claude-profile`; do not edit manually.
<!-- GSD:profile-end -->
