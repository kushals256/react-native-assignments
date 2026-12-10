# Assignment 7 — Query results

The results of each query in `database/queries.sql`, recorded on 2026-12-10 from the live development
project. The rows match the seed in `database/seed.sql`: 6 categories and 15 products.

> **Manual Table Editor insertion:** after these results were recorded, one product was added by hand in
> Table Editor: `29 | Sticky Note Cubes | 400 sheets | ₹85.00 | category_id 1`. Re-running the queries now
> returns 16 products, and Stationery's count becomes 4. Screenshot: `docs/screenshots/a7-table-editor-manual-row.png`.

## 1. All categories (`order by name`)

| id | name |
|---|---|
| 4 | Bottles & Mugs |
| 5 | Room Essentials |
| 2 | Snacks & Munchies |
| 1 | Stationery |
| 3 | Study Gear |
| 6 | Used Books & Notes |

## 2. All products (`order by name`)

| id | name | category_id | quantity | price |
|---|---|---|---|---|
| 1 | A5 Spiral Notebook | 1 | Pack of 3 | ₹180.00 |
| 10 | Campus Steel Bottle | 4 | 750 ml | ₹399.00 |
| 11 | Ceramic Study Mug | 4 | 350 ml | ₹249.00 |
| 5 | Chocolate Bar Variety Box | 2 | Box of 12 | ₹299.00 |
| 4 | Classic Salted Potato Chips | 2 | 52 g | ₹20.00 |
| 14 | Clip-On Reading Lamp | 5 | 1 pc | ₹549.00 |
| 13 | Desk Organizer | 5 | 1 pc | ₹299.00 |
| 12 | Insulated Travel Flask | 4 | 500 ml | ₹599.00 |
| 9 | Laptop Stand | 3 | 1 pc | ₹699.00 |
| 15 | Laundry Bag | 5 | 1 pc | ₹199.00 |
| 3 | Lecture Notes Journal | 1 | 1 set | ₹349.00 |
| 6 | Masala Instant Noodles | 2 | Pack of 4 | ₹56.00 |
| 7 | Over-Ear Study Headphones | 3 | 1 pc | ₹1499.00 |
| 2 | Smooth Gel Pens | 1 | Pack of 5 | ₹60.00 |
| 8 | Wireless Mouse | 3 | 1 pc | ₹499.00 |

## 3. Products in one category (Stationery, resolved by name)

| id | name | price |
|---|---|---|
| 1 | A5 Spiral Notebook | ₹180.00 |
| 3 | Lecture Notes Journal | ₹349.00 |
| 2 | Smooth Gel Pens | ₹60.00 |

## 4. Case-insensitive partial name (`ilike '%notebook%'`)

| id | name |
|---|---|
| 1 | A5 Spiral Notebook |

## 5a. Products under ₹100

| id | name | price |
|---|---|---|
| 4 | Classic Salted Potato Chips | ₹20.00 |
| 6 | Masala Instant Noodles | ₹56.00 |
| 2 | Smooth Gel Pens | ₹60.00 |

## 5b. All products by ascending price

| id | name | price |
|---|---|---|
| 4 | Classic Salted Potato Chips | ₹20.00 |
| 6 | Masala Instant Noodles | ₹56.00 |
| 2 | Smooth Gel Pens | ₹60.00 |
| 1 | A5 Spiral Notebook | ₹180.00 |
| 15 | Laundry Bag | ₹199.00 |
| 11 | Ceramic Study Mug | ₹249.00 |
| 5 | Chocolate Bar Variety Box | ₹299.00 |
| 13 | Desk Organizer | ₹299.00 |
| 3 | Lecture Notes Journal | ₹349.00 |
| 10 | Campus Steel Bottle | ₹399.00 |
| 8 | Wireless Mouse | ₹499.00 |
| 14 | Clip-On Reading Lamp | ₹549.00 |
| 12 | Insulated Travel Flask | ₹599.00 |
| 9 | Laptop Stand | ₹699.00 |
| 7 | Over-Ear Study Headphones | ₹1499.00 |

## 6. Products joined to category names

| id | name | category | price | quantity |
|---|---|---|---|---|
| 10 | Campus Steel Bottle | Bottles & Mugs | ₹399.00 | 750 ml |
| 11 | Ceramic Study Mug | Bottles & Mugs | ₹249.00 | 350 ml |
| 12 | Insulated Travel Flask | Bottles & Mugs | ₹599.00 | 500 ml |
| 14 | Clip-On Reading Lamp | Room Essentials | ₹549.00 | 1 pc |
| 13 | Desk Organizer | Room Essentials | ₹299.00 | 1 pc |
| 15 | Laundry Bag | Room Essentials | ₹199.00 | 1 pc |
| 5 | Chocolate Bar Variety Box | Snacks & Munchies | ₹299.00 | Box of 12 |
| 4 | Classic Salted Potato Chips | Snacks & Munchies | ₹20.00 | 52 g |
| 6 | Masala Instant Noodles | Snacks & Munchies | ₹56.00 | Pack of 4 |
| 1 | A5 Spiral Notebook | Stationery | ₹180.00 | Pack of 3 |
| 3 | Lecture Notes Journal | Stationery | ₹349.00 | 1 set |
| 2 | Smooth Gel Pens | Stationery | ₹60.00 | Pack of 5 |
| 9 | Laptop Stand | Study Gear | ₹699.00 | 1 pc |
| 7 | Over-Ear Study Headphones | Study Gear | ₹1499.00 | 1 pc |
| 8 | Wireless Mouse | Study Gear | ₹499.00 | 1 pc |

## 7. Product count per category (`left join` + `group by`)

The empty category appears with 0 because of the `left join`. Stationery's 3 products give the odd
count used to test the grid.

| id | name | product_count |
|---|---|---|
| 4 | Bottles & Mugs | 3 |
| 5 | Room Essentials | 3 |
| 2 | Snacks & Munchies | 3 |
| 1 | Stationery | 3 |
| 3 | Study Gear | 3 |
| 6 | Used Books & Notes | 0 |

## 8. Targeted image update

The `WHERE` clause matches exactly one row: the `name` filter plus the Stationery `category_id` check.

**Before the update (live value on 2026-12-10):**

| id | name | image |
|---|---|---|
| 1 | A5 Spiral Notebook | `https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800` |

**Update** (run 2026-12-10 with the project owner's access, not the guest key): 1 row changed.

**After the update (result of the verification SELECT):**

| id | name | image |
|---|---|---|
| 1 | A5 Spiral Notebook | `https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=900` |

**Only the intended row changed:** `select id, name from public.products where image like '%w=900';`
returns one row (`1 | A5 Spiral Notebook`). Its name, quantity, price and category_id are unchanged.
