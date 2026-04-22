# Round 01: CRM Pipeline Board

## Scenario

Build a simplified CRM pipeline board similar to what a sales or marketing platform might use.

## Core requirements

- Four columns: `New`, `Contacted`, `Qualified`, `Closed`
- Each opportunity card shows:
  - `name`
  - `company`
  - `dealValue`
- User can move a card from one column to another
- Show the number of cards in each column
- Architecture should support future filtering and backend sync

## Stretch requirements

- Filter by owner
- Sort by deal value or update time
- Optimistic update with rollback on API failure
- Keyboard-accessible move actions

## What the interviewer is looking for

- Clean entity modeling
- Good component boundaries
- Thoughtful state ownership
- Extensibility for future product requirements
- Clear spoken tradeoffs during implementation
- Maintainable UI structure with reusable components
- Practical React/TypeScript patterns for state, props, and derived data
- Accessible and predictable user interactions

## Implementation guidance for Codex

Use these principles when writing UI code:

- Keep components small and single-purpose.
- Separate presentation from logic: UI components should render markup, and stateful containers or hooks should manage data.
- Use functional React components and hooks.
- Define clear TypeScript types for props, state, and domain entities.
- Derive filtered/sorted views instead of duplicating data.
- Keep state minimal; use context only for shared state that many components need.
- Use semantic HTML and keyboard-friendly interactions for accessibility.
- Extract repeated UI patterns into reusable components, such as cards, columns, filters, and buttons.
- Prefer configuration-driven stage lists and filter options over hardcoded values deep in logic.
- Only use memoization (`useMemo`, `useCallback`) when needed for performance, not as a default.
- Design for future requirements like sorting, backend sync, optimistic updates, and rollback.
- Structure the code so new features can be added without large refactors: separate stage metadata, filter logic, and card rendering.
- Write UI logic in testable units: hooks, pure helpers, and small presentational components.
- Avoid hidden dependencies and side effects inside render; keep effects in hooks and event handlers.
- Favor explicit, predictable component props over global variables or leaked implementation details.

## Your response template

Answer in this order:

1. Clarifying questions
2. Assumptions
3. Data model
4. Component structure
5. State management approach
6. Edge cases
7. What you would build first
