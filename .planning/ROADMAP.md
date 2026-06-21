# Roadmap: the-game

## Overview

The roadmap builds the MVP alpha from a playable browser 3D prototype into the first full vertical slice: friends enter a shared generated world, drive together, stream chunks, discover caves/oil/resources, survive with inventories and crafting, build persistent camps, encounter loot/traps, and complete a closed playtest with browser performance verified.

## Phases

**Phase Numbering:**

- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

- [x] **Phase 1: Runtime And 3D Prototype** - Establish supported tooling, app/server shells, basic scene, avatar movement, vehicle physics stub, and performance instrumentation. (completed 2026-06-21)
- [ ] **Phase 2: Multiplayer And Authority Foundation** - Add profiles, shared protocols, realtime sessions, parties, presence, and server-authoritative command boundaries.
- [ ] **Phase 3: Shared World Generation And Streaming** - Build persisted chunks, three MVP biomes, chunk streaming, interest management, and random valid spawning.
- [ ] **Phase 4: Vehicle Travel And Sync** - Turn the starter vehicle into the central multiplayer travel object with seats, fuel, durability, cargo, ownership, recovery, and sync.
- [ ] **Phase 5: Resources, Survival, Inventory, And Crafting** - Add gatherable resources, food/health, inventory, cargo transfers, and validated recipes.
- [ ] **Phase 6: Discovery, Caves, Mining, And Oil** - Add landmarks/discovery records, caves, mining nodes, cave lighting, rare loot chances, and oil pit refueling.
- [ ] **Phase 7: Camp Building And Persistence** - Add persistent camps, camp structures, storage, permissions, decay, placement rules, and craftable camp items.
- [ ] **Phase 8: Looting, Traps, Fairness, And Moderation** - Add other-player camp discovery, looting, trap types, anti-grief rules, offline/friends-world decisions, and telemetry.
- [ ] **Phase 9: UI, HUD, Menus, And Asset Pipeline** - Build required screens, HUD, inventory/crafting/build UIs, and production asset handling from inspiration guides.
- [ ] **Phase 10: MVP Alpha Hardening And Playtest** - Verify performance, asset delivery, spatial networking, full vertical slice, and acceptance criteria for closed playtest.

## Phase Details

### Phase 1: Runtime And 3D Prototype

**Goal**: A developer can run the supported stack and a player can enter a basic 3D world, move a cube avatar, see camera/terrain/physics behavior, and inspect performance metrics.
**Depends on**: Nothing (first phase)
**Requirements**: [SETUP-01, SETUP-02, SETUP-03, SETUP-04, SETUP-05, SCENE-01, SCENE-02, SCENE-03, SCENE-04, SCENE-05, AVTR-01, PERF-01]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Developer can start frontend, backend, PostgreSQL, and Redis locally under a Vite-supported Node version.
  2. Player can enter a browser scene, move a cube avatar, and see basic terrain through an exploration camera.
  3. Scene includes a vehicle/physics prototype stub sufficient to guide Phase 4.
  4. Performance instrumentation shows FPS, entity count, loaded chunks placeholder, and network activity placeholder.

**Plans**: 5 plans

Plans:
**Wave 1**

- [x] 01-01: Runtime, workspace, Node upgrade, frontend/backend/shared package scaffolding

**Wave 2** *(blocked on Wave 1 completion)*

- [x] 01-02: Local PostgreSQL/Redis development services and environment configuration
- [x] 01-03: R3F scene, terrain blockout, camera, lighting, and render loop baseline

**Wave 3** *(blocked on Wave 2 completion)*

- [x] 01-04: Cube avatar movement, collision, and primitive physics/vehicle prototype hooks

**Wave 4** *(blocked on Wave 3 completion)*

- [x] 01-05: Performance instrumentation and technical prototype smoke tests

### Phase 2: Multiplayer And Authority Foundation

**Goal**: Players can create profiles, party up, join the same session, see each other move, and use server-validated realtime protocols.
**Depends on**: Phase 1
**Requirements**: [AVTR-02, ACCT-01, ACCT-02, BACK-01, BACK-02, MP-01, MP-02, MP-03, MP-04, MP-06, MP-07, MP-08]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Player profile and avatar choice persist through backend storage.
  2. Player can create or join a party and enter the same world/session as friends.
  3. Two browser clients see each other move in real time with presence and shard membership tracked.
  4. Realtime events use shared typed schemas and server-validated command boundaries.

**Plans**: 5 plans

Plans:

- [ ] 02-01: Profile, avatar persistence, and core database schema
- [ ] 02-02: Shared protocol schemas and server-authoritative command envelope
- [ ] 02-03: Realtime gateway, presence, sessions, shard rooms, and reconnect cleanup
- [ ] 02-04: Party create/invite/join flow, party markers, chat, and emotes
- [ ] 02-05: Multiplayer movement synchronization and two-client verification

### Phase 3: Shared World Generation And Streaming

**Goal**: The world becomes a persisted shared shard made of streamable generated chunks with valid random spawning and spatial update filtering.
**Depends on**: Phase 2
**Requirements**: [WORLD-01, WORLD-02, WORLD-03, WORLD-04, WORLD-05, WORLD-06, WORLD-07, WORLD-08, WORLD-09, SPAWN-01, SPAWN-02, SPAWN-03, SPAWN-04]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Backend generates or loads persisted chunks with seed, biome, terrain metadata, landmarks, roads, caves, oil pits, resources, and player-change slots.
  2. Client streams current/nearby chunks, preloads travel direction, and unloads/downgrades distant chunks.
  3. Players joining the same map see consistent shared chunk state.
  4. First spawn is random, valid, not forced to a common starter point, and returning players resume from last safe location.
  5. Realtime updates are scoped to nearby dynamic entities.

**Plans**: 5 plans

Plans:

- [ ] 03-01: World shard, chunk coordinate, generation metadata, and persistence schema
- [ ] 03-02: MVP biome generator for forest, desert/dry valley, and rocky mountain/cave regions
- [ ] 03-03: Client chunk request, cache, preload, unload, and downgrade pipeline
- [ ] 03-04: Server random spawn selection, safety validation, and last-safe-location persistence
- [ ] 03-05: Spatial interest management for nearby entities and shared-state verification

### Phase 4: Vehicle Travel And Sync

**Goal**: The starter off-road vehicle supports the central travel loop for one or more party members.
**Depends on**: Phase 3
**Requirements**: [MP-05, VEH-01, VEH-02, VEH-03, VEH-04, VEH-05, VEH-06, VEH-07, VEH-08, VEH-09, VEH-10]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Player can enter, drive, exit, and recover the starter off-road vehicle.
  2. Party members can occupy seats and ride together or travel in convoy.
  3. Vehicle fuel, durability, cargo, ownership, repair, and recovery persist and sync for nearby players.
  4. Vehicle refueling is ready to connect to oil pit interactions from Phase 6.

**Plans**: 5 plans

Plans:

- [ ] 04-01: Starter vehicle model, controls, camera transitions, enter/exit, and recovery
- [ ] 04-02: Driver/passenger seat state and party ride/convoy behavior
- [ ] 04-03: Vehicle fuel, durability, damage, repair, and ownership services
- [ ] 04-04: Vehicle cargo persistence and inventory transfer hooks
- [ ] 04-05: Multiplayer vehicle synchronization, interpolation, and desync tests

### Phase 5: Resources, Survival, Inventory, And Crafting

**Goal**: Players can gather core resources, manage inventory/cargo, and craft survival/vehicle items through server-validated rules.
**Depends on**: Phase 4
**Requirements**: [RES-01, RES-02, RES-03, RES-04, RES-05, INV-01, INV-02, SURV-01, CRAFT-01, CRAFT-02, CRAFT-03, CRAFT-04]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Player can gather food, wood/fiber, stone, common minerals, oil/fuel, and scrap from world nodes.
  2. Player inventory and vehicle cargo persist and support item transfer.
  3. Food/health survival state updates without making travel punitive.
  4. Server validates crafting for cooked food, repair kits, and fuel containers.

**Plans**: 5 plans

Plans:

- [ ] 05-01: Item taxonomy, stack rules, inventory persistence, and capacity constraints
- [ ] 05-02: Resource node interactions and server-validated gathering
- [ ] 05-03: Vehicle cargo transfer and persistence
- [ ] 05-04: Food/health survival loop tuned for light but meaningful decisions
- [ ] 05-05: Crafting recipe engine for cooked food, repair kits, and fuel containers

### Phase 6: Discovery, Caves, Mining, And Oil

**Goal**: Travel reveals meaningful destinations: landmarks, caves, mineral nodes, oil pits, and discovery records.
**Depends on**: Phase 5
**Requirements**: [DISC-01, DISC-02, CAVE-01, CAVE-02, CAVE-03, CAVE-04, CAVE-05, CAVE-06, OIL-01, OIL-02]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Player can discover and persist landmarks, caves, oil pits, resources, and camps.
  2. Player can enter and exit an interior cave from the open world.
  3. Cave includes mineable mineral nodes, darkness/lighting challenge, and rare loot chances.
  4. Player can refuel or collect fuel from oil pits through server-validated interactions.

**Plans**: 4 plans

Plans:

- [ ] 06-01: Discovery records, map markers, and landmark/resource/camp discovery hooks
- [ ] 06-02: Cave entrances, cave interior scene, entry/exit transitions, and valid return positions
- [ ] 06-03: Cave mining nodes, lighting challenge, and rare loot chance logic
- [ ] 06-04: Oil pit placement, fuel collection, and vehicle refueling integration

### Phase 7: Camp Building And Persistence

**Goal**: Players can build persistent camps that support storage, crafting, permissions, decay, and valid placement.
**Depends on**: Phase 6
**Requirements**: [INV-03, CRAFT-05, CAMP-01, CAMP-02, CAMP-03, CAMP-04, CAMP-05, CAMP-06, CAMP-07, CAMP-09, CAMP-10, CAMP-11, CAMP-12]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Player can craft and place camp marker/beacon, campfire, shelter, storage, fuel storage, crafting station, and barricade.
  2. Camp objects and camp storage persist after logout.
  3. Camps enforce owner/party permissions and decay rules.
  4. Placement rules prevent blocking caves, spawn areas, major roads, and landmarks.

**Plans**: 5 plans

Plans:

- [ ] 07-01: Camp entity model, ownership, permissions, and persistence
- [ ] 07-02: Camp item recipes and placement preview/validation
- [ ] 07-03: Campfire, shelter, storage, fuel storage, crafting station, and barricade structures
- [ ] 07-04: Camp storage inventory and item transfer
- [ ] 07-05: Camp decay, maintenance, and blocked-zone placement rules

### Phase 8: Looting, Traps, Fairness, And Moderation

**Goal**: Other players' camps become interesting discoveries without turning the world into a griefing system.
**Depends on**: Phase 7
**Requirements**: [CAMP-08, LOOT-01, LOOT-02, LOOT-03, LOOT-04, LOOT-05, TRAP-01, TRAP-02, TRAP-03, TRAP-04, FAIR-01, FAIR-02, FAIR-03, MOD-01]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Player can discover another camp and interact with unlocked, locked, abandoned, or decayed camp objects.
  2. Trip trap, noise alarm, and damage trap work with server-side trigger validation.
  3. Trap stacking, spawn-adjacent griefing, and offline camp exposure are constrained by explicit rules.
  4. Basic telemetry captures chat/reports, suspicious resource or loot changes, and camp/trap grief signals.

**Plans**: 5 plans

Plans:

- [ ] 08-01: Other-player camp discovery and lootable container states
- [ ] 08-02: Locked storage, timed/tool-gated access, and partial resource damage
- [ ] 08-03: Trip trap, noise alarm, and damage trap placement/trigger systems
- [ ] 08-04: Anti-grief rules for trap stacking, spawn-adjacent safety, offline camp protection, and friends/private world affordance
- [ ] 08-05: Basic moderation and telemetry pipeline for alpha

### Phase 9: UI, HUD, Menus, And Asset Pipeline

**Goal**: Players can use all required screens and HUD surfaces, and implementation follows the cube-world inspiration while separating reference assets from production assets.
**Depends on**: Phase 8
**Requirements**: [UI-01, UI-02, UI-03, UI-04, UI-05, UI-06, UI-07, UI-08, UI-09, UI-10, UI-11, ASSET-01, ASSET-02]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Loading, login/profile, avatar selection, main menu, party, inventory, cargo, crafting, camp building, and settings screens exist.
  2. HUD shows health, food, fuel, vehicle durability, current item/tool, interaction prompt, compass or minimap, and party indicators.
  3. UI follows the dark translucent, electric-blue-accented game-menu inspiration without blocking core gameplay visibility.
  4. Production assets live in runtime asset paths and related inspiration guides are referenced before asset/UI work.

**Plans**: 5 plans

Plans:

- [ ] 09-01: Loading, login/profile, avatar selection, main menu, and party screens
- [ ] 09-02: In-game HUD, compass/minimap, prompts, hotbar/status panels, and party indicators
- [ ] 09-03: Inventory, vehicle cargo, crafting, and camp building screens
- [ ] 09-04: Settings screen and accessibility/performance options
- [ ] 09-05: Production asset pipeline, runtime asset paths, and inspiration-reference enforcement

### Phase 10: MVP Alpha Hardening And Playtest

**Goal**: The vertical slice meets acceptance criteria with performance, spatial networking, asset delivery, persistence, and closed playtest readiness verified.
**Depends on**: Phase 9
**Requirements**: [PERF-02, PERF-03, PERF-04, PERF-05, PERF-06, QA-01, QA-02]
**UI hint**: yes
**Success Criteria** (what must be TRUE):

  1. Game sustains 30 FPS minimum on mid-range desktop/laptop MVP scenarios and targets 60 FPS on stronger hardware.
  2. LOD/distant rendering, compressed models/textures, CDN/object-storage delivery path, and spatial networking are verified.
  3. 2-6 player closed playtest scenario covers browser entry, multiplayer, vehicle, biomes, caves, resources, crafting, camps, looting, traps, persistence, and backend validation.
  4. All 13 MVP acceptance criteria from `requirement.md` are explicitly checked.

**Plans**: 5 plans

Plans:

- [ ] 10-01: Browser performance profiling, LOD/fog/impostor pass, and FPS budget fixes
- [ ] 10-02: Asset compression, CDN/object-storage path, and loading optimization
- [ ] 10-03: Spatial networking, shard load, persistence, reconnect, and data-integrity tests
- [ ] 10-04: Full vertical slice UAT and acceptance criteria verification
- [ ] 10-05: Closed playtest prep, moderation review, bug triage, and alpha readiness report

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 8 -> 9 -> 10

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Runtime And 3D Prototype | 5/5 | Complete   | 2026-06-21 |
| 2. Multiplayer And Authority Foundation | 0/5 | Not started | - |
| 3. Shared World Generation And Streaming | 0/5 | Not started | - |
| 4. Vehicle Travel And Sync | 0/5 | Not started | - |
| 5. Resources, Survival, Inventory, And Crafting | 0/5 | Not started | - |
| 6. Discovery, Caves, Mining, And Oil | 0/4 | Not started | - |
| 7. Camp Building And Persistence | 0/5 | Not started | - |
| 8. Looting, Traps, Fairness, And Moderation | 0/5 | Not started | - |
| 9. UI, HUD, Menus, And Asset Pipeline | 0/5 | Not started | - |
| 10. MVP Alpha Hardening And Playtest | 0/5 | Not started | - |

## Coverage

- v1 requirements: 117 total
- Mapped to phases: 117
- Unmapped: 0
- Total plans: 49

---
*Roadmap created: 2026-06-21 after initial requirements definition*
