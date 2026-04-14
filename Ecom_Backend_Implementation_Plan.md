# Ecom — Backend Implementation Plan

---

## Phase 0 — JWT Verification & Project Baseline

**Goal:** Confirm existing JWT setup is production-ready before writing any new functionality.

**Tasks:**
- Verify User entity has roles (USER, ADMIN) correctly mapped
- Confirm login/register endpoints return valid JWT
- Confirm protected endpoints reject requests without token
- Confirm role-based access is working (admin vs user separation)
- Verify GlobalExceptionHandler exists
- Verify application.properties has correct DB config, JWT secret, expiry
- Check DTO pattern is in place for auth responses

**Done Criteria:** Login returns JWT, protected route returns 401 without token, 403 for wrong role, no entity directly exposed in response.

---

## Phase 1 — Database Schema & Entity Setup

**Goal:** Define all tables and entities before writing any service logic.

**Entities to create:**
- User (already exists)
- Category (id, name, description)
- Brand (id, name, logoUrl)
- Product (id, name, description, price, stockQuantity, imageUrl, category, brand)
- Cart (id, user, createdAt)
- CartItem (id, cart, product, quantity)
- Order (id, user, status, totalAmount, createdAt)
- OrderItem (id, order, product, quantity, priceAtPurchase)
- Coupon (id, code, discountPercent, expiryDate, isActive)
- LoyaltyPoints (id, user, points)
- OrderHistory (linked via Order entity, no separate table needed)

**Tasks:**
- Create all entities with proper JPA annotations
- Define relationships (OneToMany, ManyToOne, ManyToMany where needed)
- Verify schema generates correctly in PostgreSQL
- Seed basic test data (2 categories, 2 brands, 5 products)

**Done Criteria:** All tables created in DB, seed data visible via psql or pgAdmin.

---

## Phase 2 — Product Catalog APIs

**Goal:** Admin can manage products, users can browse them.

**Endpoints:**
- GET /api/v1/products
- GET /api/v1/products/{id}
- GET /api/v1/products/category/{categoryId}
- GET /api/v1/products/brand/{brandId}
- POST /api/v1/admin/products (ADMIN only)
- PUT /api/v1/admin/products/{id} (ADMIN only)
- DELETE /api/v1/admin/products/{id} (ADMIN only)
- GET /api/v1/categories
- GET /api/v1/brands

**Tasks:**
- Create repositories, services, controllers for Product, Category, Brand
- Use DTOs for all responses
- Add input validation on create/update
- Secure admin endpoints with role check

**Done Criteria:** All endpoints tested in Postman, admin endpoints reject USER role.

---

## Phase 3 — Cart Management APIs

**Goal:** Logged-in users can manage their cart dynamically.

**Endpoints:**
- GET /api/v1/cart
- POST /api/v1/cart/add
- PUT /api/v1/cart/update/{cartItemId}
- DELETE /api/v1/cart/remove/{cartItemId}
- DELETE /api/v1/cart/clear

**Tasks:**
- Cart always tied to logged-in user (extract from JWT)
- Prevent adding out-of-stock items
- Calculate cart total dynamically in response
- Prepare coupon application hook for Phase 5

**Done Criteria:** Full cart lifecycle works via Postman for a logged-in user.

---

## Phase 4 — Order Placement & Inventory APIs

**Goal:** User places order, inventory auto-updates, order is persisted.

**Endpoints:**
- POST /api/v1/orders/place
- GET /api/v1/orders
- GET /api/v1/orders/{id}
- GET /api/v1/admin/orders (ADMIN only)
- PUT /api/v1/admin/orders/{id}/status (ADMIN only)

**Tasks:**
- On order placement: create Order + OrderItems, deduct stock from Product, clear cart
- Store priceAtPurchase in OrderItem (not current price)
- Order statuses: PENDING, CONFIRMED, SHIPPED, DELIVERED, CANCELLED
- Prevent order if any item is out of stock

**Done Criteria:** Order placed, stock reduced in DB, cart cleared, order visible in history.

---

## Phase 5 — Promotions System

**Goal:** Support coupons, loyalty points, and seasonal offers.

**Endpoints:**
- POST /api/v1/cart/apply-coupon
- DELETE /api/v1/cart/remove-coupon
- GET /api/v1/loyalty/points
- POST /api/v1/admin/coupons (ADMIN only)
- PUT /api/v1/admin/coupons/{id} (ADMIN only)
- DELETE /api/v1/admin/coupons/{id} (ADMIN only)

**Tasks:**
- Validate coupon on apply (active, not expired, correct code)
- Deduct discount from cart total when coupon applied
- Award loyalty points on every successful order (1 point per ₹10 spent)
- Allow redeeming loyalty points at checkout as discount
- Admin can create time-bound seasonal coupons with expiry

**Done Criteria:** Coupon reduces order total, loyalty points credited after order, admin can manage coupons.

---

## Phase 6 — Email Confirmation & Reorder

**Goal:** Send order confirmation email, allow quick reorder.

**Endpoints:**
- POST /api/v1/orders/{id}/reorder

**Tasks:**
- Integrate JavaMailSender (Gmail SMTP or Mailtrap for testing)
- On order placed: send email with order ID, items, quantities, total, billing summary
- Reorder adds all items from a past order back to cart
- Handle out-of-stock gracefully during reorder (skip item, notify in response)

**Done Criteria:** Email received after order placement, reorder populates cart correctly.

---

## Phase 7 — Rate Limiting & API Hardening

**Goal:** Secure APIs beyond JWT before Swagger documentation.

**Tasks:**
- Add rate limiting using Bucket4j (per user per endpoint)
- Limit order placement to 5 requests/minute per user
- Limit login attempts to 10 requests/minute per IP
- Add request logging (who called what and when)
- Verify all endpoints have proper validation and error messages
- Ensure no stack traces leak in error responses

**Done Criteria:** 429 Too Many Requests returned on limit breach, clean error responses throughout.

---

## Phase 8 — Swagger Documentation & Final Cleanup

**Goal:** Fully documented API ready for frontend integration.

**Tasks:**
- Set up SpringDoc OpenAPI / Swagger UI
- Add descriptions to all endpoints
- Group endpoints by module (Auth, Products, Cart, Orders, Promotions)
- Test every endpoint one final time via Swagger UI
- Push everything to GitHub with clean commit history

**Done Criteria:** Swagger UI loads, all endpoints visible and testable, GitHub repo clean.

---

## AGENTS.md (paste this into OpenCode before every session)

```
PROJECT: Ecom
STACK: Spring Boot + PostgreSQL
AUTH: JWT done — USER and ADMIN roles
BASE URL: /api/v1

PHASES:
0 - JWT Verification (verify existing setup)
1 - Entity & Schema Setup
2 - Product Catalog APIs
3 - Cart Management
4 - Order Placement + Inventory
5 - Promotions (Coupons + Loyalty Points)
6 - Email Confirmation + Reorder
7 - Rate Limiting + Hardening
8 - Swagger + Cleanup

DECISIONS:
- DTOs everywhere, no entity exposure
- GlobalExceptionHandler in place
- priceAtPurchase stored in OrderItem
- Cart tied to logged-in user via JWT
- Loyalty: 1 point per ₹10 spent
- All admin endpoints under /api/v1/admin/*
```
