# Feature Research

**Domain:** Browser-based 3D multiplayer exploration and survival-travel game
**Researched:** 2026-06-21
**Confidence:** HIGH for requirement-derived MVP features, MEDIUM for later competitive differentiators

## Feature Landscape

### Table Stakes (Users Expect These)

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| Browser 3D scene with stable camera/movement | The game fantasy cannot be evaluated without entering and moving through the world. | HIGH | Must include scene load, camera, avatar movement, collision, and performance instrumentation. |
| Party-based multiplayer | "Travel with friends" is core to the premise. | HIGH | Start with 2-6 player parties before wider shard density. |
| Realtime position and vehicle sync | Players must see friends and shared vehicles behave consistently. | HIGH | Needs interpolation, authority, reconciliation, and interest management. |
| Drivable starter vehicle | Vehicle is transport, storage, identity, and survival tool. | HIGH | Include seats, enter/exit, fuel, durability, cargo, repair, ownership, and recovery. |
| Streamed world chunks | Required for browser performance and procedural persistence. | HIGH | Client requests current/nearby chunks, preloads movement direction, unloads distant data. |
| Generated shared world shard | Requirement says same map means same persistent world state. | HIGH | Chunks, camps, resources, traps, and discoveries belong to shared shard state. |
| Server-selected random valid spawn | Required for organic discovery and non-fixed starts. | MEDIUM | Needs spawnable region selection, safety validation, and last-safe-location persistence. |
| Resources and inventory | Survival/crafting cannot work without tracked items. | MEDIUM | Player inventory, vehicle cargo, and camp storage are all required. |
| Caves and mining | Caves are the high-value exploration area. | HIGH | Include entrances, interiors, mineable nodes, darkness/lighting, rare loot chances. |
| Oil pit refueling | Fuel loop needs clear world interaction. | MEDIUM | Server validates fuel collection and vehicle refill. |
| Crafting | Needed for food, repairs, camp structures, traps, and fuel containers. | MEDIUM | Start with deterministic recipes and server validation. |
| Camp building and persistence | Camps create the long-running stories. | HIGH | Include campfire, shelter, storage, crafting station, trap, marker/beacon, decay, permissions. |
| Looting and traps | Other camps must be interesting discoveries. | HIGH | Needs fairness limits, lock rules, trap stacking limits, and server-side validation. |
| HUD and core screens | Players need readable survival, vehicle, party, inventory, and crafting feedback. | MEDIUM | Follow dark translucent blue-accent inspiration from `assets-inspiration/game-menu`. |
| Performance budget | Browser-first requirement makes performance a feature. | HIGH | Track FPS, draw calls, memory, chunk cache, network message rates, and entity counts. |

### Differentiators (Competitive Advantage)

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| Vehicle-centered survival travel | Makes the game about journeys, cargo, fuel, repair, and choices to stop or move. | HIGH | Keep vehicle mechanics early in roadmap, not as late polish. |
| Persistent discoverable player camps | Turns players into world content for others. | HIGH | Needs decay, ownership, permissions, looting, and grief controls. |
| Random far-apart shared-world spawning | Creates organic discovery and chance encounters instead of lobby-like starts. | MEDIUM | Must avoid unfair invalid positions while preserving randomness. |
| Cute cube/voxel identity | Gives approachable, browser-friendly readability. | MEDIUM | Use modular primitive-friendly assets and reference guides before art/UI implementation. |
| Chunk-persisted procedural map | Allows authored landmarks plus generated replayable exploration. | HIGH | Store seeds, biome metadata, landmarks, resources, caves, oil pits, roads, and changes. |
| Friendly/private world options | Reduces grief risk and supports friend-focused play. | MEDIUM | Requirement says private/friends-only worlds should be supported or planned. |

### Anti-Features (Commonly Requested, Often Problematic)

| Feature | Why Requested | Why Problematic | Alternative |
|---------|---------------|-----------------|-------------|
| Infinite world promise | Sounds expansive. | Hard to make meaningful, testable, and performant in MVP. | Large but bounded generated shared map with chunk persistence. |
| Full MMO scale | Sounds more social. | Multiplies networking, moderation, persistence, and cost before core fun is proven. | 16-32 player shards with 2-6 player parties. |
| Advanced combat | Adds excitement. | Pulls scope away from travel, survival, camps, and discovery. | Basic hazards/traps and later combat only after core loop works. |
| Complex village simulation | Makes settlements feel alive. | Large AI/simulation scope unrelated to first fantasy. | Camps, simple hub props, decay, permissions, looting. |
| Voice chat | Helps friends coordinate. | Moderation, permissions, and browser UX complexity. | Basic text chat and emotes in MVP. |
| Mobile browser support | Bigger audience. | 3D performance, controls, and networking risks are too high for MVP. | Desktop/laptop browser first. |

## Feature Dependencies

```text
Scene Foundation
    -> Avatar Movement
        -> Multiplayer Position Sync
            -> Party Travel

Scene Foundation
    -> Physics
        -> Vehicle Prototype
            -> Vehicle Fuel/Durability/Cargo
                -> Travel Survival Loop

Chunk Streaming
    -> Procedural Chunk Generation
        -> Persisted Shared World State
            -> Camps, Resources, Caves, Oil Pits, Random Spawn

Inventory
    -> Resource Gathering
        -> Crafting
            -> Repairs, Camp Building, Traps

Camp Persistence
    -> Permissions/Decay
        -> Looting/Traps
            -> Fairness/Moderation
```

### Dependency Notes

- **Vehicle survival requires inventory and resources:** Fuel, repair, and cargo all depend on item state.
- **Camps require persistence before looting:** Lootable containers and traps must survive logout and server restarts.
- **Random spawn requires generated valid regions:** Spawn validation needs chunk terrain metadata and hazard/camp restrictions.
- **Multiplayer requires authority boundaries early:** Retrofitting server authority after client-side gameplay is expensive and insecure.
- **Performance instrumentation should start in Phase 1:** Without baselines, regressions will hide until multiplayer/chunks arrive.

## MVP Definition

### Launch With (v1)

- [ ] Browser 3D world with one polished region and stable movement - proves users can enter the world.
- [ ] One cube avatar style - enough to establish identity and support multiplayer readability.
- [ ] One starter vehicle - proves the travel fantasy and survival constraints.
- [ ] 2-6 player party multiplayer - proves exploration with friends.
- [ ] Shared generated chunk model - proves the map can stream and persist.
- [ ] One cave and one oil pit - proves discovery, mining, darkness/lighting, and fuel loops.
- [ ] Food, fuel, wood/fiber, stone, minerals, scrap - proves resource gathering and survival.
- [ ] Player inventory, vehicle cargo, camp storage - proves item state across contexts.
- [ ] Basic crafting - proves food, repair, fuel container, campfire, shelter, storage, trap, barricade, station recipes.
- [ ] One persistent camp with permissions/decay - proves settlement stories.
- [ ] Basic looting and one trap - proves discovered camps can be meaningful.
- [ ] Server authority and persistence - proves fair multiplayer and logout continuity.
- [ ] HUD/menu/inventory/crafting/build screens - proves core usability.
- [ ] Browser performance target - proves this can be a web game.

### Add After Validation (v1.x)

- [ ] More vehicle classes - add after one vehicle feels good.
- [ ] More terrain types - add after chunk generation and three MVP biomes work.
- [ ] Better camp upgrades and cosmetics - add after persistence/fairness works.
- [ ] Convoy mechanics - add after basic seats/party/vehicle sync works.
- [ ] Private/friends-only world controls - add if grief concerns appear in playtest.

### Future Consideration (v2+)

- [ ] Snow, swamp, volcanic, coastline, canyon, jungle, ancient ruins.
- [ ] Deep cave layers, creatures, gas hazards, collapses, ancient artifacts.
- [ ] Trailers, armor, suspension, towing, rescue systems.
- [ ] Reputation, economy, advanced moderation, larger shard sizes.
- [ ] Mobile browser or native client exploration.

## Feature Prioritization Matrix

| Feature | User Value | Implementation Cost | Priority |
|---------|------------|---------------------|----------|
| Scene foundation and movement | HIGH | HIGH | P1 |
| Vehicle prototype | HIGH | HIGH | P1 |
| Multiplayer party sync | HIGH | HIGH | P1 |
| Chunk streaming and generation | HIGH | HIGH | P1 |
| Server authority/persistence | HIGH | HIGH | P1 |
| Cave/oil/resource discovery | HIGH | MEDIUM | P1 |
| Inventory/crafting/cargo | HIGH | MEDIUM | P1 |
| Camp building/persistence | HIGH | HIGH | P1 |
| Looting/traps/fairness | MEDIUM | HIGH | P2 |
| Main menu/HUD/inventory/build UI | HIGH | MEDIUM | P1 |
| Advanced biomes/vehicles | MEDIUM | HIGH | P3 |
| Voice/mobile/MMO scale | LOW for MVP | HIGH | P3 |

## Competitor Feature Analysis

| Feature | Survival sandbox pattern | Cozy co-op pattern | Our Approach |
|---------|--------------------------|--------------------|--------------|
| Base building | Deep base ownership and raids | Decorative/shared home base | Lightweight persistent camps that create travel stories. |
| World exploration | Large dangerous map | Friendly collectible worlds | Shared generated chunks with readable landmarks, caves, oil, resources, and camps. |
| Multiplayer | Servers/shards with conflict | Friend sessions | 16-32 player shared shards plus 2-6 player parties. |
| Vehicles | Often late-game utility | Often absent | Vehicle is the core travel/storage/survival object from v1. |
| Survival | Punishing systems | Light resource loops | Food/fuel/durability/crafting matter but should not become frustrating. |

## Sources

- `requirement.md` - canonical project requirements and MVP acceptance criteria.
- `assets-inspiration/readme.md` and subfolder guides - art/UI/asset direction.
- React, Vite, R3F, Three.js, Socket.IO, PostgreSQL, Redis official docs listed in `STACK.md`.

---
*Feature research for: browser-based 3D multiplayer exploration game*
*Researched: 2026-06-21*
