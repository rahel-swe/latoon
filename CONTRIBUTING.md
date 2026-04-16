# Contributing

This repository is a multi-package workspace for Latoon.

## Scope

- repo root contains workspace-level docs and tooling
- `packages/client` contains the Next.js app
- `packages/server` contains the Bun/Express API
- `packages/contracts` contains shared schemas and types
- `packages/ui` contains shared UI primitives

## Before You Change Code

- read the relevant package README
- check [AGENTS.md](/D:/latoon/AGENTS.md) for repo working rules
- check [GIT_WORKFLOW.md](/D:/latoon/GIT_WORKFLOW.md) for branch, commit, and PR expectations
- keep changes aligned with the implemented system
- avoid expanding unrelated UI or unrelated architecture

## Development Flow

1. Understand the affected package boundaries.
2. Make the smallest correct change.
3. Keep client, server, and contracts aligned when behavior crosses layers.
4. Update docs if architectural truth changes.
5. Run the relevant build or verification command when possible.

## Engineering Rules

For coding and architecture rules, use [AGENTS.md](/D:/latoon/AGENTS.md) as the root reference. That file is the main place for repository behavior, architecture, modeling, and implementation guidance.

## Documentation Rules

- root docs belong in `D:\latoon`
- package docs belong inside each package
- document current repository behavior, not assumptions from outside documents

## Environment

- use the root example files as templates:
   - [`.env.client.example`](/D:/latoon/.env.client.example)
   - [`.env.server.example`](/D:/latoon/.env.server.example)
- do not commit secrets
- add new env vars to the correct example file when they become required by code

## Verification

Run the relevant commands for the package you changed.

### Client

```bash
cd packages/client
bun run build
```

### Server

```bash
cd packages/server
bun run build
```

## Pull Request Expectations

Use [GIT_WORKFLOW.md](/D:/latoon/GIT_WORKFLOW.md) for the detailed git, commit, and PR rules.
