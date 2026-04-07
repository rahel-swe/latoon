# UI Package

The `ui` package provides shared visual primitives and utilities for the Latoon client.

## Responsibilities

- reusable component primitives
- shared styling helpers
- shared hooks/utilities needed by UI composition
- shared CSS entry points

## Main Technologies

- React
- Shadcn & Radix UI primitives
- Tailwind CSS 4
- `class-variance-authority`
- `tailwind-merge`
- `sonner`
- `vaul`

## Exports

- `@latoon/ui/components/*`
- `@latoon/ui/lib/*`
- `@latoon/ui/hooks/*`
- `@latoon/ui/globals.css`

## Working Rules

- Keep this package generic and reusable.
- Do not move feature-specific business logic into `ui`.
- Prefer primitives and composable components over product-specific wrappers.
- If a component is intended for composition with `asChild`, make sure it forwards props and ref correctly.
