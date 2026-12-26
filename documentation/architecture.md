# Architecture — K.M Borewells & K.M Enterprises

## Strict Three-Tier Separation

```text
KM-BUSINESS-WEBSITE/
├── frontend/        # React + Vite + TypeScript + Tailwind CSS (SPA)
├── backend/         # Node.js + Express + TypeScript (REST API)
├── database/        # PostgreSQL migrations, seeds & schema
├── assets/          # Master official logo, banner, showroom & product images
└── documentation/   # Architecture, API, Database & Setup guides
```

```mermaid
flowchart LR
  Visitor["Visitor Browser (Laptop / Mobile)"] -->|HTTPS| FE["Frontend (React + Vite)"]
  Admin["Admin Browser (/admin)"] -->|HTTPS + JWT| FE
  FE -->|REST JSON /api/*| BE["Backend (Node.js + Express + TS)"]
  BE -->|Parameterised SQL| DB["PostgreSQL Database"]
  BE -->|Static /uploads/*| Uploads["Uploaded Images Storage"]
```

## Key Design Decisions

1. **No backend logic or secrets in `frontend/`**: Database credentials, `JWT_SECRET`, and password hashes live exclusively in `backend/.env`.
2. **Graceful offline fallback for public browsing**: If the Express/PostgreSQL server is not yet started locally, the frontend cleanly displays the verified static catalogue (`src/data/verifiedData.ts`). However, the **Contact Enquiry Form** and **Admin Dashboard** strictly require the real backend API and never fake success.
3. **Asset preservation**: Original uploaded company logo (`kmbs-logo.jpg`) and promotional banner (`km-borewells-banner.jpg`) are preserved unmodified inside `assets/` and mirrored to `frontend/public/assets/`.
4. **Source of truth**: All contact numbers, address, GSTIN (`33EYNPM7859E1ZV`), proprietor (`Mohammed Asim.T`), products (17 models), and services are verified from `https://bore-well.netlify.app/` and the uploaded official banner/storefront images. No prices, awards, testimonials, emails, or social URLs were invented.
5. **Security**: Helmet headers, CORS allowlist, rate limiting, Zod validation, bcrypt password hashing (12 rounds), JWT-protected `/api/admin/*` routes, and strict image upload validation (JPG/PNG/WEBP, 5 MB limit, UUID filenames).
