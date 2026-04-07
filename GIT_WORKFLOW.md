# Git Workflow

This file defines the repository workflow for branches, commits, and pull requests.

## Branching

- keep branches focused on one area of work
- prefer short-lived branches
- name branches clearly by intent
- avoid mixing unrelated refactors with feature or bug work

Suggested branch naming:

- `feature/...`
- `fix/...`
- `refactor/...`
- `docs/...`

## Commit Rules

- keep commits scoped and reviewable
- commit related changes together
- do not mix formatting-only noise with behavior changes unless necessary
- explain what changed, not vague status text

Good commit examples:

- `fix comments query invalidation after update`
- `refactor comment item into single-component files`
- `docs add root contributing and architecture guides`

Weak commit examples:

- `update`
- `fix stuff`
- `changes`

## Pull Requests

- keep PRs focused
- describe the behavior change clearly
- mention affected packages
- call out env, migration, index, or data implications
- mention verification performed
- mention verification that could not be run

## Review Expectations

- reviewers should evaluate behavior, regressions, and missing verification
- architecture-impacting changes should update the relevant docs
- contract changes should be reviewed as cross-package changes

## Before Merge

- relevant builds pass, or the missing verification is stated clearly
- docs are updated if architectural truth changed
- translations are added if user-facing copy changed
- client, server, and contracts stay aligned for cross-layer changes
