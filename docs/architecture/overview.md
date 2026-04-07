# Architecture Overview

This document describes the current implemented architecture of the Latoon workspace.

## System Shape

Latoon is organized as a small monorepo with four packages:

- `client`: Next.js application
- `server`: Bun/Express API
- `contracts`: shared schemas and types
- `ui`: shared presentational primitives

## Request Flow

```text
User interaction
  -> client component
  -> client query/mutation hook
  -> client service
  -> HTTP request
  -> server route
  -> controller
  -> service
  -> repository
  -> Mongoose model / MongoDB
  -> response
  -> TanStack Query cache
  -> UI render
```

## Auth Model

- client uses Better Auth client integration
- server exposes Better Auth handlers under `/api/auth/*`
- protected mutations use auth middleware on the server
- client-side guarded actions reuse the auth-required drawer pattern

## Shared Contract Model

- shared schemas and types live in `contracts`
- client and server both depend on `@contracts/shared`
- contract changes should be treated as cross-package changes

## Current Behavioral Patterns

### Toggle-like interactions

- likes
- saves

These represent per-user relationship state.

### Event-like interactions

- shares

Shares are modeled as user events, not toggle state.

### Summary endpoints

The server exposes summary-oriented endpoints for interaction counts and user-specific flags. The client consumes them through TanStack Query.

## Client Design Notes

- App Router based route organization
- translations live in `src/messages`
- TanStack Query is the main server-state mechanism
- local state should not mirror query data unless needed for temporary optimistic behavior

## Server Design Notes

- route/controller/service/repository/model separation
- request context middleware is mounted before API routes
- error middleware is centralized
- startup includes share index synchronization to keep DB indexes aligned with current behavior
