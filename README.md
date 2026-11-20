# Atherva Automations website

A React and TypeScript website built with Vite. The site uses hash-based routing so it can run on static hosting without server-side route rewrites.

## Local development

Use Node.js 20.19+ or 22.12+ and npm:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. For a production build and type check:

```sh
npm run build
npx tsc --noEmit
npm run preview
```

The build is written to `dist/`. Vite's single-file plugin embeds the JavaScript and CSS in the generated HTML; images in `public/` are also needed when deploying the build.

## Updating content

- Project presentation titles and MediaFire links: `src/lib/projectDemos.ts`. These are PowerPoint downloads, not interactive applications.
- Services, FAQs and company content: `src/lib/site.ts` and `src/lib/content.ts`.
- Privacy and engagement details: `src/lib/policy.ts` and `src/lib/organization.ts`. Verify claims against actual business practices before publishing.
- Homepage layout and visual treatment: `src/pages/Home.tsx` and `src/home.css`.

## Deployment

Changes in a local working branch do not automatically update the production website. Deploy `dist/` using the project's configured Vercel workflow, and check the published site after deployment. The repository does not contain Vercel project configuration; confirm the connected project and production branch in Vercel before publishing.

## Marketify feature requests

The homepage banner opens a native accessible dialog. It sends JSON to the same-origin `POST /api/feature-requests`; `api/feature-requests.js` is a Vercel Node serverless function backed by PostgreSQL. The `pg` driver runs parameterized queries; server-side validation, same-origin checks, a 16 KB limit, a database-backed per-IP rate limit (five requests per 15 minutes), and a request UUID provide basic abuse protection and retry safety. The server stores a keyed hash of the IP address for throttling rather than the raw address. This is not a substitute for platform-level WAF/bot protection. Never render submitted text as HTML without escaping it.

### Database and deployment setup

1. Provision a private PostgreSQL database. Apply `db/001_feature_requests.sql` using an authorized administrator, for example `psql "$DATABASE_URL" -f db/001_feature_requests.sql`.
2. Configure **server-only** environment variables in Vercel: `DATABASE_URL` (a TLS-enabled PostgreSQL connection URL) and `RATE_LIMIT_SECRET` (a random secret of at least 32 characters). Do not prefix them with `VITE_` or commit them. Restrict database access, encrypt backups, and grant the application only the required table permissions.
3. Deploy the repository as a Vercel project with its root directory set to this repo and `dist` as the build output. The `api/` directory provides the serverless endpoint. Verify that the platform passes trusted IP headers and that the database is reachable. Configure platform WAF and bot protection for public traffic.
4. Establish and document an appropriate retention period, deletion process, and operator access controls before collecting submissions. Schedule cleanup of old entries in both `feature_requests` and `feature_request_rate_limits`; neither table automatically expires records. Ensure the published privacy policy reflects the actual data handling. No marketing subscription is created.

Until both environment variables and the database schema are configured, the endpoint returns 503 and the UI shows an error instead of a success message.

### Troubleshooting failed saves

The public API returns a generic error to protect sensitive information. In Vercel Runtime Logs, find `Feature request storage failed: stage=... category=...` after a test submission. For temporary debugging the full error is also logged and may contain sensitive database details or submitted data. Restrict log access, avoid sharing raw logs, and remove the raw error logging after diagnosis. `missing_table` / `schema_mismatch` indicates the migration or schema needs checking; `permission_denied` indicates database role grants; `authentication_failed` indicates credentials; connection, DNS, and TLS categories indicate connectivity or TLS configuration. `other` requires further investigation. A `connect` stage failure may also be caused by a malformed URL or timeout. Verify the deployment was redeployed with the production environment variables and that the Node API's URL uses `postgresql://`, not Python's `postgresql+psycopg://`. Do not disable TLS verification to bypass certificate errors.

### Local development and tests

Start `npm run api:dev` in one terminal and `npm run dev` in another. The Vite server proxies `/api` to the local Node API; set the same two environment variables for the API process to save requests. Without them the form safely reports that storage is not configured. Run `npm test` for validation and unconfigured-backend tests. A successful end-to-end submission requires a configured test PostgreSQL instance; verify the saved row, duplicate retry behavior, and 429 response in that environment before launch.

## Python database connection scaffold

The top-level `backend/` directory contains a separate FastAPI/SQLAlchemy scaffold for a PostgreSQL connection. The existing frontend and its Node/Vercel feature-request API remain unchanged and are **not connected** to this Python service. Only `GET /health` is implemented; it checks process liveness, not database connectivity. There are no Python database models, migrations, authentication, or feature-request endpoints yet. Do not expose it publicly or use it with production data without appropriate security and migration work.

For local development (Python 3.10+):

```sh
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
# Edit .env with your private database URL, then:
uvicorn main:app --reload
```

Set `DATABASE_URL` to a SQLAlchemy PostgreSQL URL using the `postgresql+psycopg` driver. Environment variables override `.env`; never commit actual credentials. The engine is initialized only when a database session is requested; starting the health endpoint does not verify the connection or create tables. The existing Node API uses its own `DATABASE_URL` format and `db/001_feature_requests.sql` migration; this Python scaffold does not run or replace it. Configure TLS and appropriate access controls for any remote database.
