# Query Patterns

This document records the current TanStack Query patterns used in the Latoon client.

## Query Ownership

- Treat TanStack Query as the source of truth for server state.
- Avoid copying query data into local `useState` unless you need optimistic or temporary interaction behavior.
- If you use local optimistic state, make it an overlay on top of query truth.

## Query Keys

- Every feature should have a query key factory.
- Query keys should be scoped by resource and behavior, not ad hoc arrays spread across the app.
- Mutations should invalidate the smallest correct scope.

## Polling

- `refetchInterval` only helps if the query is observed.
- Polling does not fix stale UI if the component copied query data into local state.
- Prefer direct consumption of query data unless you are intentionally building an optimistic layer.

## Mutation Design

- mutation hooks belong in feature query files
- invalidation should target the real affected list/summary scope
- optimistic updates need rollback and eventual cache reconciliation

## Practical Rules

- use query hooks for fetch concerns
- use services for request implementation
- use components for rendering
- use hooks for reusable behavior

## Common Failure Modes

- invalidating the wrong query key
- copying query props into local state and losing sync
- assuming polling updates the UI when the UI is detached from query truth
- updating list queries but forgetting related summary queries
