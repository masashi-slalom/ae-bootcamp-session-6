<!--
Sync Impact Report
Version change: (unratified template) → 1.0.0
Modified principles: N/A (initial ratification)
Added sections:
  - Core Principles: I. Code Quality & Consistency, II. Test-First & Comprehensive Coverage,
    III. User Experience Consistency, IV. Scope Discipline & Simplicity, V. Monorepo Workspace
    Structure
  - Technology Stack Constraints
  - Development Workflow & Quality Gates
  - Governance
Removed sections: N/A (template placeholders only)
Templates requiring updates:
  - .specify/templates/plan-template.md ⚠ pending manual review (not modified by this command)
  - .specify/templates/spec-template.md ⚠ pending manual review (not modified by this command)
  - .specify/templates/tasks-template.md ⚠ pending manual review (not modified by this command)
Follow-up TODOs: none
-->

# Todo App Constitution

## Core Principles

### I. Code Quality & Consistency (NON-NEGOTIABLE)
All code MUST follow the conventions in [docs/coding-guidelines.md](../../docs/coding-guidelines.md):
2-space indentation, `camelCase` for variables/functions, `PascalCase` for
components/classes, `UPPER_SNAKE_CASE` for constants, and the prescribed import
order (external libraries → internal modules → styles). Code MUST adhere to
DRY, KISS, and SOLID principles: extract duplicated logic into shared
utilities, prefer the simplest solution that satisfies requirements, and keep
components/functions single-purpose. Comments MUST explain *why*, not *what*.
Errors from operations that can fail MUST be handled explicitly with
actionable feedback to the user. Rationale: consistent style and disciplined
design keep the codebase approachable for every contributor and prevent
regressions from accumulating complexity.

### II. Test-First & Comprehensive Coverage
Every feature or bug fix MUST be accompanied by tests colocated in a
`__tests__/` directory next to the code under test, named `{filename}.test.js`,
per [docs/testing-guidelines.md](../../docs/testing-guidelines.md). Tests MUST
verify behavior, not implementation details, follow the Arrange-Act-Assert
structure, and remain isolated (no shared state, all external dependencies
mocked). The project targets 80%+ coverage across all packages, with critical
user workflows (create, view, complete, edit, delete a todo) covered by
integration tests. New behavior SHOULD have a failing test written before the
implementation that makes it pass. Rationale: tests are the primary safety net
for a codebase with no end-to-end suite; they must be trustworthy and fast to
justify that reliance.

### III. User Experience Consistency
All UI work MUST conform to the design system in
[docs/ui-guidelines.md](../../docs/ui-guidelines.md): the defined color
palette (light/dark mode), 8px spacing grid, typography scale, and Material
Design-inspired component patterns (cards, elevation, 4-8px border radius).
Both light and dark themes MUST be supported and the user's preference
persisted. Interactive elements MUST be keyboard accessible, meet WCAG AA
color contrast, and expose descriptive labels/aria-attributes. Destructive
actions (e.g., delete) MUST require confirmation. Rationale: a single-column,
minimal todo app depends on visual and interaction consistency to feel
trustworthy and stay accessible to all users.

### IV. Scope Discipline & Simplicity (YAGNI)
Implementation MUST stay within the boundaries defined in
[docs/functional-requirements.md](../../docs/functional-requirements.md): a
single-user todo app with create/view/update/delete/complete operations and
optional due dates, persisted through the existing Express backend. Features
explicitly marked out of scope (authentication, multi-user support, priority
levels, categories, search/filtering, bulk operations, undo/redo,
notifications) MUST NOT be implemented without first amending the functional
requirements. Prefer the simplest solution that satisfies a requirement over
speculative generalization. Rationale: a small, well-defined feature set is
easier to keep correct, tested, and consistent with the UI/coding guidelines.

### V. Monorepo Workspace Structure
The project MUST remain organized as an npm-workspaces monorepo with a clear
separation between `packages/frontend` (React) and `packages/backend`
(Express.js), as described in
[docs/project-overview.md](../../docs/project-overview.md). Within each
package, files MUST follow the structure defined in the coding guidelines
(e.g., `components/`, `services/`, colocated `__tests__/`). Cross-package
imports MUST go through each package's public entry points, not internal
files. Rationale: strict package boundaries keep the frontend and backend
independently testable and prevent accidental coupling.

## Technology Stack Constraints

- Frontend: React (React DOM), CSS for styling, Jest for testing.
- Backend: Node.js (v16+), Express.js, Jest for testing.
- Package management: npm workspaces (v7+) from the repository root; avoid
  introducing a second package manager or dependency tool.
- No database/schema changes beyond basic todo storage without updating
  functional requirements first.
- New third-party dependencies MUST be justified (they should meaningfully
  reduce complexity or risk) before being added to either package.

## Development Workflow & Quality Gates

- Run applicable linting and fix auto-fixable issues before committing;
  address all linter errors/warnings before opening a pull request.
- Use atomic commits with descriptive messages explaining the "why"; use
  feature branches (e.g., `feature/todo-editing`) and pull requests for review.
- All tests (`npm test` at the root, or per-package) MUST pass before a pull
  request is merged; new code MUST include the tests described in Principle II.
- Pull request reviews MUST verify compliance with this constitution,
  including coding guidelines, testing guidelines, and UI guidelines.

## Governance

This constitution supersedes other informal practices for this project. All
pull requests and reviews MUST verify compliance with the principles above;
any deviation MUST be explicitly justified in the PR description and, if it
represents a lasting exception, MUST be captured as a constitution amendment.

**Amendment procedure**: Amendments are proposed by editing
`.specify/memory/constitution.md`, documenting the rationale, and updating the
Sync Impact Report. Amendments take effect once merged to the default branch.

**Versioning policy**: This constitution follows semantic versioning:
- MAJOR: backward-incompatible removal or redefinition of a principle.
- MINOR: a new principle or materially expanded guidance is added.
- PATCH: clarifications, wording, or non-semantic refinements.

**Compliance review**: Reviewers MUST use this document (and the referenced
`docs/` guidelines) as the basis for evaluating code quality, testing, UX, and
scope decisions during code review.

**Version**: 1.0.0 | **Ratified**: 2026-08-11 | **Last Amended**: 2026-08-11
