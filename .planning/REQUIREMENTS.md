# Requirements: the-game

**Defined:** 2026-06-21
**Core Value:** Friends can travel together through a performant browser 3D world, survive from their vehicle, discover useful places, and choose whether to settle or keep moving.

## v1 Requirements

Requirements for the MVP alpha. Each requirement maps to exactly one roadmap phase.

### Foundation

- [x] **SETUP-01**: Developer can run the project with a Node version supported by Vite 8.
- [x] **SETUP-02**: Developer can start a React + Vite + TypeScript web app.
- [x] **SETUP-03**: Developer can start a Node.js + TypeScript backend with HTTP and realtime entry points.
- [x] **SETUP-04**: Client and server share typed protocol, domain, item, recipe, and chunk schemas.
- [x] **SETUP-05**: Developer can run local PostgreSQL and Redis services for persistence and active session state.

### 3D Scene And Avatar

- [x] **SCENE-01**: Player can open the game in a browser and enter a 3D world.
- [x] **SCENE-02**: Player can see and traverse a basic terrain region.
- [x] **SCENE-03**: Player has a third-person camera suitable for exploration and driving.
- [x] **SCENE-04**: Player can move a cube avatar with collision against terrain and objects.
- [x] **SCENE-05**: Physics supports basic player, terrain, and vehicle prototype interactions.
- [x] **AVTR-01**: Player can appear as a cute cube avatar consistent with `assets-inspiration/characters`.
- [ ] **AVTR-02**: Player can select an avatar style and have that choice persist on the profile.

### Accounts, Multiplayer, And Authority

- [ ] **ACCT-01**: Player can create or use a profile to enter a world.
- [ ] **ACCT-02**: Player profile persists avatar selection, current world, and last safe location references.
- [ ] **BACK-01**: Server validates authoritative gameplay commands instead of trusting client mutations.
- [ ] **BACK-02**: Backend persists core entities for users, profiles, avatars, vehicles, inventories, worlds, chunks, resources, camps, traps, parties, and discoveries.
- [ ] **MP-01**: Player can create a party.
- [ ] **MP-02**: Player can invite or join friends in a party.
- [ ] **MP-03**: Party members can join the same world/session.
- [ ] **MP-04**: Players can see friends move in real time.
- [ ] **MP-05**: Party members can ride together in the same vehicle or convoy.
- [ ] **MP-06**: Party members can see shared party markers.
- [ ] **MP-07**: Players can use basic chat or emotes.
- [ ] **MP-08**: Server tracks active presence, sessions, shard membership, and party membership.

### World Generation, Streaming, And Spawn

- [ ] **WORLD-01**: Game supports a shared world shard model where players on the same map share persistent world state.
- [ ] **WORLD-02**: Game represents world space with chunk or region coordinates.
- [ ] **WORLD-03**: Generated chunks store world ID, chunk coordinates, seed, biome type, and generation version.
- [ ] **WORLD-04**: MVP world includes grassland/forest, desert/dry valley, and rocky mountain/cave region terrain.
- [ ] **WORLD-05**: Backend can generate or load chunk data for current and nearby player positions.
- [ ] **WORLD-06**: Client requests current and nearby chunks, preloads direction of travel, and unloads or downgrades distant chunks.
- [ ] **WORLD-07**: Chunk data stores terrain metadata, landmarks, roads/paths, cave entrances, oil pits, resource nodes, camps, traps, containers, and player-made changes.
- [ ] **WORLD-08**: Camps, resource state, discovered areas, traps, roads, caves, and player-made changes remain consistent for all players on the same shared map.
- [ ] **WORLD-09**: Realtime networking only sends nearby dynamic entities to each client.
- [ ] **SPAWN-01**: Server chooses a first spawn location randomly within valid spawn regions.
- [ ] **SPAWN-02**: Spawn validation prevents spawning inside rocks, under terrain, inside locked camps, inside traps, deep inside caves, in water/lava, on steep cliffs, or directly inside hazards.
- [ ] **SPAWN-03**: Random spawning supports players starting far apart without forcing a shared starter point.
- [ ] **SPAWN-04**: Returning players resume from their persisted last safe location instead of receiving a new random spawn.

### Vehicle Travel

- [ ] **VEH-01**: Player can find or start with one starter off-road vehicle.
- [ ] **VEH-02**: Player can enter, drive, and exit the vehicle.
- [ ] **VEH-03**: Vehicle supports one driver seat and passenger seats.
- [ ] **VEH-04**: Vehicle has a fuel meter and consumes fuel while used.
- [ ] **VEH-05**: Player can refuel the vehicle at oil pits or from fuel containers.
- [ ] **VEH-06**: Vehicle has durability, can take damage, and can be repaired using gathered resources.
- [ ] **VEH-07**: Vehicle has cargo storage that persists.
- [ ] **VEH-08**: Vehicle ownership persists.
- [ ] **VEH-09**: Player can recover the vehicle if it becomes stuck.
- [ ] **VEH-10**: Vehicle movement, seats, fuel, durability, and cargo remain synchronized for nearby players.

### Resources, Inventory, Survival, And Crafting

- [ ] **RES-01**: Player can collect food.
- [ ] **RES-02**: Player can collect wood or plant fiber.
- [ ] **RES-03**: Player can collect stone and common minerals.
- [ ] **RES-04**: Player can collect oil or fuel.
- [ ] **RES-05**: Player can collect scrap parts.
- [ ] **INV-01**: Player has a persistent personal inventory.
- [ ] **INV-02**: Player can transfer items between personal inventory and vehicle cargo.
- [ ] **INV-03**: Player can store and retrieve items from camp storage.
- [ ] **SURV-01**: Player has a light survival state including health and food.
- [ ] **CRAFT-01**: Server validates crafting recipes and item consumption.
- [ ] **CRAFT-02**: Player can craft cooked food.
- [ ] **CRAFT-03**: Player can craft repair kits.
- [ ] **CRAFT-04**: Player can craft fuel containers.
- [ ] **CRAFT-05**: Player can craft campfire, shelter, storage box, basic trap, barricade, and crafting station items.

### Discovery, Caves, And Oil

- [ ] **DISC-01**: Player can discover landmarks, resources, oil pits, caves, and camps while traveling.
- [ ] **DISC-02**: Discovery records persist for the player and world where needed.
- [ ] **CAVE-01**: World contains cave entrances in open terrain.
- [ ] **CAVE-02**: Player can enter and exit interior 3D cave spaces.
- [ ] **CAVE-03**: Cave interiors contain mineable mineral nodes.
- [ ] **CAVE-04**: Cave interiors include a darkness or lighting challenge.
- [ ] **CAVE-05**: Cave interiors can produce rare loot chances.
- [ ] **CAVE-06**: Cave entry and exit points return players to valid world positions.
- [ ] **OIL-01**: World contains oil pits or fuel resource locations.
- [ ] **OIL-02**: Player can use oil pits to refill vehicle fuel or collect fuel through server-validated interactions.

### Camps

- [ ] **CAMP-01**: Player can place a camp marker or beacon.
- [ ] **CAMP-02**: Player can build a campfire.
- [ ] **CAMP-03**: Player can build a tent or shelter.
- [ ] **CAMP-04**: Player can build a storage box.
- [ ] **CAMP-05**: Player can build fuel storage.
- [ ] **CAMP-06**: Player can build a crafting station.
- [ ] **CAMP-07**: Player can build a barricade.
- [ ] **CAMP-08**: Player can place a basic trap as part of a camp.
- [ ] **CAMP-09**: Camps persist across sessions.
- [ ] **CAMP-10**: Camps have owner and party permissions.
- [ ] **CAMP-11**: Camps decay if not maintained.
- [ ] **CAMP-12**: Camp placement prevents blocking cave entrances, spawn areas, major roads, and major landmarks.

### Looting, Traps, Fairness, And Moderation

- [ ] **LOOT-01**: Player can discover camps built by other players.
- [ ] **LOOT-02**: Player can loot unlocked camp containers.
- [ ] **LOOT-03**: Player can loot abandoned or decayed camps more easily.
- [ ] **LOOT-04**: Player can damage some camp objects for partial resources.
- [ ] **LOOT-05**: Locked storage requires tools, time, or special conditions to access.
- [ ] **TRAP-01**: Player can place and trigger a trip trap.
- [ ] **TRAP-02**: Player can place and trigger a noise alarm.
- [ ] **TRAP-03**: Player can place and trigger a basic damage trap.
- [ ] **TRAP-04**: Trap stacking is limited by server-side placement rules.
- [ ] **FAIR-01**: New-player and spawn-adjacent protections reduce early griefing.
- [ ] **FAIR-02**: Offline camp protection is implemented or explicitly configured for alpha testing.
- [ ] **FAIR-03**: Private or friends-only worlds are supported or planned with visible UI affordance.
- [ ] **MOD-01**: Basic moderation and telemetry capture chat, reports, suspicious loot/resource deltas, and trap/camp grief signals.

### UI, Assets, And Performance

- [ ] **UI-01**: Player sees a loading screen.
- [ ] **UI-02**: Player can use a login/profile screen.
- [ ] **UI-03**: Player can use an avatar selection screen.
- [ ] **UI-04**: Player can use a main menu.
- [ ] **UI-05**: Player can use a party screen.
- [ ] **UI-06**: Player sees an in-game HUD with health, food, fuel, vehicle durability, current item/tool, interaction prompt, compass or minimap, and party indicators.
- [ ] **UI-07**: Player can use an inventory screen.
- [ ] **UI-08**: Player can use a vehicle cargo screen.
- [ ] **UI-09**: Player can use a crafting screen.
- [ ] **UI-10**: Player can use a camp building screen.
- [ ] **UI-11**: Player can use a settings screen.
- [ ] **ASSET-01**: Implementation work reads the relevant `assets-inspiration/` subfolder guide before building related characters, terrain, vehicles, resources, camps, or UI.
- [ ] **ASSET-02**: Runtime assets are stored in a production asset path, not in `assets-inspiration/`.
- [x] **PERF-01**: Developer can view performance instrumentation for FPS, loaded chunks, entity count, and network activity.
- [ ] **PERF-02**: Game maintains 30 FPS minimum on mid-range desktop/laptop hardware during MVP scenarios.
- [ ] **PERF-03**: Game targets 60 FPS on stronger hardware during MVP scenarios.
- [ ] **PERF-04**: Distant terrain and objects use LOD, fog, simplified terrain, or impostors.
- [ ] **PERF-05**: 3D models and textures are compressed for browser delivery.
- [ ] **PERF-06**: Large assets can be served from object storage or CDN.
- [ ] **QA-01**: Closed playtest scenario covers the full vertical slice with 2-6 players.
- [ ] **QA-02**: MVP acceptance criteria from `requirement.md` are verified before alpha completion.

## v2 Requirements

Deferred to future releases. Tracked but not in the current roadmap.

### Vehicles

- **V2-VEH-01**: Multiple vehicle classes.
- **V2-VEH-02**: Trailers, towing, and rescue systems.
- **V2-VEH-03**: Suspension upgrades, armor, larger storage, cosmetics, and convoy mechanics.

### World And Biomes

- **V2-WORLD-01**: Snow, swamp, volcanic, coastline, canyon, jungle, and ancient ruins biomes.
- **V2-WORLD-02**: Deeper cave layers, cave creatures, gas hazards, collapsing paths, hidden player camps, ancient artifacts, and cave-specific traps.

### Social And Systems

- **V2-SOC-01**: Full player economy.
- **V2-SOC-02**: Advanced moderation, reporting workflows, and reputation systems.
- **V2-SOC-03**: Larger shard sizes after MVP performance is proven.

## Out of Scope

Explicitly excluded from MVP. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Infinite universe-scale generation | MVP uses streamable procedural chunks/regions, not an unbounded universe. |
| Full village simulation | Camps and lightweight settlements prove the story loop first. |
| Complex NPC systems | Discovery, travel, camps, resources, and multiplayer are higher priority. |
| Advanced combat | Pulls scope away from travel, survival, and camp stories. |
| Full player economy | Requires substantial balancing and abuse prevention beyond MVP. |
| Voice chat | Adds moderation and UX complexity; text chat/emotes are enough for MVP. |
| Mobile browser support | Desktop/laptop browser performance must be proven first. |
| Large MMO-scale player counts | MVP target is 16-32 players per shard. |
| Advanced weather survival | Food, fuel, vehicle durability, caves, and camps are enough for MVP. |
| User-generated terrain | Generated terrain remains server-controlled. |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| SETUP-01 | Phase 1 | Complete |
| SETUP-02 | Phase 1 | Complete |
| SETUP-03 | Phase 1 | Complete |
| SETUP-04 | Phase 1 | Complete |
| SETUP-05 | Phase 1 | Complete |
| SCENE-01 | Phase 1 | Complete |
| SCENE-02 | Phase 1 | Complete |
| SCENE-03 | Phase 1 | Complete |
| SCENE-04 | Phase 1 | Complete |
| SCENE-05 | Phase 1 | Complete |
| AVTR-01 | Phase 1 | Complete |
| AVTR-02 | Phase 2 | Pending |
| PERF-01 | Phase 1 | Complete |
| ACCT-01 | Phase 2 | Pending |
| ACCT-02 | Phase 2 | Pending |
| BACK-01 | Phase 2 | Pending |
| BACK-02 | Phase 2 | Pending |
| MP-01 | Phase 2 | Pending |
| MP-02 | Phase 2 | Pending |
| MP-03 | Phase 2 | Pending |
| MP-04 | Phase 2 | Pending |
| MP-05 | Phase 4 | Pending |
| MP-06 | Phase 2 | Pending |
| MP-07 | Phase 2 | Pending |
| MP-08 | Phase 2 | Pending |
| WORLD-01 | Phase 3 | Pending |
| WORLD-02 | Phase 3 | Pending |
| WORLD-03 | Phase 3 | Pending |
| WORLD-04 | Phase 3 | Pending |
| WORLD-05 | Phase 3 | Pending |
| WORLD-06 | Phase 3 | Pending |
| WORLD-07 | Phase 3 | Pending |
| WORLD-08 | Phase 3 | Pending |
| WORLD-09 | Phase 3 | Pending |
| SPAWN-01 | Phase 3 | Pending |
| SPAWN-02 | Phase 3 | Pending |
| SPAWN-03 | Phase 3 | Pending |
| SPAWN-04 | Phase 3 | Pending |
| VEH-01 | Phase 4 | Pending |
| VEH-02 | Phase 4 | Pending |
| VEH-03 | Phase 4 | Pending |
| VEH-04 | Phase 4 | Pending |
| VEH-05 | Phase 4 | Pending |
| VEH-06 | Phase 4 | Pending |
| VEH-07 | Phase 4 | Pending |
| VEH-08 | Phase 4 | Pending |
| VEH-09 | Phase 4 | Pending |
| VEH-10 | Phase 4 | Pending |
| RES-01 | Phase 5 | Pending |
| RES-02 | Phase 5 | Pending |
| RES-03 | Phase 5 | Pending |
| RES-04 | Phase 5 | Pending |
| RES-05 | Phase 5 | Pending |
| INV-01 | Phase 5 | Pending |
| INV-02 | Phase 5 | Pending |
| INV-03 | Phase 7 | Pending |
| SURV-01 | Phase 5 | Pending |
| CRAFT-01 | Phase 5 | Pending |
| CRAFT-02 | Phase 5 | Pending |
| CRAFT-03 | Phase 5 | Pending |
| CRAFT-04 | Phase 5 | Pending |
| CRAFT-05 | Phase 7 | Pending |
| DISC-01 | Phase 6 | Pending |
| DISC-02 | Phase 6 | Pending |
| CAVE-01 | Phase 6 | Pending |
| CAVE-02 | Phase 6 | Pending |
| CAVE-03 | Phase 6 | Pending |
| CAVE-04 | Phase 6 | Pending |
| CAVE-05 | Phase 6 | Pending |
| CAVE-06 | Phase 6 | Pending |
| OIL-01 | Phase 6 | Pending |
| OIL-02 | Phase 6 | Pending |
| CAMP-01 | Phase 7 | Pending |
| CAMP-02 | Phase 7 | Pending |
| CAMP-03 | Phase 7 | Pending |
| CAMP-04 | Phase 7 | Pending |
| CAMP-05 | Phase 7 | Pending |
| CAMP-06 | Phase 7 | Pending |
| CAMP-07 | Phase 7 | Pending |
| CAMP-08 | Phase 8 | Pending |
| CAMP-09 | Phase 7 | Pending |
| CAMP-10 | Phase 7 | Pending |
| CAMP-11 | Phase 7 | Pending |
| CAMP-12 | Phase 7 | Pending |
| LOOT-01 | Phase 8 | Pending |
| LOOT-02 | Phase 8 | Pending |
| LOOT-03 | Phase 8 | Pending |
| LOOT-04 | Phase 8 | Pending |
| LOOT-05 | Phase 8 | Pending |
| TRAP-01 | Phase 8 | Pending |
| TRAP-02 | Phase 8 | Pending |
| TRAP-03 | Phase 8 | Pending |
| TRAP-04 | Phase 8 | Pending |
| FAIR-01 | Phase 8 | Pending |
| FAIR-02 | Phase 8 | Pending |
| FAIR-03 | Phase 8 | Pending |
| MOD-01 | Phase 8 | Pending |
| UI-01 | Phase 9 | Pending |
| UI-02 | Phase 9 | Pending |
| UI-03 | Phase 9 | Pending |
| UI-04 | Phase 9 | Pending |
| UI-05 | Phase 9 | Pending |
| UI-06 | Phase 9 | Pending |
| UI-07 | Phase 9 | Pending |
| UI-08 | Phase 9 | Pending |
| UI-09 | Phase 9 | Pending |
| UI-10 | Phase 9 | Pending |
| UI-11 | Phase 9 | Pending |
| ASSET-01 | Phase 9 | Pending |
| ASSET-02 | Phase 9 | Pending |
| PERF-02 | Phase 10 | Pending |
| PERF-03 | Phase 10 | Pending |
| PERF-04 | Phase 10 | Pending |
| PERF-05 | Phase 10 | Pending |
| PERF-06 | Phase 10 | Pending |
| QA-01 | Phase 10 | Pending |
| QA-02 | Phase 10 | Pending |

**Coverage:**
- v1 requirements: 117 total
- Mapped to phases: 117
- Unmapped: 0

---
*Requirements defined: 2026-06-21*
*Last updated: 2026-06-21 after initial definition*
