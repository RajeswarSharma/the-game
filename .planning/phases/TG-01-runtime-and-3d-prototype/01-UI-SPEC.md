---
phase: 1
slug: runtime-and-3d-prototype
status: approved
shadcn_initialized: false
preset: none
created: 2026-06-21
---

# Phase 1 — UI Design Contract

> Visual and interaction contract for the runtime and 3D prototype phase.

---

## Design System

| Property | Value |
|----------|-------|
| Tool | none |
| Preset | not applicable |
| Component library | none |
| Icon library | lucide-react when DOM icons are needed |
| Font | system UI stack: `Inter`, `ui-sans-serif`, `system-ui`, `sans-serif` |

Phase 1 should avoid installing a full UI component system. The only required visible UI is a lightweight debug/performance overlay and minimal app shell affordances needed to launch the scene.

---

## Scene Contract

| Element | Contract |
|---------|----------|
| First scene | Generic test field, not a branded forest valley |
| Terrain | Flat or gently varied ground plane with simple test blocks and physics probes |
| Avatar | Primitive cube-character silhouette with readable head/body/limbs |
| Vehicle | Primitive starter jeep/off-road silhouette with body, cabin, wheels, and interaction zone |
| Lighting | Simple daylight or neutral studio lighting sufficient for visibility |
| Camera | Third-person exploration camera that can frame avatar and vehicle interaction |

The scene should be readable and functional, not cinematic. Do not spend Phase 1 time on final terrain art, final materials, post-processing, or production asset imports.

---

## Spacing Scale

Declared values (must be multiples of 4):

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Inline metric gaps |
| sm | 8px | Debug row spacing |
| md | 16px | Overlay padding |
| lg | 24px | Overlay-to-edge offset on desktop |
| xl | 32px | Reserved for future panels |
| 2xl | 48px | Reserved for future screens |
| 3xl | 64px | Reserved for future screens |

Exceptions: none

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 14px | 500 | 1.4 |
| Label | 12px | 600 | 1.3 |
| Heading | 16px | 700 | 1.3 |
| Display | 20px | 700 | 1.2 |

Do not use viewport-scaled font sizes. Keep debug overlay text compact and stable.

---

## Color

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | `#101820` | Debug overlay surface and app shell background |
| Secondary (30%) | `#24313d` | Metric row separators and muted panels |
| Accent (10%) | `#2fb7ff` | Active labels, metric highlights, focused controls |
| Destructive | `#ff5a5f` | Error/failing metric states only |

Accent reserved for: FPS label, active interaction prompt, selected debug tab, passing smoke status. Avoid broad blue washes or one-note dark-blue theming.

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Primary CTA | `Enter Prototype` |
| Loading state | `Loading prototype...` |
| Empty state heading | `Scene unavailable` |
| Empty state body | `The prototype scene did not initialize. Check the console and retry.` |
| Error state | `Prototype error: reload the page or check the dev server logs.` |
| Destructive confirmation | Not applicable in Phase 1 |

Visible copy should be minimal. Do not add in-app instructions describing all features or keyboard shortcuts unless needed for immediate control discovery.

---

## Debug Overlay Contract

The overlay should be compact, edge-anchored, and non-blocking.

Required metrics:

- `FPS`
- `Entities`
- `Chunks`
- `Network`

Required placeholder values:

- `Chunks` may show `1 loaded` or `placeholder` before real chunking exists.
- `Network` may show `offline mock` before realtime backend exists.

Required visual states:

- Passing metric: accent blue or neutral text.
- Warning metric: amber `#ffcc66`.
- Failing metric: destructive red.

---

## Registry Safety

| Registry | Blocks Used | Safety Gate |
|----------|-------------|-------------|
| shadcn official | none | not required |
| third-party registries | none | no third-party UI blocks allowed in Phase 1 |

---

## Checker Sign-Off

- [x] Dimension 1 Copywriting: PASS
- [x] Dimension 2 Visuals: PASS
- [x] Dimension 3 Color: PASS
- [x] Dimension 4 Typography: PASS
- [x] Dimension 5 Spacing: PASS
- [x] Dimension 6 Registry Safety: PASS

**Approval:** approved 2026-06-21
