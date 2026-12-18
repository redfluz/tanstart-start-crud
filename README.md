# tanstack-crud-full

A person CRUD app built with **TanStack Start** and **SolidJS**, backed by MariaDB / MySQL. It follows the same concept as the sibling ASP.NET CRUD projects, but the backend is JavaScript/TypeScript running in TanStack Start.

## TanStack features used

| Feature       | Where it is used                                                              |
| ------------- | ----------------------------------------------------------------------------- |
| TanStack Start | File-based routing, SSR shell, and server route handlers under `src/routes/api` |
| TanStack Query | Fetching people, mutation state, cache invalidation after create/update/delete   |
| TanStack Table | Sorting, global search, pagination, and custom action cells                     |
| TanStack Form  | Create form and the edit dialog, with field-level validation                   |
| TanStack Router | Typed routes, links, and a root layout                                         |

## Tech stack

| Layer      | Technology                                            |
| ---------- | ----------------------------------------------------- |
| Runtime    | Node.js / TanStack Start                              |
| Frontend   | SolidJS, TanStack Router / Query / Table / Form        |
| Styling    | Tailwind CSS 4                                        |
| Bundler    | rsbuild (`@tanstack/solid-start/plugin/rsbuild`)       |
| Database   | MariaDB / MySQL via `mysql2`                           |
| Validation | Zod                                                   |

## Requirements

- Node.js 20+
- A running MariaDB / MySQL server

## Database setup

```sql
CREATE DATABASE IF NOT EXISTS youtuber;

USE youtuber;

CREATE TABLE `person` (
    `personId` int(11) NOT NULL AUTO_INCREMENT,
    `name` varchar(150) NOT NULL,
    `age` int(11) NOT NULL,
    PRIMARY KEY (`personId`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
```

> `personId` must be `AUTO_INCREMENT`, because inserts do not provide an id.

## Configuration

The server reads these environment variables (`src/server/db.ts`). Values in
parentheses are the local demo defaults:

| Variable      | Default     |
| ------------- | ----------- |
| `DB_HOST`     | `127.0.0.1` |
| `DB_PORT`     | `3306`      |
| `DB_USER`     | `youtuber`  |
| `DB_PASSWORD` | `123456`    |
| `DB_NAME`     | `youtuber`  |

Example:

```bash
export DB_HOST=127.0.0.1
export DB_PORT=3306
export DB_USER=youtuber
export DB_PASSWORD=123456
export DB_NAME=youtuber
```

See `.env.example` for the same list.

## Run

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>.

Production build:

```bash
npm run build
npm start
```

Other scripts:

```bash
npm run typecheck   # tsc --noEmit
npm run lint        # biome lint
npm run format      # biome format
npm run check       # biome check
```

## API

Base URL: `/api/person`

| Method   | Path                     | Body              | Action        |
| -------- | ------------------------ | ----------------- | ------------- |
| `GET`    | `/api/person`            | –                 | List people   |
| `POST`   | `/api/person`            | `{ "name", "age" }` | Create person |
| `PUT`    | `/api/person/:personId`  | `{ "name", "age" }` | Update person |
| `DELETE` | `/api/person/:personId`  | –                 | Delete person |

Example:

```bash
curl -X POST http://localhost:3000/api/person \
  -H 'Content-Type: application/json' \
  -d '{"name":"Ada","age":36}'
```

Responses keep HTTP `200` and use an application-level status, matching the ASP.NET projects:

```json
{ "status": true, "code": 101, "lastInsertId": 4 }
{ "status": true, "code": 201, "data": [{ "personId": 4, "name": "Ada", "age": 36 }] }
{ "status": true, "code": 301 }
{ "status": true, "code": 401 }
{ "status": false, "code": 601, "message": "error details" }
```

Return codes (`src/lib/return-code.ts`):

| Code  | Meaning                 |
| ----- | ----------------------- |
| `100` | Connection error        |
| `101` | Create success          |
| `102` | Access denied (no mode) |
| `201` | Read success            |
| `301` | Update success          |
| `401` | Delete success          |
| `500` | Access denied           |
| `601` | Query failure           |

## Project structure

```text
.
├── rsbuild.config.ts
├── src/
│   ├── components/
│   │   ├── EditPersonDialog.tsx
│   │   ├── PeopleTable.tsx       # TanStack Table
│   │   └── PersonForm.tsx        # TanStack Form
│   ├── lib/
│   │   ├── person-api.ts         # fetch client
│   │   ├── person.ts             # types + Zod schema
│   │   └── return-code.ts
│   ├── routes/
│   │   ├── __root.tsx            # HTML shell, nav, Query provider
│   │   ├── index.tsx
│   │   ├── people.tsx            # CRUD page (Query + Table + Form)
│   │   └── api/
│   │       ├── person.ts        # GET/POST
│   │       └── person.$personId.ts # PUT/DELETE
│   ├── server/
│   │   ├── api-response.ts
│   │   ├── db.ts                # mysql2 pool
│   │   └── person-repository.ts
│   ├── router.tsx
│   └── styles.css
└── package.json
```

## Notes

- The API uses parameterized SQL via `mysql2` (`pool.execute`).
- Queries are async and the connection pool is shared by server route handlers.
- The connection defaults are for local demos; override them with environment variables in real deployments.
