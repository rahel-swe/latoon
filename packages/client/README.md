# Client Package

The `client` package is the Latoon web application built with Next.js 16 and React 19.

## Responsibilities

- render the product UI
- handle routing and layouts
- own client-side data fetching and cache behavior
- manage auth-aware interactions with Better Auth
- provide translated user-facing copy
- coordinate file uploads and media handling through Supabase-backed services

## Main Stack

- Next.js App Router
- React 19
- TanStack Query
- `next-intl`
- `better-auth`
- `react-hook-form` + Zod
- shared UI from `@latoon/ui`
- shared types/schemas from `@contracts/shared`

## Important Directories

- `src/app`: routes, layouts, and route-level data orchestration
- `src/components`: UI components and feature components
- `src/hooks`: reusable behavior and stateful feature logic
- `src/queries`: TanStack Query hooks and query key factories
- `src/services`: HTTP and external-service calls
- `src/lib`: shared client runtime helpers
- `src/messages`: localization files
- `src/providers`: app providers
- `src/store`: local Zustand stores

## Commands

```bash
bun run dev
bun run build
bun run lint
```

## Environment

This package currently reads:

- `NEXT_PUBLIC_BASE_URL`
- `NEXT_PUBLIC_CLIENT_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

## Architecture Notes

### Auth

- Better Auth client setup lives in [src/lib/auth-client.ts](/D:/latoon/packages/client/src/lib/auth-client.ts).
- Session-aware gating should reuse the existing auth-required flow instead of duplicating ad hoc checks.

### Data Fetching

- TanStack Query hooks live in `src/queries`.
- Query keys should come from the corresponding query key factory.
- Avoid duplicating query data into local `useState` unless the feature needs temporary optimistic state.

### UI Composition

- Default to one component per file.
- Keep hooks focused on behavior and components focused on rendering.
- If a component is intended for `asChild` composition, it must forward props and ref to the underlying element.

### Translations

- User-facing messages belong in `src/messages`.
- Add translations when introducing or changing visible copy.

## Current Feature Areas

- authentication
- post feed
- comments
- likes
- saves
- shares
- create/edit post flows
- settings and profile-oriented screens

## Working Rules

- match existing code style
- avoid unrelated UI changes during behavior work
- keep client behavior aligned with server and contracts
- treat the implemented system as truth when requirements docs are stale
