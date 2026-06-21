# Research Summary

**Domain:** Browser-based 3D multiplayer exploration and survival-travel game
**Researched:** 2026-06-21

## Key Findings

**Stack:** Use a TypeScript monorepo with `apps/web`, `apps/server`, and `packages/shared`. Frontend should target React 19, Vite 8, Three.js, React Three Fiber 9, Drei, Rapier, Zustand, TanStack Query, and Socket.IO client. Backend should start as a Node/TypeScript service using Fastify + Socket.IO, PostgreSQL for durable state, Redis for active sessions/presence, and object storage/CDN for optimized 3D assets.

**Compatibility warning:** Vite 8 requires Node 20.19+ or 22.12+. This shell currently reports Node v20.16.0, so Phase 1 must upgrade Node before scaffolding.

**Table stakes:** The MVP needs a browser 3D scene, avatar movement, party multiplayer, vehicle travel, chunk streaming/generation, shared world persistence, server-selected valid random spawn, resources, inventory, crafting, caves, oil pits, camps, looting, traps, authoritative backend state, HUD/screens, and performance budgets.

**Differentiators:** The vehicle-centered travel loop, persistent discoverable player camps, random far-apart shared-world spawning, cute cube/voxel identity, and chunk-persisted procedural map are the parts that make the game distinct.

**Watch out for:** Do not build a single monolithic world scene, do not let the client own gameplay truth, do not polish art before the travel loop works, do not defer chunk streaming, and do not implement camps/traps without fairness rules.

## Recommended Architecture

Start with a single deployable backend, not microservices:

- Fastify HTTP API for auth/profile/world/session/inventory reads.
- Socket.IO realtime gateway for party, shard, chat/emote, movement, and gameplay events.
- Server-side game services that validate all authoritative commands.
- PostgreSQL for durable users, profiles, avatars, vehicles, inventories, item stacks, shards, chunks, resources, camps, structures, containers, traps, parties, and discovery records.
- Redis for presence, active sessions, matchmaking, shard room state, and pub/sub.
- Shared TypeScript package for protocol schemas, entity types, item IDs, recipes, chunk coordinates, and validation.

## MVP Shape

The first version should prove one vertical slice:

- One polished world region using streamable chunks.
- One cube avatar style.
- One starter off-road vehicle.
- Two to six friends in a party.
- One cave, one oil pit, and a few resources.
- Food/fuel loop, inventory, vehicle cargo, basic crafting.
- One persistent camp, one trap, and basic looting.
- Server-authoritative validation and durable persistence.
- HUD and screens needed for the above.
- Performance verified against browser targets.

## Roadmap Implications

Fine-grained phases should separate:

1. Runtime setup and technical prototype.
2. Multiplayer/session authority foundation.
3. Chunked world generation, streaming, and random spawn.
4. Vehicle travel and sync.
5. Resources, inventory, survival, and crafting.
6. Caves, oil pits, discovery, and mining.
7. Camps and persistence.
8. Looting, traps, fairness, and moderation baseline.
9. UX/HUD/menu polish and asset pipeline.
10. MVP alpha hardening and performance playtest.

## Sources

- `.planning/research/STACK.md`
- `.planning/research/FEATURES.md`
- `.planning/research/ARCHITECTURE.md`
- `.planning/research/PITFALLS.md`

---
*Research summary for: browser-based 3D multiplayer exploration game*
*Researched: 2026-06-21*
