# Implementation Plan: Overdue Todo Items

**Branch**: `001-overdue-todo-items` | **Date**: 2026-08-11 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-overdue-todo-items/spec.md`

**Note**: This template is filled in by the `/speckit-plan` command; its definition describes the execution workflow.

## Summary

Visually distinguish incomplete todos whose due date has passed by combining
the existing Danger color with an explicit "Overdue" text label on the todo
card, computed purely on the client from the existing `dueDate` and
`completed` fields (no backend/API/schema changes). The indicator recomputes
whenever the list re-renders, so editing a due date or toggling completion
updates it immediately.

## Technical Context

**Language/Version**: JavaScript (ES2020+), Node.js v16+

**Primary Dependencies**: React 18 (frontend, `packages/frontend`), Express.js
4 + better-sqlite3 (backend, `packages/backend` — unchanged by this feature)

**Storage**: Existing SQLite database via `better-sqlite3`; no schema changes
(overdue status is derived, not persisted)

**Testing**: Jest + `@testing-library/react` (frontend), Jest + Supertest
(backend, not exercised by this feature)

**Target Platform**: Web (desktop-focused browser UI), served by the existing
Express API

**Project Type**: Web application (existing npm-workspaces monorepo:
`packages/frontend` + `packages/backend`)

**Performance Goals**: No new performance targets; overdue computation is an
O(1) date comparison per todo, negligible relative to existing render cost

**Constraints**: Must not require a page reload to reflect due-date/completion
edits (FR-006, FR-007); must not rely on color alone for accessibility (FR-008)

**Scale/Scope**: Single-user todo list of the existing size/shape; no new
entities or endpoints

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Check | Status |
|---|---|---|
| I. Code Quality & Consistency | New logic follows existing naming/import conventions; overdue check extracted as a small, single-purpose helper (DRY/KISS/SRP) | PASS |
| II. Test-First & Comprehensive Coverage | New/updated tests will be colocated in `__tests__/` for the helper and `TodoCard`, covering all acceptance scenarios in the spec | PASS |
| III. User Experience Consistency | Reuses existing `--danger-color` design token and adds a text label rather than a new ad-hoc style; meets WCAG AA by not relying on color alone | PASS |
| IV. Scope Discipline & Simplicity (YAGNI) | No sorting/filtering/counting/notifications added; strictly the visual indicator described in the spec | PASS |
| V. Monorepo Workspace Structure | All changes confined to `packages/frontend`; no backend or cross-package changes | PASS |

No violations — Complexity Tracking table is not needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-overdue-todo-items/
├── plan.md              # This file (/speckit-plan command output)
├── research.md          # Phase 0 output (/speckit-plan command)
├── data-model.md        # Phase 1 output (/speckit-plan command)
├── quickstart.md        # Phase 1 output (/speckit-plan command)
└── tasks.md             # Phase 2 output (/speckit-tasks command - NOT created by /speckit-plan)
```

No `contracts/` directory is generated for this feature: it introduces no new
API endpoints or external interfaces (overdue status is computed entirely on
the client from data already returned by the existing todo API).

### Source Code (repository root)

```text
packages/frontend/
├── src/
│   ├── components/
│   │   ├── TodoCard.js          # Add overdue indicator (color + "Overdue" label)
│   │   └── __tests__/
│   │       └── TodoCard.test.js # Add overdue scenarios (FR-001..FR-008)
│   ├── utils/                   # New: colocated pure helper
│   │   ├── overdue.js           # isOverdue(todo, referenceDate = new Date())
│   │   └── __tests__/
│   │       └── overdue.test.js
│   └── styles/
│       └── theme.css            # Reuse --danger-color; no new tokens needed
└── (no other files touched)

packages/backend/
└── (unchanged — overdue status is not persisted or served by the API)
```

**Structure Decision**: This is a frontend-only change within the existing
`packages/frontend` package. A small pure helper (`src/utils/overdue.js`) is
added so the overdue rule (FR-001–FR-005) is unit-testable independently of
`TodoCard`'s rendering, while `TodoCard.js` is updated to render the
color+label indicator (FR-006–FR-008). No new packages, routes, or services
are introduced, consistent with the Monorepo Workspace Structure principle.

## Complexity Tracking

*No constitution violations — this section is intentionally left without
entries.*

