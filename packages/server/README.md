# Server Package

The `server` package is the Latoon API server built on Bun and Express.

## Responsibilities

- expose the HTTP API used by the client
- own authentication and authorization enforcement
- apply business rules in services
- coordinate persistence through repositories and Mongoose models
- provide health and infrastructure-related startup behavior

## Main Stack

- Bun
- Express 5
- Better Auth
- MongoDB via Mongoose
- Zod

## Entry Point

The runtime entry point is [server.ts](/D:/latoon/packages/server/server.ts).

Current startup flow includes:

- share index synchronization via `ensureShareIndexes()`
- CORS setup using `CLIENT_URL`
- Better Auth handler registration
- JSON middleware
- request context middleware
- API router mounting
- centralized error middleware

## Source Structure

- `src/routes`: route registration
- `src/controllers`: request extraction and response shaping
- `src/services`: business logic
- `src/repositories`: persistence coordination
- `src/models`: Mongoose schemas and indexes
- `src/middleware`: auth, request context, and error-adjacent middleware
- `src/database`: DB initialization
- `src/utils`: auth and infrastructure helpers

## Commands

```bash
bun run dev
bun run build
bun run start
```

## Environment

This package currently reads:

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

## API Surface

The current API router mounts:

- `/api/users`
- `/api/posts`
- `/api/comments`
- `/api/likes`
- `/api/saves`
- `/api/shares`

See [src/routes/index.ts](/D:/latoon/packages/server/src/routes/index.ts).

## Layering Rules

- routes wire middleware and controllers
- controllers should stay thin
- services own domain and authorization logic
- repositories own query details
- models own schema/index shape

## Important Engineering Rules

- When persistence behavior changes, check indexes and existing data implications.
- Do not treat model edits as sufficient for production behavior; schema history matters.
- Keep ownership and auth checks in services where the domain rules are explicit.
- Prefer current implemented API behavior over stale requirement documents.
