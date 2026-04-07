# Server Patterns

This document records the current server-side engineering patterns for Latoon.

## Layer Responsibilities

### Routes

- register endpoints
- apply auth and middleware
- forward to controllers

### Controllers

- read request params/body/query
- call a service
- shape HTTP responses

### Services

- own domain behavior
- apply authorization and ownership rules
- coordinate repositories

### Repositories

- own database query details
- return persistence-layer results

### Models

- define schema shape
- define indexes and constraints

## Persistence Rules

- code changes do not automatically remove old DB constraints
- when model behavior changes, consider existing indexes and old data
- startup index sync or explicit migrations may be required

## Auth Rules

- auth middleware protects mutation endpoints
- anonymous reads are allowed selectively at route level
- service logic should still enforce ownership-sensitive actions

## Modeling Rules

- model toggles as relationship state
- model shares and similar actions as append-only events when the domain calls for it
- do not reuse persistence rules from one feature just because the folder structure is similar

## Operational Rules

- keep health endpoint simple
- keep startup flow explicit
- centralize error handling
- document infrastructure assumptions when they affect runtime behavior
