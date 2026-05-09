# Next.js + Prisma Starter Template

This repository is a starter template for building Next.js applications with Prisma and PostgreSQL. It includes a generated Prisma client, a local PostgreSQL Docker setup, and a seed script for quickly initializing product data in development.

## What’s Included

- Next.js 16 app-router project structure
- Prisma 7 setup with a PostgreSQL datasource
- Generated Prisma client in `generated/prisma`
- Local PostgreSQL via Docker Compose
- Seed script for `Product` records
- TypeScript, ESLint, and modern Next.js defaults

## Project Structure

```text
pagination_auth/
├─ app/
│  ├─ page.tsx
│  ├─ layout.tsx
│  └─ globals.css
├─ generated/
│  └─ prisma/
├─ lib/
│  └─ prisma.ts
├─ prisma/
│  ├─ schema.prisma
│  ├─ seed.ts
│  └─ migrations/
├─ public/
├─ docker-compose.yml
├─ prisma.config.ts
├─ package.json
├─ tsconfig.json
└─ README.md
```

## Tech Stack

- Next.js 16
- React 19
- Prisma 7
- PostgreSQL 16
- TypeScript

## Prerequisites

Before you start, make sure you have the following installed:

- Node.js 18+ or 20+
- npm
- Docker Desktop or the Docker Engine with Compose support

## Environment Setup

Create a `.env` file in the project root and add your database connection string:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/app_db"
```

The Docker Compose file uses these defaults:

- username: `postgres`
- password: `password`
- database: `app_db`
- port: `5432`

## Start Local PostgreSQL

Run the database container in detached mode:

```bash
docker compose up -d
```

This starts PostgreSQL on `localhost:5432` and stores data in a named Docker volume.

## Install Dependencies

```bash
npm install
```

## Prisma Workflow

Generate the Prisma client after schema changes:

```bash
npx prisma generate
```

Apply migrations to your local database:

```bash
npx prisma migrate dev
```

Seed the database with sample products:

```bash
npx prisma db seed
```

The seed script clears existing `Product` rows and inserts 15 sample products, each using the configured image URL.

## Run the App

Start the development server:

```bash
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Available Scripts

From `package.json`:

- `npm run dev` - start the development server
- `npm run build` - create a production build
- `npm run start` - start the production server
- `npm run lint` - run ESLint

## Prisma Files

- `prisma/schema.prisma` defines the `Product` model and PostgreSQL datasource.
- `prisma/seed.ts` inserts sample products for local development.
- `prisma.config.ts` configures Prisma migrations and seeding.
- `lib/prisma.ts` exports the Prisma client used by the app.

## Typical Setup Flow

1. Start PostgreSQL with `docker compose up -d`.
2. Add `DATABASE_URL` to `.env`.
3. Install dependencies with `npm install`.
4. Run `npx prisma generate`.
5. Run `npx prisma migrate dev`.
6. Run `npx prisma db seed`.
7. Start the app with `npm run dev`.

## Notes

- The generated Prisma client is output to `generated/prisma` based on the current Prisma configuration.
- If you change the schema, regenerate the client and rerun migrations before seeding again.
- This template is intentionally minimal so it can be reused as a base for catalogs, auth flows, dashboards, or any Prisma-backed Next.js project.