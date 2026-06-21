# Architecture Research

**Domain:** Browser-based 3D multiplayer exploration and survival-travel game
**Researched:** 2026-06-21
**Confidence:** HIGH for MVP architecture boundaries, MEDIUM for final scaling shape

## Standard Architecture

### System Overview

```text
Browser Client
  React UI + R3F Scene + Local Prediction
  Chunk Cache + Asset Cache + HUD/Menu/Inventory
        |
        | HTTPS API: auth, profile, inventory metadata, world/session lists
        | Realtime: position, vehicle, interaction, party, chat/events
        v
Node/TypeScript Game Backend
  API Server + Realtime Gateway + Authoritative Game Services
  Party/Presence + Interest Management + Command Validation
        |
        +--> PostgreSQL: durable users, worlds, chunks, inventories, camps, vehicles
        +--> Redis: sessions, presence, shard room state, pub/sub, matchmaking
        +--> Object Storage/CDN: GLB/GLTF, textures, chunk asset bundles
```

### Component Responsibilities

| Component | Responsibility | Typical Implementation |
|-----------|----------------|------------------------|
| Web app shell | Routing, menus, profile, party lobby, settings | React + Vite + TanStack Query |
| 3D scene | Avatar, camera, terrain, vehicle, cave/camp/resource rendering | React Three Fiber + Three.js + Drei |
| Physics layer | Player collision, vehicle prototype, object interactions | @react-three/rapier for client simulation/prototype |
| Client netcode | Realtime connection, interpolation, prediction-safe state updates | Socket.IO client initially; isolate transport behind an adapter |
| HUD/UI state | Health, food, fuel, durability, hotbar, prompts, inventory views | Zustand for local UI/gameplay state |
| Asset pipeline | Optimized GLB/GLTF, textures, LODs, runtime asset paths | Production assets under `public/assets` or `src/assets`, not `assets-inspiration/` |
| API server | Profiles, accounts, world list, inventory snapshots, persistence reads | Fastify + TypeScript |
| Realtime gateway | Party rooms, shard rooms, movement/vehicle/interactions/chat | Socket.IO server, with optional raw WS later |
| Game authority services | Validate inventory, crafting, resources, fuel, vehicle damage, camp, loot, traps, spawn | Server-side command handlers with deterministic rules |
| World generation service | Generate and persist chunks, landmarks, roads, caves, resources, oil pits, spawnable regions | Backend service/job using seeded generation and database writes |
| Persistence | Durable player/world/chunk/camp/inventory/vehicle state | PostgreSQL |
| Presence/session state | Active users, parties, shard membership, transient room state | Redis |

## Recommended Project Structure

```text
apps/
  web/
    src/
      app/              # React app shell, routes, providers
      scene/            # R3F canvas, camera, lighting, terrain, avatars, vehicles
      ui/               # HUD, menus, inventory, crafting, build mode
      net/              # Client API/realtime adapters
      state/            # Zustand stores and selectors
      assets/           # Runtime asset manifests, not inspiration PNGs
      tests/            # Browser and component tests
  server/
    src/
      api/              # HTTP routes
      realtime/         # Socket.IO/ws gateway, rooms, event codecs
      game/             # Authoritative commands and domain services
      worldgen/         # Chunk generation, spawn selection, biome/resource placement
      persistence/      # DB repositories and migrations
      presence/         # Redis-backed party/session/shard state
      telemetry/        # Performance and gameplay events
packages/
  shared/
    src/
      protocol/         # Network event schemas and versions
      domain/           # Entities, item IDs, recipes, constants
      validation/       # Shared Zod/JSON schema validators
      world/            # Coordinate, chunk, seed, biome utilities
docs/
  assets/               # Asset pipeline notes when created
```

### Structure Rationale

- **`apps/web` and `apps/server`:** Keeps deployable apps separate while sharing types through packages.
- **`packages/shared`:** Prevents client/server protocol drift for commands, entity IDs, recipes, chunk coordinates, and item schemas.
- **`scene/` separate from `ui/`:** Canvas code and DOM overlay/HUD code have different performance and testing needs.
- **`game/` separate from `realtime/`:** Realtime transport should dispatch validated commands, not own business rules.
- **`worldgen/` separate from `persistence/`:** Chunk generation logic should be testable without database access.

## Architectural Patterns

### Pattern 1: Server-Authoritative Gameplay Commands

**What:** Clients request actions; the server validates, mutates durable/authoritative state, and broadcasts accepted results.

**When to use:** Inventory, crafting, fuel, repairs, resource collection, camp placement, looting, traps, player health, and spawn.

**Trade-offs:** More backend work and latency handling, but required for fair multiplayer.

```typescript
type GatherResourceCommand = {
  type: "resource.gather";
  resourceNodeId: string;
  toolItemId?: string;
  clientActionId: string;
};

// Server validates distance, tool, node state, inventory capacity, and shard membership
// before applying the result and broadcasting the accepted mutation.
```

### Pattern 2: Chunked World State With Durable Seeds

**What:** Each chunk stores seed, biome, terrain metadata, landmarks, roads, caves, oil pits, resources, and player-made changes.

**When to use:** All map generation and streaming.

**Trade-offs:** More metadata design upfront, but avoids loading the full map and preserves shared-world consistency.

```typescript
type RegionChunk = {
  worldId: string;
  chunkX: number;
  chunkZ: number;
  seed: string;
  biome: "forest" | "desert" | "rocky_mountain";
  generationVersion: number;
};
```

### Pattern 3: Interest-Managed Realtime Rooms

**What:** Clients join shard and nearby chunk/entity interest groups so they only receive relevant updates.

**When to use:** Player positions, vehicle updates, camp interactions, resource changes, traps, and loot.

**Trade-offs:** More server bookkeeping, but essential for 16-32 player shard performance and browser bandwidth limits.

### Pattern 4: Asset Inspiration As Reference, Runtime Assets As Product

**What:** Inspiration PNGs and readmes guide art direction; production assets are optimized and stored separately.

**When to use:** Characters, vehicles, UI, terrain, resources, camps.

**Trade-offs:** Requires an asset pipeline step, but prevents shipping large concept/reference files as runtime assets.

## Data Flow

### Gameplay Command Flow

```text
Player input
  -> Client local feedback/prediction where safe
  -> Realtime command with schema version
  -> Server validation against shard, distance, inventory, permissions, terrain
  -> PostgreSQL/Redis mutation as needed
  -> Accepted event broadcast to interested clients
  -> Client reconciles UI/scene state
```

### Chunk Streaming Flow

```text
Player/vehicle position
  -> Client determines current and nearby chunk window
  -> Request missing chunks from backend
  -> Backend loads persisted chunk or generates and stores it
  -> Client renders terrain/resources/landmarks/camps
  -> Client preloads direction of travel
  -> Client unloads or downgrades distant chunks
```

### Random Spawn Flow

```text
First join world
  -> Server samples valid spawnable region/chunk
  -> Validate not inside hazards, locked camps, traps, caves, steep cliffs, water/lava, rocks
  -> Persist first spawn and later last safe location
  -> Return spawn state to client
```

### State Management

```text
Server authoritative state
  -> Realtime accepted events
  -> Client entity store / scene objects
  -> HUD and UI selectors

HTTP query state
  -> TanStack Query cache
  -> Menus/profile/world list/inventory snapshots
```

## Scaling Considerations

| Scale | Architecture Adjustments |
|-------|--------------------------|
| Prototype | Single server process, PostgreSQL, Redis, one shard, limited chunk radius. |
| MVP alpha | Multiple shard instances, Redis-backed presence/rooms, persistent chunks, telemetry, load tests for 16-32 players. |
| Larger closed beta | Shard scheduler, background chunk generation, asset CDN, database indexing/partitioning around world/chunk IDs, stricter anti-cheat telemetry. |

### Scaling Priorities

1. **First bottleneck:** Browser rendering and asset/chunk loading. Fix with LOD, instancing, texture compression, chunk cache limits, and performance budgets.
2. **Second bottleneck:** Realtime update volume. Fix with interest management, lower tick rates for distant entities, interpolation, and event compression.
3. **Third bottleneck:** Chunk generation/persistence latency. Fix with pre-generation windows, background jobs, indexes, and generation versioning.

## Anti-Patterns

### Anti-Pattern 1: Client Owns Truth

**What people do:** Let browser code decide inventory, fuel, damage, loot, and traps.
**Why it is wrong:** Cheating and desync become structural.
**Do this instead:** Server validates and broadcasts accepted state changes.

### Anti-Pattern 2: Scene Code Talks Directly To Transport

**What people do:** R3F components emit raw socket events and mutate server state directly.
**Why it is wrong:** Hard to test, hard to change transport, and easy to create render-loop side effects.
**Do this instead:** Scene components call typed client services/stores that isolate transport and command validation.

### Anti-Pattern 3: Procedural Generation Without Versioning

**What people do:** Generate chunks from current code only.
**Why it is wrong:** Future generator changes corrupt or mismatch old worlds.
**Do this instead:** Persist `generationVersion`, seed, metadata, and player-made overrides.

## Integration Points

### External Services

| Service | Integration Pattern | Notes |
|---------|---------------------|-------|
| Object storage/CDN | Signed/admin upload and public optimized asset delivery | Runtime assets must be compressed and cacheable. |
| Auth provider or local auth | API-issued sessions/JWT/cookies | Keep shard join authorization server-side. |
| Analytics/telemetry | Batched events from client/server | Track FPS, chunk loads, latency, disconnects, crafting, camp interactions, grief/fairness signals. |

### Internal Boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| Client scene <-> UI state | Store/selectors | Avoid prop drilling and avoid socket calls from render loops. |
| Realtime gateway <-> game services | Typed commands | Transport should not own gameplay rules. |
| Worldgen <-> persistence | Repository/API boundary | Enables tests for generation without DB. |
| Game services <-> Redis | Presence/session APIs | Keep durable truth in PostgreSQL; Redis is active/transient state. |

## Sources

- `requirement.md` - authoritative architecture, persistence, streaming, multiplayer, and backend requirements.
- `assets-inspiration/*/readme.md` - art/UI/asset constraints.
- https://socket.io/docs/v4/ - realtime event transport and transports.
- https://www.postgresql.org/docs/current/index.html - current PostgreSQL documentation.
- https://redis.io/docs/latest/ - Redis current docs.
- https://r3f.docs.pmnd.rs/getting-started/installation - R3F stack compatibility.

---
*Architecture research for: browser-based 3D multiplayer exploration game*
*Researched: 2026-06-21*
