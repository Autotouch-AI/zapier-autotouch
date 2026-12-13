# zapier-autotouch

Official Zapier Platform CLI integration for **[Autotouch](https://www.autotouch.ai/)** — outbound sales workspace for B2B revenue teams.

## Authentication

Uses a scoped Autotouch Developer API Key (`stk_...`, created under **Settings → Developer API Keys**) sent as `Authorization: Bearer <apiKey>` and verified against `GET https://app.autotouch.ai/api/auth/check`.

## Triggers
- **New Lead** (`POST /api/leads/query`)
- **New Company** (`POST /api/companies/query`)

## Searches
- **Find Lead** (`POST /api/leads/query` or `GET /api/leads/{lead_id}`)
- **Find Company** (`POST /api/companies/query` or `GET /api/companies/{company_id}`)

## Actions
- **Create Lead** (`POST /api/leads/`)
- **Update Lead** (`PUT /api/leads/{lead_id}`)
- **Delete Lead** (`POST /api/leads/delete`)
- **Create Company** (`POST /api/companies/`)
- **Update Company** (`PATCH /api/companies/{company_id}`)
- **Delete Company** (`POST /api/companies/delete`)

## Deploying to Zapier

```bash
npm install
npm test
npx zapier login
npx zapier register "Autotouch"
npx zapier validate
npx zapier push
```

## Links
- Autotouch API Documentation: https://www.autotouch.ai/docs/api
- Transparent 512×512 PNG logo: `assets/logo-512x512.png`
- Support: nic@autotouch.ai
