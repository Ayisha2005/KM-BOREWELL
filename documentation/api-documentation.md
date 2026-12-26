# API Documentation — K.M Borewells & K.M Enterprises

Base URL (local dev): `http://localhost:5000/api`

All responses follow a consistent JSON envelope:
```json
{ "success": true, "data": ... }
```
or on error:
```json
{ "success": false, "message": "Human-readable error", "errors": [...] }
```

## Public Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Service status and PostgreSQL connectivity check |
| `GET` | `/categories` | List active product categories with product counts |
| `GET` | `/products` | List products. Supports `?category=`, `?search=`, `?featured=true` |
| `GET` | `/products/:slug` | Fetch single product with full specifications |
| `GET` | `/services` | List services. Supports `?division=K.M Borewells` |
| `GET` | `/gallery` | List gallery items. Supports `?category=` |
| `GET` | `/business-info` | Fetch verified business details & labelled placeholders |
| `GET` | `/social-links` | Fetch social media platform links & configuration state |
| `POST` | `/enquiries` | Submit a customer enquiry (rate-limited, Zod-validated) |

### `POST /api/enquiries` Request Body
```json
{
  "division": "K.M Borewells",
  "customerName": "Ramesh Kumar",
  "phone": "9876543210",
  "email": "ramesh@example.com",
  "location": "Sriperumbudur",
  "topic": "Hydraulic Borewell Drilling (4.5\" / 6.5\" / 12\" DIA)",
  "message": "Need drilling consultation for a residential plot.",
  "sourcePage": "contact"
}
```

## Protected Admin Endpoints

All `/api/admin/*` routes except `/api/admin/auth/login` require header:
```http
Authorization: Bearer <JWT_TOKEN>
```

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/admin/auth/login` | Admin login (rate-limited). Returns JWT & user info |
| `GET` | `/admin/auth/me` | Verify current token and return admin profile |
| `GET` | `/admin/stats` | Dashboard overview counts |
| `GET` | `/admin/enquiries` | List enquiries (`?status=new\|contacted\|quoted\|closed`) |
| `PATCH` | `/admin/enquiries/:id` | Update enquiry status and admin notes |
| `DELETE` | `/admin/enquiries/:id` | Delete an enquiry |
| `POST` | `/admin/categories` | Create a category |
| `PUT` | `/admin/categories/:id` | Update a category |
| `DELETE` | `/admin/categories/:id` | Delete a category |
| `POST` | `/admin/products` | Create a product (with specs array) |
| `PUT` | `/admin/products/:id` | Update a product & replace specs |
| `DELETE` | `/admin/products/:id` | Delete a product |
| `POST` | `/admin/services` | Create a service |
| `PUT` | `/admin/services/:id` | Update a service |
| `DELETE` | `/admin/services/:id` | Delete a service |
| `POST` | `/admin/gallery` | Add a gallery item |
| `DELETE` | `/admin/gallery/:id` | Delete a gallery item |
| `PUT` | `/admin/business-info/:key` | Update business info value & placeholder flag |
| `PUT` | `/admin/social-links/:platform` | Update social URL (`whatsapp`/`youtube`/`instagram`/`facebook`) |
| `POST` | `/admin/upload` | Multipart upload (`image` field, JPG/PNG/WEBP, max 5 MB) |
