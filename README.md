# Latoon Packages

This directory is the active monorepo workspace for Latoon. It contains the user-facing web client, the Bun/Express API server, shared contracts, and the shared UI package.

## Packages

- `client`: Next.js 16 application, React 19, `next-intl`, `better-auth`, TanStack Query, Supabase-backed file flows.
- `server`: Bun + Express API, Better Auth server integration, MongoDB via Mongoose, route/controller/service/repository layering.
- `contracts`: Shared Zod schemas and shared TypeScript types used across client and server.
- `ui`: Shared UI primitives and styling utilities used by the client.

## Current Product Scope

The implemented system currently includes:

- authentication with Better Auth
- feed and post flows
- comments
- likes
- saves
- shares
- user/session endpoints
- shared multilingual client messages

The current API surface is registered in [server/src/routes/index.ts](/D:/latoon/packages/server/src/routes/index.ts).

## Workspace Structure

```text
packages/
  client/
  server/
  contracts/
  ui/
  docs/
  AGENTS.md
  README.md
```

## Local Development

Run each package in its own working directory.

### Client

```bash
cd client
bun install
bun run dev
```

### Server

```bash
cd server
bun install
bun run dev
```

### Contracts

```bash
cd contracts
bun install
bun run build
```

### UI

Install dependencies if needed by your workspace tooling. This package is consumed as a workspace package by the client.

## Build Commands

```bash
cd client && bun run build
cd server && bun run build
```

## Environment Overview

This workspace currently depends on these environment variables in code:

### Client

- `NEXT_PUBLIC_BASE_URL`
- `NEXT_PUBLIC_CLIENT_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

### Server

- `PORT`
- `CLIENT_URL`
- `MONGO_URI`
- `DB_NAME`
- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `GOOGLE_CLIENT_ID`
- `GOOGLE_CLIENT_SECRET`
- `RESEND_API_KEY`
- `EMAIL_USER`
- `EMAIL_APP_PASSWORD`
- `ARCJET_KEY`

Document the real values in deployment or secret-management systems, not in this repository.

## Team Conventions

- Document current implementation truth from the repository.
- Preserve package boundaries:
   - `client` consumes API and shared contracts.
   - `server` owns business rules and persistence.
   - `contracts` owns shared schema/type contracts.
   - `ui` owns reusable visual primitives.
- Keep one React component per file unless there is a strong, explicit reason not to.
- Match existing project style when extending a feature.
- Do not expand unrelated UI while implementing behavior changes.
- When changing persistence behavior, think about schema and indexes, not just code.

## Key Docs

- [AGENTS.md](/D:/latoon/AGENTS.md)
- [CONTRIBUTING.md](/D:/latoon/CONTRIBUTING.md)
- [GIT_WORKFLOW.md](/D:/latoon/GIT_WORKFLOW.md)
- [.env.client.example](/D:/latoon/.env.client.example)
- [.env.server.example](/D:/latoon/.env.server.example)
- [docs/architecture/overview.md](/D:/latoon/docs/architecture/overview.md)
- [docs/engineering/query-patterns.md](/D:/latoon/docs/engineering/query-patterns.md)
- [docs/engineering/server-patterns.md](/D:/latoon/docs/engineering/server-patterns.md)
- [client/README.md](/D:/latoon/packages/client/README.md)
- [server/README.md](/D:/latoon/packages/server/README.md)
- [contracts/README.md](/D:/latoon/packages/contracts/README.md)
- [ui/README.md](/D:/latoon/packages/ui/README.md)
