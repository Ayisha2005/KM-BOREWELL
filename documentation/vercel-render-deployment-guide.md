# Vercel (Frontend) + Render (Backend) + Database Deployment Guide

Simple step-by-step guide to move your website from `localhost` to a live public URL.

> **IMPORTANT NOTE ABOUT MONGODB ATLAS vs POSTGRESQL:**
> Your current `backend/` and `database/` projects are built using **PostgreSQL** (`pg`), matching the master prompt requirements.
> - **A `mongodb+srv://...` MongoDB Atlas connection string will NOT work directly with the current `pg` backend.**
> - You have two choices:
>   1. **Fastest (Works TODAY, zero code change):** Use a free cloud **PostgreSQL** database on **[Neon](https://neon.tech)**, **[Supabase](https://supabase.com)**, or **Render PostgreSQL**.
>   2. **Use MongoDB Atlas:** Let me know if you want the backend converted from PostgreSQL (`pg`) to MongoDB (`mongoose`) so you can paste your MongoDB Atlas URI directly.

---

## Step 1: Push Your Code to GitHub

1. Create a new **Private** GitHub repository (e.g. `km-borewells-website`).
2. Confirm `.env` files are **never** pushed (our `.gitignore` already blocks `.env` automatically).
3. Inside `KM-BUSINESS-WEBSITE/`, run:
   ```powershell
   git init
   git add .
   git commit -m "Initial K.M Borewells & K.M Enterprises full-stack website"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/km-borewells-website.git
   git push -u origin main
   ```

---

## Step 2: Create the Cloud Database (PostgreSQL — Works Today)

Using **Neon** (free tier):
1. Sign up at https://neon.tech → click **Create Project** → name it `km-borewells-db`.
2. Copy the **Connection String** (looks like `postgresql://user:pass@ep-xxx.neon.tech/neondb?sslmode=require`).

*(Or on Render: click **New + → PostgreSQL**, create `km-borewells-db`, and copy the **Internal Database URL**.)*

---

## Step 3: Deploy Backend on Render

1. Go to https://render.com → click **New + → Web Service** (or use the included `render.yaml` Blueprint).
2. Connect your GitHub repo.
3. Configure:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
4. Under **Environment Variables**, add:
   - `NODE_ENV` = `production`
   - `DATABASE_URL` = *(your Neon / Render PostgreSQL connection string)*
   - `DATABASE_SSL` = `true`
   - `JWT_SECRET` = *(a random 32+ character secret string)*
   - `CORS_ORIGIN` = `https://your-site.vercel.app` *(update right after Step 4)*
   - `ADMIN_SEED_EMAIL` = *(your admin email)*
   - `ADMIN_SEED_PASSWORD` = *(your admin password — set securely in Render dashboard, never commit to Git)*
   - `ADMIN_SEED_NAME` = `K.M Admin`
5. Click **Deploy Web Service** and wait until it shows **Live**.
6. Note your backend URL, e.g.: `https://km-borewells-api.onrender.com`
7. Open Render → **Shell** tab once and run:
   ```bash
   npm run migrate
   npm run seed:admin
   ```
   This creates all database tables, seeds your 17 verified products + 8 services + YouTube link, and saves your **bcrypt-hashed** admin login safely.
8. Verify: open `https://km-borewells-api.onrender.com/api/health` — it should say `"connected": true`.

---

## Step 4: Deploy Frontend on Vercel

1. Go to https://vercel.com → click **Add New → Project**.
2. Select your GitHub repository.
3. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add **Environment Variable**:
   - `VITE_API_BASE_URL` = `https://km-borewells-api.onrender.com/api`
5. Click **Deploy**! (`frontend/vercel.json` is already included so `/borewells`, `/products`, `/admin`, etc. never show 404 on refresh.)
6. Copy your live Vercel URL (e.g. `https://km-borewells.vercel.app`).
7. Go back to **Render → Environment Variables**, update `CORS_ORIGIN` to your exact Vercel URL (no trailing slash), and click **Save & Redeploy**.

---

## Step 5: Test Live Site

- Open your Vercel URL: Welcome Intro displays for ~6.5 seconds then opens Homepage automatically.
- Click the YouTube icon → opens `https://www.youtube.com/@K.MBOREWELLSERVICE`.
- Click Morning / Night toggle in header → switches every page cleanly.
- Submit a test enquiry on `/contact` → check it arrives in `/admin`!
- Log in to `/admin` using the email & password configured via `npm run seed:admin`.

> **Render Free Tier Note:** Render's free web service sleeps after ~15 minutes idle; the first request after sleep takes ~30 seconds to wake up. Also note local disk uploads in `/uploads` reset on redeploy on free tiers — for permanent admin image uploads in production, use Cloudinary or S3 later.
