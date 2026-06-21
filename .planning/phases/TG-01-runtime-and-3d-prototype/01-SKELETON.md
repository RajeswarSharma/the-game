# Phase 1 Walking Skeleton

**Mode:** MVP
**Created:** 2026-06-21
**Phase:** 1 - Runtime And 3D Prototype

## Purpose

Create the smallest end-to-end runtime that proves the project can become the-game:

1. Developer runs the repo under Node 22.
2. Web app opens in the browser.
3. Server shell responds locally.
4. Shared package exports constants used by both sides.
5. Player enters a generic 3D test field.
6. Player can move a primitive cube avatar.
7. Player can interact with a primitive jeep-like vehicle stub.
8. Debug overlay shows FPS, entities, chunks, and network placeholders.
9. Automated smoke checks catch blank canvas and missing overlay regressions.

## Walking Skeleton Boundaries

### In Scope

- npm workspaces: `apps/web`, `apps/server`, `packages/shared`.
- Vite + React + R3F browser scene.
- Fastify + Socket.IO shell with mock status only.
- Docker Compose local PostgreSQL and Redis services.
- Generic test field, not branded biome art.
- Primitive cube avatar and primitive starter jeep silhouette.
- Playwright smoke check for nonblank canvas and overlay labels.

### Out Of Scope

- Real auth, profile, inventory, multiplayer, chunks, resources, caves, camps, looting, or persistence.
- Final terrain art, GLB assets, asset pipeline, or vehicle/avatar customization.
- Production deployment or CDN setup.

## End-To-End Demo

After Phase 1 execution:

```bash
nvm use
npm install
npm run dev
```

Expected:

- Web app available at the documented Vite URL.
- Server health endpoint available at the documented Fastify URL.
- Browser scene renders a generic test field.
- Debug overlay shows `FPS`, `Entities`, `Chunks`, `Network`.
- Avatar and vehicle silhouettes are recognizable but primitive.

## Plan Map

| Plan | Purpose | Wave | Requirements |
|------|---------|------|--------------|
| 01-01 | Runtime/workspace scaffold | 1 | SETUP-01, SETUP-02, SETUP-03, SETUP-04 |
| 01-02 | Local PostgreSQL/Redis services | 2 | SETUP-05 |
| 01-03 | Web scene, terrain, camera | 2 | SCENE-01, SCENE-02, SCENE-03 |
| 01-04 | Avatar movement, vehicle stub, physics | 3 | SCENE-04, SCENE-05, AVTR-01 |
| 01-05 | Debug overlay and smoke checks | 4 | PERF-01 |
