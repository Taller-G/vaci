# Migration test

A production-ready, full-stack monorepo built with **Angular 17**, **NestJS 10**, **TypeScript**, and **Tailwind CSS** — structured around **Clean Architecture** principles.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Project Structure](#project-structure)
3. [Getting Started](#getting-started)
4. [Available Scripts](#available-scripts)
5. [Environment Variables](#environment-variables)
6. [API Reference](#api-reference)
7. [Clean Architecture Guide](#clean-architecture-guide)
8. [Adding Features](#adding-features)
9. [Testing](#testing)
10. [Deployment](#deployment)

---

## Tech Stack

| Layer       | Technology                        |
|-------------|-----------------------------------|
| Frontend    | Angular 17 (standalone components)|
| Styling     | Tailwind CSS 3                    |
| Backend     | NestJS 10 + Express               |
| Language    | TypeScript 5                      |
| Runtime     | Node.js 20+                       |
| Validation  | class-validator + class-transformer|
| API Docs    | Swagger / OpenAPI (auto-generated)|
| Testing     | Jest (backend) · Karma/Jasmine (frontend)|

---

## Project Structure

```
migration-test/
├── apps/
│   ├── backend/                  # NestJS application
│   │   ├── src/
│   │   │   ├── domain/           # ← Clean Arch: Domain layer
│   │   │   │   ├── entities/
│   │   │   │   ├── value-objects/
│   │   │   │   ├── repositories/ # interfaces only
│   │   │   │   ├── services/     # domain services
│   │   │   │   └── exceptions/
│   │   │   ├── application/      # ← Clean Arch: Application layer
│   │   │   │   ├── use-cases/
│   │   │   │   ├── dtos/
│   │   │   │   └── mappers/
│   │   │   ├── infrastructure/   # ← Clean Arch: Infrastructure layer
│   │   │   │   ├── repositories/ # concrete implementations
│   │   │   │   └── persistence/
│   │   │   ├── interfaces/       # ← Clean Arch: Interfaces layer
│   │   │   │   └── http/
│   │   │   │       ├── controllers/
│   │   │   │       ├── dtos/     # HTTP request/response shapes
│   │   │   │       └── filters/
│   │   │   ├── app.module.ts
│   │   │   └── main.ts
│   │   ├── nest-cli.json
│   │   ├── tsconfig.json
│   │   └── package.json
│   │
│   └── frontend/                 # Angular application
│       ├── src/
│       │   ├── app/
│       │   │   ├── core/         # services, models, interceptors
│       │   │   ├── features/     # lazy-loaded feature modules
│       │   │   │   └── users/
│       │   │   └── shared/       # reusable UI components
│       │   ├── environments/
│       │   ├── index.html
│       │   ├── main.ts
│       │   └── styles.css
│       ├── angular.json
│       ├── tailwind.config.js
│       └── package.json
│
├── src/                          # Clean Architecture layer contracts
│   ├── domain/CLAUDE.md
│   ├── application/CLAUDE.md
│   ├── infrastructure/CLAUDE.md
│   └── interfaces/CLAUDE.md
│
├── CLAUDE.md                     # Global architecture contract
├── architecture.json             # Machine-readable layer rules
├── package.json                  # Workspace root
└── README.md
```

---

## Getting Started

### Prerequisites

- **Node.js** 20 or later
- **npm** 10 or later (comes with Node 20)
- A modern browser for the Angular frontend

### Installation

```bash
# Clone the repository
git clone <your-repo-url> migration-test
cd migration-test

# Install all workspace dependencies (root + both apps)
npm install
```

### Running in Development

```bash
# Start both backend and frontend concurrently
npm run dev

# Or start individually:
npm run dev:backend     # NestJS on http://localhost:3000
npm run dev:frontend    # Angular on http://localhost:4200
```

The Angular dev server proxies all `/api` requests to the NestJS backend — no CORS issues during development.

---

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both apps in watch mode |
| `npm run dev:backend` | Start only the NestJS backend |
| `npm run dev:frontend` | Start only the Angular frontend |
| `npm run build` | Production build for both apps |
| `npm run build:backend` | NestJS production build → `apps/backend/dist/` |
| `npm run build:frontend` | Angular production build → `apps/frontend/dist/` |
| `npm run test` | Run all test suites |
| `npm run lint` | Lint all workspaces |
| `npm run format` | Prettier-format everything |

---

## Environment Variables

Copy the example file and adjust as needed:

```bash
cp apps/backend/.env.example apps/backend/.env
```

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | NestJS HTTP port |
| `NODE_ENV` | `development` | Runtime environment |
| `FRONTEND_URL` | `http://localhost:4200` | Allowed CORS origin |

---

## API Reference

The NestJS backend auto-generates a **Swagger UI** at:

```
http://localhost:3000/api/docs
```

### Users Endpoints

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/users` | Create a new user |
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/:id` | Get user by ID |
| `PATCH` | `/api/users/:id` | Update user |
| `DELETE` | `/api/users/:id` | Delete user |

---

## Clean Architecture Guide

This project strictly follows **Clean Architecture** (Robert C. Martin). The key rule is that **dependencies only point inward** — outer layers know about inner layers, but inner layers never know about outer layers.

```
┌─────────────────────────────────────────┐
│              interfaces/                │  HTTP Controllers, CLI
│  ┌──────────────────────────────────┐   │
│  │          application/            │   │  Use Cases, DTOs
│  │  ┌───────────────────────────┐   │   │
│  │  │         domain/           │   │   │  Entities, Value Objects
│  │  └───────────────────────────┘   │   │
│  └──────────────────────────────────┘   │
│              infrastructure/            │  DB, HTTP clients, adapters
└─────────────────────────────────────────┘
```

### Layer Responsibilities

#### `domain/` — The Core
The heart of the application. Contains pure business logic with **zero dependencies** on any framework, library, or infrastructure concern.

- **Entities** — Objects with identity and lifecycle (e.g. `User`). Protect their own invariants in constructors.
- **Value Objects** — Immutable, equality by value (e.g. `Email`, `UserId`). Validate on construction.
- **Repository Interfaces** — Define *what* persistence operations exist (no implementation).
- **Domain Services** — Business rules spanning multiple entities (e.g. `UserUniquenessService`).
- **Domain Exceptions** — `DomainValidationError`, `NotFoundError`, etc.

```typescript
// ✅ Domain: pure business rule
export class Email {
  static create(raw: string): Email {
    if (!EMAIL_REGEX.test(raw)) throw new DomainValidationError('Invalid email');
    return new Email(raw.toLowerCase());
  }
}
```

#### `application/` — Use Cases
Orchestrates domain objects to fulfill user stories. Knows **what** to do, not **how** (no SQL, no HTTP).

- **Use Cases** — One class per use case with an `execute(dto)` method.
- **DTOs** — Input/output contracts (never expose raw domain entities).
- **Mappers** — Transform domain entities → DTOs.

```typescript
// ✅ Application: orchestrates domain, returns DTO
export class CreateUserUseCase {
  async execute(dto: CreateUserDto): Promise<UserResponseDto> {
    const email = Email.create(dto.email);           // domain VO
    await this.uniqueness.assertEmailIsUnique(email); // domain service
    const user = User.create({ email, name: dto.name });
    await this.userRepository.save(user);            // domain interface
    return UserMapper.toResponseDto(user);           // returns DTO
  }
}
```

#### `infrastructure/` — Implementations
Implements interfaces defined in the domain/application layers. All I/O lives here.

- **Repository Implementations** — Implements `IUserRepository` (currently in-memory; swap for TypeORM/Prisma).
- **External Adapters** — HTTP clients, LLM wrappers, queue producers, etc.
- The only layer allowed to use `process.env` and third-party I/O libraries.

```typescript
// ✅ Infrastructure: implements domain interface
export class InMemoryUserRepository implements IUserRepository {
  async findById(id: UserId): Promise<User | null> {
    return this.store.get(id.value) ?? null;
  }
}
```

#### `interfaces/` — Entry Points
Translates external requests (HTTP, CLI, WebSocket) into use case calls.

- **Controllers** — Validate input → call use case → serialize output. No business logic.
- **Exception Filters** — Map domain exceptions to HTTP status codes.
- **Request DTOs** — Add framework-specific validation decorators (class-validator).

```typescript
// ✅ Interfaces: thin adapter
@Post()
async create(@Body() body: CreateUserRequestDto): Promise<UserResponseDto> {
  return this.createUser.execute({ email: body.email, name: body.name });
}
```

### Dependency Rule Summary

| Layer | May import from | Must NOT import from |
|-------|----------------|----------------------|
| `domain` | `domain` only | `application`, `infrastructure`, `interfaces` |
| `application` | `domain`, `application` | `infrastructure`, `interfaces` |
| `infrastructure` | `domain`, `application`, `infrastructure` | `interfaces` |
| `interfaces` | `application`, `interfaces` | `domain` directly, `infrastructure` |

---

## Adding Features

### Adding a New Entity (e.g. `Product`)

1. **Domain** — Create `src/domain/entities/product.entity.ts`, value objects, and `src/domain/repositories/product.repository.interface.ts`
2. **Application** — Create use cases in `src/application/use-cases/`, DTOs in `src/application/dtos/`, mapper in `src/application/mappers/`
3. **Infrastructure** — Implement `IProductRepository` in `src/infrastructure/repositories/`
4. **Interfaces** — Create `ProductsController` in `src/interfaces/http/controllers/` and a `ProductsModule`
5. **Frontend** — Add a feature folder under `apps/frontend/src/app/features/products/`

---

## Testing

```bash
# All tests
npm run test

# Backend only (Jest)
npm run test --workspace=apps/backend

# Backend in watch mode
cd apps/backend && npm run test:watch

# Backend with coverage
cd apps/backend && npm run test:cov

# Frontend (Karma/Jasmine)
npm run test --workspace=apps/frontend
```

Tests are co-located with source files: `*.spec.ts`.

---

## Deployment

### Backend

```bash
cd apps/backend
npm run build          # compiles to dist/
node dist/main.js      # start the compiled server
```

### Frontend

```bash
cd apps/frontend
npm run build          # outputs to dist/frontend/
# Serve the dist/frontend/browser/ folder with any static host
```

### Docker (optional)

A `Dockerfile` per app can be added to `apps/backend/` and `apps/frontend/`. The backend image pattern is:

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY package*.json ./
RUN npm ci --omit=dev
CMD ["node", "dist/main.js"]
```
