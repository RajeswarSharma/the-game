# the-game

## What This Is

the-game is a browser-based 3D multiplayer exploration and survival-travel game built around cute cube avatars, off-road vehicles, shared worlds, and persistent camps. Players travel with friends through procedurally generated, streamable terrain chunks, discover caves, oil pits, resources, landmarks, and other players' camps, then decide whether to settle, loot, repair, craft, or keep moving.

The source requirements live in `requirement.md`. Visual and UX direction comes from `assets-inspiration/`, whose subfolder guides must be read before implementing related characters, terrain, vehicles, camps, resources, or menu/HUD work.

## Core Value

Friends can travel together through a performant browser 3D world, survive from their vehicle, discover useful places, and choose whether to settle or keep moving.

## Requirements

### Validated

- Phase 1 validated the runtime and 3D prototype foundation: Node 22 workspace, React/Vite web app, TypeScript server shell, shared prototype constants, PostgreSQL/Redis local services, rendered R3F scene, cube avatar, primitive vehicle/physics stub, and FPS/entity/chunk/network instrumentation.

### Active

- [ ] Browser-based 3D world runs with React, Three.js, React Three Fiber, chunked terrain loading, and browser-safe performance targets.
- [ ] Players can use cute cube avatars with basic movement, camera behavior, and readable role/customization direction from `assets-inspiration/characters`.
- [ ] Players can create or join multiplayer parties, see friends in real time, ride together, and coordinate through party markers plus basic chat or emotes.
- [ ] Players can use one starter off-road vehicle with seats, fuel, durability, cargo, refueling, repair, ownership, and recovery if stuck.
- [ ] The world includes at least grassland/forest, desert/dry valley, and rocky mountain/cave terrain with roads and off-road traversal.
- [ ] World data is generated and streamed by chunks or regions, persisted by world ID and chunk coordinates, and loaded/unloaded around the player instead of all at once.
- [ ] Shared world shards preserve camps, resource state, discovered areas, traps, roads, caves, and player-made changes for all players on the same map.
- [ ] New players receive server-selected random valid spawn locations, with safety validation but no forced common starter point.
- [ ] Players can discover cave entrances, enter cave interiors, deal with darkness or lighting constraints, mine minerals, and find rare loot chances.
- [ ] Players can discover oil pits and use them to refuel vehicles through server-validated resource logic.
- [ ] Players can gather food, wood or plant fiber, stone, common minerals, oil/fuel, and scrap parts.
- [ ] Players can manage player inventory, vehicle cargo, and camp storage inventories.
- [ ] Players can craft cooked food, repair kits, fuel containers, campfires, tents or shelter, storage boxes, basic traps, barricades, and crafting stations.
- [ ] Players can build persistent camps with campfire, shelter, storage, fuel storage, crafting station, barricade, trap, and marker/beacon structures.
- [ ] Camps support ownership, party permissions, decay, locked storage, placement rules, and restrictions that prevent blocking caves, spawns, and major landmarks.
- [ ] Players can discover other camps, loot unlocked or abandoned containers, damage some camp objects for partial resources, and encounter basic traps.
- [ ] The server is authoritative for inventory, crafting, resource collection, fuel usage, vehicle damage, camp ownership, looting, traps, and player health.
- [ ] Backend persistence covers players, profiles, avatars, vehicles, inventories, items, world shards, region chunks, resource nodes, camps, structures, containers, traps, parties, and discoveries.
- [ ] MVP screens include loading, login/profile, avatar selection, main menu, party, HUD, inventory, vehicle cargo, crafting, camp building, and settings.
- [ ] HUD shows health, food, fuel, vehicle durability, current item/tool, interaction prompt, compass or minimap, and party indicators.
- [ ] MVP alpha supports 2-6 player parties, 16-32 player world shards, performance optimization, basic moderation, and closed playtest readiness.

### Out of Scope

- Infinite universe-scale generation - MVP uses streamable procedural regions/chunks, not an unbounded universe.
- Full village simulation - camps and simple settlements matter first; complex simulation is beyond MVP.
- Complex NPC systems - discovery, parties, vehicles, camps, and resources are the first gameplay contract.
- Advanced combat - light survival, traps, looting, and grief prevention are more important for MVP.
- Full player economy - resource and loot validation comes first; markets can wait.
- Voice chat - basic chat or emotes are sufficient for MVP coordination.
- Mobile browser support - performance target is modern desktop/laptop browsers first.
- Large MMO-scale player counts - MVP target is 16-32 players per shard.
- Advanced weather survival - food, fuel, durability, caves, and camp decisions are enough for MVP.
- User-generated terrain - generated world chunks are server-controlled.

## Context

- The working project name is `the-game`; the inspiration boards use the Cube Wanderers visual language.
- The product fantasy is: pack your vehicle, travel with friends, explore unknown terrain, survive with limited resources, and decide whether to settle or keep moving.
- Travel is the main loop. The roadmap should keep players moving instead of over-investing early in static bases.
- Survival must stay light but meaningful. Food, fuel, vehicle durability, crafting, inventory, and repairs should create decisions without tedious punishment.
- Camps create stories. Player-made camps persist, decay, expose loot/traps, and become world discoveries for other players.
- The first vertical slice should prove one polished world region, one avatar style, one vehicle, 2-6 friends, one cave, one oil pit, a few resources, food/fuel, crafting, one persistent camp, one trap, and basic looting.
- Asset inspiration folders are requirements context, not production asset folders. Runtime assets should later live under a production path such as `public/assets` or `src/assets`.
- Preserve the existing `assets-inspiration/vechicles` folder spelling when linking or scripting against that path.

## Constraints

- **Frontend stack**: React, Three.js, React Three Fiber, Drei, browser physics, and WebSocket client - required by `requirement.md`.
- **Backend stack**: Node.js/TypeScript real-time backend, WebSocket server, API for accounts/profile/inventory, PostgreSQL, Redis, and object storage/CDN - required by `requirement.md`.
- **Performance**: Minimum 30 FPS on mid-range desktop/laptop hardware, 60 FPS target on stronger hardware.
- **Streaming**: Client loads current chunk, nearby chunks, and a small cache only; it must preload movement direction and unload/downgrade distant chunks.
- **Networking**: Spatial interest management is required so clients only receive nearby dynamic entities.
- **Persistence**: Generated chunk data, player changes, vehicle state, inventory, camp state, and last safe player location persist after logout.
- **Security/fairness**: Server validates resource, inventory, fuel, crafting, camp, loot, trap, vehicle damage, and spawn actions.
- **Spawn design**: First spawn is random within valid regions, not a single fixed starter spawn, while avoiding unfair/invalid positions.
- **Art direction**: Cube/voxel style with readable silhouettes, chunky vehicles, modular camps, dark translucent blue-accent UI, and bright friendly terrain.

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use `requirement.md` as source of truth | User clarified the markdown file is the canonical requirements document | Pending |
| Initialize as greenfield | No existing app code or package files are present | Pending |
| Use fine-grained phases | User selected fine granularity for the GSD workflow | Pending |
| Track planning docs in git | User selected Git Tracking = Yes | Pending |
| Keep research, plan check, and verifier enabled | User selected all quality workflow agents/checks | Pending |
| Build browser-first with React and Three.js | Requirement explicitly calls for React + Three.js and browser performance | Pending |
| Make server authoritative for gameplay state | Prevents inventory, fuel, loot, trap, spawn, and camp manipulation | Pending |
| Treat asset inspiration as implementation context | Requirement mandates reading relevant inspiration guides before related work | Pending |
| Keep Phase 1 movement and metrics local-only | Runtime prototype should not imply multiplayer authority before Phase 2 | Validated in Phase 1 |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `$gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `$gsd-complete-milestone`):
1. Full review of all sections
2. Core Value check - still the right priority?
3. Audit Out of Scope - reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-06-21 after Phase 1 completion*
