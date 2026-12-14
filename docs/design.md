# Community Management API — Design

## User Stories

1. As a visitor, I want to view available communities so that I can discover groups I may join.
2. As a visitor, I want to search communities by name so that I can find a relevant group quickly.
3. As a user, I want to view a community by its ID so that I can read its details.
4. As a user, I want to create a community with a name, description and type so that I can establish a group.
5. As a platform administrator, I want to oversee users and communities so that the platform remains safe and organised.
6. As a community owner, I want to manage my community's information and membership so that the group remains useful.
7. As a community moderator, I want to moderate posts and comments so that discussions follow community rules.
8. As a community member, I want to publish posts and comments so that I can participate in discussions.

## Roles

Roles are assigned at two levels:

- **Platform level:** `PLATFORM_ADMIN` can administer the whole platform; `USER` is a registered platform user and can create or participate in communities.
- **Community level:** `OWNER` manages a specific community; `MODERATOR` helps manage membership and discussions; `MEMBER` participates in that community. A user's community role is scoped to an individual community.

These are the proposed role names and permissions for this design.

## Entities

The five core entities and their proposed fields are:

| Entity | Fields |
|---|---|
| User | `id: string`, `email: string`, `displayName: string`, `platformRole: PLATFORM_ADMIN \| USER`, `createdAt: Date` |
| Community | `id: string`, `name: string`, `description: string`, `type: string`, `createdAt: Date` |
| Membership | `id: string`, `userId: string`, `communityId: string`, `role: OWNER \| MODERATOR \| MEMBER`, `joinedAt: Date` |
| Post | `id: string`, `communityId: string`, `authorId: string`, `title: string`, `content: string`, `createdAt: Date`, `updatedAt: Date` |
| Comment | `id: string`, `postId: string`, `authorId: string`, `content: string`, `createdAt: Date`, `updatedAt: Date` |

The relationships are: a user can have many memberships, posts and comments; a community has many memberships and posts; a post belongs to a community and has many comments.

## API

All routes use the `/api` prefix.

| Method | Endpoint | Description | Success response | Error response |
|---|---|---|---|---|
| GET | `/api/communities` | List all communities; optionally filter by a case-insensitive partial name match using `?name=...`. | `200 OK` with an array | — |
| GET | `/api/communities/:id` | Retrieve a community by ID. | `200 OK` with a community | `404 Not Found` if the ID does not exist |
| POST | `/api/communities` | Create a community. Body: `{ "name": "…", "description": "…", "type": "…" }`. | `201 Created` with the created community | `400 Bad Request` for missing or invalid fields |

The current implementation uses in-memory storage to keep this assignment self-contained. Data resets when the server restarts; a database can be added in a later iteration.
