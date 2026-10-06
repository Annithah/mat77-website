# MAT77 Ltd.

Public website and staff admin dashboard, both talking to the same Node.js + PostgreSQL API.

```text
Matty77_Website/
├── frontend-mat77/   Public website + admin workspace
├── backend/          Node.js + PostgreSQL API
└── README.md
```

## Run the project

Terminal 1 — database + API (`npm run dev` starts PostgreSQL on port 5434, then the API):

```bash
cd backend
npm run dev
```

Terminal 2 — website and admin:

```bash
cd frontend-mat77
npm run dev
```

## How the two sides connect

They are **not** the same page.

| What | URL | Who uses it |
| --- | --- | --- |
| Public website | http://localhost:5173 | Visitors |
| Admin dashboard | http://localhost:5173/admin | Staff only |
| API | http://localhost:4000 | Both apps |

1. A visitor uses the public site and submits Contact. That creates an inquiry in PostgreSQL.
2. You open `/admin`, sign in, and see that inquiry under **Student inquiries**.
3. Changes you save under **Website content** show on the public site after refresh.

There is no register on the public site. New staff are invited from **Team access** inside the dashboard.

Seeded admin login:

- Email: `admin@mat77.com`
- Password: `ChangeMe123!`
