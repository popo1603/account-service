# account-service

Account microservice (backend-only) extracted from booking_movies.

- Port: `3000` (or set `PORT` env)
- Health: `GET /health`
- API prefixes:
  - Admin: `/api/admin/*` (e.g. `/api/admin/account/login`)
  - Client: `/api/client/*` (e.g. `/api/client/user/login`)

Auth:
- Supports `Authorization: Bearer <token>` header and cookie fallback (`token` / `tokenUser`).

CORS & Cookies:
- The service reflects origin and allows credentials by default. Set `COOKIE_SAMESITE` and `COOKIE_SECURE` in env to control cookie behaviour.
- For cross-site cookie usage set:
  - `COOKIE_SAMESITE=none`
  - `COOKIE_SECURE=true`
  - Ensure your frontend uses `fetch`/XHR with `credentials: 'include'`.

Env (place in `src/.env` or root if you update `server.js`):
- `DATABASE` MongoDB connection string
- `JWT_SECRET`
- `SESSION_SECRET`
- `EMAIL_USERNAME`, `EMAIL_PASSWORD`, `EMAIL_SECURE`
Additional optional env:
- `COOKIE_SAMESITE` (default `strict`) — set `none` for cross-site
- `COOKIE_SECURE` (default `false`) — set `true` when using `https`

Run locally:
```bash
cd c:\Users\Admin\Desktop\account-service
npm install
npm run dev
```

Notes:
- This service is API-first. Frontend (Pug) remains in `booking_movies` project; frontend should call these APIs or use cookies for auth.
- If you want this service to also render Pug views, I can re-enable the view engine and restore `res.render` endpoints.
