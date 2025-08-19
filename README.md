# Task Manager (Full-Stack) — PanScience Innovations

A full‑stack task management system built with **Node.js/Express**, **MongoDB**, **React + Redux Toolkit**, **JWT auth**, **file uploads (PDFs up to 3 per task)**, **filter/sort/pagination**, **Swagger API docs**, **Jest + Supertest**, and **Docker Compose**.

## Quick Start (Docker)

```bash
cp api/.env.example api/.env
cp client/.env.example client/.env
docker compose up --build
```

- API: http://localhost:4000
- Swagger Docs: http://localhost:4000/docs
- Client: http://localhost:5173

Default admin (after seeding): `admin@example.com` / `Admin@12345`

## Without Docker
- Start MongoDB locally or use MongoDB Atlas.
- In `/api/.env`, set `MONGO_URI`, `JWT_SECRET`.
- Run API:
  ```bash
  cd api
  npm i
  npm run dev
  ```
- Run Client:
  ```bash
  cd client
  npm i
  npm run dev
  ```

## Features Checklist
- [x] JWT auth (register/login), password hashing
- [x] Role-based auth (admin/user)
- [x] CRUD Users (admin), CRUD Tasks
- [x] Assign tasks to users
- [x] Attach up to 3 PDFs per task, view/download
- [x] Filter/sort/pagination (status, priority, dueDate)
- [x] API docs (Swagger)
- [x] Tests with Jest + Supertest (80% target sample)
- [x] Docker (api, client, mongo) + volume
- [ ] WebSockets (optional hook points added)

## API Docs
- Swagger available at `/docs` in API.

## Testing
```bash
cd api
npm test
```

## Project Structure
```
api/        - Node.js/Express backend
client/     - React (Vite) frontend
docker-compose.yml
```

## Design Notes
- Files saved to local `uploads/` by default; can switch to S3 via `storage.service.js` stub.
- Pagination via `?page=1&limit=10`, sort via `?sort=dueDate:asc`, filtering via query like `?status=OPEN&priority=HIGH`.
- Only admins can CRUD users. Users can manage their own tasks; admins can manage all tasks.
