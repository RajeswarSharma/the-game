---
phase: 1
slug: runtime-and-3d-prototype
status: approved
nyquist_compliant: true
wave_0_complete: false
created: 2026-06-21
---

# Phase 1 — Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Vitest + Playwright |
| **Config file** | `vitest.config.ts`, `playwright.config.ts` |
| **Quick run command** | `npm run typecheck && npm run test` |
| **Full suite command** | `npm run typecheck && npm run test && npm run test:e2e && npm run build` |
| **Estimated runtime** | ~60 seconds after dependencies install |

---

## Sampling Rate

- **After every task commit:** Run `npm run typecheck && npm run test` once scripts exist.
- **After every plan wave:** Run `npm run typecheck && npm run test && npm run test:e2e`.
- **Before `$gsd-verify-work`:** Full suite must be green.
- **Max feedback latency:** 90 seconds for Phase 1 local checks after install.

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 01-01-01 | 01-01 | 1 | SETUP-01 | T-01 / — | Runtime version documented | config | `npm run typecheck` | ❌ W0 | ⬜ pending |
| 01-01-02 | 01-01 | 1 | SETUP-02 | — | Web app builds without leaking secrets | build | `npm run build --workspace apps/web` | ❌ W0 | ⬜ pending |
| 01-01-03 | 01-01 | 1 | SETUP-03 | — | Server health path exposes no secrets | unit | `npm run test --workspace apps/server` | ❌ W0 | ⬜ pending |
| 01-02-01 | 01-02 | 1 | SETUP-05 | — | Local service env uses non-production placeholders | config | `docker compose config` | ❌ W0 | ⬜ pending |
| 01-03-01 | 01-03 | 2 | SCENE-01 | — | Browser scene renders without blank canvas | e2e | `npm run test:e2e --workspace apps/web` | ❌ W0 | ⬜ pending |
| 01-03-02 | 01-03 | 2 | SCENE-02 | — | Test field exists and is visible | e2e | `npm run test:e2e --workspace apps/web` | ❌ W0 | ⬜ pending |
| 01-04-01 | 01-04 | 3 | SCENE-04 | — | Avatar movement is local-only prototype state | e2e | `npm run test:e2e --workspace apps/web` | ❌ W0 | ⬜ pending |
| 01-04-02 | 01-04 | 3 | SCENE-05 | — | Physics stubs do not claim authoritative gameplay | unit/e2e | `npm run test && npm run test:e2e` | ❌ W0 | ⬜ pending |
| 01-05-01 | 01-05 | 4 | PERF-01 | — | Metrics overlay does not expose secrets or PII | e2e | `npm run test:e2e --workspace apps/web` | ❌ W0 | ⬜ pending |

*Status: ⬜ pending · ✅ green · ❌ red · ⚠️ flaky*

---

## Wave 0 Requirements

- [ ] `vitest.config.ts` — workspace test config.
- [ ] `playwright.config.ts` — browser smoke config.
- [ ] `apps/web/e2e/prototype.spec.ts` — canvas/nonblank and overlay checks.
- [ ] `apps/server/src/health.test.ts` — health payload/route test.
- [ ] `package.json` — scripts for `typecheck`, `test`, `test:e2e`, and `build`.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Drive feel is understandable | SCENE-03, SCENE-05 | Automated checks can verify interaction exists but not whether the camera/vehicle feels understandable | Run the web app, move around, enter the vehicle stub, drive briefly, exit, and confirm the camera keeps the avatar/vehicle framed. |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies.
- [x] Sampling continuity: no 3 consecutive tasks without automated verify.
- [x] Wave 0 covers all MISSING references.
- [x] No watch-mode flags.
- [x] Feedback latency < 90s target after install.
- [x] `nyquist_compliant: true` set in frontmatter.

**Approval:** approved 2026-06-21
