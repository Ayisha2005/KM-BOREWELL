# Beginner-Friendly Setup & Deployment Guide

This guide explains step-by-step how to run your complete website locally and prepare it for live deployment.

---

## Part 1: Items You Need to Provide Later (Placeholders)

The following items were **not** present on `https://bore-well.netlify.app/`, so we created safe placeholders instead of inventing fake data:

1. **Official Email Address** (update in Admin Dashboard → *Business & Social*).
2. **Official Business Hours** (update in Admin Dashboard → *Business & Social*).
3. **Instagram Profile URL** (update in Admin Dashboard → *Business & Social*).
4. **Facebook Page URL** (update in Admin Dashboard → *Business & Social*).
5. **Company Founding Year / History** (optional — share if you want a timeline on About Us).
6. **Product Prices** (intentionally omitted; customers enquire on WhatsApp / phone).

*(Verified links already configured: WhatsApp `+91 81482 89007` and YouTube `https://www.youtube.com/@K.MBOREWELLSERVICE`.)*

---

## Part 2: Running Locally on Your Computer

### Step 1 — Set up PostgreSQL Database
1. Install PostgreSQL (or create a free cloud database on [Neon](https://neon.tech) / [Supabase](https://supabase.com)).
2. Create a database named `km_business_db`.

### Step 2 — Configure & Start Backend API
Open a terminal inside `KM-BUSINESS-WEBSITE/backend/`:
```powershell
npm install
Copy-Item .env.example .env
```
Open `.env` in Notepad or VS Code and update:
- `DATABASE_URL` — your PostgreSQL connection string
- `JWT_SECRET` — a long random secret (at least 32 characters)
- `ADMIN_SEED_EMAIL` & `ADMIN_SEED_PASSWORD` — your chosen admin login

Then run:
```powershell
npm run migrate
npm run seed:admin
npm run dev
```
Check `http://localhost:5000/api/health` in your browser to confirm PostgreSQL is connected.

### Step 3 — Start Frontend Website
Open a **second** terminal inside `KM-BUSINESS-WEBSITE/frontend/`:
```powershell
npm install
npm run dev
```
Open `http://localhost:5173` in your browser!
- You will see the cinematic **Welcome Intro** with your official **KMBS** logo.
- Click **Enter Website** or **Skip Intro**.
- Admin Dashboard is available at `http://localhost:5173/admin`.

---

## Part 3: Production Deployment Checklist

### Frontend (Netlify)
1. Push `KM-BUSINESS-WEBSITE` to GitHub (make sure `.env` is NOT committed).
2. In Netlify, click **Add new site → Import from Git**.
3. Settings:
   - **Base directory:** `frontend`
   - **Build command:** `npm run build`
   - **Publish directory:** `frontend/dist`
4. Add Environment Variable:
   - `VITE_API_BASE_URL` = `https://your-backend-url.com/api`
5. `frontend/public/_redirects` is already included so inner routes like `/products` and `/contact` refresh smoothly.

### Backend (Render / Railway / VPS)
1. Deploy the `backend/` directory as a Node.js web service.
2. Build command: `npm run build`
3. Start command: `npm start`
4. Set environment variables: `NODE_ENV=production`, `DATABASE_URL`, `DATABASE_SSL=true`, `JWT_SECRET`, `CORS_ORIGIN=https://your-frontend-domain.com`.
5. Run `npm run migrate` and `npm run seed:admin` once against the production database.

### Domain & SSL
- Connect your custom domain in Netlify (DNS CNAME/A record) — Netlify automatically enables free HTTPS/SSL.
- Enable HTTPS/SSL on your backend host (automatic on Render/Railway).

### Production Testing Checklist
- [ ] Welcome intro shows once per session and `Skip Intro` works.
- [ ] Header fits cleanly at 100% browser zoom on `1366×768`, `1440×900`, `1920×1080`.
- [ ] Mobile hamburger menu, logo, banner, and floating WhatsApp work cleanly.
- [ ] Product search & category filters return correct items.
- [ ] Product detail pages display full specifications.
- [ ] Gallery lightbox opens, navigates with arrows/buttons, and closes on `Esc`.
- [ ] Contact form saves to PostgreSQL and appears in `/admin` Enquiries.
- [ ] Admin login works and image upload saves files cleanly.
- [ ] Phone links (`tel:`) and WhatsApp (`wa.me/918148289007`) open properly.
- [ ] Real YouTube/Instagram/Facebook URLs updated in Admin.
