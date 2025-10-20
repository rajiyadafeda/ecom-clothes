# 🛣️ API Routes Documentation

## Default Routes

### 🏠 Root Endpoint
**`GET /`**

Returns API information, status, and available endpoints.

**Response:**
```json
{
  "message": "Ecom Clothes API Server",
  "version": "2.0",
  "status": "running",
  "frontend": "http://localhost:3000",
  "documentation": {
    "features": "See MODERN_FEATURES.md for complete API documentation",
    "setup": "See RUN_STEPS.md for setup instructions"
  },
  "endpoints": {
    "products": "/api/products",
    "auth": { ... },
    "cart": { ... },
    "wishlist": { ... },
    "reviews": { ... },
    "orders": "/api/orders"
  },
  "features": [ ... ],
  "note": "This is the API backend. Visit http://localhost:3000 for the React frontend."
}
```

**Usage:**
```bash
curl http://localhost:5000/
```

---

### 💚 Health Check
**`GET /health`**

Simple health check endpoint for monitoring and load balancers.

**Response:**
```json
{
  "status": "healthy",
  "service": "ecom-clothes-api",
  "version": "2.0"
}
```

**Usage:**
```bash
curl http://localhost:5000/health
```

---

## Authentication Routes

### Login
**`POST /api/auth/login`**

**Request Body:**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "success": true,
  "user": {
    "id": 1,
    "username": "admin",
    "email": "admin@ecomclothes.com",
    "is_admin": true
  }
}
```

**Rate Limit:** 10 per minute

---

### Register
**`POST /api/auth/register`**

**Request Body:**
```json
{
  "username": "newuser",
  "email": "user@example.com",
  "password": "password123"
}
```

**Rate Limit:** 5 per hour

---

### Logout
**`POST /api/auth/logout`**

Requires authentication.

---

### Get Current User
**`GET /api/auth/me`**

Returns currently logged-in user info.

---

## Product Routes

### List Products
**`GET /api/products`**

**Query Parameters:**
- `q` - Search query (optional)
- `category` - Filter by category (optional)

**Example:**
```
GET /api/products?q=shirt&category=Tops
```

---

### Get Product Details
**`GET /api/products/:id`**

Returns product with ratings and review count.

---

### Get Product Reviews
**`GET /api/products/:id/reviews`**

Returns all reviews for a product with average rating.

---

### Add/Update Review
**`POST /api/products/:id/reviews`**

**Request Body:**
```json
{
  "rating": 5,
  "comment": "Great product!"
}
```

Requires authentication.

---

### Get Product Stats
**`GET /api/products/:id/stats`**

Returns rating distribution and statistics.

**Response:**
```json
{
  "success": true,
  "average_rating": 4.5,
  "review_count": 10,
  "rating_distribution": {
    "1": 0,
    "2": 1,
    "3": 2,
    "4": 3,
    "5": 4
  }
}
```

---

## Cart Routes

### Get Cart
**`GET /api/cart`**

Returns current cart items and total.

---

### Add to Cart
**`POST /api/cart/add`**

**Request Body:**
```json
{
  "product_id": 1,
  "qty": 2
}
```

---

### Update Cart
**`POST /api/cart/update`**

**Request Body:**
```json
{
  "product_id": 1,
  "qty": 3
}
```

Set `qty` to 0 to remove item.

---

## Wishlist Routes

### Get Wishlist
**`GET /api/wishlist`**

Returns user's wishlist. Requires authentication.

---

### Add to Wishlist
**`POST /api/wishlist/add`**

**Request Body:**
```json
{
  "product_id": 1
}
```

Requires authentication.

---

### Remove from Wishlist
**`DELETE /api/wishlist/remove/:product_id`**

Requires authentication.

---

## Order Routes

### Create Order
**`POST /api/orders`**

**Request Body:**
```json
{
  "shipping_address": "123 Main St, City, State 12345"
}
```

Requires authentication. Creates order from current cart.

---

## Review Routes

### Delete Review
**`DELETE /api/reviews/:id`**

Delete own review or any review (if admin). Requires authentication.

---

## Testing the Routes

### Using curl (Command Line)

```bash
# Get API info
curl http://localhost:5000/

# Health check
curl http://localhost:5000/health

# List products
curl http://localhost:5000/api/products

# Search products
curl "http://localhost:5000/api/products?q=shirt"

# Get product details
curl http://localhost:5000/api/products/1

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"newuser","email":"user@example.com","password":"password123"}'
```

### Using PowerShell

```powershell
# Get API info
Invoke-RestMethod -Uri "http://localhost:5000/" -Method Get

# List products
Invoke-RestMethod -Uri "http://localhost:5000/api/products" -Method Get

# Login
$body = @{
    username = "admin"
    password = "admin123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:5000/api/auth/login" `
  -Method Post `
  -Body $body `
  -ContentType "application/json"
```

### Using Browser

Simply visit:
- **http://localhost:5000/** - API information
- **http://localhost:5000/health** - Health check
- **http://localhost:5000/api/products** - List products

---

## Response Codes

- **200** - Success
- **201** - Created
- **400** - Bad Request (validation error)
- **401** - Unauthorized (not logged in)
- **403** - Forbidden (not authorized)
- **404** - Not Found
- **500** - Internal Server Error

---

## CORS Configuration

The API allows requests from:
- `http://localhost:3000` (React frontend)

To add more origins, edit `app/__init__.py`:

```python
CORS(app, origins=['http://localhost:3000', 'http://example.com'])
```

---

## Rate Limiting

Default limits (configured in `app/__init__.py`):
- **200 requests per day**
- **50 requests per hour**

Specific limits:
- Login: **10 per minute**
- Register: **5 per hour**

---

## Session Management

- Sessions are stored server-side
- Cart is session-based (no login required)
- User authentication uses Flask-Login
- Session cookie is HTTP-only for security

---

## Frontend Integration

The React frontend (at `http://localhost:3000`) automatically calls these API endpoints through the API client in `src/services/api.js`.

No additional configuration needed - just start both servers and they work together!

---

## Quick Test Commands

After starting the server with `python run.py`, test these:

```powershell
# 1. Check if API is running
curl http://localhost:5000/

# 2. Check health
curl http://localhost:5000/health

# 3. List all products
curl http://localhost:5000/api/products

# 4. Get product #1
curl http://localhost:5000/api/products/1
```

All tests should return JSON responses! ✅

---

**For complete API documentation with examples, see `MODERN_FEATURES.md`**
