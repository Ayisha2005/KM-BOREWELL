# K.M Borewells & K.M Enterprises — Frontend (`frontend/`)

Independent **React 18 + Vite + TypeScript + Tailwind CSS + Framer Motion** web application.

## Quick Start (Beginner Friendly)

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.
3. Optional: copy `.env.example` to `.env` if connecting to a remote backend API (`VITE_API_BASE_URL=https://api.yourdomain.com/api`). By default, Vite proxies `/api` and `/uploads` to `http://localhost:5000`.

## Production Build (Netlify / Vercel / Static Hosting)
```bash
npm run build
```
Output is generated inside `frontend/dist/`. Includes `public/_redirects` for React Router SPA routing on Netlify.

## Key Features
- Animated Welcome Intro screen featuring the official uploaded **KMBS** logo (`sessionStorage` gated so it shows once per browser session, with `ENTER WEBSITE` & `SKIP INTRO`).
- Sticky responsive header designed for laptop 100% zoom (`1366×768`, `1440×900`, `1920×1080`) and mobile hamburger navigation.
- Complete multi-page routing: Home, K.M Borewells, K.M Enterprises, Products Catalogue, Individual Product Details, Services, Gallery (with Lightbox), About Us, Contact Us, and Protected Admin Dashboard (`/admin`).
- Interactive Borewell Scope & Pump Match Estimator with clear disclaimer.
- Verified product data (17 C.R.I. products & spec sheets) with seamless live PostgreSQL/Express API hydration.
- Honest Contact Form error handling (never shows false success if the backend is offline).
- Social media icons (WhatsApp verified; YouTube/Instagram/Facebook clearly labelled placeholders until real URLs are entered in Admin).
- SEO metadata, JSON-LD `LocalBusiness` structured data, `robots.txt`, and `sitemap.xml`.
