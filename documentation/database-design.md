# Database Design — PostgreSQL

## Entity-Relationship Diagram

```mermaid
erDiagram
  PRODUCT_CATEGORIES ||--o{ PRODUCTS : "contains"
  PRODUCTS ||--o{ PRODUCT_SPECIFICATIONS : "has"

  ADMIN_USERS {
    uuid id PK
    varchar email UK
    text password_hash
    varchar full_name
    varchar role
    boolean is_active
    timestamptz last_login_at
    timestamptz created_at
    timestamptz updated_at
  }

  PRODUCT_CATEGORIES {
    int id PK
    varchar name UK
    varchar slug UK
    text description
    int display_order
    boolean is_active
    timestamptz created_at
    timestamptz updated_at
  }

  PRODUCTS {
    int id PK
    int category_id FK
    varchar slug UK
    varchar name
    varchar model_number
    varchar series
    varchar power_rating
    varchar application_summary
    text summary
    text image_url
    boolean is_spec_sheet
    boolean is_featured
    boolean is_active
    int display_order
    timestamptz created_at
    timestamptz updated_at
  }

  PRODUCT_SPECIFICATIONS {
    int id PK
    int product_id FK
    varchar spec_label
    text spec_value
    int display_order
    timestamptz created_at
  }

  SERVICES {
    int id PK
    varchar slug UK
    varchar division
    varchar title
    varchar subtitle
    text description
    jsonb highlights
    text image_url
    boolean is_featured
    boolean is_active
    int display_order
    timestamptz created_at
    timestamptz updated_at
  }

  GALLERY_ITEMS {
    int id PK
    varchar title
    varchar category
    text description
    text image_url
    varchar alt_text
    boolean is_spec_sheet
    int display_order
    boolean is_active
    timestamptz created_at
    timestamptz updated_at
  }

  CUSTOMER_ENQUIRIES {
    uuid id PK
    varchar division
    varchar customer_name
    varchar phone
    varchar email
    varchar location
    varchar topic
    text message
    varchar status
    text admin_notes
    varchar source_page
    timestamptz created_at
    timestamptz updated_at
  }

  BUSINESS_INFO {
    int id PK
    varchar info_key UK
    varchar label
    text info_value
    varchar section
    boolean is_placeholder
    timestamptz updated_at
  }

  SOCIAL_MEDIA_LINKS {
    int id PK
    varchar platform UK
    varchar display_name
    text url
    varchar placeholder_note
    boolean is_configured
    boolean is_active
    int display_order
    timestamptz updated_at
  }
```

## Indexes & Integrity
- Foreign keys enforce category→product (`ON DELETE RESTRICT`) and product→specifications (`ON DELETE CASCADE`).
- Indexes on `products(category_id)`, `products(slug)`, `products(is_featured)`, `product_specifications(product_id)`, `services(division)`, `gallery_items(category)`, `customer_enquiries(status)`, and `customer_enquiries(created_at DESC)`.
- Automatic `updated_at` trigger function applied to all mutable tables.
- Passwords are stored **only** as bcrypt hashes (`cost = 12`).
