# Assignment 8 — Data API evidence (redacted)

Captured on 2026-12-10 against the CampusStore development Supabase project with the **publishable
(guest) key only**. The project ref and key are replaced with placeholders. No secret/service-role key,
database password or user access token was used. These are the same requests as
`database/postman/CampusStore.postman_collection.json`, so they can be repeated in Postman.

## What each security layer does

| Layer | Where it is set | What it controls | CampusStore setting |
| --- | --- | --- | --- |
| **Table exposure** | Data API settings / `public` schema | Whether a table has a REST endpoint at all | `category` and `products` in `public` are exposed |
| **Operation privileges (GRANT)** | `database/permissions.sql` | Which SQL operations a role may try | `anon` and `authenticated` have `SELECT` only. `INSERT`, `UPDATE` and `DELETE` are revoked |
| **Row policies (RLS)** | `database/permissions.sql` | Which rows a permitted operation can see | RLS is on for both tables, and the `SELECT` policies allow reading the public catalogue |

A write from the guest key fails at the **privilege** layer with `42501 permission denied`, before RLS is
even checked. The publishable key only identifies the project and the `anon` role. The database's
grants and policies decide what that role can actually do, which is why the publishable key is safe to
ship in the app and a secret key is not.

## Summary

| # | Request | Expected | Actual |
| --- | --- | --- | --- |
| 1 | GET all categories | 200, 6 rows | ✅ 200, 6 rows |
| 2 | GET all products | 200, 15 rows | ✅ 200, 15 rows |
| 3 | GET products where `category_id = 1` | Only Stationery items | ✅ 3 Stationery rows |
| 4 | GET products with `price < 100`, sorted by price | Ascending prices under ₹100 | ✅ ₹20, ₹56, ₹60 |
| 5 | GET products by case-insensitive partial name | Names containing "note" | ✅ 2 rows |
| 6 | GET products joined to category names | Each product includes its category name | ✅ |
| 7 | GET product count per category | Includes the empty category | ✅ 5 × 3, Used Books & Notes = 0 |
| 8 | GET unknown category 999 | Empty array, no error | ✅ `[]` |
| 9 | Guest no-op PATCH of a price | Denied | ✅ 401 / 42501 |
| 10 | Guest INSERT of a product | Denied | ✅ 401 / 42501 |
| 11 | Guest DELETE of a product | Denied | ✅ 401 / 42501 |
| 12 | Re-read product 2 | Price unchanged (60.00) | ✅ 60.00 |

## Full requests and responses

### 1. GET all categories

```http
GET https://<project-ref>.supabase.co/rest/v1/category?select=id,name,image&order=id.asc
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 1,
        "name": "Stationery",
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800"
    },
    {
        "id": 2,
        "name": "Snacks & Munchies",
        "image": "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800"
    },
    {
        "id": 3,
        "name": "Study Gear",
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800"
    },
    {
        "id": 4,
        "name": "Bottles & Mugs",
        "image": "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800"
    },
    {
        "id": 5,
        "name": "Room Essentials",
        "image": "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800"
    },
    {
        "id": 6,
        "name": "Used Books & Notes",
        "image": "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=800"
    }
]
```

### 2. GET all products

```http
GET https://<project-ref>.supabase.co/rest/v1/products?select=id,category_id,name,quantity,price&order=id.asc
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 1,
        "category_id": 1,
        "name": "A5 Spiral Notebook",
        "quantity": "Pack of 3",
        "price": 180.0
    },
    {
        "id": 2,
        "category_id": 1,
        "name": "Smooth Gel Pens",
        "quantity": "Pack of 5",
        "price": 60.0
    },
    {
        "id": 3,
        "category_id": 1,
        "name": "Lecture Notes Journal",
        "quantity": "1 set",
        "price": 349.0
    },
    {
        "id": 4,
        "category_id": 2,
        "name": "Classic Salted Potato Chips",
        "quantity": "52 g",
        "price": 20.0
    },
    {
        "id": 5,
        "category_id": 2,
        "name": "Chocolate Bar Variety Box",
        "quantity": "Box of 12",
        "price": 299.0
    },
    {
        "id": 6,
        "category_id": 2,
        "name": "Masala Instant Noodles",
        "quantity": "Pack of 4",
        "price": 56.0
    },
    {
        "id": 7,
        "category_id": 3,
        "name": "Over-Ear Study Headphones",
        "quantity": "1 pc",
        "price": 1499.0
    },
    {
        "id": 8,
        "category_id": 3,
        "name": "Wireless Mouse",
        "quantity": "1 pc",
        "price": 499.0
    },
    {
        "id": 9,
        "category_id": 3,
        "name": "Laptop Stand",
        "quantity": "1 pc",
        "price": 699.0
    },
    {
        "id": 10,
        "category_id": 4,
        "name": "Campus Steel Bottle",
        "quantity": "750 ml",
        "price": 399.0
    },
    {
        "id": 11,
        "category_id": 4,
        "name": "Ceramic Study Mug",
        "quantity": "350 ml",
        "price": 249.0
    },
    {
        "id": 12,
        "category_id": 4,
        "name": "Insulated Travel Flask",
        "quantity": "500 ml",
        "price": 599.0
    },
    {
        "id": 13,
        "category_id": 5,
        "name": "Desk Organizer",
        "quantity": "1 pc",
        "price": 299.0
    },
    {
        "id": 14,
        "category_id": 5,
        "name": "Clip-On Reading Lamp",
        "quantity": "1 pc",
        "price": 549.0
    },
    {
        "id": 15,
        "category_id": 5,
        "name": "Laundry Bag",
        "quantity": "1 pc",
        "price": 199.0
    }
]
```

### 3. GET products filtered by category ID 1 (Stationery)

```http
GET https://<project-ref>.supabase.co/rest/v1/products?select=id,name,price,category_id&category_id=eq.1&order=name.asc
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 1,
        "name": "A5 Spiral Notebook",
        "price": 180.0,
        "category_id": 1
    },
    {
        "id": 3,
        "name": "Lecture Notes Journal",
        "price": 349.0,
        "category_id": 1
    },
    {
        "id": 2,
        "name": "Smooth Gel Pens",
        "price": 60.0,
        "category_id": 1
    }
]
```

### 4. GET products under ₹100, sorted by price ascending

```http
GET https://<project-ref>.supabase.co/rest/v1/products?select=id,name,price&price=lt.100&order=price.asc
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 4,
        "name": "Classic Salted Potato Chips",
        "price": 20.0
    },
    {
        "id": 6,
        "name": "Masala Instant Noodles",
        "price": 56.0
    },
    {
        "id": 2,
        "name": "Smooth Gel Pens",
        "price": 60.0
    }
]
```

### 5. GET products by case-insensitive partial name (ILIKE '%NOTE%')

```http
GET https://<project-ref>.supabase.co/rest/v1/products?select=id,name&name=ilike.*NOTE*
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 1,
        "name": "A5 Spiral Notebook"
    },
    {
        "id": 3,
        "name": "Lecture Notes Journal"
    }
]
```

### 6. GET products joined to category names

```http
GET https://<project-ref>.supabase.co/rest/v1/products?select=name,price,category(name)&order=category_id.asc,name.asc
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "name": "A5 Spiral Notebook",
        "price": 180.0,
        "category": {
            "name": "Stationery"
        }
    },
    {
        "name": "Lecture Notes Journal",
        "price": 349.0,
        "category": {
            "name": "Stationery"
        }
    },
    {
        "name": "Smooth Gel Pens",
        "price": 60.0,
        "category": {
            "name": "Stationery"
        }
    },
    {
        "name": "Chocolate Bar Variety Box",
        "price": 299.0,
        "category": {
            "name": "Snacks & Munchies"
        }
    },
    {
        "name": "Classic Salted Potato Chips",
        "price": 20.0,
        "category": {
            "name": "Snacks & Munchies"
        }
    },
    {
        "name": "Masala Instant Noodles",
        "price": 56.0,
        "category": {
            "name": "Snacks & Munchies"
        }
    },
    {
        "name": "Laptop Stand",
        "price": 699.0,
        "category": {
            "name": "Study Gear"
        }
    },
    {
        "name": "Over-Ear Study Headphones",
        "price": 1499.0,
        "category": {
            "name": "Study Gear"
        }
    },
    {
        "name": "Wireless Mouse",
        "price": 499.0,
        "category": {
            "name": "Study Gear"
        }
    },
    {
        "name": "Campus Steel Bottle",
        "price": 399.0,
        "category": {
            "name": "Bottles & Mugs"
        }
    },
    {
        "name": "Ceramic Study Mug",
        "price": 249.0,
        "category": {
            "name": "Bottles & Mugs"
        }
    },
    {
        "name": "Insulated Travel Flask",
        "price": 599.0,
        "category": {
            "name": "Bottles & Mugs"
        }
    },
    {
        "name": "Clip-On Reading Lamp",
        "price": 549.0,
        "category": {
            "name": "Room Essentials"
        }
    },
    {
        "name": "Desk Organizer",
        "price": 299.0,
        "category": {
            "name": "Room Essentials"
        }
    },
    {
        "name": "Laundry Bag",
        "price": 199.0,
        "category": {
            "name": "Room Essentials"
        }
    }
]
```

### 7. GET product count per category (includes empty categories)

```http
GET https://<project-ref>.supabase.co/rest/v1/category?select=id,name,products(count)&order=id.asc
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 1,
        "name": "Stationery",
        "products": [
            {
                "count": 3
            }
        ]
    },
    {
        "id": 2,
        "name": "Snacks & Munchies",
        "products": [
            {
                "count": 3
            }
        ]
    },
    {
        "id": 3,
        "name": "Study Gear",
        "products": [
            {
                "count": 3
            }
        ]
    },
    {
        "id": 4,
        "name": "Bottles & Mugs",
        "products": [
            {
                "count": 3
            }
        ]
    },
    {
        "id": 5,
        "name": "Room Essentials",
        "products": [
            {
                "count": 3
            }
        ]
    },
    {
        "id": 6,
        "name": "Used Books & Notes",
        "products": [
            {
                "count": 0
            }
        ]
    }
]
```

### 8. GET unknown category ID 999

```http
GET https://<project-ref>.supabase.co/rest/v1/category?select=id,name&id=eq.999
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[]
```

### 9. Guest no-op PATCH of a product price (must be denied)

```http
PATCH https://<project-ref>.supabase.co/rest/v1/products?id=eq.2
apikey: <publishable-key-redacted>
Content-Type: application/json

{"price": 60.00}
```

**Status:** `401`

```json
{
    "code": "42501",
    "details": null,
    "hint": "Grant the required privileges to the current role with: GRANT UPDATE ON public.products TO anon;",
    "message": "permission denied for table products"
}
```

### 10. Guest INSERT of a product (must be denied)

```http
POST https://<project-ref>.supabase.co/rest/v1/products
apikey: <publishable-key-redacted>
Content-Type: application/json

{"category_id": 1, "name": "Guest Test Pen", "image": "https://example.com/pen.png", "quantity": "1 pc", "price": 10}
```

**Status:** `401`

```json
{
    "code": "42501",
    "details": null,
    "hint": "Grant the required privileges to the current role with: GRANT INSERT ON public.products TO anon;",
    "message": "permission denied for table products"
}
```

### 11. Guest DELETE of a product (must be denied)

```http
DELETE https://<project-ref>.supabase.co/rest/v1/products?id=eq.2
apikey: <publishable-key-redacted>
```

**Status:** `401`

```json
{
    "code": "42501",
    "details": null,
    "hint": "Grant the required privileges to the current role with: GRANT DELETE ON public.products TO anon;",
    "message": "permission denied for table products"
}
```

### 12. Verify product 2 is unchanged after the denied writes

```http
GET https://<project-ref>.supabase.co/rest/v1/products?select=id,name,price&id=eq.2
apikey: <publishable-key-redacted>
```

**Status:** `200`

```json
[
    {
        "id": 2,
        "name": "Smooth Gel Pens",
        "price": 60.0
    }
]
```

