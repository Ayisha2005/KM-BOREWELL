# K.M Borewells & K.M Enterprises — Backend API (`backend/`)

Independent **Node.js + Express + TypeScript** REST API connected to PostgreSQL.

## Quick Start (Beginner Friendly)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill in your PostgreSQL connection string (`DATABASE_URL`) and a strong random `JWT_SECRET`.
3. Run database migration & verified seed data:
   ```bash
   npm run migrate
   ```
4. Create your Admin Dashboard login account (stored securely with bcrypt hashing):
   ```bash
   npm run seed:admin
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
   The API starts at `http://localhost:5000`.
6. Check health: open `http://localhost:5000/api/health` in your browser.

## Production Build
```bash
npm run build
npm start
```

## Security Highlights
- `helmet` security headers & explicit CORS origin allowlist.
- `express-rate-limit` on general API, login endpoint, and public enquiry submission.
- `zod` input validation on every write endpoint.
- `bcryptjs` password hashing (cost factor 12).
- `jsonwebtoken` Bearer authentication protecting all `/api/admin/*` routes.
- Safe `multer` uploads (JPG/PNG/WEBP only, 5 MB limit, random UUID filenames).
- Parameterised SQL queries via `pg` to prevent SQL injection.
- See `../documentation/api-documentation.md` for all endpoints.
