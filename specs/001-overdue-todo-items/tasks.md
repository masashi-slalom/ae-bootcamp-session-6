---

description: "Task list template for feature implementation"
---

# Tasks: Overdue Todo Items

**Input**: Design documents from `/specs/001-overdue-todo-items/`

**Prerequisites**: plan.md (required), spec.md (required for user stories)

**Tests**: Included — the project constitution (Principle II: Test-First & Comprehensive
Coverage) and `docs/testing-guidelines.md` require tests colocated in `__tests__/` for new
behavior, so test tasks are part of each phase below.

**Organization**: Tasks are grouped by user story to enable independent implementation and
testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

This is the existing npm-workspaces monorepo. All changes are confined to the frontend package:
`packages/frontend/src/`. The backend (`packages/backend/`) is unchanged — overdue status is
computed on the client and is not persisted or served by the API.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Scaffold the new colocated helper module used by all user stories

- [X] T001 Create `packages/frontend/src/utils/` directory with a `__tests__/` subdirectory to
      host the new overdue-detection helper (no new dependencies or config changes required)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core overdue-detection logic that both user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T002 [P] Implement `isOverdue(todo, referenceDate = new Date())` pure helper in
      `packages/frontend/src/utils/overdue.js`, returning `true` only when `todo.dueDate` is set,
      is earlier than `referenceDate` at day-level granularity, and `todo.completed` is falsy
      (FR-001–FR-005)
- [X] T003 [P] Add unit tests for `isOverdue` in
      `packages/frontend/src/utils/__tests__/overdue.test.js` covering: incomplete + past due
      date (true), completed + past due date (false), incomplete + due today (false), incomplete
      + future due date (false), and no due date set (false)

**Checkpoint**: Foundation ready — `isOverdue` is implemented and unit-tested; both user stories
can now build on it.

---

## Phase 3: User Story 1 - Visually Identify Overdue Todos (Priority: P1) 🎯 MVP

**Goal**: Incomplete todos whose due date has passed display a combined red (Danger color) due
date style with an explicit "Overdue" text label, so users can spot them at a glance.

**Independent Test**: Render `TodoCard` with todos covering past/present/future due dates and
completed/incomplete states; confirm only incomplete + past-due todos show the overdue indicator.

### Tests for User Story 1

- [X] T004 [P] [US1] Add rendering tests to
      `packages/frontend/src/components/__tests__/TodoCard.test.js`: incomplete + past due date
      shows the "Overdue" label and danger-colored due date (AS1); completed + past due date shows
      no indicator (AS2); incomplete + future/today due date shows no indicator (AS3); no due date
      shows no indicator (AS4)

### Implementation for User Story 1

- [X] T005 [US1] Import `isOverdue` from `../utils/overdue` and compute an `overdue` boolean from
      the `todo` prop in `packages/frontend/src/components/TodoCard.js` (depends on T002)
- [X] T006 [US1] Render the "Overdue" text label next to the due date and apply an `overdue` CSS
      class to the due-date element when `overdue` is true, in
      `packages/frontend/src/components/TodoCard.js` (depends on T005)
- [X] T007 [P] [US1] Add a `.todo-due-date.overdue` style rule using `var(--danger-color)` and
      bold font-weight in `packages/frontend/src/App.css` (FR-008)

**Checkpoint**: User Story 1 is fully functional and independently testable — overdue todos are
visually distinguishable. This is the MVP.

---

## Phase 4: User Story 2 - Overdue Status Stays Accurate After Edits (Priority: P2)

**Goal**: The overdue indicator updates immediately (no page reload) when a todo's due date is
edited or its completion status is toggled, since it is recomputed on every render.

**Independent Test**: Edit an overdue todo's due date to a future date and confirm the indicator
disappears; mark an overdue todo complete and confirm the indicator disappears — both without
reloading the page.

### Tests for User Story 2

- [X] T008 [US2] Add a test to
      `packages/frontend/src/components/__tests__/TodoCard.test.js` that re-renders `TodoCard`
      with an updated `dueDate` prop (future → past and past → future) and asserts the overdue
      indicator toggles accordingly (depends on T006)
- [X] T009 [US2] Add a test to
      `packages/frontend/src/components/__tests__/TodoCard.test.js` that re-renders `TodoCard`
      with an updated `completed` prop and asserts the overdue indicator is removed/reappears
      accordingly (depends on T006)
- [X] T010 [P] [US2] Add an end-to-end test to
      `packages/frontend/src/__tests__/App.test.js` that edits a todo's due date via the UI and
      toggles its completion, asserting the overdue indicator updates immediately without a page
      reload (depends on T006)

**Checkpoint**: User Story 2 is independently verified — no additional production code is needed
beyond User Story 1, since `overdue` is recomputed from props on every render.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Validate quality gates across both user stories

- [X] T011 [P] Run `npm test --workspace=packages/frontend -- --coverage` and confirm the new
      overdue logic/UI meets the project's 80%+ coverage target (`docs/testing-guidelines.md`)
- [X] T012 [P] Review `packages/frontend/src/components/TodoCard.js` and
      `packages/frontend/src/utils/overdue.js` against `docs/coding-guidelines.md` (naming, import
      order, comments explain "why" not "what")

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS both user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion and on User Story 1's
  rendering changes (T006), since it tests the same rendered indicator under changing props
- **Polish (Phase 5)**: Depends on both user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — no dependency on other stories
- **User Story 2 (P2)**: Builds on User Story 1's `TodoCard` changes (T006) to verify the
  indicator reacts to prop changes; introduces no new production code of its own

### Within Each User Story

- Tests MUST be written and FAIL before implementation
- Helper/logic before UI rendering
- Rendering before styling
- Story complete before moving to the next priority

### Parallel Opportunities

- T002 and T003 (Foundational) can run in parallel — different files
- T004 (US1 tests) and T007 (US1 styling) can run in parallel with T005/T006 — different files
- T010 (US2, `App.test.js`) can run in parallel with T008/T009 (US2, `TodoCard.test.js`) —
  different files
- T011 and T012 (Polish) can run in parallel — independent checks

---

## Parallel Example: Foundational Phase

```bash
# Launch both foundational tasks together:
Task: "Implement isOverdue helper in packages/frontend/src/utils/overdue.js"
Task: "Add unit tests for isOverdue in packages/frontend/src/utils/__tests__/overdue.test.js"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks both stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Demo the visible overdue indicator

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Demo (MVP!)
3. Add User Story 2 → Test independently → Demo
4. Complete Polish phase → Final validation

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- No `contracts/`, `data-model.md`, or `research.md` exist for this feature (no new API
  endpoints or entities — see plan.md), so tasks are derived directly from spec.md and plan.md
- Commit after each task or logical group
- Stop at the Phase 3 checkpoint to validate User Story 1 independently before starting User
  Story 2
