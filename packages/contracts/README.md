# Contracts Package

The `contracts` package contains shared schemas and shared types used by both the client and server.

## Responsibilities

- define shared validation schemas
- define shared domain and payload types
- reduce drift between client and server

## Structure

- `src/schemas`: Zod schemas
- `src/types`: shared TypeScript types

## Exports

- `@contracts/shared/schemas/*`
- `@contracts/shared/types/*`

## Working Rules

- Prefer shared contracts for request and response shapes that cross package boundaries.
- Do not overuse shared types for package-internal view models.
- Treat this package as a boundary contract, not a dumping ground for unrelated helpers.
- When a shared contract changes, consider both client and server impact immediately.
