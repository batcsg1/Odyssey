# Odyssey API v0.1.0-beta.1

The first beta of the Odyssey REST API. Every planned resource is implemented and deployed. From here the focus is stability and bug fixing rather than new features.

**Base URL:** `https://odyssey-api.batchelornz.com/api/v0.1.0-beta.1`
**Docs:** `https://odyssey-api.batchelornz.com/api-docs`

## Breaking changes

- **New base path.** The API moves from `/api/v1.0.0` to `/api/v0.1.0-beta.1`. The old path now returns 404. Clients must update their base URL.
- **Version reset.** Versioning restarts at `0.1.0-beta.1`. Earlier `v1`–`v1.2` and `v1.0.0` labels were pre-release development versions; their controllers and routes are kept under `controllers/archive/` and `routes/archive/` for reference.

## Features

### Resources
Full create, read, update and delete for:
- Constellations, galaxies and stars
- Planets and satellites
- Comets, asteroids, meteorites and meteor showers
- Users

Related records are linked by ID (for example a planet's star). Galaxies also return their constellation, and stars their galaxy, by name.

### Querying
- Pagination with `?page=` and `?amount=` (25 per page by default)
- Sorting with `?sortBy=` and `?sortOrder=`
- Case-insensitive filtering by field, for example `?name=orion`

### Authentication and roles
- `POST /auth/register`, `POST /auth/login`, `POST /auth/logout` and `GET /auth/me`
- JWT bearer tokens
- Three roles: `SUPER_ADMIN`, `ADMIN` and `NORMAL`, enforced by role-based access control on write routes

### Image uploads
- `POST /upload` accepts JPG, PNG and WebP images up to 5 MB
- Records store the uploaded image's path in `imagePath`
- Uploaded files are served from `/uploads`

### Security and reliability
- Request validation with Joi on every create and update route
- Rate limiting per route type (reads, HEAD, writes and OPTIONS)
- Security headers via Helmet
- Rejects non-JSON request bodies on POST, PUT and PATCH
- Trusts the hosting proxy in production so rate limits apply per client

### Documentation and tooling
- Interactive Swagger docs at `/api-docs`, reporting version `0.1.0-beta.1`
- Prisma schema with migrations for PostgreSQL
- Seed scripts for every resource and for normal, admin and super-admin users
- Mocha and Chai integration tests for auth and every resource

### Deployment
- Render Blueprint (`render.yaml`) runs migrations on each deploy
- Hosted on Render in Singapore with a Neon Postgres database in the same region
- Custom domain `odyssey-api.batchelornz.com`

## Fixes in this release
- The Wolf 359 star seed now links to the Leo constellation (it looked up a constellation called "Leonardo", which stopped the star seed from running)
- Upload errors from Multer are handled and returned as JSON
- Strings containing numbers are no longer parsed as dates
- `/auth/logout` is exempt from the JSON body check

## Known issues
- **Uploads are not persistent.** Render's free tier wipes the local `uploads/` folder on every deploy or restart. Moving uploads to object storage (for example Cloudflare R2) is planned.
- **Cold starts.** The free Render instance sleeps after about 15 minutes idle. The first request afterwards can take 30–60 seconds.
- **Tests.** The test suite has been updated to the new base path but has not yet been re-run against it. `npm test` resets the database first, so only run it against a local or test database.
- The `/api/v0.1.0-beta.1/meteor_shower/{id}` entry in the Swagger docs should read `meteor_showers`.

## Upgrading
1. Change your API base URL to `/api/v0.1.0-beta.1`.
2. Run `npx prisma migrate deploy` against your database (Render does this automatically).
