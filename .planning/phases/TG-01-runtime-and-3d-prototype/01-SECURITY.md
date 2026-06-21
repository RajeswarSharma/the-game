---
phase: 1
slug: runtime-and-3d-prototype
status: verified
threats_open: 0
asvs_level: 1
created: 2026-06-21
---

# Phase 1 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| Browser client -> Node server | Prototype web app can call Fastify endpoints and receive Socket.IO prototype status events. | Health/status metadata only in Phase 1. |
| Node server -> process environment | Server reads local runtime configuration. | Port and host for startup; config module also handles local database/Redis URLs for future use. |
| Developer shell -> local services | Docker Compose defines local PostgreSQL and Redis dependencies. | Local-only development credentials and service ports. |
| Web UI -> local prototype state | Browser controls mutate local Zustand stores. | Avatar/vehicle positions, mode, entity count, FPS, chunk placeholder, network placeholder. |
| Shared package -> web/server packages | Shared constants are imported by both runtime shells. | Prototype constants for chunks, network status, and entity labels. |

---

## Threat Register

| Threat ID | Category | Component | Disposition | Mitigation | Status |
|-----------|----------|-----------|-------------|------------|--------|
| T-01-01 | Tampering | Runtime tooling | mitigate | `.nvmrc` contains `22.17.0` and root `package.json` requires Node `>=22.17.0`. | closed |
| T-01-02 | Information Disclosure | Server health endpoint | mitigate | `apps/server/src/health.ts` returns only `ok`, `service`, `mode`, and dependency labels; no raw environment values. | closed |
| T-01-03 | Tampering | Shared prototype constants | mitigate | `packages/shared/src/prototype.ts` defines Phase 1 constants and `packages/shared/src/index.ts` re-exports them. | closed |
| T-01-04 | Spoofing | Development credentials | mitigate | `.env.example` uses obvious local-only placeholders for PostgreSQL and Redis. | closed |
| T-01-05 | Information Disclosure | Health dependency reporting | mitigate | Health payload reports `postgres: "configured"` and `redis: "configured"` without database or Redis URLs. | closed |
| T-01-06 | Tampering | Local Docker services | mitigate | `docker-compose.yml` explicitly sets local PostgreSQL user, password, database, ports, and named volumes. | closed |
| T-01-07 | Repudiation | Prototype scene scope | mitigate | Scene components are named `PrototypeScene`, `TestField`, and `PrototypeCamera`; constants keep chunk/world values as prototype placeholders. | closed |
| T-01-08 | Denial of Service | Canvas rendering regression | mitigate | `PrototypeScene` exposes `data-testid="prototype-canvas"` and Playwright smoke coverage verifies visible, nonblank rendering. | closed |
| T-01-09 | Denial of Service | UI overlay interaction | mitigate | `PrototypeShell` keeps scene first and `DebugOverlay` is compact, edge anchored, and `pointerEvents: "none"`. | closed |
| T-01-10 | Tampering | Prototype gameplay state | mitigate | `prototypeStore` keeps walking/driving, avatar, and vehicle state local; shared network status remains `offline mock`. | closed |
| T-01-11 | Denial of Service | Keyboard controls | mitigate | `PrototypeControls` uses window key listeners with cleanup and does not create hidden focus traps. | closed |
| T-01-12 | Denial of Service | Vehicle physics prototype | mitigate | Vehicle behavior is a kinematic local stub with enter/exit and movement only; no server persistence or authority is implied. | closed |
| T-01-13 | Information Disclosure | Metrics overlay | mitigate | `DebugOverlay` displays only FPS, Entities, Chunks, and Network values from prototype stores. | closed |
| T-01-14 | Denial of Service | Smoke test stability | mitigate | Playwright smoke tests assert labels and nonblank pixels only; they do not assert exact FPS. | closed |
| T-01-15 | Denial of Service | Overlay obstruction | mitigate | Overlay is fixed to the upper-left edge with compact dimensions and pointer events disabled. | closed |

*Status: open - closed*
*Disposition: mitigate (implementation required) - accept (documented risk) - transfer (third-party)*

---

## Accepted Risks Log

No accepted risks.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-06-21 | 15 | 15 | 0 | Codex via `$gsd-secure-phase 1` |

---

## Evidence

| Evidence Area | Files Checked | Result |
|---------------|---------------|--------|
| Runtime lock | `.nvmrc`, `package.json` | Node 22.17.0 is pinned locally and required by package engines. |
| Health and config leakage | `apps/server/src/health.ts`, `apps/server/src/index.ts`, `apps/server/src/config.ts`, `apps/server/src/config.test.ts` | Health/status routes expose only fixed status metadata; raw database/Redis URLs are confined to config/default files and tests. |
| Local services | `docker-compose.yml`, `.env.example` | PostgreSQL and Redis are explicitly local development scaffolding with local placeholders. |
| Shared constants | `packages/shared/src/prototype.ts`, `packages/shared/src/index.ts` | Shared prototype values are centralized and re-exported. |
| Scene prototype scope | `PrototypeScene.tsx`, `TestField.tsx`, `PrototypeCamera.tsx`, `sceneConstants.ts` | Component naming and constants identify the scene as a prototype test field. |
| Local interaction state | `prototypeStore.ts`, `PrototypeControls.tsx`, `AvatarPrototype.tsx`, `VehiclePrototype.tsx` | Walking/driving state is browser-local and not persisted or represented as authoritative gameplay. |
| Metrics and smoke tests | `metricsStore.ts`, `DebugOverlay.tsx`, `prototype.spec.ts`, `playwright.config.ts`, `vitest.config.ts` | Overlay is non-sensitive and smoke tests verify labels plus nonblank rendering without exact FPS assertions. |

## Summary Threat Flags

No `## Threat Flags` sections were present in the Phase 1 summary artifacts. Threat coverage came from the `<threat_model>` blocks in `01-01-PLAN.md` through `01-05-PLAN.md`.

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-06-21
