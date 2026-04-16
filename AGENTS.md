# AGENTS.md

This file defines repo-specific instructions for AI assistants and automation working in `D:\latoon`.

## Source of Truth

- Use the implemented codebase as the primary truth.
- Do not implement against external or outdated assumptions when the repository already expresses a different behavior.

## Architecture

- `client` is the Next.js application.
- `server` is the Bun/Express API.
- `contracts` contains shared schemas and shared types.
- `ui` contains shared UI components and utilities.

## Client Rules

- Keep one component per file by default.
- Prefer hooks for behavior and components for presentation.
- Do not copy server state into local state unless there is a clear optimistic or interaction reason.
- Treat TanStack Query data as the source of truth for server state.
- If optimistic state is required, make it an overlay on query truth, not a mirrored copy.
- Reuse existing client patterns for auth gating, translations, drawers, dialogs, and query keys.
- Do not add unrelated UI while implementing a feature.
- Add or update translations when user-facing messages change.

## Server Rules

- Preserve the existing route -> controller -> service -> repository -> model flow.
- Keep controllers thin.
- Put business rules in services.
- Put persistence queries in repositories.
- Keep Mongoose model constraints aligned with actual product behavior.
- When changing persistence rules, check indexes and existing data implications.

## Contracts Rules

- Shared request/response shapes belong in `contracts`.
- Keep client and server aligned through shared schemas and types where practical.
- Do not change shared contract meaning casually; call out compatibility implications.

## Feature Modeling Rules

- Do not reuse an existing pattern unless the domain behavior matches.
- Distinguish between:
   - toggle state
   - append-only event
   - relation
   - derived summary
- Example:
   - saves are toggle-like
   - shares are event-like

## Query and Mutation Rules

- Every new query should have a query key in the key factory.
- Invalidations should target the correct resource scope.
- Polling is not enough if the UI copies query data into local state.
- If using `asChild` composition with Radix-like components, ensure the child forwards props and ref.

## Documentation Rules

- Update docs when architectural truth changes.
- Prefer a few high-value docs over many weak READMEs.
- Package READMEs should explain responsibilities and patterns, not repeat tool boilerplate.

## Verification

- Run targeted builds after meaningful changes when allowed:
   - `client`: `bun run build`
   - `server`: `bun run build`
- If a build cannot be run, state that clearly.

## Communication

- Keep explanations concise and factual.
- Surface architectural tradeoffs, failure modes, and migration concerns when they matter.
- When fixing a bug, inspect ownership, synchronization, and persistence layers instead of only the visible symptom.
