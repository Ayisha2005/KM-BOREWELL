# K.M Borewells & K.M Enterprises — Database (`database/`)

Independent **PostgreSQL** database project containing ordered migrations, verified seed data, and canonical schema references.

## Prerequisites
- PostgreSQL 14+ installed locally (or a hosted PostgreSQL database such as Neon, Supabase, Render PostgreSQL, or Railway PostgreSQL).

## Step-by-Step Setup (Beginner Friendly)

1. **Create a database** named `km_business_db`:
   ```sql
   CREATE DATABASE km_business_db;
   ```
2. **Run the initial migration** (creates all tables, indexes, constraints, and triggers):
   ```bash
   psql -U postgres -d km_business_db -f migrations/001_initial_schema.sql
   ```
3. **Seed verified business data** (17 verified C.R.I. products, specs, services, gallery items, contact info, and social placeholders):
   ```bash
   psql -U postgres -d km_business_db -f seeds/001_seed_verified_data.sql
   ```
4. **Create the first Admin user securely**:
   From the `backend/` folder, configure `DATABASE_URL` and `ADMIN_SEED_EMAIL` / `ADMIN_SEED_PASSWORD` in `.env`, then run:
   ```bash
   npm run seed:admin
   ```
   > **Security note:** Never store plain-text passwords in SQL files. The backend script hashes the admin password using `bcrypt`.

## Files
- `migrations/001_initial_schema.sql` — Full idempotent schema creation script.
- `seeds/001_seed_verified_data.sql` — Verified business data from `https://bore-well.netlify.app/` and uploaded assets.
- `schema/schema.sql` — Canonical schema entry point.
- See `../documentation/database-design.md` for the full ER diagram and table documentation.
