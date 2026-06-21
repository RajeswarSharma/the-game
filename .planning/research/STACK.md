# Stack Research

**Domain:** Browser-based 3D multiplayer exploration and survival-travel game
**Researched:** 2026-06-21
**Confidence:** HIGH for frontend/runtime stack, MEDIUM for backend service shape until implementation constraints are known

## Recommended Stack

### Core Technologies

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| TypeScript | 6.0.3 | Shared frontend/backend language | Keeps gameplay contracts, entity schemas, and network messages typed across client and server. |
| React | 19.2.7 | UI framework | Required by the project direction and pairs with current React Three Fiber 9.x. |
| Vite | 8.0.16 | Frontend dev/build tool | Fast local iteration and production bundling for a browser 3D app. Requires Node 20.19+ or 22.12+. |
| Three.js | 0.184.0 | Browser 3D rendering | Current standard rendering layer for WebGL/WebGPU-style browser 3D experiences. |
| @react-three/fiber | 9.6.1 | React renderer for Three.js | Lets the scene be composed declaratively in React while keeping access to Three.js primitives. |
| @react-three/drei | 10.7.7 | R3F helper library | Provides production-useful controls, loaders, environment helpers, text, performance helpers, and abstractions. |
| @react-three/rapier | 2.2.0 | Physics binding for R3F | Good fit for real-time vehicle/player interactions in a React Three scene. |
| Node.js | 22 LTS target | Backend runtime and tooling | Vite 8 needs Node 20.19+ or 22.12+; local shell is currently Node 20.16.0, so update before app scaffolding. |
| PostgreSQL | 18 current stable docs | Durable persistence | Required for players, inventories, world shards, chunks, camps, traps, and saved locations. |
| Redis | 8.x current docs | Presence, sessions, matchmaking, shard coordination | Required for active sessions, party presence, pub/sub or adapter state, and low-latency coordination. |

### Supporting Libraries

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| Zustand | 5.0.14 | Client state | Use for local gameplay/UI state that should not require a full Redux-style store. |
| @tanstack/react-query | 5.101.0 | Server-state cache | Use for profile, inventory metadata, world/session lists, and non-frame-critical API data. |
| Socket.IO | 4.8.3 | Realtime client/server transport | Use for party/session sync, chat/emotes, reliable event channels, and room/shard management. |
| socket.io-client | 4.8.3 | Browser realtime client | Pair with Socket.IO server for multiplayer events. |
| ws | 8.21.0 | Low-level WebSocket | Use only for custom high-frequency gameplay transport if Socket.IO overhead becomes limiting. |
| Fastify | 5.8.5 | HTTP API server | Use for profile, account, inventory, world metadata, and health endpoints. |
| @fastify/websocket | 11.2.0 | WebSocket support for Fastify | Use if implementing raw WebSocket channels instead of Socket.IO for gameplay sync. |
| Prisma | 7.8.0 | Type-safe database toolkit | Strong fit if schema migrations and generated DB client are desired. |
| drizzle-orm | 0.45.2 | Lightweight TypeScript ORM | Strong fit if lower abstraction and explicit SQL-like queries are preferred. |
| redis | 6.0.0 | Official Redis client | Use for Redis commands, presence, and queues when the official client is enough. |
| ioredis | 5.11.1 | Redis client alternative | Use when cluster/sentinel ergonomics are important. |

### Development Tools

| Tool | Purpose | Notes |
|------|---------|-------|
| npm workspaces or pnpm workspaces | Monorepo organization | Use `apps/web`, `apps/server`, and `packages/shared` so message schemas and item/entity types are shared. |
| ESLint + Prettier | Code quality and formatting | Configure once at repo root; avoid conflicting per-app settings. |
| Vitest | Unit tests | Use for pure gameplay systems, generators, inventory/crafting rules, and message validation. |
| Playwright | Browser/e2e tests | Use for menu/HUD flows and smoke-testing scene load, canvas nonblank checks, and multiplayer session flows. |
| Docker Compose | Local infrastructure | Run PostgreSQL and Redis locally with repeatable ports and seed data. |

## Installation

```bash
# Upgrade Node first; this repo shell currently reports v20.16.0.
# Target Node 22 LTS or at least Node 20.19+.

# Frontend core
npm install react react-dom three @react-three/fiber @react-three/drei @react-three/rapier zustand @tanstack/react-query socket.io-client

# Backend core
npm install fastify socket.io @fastify/websocket ws prisma drizzle-orm redis ioredis

# Dev dependencies
npm install -D typescript vite vitest playwright eslint prettier @types/node @types/react @types/react-dom @types/three
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Three.js + R3F | Babylon.js | If built-in editor/tooling and a heavier engine-style abstraction become more valuable than React ecosystem fit. |
| Rapier | Cannon.js | If the team wants simpler physics and accepts weaker modern maintenance/performance characteristics. |
| Socket.IO | Raw WebSocket via `ws` | If profiling shows Socket.IO overhead harms high-frequency position/vehicle updates. |
| Fastify | NestJS | If the backend grows into many teams/modules and stronger framework conventions are worth the overhead. |
| PostgreSQL | MongoDB | If the world model becomes document-first and relational consistency is less important; not recommended for initial authoritative gameplay state. |
| Redis | In-memory process state | Only acceptable for a throwaway prototype; not acceptable once multiple server instances or persistence-adjacent presence are needed. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Client-authoritative inventory/fuel/camp logic | Enables cheating and desync in loot, resource, and trap systems. | Server-authoritative commands with validation and idempotent persistence. |
| Loading the whole map into the browser | Breaks CPU, GPU, memory, and network targets as worlds grow. | Chunk streaming with current/nearby/recent cache windows. |
| Fixed global starter spawn | Conflicts with requirement for random organic shared-world spawning. | Server-selected valid random spawn plus saved last safe location. |
| Building production assets in `assets-inspiration/` | Requirement says inspiration assets are references, not runtime assets. | Copy or generate optimized assets under `public/assets`, `src/assets`, or an agreed runtime path. |
| Vite 8 on Node 20.16.0 | Official Vite docs require Node 20.19+ or 22.12+. | Upgrade Node before scaffolding the frontend. |

## Stack Patterns by Variant

**If building the first playable vertical slice:**
- Use a single Node/TypeScript backend process with Fastify + Socket.IO, PostgreSQL, and Redis.
- Because it proves multiplayer, persistence, chunks, and authority without premature microservices.

**If high-frequency vehicle sync becomes too heavy:**
- Keep Socket.IO for rooms, party, chat, and reliable events; add raw WebSocket or WebRTC-style transport only for high-rate movement channels after profiling.
- Because the simpler reliable event model is better until real bottlenecks are measured.

**If world generation becomes CPU-heavy:**
- Move chunk generation to worker processes/jobs and persist generated chunks before serving them.
- Because synchronous generation inside realtime tick loops will cause frame/network spikes.

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| React 19.2.7 | @react-three/fiber 9.6.1 | R3F 9 pairs with React 19. |
| @react-three/fiber 9.6.1 | Three.js >=0.156 | Current Three.js 0.184.0 satisfies peer range. |
| @react-three/drei 10.7.7 | React 19, R3F 9, Three.js >=0.159 | Current selected versions satisfy peer ranges. |
| @react-three/rapier 2.2.0 | React 19, R3F >=9.0.4, Three.js >=0.159 | Current selected versions satisfy peer ranges. |
| Vite 8.0.16 | Node 20.19+ or 22.12+ | Local Node v20.16.0 must be upgraded before scaffolding. |

## Sources

- https://react.dev/versions - React current docs/version policy; latest docs major is React 19.2.
- https://vite.dev/guide/ - Vite Node engine requirement.
- https://vite.dev/blog/announcing-vite8 - Vite 8 release context.
- https://r3f.docs.pmnd.rs/getting-started/installation - R3F React 18/19 pairing guidance.
- https://threejs.org/ - Three.js current release indicator.
- https://rapier.rs/docs/ - Rapier purpose and real-time physics fit.
- https://socket.io/docs/v4/ - Socket.IO realtime transport model.
- https://www.postgresql.org/docs/current/index.html - PostgreSQL current supported docs.
- https://redis.io/docs/latest/ - Redis current documentation.
- npm registry queries on 2026-06-21 for package versions and peer dependencies.

---
*Stack research for: browser-based 3D multiplayer exploration game*
*Researched: 2026-06-21*
