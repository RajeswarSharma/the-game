# Pitfalls Research

**Domain:** Browser-based 3D multiplayer exploration and survival-travel game
**Researched:** 2026-06-21
**Confidence:** HIGH

## Critical Pitfalls

### Pitfall 1: Proving Art Before Proving The Travel Loop

**What goes wrong:**
The project spends early phases on polished biomes, menus, or assets while the core "friends traveling with a vehicle" loop remains unproven.

**Why it happens:**
The inspiration boards are strong, and 3D projects naturally invite visual polishing.

**How to avoid:**
Phase 1 must produce a playable technical prototype with movement, camera, vehicle, physics, and performance instrumentation before asset polish.

**Warning signs:**
Lots of static scenes or UI mockups, but no entering/driving/exiting loop.

**Phase to address:**
Phase 1.

---

### Pitfall 2: Client-Authoritative Survival State

**What goes wrong:**
Inventory, fuel, crafting, resource collection, trap triggers, and looting are decided by client code.

**Why it happens:**
It is faster to demo locally and feels harmless before multiplayer exists.

**How to avoid:**
Design server-authoritative command handlers as soon as inventory/resources appear.

**Warning signs:**
Client code directly increments resources, repairs vehicles, opens loot, or places camps without an accepted server event.

**Phase to address:**
Phase 2 for protocol/authority foundations; Phase 5 onward for concrete gameplay systems.

---

### Pitfall 3: Chunk Streaming Arrives Too Late

**What goes wrong:**
The first world is built as one large loaded scene, then must be rewritten for chunk loading.

**Why it happens:**
Single-scene prototypes are simpler and visually satisfying.

**How to avoid:**
Introduce chunk coordinates, chunk cache, and a server chunk API before multiple terrain regions and procedural generation.

**Warning signs:**
Scene code assumes one global terrain mesh or global resource list.

**Phase to address:**
Phase 3.

---

### Pitfall 4: Random Spawn Without Safety Or Persistence

**What goes wrong:**
Players spawn inside invalid geometry, dangerous hazards, locked camps, traps, caves, or receive a new random spawn every login.

**Why it happens:**
Random selection is easy; valid spawn sampling and last-safe-location persistence are harder.

**How to avoid:**
Spawn service must validate terrain slope, hazards, cave state, camp permissions, trap proximity, water/lava, collision clearance, and persist last safe location.

**Warning signs:**
Spawn code samples coordinates without querying chunk metadata or collision/hazard data.

**Phase to address:**
Phase 3.

---

### Pitfall 5: Camps Become Grief Engines

**What goes wrong:**
Players block caves, spawn areas, roads, or landmarks; trap stacks punish new players; offline camps are erased too easily.

**Why it happens:**
Base-building systems need placement rules and fairness policy from the start.

**How to avoid:**
Add camp placement restrictions, trap limits, decay, permissions, starter/fairness protections, and server validation before public playtests.

**Warning signs:**
Camp placement only checks "is ground flat" or trap placement has no density limits.

**Phase to address:**
Phase 7 and Phase 8.

---

### Pitfall 6: Vehicle Sync Feels Bad

**What goes wrong:**
Passengers jitter, seats desync, vehicles rubber-band, or fuel/damage changes disagree between clients.

**Why it happens:**
Vehicle physics and network prediction are harder than player position sync.

**How to avoid:**
Treat vehicle state as an authoritative multiplayer object with clear driver ownership, seat state, interpolation, recovery, and server-validated fuel/damage.

**Warning signs:**
Vehicle is implemented as a purely local physics object with position broadcast bolted on.

**Phase to address:**
Phase 4.

---

### Pitfall 7: Browser Performance Is Measured Too Late

**What goes wrong:**
The game looks good on the developer machine but fails 30 FPS on mid-range hardware once multiplayer and chunks are enabled.

**Why it happens:**
3D asset and scene complexity grows gradually, then becomes hard to unwind.

**How to avoid:**
Track FPS, draw calls, triangles, texture memory, loaded chunks, entity count, network rates, and use LOD/instancing/compression early.

**Warning signs:**
No performance overlay, no target budgets, or no test scene with multiple players/resources/camps.

**Phase to address:**
Every phase, starting Phase 1.

---

### Pitfall 8: Version/Runtime Mismatch

**What goes wrong:**
The frontend scaffold or build fails because local Node is below Vite 8 requirements.

**Why it happens:**
The current shell reports Node v20.16.0, while Vite 8 requires Node 20.19+ or 22.12+.

**How to avoid:**
Upgrade Node before scaffolding. Prefer Node 22 LTS for the project runtime.

**Warning signs:**
Vite install/build warnings about unsupported Node engine.

**Phase to address:**
Phase 1 setup.

## Technical Debt Patterns

| Shortcut | Immediate Benefit | Long-term Cost | When Acceptable |
|----------|-------------------|----------------|-----------------|
| Hard-coded item IDs only in client | Fast inventory demo | Client/server drift and exploit risk | Never beyond local UI stub |
| Single global world scene | Fast visual prototype | Rewrite for streaming | Only as a throwaway spike |
| No protocol versioning | Fewer files | Difficult migrations and stale clients | Never once multiplayer exists |
| Direct DB writes from socket handlers | Fast server demo | Tangled business rules and testing pain | Only in a prototype that will be deleted |
| Concept PNGs used as shipped assets | Quick visuals | Heavy files, licensing/process ambiguity, poor optimization | Never for production runtime |

## Integration Gotchas

| Integration | Common Mistake | Correct Approach |
|-------------|----------------|------------------|
| React/R3F/Three | Mixing incompatible major versions | Use React 19 + R3F 9 + current Three.js and verify peer dependencies. |
| Vite | Running with Node v20.16.0 | Upgrade Node to 20.19+ or 22.12+ before scaffolding. |
| Socket.IO | Using it for every high-frequency update without profiling | Start simple, add interest management, and isolate transport so raw WS can be introduced if needed. |
| PostgreSQL | Storing chunk/player state without indexes by world/chunk/user IDs | Design indexes around world shard, chunk coordinates, player ID, and camp ownership. |
| Redis | Treating Redis as durable truth | Use Redis for presence/session/transient coordination; keep durable truth in PostgreSQL. |
| Asset pipeline | Forgetting the `vechicles` path spelling | Preserve the existing folder spelling in references and scripts. |

## Performance Traps

| Trap | Symptoms | Prevention | When It Breaks |
|------|----------|------------|----------------|
| Too many individual meshes | Low FPS, high draw calls | Instancing, batching, LOD, merged static geometry | Early once resources/camps/trees fill chunks |
| Unbounded chunk cache | Memory growth while driving | Current/nearby/recent cache only, unload/downgrade distant chunks | Any extended travel session |
| Full-shard entity broadcasts | Network spikes and jitter | Spatial interest management and entity relevance | 16-32 player shard target |
| Heavy procedural generation on realtime tick | Stutters and delayed updates | Background generation/persistence jobs and preload | Fast vehicle travel into new chunks |
| Large uncompressed GLB/textures | Slow load and high memory | Compress GLB/GLTF, texture compression, CDN delivery | Before playtest on mid-range hardware |

## Security Mistakes

| Mistake | Risk | Prevention |
|---------|------|------------|
| Client validates loot/crafting/fuel | Item duplication and cheating | Server-side command validation and idempotency. |
| Trusting client spawn locations | Spawn exploits and unfair positioning | Server-only spawn selection and validation. |
| No camp permission checks | Unauthorized storage/structure changes | Owner/party permission model enforced on server. |
| Trap stacking without limits | Griefing and impossible areas | Density limits, safe zones, cooldowns, and placement validation. |
| No moderation telemetry | Abuse invisible until too late | Log chat, reports, camp grief signals, trap deaths, and suspicious resource deltas. |

## UX Pitfalls

| Pitfall | User Impact | Better Approach |
|---------|-------------|-----------------|
| Survival too punishing | Travel becomes chores instead of adventure | Light but meaningful food/fuel/durability loops. |
| HUD covers the world | Exploration view feels cramped | Edge-anchored compact HUD from inspiration guides. |
| Unclear vehicle/cargo state | Players cannot plan trips | Show fuel, durability, cargo, seats, and repair needs clearly. |
| Camp building blocks critical paths | Players feel griefed or stuck | Placement preview and restricted zones. |
| Random spawn feels unfair | New players churn | Safety validation plus clear orientation tools like compass/minimap. |

## "Looks Done But Isn't" Checklist

- [ ] **Multiplayer:** Two players can see each other, but reconnects, late joins, interpolation, and stale entity cleanup are verified.
- [ ] **Vehicle:** Driving works locally, but seats, passengers, recovery, server fuel/damage, and cargo are verified.
- [ ] **Chunks:** Terrain appears, but persistence, unload/reload, generated metadata, and player-made changes are verified.
- [ ] **Caves:** Entrance works, but interior state, lighting challenge, mining nodes, exits, and rare loot are verified.
- [ ] **Camps:** Objects place, but permissions, decay, storage, trap limits, looting, and blocked-zone prevention are verified.
- [ ] **Inventory:** Items display, but server authority, stacking, capacity, transfer, crafting consumption, and persistence are verified.
- [ ] **Performance:** Demo looks smooth, but mid-range target, shard entity count, chunk streaming, and asset compression are verified.

## Recovery Strategies

| Pitfall | Recovery Cost | Recovery Steps |
|---------|---------------|----------------|
| Client-authoritative gameplay | HIGH | Introduce command protocol, move rules server-side, migrate client to accepted-event reconciliation. |
| No chunk abstraction | HIGH | Split world coordinates into chunks, create loader/cache, migrate resources/camps/entities to chunk ownership. |
| Poor vehicle sync | MEDIUM | Define authoritative vehicle state, add interpolation, seat model, and recovery; reduce physics authority ambiguity. |
| Camp griefing | MEDIUM | Add placement rules, retroactive cleanup/migration, trap limits, safe zones, and decay/permission changes. |
| Runtime mismatch | LOW | Upgrade Node and lock engines in `package.json` before scaffolding. |

## Pitfall-to-Phase Mapping

| Pitfall | Prevention Phase | Verification |
|---------|------------------|--------------|
| Runtime mismatch | Phase 1 | Vite app scaffolds/builds under supported Node. |
| Travel loop not proven | Phase 1 | User can move, drive, exit, and view performance metrics. |
| Client authority | Phase 2 and Phase 5 | Gameplay mutations require accepted server events. |
| Late chunk streaming | Phase 3 | Client loads/unloads chunk window and backend persists chunk metadata. |
| Random spawn failures | Phase 3 | Server spawn validation tests cover hazards, camps, caves, terrain, and last safe location. |
| Bad vehicle sync | Phase 4 | Driver/passenger sync and recovery pass multi-client test. |
| Camps as grief tools | Phase 7 and Phase 8 | Placement/trap/permission/fairness rules pass tests. |
| Browser performance regression | All phases | FPS/network/chunk/entity budgets tracked continuously. |

## Sources

- `requirement.md` - requirement and acceptance criteria.
- `assets-inspiration/*/readme.md` - visual/UX constraints that can tempt premature polish.
- https://vite.dev/guide/ - Node version requirement.
- https://socket.io/docs/v4/ - realtime transport model.
- https://r3f.docs.pmnd.rs/getting-started/installation - R3F/React version compatibility.

---
*Pitfalls research for: browser-based 3D multiplayer exploration game*
*Researched: 2026-06-21*
