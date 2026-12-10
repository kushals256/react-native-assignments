# CampusStore — submission kit & viva prep

Project: `campusstore-mobile/` (git repo, tags `assignment-1` … `assignment-5`).
Screenshots: `campusstore-mobile/docs/screenshots/` (two or more per milestone).

## Per-milestone submission

| Tag | Screenshots | README change summary |
| --- | --- | --- |
| assignment-1 | a1-home.png, a1-small-phone.png | Static home: SafeAreaView, header row (flexDirection), uncontrolled search, ScrollView "Shop by Category", StyleSheet. |
| assignment-2 | a2-search-preview.png, a2-category-grid.png | Controlled search + Clear + "Searching for" preview; Category type/data; reusable CategoryCard; map grid with flexWrap; Alert on tap. |
| assignment-3 | a3-category-detail.png, a3-category-not-found.png | Root Stack + tabs; dynamic category/[id]; router.push; typed useLocalSearchParams + find; title via `category?.name ?? 'Category'`; not-found view. |
| assignment-4 | a4-stationery-products.png, a4-snacks-products.png | Product type + 18 products; filter by categoryId; reusable ProductCard with typed onAdd; ADD → product-specific Alert. |
| assignment-5 | a5-flatlist-study-gear.png, a5-empty-category.png (+ a5-category-not-found.png) | FlatList (renderItem, keyExtractor, numColumns=2, columnWrapperStyle, header, empty); distinct invalid view; full README. |

Demo (30–60 s) idea: Home → type in search → Clear → tap Stationery → tap ADD (alert) → back →
Used Books & Notes (empty) → back → Explore tab.

## Viva answers (short)

1. **Text vs raw text in View** — native views can't render strings; only `<Text>` maps to a native text element (raw text throws an error).
2. **Controlled TextInput** — its `value` comes from `searchQuery` state and every keystroke goes through `onChangeText={setSearchQuery}`, so React state is the single source of truth.
3. **Category[] / Product[]** — TypeScript checks every object has the right fields/types (e.g. `price` is a number), catches typos and gives autocomplete.
4. **categoryId → category.id** — that's the relationship (like a foreign key) letting us filter which products belong to the opened category.
5. **Unknown id** — `find` returns `undefined`; we render a "Category not found" view instead of crashing, and the title falls back with `?? 'Category'`.
6. **router.push inside a press callback** — navigation should happen in response to the user's tap; calling it during render would navigate on every render.
7. **find vs filter** — one category matches an id (`find` → single item or undefined); many products can match (`filter` → array, maybe empty).
8. **renderItem / keyExtractor** — `renderItem` receives `{ item, index, … }` and returns the card JSX; `keyExtractor` returns a unique stable string (`item.id`) per row.
9. **FlatList vs ScrollView + map** — FlatList renders lazily (only what's on screen), so it scales to long lists and gives header/empty/columns props for free.
10. **ADD is only an Alert** — a real cart needs shared state/persistence (Context, storage, backend) which isn't covered in Class 1–2.

Code to point at: useState binding — `src/app/(tabs)/index.tsx`; typed callback — `onAdd` in
`src/components/ProductCard.tsx`; [id] route — `src/app/category/[id].tsx`; FlatList props — same file.

---

# Week 3 — Supabase live catalogue (A6–A10)

## Per-milestone submission

| Tag | Screenshots / evidence | README change summary |
| --- | --- | --- |
| assignment-6 | Table Editor view of both tables + `constraint-tests.sql` PASS output | `category` / `products` tables with identity PKs, NOT NULL, unique name, `price >= 0`, FK `on delete restrict`, RLS on. |
| assignment-7 | `database/evidence/a7-query-results.md`, Table Editor manual-row screenshot | 6 categories (one empty), 15 products, Stationery = 3 (odd). IDs resolved by name; seed re-runnable. Query exercises + targeted update. |
| assignment-8 | `database/evidence/a8-api-evidence.md` (or Postman screenshots of the same requests) | SELECT-only grants for anon/authenticated, SELECT policies, guest PATCH/INSERT/DELETE denied (401 / 42501). |
| assignment-9 | a9-home-live-categories.png, a9-search-preview.png | supabase-js client in `utils/supabase.ts`, `.env.example`, Category type in `src/types`, useEffect fetch with cleanup, loading/error/empty states. |
| assignment-10 | a10-stationery-odd-grid.png, a10-empty-category.png, a10-category-not-found.png | Product type with `category_id`, Promise.all + maybeSingle + eq, route-ID dependency, local data removed, spacer cell for odd counts. |

Demo (30–60 s): Home loads live categories → type search → Clear → Stationery (3 items, aligned grid)
→ ADD alert → Back → Used Books & Notes (empty shelf) → open `/category/999` (not found) → in
Supabase change a product price → reopen category → new price shows.

## Viva answers (short)

1. **Hosted DB vs arrays** — the shop edits rows centrally and every app sees them on the next load; bundled arrays need a new app build.
2. **Supabase vs PostgreSQL** — PostgreSQL is the database; Supabase hosts it and adds the Data API, auth roles, dashboard and SDK.
3. **PK / FK** — the primary key uniquely identifies each row; `products.category_id` references `category.id`, so a product can't point at a missing category and a category with products can't be deleted.
4. **Numeric price, text quantity** — price is used for comparing/sorting (`price < 100`), so it must be a number; quantity is a description like "Pack of 3".
5. **Grant vs RLS** — a grant says which operations a role may run on a table (SELECT/UPDATE…); an RLS policy says which rows that operation can see or change.
6. **Publishable key in the bundle** — it only identifies the project and the `anon` role; what that role can do is enforced by grants and RLS in the database.
7. **Test with guest key** — a secret key bypasses RLS, so it would "succeed" and prove nothing about what a real app user can do.
8. **SQL Editor ≠ API proof** — the SQL Editor runs as a privileged owner role; only a request through the Data API with the publishable key shows real public permissions.
9. **useEffect deps** — `[]` runs once per mount (Home); `[id]` reruns whenever the route ID changes (category screen).
10. **eq / maybeSingle vs filter / find** — `eq` filters on the server so only matching rows are sent; `maybeSingle` returns one row or `null` (like `find` returning `undefined`) without an error for zero rows.
11. **Normalize IDs** — Postgres returns numbers but route params are always strings; converting with `String(id)` keeps comparisons and keys consistent.
12. **Promise.all** — category details and products don't depend on each other, so both requests run at the same time instead of one after the other.
13. **Distinct states** — loading = wait; error = request failed (retry later); empty = valid category with no products; not found = the ID doesn't exist. Each needs a different message.
14. **Spacer cell only in UI** — it is only there to keep the grid aligned; adding a fake product to the database would corrupt the data and the counts.
15. **Does ADD write?** — No. It only shows an Alert; the app has no write path and the guest role has no write grants.

Code to point at: client — `utils/supabase.ts`; Home fetch + cleanup — `src/app/(tabs)/index.tsx`;
Promise.all / maybeSingle / spacer — `src/app/category/[id].tsx`; grants/policies — `database/permissions.sql`.
