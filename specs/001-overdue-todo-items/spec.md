# Feature Specification: Overdue Todo Items

**Feature Branch**: `001-overdue-todo-items`

**Created**: 2026-08-11

**Status**: Draft

## Clarifications

### Session 2026-08-11

- Q: What should the overdue indicator look like on a todo card? → A: Combine a red (Danger color) due-date text style AND an explicit "Overdue" text label — not relying on color alone, for accessibility.

**Input**: User description: "# Support for Overdue Todo Items

## User Story

**As a** todo application user
**I want to** easily identify and distinguish overdue tasks in my todo list
**So that** I can prioritize my work and quickly see which tasks are past their due date

## Description

Users need a clear, visual way to identify which todos have not been completed by their due date. This helps users quickly spot overdue items without having to manually check dates against today's date."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Visually Identify Overdue Todos (Priority: P1)

As a user viewing my todo list, I want incomplete todos whose due date has
passed to stand out visually, so I can immediately see which tasks need my
attention without comparing each due date to today's date myself.

**Why this priority**: This is the core value of the feature — without a
visual indicator, users gain nothing. It alone delivers the requested outcome
and is a complete, demonstrable slice of functionality.

**Independent Test**: Can be fully tested by creating todos with due dates in
the past, present, and future (some completed, some not) and confirming that
only incomplete todos with a past due date show the overdue indicator.

**Acceptance Scenarios**:

1. **Given** an incomplete todo with a due date earlier than today, **When**
   the user views the todo list, **Then** the todo displays a visually
   distinct overdue indicator combining a red (Danger color) due-date style
   with an explicit "Overdue" text label.
2. **Given** a completed todo with a due date earlier than today, **When**
   the user views the todo list, **Then** the todo does NOT display an
   overdue indicator.
3. **Given** an incomplete todo with a due date of today or in the future,
   **When** the user views the todo list, **Then** the todo does NOT display
   an overdue indicator.
4. **Given** an incomplete todo with no due date set, **When** the user views
   the todo list, **Then** the todo does NOT display an overdue indicator.

---

### User Story 2 - Overdue Status Stays Accurate After Edits (Priority: P2)

As a user, when I change a todo's due date or mark it complete/incomplete, I
want the overdue indicator to update immediately, so the list always reflects
the true state of my tasks without needing a page refresh.

**Why this priority**: Builds on User Story 1 by ensuring the indicator
remains trustworthy as data changes. Without this, users could be misled by a
stale overdue indicator after editing a todo.

**Independent Test**: Can be fully tested by editing an overdue todo's due
date to a future date and confirming the indicator disappears, and by marking
an overdue todo complete and confirming the indicator disappears — both
without reloading the page.

**Acceptance Scenarios**:

1. **Given** a todo currently showing the overdue indicator, **When** the
   user edits its due date to today or a future date, **Then** the overdue
   indicator is removed immediately.
2. **Given** a todo with a due date in the future, **When** the user edits
   its due date to a date earlier than today, **Then** the overdue indicator
   appears immediately.
3. **Given** a todo currently showing the overdue indicator, **When** the
   user marks it as complete, **Then** the overdue indicator is removed
   immediately.
4. **Given** a completed todo with a past due date, **When** the user marks
   it as incomplete again, **Then** the overdue indicator reappears
   immediately.

### Edge Cases

- What happens when a todo's due date is exactly today? It is NOT considered
  overdue (overdue means the due date has fully passed).
- How does the system handle a todo whose due date is cleared (removed)? It
  is NOT considered overdue, consistent with todos that never had a due date.
- How does the system handle todos when the user's local date changes (e.g.,
  leaving the app open past midnight)? The overdue indicator is re-evaluated
  the next time the todo list is rendered.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST display a visually distinct overdue indicator on
  any incomplete todo whose due date is earlier than the current date.
- **FR-002**: System MUST NOT display an overdue indicator on a completed
  todo, regardless of its due date.
- **FR-003**: System MUST NOT display an overdue indicator on a todo that has
  no due date set.
- **FR-004**: System MUST NOT display an overdue indicator on an incomplete
  todo whose due date is today or in the future.
- **FR-005**: System MUST re-evaluate a todo's overdue status whenever the
  todo list is displayed, based on the current date and the todo's stored due
  date and completion status (no separate "overdue" field is persisted).
- **FR-006**: System MUST update the overdue indicator immediately, without
  requiring a page reload, when a user edits a todo's due date.
- **FR-007**: System MUST update the overdue indicator immediately, without
  requiring a page reload, when a user toggles a todo's completion status.
- **FR-008**: The overdue indicator MUST combine the existing Danger color
  (applied to the due date text) with an explicit "Overdue" text label, so the
  indicator does not rely on color alone and remains consistent with the
  application's existing design system (colors, spacing, and component
  patterns).

### Key Entities

- **Todo**: Existing entity with a title, optional due date, and completion
  status. This feature adds a derived, non-persisted "overdue" state,
  computed as: due date is set AND due date is earlier than today AND the
  todo is not completed.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can identify every overdue todo in their list at a glance,
  without checking any due date against today's date manually.
- **SC-002**: 100% of incomplete todos with a due date earlier than today
  display the overdue indicator.
- **SC-003**: 0% of completed todos display the overdue indicator, regardless
  of due date.
- **SC-004**: The overdue indicator reflects a due-date edit or completion
  toggle immediately, with no page refresh required.

## Assumptions

- "Overdue" is defined at day-level granularity: a todo is overdue if its due
  date (calendar day) is earlier than the current calendar day in the user's
  local time, and the todo is not completed. A todo due "today" is not yet
  overdue.
- Overdue status is computed on the client from the existing `dueDate` and
  `completed` fields; no new backend fields, endpoints, or schema changes are
  required.
- Only visual differentiation is in scope. Sorting, grouping, filtering, or
  counting overdue todos is out of scope, consistent with the "no advanced
  filtering" constraint in the functional requirements.
- No reminders or notifications for overdue todos are in scope, consistent
  with the existing "no reminders or notifications" exclusion.
