# SESS Backend (Express + MongoDB)

This backend provides APIs for Teams (Wings), Leaders, and Members with image upload support using `multer`.

## Features
- CRUD for teams (/api/teams)
- CRUD for leaders (/api/leaders) — accepts multipart/form-data with field `image`
- CRUD for members (/api/members) — accepts multipart/form-data with field `file`
- Uploaded images stored in `/uploads` and served statically at `/uploads/*`

## Quick start

1. Copy `.env.example` to `.env` and update `MONGO_URI` if needed.
2. Install dependencies:
   ```
   npm install
   ```
3. Run server:
   ```
   npm run dev
   ```
4. Server runs on `http://localhost:5000` by default.

## Frontend integration notes

- Teams endpoint: `GET /api/teams` returns array of `{ _id, name }`
- Members endpoint (POST/PUT) expects FormData with fields:
  - name, category, wing, facebook, instagram, linkedin
  - file (the image file)
- Leaders endpoint (POST/PUT) expects FormData with fields:
  - name, designation, facebook, instagram, linkedin
  - image (the image file)
- When the backend returns `imageUrl` it will be a path like `/uploads/members/1623...jpg`.
  Prepend `BASE_URL` (e.g. http://localhost:5000) or configure the frontend to request from same origin.

## Notes
- This is a minimal, working backend — add validation, authentication, and cloud storage as needed for production.
