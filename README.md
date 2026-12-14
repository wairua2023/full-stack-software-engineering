# Full-Stack Software Engineering — Communities API

A NestJS REST API implementing community creation, listing, name search and lookup by ID.

## Requirements

- Node.js 18 or later
- npm

## Install and run

```bash
npm install
npm run start:dev
```

The API listens on port 3000 by default and uses the `/api` prefix.

## Endpoints

- `GET /api/communities` — list communities.
- `GET /api/communities?name=tech` — case-insensitive partial name search.
- `GET /api/communities/:id` — get a community; returns 404 when absent.
- `POST /api/communities` — create a community using JSON fields `name`, `description` and `type`.

Example request body:

```json
{
  "name": "Technology Club",
  "description": "A community for technology enthusiasts",
  "type": "Technology"
}
```

## Tests and build

```bash
npm run test:e2e
npm run build
```

The current assignment implementation stores communities in memory. Restarting the server clears the data.
