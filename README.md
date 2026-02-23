# Clean Architecture + CQRS (NestJS)

Projet NestJS avec **Clean Architecture** et **CQRS** (Command Query Responsibility Segregation).

## Structure

```
src/
├── domain/           # Cœur métier (entités, value-objects, ports)
├── application/      # Cas d’usage CQRS (commands, queries, handlers, dtos)
├── adapters/         # Contrôleurs, repositories, sécurité
├── infrastructure/   # Prisma, etc.
└── app.module.ts
```

## Démarrage

```bash
npm install
cp .env.example .env   # puis éditer JWT_SECRET et DATABASE_URL si besoin
npx prisma generate
npx prisma migrate dev --name init
npm run start:dev
```

## API

- **POST /auth/register** — Body: `{ "email": "...", "password": "..." }`
- **POST /auth/login** — Body: `{ "email": "...", "password": "..." }` → `{ "access_token": "..." }`
- **GET /posts** — Liste des posts (Query CQRS)

## Principes

- **Domain** : entités et ports uniquement, aucune dépendance technique.
- **Application** : handlers CQRS qui orchestrent les ports (aucun HTTP, Prisma ou Bcrypt).
- **Adapters** : contrôleurs (CommandBus/QueryBus), implémentations des ports (Prisma, Bcrypt).
