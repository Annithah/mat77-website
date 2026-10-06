# MAT77 backend

Node.js + PostgreSQL API for the public website and the admin dashboard.

The installer password is not needed. The project uses its own local PostgreSQL on port 5434.

## Start

```bash
cd backend
npm run db:start
npm run dev
```

API: `http://localhost:4000`

Admin login:

- Email: `admin@mat77.com`
- Password: `ChangeMe123!`

## Useful scripts

- `npm run db:start` — start the local MAT77 database
- `npm run db:stop` — stop it
- `npm run db:setup` — create tables and starter data
- `npm run dev` — start the API
