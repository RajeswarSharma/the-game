# Phase 1: Runtime And 3D Prototype - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md — this log preserves the alternatives considered.

**Date:** 2026-06-21
**Phase:** 1-Runtime And 3D Prototype
**Areas discussed:** Prototype depth, First scene, Avatar and vehicle fidelity, Backend/local infra strictness, Performance instrumentation

---

## Prototype Depth

| Option | Description | Selected |
|--------|-------------|----------|
| Playable slice | Tiny walk-and-drive prototype proving movement, camera, terrain, vehicle stub, and metrics | ✓ |
| Technical scaffold | App/server shells plus isolated scene/physics proof points | |
| Visual scene only | Impressive 3D scene, less backend/local infra depth | |

**User's choice:** Playable slice.
**Notes:** Phase 1 should prove the runtime through a cohesive but tiny interaction loop, not just disconnected setup tasks.

---

## First Scene

| Option | Description | Selected |
|--------|-------------|----------|
| Forest valley blockout | Cube Wanderers-style grass/forest valley with paths, cliffs, trees, and vehicle area | |
| Generic test field | Plain ground, boxes, lights, physics probes | ✓ |
| Cinematic showcase | More authored scene from inspiration boards | |

**User's choice:** Generic test field.
**Notes:** Avoid early terrain art polish. Preserve extension points for future terrain/chunk work.

---

## Avatar And Vehicle Fidelity

| Option | Description | Selected |
|--------|-------------|----------|
| Recognizable silhouettes | Primitive cube avatar and starter jeep silhouettes | ✓ |
| Pure placeholders | Boxes/capsules only | |
| Near-final style | Spend time polishing production look | |

**User's choice:** Recognizable silhouettes.
**Notes:** Use primitive geometry but make the character and vehicle read correctly.

---

## Backend/Local Infra Strictness

| Option | Description | Selected |
|--------|-------------|----------|
| Real infra from day one | Fastify, shared package, PostgreSQL, Redis, env examples, local service setup | |
| Mock backend first | Frontend scene works first, backend shells are minimal | ✓ |
| Backend-only foundation | Prioritize server/shared/local infra before the 3D scene | |

**User's choice:** Mock backend first.
**Notes:** Still create backend/shared shells and local service setup, but avoid deep persistence integration in Phase 1.

---

## Performance Instrumentation

| Option | Description | Selected |
|--------|-------------|----------|
| Overlay + smoke checks | FPS/entity/chunk/network overlay plus canvas/nonblank and basic threshold checks | ✓ |
| Overlay only | Show metrics but no automated checks yet | |
| Full gates | Stricter automated thresholds from Phase 1 | |

**User's choice:** Overlay + smoke checks.
**Notes:** Phase 1 should include visible metrics and basic automated confidence without full production performance gates.

## the agent's Discretion

- Exact primitive dimensions and colors.
- Exact workspace/package-manager details if they satisfy the locked stack and are documented.
- Exact test command names, provided the checks cover nonblank canvas and basic runtime health.

## Deferred Ideas

- Forest valley scene blockout.
- Cinematic showcase composition.
- Near-final avatar/vehicle styling.
- Deep backend persistence integration.
