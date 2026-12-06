# SkillConnect

Backend coursework project built with Express, PostgreSQL, and the teacher's backend folder structure.

## Folder structure

```text
backend/
├── server.js
├── package.json
└── src/
    ├── config/
    ├── controllers/
    ├── data/
    ├── middleware/
    ├── models/
    ├── routes/
    └── utils/
```

## Installation

1. Install PostgreSQL and create/use a local `postgres` user.
2. In `backend`, copy `.env.example` to `.env` and enter the local PostgreSQL password.
3. Install packages and run the server:

```powershell
cd backend
npm install
npm start
```

The server initializes the `skillconnect` database and creates the `users` table if needed.

## Postman routes

- `GET /api/health`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/students`
- `GET /api/students/:id`
- `POST /api/students`
- `PUT /api/students/:id`
- `DELETE /api/students/:id`

The student CRUD data is in memory, following the classroom example, so it resets when the server restarts.
