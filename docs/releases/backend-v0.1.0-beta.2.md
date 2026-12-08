# Odyssey API v0.1.0-beta.2

A small beta release that gives the API a stable base URL.

**Base URL:** `https://odyssey-api.batchelornz.com/api/v0`
**Docs:** `https://odyssey-api.batchelornz.com/api-docs`

## Breaking changes

- **New base path.** The API moves from `/api/v0.1.0-beta.1` to `/api/v0`. The old path now returns 404.

  The URL now carries only the major version. Pre-releases and minor or patch releases (`beta.3`, `rc.1`, `0.1.0`, `0.2.0` and so on) will keep the same `/api/v0` address, so clients won't need to change it again until a new major version. The exact version is still reported in the Swagger docs and in `package.json`.

## Changes
- Swagger docs and the test suite use the `/api/v0` paths
- The Render health check uses `/api/v0`
- The Odyssey website points at `/api/v0`

## Known issues
Unchanged from `v0.1.0-beta.1`:
- **Uploads are not persistent.** Render's free tier wipes the local `uploads/` folder on every deploy or restart.
- **Cold starts.** The free Render instance sleeps after about 15 minutes idle. The first request afterwards can take 30–60 seconds.
- **Tests.** The test suite has been updated to the new base path but has not yet been re-run against it. `npm test` resets the database first, so only run it against a local or test database.
- The `/api/v0/meteor_shower/{id}` entry in the Swagger docs should read `meteor_showers`.

## Upgrading
Change your API base URL from `/api/v0.1.0-beta.1` to `/api/v0`.
