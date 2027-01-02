# Deployment Guide

**Revision:** 0.3 | **Status:** Learning-plan revision; implementation unverified | **Planning day:** 1

No deployment yet. COM-005 Part A defines a local PostgreSQL-only Compose service; Prisma integration and API database connectivity are pending. Record actual verification evidence before claiming it works. Later document other Compose profiles, rollback and backups.

## Local PostgreSQL (COM-005 Part A)
- Root `compose.yaml` defines the `postgres` service using `postgres:17`, with restart policy `unless-stopped`.
- The host binding is loopback-only: `127.0.0.1:${POSTGRES_PORT:-5433}:5432`. The current local port setting is 5433; container PostgreSQL listens on 5432.
- Named volume `postgres_data` is mounted at `/var/lib/postgresql/data`. The health check runs `pg_isready` using the configured database user and database, at 5-second intervals with a 5-second timeout and 10 retries.
- Configure `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB` and optionally `POSTGRES_PORT` in the ignored root `.env`; `.env.example` lists these settings. If no `.env` exists, copy the example to `.env` and set appropriate local values. Compose requires `POSTGRES_PASSWORD`. Never commit credentials or overwrite an existing `.env` without reviewing it.
- From the repository root on Windows, run `scripts\db-start.bat` to execute `docker compose up -d --wait postgres`; run `docker compose ps postgres` to inspect status and `scripts\db-stop.bat` to execute `docker compose stop postgres`. The stop script does not remove the named volume. Both scripts return the Compose command's exit code.
- Docker was unavailable during this documentation update, so startup, health, connection, stop and restart persistence were not verified. Migration and safe test-data reset instructions remain pending; never delete a real development volume during a lab.
