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

## Your response template

Answer in this order:

1. Clarifying questions
2. Assumptions
3. Data model
4. Component structure
5. State management approach
6. Edge cases
7. What you would build first
